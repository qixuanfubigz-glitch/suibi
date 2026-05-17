import { NextResponse } from "next/server";
import { createEssay, listEssays } from "@/lib/essays";

export async function GET() {
  const essays = await listEssays();
  return NextResponse.json(essays);
}

export async function POST(request: Request) {
  const body = await request.json();
  const { title = "", content = "" } = body as {
    title?: string;
    content?: string;
  };
  const essay = await createEssay(title, content);
  return NextResponse.json(essay, { status: 201 });
}
