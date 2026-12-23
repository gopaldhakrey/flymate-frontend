export async function onRequest({ request }) {
    const upstream = new URL(request.url);

    upstream.protocol = "https:";
    upstream.host = "flymate-api.duckdns.org";

    const headers = new Headers(request.headers);
    headers.delete("host");

    const response = await fetch(upstream.toString(), {
        method: request.method,
        headers,
        body: ["GET", "HEAD"].includes(request.method)
            ? undefined
            : request.body,
        redirect: "manual"
    });

    const responseHeaders = new Headers(response.headers);
    responseHeaders.set("Cache-Control", "no-store");

    return new Response(response.body, {
        status: response.status,
        statusText: response.statusText,
        headers: responseHeaders
    });
}
