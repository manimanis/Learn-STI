const fs = require('fs');
const path = require('path');

const cssDir = 'css';
const files = fs.readdirSync(cssDir).filter(f => f.endsWith('.css') && f !== 'all.css');

// Parse CSS into rules: { selector, properties }
function parseCSS(css) {
  const rules = [];
  const ruleRegex = /([^{}]+)\{([^{}]+)\}/g;
  let match;
  while ((match = ruleRegex.exec(css)) !== null) {
    const selector = match[1].trim();
    const props = match[2].trim();
    rules.push({ selector, props });
  }
  return rules;
}

// Deduplicate rules by selector, keeping the last occurrence
const allRules = new Map();

files.forEach(file => {
  const content = fs.readFileSync(path.join(cssDir, file), 'utf8');
  const rules = parseCSS(content);
  rules.forEach(rule => {
    allRules.set(rule.selector, rule.props);
  });
});

// Build combined CSS
let combined = '/* Combined CSS - All styles deduplicated */\n\n';
combined += '/* Base styles */\n';
combined += '*, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }\n';
combined += 'html { scroll-behavior: smooth; }\n';
combined += 'body { font-family: "Sora", sans-serif; line-height: 1.6; color: #1f2937; background: #ffffff; }\n\n';

// Group by category
const categories = {
  'Typography': [],
  'Layout': [],
  'Navigation': [],
  'Components': [],
  'Utilities': []
};

allRules.forEach((props, selector) => {
  let category = 'Utilities';
  if (selector.includes('h1') || selector.includes('h2') || selector.includes('h3') || 
      selector.includes('p') || selector.includes('a') || selector.includes('code') ||
      selector.includes('pre') || selector.includes('blockquote')) {
    category = 'Typography';
  } else if (selector.includes('container') || selector.includes('page') || 
             selector.includes('grid') || selector.includes('flex') || selector.includes('section')) {
    category = 'Layout';
  } else if (selector.includes('nav') || selector.includes('lnav') || selector.includes('pnav') || 
             selector.includes('tab') || selector.includes('level')) {
    category = 'Navigation';
  } else if (selector.includes('btn') || selector.includes('card') || selector.includes('quiz') || 
             selector.includes('code-reveal') || selector.includes('panel') || selector.includes('modal')) {
    category = 'Components';
  }
  categories[category].push({ selector, props });
});

Object.entries(categories).forEach(([cat, rules]) => {
  if (rules.length === 0) return;
  combined += `/* ${cat} */\n`;
  rules.forEach(({ selector, props }) => {
    combined += `${selector} {\n  ${props.split(';').filter(p => p.trim()).join(';\n  ')};\n}\n\n`;
  });
});

fs.writeFileSync(path.join(cssDir, 'all.css'), combined);
console.log(`Combined ${allRules.size} unique rules into css/all.css`);
console.log(`Eliminated duplicates from ${files.length} files`);