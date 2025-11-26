import { PrismaClient } from "@prisma/client";
import { NextResponse } from "next/server";

const prisma = new PrismaClient();

export async function GET() {
  const events = await prisma.machineEvent.findMany({
    include: { machine: true },
    orderBy: { startDate: "asc" }
  });

  return NextResponse.json(events);
}
