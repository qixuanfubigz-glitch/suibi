import { NextResponse } from "next/server";
import { storageErrorMessage } from "@/lib/api-error";
import { deleteEssay, getEssay, updateEssay } from "@/lib/essays";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

type Params = { params: Promise<{ id: string }> };

export async function GET(_request: Request, { params }: Params) {
  try {
    const { id } = await params;
    const essay = await getEssay(id);
    if (!essay) {
      return NextResponse.json({ error: "未找到" }, { status: 404 });
    }
    return NextResponse.json(essay);
  } catch (error) {
    console.error("[GET /api/essays/:id]", error);
    return NextResponse.json(
      { error: storageErrorMessage(error) },
      { status: 500 }
    );
  }
}

export async function PUT(request: Request, { params }: Params) {
  try {
    const { id } = await params;
    const body = await request.json();
    const { title = "", content = "" } = body as {
      title?: string;
      content?: string;
    };
    const essay = await updateEssay(id, title, content);
    if (!essay) {
      return NextResponse.json({ error: "未找到" }, { status: 404 });
    }
    return NextResponse.json(essay);
  } catch (error) {
    console.error("[PUT /api/essays/:id]", error);
    return NextResponse.json(
      { error: storageErrorMessage(error) },
      { status: 500 }
    );
  }
}

export async function DELETE(_request: Request, { params }: Params) {
  try {
    const { id } = await params;
    const ok = await deleteEssay(id);
    if (!ok) {
      return NextResponse.json({ error: "未找到" }, { status: 404 });
    }
    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("[DELETE /api/essays/:id]", error);
    return NextResponse.json(
      { error: storageErrorMessage(error) },
      { status: 500 }
    );
  }
}
