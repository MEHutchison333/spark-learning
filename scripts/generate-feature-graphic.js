#!/usr/bin/env node

/**
 * Feature Graphic Generator
 * Creates a 1024x500px banner for Google Play Store
 */

const { createCanvas, registerFont } = require('canvas');
const fs = require('fs');
const path = require('path');

async function generateFeatureGraphic() {
  try {
    // Canvas dimensions for feature graphic
    const width = 1024;
    const height = 500;
    
    // Create canvas
    const canvas = createCanvas(width, height);
    const ctx = canvas.getContext('2d');

    // Create gradient background
    const gradient = ctx.createLinearGradient(0, 0, width, height);
    gradient.addColorStop(0, '#ffffff');
    gradient.addColorStop(0.5, '#f0f9ff');
    gradient.addColorStop(1, '#e0f7ff');
    
    // Fill background
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, width, height);

    // Add decorative elements - circles in corners
    ctx.strokeStyle = '#00bfff';
    ctx.lineWidth = 3;
    ctx.globalAlpha = 0.15;
    
    // Top left circle
    ctx.beginPath();
    ctx.arc(150, 150, 120, 0, Math.PI * 2);
    ctx.stroke();
    
    // Bottom right circle
    ctx.beginPath();
    ctx.arc(874, 350, 100, 0, Math.PI * 2);
    ctx.stroke();
    
    ctx.globalAlpha = 1;

    // Add accent line
    ctx.strokeStyle = '#00bfff';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(0, 480);
    ctx.lineTo(1024, 480);
    ctx.stroke();

    // Main heading - "ALL-IN-ONE"
    ctx.font = 'bold 56px Arial, sans-serif';
    ctx.fillStyle = '#00bfff';
    ctx.textAlign = 'left';
    ctx.fillText('ALL-IN-ONE', 60, 80);

    // Sub-heading - "Learning Management"
    ctx.font = '32px Arial, sans-serif';
    ctx.fillStyle = '#333333';
    ctx.fillText('Learning Platform', 60, 130);

    // Key features box
    const boxY = 170;
    const boxHeight = 280;
    
    // Feature 1
    ctx.font = 'bold 18px Arial, sans-serif';
    ctx.fillStyle = '#00bfff';
    ctx.fillText('✓ AI Lesson Plans', 60, boxY + 40);
    
    ctx.font = '14px Arial, sans-serif';
    ctx.fillStyle = '#555555';
    ctx.fillText('Instantly generate accredited lesson plans', 85, boxY + 65);

    // Feature 2
    ctx.font = 'bold 18px Arial, sans-serif';
    ctx.fillStyle = '#1abc9c';
    ctx.fillText('✓ Observations & Assessments', 60, boxY + 110);
    
    ctx.font = '14px Arial, sans-serif';
    ctx.fillStyle = '#555555';
    ctx.fillText('Track child development with precision', 85, boxY + 135);

    // Feature 3
    ctx.font = 'bold 18px Arial, sans-serif';
    ctx.fillStyle = '#f39c12';
    ctx.fillText('✓ Real-Time Insights', 60, boxY + 180);
    
    ctx.font = '14px Arial, sans-serif';
    ctx.fillStyle = '#555555';
    ctx.fillText('Monitor developmental progress instantly', 85, boxY + 205);

    // Right side - tagline
    ctx.font = 'bold 28px Arial, sans-serif';
    ctx.fillStyle = '#ff6b6b';
    ctx.textAlign = 'right';
    ctx.fillText('Where Learning', 960, 250);
    ctx.fillText('Begins...', 960, 290);

    // Save the canvas as PNG
    const outputPath = path.join(__dirname, '..', 'google-play-assets', 'icons', 'feature-graphic.png');
    const stream = fs.createWriteStream(outputPath);
    const pngStream = canvas.createPNGStream();
    
    pngStream.pipe(stream);

    stream.on('finish', () => {
      console.log('✅ Feature graphic created successfully!');
      console.log(`📊 Size: ${width}x${height}px`);
      console.log(`💾 Saved to: google-play-assets/icons/feature-graphic.png`);
    });

    stream.on('error', (err) => {
      console.error('❌ Error creating feature graphic:', err);
      process.exit(1);
    });

  } catch (error) {
    console.error('❌ Error:', error.message);
    process.exit(1);
  }
}

generateFeatureGraphic();
