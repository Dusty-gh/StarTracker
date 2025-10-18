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

interface GifApiResponse {
  images: Array<{
    url: string;
    width?: number;
    height?: number;
  }>;
}

export class MemeService {
  private apiKey: string;
  private apiUrl = "https://api.apileague.com/search-gifs";

  constructor() {
    this.apiKey = process.env.APILEAGUE_API_KEY || "";
    if (!this.apiKey) {
      console.warn("APILEAGUE_API_KEY not set. GIF fetching will use default images.");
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
      const keyword = this.getRandomKeyword();
      console.log(`Fetching GIF with keyword: ${keyword}`);

      const response = await fetch(
        `${this.apiUrl}?query=${encodeURIComponent(keyword)}&number=1`,
        {
          headers: {
            "x-api-key": this.apiKey,
          },
        }
      );

      if (!response.ok) {
        console.error(`GIF API error: ${response.status} ${response.statusText}`);
        return DEFAULT_MEME_URL;
      }

      const data: GifApiResponse = await response.json();
      
      if (data.images && data.images.length > 0 && data.images[0].url) {
        console.log(`Successfully fetched GIF: ${data.images[0].url}`);
        return data.images[0].url;
      } else {
        console.warn("No GIF in response, using default");
        return DEFAULT_MEME_URL;
      }
    } catch (error) {
      console.error("Error fetching GIF:", error);
      return DEFAULT_MEME_URL;
    }
  }
}

export const memeService = new MemeService();
