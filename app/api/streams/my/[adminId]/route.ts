import { Prisma } from "@/app/lib/db";
import { getServerSession } from "next-auth";
import { NextRequest, NextResponse } from "next/server";

export async function GET (req : NextRequest ,{params} : {
  params : {
    adminId : string
  }
}) {
   const session = await getServerSession() ;
   const {adminId} = await params ;
   console.log(adminId) ;
   console.log(session?.user?.email) ;
    if (!session?.user?.email){
      return NextResponse.json({
        message : "Unauthorized"
      } , {
        status : 403
      })
    }

    const user = await Prisma.user.findFirst({
    where : {
      email : session.user.email
    }
    })

    const createrId = adminId ;
      const streams = await Prisma.stream.findMany({
        where : {
          adminId : createrId || ""
        } , 
        include : {
          _count : {
            select : {
              upvotes : true,
              downvotes : true
            }
          },
          upvotes : {
            where : {
              adminId : createrId 
            }
          }, 
          downvotes : {
            where : {
              adminId : createrId 
            }
          }
        } , 
        
      })
      return NextResponse.json ({
        streams : streams
      })
}