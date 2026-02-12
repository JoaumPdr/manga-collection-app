import FirecrawlApp from '@mendable/firecrawl-js';
import dotenv from 'dotenv';

dotenv.config();

const apiKey = process.env.FIRECRAWL_API_KEY;
if (!apiKey) {
    console.warn("FIRECRAWL_API_KEY not found in .env");
}

const app = new FirecrawlApp({ apiKey: apiKey || 'fc-dummy-key' });

export async function scrapeUrl(url: string) {
    try {
        const response = await app.scrapeUrl(url, {
            formats: ['markdown', 'html'],
        });
        return response;
    } catch (error) {
        console.error("Firecrawl scrape error:", error);
        throw error;
    }
}

export async function search(query: string) {
    try {
        // Firecrawl search implementation if available or fallback
        // The SDK might have search methods or crawl
        // For now, assuming search acts as a crawl entry or we use search API
        const response = await app.search(query, {
            limit: 5
        });
        return response;
    } catch (error) {
        console.error("Firecrawl search error:", error);
        throw error;
    }
}
