# Video Metadata Format

**Worshipping Jesus as Lord** supports custom metadata in YouTube video descriptions. Metadata helps organize Ethiopian Protestant gospel songs, worship videos, singers, worship ministries, and gospel series.

Metadata is optional. Videos without metadata continue to work normally, using YouTube's original publication date and description.

## 1. Metadata Format

Add a metadata section at the end of a YouTube video description.

Example:

```text
A beautiful Ethiopian Protestant gospel worship song.
May this song encourage you to worship Jesus Christ.

===== Metadata =====
Date: 2025-01-30
Members: Singer Name, Worship Team
Series: Ethiopian Gospel Worship
Episode: 1
Location: Ethiopia
Tags: Gospel, Worship, Protestant
```

## 2. The Metadata Marker

The metadata section begins with a marker containing the word `Metadata`.

Recommended format:

```text
===== Metadata =====
```

Supported separators:
- `=` (equals signs)
- `-` (hyphens)
- `#` (hash symbols)

Rules:
- At least three separator characters on each side.
- The word Metadata is case-insensitive.
- Spaces around Metadata are optional.

## 3. Supported Metadata Fields

### Date

Overrides the original YouTube publication date for display and chronological sorting.

Supported formats:

| Format | Example |
|---|---|
| DD.MM.YYYY | 30.01.2025 |
| YYYY-MM-DD | 2025-01-30 |
| MM/DD/YYYY | 01/30/2025 |

```text
Date: 2025-01-30
```

### Members

Names of singers, worship leaders, musicians, or people featured in the video.

```text
Members: Aster Abebe, Worship Team
```

### Series

Groups related gospel videos into one collection.

```text
Series: Ethiopian Gospel Worship
```

Videos with the same series name appear together in the Series section.

### Episode

Specifies the episode number within a series.

```text
Episode: 1
```

### Location

Identifies where a worship event, concert, or recording took place.

```text
Location: Addis Ababa, Ethiopia
```

### Coordinates

GPS coordinates for placing a video on the interactive map when the map feature is enabled.

```text
Coordinates: 9.03, 38.74
```

Format: `latitude, longitude`.

### Tags

Comma-separated keywords for describing and organizing video content.

```text
Tags: Gospel, Worship, Praise, Ethiopian Protestant
```

### Route

Defines a route displayed on the map when map functionality is enabled.

Supports raw coordinates or Google's encoded polyline format.

### RouteWaypoints

Provides waypoints for automatic route calculation using OpenRouteService.

Requires `OPENROUTESERVICE_API_KEY` in `.env.local`.

### RouteProfile

Defines the travel profile used with RouteWaypoints.

Available profiles include:
- `driving-car`
- `cycling-regular`
- `cycling-mountain`
- `cycling-road`
- `cycling-electric`
- `foot-walking`
- `foot-hiking`

Defaults to `foot-hiking` if not specified.

### Custom Fields

Additional key-value fields are accepted and stored for possible future features.

```text
Ministry: Example Worship Ministry
Language: Amharic
Event: Sunday Worship
```

## 4. Complete Ethiopian Gospel Example

```text
Welcome to this Ethiopian Protestant gospel worship song.
May the name of Jesus Christ be glorified.

===== Metadata =====
Date: 2025-01-30
Members: Gospel Singer, Worship Team
Series: Ethiopian Gospel Worship
Episode: 1
Location: Addis Ababa, Ethiopia
Tags: Gospel, Worship, Praise, Amharic
Language: Amharic
```

## 5. Important Notes

- Metadata must be placed at the end of the video description.
- Everything before the metadata marker remains the normal video description.
- Field names are case-insensitive.
- Videos without metadata continue to work normally.
- Invalid dates fall back to the original YouTube publication date.
- Use the same series name for every video belonging to a particular series.
- Episode numbers help identify the order of videos.
- Map-related fields require the map feature to be enabled.

## 6. Recommended Metadata for This Platform

For Ethiopian Protestant gospel videos, these fields are especially useful:

| Field | Example |
|---|---|
| Date | 2025-01-30 |
| Members | Singer and worship team |
| Series | Ethiopian Gospel Worship |
| Episode | 1 |
| Location | Addis Ababa, Ethiopia |
| Tags | Gospel, Worship, Praise |
| Language | Amharic |

**Worshipping Jesus as Lord**

*Worshipping Jesus Christ through Ethiopian Protestant gospel music and Christian worship.*