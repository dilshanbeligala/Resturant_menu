# Images Folder

Place your images here:

- `banner.jpg` - Main banner image for the header (recommended size: 1200x200px)
- Menu item images can also be stored here

For now, the app uses placeholder images from Unsplash. Replace them with your own images by:
1. Adding your image to this folder
2. Importing it in App.tsx: `import bannerImage from './assets/images/banner.jpg'`
3. Using it in the component: `<img src={bannerImage} ... />`
