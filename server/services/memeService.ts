const CHILD_FRIENDLY_KEYWORDS = [
  "cat", "dog", "funny", "cute", "rainbow friends", "Poppy playtime",
  "minecraft", "lego", "cartoon", "superhero", "robot", "panda",
  "baby animal", "unicorn", "dinosaur", "emoji", "happy", "smile",
  "surprised", "silly face"
];

const DEFAULT_MEME_URL = "https://via.placeholder.com/400x400/a855f7/ffffff?text=Star+Earned";

interface MemeApiResponse {
  url: string;
  description?: string;
  type?: string;
  width?: number;
  height?: number;
}

export class MemeService {
  private apiKey: string;
  private apiUrl = "https://api.apileague.com/retrieve-random-meme";

  constructor() {
    this.apiKey = process.env.APILEAGUE_API_KEY || "";
    if (!this.apiKey) {
      console.warn("APILEAGUE_API_KEY not set. Meme fetching will use default images.");
    }
  }

  private getRandomKeywords(): string {
    const numKeywords = Math.random() > 0.5 ? 2 : 1;
    const shuffled = [...CHILD_FRIENDLY_KEYWORDS].sort(() => 0.5 - Math.random());
    return shuffled.slice(0, numKeywords).join(",");
  }

  async fetchRandomMeme(): Promise<string> {
    if (!this.apiKey) {
      console.log("No API key available, using default meme");
      return DEFAULT_MEME_URL;
    }

    try {
      const keywords = this.getRandomKeywords();
      console.log(`Fetching meme with keywords: ${keywords}`);

      const response = await fetch(`${this.apiUrl}?keywords=${encodeURIComponent(keywords)}`, {
        headers: {
          "x-api-key": this.apiKey,
        },
      });

      if (!response.ok) {
        console.error(`Meme API error: ${response.status} ${response.statusText}`);
        return DEFAULT_MEME_URL;
      }

      const data: MemeApiResponse = await response.json();
      
      if (data.url) {
        console.log(`Successfully fetched meme: ${data.url}`);
        return data.url;
      } else {
        console.warn("No URL in meme response, using default");
        return DEFAULT_MEME_URL;
      }
    } catch (error) {
      console.error("Error fetching meme:", error);
      return DEFAULT_MEME_URL;
    }
  }
}

export const memeService = new MemeService();
