import { Prisma } from "@/app/lib/db";
import { NextRequest, NextResponse } from "next/server";

export const POST = async (req : NextRequest) => {
  const data = await req.json() ;
  const user = await Prisma.user.create({
    data : {
      name : data.name ,
      email : data.email ,
      password : data.password
    }
  })
  if (user){
    return NextResponse.json({
      message : "SignUp Done"
    })
  }
  else{
    return NextResponse.json({
      error : "Try again"
    })
  }
}

