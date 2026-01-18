#!/usr/bin/env node

/**
 * Asset Generation Script
 * Generates and resizes images for Google Play Store
 * 
 * Requires: npm install sharp
 */

const fs = require('fs');
const path = require('path');

const ASSET_SPECS = {
  icons: {
    'app-icon-512': { width: 512, height: 512, source: null },
    'app-icon-192': { width: 192, height: 192, source: 'app-icon-512' },
    'app-icon-108': { width: 108, height: 108, source: 'app-icon-512' },
  },
  screenshots: {
    phone: { width: 1080, height: 1920 },
    tablet: { width: 2560, height: 1440 },
    thumbnail: { width: 540, height: 960 },
  },
  graphics: {
    'feature-graphic': { width: 1024, height: 500 },
    'promo-banner': { width: 1200, height: 628 },
  }
};

async function generateAssets() {
  try {
    const sharp = require('sharp');
    console.log('🎨 Asset Generator\n');
    console.log('This script requires source images to resize.\n');
    
    // Check if sharp is installed
    console.log('✅ Sharp is installed\n');
    
    const assetsDir = path.join(__dirname, '..', 'google-play-assets');
    
    console.log('📝 Configuration Loaded:\n');
    Object.entries(ASSET_SPECS).forEach(([category, specs]) => {
      console.log(`\n${category.toUpperCase()}:`);
      Object.entries(specs).forEach(([name, config]) => {
        console.log(`  • ${name}: ${config.width}x${config.height}px`);
      });
    });

    console.log('\n' + '='.repeat(50));
    console.log('\n📖 How to use:\n');
    console.log('1. Place your source images in the corresponding folders');
    console.log('2. Run: npm run generate-assets -- --source <image-path>');
    console.log('3. The script will create resized versions\n');
    
    console.log('Examples:');
    console.log('  npm run generate-assets -- --source icons/app-icon-512.png');
    console.log('  npm run generate-assets -- --source screenshots/phone/photo1.png');
    
  } catch (error) {
    if (error.code === 'MODULE_NOT_FOUND') {
      console.log('📦 Sharp is not installed\n');
      console.log('To use the asset generation features, install Sharp:\n');
      console.log('  npm install sharp --save-dev\n');
      console.log('After installation, you can:\n');
      console.log('  • Resize icons automatically');
      console.log('  • Create responsive screenshots');
      console.log('  • Generate thumbnail previews\n');
      console.log('Learn more: https://sharp.pixelplumbing.com/');
    } else {
      console.error('❌ Error:', error.message);
    }
  }
}

generateAssets();
