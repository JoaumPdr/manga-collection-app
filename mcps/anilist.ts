import axios from 'axios';

const ANILIST_API_URL = 'https://graphql.anilist.co';

const SEARCH_QUERY = `
query ($search: String) {
  Page(perPage: 5) {
    media(search: $search, type: MANGA, sort: SEARCH_MATCH) {
      id
      title {
        romaji
        english
        native
      }
      description
      coverImage {
        extraLarge
        large
      }
      genres
      staff {
        edges {
          node {
            name {
              full
            }
          }
          role
        }
      }
    }
  }
}
`;

export async function searchManga(query: string) {
    try {
        const response = await axios.post(ANILIST_API_URL, {
            query: SEARCH_QUERY,
            variables: { search: query }
        });

        return response.data.data.Page.media;
    } catch (error) {
        console.error("AniList search error:", error);
        throw error;
    }
}
