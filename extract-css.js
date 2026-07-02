const fs = require('fs');
const path = require('path');

const htmlFiles = [
  'index.html', 'introduction.html', 'html-rappel.html', 'HTML_Rappel.html',
  'css-rappel.html', 'CSS_Rapel.html', 'js-rappel.html', 'JS_Rappel.html',
  'php-rappel.html', 'PHP_Rappel.html', 'sql-rappel.html', 'SQL_Rappel.html',
  'Projects.html'
];

htmlFiles.forEach(file => {
  if (!fs.existsSync(file)) return;
  const content = fs.readFileSync(file, 'utf8');
  
  // Extract CSS
  const cssMatch = content.match(/<style>([\s\S]*?)<\/style>/);
  const jsMatch = content.match(/<script>([\s\S]*?)<\/script>/g);
  
  const baseName = path.basename(file, '.html').toLowerCase().replace('_', '-');
  
  if (cssMatch) {
    fs.writeFileSync(`css/${baseName}.css`, cssMatch[1].trim());
    console.log(`Created css/${baseName}.css`);
  }
  
  if (jsMatch) {
    const jsContent = jsMatch.map(m => {
      const inner = m.replace(/<script>([\s\S]*?)<\/script>/, '$1');
      return inner.trim();
    }).join('\n\n');
    fs.writeFileSync(`js/${baseName}.js`, jsContent);
    console.log(`Created js/${baseName}.js`);
  }
});

console.log('Done!');