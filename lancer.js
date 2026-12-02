// Lance le jeu tout de suite sur cet ordi, puis crée un lien public (Cloudflare) en arrière-plan.
const { spawn, exec } = require('child_process');
const https = require('https');
const fs = require('fs');
const path = require('path');
const dns = require('dns');

const PORT = process.env.PORT || 3000;
process.env.PORT = String(PORT);
const isWin = process.platform === 'win32';
const BIN_DIR = path.join(__dirname, 'bin');

function open(url) {
  const cmd = isWin ? `start "" "${url}"` : process.platform === 'darwin' ? `open "${url}"` : `xdg-open "${url}"`;
  exec(cmd);
}

console.log('\n🥱  Le cours est boring nan ? — démarrage…');

// 1. Le jeu démarre dans ce même programme et s'ouvre immédiatement
const game = require('./server.js');
setTimeout(() => open(`http://localhost:${PORT}`), 800);

// 2. Récupère cloudflared (téléchargé une seule fois, ~25 Mo)
function download(url, dest, onProgress, redirects = 0) {
  return new Promise((resolve, reject) => {
    https.get(url, { headers: { 'User-Agent': 'soiree-sombre' } }, res => {
      if ([301, 302, 303, 307, 308].includes(res.statusCode) && res.headers.location && redirects < 8) {
        res.resume();
        return resolve(download(res.headers.location, dest, onProgress, redirects + 1));
      }
      if (res.statusCode !== 200) { res.resume(); return reject(new Error('HTTP ' + res.statusCode)); }
      const total = Number(res.headers['content-length']) || 0;
      let got = 0;
      const tmp = dest + '.part';
      const out = fs.createWriteStream(tmp);
      res.on('data', c => { got += c.length; if (total) onProgress(Math.round((got / total) * 100)); });
      res.pipe(out);
      out.on('finish', () => out.close(() => { fs.renameSync(tmp, dest); resolve(dest); }));
      out.on('error', reject);
    }).on('error', reject);
  });
}

async function getCloudflared() {
  const asset = isWin ? 'cloudflared-windows-amd64.exe'
    : process.platform === 'linux' ? (process.arch === 'arm64' ? 'cloudflared-linux-arm64' : 'cloudflared-linux-amd64')
    : null;
  if (!asset) return null; // Mac : on passera par npx
  const file = path.join(BIN_DIR, isWin ? 'cloudflared.exe' : 'cloudflared');
  if (fs.existsSync(file)) return file;
  fs.mkdirSync(BIN_DIR, { recursive: true });
  let last = -1;
  process.stdout.write('Téléchargement de l\'outil de lien public (une seule fois)…  ');
  await download(`https://github.com/cloudflare/cloudflared/releases/latest/download/${asset}`, file, pct => {
    if (pct !== last && pct % 10 === 0) { last = pct; process.stdout.write(pct + '% '); }
  });
  process.stdout.write('\n');
  if (!isWin) fs.chmodSync(file, 0o755);
  return file;
}

// 3. Attend que l'adresse publique existe vraiment (DNS public, sans le cache de Windows)
const resolver = new dns.promises.Resolver();
resolver.setServers(['1.1.1.1', '8.8.8.8']);
async function waitReady(url) {
  const host = new URL(url).hostname;
  for (let i = 0; i < 45; i++) {
    try { await resolver.resolve4(host); return; } catch {}
    await new Promise(r => setTimeout(r, 2000));
  }
}

function localOnly(reason) {
  console.log('\n⚠  Pas de lien public' + (reason ? ` (${reason})` : '') + '.');
  console.log(`   Le jeu marche quand même sur cet ordi (http://localhost:${PORT})`);
  console.log('   et pour les potes sur le même Wi-Fi (adresse « Même Wi-Fi » ci-dessus).\n');
}

let tunnel = null;
(async () => {
  let bin;
  try { bin = await getCloudflared(); }
  catch (e) { return localOnly('téléchargement impossible : ' + e.message); }

  console.log('Création du lien public…');
  tunnel = bin
    ? spawn(bin, ['tunnel', '--no-autoupdate', '--url', `http://localhost:${PORT}`])
    : spawn('npx', ['-y', 'cloudflared', 'tunnel', '--url', `http://localhost:${PORT}`]);
  tunnel.on('error', e => localOnly(e.message));

  let found = false;
  const scan = async buf => {
    const m = String(buf).match(/https:\/\/[a-z0-9-]+\.trycloudflare\.com/);
    if (!m || found) return;
    found = true;
    const url = m[0];
    await waitReady(url);
    await new Promise(r => setTimeout(r, 4000));
    if (isWin) exec('ipconfig /flushdns');
    game.setPublicUrl(url);
    console.log('\n==============================================================');
    console.log('  ✅  LIEN PUBLIC PRÊT — tes potes peuvent rejoindre de partout');
    console.log('  ' + url);
    console.log('');
    console.log('  Dans le salon, le bouton « Partager le lien » utilise');
    console.log('  déjà cette adresse.');
    console.log('');
    console.log('  ⚠  Laisse cette fenêtre ouverte pendant la partie.');
    console.log('==============================================================\n');
  };
  tunnel.stdout.on('data', scan);
  tunnel.stderr.on('data', scan);
  setTimeout(() => { if (!found) localOnly('Cloudflare ne répond pas'); }, 90000);
})();

function stop() { try { tunnel && tunnel.kill(); } catch {} process.exit(0); }
process.on('SIGINT', stop);
process.on('SIGTERM', stop);
