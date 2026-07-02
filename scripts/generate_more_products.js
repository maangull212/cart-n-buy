const fs = require('fs');
const path = require('path');

const PRODUCTS_FILE = path.join(__dirname, '../constants/products.ts');

function slugify(str) {
  return str.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
}

const prefixes = [
  "Premium", "Pro", "Deluxe", "Compact", "Heavy-Duty", 
  "Portable", "Ultimate", "Eco-Friendly", "Smart", "Luxury",
  "Classic", "Modern", "Advanced", "Professional", "Everyday"
];

const brands = ["HomeEssentials", "TechPro", "PetLove", "BeautyGlow", "FitLife", "AutoCare", "StyleCo"];

function generateMoreProducts() {
  let content = fs.readFileSync(PRODUCTS_FILE, 'utf8');
  
  // Find the highest ID
  const idRegex = /id:\s*(\d+)/g;
  let match;
  let maxId = 0;
  while ((match = idRegex.exec(content)) !== null) {
    const id = parseInt(match[1], 10);
    if (id > maxId) maxId = id;
  }
  
  // Extract all existing products using a regex pattern
  const productRegex = /\{\s*id:\s*\d+,[\s\S]*?description:\s*"[^"]*",\s*\}/g;
  const existingProductsMatch = content.match(productRegex);
  
  if (!existingProductsMatch) {
    console.log("Could not find products.");
    return;
  }
  
  console.log(`Found ${existingProductsMatch.length} existing products. Generating new ones...`);
  
  let newProductsStr = "";
  
  existingProductsMatch.forEach(prodStr => {
    // Extract info to make a variation
    const nameMatch = prodStr.match(/name:\s*"([^"]+)"/);
    const categoryMatch = prodStr.match(/category:\s*"([^"]+)"/);
    const subCategoryMatch = prodStr.match(/subCategory:\s*"([^"]+)"/);
    const imageMatch = prodStr.match(/image:\s*("[^"]+"|img\([^)]+\))/);
    
    if (nameMatch && categoryMatch && subCategoryMatch) {
      const originalName = nameMatch[1];
      const category = categoryMatch[1];
      const subCategory = subCategoryMatch[1];
      const imageStr = imageMatch ? imageMatch[1] : '"/images/products/placeholder.jpg"';
      
      const prefix = prefixes[Math.floor(Math.random() * prefixes.length)];
      const brand = brands[Math.floor(Math.random() * brands.length)];
      
      const newName = `${prefix} ${originalName}`;
      const newSlug = slugify(newName);
      
      const price = (Math.random() * 60 + 10).toFixed(2);
      const oldPrice = Math.random() > 0.5 ? (parseFloat(price) + Math.random() * 30).toFixed(2) : null;
      const rating = (Math.random() * 0.8 + 4.2).toFixed(1);
      const reviews = Math.floor(Math.random() * 500) + 50;
      const stock = Math.floor(Math.random() * 100) + 10;
      
      maxId++;
      
      newProductsStr += `  {
    id: ${maxId},
    name: "${newName}",
    slug: "${newSlug}",
    price: ${price},
    ${oldPrice ? `oldPrice: ${oldPrice},` : ''}
    category: "${category}",
    subCategory: "${subCategory}",
    image: ${imageStr},
    rating: ${rating},
    reviews: ${reviews},
    stock: ${stock},
    brand: "${brand}",
    description: "Experience the ${prefix.toLowerCase()} version of our popular ${originalName.toLowerCase()}. Built with superior quality and design.",
  },\n`;
    }
  });
  
  // Insert new products before the closing bracket ];
  const insertionPoint = content.lastIndexOf('];');
  if (insertionPoint !== -1) {
    const newContent = content.slice(0, insertionPoint) + newProductsStr + content.slice(insertionPoint);
    fs.writeFileSync(PRODUCTS_FILE, newContent, 'utf8');
    console.log(`Successfully added ${existingProductsMatch.length} new products! Total is now ${existingProductsMatch.length * 2}.`);
  } else {
    console.log("Could not find the end of the PRODUCTS array.");
  }
}

generateMoreProducts();
