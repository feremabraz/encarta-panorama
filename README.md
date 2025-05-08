# Encarta Panorama

A modern 360° panorama viewer built with Next.js 15, React 19, and Three.js. Inspired by Microsoft Encarta's immersive panoramas, this application allows you to view and interact with 360° images in your browser.

## Features

- Interactive 360° panorama viewing experience
- Support for standard image formats and TIFF files
- Responsive design that works on desktop and mobile devices
- Intuitive controls for panning and zooming
- Built with modern web technologies

## Tech Stack

- Next.js 15 with App Router
- React 19
- Three.js with React Three Fiber
- Tailwind CSS with shadcn/ui components
- TypeScript
- Biome.js for linting and formatting

## Getting Started

```bash
# Install dependencies
pnpm install

# Run the development server
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the panorama viewer in action.

## Usage

The PanoramaViewer component accepts the following props:

- `imageUrl`: URL to the panorama image (required)
- `initialFov`: Initial field of view in degrees (default: 75)
- `minFov`: Minimum field of view in degrees (default: 30)
- `maxFov`: Maximum field of view in degrees (default: 90)

## Controls

- Click and drag to look around
- Scroll to zoom in and out
- Touch controls supported on mobile devices
