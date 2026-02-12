import { prisma } from '../src/backend/prisma';
import { searchManga } from '../mcps/anilist';
import { scrapeUrl } from '../mcps/firecrawl';

// Example inputs
interface ImportWorkInput {
    title: string;
}

export async function importWork(input: ImportWorkInput) {
    console.log(`Starting import for: ${input.title}`);

    // 1. Check if exists
    const existing = await prisma.work.findFirst({
        where: { title: { contains: input.title } }
    });

    if (existing) {
        console.log(`Work already exists: ${existing.title} (${existing.id})`);
        return existing;
    }

    // 2. Search AniList
    console.log('Searching AniList...');
    const results = await searchManga(input.title);

    if (!results || results.length === 0) {
        console.log('No results found on AniList.');
        // TODO: Fallback to Firecrawl search on MangaUpdates or Publisher sites
        return null;
    }

    // Orchestrator decision: Pick the first one for now (automated)
    // In real app, we would ask the user.
    const topMatch = results[0];
    console.log(`Found: ${topMatch.title.romaji}`);

    // 3. Extract Metadata
    const author = topMatch.staff.edges.find((e: any) => e.role === 'STORY' || e.role === 'ART')?.node.name.full || 'Unknown';

    // 4. Insert into DB
    const newWork = await prisma.work.create({
        data: {
            title: topMatch.title.romaji || topMatch.title.english || input.title,
            author: author,
            description: topMatch.description,
            genre: topMatch.genres.join(', '),
            coverUrl: topMatch.coverImage.extraLarge,
            sourceId: String(topMatch.id)
        }
    });

    console.log(`Work imported: ${newWork.title} (${newWork.id})`);
    return newWork;
}

// Allow running directly
if (require.main === module) {
    const title = process.argv[2];
    if (title) {
        importWork({ title }).catch(console.error);
    } else {
        console.log('Usage: npx tsx execution/import_work.ts "Manga Title"');
    }
}
