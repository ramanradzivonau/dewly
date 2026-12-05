import {
  combinePresetAndAppleSplashScreens,
  defineConfig,
  minimal2023Preset,
} from '@vite-pwa/assets-generator/config'

// Icons and iOS splash screens are generated from public/dewly-mark.svg (a copy of
// docs/assets/dewly-mark.svg). Run `npm run generate-pwa-assets` after changing the mark.
// The app is portrait-only: delete the generated apple-splash-landscape-*.png files. The
// splash <link> tags in index.html are written by hand, since the printed ones name files
// that don't exist ("-light-").
// These mirror `primary` and `bg` in src/styles/tokens.css.
const brandGreen = '#0E3A25'
const appBg = '#E9EFE8'

export default defineConfig({
  headLinkOptions: { preset: '2023' },
  preset: combinePresetAndAppleSplashScreens(
    {
      ...minimal2023Preset,
      // Full-bleed green so the rounded corners of the mark don't show on Android masks or iOS.
      maskable: { ...minimal2023Preset.maskable, resizeOptions: { background: brandGreen } },
      apple: { ...minimal2023Preset.apple, padding: 0, resizeOptions: { background: brandGreen } },
    },
    {
      // The mark centered on the app background, so launch fades straight into the first screen.
      padding: 0.6,
      resizeOptions: { background: appBg, fit: 'contain' },
      png: { compressionLevel: 9, quality: 80 },
    },
    // iPhones that run iOS 17+ (the push-capable PWA baseline); same-size models share a file.
    [
      'iPhone 17 Pro Max',
      'iPhone 17 Pro',
      'iPhone Air',
      'iPhone 17',
      'iPhone 16 Pro Max',
      'iPhone 16 Pro',
      'iPhone 16 Plus',
      'iPhone 16',
      'iPhone 16e',
      'iPhone 15 Pro Max',
      'iPhone 15 Pro',
      'iPhone 15 Plus',
      'iPhone 15',
      'iPhone 14 Pro Max',
      'iPhone 14 Pro',
      'iPhone 14 Plus',
      'iPhone 14',
      'iPhone 13 Pro Max',
      'iPhone 13 Pro',
      'iPhone 13',
      'iPhone 13 mini',
      'iPhone 12 Pro Max',
      'iPhone 12 Pro',
      'iPhone 12',
      'iPhone 12 mini',
      'iPhone 11 Pro Max',
      'iPhone 11 Pro',
      'iPhone 11',
      'iPhone XS Max',
      'iPhone XS',
      'iPhone XR',
      'iPhone SE 4.7"',
    ],
  ),
  images: ['public/dewly-mark.svg'],
})
