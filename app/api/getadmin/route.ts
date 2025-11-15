import { Prisma } from "@/app/lib/db";
import { NextRequest, NextResponse } from "next/server";
import z from "zod";

const checkdata = z.object({
  email : z.email() 
})

export async function POST (req : NextRequest) {
  const finaldata = checkdata.parse (await req.json()) ;
  // if (!finaldata){
  //   return NextResponse.json({
  //     error : "Something went wrong"
  //   } , {
  //     status : 404
  //   }) ;
  // }
 try {
   const user = await Prisma.user.findFirst({
    where : {
      email : finaldata.email 
    }
  }) ;
  if (!user){
    return NextResponse.json({
      error : "User not found"
    } , {
      status : 404
    }) ;
  }
  return NextResponse.json({
    email : user.email ,
    id    : user.id
  })
 } catch (error) {
  return NextResponse.json({
    error : error
  } , {
    status : 411
  })
 }
}