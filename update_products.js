const fs = require('fs');
const path = require('path');

const productsFilePath = path.join(__dirname, 'constants', 'products.ts');
let productsContent = fs.readFileSync(productsFilePath, 'utf8');

const imagesBaseDir = path.join(__dirname, 'public', 'images', 'products');
const folders = fs.readdirSync(imagesBaseDir).filter(f => fs.statSync(path.join(imagesBaseDir, f)).isDirectory());

// We need to parse and update the JS object in products.ts.
// Since it's a TS file with a specific format, we can use regex to find and replace.
// But it's safer to extract the JSON-like array, modify it, and put it back.
// Since we only need to update the `image` and `images` properties, we can do it with regex on a per-product basis.

for (const folder of folders) {
    const folderPath = path.join(imagesBaseDir, folder);
    const files = fs.readdirSync(folderPath).filter(f => f.match(/\.(jpg|jpeg|png|gif)$/i));
    
    // Sort files to ensure main-image-1 is first
    files.sort((a, b) => {
        // extract numbers for better sorting if needed, or simple localeCompare
        return a.localeCompare(b, undefined, { numeric: true, sensitivity: 'base' });
    });

    if (files.length > 0) {
        const encodedFolder = encodeURIComponent(folder).replace(/%20/g, '%20'); // Next.js handles spaces, but %20 is safer in URLs
        
        const mainImage = `/images/products/${encodedFolder}/${files[0]}`;
        const allImages = files.map(f => `"/images/products/${encodedFolder}/${f}"`).join(',\n      ');
        
        // Find the product block. We look for `name: "Folder Name",`
        // Then we look for the `image:` property and `images:` property within that block.
        
        // Escape regex special chars in folder name just in case
        const escapedName = folder.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
        
        // Regex to match from `name: "Folder",` up to the next `},`
        const blockRegex = new RegExp(`name:\\s*"${escapedName}",([\\s\\S]*?)(?:\\n\\s*},)`, 'g');
        
        productsContent = productsContent.replace(blockRegex, (match, p1) => {
            let modifiedBlock = p1;
            
            // Replace image
            if (modifiedBlock.includes('image:')) {
                modifiedBlock = modifiedBlock.replace(/image:\s*".*?"/, `image: "${mainImage}"`);
            } else {
                // If it doesn't exist, we'd add it, but it should exist.
            }
            
            // Replace or add images
            if (modifiedBlock.includes('images:')) {
                modifiedBlock = modifiedBlock.replace(/images:\s*\[[\s\S]*?\]/, `images: [\n      ${allImages}\n    ]`);
            } else {
                // Insert images right after image
                modifiedBlock = modifiedBlock.replace(/(image:\s*".*?",)/, `$1\n    images: [\n      ${allImages}\n    ],`);
            }
            
            return `name: "${folder}",${modifiedBlock}\n  },`;
        });
    }
}

fs.writeFileSync(productsFilePath, productsContent, 'utf8');
console.log('Done updating products.ts');
