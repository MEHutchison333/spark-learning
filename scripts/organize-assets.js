#!/usr/bin/env node

/**
 * Asset Organization Script
 * Helps organize and manage Google Play Store assets
 */

const fs = require('fs');
const path = require('path');

const ASSET_STRUCTURE = {
  'icons': {
    'app-icon.png': '512x512px - Main app icon',
    'feature-graphic.png': '1024x500px - Feature banner'
  },
  'screenshots': {
    'phone': 'Phone screenshots (1080x1920px recommended)',
    'tablet': 'Tablet screenshots (2560x1440px recommended)'
  },
  'graphics': {
    'promo-video.mp4': 'App promotional video',
    'preview-video.mp4': 'App preview video',
    'banner.png': 'Promotional banner'
  },
  'copy': {
    'app-title.txt': 'App name (50 chars max)',
    'short-description.txt': 'Short description (80 chars max)',
    'full-description.txt': 'Full description (4000 chars max)',
    'changelog.txt': 'Version changelog'
  }
};

const GOOGLE_PLAY_ASSETS_DIR = path.join(__dirname, '..', 'google-play-assets');

function createAssetDirectories() {
  console.log('📁 Creating asset directory structure...\n');

  Object.keys(ASSET_STRUCTURE).forEach(category => {
    const categoryPath = path.join(GOOGLE_PLAY_ASSETS_DIR, category);
    
    if (!fs.existsSync(categoryPath)) {
      fs.mkdirSync(categoryPath, { recursive: true });
      console.log(`✅ Created: ${category}/`);
    } else {
      console.log(`✓ Exists: ${category}/`);
    }
  });
}

function printAssetGuide() {
  console.log('\n📋 Google Play Store Asset Guide\n');
  console.log('=' .repeat(50));

  Object.entries(ASSET_STRUCTURE).forEach(([category, items]) => {
    console.log(`\n📂 ${category.toUpperCase()}/`);
    console.log('-'.repeat(50));
    
    if (typeof items === 'object' && !Array.isArray(items)) {
      Object.entries(items).forEach(([file, description]) => {
        console.log(`  • ${file}`);
        console.log(`    └─ ${description}`);
      });
    }
  });

  console.log('\n' + '=' .repeat(50));
  console.log('\n📝 Next Steps:\n');
  console.log('1. Add your icon files to google-play-assets/icons/');
  console.log('2. Add your screenshots to google-play-assets/screenshots/');
  console.log('3. Add your media to google-play-assets/graphics/');
  console.log('4. Add your text content to google-play-assets/copy/');
  console.log('\n💡 Tip: Use scripts/generate-assets.js to create resized images\n');
}

function listExistingAssets() {
  console.log('\n📊 Current Assets Status\n');
  console.log('=' .repeat(50));

  Object.keys(ASSET_STRUCTURE).forEach(category => {
    const categoryPath = path.join(GOOGLE_PLAY_ASSETS_DIR, category);
    
    if (fs.existsSync(categoryPath)) {
      const files = fs.readdirSync(categoryPath).filter(f => 
        !f.startsWith('.')
      );
      
      console.log(`\n📂 ${category}/`);
      if (files.length === 0) {
        console.log(`   └─ (empty)`);
      } else {
        files.forEach(file => {
          const filePath = path.join(categoryPath, file);
          const stats = fs.statSync(filePath);
          const size = (stats.size / 1024).toFixed(2);
          console.log(`   ✓ ${file} (${size}KB)`);
        });
      }
    }
  });

  console.log('\n' + '=' .repeat(50) + '\n');
}

// Main execution
async function main() {
  try {
    createAssetDirectories();
    listExistingAssets();
    printAssetGuide();
  } catch (error) {
    console.error('❌ Error:', error.message);
    process.exit(1);
  }
}

main();
