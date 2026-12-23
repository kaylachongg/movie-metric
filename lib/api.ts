/** Calls one of our own API routes and throws a readable message on failure. */
export async function getJson<T>(
  url: string,
  signal?: AbortSignal,
): Promise<T> {
  let response: Response;
  let body: T & { error?: string };
  try {
    response = await fetch(url, { signal });
    body = await response.json();
  } catch (error) {
    if (signal?.aborted) throw error;
    throw new Error("Couldn't connect. Check your internet and try again.");
  }
  if (!response.ok) {
    throw new Error(body.error ?? "Something went wrong. Try again.");
  }
  return body;
}
