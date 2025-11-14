# ClonePDF

A simple, modern web application for duplicating PDF pages. Clone and multiply PDF pages instantly with a clean, intuitive interface.

## Features

- **Lightning Fast** - Process PDFs instantly in your browser
- **100% Private** - All processing happens locally, files never leave your device
- **Simple & Intuitive** - Clean interface with no learning curve
- **Flexible Options** - Choose how many copies and how to arrange them
- **Free Forever** - No subscriptions, no watermarks, no limits
- **Works Everywhere** - Desktop, tablet, or mobile-friendly

## How It Works

1. **Upload Your PDF** - Drag and drop or browse for your PDF file
2. **Configure Options** - Choose the number of copies per page and arrangement order
3. **Download Result** - Click the clone button and download your duplicated PDF

## Getting Started

### Running the Application

Since ClonePDF is a pure front-end application with no build process, you have several easy options to run it:

#### Option 1: Direct File Opening
Simply double-click `index.html` or open it directly in your browser:
```bash
# On macOS
open index.html

# On Linux
xdg-open index.html

# On Windows
start index.html
```

#### Option 2: Using a Local Web Server (Recommended)
For the best experience, serve the files using a local web server:

**Using Python:**
```bash
# Python 3
python -m http.server 8000

# Python 2
python -m SimpleHTTPServer 8000
```
Then open `http://localhost:8000` in your browser.

**Using Node.js (with npx):**
```bash
npx serve
# or
npx http-server
```

**Using PHP:**
```bash
php -S localhost:8000
```

**Using VS Code:**
Install the "Live Server" extension and right-click on `index.html` → "Open with Live Server"

#### Option 3: Drag and Drop
Simply drag the `index.html` file into an open browser window.

### Requirements
- A modern web browser (Chrome, Firefox, Safari, Edge)
- No installation or dependencies needed
- No internet connection required (after initial load)

## Usage

1. Open the application using any of the methods above
2. Upload your PDF file by dragging and dropping or using the file picker
3. Configure your cloning options
4. Click "Clone PDF" to process
5. Download your duplicated PDF

## Options

- **Number of Copies per Page**: Choose how many times each page should be duplicated (1-10)
- **Maintain Page Order**: 
  - ✓ Checked: Pages are duplicated in sequence (e.g., 1, 1, 2, 2, 3, 3)
  - ✗ Unchecked: All copies are grouped together (e.g., 1, 2, 3, 1, 2, 3)

## Technology Stack

- Pure HTML5, CSS3, and JavaScript
- [PDF-Lib](https://pdf-lib.js.org/) for PDF manipulation
- No backend required - fully client-side application

## Privacy

ClonePDF processes all files locally in your browser. No files are uploaded to any server, ensuring complete privacy and security for your documents.

## Browser Support

Works on all modern browsers that support:
- ES6+ JavaScript
- FileReader API
- Blob API
- Modern CSS (Grid, Flexbox)

## License

MIT License - feel free to use, modify, and distribute as needed.
