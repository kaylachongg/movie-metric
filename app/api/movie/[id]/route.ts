import { errorResponse, getMovie, okResponse } from "@/lib/omdb";

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  const { id } = await params;
  if (!/^tt\d{7,10}$/.test(id)) {
    return Response.json({ error: "That is not a movie id." }, { status: 400 });
  }

  try {
    return okResponse({ movie: await getMovie(id) });
  } catch (error) {
    return errorResponse(error);
  }
}
