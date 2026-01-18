# Google Play Store Assets Management

This guide helps you organize and manage assets for Google Play Store submission.

## Quick Start

### 1. Check Current Assets
```bash
npm run assets:check
```
Shows what assets you have and what's missing.

### 2. Organize Assets
```bash
npm run assets:organize
```
Creates the folder structure and shows where to place assets.

### 3. Generate Resized Assets
```bash
npm run assets:generate
```
Generates resized versions of your images (requires Sharp library).

---

## Folder Structure

```
google-play-assets/
├── icons/                    # App icons
│   ├── app-icon-512.png     # Main icon (512x512px) - REQUIRED
│   ├── feature-graphic.png  # Banner (1024x500px)
│   └── ...
├── screenshots/              # Screenshots
│   ├── phone/               # Phone screenshots (1080x1920px)
│   │   ├── 1.png
│   │   ├── 2.png
│   │   └── ...
│   └── tablet/              # Tablet screenshots (2560x1440px)
│       └── ...
├── graphics/                 # Videos and promotional assets
│   ├── promo-video.mp4      # 15-30 seconds
│   ├── preview-video.mp4    # 15-30 seconds
│   └── banner.png           # Promo banner
└── copy/                     # Text content
    ├── app-title.txt        # 50 chars max - REQUIRED
    ├── short-description.txt # 80 chars max - REQUIRED
    ├── full-description.txt  # 4000 chars max - REQUIRED
    └── changelog.txt        # Version changelog
```

---

## Asset Specifications

### Icons
| File | Size | Format | Notes |
|------|------|--------|-------|
| app-icon-512.png | 512x512px | PNG | Required for Play Store |
| feature-graphic.png | 1024x500px | PNG | Optional but recommended |
| app-icon-192.png | 192x192px | PNG | For Android launcher |
| app-icon-108.png | 108x108px | PNG | For dynamic icons |

### Screenshots
- **Phone**: 1080x1920px (9:16 aspect ratio)
- **Tablet**: 2560x1440px (16:9 aspect ratio)
- **Max files**: 8 per language
- **Max size**: 5MB each
- **Formats**: PNG or JPG

### Copy (Text Content)
| File | Max Length | Purpose |
|------|-----------|---------|
| app-title.txt | 50 chars | App name on Play Store |
| short-description.txt | 80 chars | Below app title |
| full-description.txt | 4000 chars | Full app description |
| changelog.txt | Unlimited | What's new in this version |

**Example:**
```
app-title.txt:
Spark Learning

short-description.txt:
Interactive lessons and assessments for personalized learning

full-description.txt:
Spark Learning is an innovative educational app that provides personalized 
learning experiences. Features include interactive lessons, assessments, 
weekly challenges, and a comprehensive lesson library...
```

---

## Organizing Existing Assets

### Option 1: Manual Organization
1. Place your icon in `google-play-assets/icons/app-icon-512.png`
2. Place screenshots in `google-play-assets/screenshots/phone/` or `tablet/`
3. Create text files in `google-play-assets/copy/`

### Option 2: Using Helper Functions
If you're in JavaScript/TypeScript code:

```typescript
import { copyAssetToCategory, validateAsset } from '@/scripts/asset-helper';

// Copy an asset to a category
copyAssetToCategory('./my-icon.png', 'icons', 'app-icon-512.png');

// Validate an asset
const result = validateAsset('./my-icon.png', 'icons');
if (result.valid) {
  console.log('✅ Icon is valid');
} else {
  console.log('❌ Issues:', result.errors);
}
```

---

## Setting Up Image Resizing

To automatically generate resized versions of your images:

```bash
npm install sharp --save-dev
```

Then use the generate script:
```bash
npm run assets:generate -- --source icons/app-icon-512.png
```

This will create:
- `icons/app-icon-192.png`
- `icons/app-icon-108.png`

---

## Validation

The system validates:

### File Sizes
- Icons: Max 2MB
- Screenshots: Max 5MB
- Videos: Max 500MB

### File Names
- Should be descriptive
- Lowercase with hyphens: `app-icon-512.png`
- Avoid spaces and special characters

### Content Requirements
- App title: 50 chars max
- Short description: 80 chars max
- Full description: 4000 chars max

Check everything:
```bash
npm run assets:check
```

---

## Common Issues & Solutions

### "Missing required assets"
**Solution**: Add the missing files listed in the check output to the appropriate folders.

### "Icon is too large"
**Solution**: Compress using:
- ImageOptim (Mac)
- FileOptimizer (Windows)
- TinyPNG (online)

### "Screenshot resolution incorrect"
**Solution**: Resize to:
- Phone: 1080x1920px
- Tablet: 2560x1440px

### "Text content exceeds limit"
**Solution**: Trim the text in the corresponding .txt file to the character limit.

---

## Pre-Submission Checklist

- [ ] App icon (512x512px) in `icons/`
- [ ] At least 2 screenshots in `screenshots/phone/`
- [ ] App title (50 chars) in `copy/app-title.txt`
- [ ] Short description (80 chars) in `copy/short-description.txt`
- [ ] Full description (4000 chars) in `copy/full-description.txt`
- [ ] All files validated with `npm run assets:check`
- [ ] File sizes within limits
- [ ] No placeholder text or lorem ipsum

---

## Next Steps

1. Run `npm run assets:organize` to see the structure
2. Run `npm run assets:check` to see what's needed
3. Add your assets to the appropriate folders
4. Run `npm run assets:check` again to verify
5. Ready for Google Play Store submission!

---

## Resources

- [Google Play Store Asset Guidelines](https://support.google.com/googleplay/android-developer/answer/1078870)
- [Image Requirements](https://support.google.com/googleplay/android-developer/answer/9866151)
- [Description Guidelines](https://support.google.com/googleplay/android-developer/answer/113475)

---

## Scripts Reference

| Command | Purpose |
|---------|---------|
| `npm run assets:organize` | Create folder structure and show guide |
| `npm run assets:check` | Check which assets are missing/complete |
| `npm run assets:generate` | Generate resized versions of images |

