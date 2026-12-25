import type { APIRoute, GetStaticPaths } from "astro";
import { getCollection } from "astro:content";
import { SITE } from "@consts";
import { renderShareCard } from "@lib/shareCard";

// One card per post, plus the general card that every other page uses
export const getStaticPaths = (async () => {
  const posts = (await getCollection("blog")).filter((post) => !post.data.draft);
  return [
    {
      params: { id: "default" },
      props: {
        title: SITE.TITLE,
        description:
          "Professional work, technical writing, and whatever else I'm currently thinking about.",
      },
    },
    ...posts.map((post) => ({
      params: { id: post.id },
      props: { title: post.data.title, description: post.data.description },
    })),
  ];
}) satisfies GetStaticPaths;

export const GET: APIRoute<{ title: string; description: string }> = async ({
  props,
}) =>
  new Response(new Uint8Array(await renderShareCard(props)), {
    headers: { "Content-Type": "image/png" },
  });
