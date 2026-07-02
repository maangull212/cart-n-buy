const fs = require('fs');
const path = require('path');

// To read the TS file, we can just parse it or require it via ts-node, but regex is easier.
const PRODUCTS_FILE = path.join(__dirname, '../constants/products.ts');
const ARTIFACT_FILE = 'C:/Users/HP/.gemini/antigravity/brain/266f2cc0-c531-4f6f-bc29-53d53b7ed5a8/product_list.md';

let content = fs.readFileSync(PRODUCTS_FILE, 'utf8');

const productRegex = /\{\s*id:\s*\d+,[\s\S]*?name:\s*"([^"]+)",[\s\S]*?category:\s*"([^"]+)",[\s\S]*?subCategory:\s*"([^"]+)",[\s\S]*?\}/g;
const products = [];

let match;
while ((match = productRegex.exec(content)) !== null) {
  products.push({
    name: match[1],
    category: match[2],
    subCategory: match[3]
  });
}

// Group by category -> subcategory
const grouped = {};
for (const p of products) {
  if (!grouped[p.category]) grouped[p.category] = {};
  if (!grouped[p.category][p.subCategory]) grouped[p.category][p.subCategory] = [];
  grouped[p.category][p.subCategory].push(p.name);
}

let md = `# Total Product List (${products.length} Products)\n\n`;
md += `This document contains the complete list of all products currently available in the database, grouped by category and subcategory.\n\n`;

for (const cat in grouped) {
  md += `## ${cat.toUpperCase()}\n\n`;
  for (const sub in grouped[cat]) {
    md += `### ${sub}\n`;
    for (const name of grouped[cat][sub]) {
      md += `- ${name}\n`;
    }
    md += `\n`;
  }
}

fs.writeFileSync(ARTIFACT_FILE, md, 'utf8');
console.log('Markdown report generated at', ARTIFACT_FILE);
