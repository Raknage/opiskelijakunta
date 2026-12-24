import { z } from "astro/zod";
import type { ImageFunction } from "astro:content";

const personSchema = z.object({
  name: z.string(),
  title: z.string(),
  email: z.string(),
  image: z.string(),
  role: z.string().optional(),
  phone: z.union([z.string(), z.number()]).optional(),
});

export const peopleSchema = z.record(z.string(), personSchema);
export const sectionSchema = z.record(z.string(), peopleSchema);

export type Person = z.infer<typeof personSchema>;
export type People = z.infer<typeof peopleSchema>;
export type Section = z.infer<typeof sectionSchema>;

export const createPartnersSchema = (image: ImageFunction) =>
  z.record(
    z.string(),
    z.object({
      name: z.string(),
      image: image(),
      link: z.url().optional(),
    }),
  );

export type Partners = z.infer<ReturnType<typeof createPartnersSchema>>;
export type Partner = Partners[string];
export type Associations = Record<string, Partners>;
