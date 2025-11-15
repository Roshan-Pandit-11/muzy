import { Prisma } from "@/app/lib/db";
import { getServerSession } from "next-auth";
import { NextRequest, NextResponse } from "next/server";
import z from "zod"

const CreateStreamid = z.object({
  id : z.string()
})

export async function DELETE (req : NextRequest , {params} : {
  params : {
    streamId : string
  }
}) {

  const session = await getServerSession() ;
  if (!session?.user?.email){
    return NextResponse.json({
      error : "unauthorized"
    } , {
      status : 411
    })
  }
  

  try {
    const data = CreateStreamid.parse(await req.json()) ;
      const {streamId} = await params;
      const response = await Prisma.stream.delete({
        where : {
          id : streamId
        }
      })
      return NextResponse.json({
        response : response
      })

  } catch (error) {
    return NextResponse.json({
      error : error ,
    } , {
      status : 411
    })
  }
}