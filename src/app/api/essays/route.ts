import { NextResponse } from "next/server";
import { storageErrorMessage } from "@/lib/api-error";
import { createEssay, listEssays } from "@/lib/essays";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const essays = await listEssays();
    return NextResponse.json(essays);
  } catch (error) {
    console.error("[GET /api/essays]", error);
    return NextResponse.json(
      { error: storageErrorMessage(error) },
      { status: 500 }
    );
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { title = "", content = "" } = body as {
      title?: string;
      content?: string;
    };
    const essay = await createEssay(title, content);
    return NextResponse.json(essay, { status: 201 });
  } catch (error) {
    console.error("[POST /api/essays]", error);
    return NextResponse.json(
      { error: storageErrorMessage(error) },
      { status: 500 }
    );
  }
}
