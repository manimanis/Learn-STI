const fs = require('fs');

const files = [
  { html: 'index.html',        css: 'index',           js: null },
  { html: 'introduction.html',  css: 'introduction',    js: null },
  { html: 'html-rappel.html',  css: 'html-rappel',     js: 'html-rappel' },
  { html: 'HTML_Rappel.html',  css: 'HTML_Rappel',     js: 'HTML_Rappel' },
  { html: 'css-rappel.html',   css: 'css-rappel',      js: 'css-rappel' },
  { html: 'CSS_Rapel.html',    css: 'CSS_Rapel',       js: 'CSS_Rapel' },
  { html: 'js-rappel.html',    css: 'js-rappel',       js: 'js-rappel' },
  { html: 'JS_Rappel.html',    css: 'JS_Rappel',       js: 'JS_Rappel' },
  { html: 'php-rappel.html',   css: 'php-rappel',      js: null },
  { html: 'PHP_Rappel.html',   css: 'PHP_Rappel',      js: 'PHP_Rappel' },
  { html: 'sql-rappel.html',   css: 'sql-rappel',      js: null },
  { html: 'SQL_Rappel.html',   css: 'SQL_Rappel',      js: 'SQL_Rappel' },
  { html: 'Projects.html',     css: 'Projects',        js: 'Projects' }
];

files.forEach(({ html, css, js }) => {
  if (!fs.existsSync(html)) return;
  let content = fs.readFileSync(html, 'utf8');
  
  // Extract CSS
  const cssMatch = content.match(/<style>([\s\S]*?)<\/style>/);
  if (cssMatch) {
    fs.writeFileSync(`css/${css}.css`, cssMatch[1].trim());
    console.log(`Extracted CSS from ${html} → css/${css}.css`);
    
    // Add CSS link (after google fonts link if exists, otherwise in head)
    const cssLink = `<link rel="stylesheet" href="css/${css}.css">`;
    if (content.includes('fonts.googleapis.com')) {
      content = content.replace(/<link href="https:\/\/fonts\.googleapis\.com[^>]*>/, 
        match => match + '\n' + cssLink);
    } else {
      content = content.replace('<head>', '<head>\n' + cssLink);
    }
    
    // Remove the style block
    content = content.replace(/<style>[\s\S]*?<\/style>\s*/g, '');
  }
  
  // Extract JS: combine all inline <script>...</script> blocks into one file
  const scriptRegex = /<script>([\s\S]*?)<\/script>/g;
  let scriptMatch;
  let allJsCode = [];
  while ((scriptMatch = scriptRegex.exec(content)) !== null) {
    allJsCode.push(scriptMatch[1].trim());
  }
  
  if (js && allJsCode.length > 0) {
    fs.writeFileSync(`js/${js}.js`, allJsCode.join('\n\n'));
    console.log(`Extracted JS from ${html} → js/${js}.js`);
    
    // Remove ALL inline <script>...</script> blocks
    content = content.replace(/<script>[\s\S]*?<\/script>\s*/g, '');
    
    // Add external JS reference before </body>
    content = content.replace('</body>', `  <script src="js/${js}.js"></script>\n</body>`);
  }
  
  // Remove any empty lines at the start of file after <head> adjustments
  content = content.replace(/\n{3,}/g, '\n\n');
  
  fs.writeFileSync(html, content);
  console.log(`Updated ${html}`);
});

console.log('\nAll done!');