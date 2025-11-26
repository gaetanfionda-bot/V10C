import { PrismaClient } from "@prisma/client";
import { NextResponse } from "next/server";
const prisma = new PrismaClient();

export async function GET(){
  const products = await prisma.product.findMany({include:{category:true}});
  return NextResponse.json(products);
}

export async function POST(req){
  const data = await req.json();
  const p = await prisma.product.create({data});
  return NextResponse.json(p);
}