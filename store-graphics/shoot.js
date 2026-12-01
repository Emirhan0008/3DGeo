// Play mağaza ekran görüntüleri — bağımlılıksız CDP sürücüsü
// Brave'i ayrı profil + headless başlatır, 1080x1920 (360x640 @3x) ekran görüntüsü alır.
const { spawn } = require('node:child_process');
const fs = require('node:fs');
const path = require('node:path');

const BRAVE = 'C:\\Program Files\\BraveSoftware\\Brave-Browser\\Application\\brave.exe';
const PORT = 9333;
const PROFILE = 'C:\\Users\\YILMAZ\\AppData\\Local\\Temp\\opencode\\shootprofile';
const OUT = 'W:\\3D-Cografya\\store-graphics';

const SHOTS = [
  { url: 'https://3d-cografya.vercel.app/', wait: 17000, file: '01-harita.png' },
  { url: 'https://3d-cografya.vercel.app/duello', wait: 16000, file: '02-duello.png' },
  { url: 'https://3d-cografya.vercel.app/ezber', wait: 16000, file: '03-ezber.png' },
  { url: 'https://3d-cografya.vercel.app/istatistikler', wait: 16000, file: '04-istatistikler.png' },
  { url: 'https://3d-cografya.vercel.app/ai-ogretmen', wait: 16000, file: '05-ai-ogretmen.png' },
  { url: 'https://3d-cografya.vercel.app/soru-bankasi', wait: 16000, file: '06-soru-bankasi.png' },
  { url: 'https://3d-cografya.vercel.app/hata-defteri', wait: 16000, file: '07-hata-defteri.png' },
];

// Tanıtım turu ve ilk-giriş katmanlarını kapat — mağaza görselinde modal istemiyoruz.
const PRESET_SCRIPT = `(() => {
  try {
    localStorage.setItem('kpss3d_onboarding_v1', '1');
    return 'ok';
  } catch (e) { return 'err:' + e.message; }
})()`;


const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function cdp(ws, method, params = {}, sessionId) {
  const id = ++cdp.id;
  const msg = { id, method, params };
  if (sessionId) msg.sessionId = sessionId;
  return new Promise((resolve, reject) => {
    const onMsg = (ev) => {
      const data = JSON.parse(ev.data);
      if (data.id === id) {
        ws.removeEventListener('message', onMsg);
        if (data.error) reject(new Error(method + ': ' + JSON.stringify(data.error)));
        else resolve(data.result);
      }
    };
    ws.addEventListener('message', onMsg);
    ws.send(JSON.stringify(msg));
    setTimeout(() => reject(new Error(method + ': timeout')), 60000);
  });
}
cdp.id = 0;

(async () => {
  fs.mkdirSync(PROFILE, { recursive: true });
  const proc = spawn(BRAVE, [
    '--headless=new',
    `--remote-debugging-port=${PORT}`,
    `--user-data-dir=${PROFILE}`,
    '--window-size=360,640',
    '--hide-scrollbars',
    '--no-first-run',
    '--no-default-browser-check',
    '--disable-features=Translate,MediaRouter',
    '--force-device-scale-factor=1',
    'about:blank',
  ], { detached: false, stdio: 'ignore' });

  let version = null;
  for (let i = 0; i < 40; i++) {
    try {
      version = await (await fetch(`http://127.0.0.1:${PORT}/json/version`)).json();
      break;
    } catch { await sleep(500); }
  }
  if (!version) { console.error('tarayıcı açılamadı'); proc.kill(); process.exit(1); }
  console.log('bağlandı:', version.Browser);

  const ws = new WebSocket(version.webSocketDebuggerUrl);
  await new Promise((res, rej) => { ws.onopen = res; ws.onerror = rej; });

  const { targetId } = await cdp(ws, 'Target.createTarget', { url: 'about:blank' });
  const { sessionId } = await cdp(ws, 'Target.attachToTarget', { targetId, flatten: true });

  await cdp(ws, 'Page.enable', {}, sessionId);
  await cdp(ws, 'Emulation.setDeviceMetricsOverride', {
    width: 360, height: 640, deviceScaleFactor: 3, mobile: true,
  }, sessionId);
  await cdp(ws, 'Emulation.setUserAgentOverride', {
    userAgent: 'Mozilla/5.0 (Linux; Android 14; Pixel 7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Mobile Safari/537.36',
    platform: 'Linux armv8l',
  }, sessionId);
  await cdp(ws, 'Emulation.setTouchEmulationEnabled', { enabled: true, maxTouchPoints: 5 }, sessionId);

  for (const shot of SHOTS) {
    await cdp(ws, 'Page.navigate', { url: shot.url }, sessionId);
    // ilk yüklemeden sonra bayrağı yaz, sonra sayfayı yenile
    await sleep(3000);
    const res = await cdp(ws, 'Runtime.evaluate', { expression: PRESET_SCRIPT, returnByValue: true }, sessionId);
    const flag = res?.result?.value;
    await cdp(ws, 'Page.reload', {}, sessionId);
    await sleep(shot.wait);
    const { data } = await cdp(ws, 'Page.captureScreenshot', { format: 'png', captureBeyondViewport: false }, sessionId);
    const dest = path.join(OUT, shot.file);
    fs.writeFileSync(dest, Buffer.from(data, 'base64'));
    const size = fs.statSync(dest).size;
    console.log(`${shot.file}  ${(size / 1024).toFixed(0)} KB  [flag=${flag}]`);
  }

  ws.close();
  proc.kill();
  await sleep(800);
  process.exit(0);
})().catch((e) => { console.error('HATA:', e.message); process.exit(1); });
