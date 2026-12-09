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

			thumbnail: image(),

			brief: z.string(),
			approach: z.string(),
			feedback: z.string().optional(),
		}),
});

const reviews = defineCollection({
	loader: glob({
		pattern: "**/*.md",
		base: "./src/content/reviews",
	}),

	schema: () =>
		z.object({
			message: z.string(),
			person: z.string(),
			company: z.string(),
		}),
});

export const collections = {
	projects,
	reviews,
};
