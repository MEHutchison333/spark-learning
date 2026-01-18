/**
 * Asset Helper Utilities
 * TypeScript utilities for managing Google Play Store assets
 */

import fs from 'fs';
import path from 'path';

export interface AssetFile {
  name: string;
  path: string;
  size: number;
  type: 'icon' | 'screenshot' | 'graphic' | 'copy' | 'other';
}

export interface AssetStats {
  total: number;
  byType: Record<string, number>;
  byCategory: Record<string, number>;
}

const GOOGLE_PLAY_ASSETS_DIR = path.join(process.cwd(), 'google-play-assets');

/**
 * Get all assets in a specific category
 */
export function getAssetsByCategory(category: string): AssetFile[] {
  const categoryPath = path.join(GOOGLE_PLAY_ASSETS_DIR, category);
  
  if (!fs.existsSync(categoryPath)) {
    return [];
  }

  return fs.readdirSync(categoryPath)
    .filter(file => !file.startsWith('.'))
    .map(file => {
      const filePath = path.join(categoryPath, file);
      const stats = fs.statSync(filePath);
      
      return {
        name: file,
        path: filePath,
        size: stats.size,
        type: determineAssetType(file),
      };
    });
}

/**
 * Get all assets with statistics
 */
export function getAllAssets(): AssetFile[] {
  const categories = ['icons', 'screenshots', 'graphics', 'copy'];
  const allAssets: AssetFile[] = [];

  categories.forEach(category => {
    allAssets.push(...getAssetsByCategory(category));
  });

  return allAssets;
}

/**
 * Get asset statistics
 */
export function getAssetStats(): AssetStats {
  const assets = getAllAssets();
  
  const stats: AssetStats = {
    total: assets.length,
    byType: {},
    byCategory: {},
  };

  assets.forEach(asset => {
    stats.byType[asset.type] = (stats.byType[asset.type] || 0) + 1;
  });

  return stats;
}

/**
 * Validate asset meets requirements
 */
export function validateAsset(
  filePath: string,
  category: string
): { valid: boolean; errors: string[] } {
  const errors: string[] = [];
  const fileName = path.basename(filePath);

  // Check file exists
  if (!fs.existsSync(filePath)) {
    errors.push(`File does not exist: ${filePath}`);
    return { valid: false, errors };
  }

  const stats = fs.statSync(filePath);

  // Icon validation
  if (category === 'icons') {
    if (stats.size > 2 * 1024 * 1024) {
      errors.push('Icon size exceeds 2MB');
    }
  }

  // Screenshot validation
  if (category === 'screenshots') {
    if (stats.size > 5 * 1024 * 1024) {
      errors.push('Screenshot size exceeds 5MB');
    }
  }

  // Copy validation
  if (category === 'copy') {
    if (fileName.includes('title') && stats.size > 50 * 1024) {
      errors.push('App title file too large (max 50 chars)');
    }
    if (fileName.includes('short-description') && stats.size > 80 * 1024) {
      errors.push('Short description too large (max 80 chars)');
    }
    if (fileName.includes('full-description') && stats.size > 4 * 1024 * 1024) {
      errors.push('Full description too large (max 4000 chars)');
    }
  }

  return {
    valid: errors.length === 0,
    errors,
  };
}

/**
 * Get missing required assets
 */
export function getMissingAssets(): string[] {
  const required = [
    'icons/app-icon-512.png',
    'copy/app-title.txt',
    'copy/short-description.txt',
    'copy/full-description.txt',
  ];

  return required.filter(asset => {
    const filePath = path.join(GOOGLE_PLAY_ASSETS_DIR, asset);
    return !fs.existsSync(filePath);
  });
}

/**
 * Copy asset to category
 */
export function copyAssetToCategory(
  sourcePath: string,
  category: string,
  newName?: string
): boolean {
  const categoryPath = path.join(GOOGLE_PLAY_ASSETS_DIR, category);
  
  if (!fs.existsSync(categoryPath)) {
    fs.mkdirSync(categoryPath, { recursive: true });
  }

  const fileName = newName || path.basename(sourcePath);
  const destPath = path.join(categoryPath, fileName);

  try {
    fs.copyFileSync(sourcePath, destPath);
    return true;
  } catch (error) {
    console.error(`Failed to copy asset: ${error}`);
    return false;
  }
}

/**
 * Determine asset type from filename
 */
function determineAssetType(fileName: string): AssetFile['type'] {
  const ext = path.extname(fileName).toLowerCase();
  
  if (['.png', '.jpg', '.jpeg', '.svg'].includes(ext)) {
    if (fileName.includes('icon') || fileName.includes('logo')) {
      return 'icon';
    }
    if (fileName.includes('screenshot') || fileName.includes('screen')) {
      return 'screenshot';
    }
    return 'graphic';
  }

  if (['.txt', '.md'].includes(ext)) {
    return 'copy';
  }

  return 'other';
}

export default {
  getAssetsByCategory,
  getAllAssets,
  getAssetStats,
  validateAsset,
  getMissingAssets,
  copyAssetToCategory,
};
