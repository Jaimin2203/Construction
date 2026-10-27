import "dotenv/config";
import { hash } from "bcryptjs";
import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient, Role } from "../src/generated/prisma/client";

const connectionString = process.env.DATABASE_URL;
if (!connectionString) throw new Error("DATABASE_URL is required");
const prisma = new PrismaClient({ adapter: new PrismaPg({ connectionString }) });

async function main() {
  const email = process.env.ADMIN_EMAIL;
  const password = process.env.ADMIN_INITIAL_PASSWORD;
  if (!email || !password || password.length < 12) {
    throw new Error("Set ADMIN_EMAIL and an ADMIN_INITIAL_PASSWORD of at least 12 characters.");
  }
  await prisma.adminUser.upsert({
    where: { email },
    update: {},
    create: { name: "Site Administrator", email, passwordHash: await hash(password, 12), role: Role.SUPER_ADMIN },
  });
  await prisma.siteSettings.upsert({
    where: { id: "default" },
    update: {},
    create: {
      companyName: "Aarambh Buildworks",
      tagline: "Engineered with clarity. Built for generations.",
      phone: "+91 79 4000 0000",
      whatsapp: "+917940000000",
      email: "hello@example.com",
      address: "Ahmedabad, Gujarat, India",
      businessHours: "Monday–Saturday, 9:00 AM–7:00 PM",
      serviceAreas: ["Ahmedabad", "Gandhinagar", "Sanand", "Bopal", "Shela"],
    },
  });
}

main().finally(() => prisma.$disconnect());

