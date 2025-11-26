import { PrismaClient } from "@prisma/client";
import { NextResponse } from "next/server";
const prisma = new PrismaClient();

export async function GET(req,{params}){
  const p = await prisma.product.findUnique({where:{id:Number(params.id)}});
  return NextResponse.json(p);
}

export async function PUT(req,{params}){
  const data = await req.json();
  const p = await prisma.product.update({where:{id:Number(params.id)}, data});
  return NextResponse.json(p);
}

export async function DELETE(req,{params}){
  await prisma.product.delete({where:{id:Number(params.id)}});
  return NextResponse.json({status:"deleted"});
}