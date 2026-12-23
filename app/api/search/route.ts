import { errorResponse, okResponse, searchMovies } from "@/lib/omdb";

export async function GET(request: Request) {
  const query = new URL(request.url).searchParams.get("q")?.trim() ?? "";
  if (query.length < 2 || query.length > 100) {
    return Response.json(
      { error: "Type between 2 and 100 characters to search." },
      { status: 400 },
    );
  }

  try {
    return okResponse({ results: await searchMovies(query) });
  } catch (error) {
    return errorResponse(error);
  }
}
