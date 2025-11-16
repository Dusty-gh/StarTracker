import { sql } from "drizzle-orm";
import { pgTable, text, varchar, timestamp, integer } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const stars = pgTable("stars", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  designType: text("design_type").notNull(),
  memeUrl: text("meme_url"),
  createdAt: timestamp("created_at").notNull().defaultNow(),
});

export const tags = pgTable("tags", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  name: text("name").notNull().unique(),
  createdAt: timestamp("created_at").notNull().defaultNow(),
});

export const insertStarSchema = createInsertSchema(stars).omit({
  id: true,
  createdAt: true,
});

export const insertTagSchema = createInsertSchema(tags).omit({
  id: true,
  createdAt: true,
});

export type InsertStar = z.infer<typeof insertStarSchema>;
export type Star = typeof stars.$inferSelect;

export type InsertTag = z.infer<typeof insertTagSchema>;
export type Tag = typeof tags.$inferSelect;

export type Goal = {
  goalNumber: number;
  stars: Star[];
  completed: boolean;
};
