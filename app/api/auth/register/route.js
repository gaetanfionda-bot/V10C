import { NextResponse } from "next/server";
import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

export async function POST(req){
  const {email,password} = await req.json();
  const hashed = bcrypt.hashSync(password,10);

  await prisma.user.create({
    data:{ email, password:hashed, role:"ADMIN" }
  });

  return NextResponse.json({status:"ok"});
}