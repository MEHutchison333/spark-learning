#!/usr/bin/env node

/**
 * Asset Checker Script
 * Checks for missing and incomplete assets
 */

const fs = require('fs');
const path = require('path');

const GOOGLE_PLAY_ASSETS_DIR = path.join(__dirname, '..', 'google-play-assets');

const REQUIRED_ASSETS = {
  'icons': [
    { file: 'app-icon-512.png', desc: 'Main app icon (512x512px)' },
  ],
  'copy': [
    { file: 'app-title.txt', desc: 'App title (50 chars max)' },
    { file: 'short-description.txt', desc: 'Short description (80 chars max)' },
    { file: 'full-description.txt', desc: 'Full description (4000 chars max)' },
  ],
};

const OPTIONAL_ASSETS = {
  'icons': [
    { file: 'feature-graphic.png', desc: 'Feature graphic (1024x500px)' },
  ],
  'screenshots': [
    { file: 'phone/', desc: 'Phone screenshots' },
    { file: 'tablet/', desc: 'Tablet screenshots' },
  ],
  'graphics': [
    { file: 'promo-video.mp4', desc: 'Promo video' },
    { file: 'preview-video.mp4', desc: 'Preview video' },
    { file: 'banner.png', desc: 'Promotional banner' },
  ],
};

function checkAssets() {
  console.log('\n🔍 Asset Checker\n');
  console.log('='.repeat(60));

  let requiredMissing = [];
  let optionalMissing = [];
  let totalFiles = 0;

  // Check required assets
  console.log('\n📋 REQUIRED ASSETS:');
  console.log('-'.repeat(60));

  Object.entries(REQUIRED_ASSETS).forEach(([category, assets]) => {
    assets.forEach(asset => {
      const assetPath = path.join(GOOGLE_PLAY_ASSETS_DIR, category, asset.file);
      const exists = fs.existsSync(assetPath);

      if (exists) {
        totalFiles++;
        const stats = fs.statSync(assetPath);
        const size = (stats.size / 1024).toFixed(2);
        console.log(`✅ ${category}/${asset.file} (${size}KB)`);
        console.log(`   └─ ${asset.desc}`);
      } else {
        requiredMissing.push(`${category}/${asset.file}`);
        console.log(`❌ ${category}/${asset.file}`);
        console.log(`   └─ ${asset.desc}`);
      }
    });
  });

  // Check optional assets
  console.log('\n\n🎁 OPTIONAL ASSETS:');
  console.log('-'.repeat(60));

  Object.entries(OPTIONAL_ASSETS).forEach(([category, assets]) => {
    assets.forEach(asset => {
      const assetPath = path.join(GOOGLE_PLAY_ASSETS_DIR, category, asset.file);
      const exists = fs.existsSync(assetPath);

      if (exists) {
        totalFiles++;
        if (fs.statSync(assetPath).isDirectory()) {
          const count = fs.readdirSync(assetPath).length;
          console.log(`✅ ${category}/${asset.file} (${count} files)`);
        } else {
          const stats = fs.statSync(assetPath);
          const size = (stats.size / 1024).toFixed(2);
          console.log(`✅ ${category}/${asset.file} (${size}KB)`);
        }
        console.log(`   └─ ${asset.desc}`);
      } else {
        optionalMissing.push(`${category}/${asset.file}`);
        console.log(`⭕ ${category}/${asset.file}`);
        console.log(`   └─ ${asset.desc}`);
      }
    });
  });

  // Summary
  console.log('\n\n' + '='.repeat(60));
  console.log('\n📊 SUMMARY:\n');
  console.log(`Total assets found: ${totalFiles}`);
  console.log(`Required missing: ${requiredMissing.length}`);
  console.log(`Optional missing: ${optionalMissing.length}`);

  if (requiredMissing.length > 0) {
    console.log('\n⚠️  REQUIRED ASSETS TO ADD:');
    requiredMissing.forEach(asset => {
      console.log(`  • ${asset}`);
    });
  }

  if (optionalMissing.length > 0) {
    console.log('\n💡 RECOMMENDED TO ADD:');
    optionalMissing.forEach(asset => {
      console.log(`  • ${asset}`);
    });
  }

  console.log('\n' + '='.repeat(60) + '\n');

  return requiredMissing.length === 0;
}

// Run the checker
const allRequiredPresent = checkAssets();
process.exit(allRequiredPresent ? 0 : 1);
