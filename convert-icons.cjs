const sharp = require('sharp');
const fs = require('fs');
const path = require('path');

// Regular icon: copper clarinet on transparent
const regularSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" fill="none">
  <path d="M35 8C38 8 40 10 40 13V19C40 22 38 24 35 24H31" stroke="#B87333" stroke-width="2.5" stroke-linecap="round"/>
  <path d="M31 24V38C31 41 28 43 24 43H20C16 43 13 41 13 38V24" stroke="#B87333" stroke-width="2.5" stroke-linecap="round"/>
  <path d="M31 24H35C38 24 40 21 40 19V13C40 10 38 8 35 8" stroke="#B87333" stroke-width="2.5" stroke-linecap="round"/>
  <path d="M40 13V10C40 7 38 5 35 5C32 5 30 7 30 10" stroke="#B87333" stroke-width="2.5" stroke-linecap="round"/>
  <circle cx="22" cy="28" r="2.2" fill="#B87333"/>
  <circle cx="26" cy="32" r="2.2" fill="#B87333"/>
  <circle cx="22" cy="36" r="2.2" fill="#B87333"/>
  <circle cx="18" cy="28" r="2.2" fill="#B87333"/>
  <circle cx="14" cy="32" r="2.2" fill="#B87333"/>
  <circle cx="18" cy="36" r="2.2" fill="#B87333"/>
  <circle cx="24" cy="40" r="2" fill="#B87333" opacity="0.5"/>
</svg>`;

// Maskable icon: white clarinet on copper background with padding
const maskableSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48">
  <rect width="48" height="48" rx="10" fill="#B87333"/>
  <g transform="scale(0.85) translate(4,4)" stroke="white" stroke-width="2.5" stroke-linecap="round" fill="none">
    <path d="M35 8C38 8 40 10 40 13V19C40 22 38 24 35 24H31"/>
    <path d="M31 24V38C31 41 28 43 24 43H20C16 43 13 41 13 38V24"/>
    <path d="M31 24H35C38 24 40 21 40 19V13C40 10 38 8 35 8"/>
    <path d="M40 13V10C40 7 38 5 35 5C32 5 30 7 30 10"/>
    <circle cx="22" cy="28" r="2.2" fill="white" stroke="none"/>
    <circle cx="26" cy="32" r="2.2" fill="white" stroke="none"/>
    <circle cx="22" cy="36" r="2.2" fill="white" stroke="none"/>
    <circle cx="18" cy="28" r="2.2" fill="white" stroke="none"/>
    <circle cx="14" cy="32" r="2.2" fill="white" stroke="none"/>
    <circle cx="18" cy="36" r="2.2" fill="white" stroke="none"/>
    <circle cx="24" cy="40" r="2" fill="white" opacity="0.5" stroke="none"/>
  </g>
</svg>`;

const sizes = [
  { name: 'icon-192.png', size: 192 },
  { name: 'icon-512.png', size: 512 },
];

async function convertIcons() {
  for (const { name, size } of sizes) {
    await sharp(Buffer.from(regularSvg))
      .resize(size, size)
      .png()
      .toFile(`./public/${name}`);
    console.log(`Created public/${name}`);
  }

  await sharp(Buffer.from(maskableSvg))
    .resize(512, 512)
    .png()
    .toFile(`./public/icon-512-maskable.png`);
  console.log('Created public/icon-512-maskable.png');

  // Copy to dist
  for (const { name } of sizes) {
    try { fs.copyFileSync(`./public/${name}`, `./dist/${name}`); } catch {}
  }
  try { fs.copyFileSync('./public/icon-512-maskable.png', './dist/icon-512-maskable.png'); } catch {}
  console.log('Copied to dist/');
}

convertIcons().catch(console.error);
