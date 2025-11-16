import { storage } from "../storage";

const DEFAULT_KEYWORDS = [
  "cat", "Poppy playtime", "dinosaur", "star wars", "italian brainrot", "huggy wuggy", "roblox"
];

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

  private async getRandomKeyword(): Promise<string> {
    try {
      const tags = await storage.getAllTags();
      
      if (tags.length === 0) {
        console.log("No tags found in database, using default keywords");
        const randomIndex = Math.floor(Math.random() * DEFAULT_KEYWORDS.length);
        return DEFAULT_KEYWORDS[randomIndex];
      }
      
      const randomIndex = Math.floor(Math.random() * tags.length);
      return tags[randomIndex].name;
    } catch (error) {
      console.error("Error fetching tags from database:", error);
      const randomIndex = Math.floor(Math.random() * DEFAULT_KEYWORDS.length);
      return DEFAULT_KEYWORDS[randomIndex];
    }
  }

  async fetchRandomMeme(): Promise<string> {
    if (!this.apiKey) {
      console.log("No API key available, using default image");
      return DEFAULT_MEME_URL;
    }

    try {
      const tag = await this.getRandomKeyword();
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
