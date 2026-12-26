const { execSync } = require('child_process');
const fs = require('fs');
const path = require('path');

const htmlPath = path.resolve(__dirname, 'project_synopsis_printable.html');
const pdfPath = path.resolve(__dirname, 'BookVerse_Project_Synopsis.pdf');

const edgePaths = [
  'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe',
  'C:\\Program Files\\Microsoft\\Edge\\Application\\msedge.exe',
  'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
  'C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe'
];

let browserExe = edgePaths.find(p => fs.existsSync(p));

if (browserExe) {
  console.log('Found Browser Binary:', browserExe);
  const cmd = `"${browserExe}" --headless --disable-gpu --no-pdf-header-footer --print-to-pdf="${pdfPath}" "${htmlPath}"`;
  console.log('Executing command:', cmd);
  execSync(cmd);
  if (fs.existsSync(pdfPath)) {
    const stats = fs.statSync(pdfPath);
    console.log(`SUCCESS: PDF generated cleanly at ${pdfPath} (${stats.size} bytes)`);
  } else {
    console.error('ERROR: PDF file was not created');
  }
} else {
  console.error('ERROR: No Chrome or Edge browser executable found');
}
