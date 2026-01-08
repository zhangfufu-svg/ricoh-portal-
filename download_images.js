import fs from 'fs';
import https from 'https';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const outputDir = path.join(__dirname, 'public', 'products');

if (!fs.existsSync(outputDir)) {
    fs.mkdirSync(outputDir, { recursive: true });
}

const files = [
  { url: 'https://upload.wikimedia.org/wikipedia/commons/3/3a/Ricoh_5055_MFP.jpg', path: 'public/products/imc2000.jpg' },
  { url: 'https://upload.wikimedia.org/wikipedia/commons/e/e2/Ricoh_Aficio_MP_C3000.jpg', path: 'public/products/imc3000.jpg' },
  { url: 'https://upload.wikimedia.org/wikipedia/commons/e/e0/Ricoh_Aficio_MP_C2500.jpg', path: 'public/products/im4000.jpg' },
  { url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/e/ec/Ricoh_logo_2012.svg/640px-Ricoh_logo_2012.svg.png', path: 'public/products/streamline.jpg' },
  { url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/e/ec/Ricoh_logo_2012.svg/640px-Ricoh_logo_2012.svg.png', path: 'public/products/globalscan.jpg' },
  { url: 'https://upload.wikimedia.org/wikipedia/commons/c/c5/Ricoh_Aficio_SP_100_toner_cartridge_01.jpg', path: 'public/products/toner-k.jpg' },
  { url: 'https://upload.wikimedia.org/wikipedia/commons/0/07/Ricoh_Aficio_MP_C2500_toner_cartridges_01.jpg', path: 'public/products/toner-c.jpg' },
  { url: 'https://upload.wikimedia.org/wikipedia/commons/0/07/Ricoh_Aficio_MP_C2500_toner_cartridges_01.jpg', path: 'public/products/toner-y.jpg' }
];

function downloadWithRedirect(url, destPath, attempt = 0) {
  if (attempt > 5) {
    console.error(`Too many redirects for ${url}`);
    return;
  }

  const req = https.get(url, {
    headers: {
      'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0 Safari/537.36',
      'Accept': '*/*'
    }
  }, (res) => {
    // Handle redirect
    if (res.statusCode >= 300 && res.statusCode < 400 && res.headers.location) {
      const nextUrl = res.headers.location.startsWith('http')
        ? res.headers.location
        : new URL(res.headers.location, url).toString();
      res.resume();
      console.log(`Redirect ${res.statusCode} -> ${nextUrl}`);
      downloadWithRedirect(nextUrl, destPath, attempt + 1);
      return;
    }

    if (res.statusCode !== 200) {
      console.error(`Failed ${url}: ${res.statusCode}`);
      res.resume();
      return;
    }

    const tmpPath = destPath + '.part';
    const out = fs.createWriteStream(tmpPath);
    res.pipe(out);
    out.on('finish', () => {
      out.close(() => {
        try {
          if (fs.existsSync(destPath)) fs.unlinkSync(destPath);
          fs.renameSync(tmpPath, destPath);
          console.log(`Saved ${path.basename(destPath)}`);
        } catch (e) {
          console.error(`File finalize error for ${destPath}: ${e.message}`);
        }
      });
    });
    out.on('error', (e) => {
      console.error(`Write error for ${destPath}: ${e.message}`);
      try { if (fs.existsSync(tmpPath)) fs.unlinkSync(tmpPath); } catch {}
    });
  });

  req.on('error', (err) => {
    console.error(`Request error ${url}: ${err.message}`);
  });
}

function downloadWithRedirectAsync(url, destPath) {
  return new Promise((resolve) => {
    function start(u, attempt = 0) {
      const req = https.get(u, {
        headers: {
          'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0 Safari/537.36',
          'Accept': '*/*'
        }
      }, (res) => {
        if (res.statusCode >= 300 && res.statusCode < 400 && res.headers.location) {
          const nextUrl = res.headers.location.startsWith('http') ? res.headers.location : new URL(res.headers.location, u).toString();
          res.resume();
          if (attempt > 5) {
            console.error(`Too many redirects for ${u}`);
            return resolve(false);
          }
          console.log(`Redirect ${res.statusCode} -> ${nextUrl}`);
          return start(nextUrl, attempt + 1);
        }
        if (res.statusCode !== 200) {
          console.error(`Failed ${u}: ${res.statusCode}`);
          res.resume();
          return resolve(false);
        }
        const tmpPath = destPath + '.part';
        const out = fs.createWriteStream(tmpPath);
        res.pipe(out);
        out.on('finish', () => {
          out.close(() => {
            try {
              if (fs.existsSync(destPath)) fs.unlinkSync(destPath);
              fs.renameSync(tmpPath, destPath);
              resolve(true);
            } catch (e) {
              console.error(`Finalize error ${destPath}: ${e.message}`);
              try { if (fs.existsSync(tmpPath)) fs.unlinkSync(tmpPath); } catch {}
              resolve(false);
            }
          });
        });
        out.on('error', (e) => {
          console.error(`Write error for ${destPath}: ${e.message}`);
          try { if (fs.existsSync(tmpPath)) fs.unlinkSync(tmpPath); } catch {}
          resolve(false);
        });
      });
      req.on('error', (err) => {
        console.error(`Request error ${u}: ${err.message}`);
        resolve(false);
      });
    }
    start(url);
  });
}

async function main() {
  for (const f of files) {
    const full = path.resolve(__dirname, f.path);
    try {
      const stat = fs.existsSync(full) ? fs.statSync(full) : null;
      if (stat && stat.size > 0) {
        console.log(`Skip existing ${path.basename(full)} (${stat.size} bytes)`);
        continue;
      }
      if (stat && stat.size === 0) fs.unlinkSync(full);
    } catch {}
    console.log(`Downloading ${f.url} -> ${full}`);
    const ok = await downloadWithRedirectAsync(f.url, full);
    if (!ok) console.error(`Failed to save ${path.basename(full)}`);
  }
}

main().catch(e => console.error(e));
