import { type Star, type InsertStar, type Tag, type InsertTag, type Goal, stars, tags } from "@shared/schema";
import { db } from "./db";
import { desc, eq } from "drizzle-orm";

export interface IStorage {
  getAllStars(): Promise<Star[]>;
  createStar(star: InsertStar): Promise<Star>;
  updateStarMemeUrl(id: string, memeUrl: string): Promise<Star>;
  getGoals(): Promise<Goal[]>;
  
  getAllTags(): Promise<Tag[]>;
  createTag(tag: InsertTag): Promise<Tag>;
  deleteTag(id: string): Promise<void>;
}

export class DatabaseStorage implements IStorage {
  async getAllStars(): Promise<Star[]> {
    return await db.select().from(stars).orderBy(desc(stars.createdAt));
  }

  async createStar(insertStar: InsertStar): Promise<Star> {
    const [star] = await db.insert(stars).values(insertStar).returning();
    return star;
  }

  async updateStarMemeUrl(id: string, memeUrl: string): Promise<Star> {
    const [updatedStar] = await db
      .update(stars)
      .set({ memeUrl })
      .where(eq(stars.id, id))
      .returning();
    return updatedStar;
  }

  async getGoals(): Promise<Goal[]> {
    const allStars = await this.getAllStars();
    const GOAL_SIZE = 20;
    const goals: Goal[] = [];
    
    const completedGoalsCount = Math.floor(allStars.length / GOAL_SIZE);
    const currentProgress = allStars.length % GOAL_SIZE;
    
    for (let i = 0; i < completedGoalsCount; i++) {
      const startIdx = i * GOAL_SIZE + currentProgress;
      const endIdx = startIdx + GOAL_SIZE;
      
      goals.push({
        goalNumber: completedGoalsCount - i,
        stars: allStars.slice(startIdx, endIdx),
        completed: true,
      });
    }
    
    return goals;
  }

  async getAllTags(): Promise<Tag[]> {
    return await db.select().from(tags).orderBy(tags.name);
  }

  async createTag(insertTag: InsertTag): Promise<Tag> {
    const [tag] = await db.insert(tags).values(insertTag).returning();
    return tag;
  }

  async deleteTag(id: string): Promise<void> {
    await db.delete(tags).where(eq(tags.id, id));
  }
}

export const storage = new DatabaseStorage();
