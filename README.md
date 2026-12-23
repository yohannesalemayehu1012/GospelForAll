# Worshipping Jesus as Lord

A dedicated platform for discovering and watching Ethiopian Protestant gospel music, worship songs, and Christian music videos.

**Worshipping Jesus as Lord** is a customized YouTube playlist viewer built to bring Ethiopian Protestant gospel content together in one place. Browse gospel videos from selected playlists, discover Christian artists and worship ministries, search for videos, and explore additional features such as series grouping and chronological timelines.

Built with **Next.js, React, TypeScript, and Tailwind CSS**, powered by the YouTube Data API v3.

---

## Features

- **Ethiopian Protestant Gospel** — Browse gospel videos collected from multiple YouTube playlists.
- **Artist Discovery** — Explore Ethiopian gospel singers and worship ministries.
- **Featured Videos** — Discover selected gospel videos from the homepage.
- **Search** — Search across available videos, including titles and descriptions.
- **Series** — Group gospel videos into collections using series and episode metadata.
- **Timeline** — Explore videos chronologically.
- **Video Metadata** — Organize videos using custom dates, members, locations, and tags.
- **YouTube Integration** — Watch videos through YouTube embedding.
- **Dark Theme** — A dark interface with a gold accent inspired by the site's worship-focused identity.
- **Responsive Design** — Browse on desktop, tablet, and mobile devices.

## Technology Stack

| Technology | Purpose |
|---|---|
| Next.js 14 | React framework |
| React 18 | User interface |
| TypeScript | Type-safe development |
| Tailwind CSS | Styling |
| YouTube Data API v3 | Retrieve YouTube playlist videos |
| Leaflet | Interactive maps (if enabled) |

## Getting Started

### Prerequisites

- Node.js 20 or later
- npm
- YouTube Data API v3 key

### 1. Clone the repository

```bash
git clone https://github.com/yohannesalemayehu1012/GospelForAll.git
cd GospelForAll
```

### 2. Install dependencies

```bash
npm install
```

### 3. Configure environment variables

Create a `.env.local` file in the project root:

```env
YOUTUBE_API_KEY=your_youtube_api_key
```

Get a YouTube API key from [Google Cloud Console](https://console.cloud.google.com/).

Steps:

1. Create a Google Cloud project.
2. Enable YouTube Data API v3.
3. Create an API key under Credentials.
4. Add the key to `.env.local`.

Keep your API key private. Never commit `.env.local` to GitHub.

### 4. Configure Gospel Playlists

Edit:

```text
config/categories.json
```

Add your YouTube playlists under the Ethiopian Protestant Gospel category.

The application currently uses multiple YouTube playlists to collect gospel videos.

### 5. Start the development server

```bash
npm run dev
```

Open:

```text
http://localhost:3000
```

## Project Configuration

The main configuration files are located in `config/`.

| File | Purpose |
|---|---|
| `categories.json` | YouTube playlists and categories |
| `site.json` | Website branding and feature settings |
| `METADATA.md` | Instructions for adding video metadata |

### Website Branding

The website uses the following configuration:

```json
{
  "name": "Worshipping Jesus as Lord",
  "logoPath": "/icon.png",
  "enableSeries": true,
  "enableTimeline": true,
  "enableMap": false,
  "primaryColor": "#D6A84B",
  "defaultColorScheme": "dark"
}
```

## Series and Video Metadata

Videos can be organized into series using metadata added to their YouTube descriptions.

Example:

```text
--- Metadata ---
Series: Ethiopian Gospel Worship
Episode: 1
```

Videos sharing the same series name are grouped together.

For additional metadata formats, see:

```text
config/METADATA.md
```

## Production

Build the application:

```bash
npm run build
```

Start the production server:

```bash
npm run start
```

## Deployment

This Next.js application can be deployed to platforms that support Next.js.

**Recommended: Vercel**

1. Push the project to GitHub.
2. Import the repository into [Vercel](https://vercel.com/).
3. Add `YOUTUBE_API_KEY` under Environment Variables.
4. Deploy the application.

## Project Purpose

The purpose of **Worshipping Jesus as Lord** is to make Ethiopian Protestant gospel music and worship content easier to discover and enjoy through one organized platform.

> Worshipping Jesus as Lord — Bringing Gospel Music Together.

---

**Developed by Yohannes Alemayehu**

[GitHub](https://github.com/yohannesalemayehu1012) · [Portfolio](https://yohannes-alemayehu-portfolio.vercel.app)