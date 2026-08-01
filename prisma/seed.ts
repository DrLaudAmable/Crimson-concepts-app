import "dotenv/config";
import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

async function main() {
  const passwordHash = await bcrypt.hash("password123", 10);

  const client = await prisma.client.upsert({
    where: { email: "amara.boateng@email.com" },
    update: {},
    create: {
      name: "Amara Boateng",
      email: "amara.boateng@email.com",
      phone: "+233 24 000 0000",
      city: "Accra, GH",
      passwordHash
    }
  });

  const wedding = await prisma.project.create({
    data: {
      clientId: client.id,
      title: "Amara & Kwame",
      type: "WEDDING",
      status: "IN_PROGRESS",
      eventDate: new Date("2026-08-22"),
      location: "Labadi Beach, Accra",
      totalAmount: 35000,
      amountPaid: 21700,
      milestones: {
        create: [
          { title: "Booking Confirmed", description: "Contract signed and retainer received.", dateLabel: "Feb 03, 2026", status: "DONE", order: 1 },
          { title: "Pre-Wedding Consultation", description: "Shot list, timeline, and location walkthrough completed.", dateLabel: "May 10, 2026", status: "DONE", order: 2 },
          { title: "Engagement Shoot", description: "Delivered — 84 final images, Aburi Botanical Gardens.", dateLabel: "Jun 14, 2026", status: "DONE", order: 3 },
          { title: "Wedding Day Coverage", description: "Full-day photo & film team, Labadi Beach.", dateLabel: "Aug 22, 2026", status: "DONE", order: 4 },
          { title: "Editing & Album Design", description: "Colour grading underway. Album layout to follow for your approval.", dateLabel: "In progress · Est. Sep 12", status: "CURRENT", order: 5 },
          { title: "Final Delivery", description: "Full gallery, wedding film, and printed album handover.", dateLabel: "Estimated Oct 03, 2026", status: "UPCOMING", order: 6 }
        ]
      },
      payments: {
        create: [
          { label: "Retainer — Booking", amount: 10000, method: "Mobile Money", status: "PAID", paidAt: new Date("2026-02-03") },
          { label: "Milestone — Pre-Wedding", amount: 8700, method: "Bank Transfer", status: "PAID", paidAt: new Date("2026-05-08") },
          { label: "Milestone — Wedding Day", amount: 3000, method: "Mobile Money", status: "PAID", paidAt: new Date("2026-08-18") },
          { label: "Final — Delivery", amount: 13300, status: "DUE", dueLabel: "Due Oct 03, 2026" }
        ]
      },
      galleryItems: {
        create: [
          { category: "Engagement", imageUrl: null, isLocked: false },
          { category: "Engagement", imageUrl: null, isLocked: false },
          { category: "Engagement", imageUrl: null, isLocked: false },
          { category: "Wedding Day", imageUrl: null, isLocked: true },
          { category: "Wedding Day", imageUrl: null, isLocked: true }
        ]
      }
    }
  });

  await prisma.feedback.create({
    data: {
      clientId: client.id,
      projectId: wedding.id,
      rating: 5,
      comment: "The team made us feel completely at ease. The Aburi shoot photos are beyond what we imagined."
    }
  });

  await prisma.moodboard.create({
    data: {
      clientId: client.id,
      title: "Wedding Day — Colour & Light",
      note: "Warm, golden-hour tones with soft natural light. Discussed at your pre-wedding consultation.",
      imageUrl: null
    }
  });

  await prisma.document.create({
    data: {
      clientId: client.id,
      title: "Signed Service Agreement",
      url: "https://example.com/contracts/amara-kwame-agreement.pdf"
    }
  });

  await prisma.notification.create({
    data: {
      clientId: client.id,
      message: "12 proofs from your wedding day have been uploaded for review."
    }
  });

  console.log("Seeded client:", client.email, "(password: password123)");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
