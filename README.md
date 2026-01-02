# Dancing Elf Face App

Turn yourself into a dancing Christmas elf! This fun web app lets you capture your face via webcam or upload a photo, then transforms you into an animated dancing elf.

## Features

- **Camera Capture**: Use your webcam to take a photo
- **Photo Upload**: Upload an existing photo from your device
- **Face Detection**: Automatically detects and extracts your face
- **Dancing Animation**: Watch your face dance on an elf body with festive animations
- **Fully Frontend**: No backend required - everything runs in the browser
- **Mobile Friendly**: Responsive design works on all devices

## How It Works

1. Click "Start Camera" to access your webcam, or "Upload Photo" to use an existing image
2. Click "Capture & Elfify!" to capture your face
3. The app extracts your face and places it on a dancing elf character
4. Enjoy your dancing elf! Click "Try Again" to create another one

## Technologies Used

- **HTML5**: Structure and canvas for image processing
- **CSS3**: Festive styling and dancing animations
- **JavaScript**: Face detection and image manipulation
- **MediaPipe**: Face mesh detection (loaded via CDN)

## Deploy to Netlify

### Option 1: Drag and Drop

1. Create a Netlify account at [netlify.com](https://netlify.com)
2. Drag and drop the entire project folder to the Netlify dashboard
3. Your app will be live instantly!

### Option 2: Git Integration

1. Push this code to a GitHub repository
2. Connect your GitHub account to Netlify
3. Select the repository and deploy
4. Netlify will automatically build and deploy your app

### Option 3: Netlify CLI

```bash
# Install Netlify CLI
npm install -g netlify-cli

# Deploy
netlify deploy --prod
```

## Local Development

Simply open `index.html` in a modern web browser. For best results, use a local server:

```bash
# Using Python
python -m http.server 8000

# Using Node.js
npx serve
```

Then visit `http://localhost:8000`

## Browser Requirements

- Modern browser with camera support (Chrome, Firefox, Safari, Edge)
- JavaScript enabled
- Camera permissions granted

## Privacy

All processing happens locally in your browser. No images are uploaded to any server.

## License

Free to use and modify!

Enjoy your dancing elf transformation!
