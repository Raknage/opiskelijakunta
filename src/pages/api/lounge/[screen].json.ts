import type { APIRoute } from "astro";

import {
  getLoungePlaylist,
  LOUNGE_DISPLAYS_COLLECTION,
  LOUNGE_SLIDES_COLLECTION,
} from "@/lib/lounge/content";

export const GET: APIRoute = async ({ params }) => {
  const screen = params.screen;
  const { playlist } = await getLoungePlaylist(screen);

  if (!playlist) {
    return new Response(JSON.stringify({ error: "Display not found" }), {
      status: 404,
      headers: {
        "Content-Type": "application/json; charset=utf-8",
        "Cache-Control": "no-store",
      },
    });
  }

  return new Response(JSON.stringify(playlist), {
    status: 200,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": "public, max-age=30, stale-while-revalidate=120",
      "X-Lounge-Tags": `${LOUNGE_DISPLAYS_COLLECTION},${LOUNGE_SLIDES_COLLECTION}`,
    },
  });
};
