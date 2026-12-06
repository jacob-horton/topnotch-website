import { defineCollection } from "astro:content";
import { z } from "astro/zod";
import { glob } from "astro/loaders";

const projects = defineCollection({
	loader: glob({
		pattern: "**/*.md",
		base: "./src/content/projects",
	}),

	schema: ({ image }) =>
		z.object({
			date: z.coerce.date(),
			client: z.string(),

			image: image(),

			brief: z.string(),
			approach: z.string(),
			reaction: z.string(),
		}),
});

export const collections = {
	projects,
};
