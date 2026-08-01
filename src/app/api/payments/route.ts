import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

// GET /api/payments?projectId=xxx — list payments for a project the client owns
export async function GET(req: Request) {
  const session = await getServerSession(authOptions);
  const userId = (session?.user as { id?: string })?.id;
  if (!userId) return NextResponse.json({ error: "Not authenticated" }, { status: 401 });

  const { searchParams } = new URL(req.url);
  const projectId = searchParams.get("projectId");
  if (!projectId) return NextResponse.json({ error: "projectId required" }, { status: 400 });

  const project = await prisma.project.findFirst({
    where: { id: projectId, clientId: userId },
    include: { payments: true }
  });
  if (!project) return NextResponse.json({ error: "Not found" }, { status: 404 });

  return NextResponse.json({ payments: project.payments });
}

// POST /api/payments — initiate a payment.
// This is a placeholder response. Wire this up to Paystack (recommended for
// Ghana — supports Mobile Money + cards) or Stripe before going live:
// https://paystack.com/docs/payments/accept-payments/
export async function POST(req: Request) {
  const session = await getServerSession(authOptions);
  const userId = (session?.user as { id?: string })?.id;
  if (!userId) return NextResponse.json({ error: "Not authenticated" }, { status: 401 });

  const { projectId, amount } = (await req.json()) as { projectId: string; amount: number };
  if (!projectId || !amount) {
    return NextResponse.json({ error: "projectId and amount required" }, { status: 400 });
  }

  // TODO: replace with a real Paystack transaction initialize call, e.g.
  // const init = await fetch("https://api.paystack.co/transaction/initialize", { ... })
  return NextResponse.json({
    status: "not_configured",
    message:
      "Payment gateway not yet connected. Add your Paystack secret key to .env and implement the initialize call here."
  });
}
