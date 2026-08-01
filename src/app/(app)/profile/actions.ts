"use server";

import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";

export async function updateDeliveryAddress(formData: FormData) {
  const session = await getServerSession(authOptions);
  const userId = (session?.user as { id?: string })?.id;
  if (!userId) return;

  const deliveryAddress = String(formData.get("deliveryAddress") || "").trim();

  await prisma.client.update({
    where: { id: userId },
    data: { deliveryAddress }
  });

  revalidatePath("/profile/address");
}
