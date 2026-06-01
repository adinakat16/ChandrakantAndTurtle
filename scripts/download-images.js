/**
 * download-images.js
 * Run once: node scripts/download-images.js
 * Downloads all site images from the source Vercel deployment
 * into assets/images/ ready for GitHub Pages.
 *
 * Requirements: Node.js 14+ (built-in https/fs — no npm install needed)
 */

const https = require('https');
const fs    = require('fs');
const path  = require('path');

const BASE = 'https://chandrakant-portfolio.vercel.app/assets/';
const DEST = path.join(__dirname, '..', 'assets', 'images');

const IMAGES = [
  // Contextual / portrait photos
  'heroSection3-DFAnl0g3.jpg',
  'conservation-CIBnNbgY.jpg',
  'artist-C21ThuOH.jpg',
  // Blog images
  'paper_cutting-qo5O8lz6.jpg',
  'conservation_cover-BE8TXBVD.jpg',
  // Oil colour paintings
  'IMG_2080-BGzmSoNf.jpg',
  'IMG_2079-BMTyYoMr.jpg',
  'IMG_2075-DhEffDJu.jpg',
  'IMG_2074-CCIJ3pmM.jpg',
  'IMG_2076-CRTFqTqM.jpg',
  'IMG_2077-DrPTDaw4.jpg',
  'IMG_2078-CXjJAACw.jpg',
  // Sculptures
  'IMG_2081-DJ_8EkOK.jpg',
  'IMG_2082-CRKUJNYd.jpg',
  'IMG_2083-YUnx3Cys.jpg',
  'IMG_2084-GmfBmAzX.jpg',
  'IMG_2085-pIlyjQg6.jpg',
  'IMG_2086-Bou89ahl.jpg',
  // Watercolours
  'IMG_2088-D7Bii7PU.jpg',
  'IMG_2089-DyeW3O9K.jpg',
  'IMG_2090-qYL4cgsY.jpg',
  'IMG_2091-BPgmm0Eo.jpg',
  'IMG_2092-mzhGW2ZH.jpg',
  'IMG_2093-GwFEpNTj.jpg',
  'IMG_2094-tzHzoZTA.jpg',
  'IMG_2095-DEyhlgJB.jpg',
];

if (!fs.existsSync(DEST)) fs.mkdirSync(DEST, { recursive: true });

function download(filename) {
  return new Promise((resolve, reject) => {
    const dest = path.join(DEST, filename);
    if (fs.existsSync(dest) && fs.statSync(dest).size > 0) {
      console.log(`  SKIP  ${filename} (already downloaded)`);
      return resolve();
    }
    const file = fs.createWriteStream(dest);
    https.get(BASE + filename, res => {
      if (res.statusCode !== 200) {
        fs.unlinkSync(dest);
        return reject(new Error(`HTTP ${res.statusCode} for ${filename}`));
      }
      res.pipe(file);
      file.on('finish', () => {
        file.close();
        const kb = Math.round(fs.statSync(dest).size / 1024);
        console.log(`  OK    ${filename} (${kb} KB)`);
        resolve();
      });
    }).on('error', err => {
      fs.existsSync(dest) && fs.unlinkSync(dest);
      reject(err);
    });
  });
}

(async () => {
  console.log(`\nDownloading ${IMAGES.length} images to ${DEST}\n`);
  let ok = 0, fail = 0;
  for (const img of IMAGES) {
    try   { await download(img); ok++;   }
    catch (e) { console.error(`  FAIL  ${img}: ${e.message}`); fail++; }
  }
  console.log(`\nDone — ${ok} downloaded, ${fail} failed.\n`);
  if (fail > 0) {
    console.log('Re-run the script to retry failed downloads.');
  } else {
    console.log('All images ready. You can delete this scripts/ folder before committing if you prefer.');
  }
})();
