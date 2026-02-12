# Directive: Import Work

## Goal
Import a manga series (Work) into the local database by gathering metadata from external sources.

## Data Sources
- **AniList API** (Primary for metadata)
- **Firecrawl** (Secondary, for scraping publisher sites if API fails)
- **Mangaupdates** (Reference)

## Inputs
- `title` (string): Title of the manga
- `anilistId` (optional int): Direct ID if known

## Outputs
- **Work** record in `Work` table
- **Version** records in `Version` table (initial detection)

## Procedure
1. Search **AniList** for the `title`.
2. Present matches to the user (Orchestrator step) OR select top match if high confidence (>90%).
3. Extract metadata:
   - Title (Romaji, English, Native)
   - Author(s)
   - Genre(s)
   - Description
   - Cover Image (Large/Extra Large)
4. Check if Work already exists in DB (by sourceId or fuzzy title match).
5. If new, insert **Work**.
6. Download and save cover image locally to `public/covers`.
7. Update `coverUrl` to local path.

## Edge Cases
- **Ambiguous Title**: "Naruto" vs "Naruto: Shippuden". Ask user if multiple exact matches.
- **No Results**: Try removing special characters or searching Firecrawl (publisher sites).
- **Duplicate**: If exists, return existing Work ID.
