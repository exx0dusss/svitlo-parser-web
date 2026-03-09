import { env } from "@/env";
import { NextRequest, NextResponse } from "next/server";

async function proxyRequest(
  request: NextRequest,
  { params }: { params: Promise<{ path: string[] }> },
) {
  const { path } = await params;
  const targetPath = `/${path.join("/")}`;
  const url = new URL(targetPath, env.PARSER_API_URL);
  url.search = request.nextUrl.search;

  const headers: HeadersInit = {};
  const contentType = request.headers.get("content-type");
  if (contentType) headers["content-type"] = contentType;

  const res = await fetch(url.toString(), {
    method: request.method,
    headers,
    body: request.method !== "GET" && request.method !== "DELETE"
      ? await request.text()
      : undefined,
    cache: "no-store",
  });

  const contentDisposition = res.headers.get("content-disposition");
  const resContentType = res.headers.get("content-type") ?? "application/json";

  if (contentDisposition) {
    const blob = await res.blob();
    const responseHeaders = new Headers();
    responseHeaders.set("content-disposition", contentDisposition);
    responseHeaders.set("content-type", resContentType);
    return new NextResponse(blob, { status: res.status, headers: responseHeaders });
  }

  const body = await res.text();
  return new NextResponse(body, {
    status: res.status,
    headers: { "content-type": resContentType },
  });
}

export const GET = proxyRequest;
export const POST = proxyRequest;
export const PUT = proxyRequest;
export const DELETE = proxyRequest;
