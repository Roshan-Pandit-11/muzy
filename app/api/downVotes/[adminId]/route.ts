import { Prisma } from "@/app/lib/db";
import { getServerSession } from "next-auth";
import { NextRequest, NextResponse } from "next/server";
import z from "zod"

const upVotesSchema = z.object ({
  streamId : z.string() 
})

export async function POST(req : NextRequest , {params} : {
  params : {
    adminId : string
  }
}) {
  const session = await getServerSession() ;
  if (!session?.user?.email){
    return NextResponse.json({
      message : "Unauthorized"
    } , {
      status : 403
    })
  }
  const {adminId} = await params ;

  const user = await Prisma.user.findFirst({
    where : {
      email : session.user.email
    }
  })

  if (!user){
    return NextResponse.json ({
      error : "Unauthorized" ,
    } , {
      status : 403
    })
  }

  try {
    const data = upVotesSchema.parse (await req.json()) ;
    const clearUpvotes = await Prisma.upVotes.deleteMany({
      where : {
          userId : user.id ,
          streamId : data.streamId
      }
    })
    const response = await Prisma.downVotes.create({
      data : {
        adminId : adminId ,
        userId : user.id ,
        streamId : data.streamId
      }
    })
    console.log(response) ;
    return NextResponse.json({
      message : "Downvoted the stream"
    })
  } catch (error) {
    return NextResponse.json({
      error : "already done"
    })
  }

}