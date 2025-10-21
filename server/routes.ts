import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { memeService } from "./services/memeService";
import { insertStarSchema } from "@shared/schema";
import { z } from "zod";

const PARENT_PIN = process.env.PARENT_PIN || "1234";

function requireParentAuth(req: any, res: any, next: any) {
  const parentKey = req.headers["x-parent-key"];
  
  if (parentKey !== PARENT_PIN) {
    return res.status(403).json({ error: "Incorrect PIN. Please try again." });
  }
  
  next();
}

export async function registerRoutes(app: Express): Promise<Server> {
  app.get("/api/stars", async (req, res) => {
    try {
      const stars = await storage.getAllStars();
      res.json(stars);
    } catch (error) {
      console.error("Error fetching stars:", error);
      res.status(500).json({ error: "Failed to fetch stars" });
    }
  });

  app.post("/api/stars", requireParentAuth, async (req, res) => {
    try {
      const validatedData = insertStarSchema.parse(req.body);
      
      const memeUrl = await memeService.fetchRandomMeme();
      
      const star = await storage.createStar({
        ...validatedData,
        memeUrl,
      });
      
      res.status(201).json(star);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ error: "Invalid request data", details: error.errors });
      }
      console.error("Error creating star:", error);
      res.status(500).json({ error: "Failed to create star" });
    }
  });

  app.patch("/api/stars/:id/refresh-gif", requireParentAuth, async (req, res) => {
    try {
      const { id } = req.params;
      
      const newMemeUrl = await memeService.fetchRandomMeme();
      
      const updatedStar = await storage.updateStarMemeUrl(id, newMemeUrl);
      
      res.json(updatedStar);
    } catch (error) {
      console.error("Error refreshing star GIF:", error);
      res.status(500).json({ error: "Failed to refresh GIF" });
    }
  });

  app.get("/api/goals", async (req, res) => {
    try {
      const goals = await storage.getGoals();
      res.json(goals);
    } catch (error) {
      console.error("Error fetching goals:", error);
      res.status(500).json({ error: "Failed to fetch goals" });
    }
  });

  const httpServer = createServer(app);

  return httpServer;
}
