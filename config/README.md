# Categories Configuration

Configuration guide for managing Ethiopian Protestant gospel categories and YouTube playlists in **Worshipping Jesus as Lord**.

## Usage

Add categories with YouTube playlist IDs. Each category appears in the website's navigation, allowing visitors to browse organized gospel music and worship videos.

The platform currently uses the **Ethiopian Protestant Gospel** category with multiple YouTube playlists.

## Category Fields

| Field | Description |
|---|---|
| `id` | Unique category identifier used internally |
| `name` | Category name displayed in the navigation |
| `icon` | Icon representing the category |
| `playlists` | Array of YouTube playlists included in the category |

## Playlist Fields

| Field | Description |
|---|---|
| `id` | YouTube playlist ID |
| `name` | Display name of the playlist |

## Available Icons

The following icons can be used for categories:

| Icon | Description |
|---|---|
| `video-camera` | Video collections |
| `game-controller` | Gaming |
| `film` | Movies and films |
| `music` | Gospel songs and worship music |
| `book` | Bible studies and teachings |
| `star` | Featured content |
| `heart` | Christian inspiration |
| `folder` | General collections |
| `smartphone` | YouTube Shorts |
| `zap` | Short and quick content |

**Recommendation:** Use `music` for Ethiopian Protestant gospel music collections.

## Example Configuration

```json
{
  "categories": [
    {
      "id": "ethiopian-protestant-gospel",
      "name": "Ethiopian Protestant Gospel",
      "icon": "music",
      "playlists": [
        {
          "id": "PLxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx",
          "name": "Ethiopian Gospel Worship"
        },
        {
          "id": "PLyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyy",
          "name": "Ethiopian Protestant Songs"
        }
      ]
    }
  ]
}
```

Replace the example playlist IDs with your actual YouTube playlist IDs.

## Finding YouTube Playlist IDs

1. Open the YouTube playlist.
2. Copy its URL.
3. Find the value after `list=`.

Example:

```text
https://www.youtube.com/playlist?list=PLxxxxxxxxxx
```

Playlist ID:

```text
PLxxxxxxxxxx
```

## Organizing Gospel Playlists

You can organize playlists based on their content, for example:

- Ethiopian Protestant Gospel
- Worship and Praise
- Gospel Music Collections
- Christian Worship Ministries
- Amharic Gospel Songs

These are organizational ideas; add them as separate categories only when you want them to appear separately in your navigation.

## Project Configuration Files

| File | Purpose |
|---|---|
| `config/categories.json` | YouTube categories and playlists |
| `config/site.json` | Website name, branding, theme, and feature settings |
| `config/METADATA.md` | Video metadata format for series, dates, members, and other information |

## Notes

- Every category must have a unique ID.
- Every playlist must have a valid YouTube playlist ID.
- Playlist names are customizable.
- You can add multiple playlists to one category.
- Changes to configuration should be saved before restarting or rebuilding the application when necessary.

---

**Worshipping Jesus as Lord**

*Bringing Ethiopian Protestant gospel music and Christian worship content together in one place.*