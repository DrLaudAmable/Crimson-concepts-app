import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export async function POST(req: Request) {
  const session = await getServerSession(authOptions);
  const userId = (session?.user as { id?: string })?.id;
  if (!userId) {
    return NextResponse.json({ error: "Not authenticated" }, { status: 401 });
  }

  const body = await req.json();
  const { rating, comment, projectId } = body as {
    rating: number;
    comment: string;
    projectId?: string;
  };

  if (!rating || rating < 1 || rating > 5 || !comment?.trim()) {
    return NextResponse.json({ error: "Invalid feedback" }, { status: 400 });
  }

  const feedback = await prisma.feedback.create({
    data: { clientId: userId, projectId, rating, comment: comment.trim() }
  });

  return NextResponse.json({ feedback });
}
