import { NextResponse } from "next/server";
import { getHomeData, getWorksData } from "@/sanity/lib/cached-queries";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const page = searchParams.get("page");

  if (page === "works") {
    const data = await getWorksData();
    return NextResponse.json({
      route: "/works",
      count: data?.length ?? 0,
      data,
    });
  }

  const data = await getHomeData();
  return NextResponse.json({ route: "/", data });
}
