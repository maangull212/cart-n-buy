const fs = require('fs');
const path = require('path');

const PRODUCTS_FILE = path.join(__dirname, '../constants/products.ts');
const IMAGES_DIR = path.join(__dirname, '../public/images/products');

if (!fs.existsSync(IMAGES_DIR)) {
  fs.mkdirSync(IMAGES_DIR, { recursive: true });
}

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

async function downloadImage(url, filepath) {
  const response = await fetch(url);
  if (!response.ok) throw new Error(`Unexpected response ${response.statusText}`);
  const arrayBuffer = await response.arrayBuffer();
  const buffer = Buffer.from(arrayBuffer);
  fs.writeFileSync(filepath, buffer);
}

async function main() {
  let content = fs.readFileSync(PRODUCTS_FILE, 'utf8');
  
  const productRegex = /slug:\s*"([^"]+)",[\s\S]*?subCategory:\s*"([^"]+)",/g;
  let match;
  const products = [];
  
  while ((match = productRegex.exec(content)) !== null) {
    products.push({
      slug: match[1],
      subCategory: match[2]
    });
  }
  
  console.log(`Found ${products.length} products. Starting download with fetch...`);
  
  let successCount = 0;
  
  for (let i = 0; i < products.length; i++) {
    const p = products[i];
    const filepath = path.join(IMAGES_DIR, `${p.slug}.jpg`);
    
    const words = p.slug.split('-');
    let keyword = words.length > 1 ? words[words.length - 1] : words[0];
    if (keyword === 'set' || keyword === 'kit' || keyword === '2pc' || !keyword) {
        keyword = words[words.length - 2] || p.subCategory;
    }
    
    // Fallback if keyword is still bad
    if (!keyword) keyword = 'product';

    const url = `https://loremflickr.com/600/600/${encodeURIComponent(keyword)},product?lock=${i}`;
    
    try {
      if (!fs.existsSync(filepath) || fs.statSync(filepath).size === 0) {
        process.stdout.write(`Downloading ${i+1}/${products.length}: ${p.slug} (keyword: ${keyword})... `);
        await downloadImage(url, filepath);
        console.log("Done.");
        successCount++;
        await sleep(200);
      }
    } catch (err) {
      console.log("Failed: " + err.message);
    }
  }
  
  console.log(`\nDownloaded ${successCount} new images!`);
  
  console.log("Updating database links...");
  
  // Actually update the DB lines
  content = content.replace(/image:\s*(?:img\([^)]+\)|"[^"]*")/g, (match, offset, string) => {
    const beforeImage = string.substring(Math.max(0, offset - 300), offset);
    const slugMatch = beforeImage.match(/slug:\s*"([^"]+)"/);
    if (slugMatch) {
      return `image: "/images/products/${slugMatch[1]}.jpg"`;
    }
    return match;
  });
  
  fs.writeFileSync(PRODUCTS_FILE, content, 'utf8');
  console.log("Database successfully updated to use local images!");
}

main().catch(console.error);
