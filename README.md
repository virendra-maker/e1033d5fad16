# Railway Scripts Web Application

A modern web application that provides centralized access to JavaScript utility scripts, hosted on Railway.

## Features

- **Clean Web Interface**: Professional UI for accessing and downloading scripts
- **Direct Download**: Download scripts directly from the web interface
- **URL Sharing**: Copy direct URLs to scripts for easy sharing
- **Railway Deployment**: Optimized for Railway hosting platform
- **Responsive Design**: Works seamlessly on desktop and mobile devices

## Available Scripts

1. **TLS-LEGACY.js** - Legacy TLS implementation with advanced features (128 KB)
2. **TLS-SUPERV2.js** - Enhanced TLS SUPER v2 with optimized performance (47 KB)
3. **bypass.js** - Bypass utility script for network operations (24 KB)
4. **http2.js** - HTTP/2 protocol implementation and utilities (24 KB)

## Technology Stack

- **Frontend**: React 19 + TypeScript
- **Styling**: Tailwind CSS 4 + shadcn/ui
- **Build Tool**: Vite
- **Server**: Express.js
- **Hosting**: Railway
- **Package Manager**: pnpm

## Local Development

### Prerequisites

- Node.js 18+ (or use the provided environment)
- pnpm 10+

### Installation

```bash
# Install dependencies
pnpm install

# Start development server
pnpm dev
```

The development server will run at `http://localhost:3000`

### Build for Production

```bash
# Build the application
pnpm build

# Start production server
pnpm start
```

## Deployment on Railway

### Option 1: Deploy from GitHub (Recommended)

1. Push this repository to GitHub
2. Go to [Railway.app](https://railway.app)
3. Create a new project and connect your GitHub repository
4. Railway will automatically detect the Node.js project
5. Configure environment variables if needed
6. Deploy!

### Option 2: Deploy with Railway CLI

```bash
# Install Railway CLI
npm i -g @railway/cli

# Login to Railway
railway login

# Initialize and deploy
railway init
railway up
```

### Option 3: Manual Deployment

1. Fork or clone this repository to GitHub
2. Visit [Railway.app](https://railway.app)
3. Click "New Project" → "Deploy from GitHub"
4. Select this repository
5. Railway will automatically build and deploy

## Environment Variables

The application uses the following environment variables (optional):

- `PORT` - Server port (default: 3000)
- `NODE_ENV` - Environment mode (development/production)

## Project Structure

```
railway-web-app/
├── client/
│   ├── public/
│   │   └── scripts/          # JavaScript utility scripts
│   ├── src/
│   │   ├── pages/            # Page components
│   │   ├── components/       # Reusable UI components
│   │   ├── App.tsx           # Main app component
│   │   └── index.css         # Global styles
│   └── index.html            # HTML entry point
├── server/
│   └── index.ts              # Express server configuration
├── package.json              # Project dependencies
├── railway.json              # Railway configuration
└── Procfile                  # Process file for Railway
```

## Scripts Available

All scripts are served from `/scripts/` directory:

- `GET /scripts/TLS-LEGACY.js` - Download TLS-LEGACY script
- `GET /scripts/TLS-SUPERV2.js` - Download TLS-SUPERV2 script
- `GET /scripts/bypass.js` - Download bypass script
- `GET /scripts/http2.js` - Download http2 script

## Features

### Web Interface

- **Script Cards**: Each script displayed in an organized card layout
- **Download Button**: Direct download functionality
- **Copy URL**: Copy script URLs to clipboard
- **Responsive Grid**: Adapts to different screen sizes
- **Dark Mode Support**: Automatic dark mode detection

### Performance

- Static file serving with aggressive caching
- Optimized build with Vite
- Minimal dependencies for fast load times
- Production-ready configuration

## Troubleshooting

### Port Already in Use

If port 3000 is already in use:

```bash
# Specify a different port
PORT=3001 pnpm start
```

### Build Errors

Clear cache and reinstall:

```bash
rm -rf node_modules pnpm-lock.yaml
pnpm install
pnpm build
```

### Railway Deployment Issues

1. Ensure `Procfile` is present in root directory
2. Check that `package.json` has correct build and start scripts
3. Verify all dependencies are listed in `package.json`
4. Check Railway logs for specific error messages

## License

MIT

## Support

For issues or questions about this application, please create an issue in the GitHub repository.

---

**Hosted on Railway** - Deploy with confidence
