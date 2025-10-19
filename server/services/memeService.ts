const DEFAULT_KEYWORDS = [
  "cat", "dog", "rainbow friends", "Poppy playtime", 
  "cartoon", "superhero", "dinosaur", "star wars"
];

function getKeywordsList(): string[] {
  const envKeywords = process.env.MEME_KEYWORDS;
  if (envKeywords) {
    const parsed = envKeywords.split(',').map(k => k.trim()).filter(k => k.length > 0);
    // If env var is set but results in empty array, fall back to defaults
    if (parsed.length > 0) {
      return parsed;
    }
  }
  return DEFAULT_KEYWORDS;
}

const DEFAULT_MEME_URL = "https://via.placeholder.com/400x400/a855f7/ffffff?text=Star+Earned";

interface GiphyApiResponse {
  data: {
    images: {
      original: {
        url: string;
        width: string;
        height: string;
      };
    };
  };
}

export class MemeService {
  private apiKey: string;
  private apiUrl = "https://api.giphy.com/v1/gifs/random";

  constructor() {
    this.apiKey = process.env.GIPHY_API_KEY || "";
    if (!this.apiKey) {
      console.warn("GIPHY_API_KEY not set. GIF fetching will use default images.");
    }
  }

  private getRandomKeyword(): string {
    const keywords = getKeywordsList();
    const randomIndex = Math.floor(Math.random() * keywords.length);
    return keywords[randomIndex];
  }

  async fetchRandomMeme(): Promise<string> {
    if (!this.apiKey) {
      console.log("No API key available, using default image");
      return DEFAULT_MEME_URL;
    }

    try {
      const tag = this.getRandomKeyword();
      console.log(`Fetching Giphy GIF with tag: ${tag}`);

      const url = new URL(this.apiUrl);
      url.searchParams.append('api_key', this.apiKey);
      url.searchParams.append('tag', tag);
      url.searchParams.append('rating', 'g');

      const response = await fetch(url.toString());

      if (!response.ok) {
        console.error(`Giphy API error: ${response.status} ${response.statusText}`);
        return DEFAULT_MEME_URL;
      }

      const data: GiphyApiResponse = await response.json();
      
      if (data.data?.images?.original?.url) {
        const gifUrl = data.data.images.original.url;
        console.log(`Successfully fetched Giphy GIF: ${gifUrl}`);
        return gifUrl;
      } else {
        console.warn("No GIF in Giphy response, using default");
        return DEFAULT_MEME_URL;
      }
    } catch (error) {
      console.error("Error fetching Giphy GIF:", error);
      return DEFAULT_MEME_URL;
    }
  }
}

export const memeService = new MemeService();
