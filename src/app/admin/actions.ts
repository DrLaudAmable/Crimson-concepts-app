"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import bcrypt from "bcryptjs";
import { prisma } from "@/lib/prisma";
import { checkAdminPassword, setAdminSession, clearAdminSession } from "@/lib/adminAuth";

// ----- Auth -----
export async function loginAdmin(formData: FormData) {
  const password = String(formData.get("password") || "");
  if (!checkAdminPassword(password)) {
    redirect("/admin/login?error=1");
  }
  setAdminSession();
  redirect("/admin/clients");
}

export async function logoutAdmin() {
  clearAdminSession();
  redirect("/admin/login");
}

// ----- Clients -----
export async function createClient(formData: FormData) {
  const name = String(formData.get("name") || "").trim();
  const email = String(formData.get("email") || "").trim().toLowerCase();
  const phone = String(formData.get("phone") || "").trim();
  const city = String(formData.get("city") || "").trim();
  const password = String(formData.get("password") || "");

  if (!name || !email || !password) return;

  const passwordHash = await bcrypt.hash(password, 10);
  await prisma.client.create({
    data: { name, email, phone, city, passwordHash }
  });

  revalidatePath("/admin/clients");
}

// ----- Clients: access control -----
export async function revokeClientAccess(formData: FormData) {
  const clientId = String(formData.get("clientId") || "");
  await prisma.client.update({ where: { id: clientId }, data: { isActive: false } });
  revalidatePath(`/admin/clients/${clientId}`);
  revalidatePath("/admin/clients");
}

export async function restoreClientAccess(formData: FormData) {
  const clientId = String(formData.get("clientId") || "");
  await prisma.client.update({ where: { id: clientId }, data: { isActive: true } });
  revalidatePath(`/admin/clients/${clientId}`);
  revalidatePath("/admin/clients");
}

export async function deleteClient(formData: FormData) {
  const clientId = String(formData.get("clientId") || "");
  await prisma.client.delete({ where: { id: clientId } }); // cascades everything
  revalidatePath("/admin/clients");
  redirect("/admin/clients");
}
export async function createProject(formData: FormData) {
  const clientId = String(formData.get("clientId") || "");
  const title = String(formData.get("title") || "").trim();
  const type = String(formData.get("type") || "OTHER") as
    | "WEDDING"
    | "PHOTOSHOOT"
    | "EVENT"
    | "BRANDING"
    | "OTHER";
  const location = String(formData.get("location") || "").trim();
  const eventDateStr = String(formData.get("eventDate") || "");
  const totalAmount = Number(formData.get("totalAmount") || 0);

  if (!clientId || !title) return;

  await prisma.project.create({
    data: {
      clientId,
      title,
      type,
      location,
      eventDate: eventDateStr ? new Date(eventDateStr) : null,
      totalAmount,
      status: "BOOKED"
    }
  });

  revalidatePath(`/admin/clients/${clientId}`);
}

export async function updateProjectStatus(formData: FormData) {
  const projectId = String(formData.get("projectId") || "");
  const clientId = String(formData.get("clientId") || "");
  const status = String(formData.get("status") || "BOOKED") as
    | "INQUIRY"
    | "BOOKED"
    | "IN_PROGRESS"
    | "DELIVERED";

  await prisma.project.update({ where: { id: projectId }, data: { status } });
  revalidatePath(`/admin/clients/${clientId}`);
}

// ----- Milestones -----
export async function addMilestone(formData: FormData) {
  const projectId = String(formData.get("projectId") || "");
  const clientId = String(formData.get("clientId") || "");
  const title = String(formData.get("title") || "").trim();
  const description = String(formData.get("description") || "").trim();
  const dateLabel = String(formData.get("dateLabel") || "").trim();
  const status = String(formData.get("status") || "UPCOMING") as "DONE" | "CURRENT" | "UPCOMING";

  if (!projectId || !title) return;

  const count = await prisma.milestone.count({ where: { projectId } });
  await prisma.milestone.create({
    data: { projectId, title, description, dateLabel, status, order: count + 1 }
  });

  revalidatePath(`/admin/clients/${clientId}`);
}

export async function updateMilestoneStatus(formData: FormData) {
  const milestoneId = String(formData.get("milestoneId") || "");
  const clientId = String(formData.get("clientId") || "");
  const status = String(formData.get("status") || "UPCOMING") as "DONE" | "CURRENT" | "UPCOMING";

  await prisma.milestone.update({ where: { id: milestoneId }, data: { status } });
  revalidatePath(`/admin/clients/${clientId}`);
}

// ----- Payments -----
export async function addPayment(formData: FormData) {
  const projectId = String(formData.get("projectId") || "");
  const clientId = String(formData.get("clientId") || "");
  const label = String(formData.get("label") || "").trim();
  const amount = Number(formData.get("amount") || 0);
  const status = String(formData.get("status") || "DUE") as "PAID" | "DUE";
  const method = String(formData.get("method") || "").trim();
  const dueLabel = String(formData.get("dueLabel") || "").trim();

  if (!projectId || !label || !amount) return;

  await prisma.payment.create({
    data: {
      projectId,
      label,
      amount,
      status,
      method: status === "PAID" ? method : null,
      paidAt: status === "PAID" ? new Date() : null,
      dueLabel: status === "DUE" ? dueLabel : null
    }
  });

  if (status === "PAID") {
    await prisma.project.update({
      where: { id: projectId },
      data: { amountPaid: { increment: amount } }
    });
  }

  revalidatePath(`/admin/clients/${clientId}`);
}

