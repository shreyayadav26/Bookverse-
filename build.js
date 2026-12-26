const fs = require('fs');
const Babel = require('./babel.min.js');

function build() {
  try {
    const code = fs.readFileSync('app.js', 'utf8');
    const output = Babel.transform(code, { presets: [['react', { runtime: 'classic' }]] }).code;
    fs.writeFileSync('app.bundle.js', output);
    console.log('Built app.bundle.js successfully at', new Date().toLocaleTimeString());
  } catch (err) {
    console.error('Build Error:', err);
  }
}

build();
