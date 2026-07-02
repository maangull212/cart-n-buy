const fs = require('fs');
const path = require('path');

const PRODUCTS_FILE = path.join(__dirname, '../constants/products.ts');

function reduceProducts() {
  const content = fs.readFileSync(PRODUCTS_FILE, 'utf8');

  // Find the start of the PRODUCTS array
  const arrayStart = content.indexOf('export const PRODUCTS: Product[] = [');
  if (arrayStart === -1) {
    console.log("Could not find PRODUCTS array");
    return;
  }

  const prefix = content.slice(0, arrayStart + 'export const PRODUCTS: Product[] = ['.length);
  
  // Extract all individual product blocks
  // A product block looks like: { ... },
  const productBlocks = [];
  
  // A simple way is to split by "  }," and re-append it.
  // But wait, there might be other nested brackets. We know each product is exactly:
  //   {
  //     id: ...
  //     ...
  //     description: ...
  //   },
  
  const productRegex = /  \{\s*id:\s*\d+,[\s\S]*?description:\s*".*?",\n  \},/g;
  let match;
  while ((match = productRegex.exec(content)) !== null) {
    productBlocks.push(match[0]);
  }

  console.log(`Found ${productBlocks.length} products.`);

  if (productBlocks.length <= 100) {
    console.log("Already 100 or fewer products.");
    return;
  }

  // We want to keep exactly 100 products.
  // Let's try to distribute them across the 31 subcategories, or simply pick the first 100.
  // Actually, the original products array is grouped by category.
  // Let's pick 3 from each subcategory until we reach 100.
  
  // Wait, to do that we need to parse the subcategory from the block.
  const keptBlocks = [];
  const counts = {};
  
  for (const block of productBlocks) {
    const subMatch = block.match(/subCategory:\s*"([^"]+)"/);
    if (subMatch) {
      const sub = subMatch[1];
      if (!counts[sub]) counts[sub] = 0;
      
      // Let's allow up to 4 per subcategory
      if (counts[sub] < 4) {
        keptBlocks.push(block);
        counts[sub]++;
      }
      
      if (keptBlocks.length >= 100) break;
    }
  }

  // If we didn't reach 100, just add more from the ones we skipped
  if (keptBlocks.length < 100) {
    for (const block of productBlocks) {
      if (!keptBlocks.includes(block)) {
        keptBlocks.push(block);
        if (keptBlocks.length >= 100) break;
      }
    }
  }

  console.log(`Keeping ${keptBlocks.length} products.`);

  const newArrayContent = '\n' + keptBlocks.join('\n') + '\n];\n';
  
  // Find where the array ends.
  const suffix = content.slice(content.lastIndexOf('];') + 2); // get anything after ];
  
  const finalContent = prefix + newArrayContent;
  
  fs.writeFileSync(PRODUCTS_FILE, finalContent, 'utf8');
  console.log("Successfully reduced the products to exactly 100!");
}

reduceProducts();