export async function markPaymentPaid(formData: FormData) {
  const paymentId = String(formData.get("paymentId") || "");
  const projectId = String(formData.get("projectId") || "");
  const clientId = String(formData.get("clientId") || "");
  const method = String(formData.get("method") || "Mobile Money");

  const payment = await prisma.payment.update({
    where: { id: paymentId },
    data: { status: "PAID", paidAt: new Date(), method, dueLabel: null }
  });

  await prisma.project.update({
    where: { id: projectId },
    data: { amountPaid: { increment: payment.amount } }
  });

  revalidatePath(`/admin/clients/${clientId}`);
}

// ----- Gallery -----
export async function addGalleryItem(formData: FormData) {
  const projectId = String(formData.get("projectId") || "");
  const clientId = String(formData.get("clientId") || "");
  const category = String(formData.get("category") || "").trim();
  const imageUrl = String(formData.get("imageUrl") || "").trim();
  const externalUrl = String(formData.get("externalUrl") || "").trim();
  const isLocked = formData.get("isLocked") === "on";

  if (!projectId || !category) return;

  await prisma.galleryItem.create({
    data: { projectId, category, imageUrl: imageUrl || null, externalUrl: externalUrl || null, isLocked }
  });

  revalidatePath(`/admin/clients/${clientId}`);
}

export async function toggleGalleryLock(formData: FormData) {
  const itemId = String(formData.get("itemId") || "");
  const clientId = String(formData.get("clientId") || "");
  const currentlyLocked = formData.get("currentlyLocked") === "true";

  await prisma.galleryItem.update({
    where: { id: itemId },
    data: { isLocked: !currentlyLocked }
  });

  revalidatePath(`/admin/clients/${clientId}`);
}

// ----- Moodboards -----
export async function addMoodboard(formData: FormData) {
  const clientId = String(formData.get("clientId") || "");
  const title = String(formData.get("title") || "").trim();
  const note = String(formData.get("note") || "").trim();
  const imageUrl = String(formData.get("imageUrl") || "").trim();

  if (!clientId || !title) return;

  await prisma.moodboard.create({
    data: { clientId, title, note: note || null, imageUrl: imageUrl || null }
  });

  revalidatePath(`/admin/clients/${clientId}`);
}

// ----- Documents -----
export async function addDocument(formData: FormData) {
  const clientId = String(formData.get("clientId") || "");
  const title = String(formData.get("title") || "").trim();
  const url = String(formData.get("url") || "").trim();

  if (!clientId || !title || !url) return;

  await prisma.document.create({ data: { clientId, title, url } });

  revalidatePath(`/admin/clients/${clientId}`);
}

// ----- Notifications -----
export async function sendNotification(formData: FormData) {
  const clientId = String(formData.get("clientId") || "");
  const message = String(formData.get("message") || "").trim();

  if (!clientId || !message) return;

  await prisma.notification.create({ data: { clientId, message } });

  revalidatePath(`/admin/clients/${clientId}`);
}

export async function deleteNotification(formData: FormData) {
  const id = String(formData.get("id") || "");
  const clientId = String(formData.get("clientId") || "");
  await prisma.notification.delete({ where: { id } });
  revalidatePath(`/admin/clients/${clientId}`);
}

// ----- Deletes / undo -----
export async function deleteProject(formData: FormData) {
  const projectId = String(formData.get("projectId") || "");
  const clientId = String(formData.get("clientId") || "");
  await prisma.project.delete({ where: { id: projectId } }); // cascades milestones, payments, gallery
  revalidatePath(`/admin/clients/${clientId}`);
}

export async function deleteMilestone(formData: FormData) {
  const id = String(formData.get("id") || "");
  const clientId = String(formData.get("clientId") || "");
  await prisma.milestone.delete({ where: { id } });
  revalidatePath(`/admin/clients/${clientId}`);
}

export async function deletePayment(formData: FormData) {
  const id = String(formData.get("id") || "");
  const projectId = String(formData.get("projectId") || "");
  const clientId = String(formData.get("clientId") || "");

  const payment = await prisma.payment.findUnique({ where: { id } });
  if (payment?.status === "PAID") {
    await prisma.project.update({
      where: { id: projectId },
      data: { amountPaid: { decrement: payment.amount } }
    });
  }
  await prisma.payment.delete({ where: { id } });
  revalidatePath(`/admin/clients/${clientId}`);
}

export async function deleteGalleryItem(formData: FormData) {
  const id = String(formData.get("id") || "");
  const clientId = String(formData.get("clientId") || "");
  await prisma.galleryItem.delete({ where: { id } });
  revalidatePath(`/admin/clients/${clientId}`);
}

export async function deleteMoodboard(formData: FormData) {
  const id = String(formData.get("id") || "");
  const clientId = String(formData.get("clientId") || "");
  await prisma.moodboard.delete({ where: { id } });
  revalidatePath(`/admin/clients/${clientId}`);
}

export async function deleteDocument(formData: FormData) {
  const id = String(formData.get("id") || "");
  const clientId = String(formData.get("clientId") || "");
  await prisma.document.delete({ where: { id } });
  revalidatePath(`/admin/clients/${clientId}`);
}
