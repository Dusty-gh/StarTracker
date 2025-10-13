import { type Star, type InsertStar, type Goal } from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  getAllStars(): Promise<Star[]>;
  createStar(star: InsertStar): Promise<Star>;
  getGoals(): Promise<Goal[]>;
}

export class MemStorage implements IStorage {
  private stars: Map<string, Star>;

  constructor() {
    this.stars = new Map();
  }

  async getAllStars(): Promise<Star[]> {
    return Array.from(this.stars.values()).sort(
      (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    );
  }

  async createStar(insertStar: InsertStar): Promise<Star> {
    const id = randomUUID();
    const star: Star = { 
      id,
      designType: insertStar.designType,
      memeUrl: insertStar.memeUrl || null,
      createdAt: new Date(),
    };
    this.stars.set(id, star);
    return star;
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
}

export const storage = new MemStorage();
