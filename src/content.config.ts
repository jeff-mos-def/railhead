import { defineCollection } from "astro:content";
import { z } from "astro/zod";
import { glob } from "astro/loaders";
import { TAG_SLUGS } from "./lib/tags";

const work = defineCollection({
  loader: glob({ pattern: "**/[^_]*.{md,mdx}", base: "./src/content/work" }),
  schema: z.object({
    company: z.string(),
    role: z.string(),
    dateStart: z.coerce.date(),
    dateEnd: z.union([z.coerce.date(), z.number(), z.literal('Current')]),
    type: z.enum(['work', 'entrepreneurial', 'volunteer']),
  }),
});

const education = defineCollection({
  loader: glob({ pattern: "**/[^_]*.{md,mdx}", base: "./src/content/education" }),
  schema: z.object({
    institution: z.string(),
    degree: z.string(),
    // Left out when the degree already names it, as in "Master of Business Administration"
    field: z.string().optional(),
    dateStart: z.number().optional(),
    dateEnd: z.union([z.number(), z.literal('Current'), z.literal('Expected 2024')]).optional(),
    type: z.enum(['education', 'certification', 'certificate']),
    gpa: z.number().optional(),
    priority: z.number().optional(),
    // Expired certifications stay on the Education page but are left off the home page
    expired: z.boolean().optional(),
  }),
});

const blog = defineCollection({
  loader: glob({ pattern: "**/[^_]*.{md,mdx}", base: "./src/content/blog" }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    date: z.coerce.date(),
    draft: z.boolean().optional(),
    linkedProject: z.string().optional(),
    projectBoard: z.string().optional(),
    tags: z.array(z.enum(TAG_SLUGS)).optional(),
  }),
});

const projects = defineCollection({
  loader: glob({ pattern: "**/[^_]*.{md,mdx}", base: "./src/content/projects" }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    date: z.coerce.date().optional(),
    startDate: z.coerce.date(),
    endDate: z.union([z.coerce.date(), z.literal('TBD')]).optional(),
    draft: z.boolean().optional(),
    demoURL: z.string().optional(),
    repoURL: z.string().optional(),
    status: z.enum(['To Do', 'Doing', 'Done', 'OBE', 'Backlog']).default('To Do'),
  })
    // Without a date of its own, a project is dated by when it started. The build
    // date would put it back at the top of the RSS feed on every deploy.
    .transform((project) => ({ ...project, date: project.date ?? project.startDate })),
});

export const collections = { work, blog, projects, education };