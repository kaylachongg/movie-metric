import { errorResponse, findByTitle, okResponse } from "@/lib/omdb";

/** Movies that may belong to a series. `nextInSeries` picks from them. */
export async function GET(request: Request) {
  const name = new URL(request.url).searchParams.get("name")?.trim() ?? "";
  if (name.length < 2 || name.length > 100) {
    return Response.json({ error: "That is not a series." }, { status: 400 });
  }

  try {
    return okResponse({ results: await findByTitle(name) });
  } catch (error) {
    return errorResponse(error);
  }
}
