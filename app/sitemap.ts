import type { MetadataRoute } from "next";
import { getBlog, getCourse, getEvent, getTeam } from "@/sanity/sanity.query";

const BASE = "https://smpi.alfakhirschool.sch.id";

const staticPaths = [
  "",
  "/about",
  "/tujuan",
  "/blog",
  "/events",
  "/facility",
  "/team",
  "/gallery",
  "/faq",
  "/contact",
  "/sign-up",
  "/alfakhir-journey",
  "/buletin-alfakhir",
  "/pengumuman-1",
  "/pengumuman-2",
  "/pengumuman-3",
  "/privacy-policy",
  "/terms-condition",
];

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [blog, event, course, team] = await Promise.all([
    getBlog(),
    getEvent(),
    getCourse(),
    getTeam(),
  ]);
  const dynamic = [
    ...blog.map((i: { slug: string }) => `/blog/${i.slug}`),
    ...event.map((i: { slug: string }) => `/events/${i.slug}`),
    ...course.map((i: { slug: string }) => `/facility/${i.slug}`),
    ...team.map((i: { slug: string }) => `/team/${i.slug}`),
  ];
  return [...staticPaths, ...dynamic].map((p) => ({ url: BASE + p }));
}
