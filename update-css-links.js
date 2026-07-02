const fs = require('fs');

const files = [
  'index.html', 'introduction.html', 'html-rappel.html', 'HTML_Rappel.html',
  'css-rappel.html', 'CSS_Rapel.html', 'js-rappel.html', 'JS_Rappel.html',
  'php-rappel.html', 'PHP_Rappel.html', 'sql-rappel.html', 'SQL_Rappel.html',
  'Projects.html'
];

files.forEach(file => {
  let content = fs.readFileSync(file, 'utf8');
  
  // Replace any link to css/*.css with css/all.css
  content = content.replace(/<link rel="stylesheet" href="css\/[^"]+\.css">/g, 
    '<link rel="stylesheet" href="css/all.css">');
  
  fs.writeFileSync(file, content);
  console.log(`Updated ${file}`);
});

console.log('\nAll HTML files now use css/all.css');