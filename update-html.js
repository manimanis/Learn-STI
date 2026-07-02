const fs = require('fs');
const path = require('path');

const htmlFiles = [
  { file: 'index.html', css: 'css/index.css', js: null },
  { file: 'introduction.html', css: 'css/introduction.css', js: null },
  { file: 'html-rappel.html', css: 'css/html-rappel.css', js: 'js/html-rappel.js' },
  { file: 'HTML_Rappel.html', css: 'css/html-rappel.css', js: 'js/html-rappel.js' },
  { file: 'css-rappel.html', css: 'css/css-rappel.css', js: 'js/css-rappel.js' },
  { file: 'CSS_Rapel.html', css: 'css/css-rapel.css', js: 'js/css-rapel.js' },
  { file: 'js-rappel.html', css: 'css/js-rappel.css', js: 'js/js-rappel.js' },
  { file: 'JS_Rappel.html', css: 'css/js-rappel.css', js: 'js/js-rappel.js' },
  { file: 'php-rappel.html', css: 'css/php-rappel.css', js: null },
  { file: 'PHP_Rappel.html', css: 'css/php-rappel.css', js: 'js/php-rappel.js' },
  { file: 'sql-rappel.html', css: 'css/sql-rappel.css', js: null },
  { file: 'SQL_Rappel.html', css: 'css/sql-rappel.css', js: 'js/sql-rappel.js' },
  { file: 'Projects.html', css: 'css/projects.css', js: 'js/projects.js' }
];

htmlFiles.forEach(({ file, css, js }) => {
  if (!fs.existsSync(file)) {
    console.log(`Skipping ${file} - not found`);
    return;
  }
  
  let content = fs.readFileSync(file, 'utf8');
  
  // Replace <style>...</style> with <link>
  const cssLink = `<link rel="stylesheet" href="${css}">`;
  
  // Check if we already updated this file
  if (content.includes(cssLink)) {
    console.log(`${file} already updated`);
    return;
  }
  
  // Add CSS link after Google Fonts link
  content = content.replace(/<link href="https:\/\/fonts\.googleapis\.com[^>]*>/,
    match => match + '\n' + cssLink);
  
  // Remove <style>...</style>
  content = content.replace(/<style>[\s\S]*?<\/style>\s*/g, '');
  
  // Handle JS - replace <script>...</script> with <script src="..."></script>
  if (js) {
    const jsLink = `<script src="${js}"></script>`;
    
    // Remove inline scripts but keep external ones (like Google Analytics)
    content = content.replace(/<script>[\s\S]*?<\/script>\s*/g, '');
    
    // Add JS link before </body>
    content = content.replace(/<\/body>/, `  ${jsLink}\n</body>`);
  }
  
  fs.writeFileSync(file, content);
  console.log(`Updated ${file}`);
});

console.log('All HTML files updated!');