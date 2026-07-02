const fs = require('fs');
const path = require('path');

const PRODUCTS_FILE = path.join(__dirname, '../constants/products.ts');

function generateLoremFlickrImage(name, id) {
  // Remove premium prefixes so we get the base noun
  const cleanName = name.replace(/Premium|Pro|Deluxe|Compact|Heavy-Duty|Portable|Ultimate|Eco-Friendly|Smart|Luxury|Classic|Modern|Advanced|Professional|Everyday/gi, '').trim();
  // Get the first 2 words of the clean name to use as a search keyword
  const keywords = encodeURIComponent(cleanName.split(' ').slice(0, 2).join(','));
  return `"https://loremflickr.com/600/600/${keywords}?random=${id}"`;
}

function updateImages() {
  let content = fs.readFileSync(PRODUCTS_FILE, 'utf8');

  // Replace images in the format: image: "..." or image: img(...)
  const newContent = content.replace(/\{\s*id:\s*(\d+),([\s\S]*?)name:\s*"([^"]+)",([\s\S]*?)image:\s*[^,]+,([\s\S]*?)\}/g, (match, idStr, part1, name, part2, part3) => {
    const newImageUrl = generateLoremFlickrImage(name, idStr);
    return `{
    id: ${idStr},${part1}name: "${name}",${part2}image: ${newImageUrl},${part3}}`;
  });

  fs.writeFileSync(PRODUCTS_FILE, newContent, 'utf8');
  console.log('Successfully updated all product images to use LoremFlickr with unique dynamic keywords!');
}

updateImages();
