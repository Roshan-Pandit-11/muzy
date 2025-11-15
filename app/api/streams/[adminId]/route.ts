import { Prisma } from "@/app/lib/db";
import { NextRequest, NextResponse } from "next/server";
import z from "zod";
import youtubesearchapi from "youtube-search-api"
import { getServerSession } from "next-auth";
import axios from "axios";

const yt_regex = new RegExp(
  "^(?:https?:\\/\\/)?(?:www\\.)?(?:youtube\\.com\\/(?:watch\\?(?:.*&)?v=|embed\\/|v\\/|shorts\\/)|youtu\\.be\\/)([A-Za-z0-9_-]{11})(?:[?&][^\\s]*)?$"
);

const CreateStreamSchema = z.object({
  url : z.string()
})

export async function POST (req : NextRequest , {params} : {
  params : {
    adminId : string
  }
}) {

  const {adminId} = await params ;
  const session = await getServerSession() ;
  if (!session?.user?.email){
    return NextResponse.json({
      error : "unauthorized"
    } , {
      status : 411
    })
  }
  

  try {
    const data = CreateStreamSchema.parse(await req.json()) ;

    const isYt = yt_regex.test(data.url) ;
    if (!isYt){
      return NextResponse.json({
      error : "wrong url"
    } , {
      status : 411
    })
    }

    const extractedId = data.url.split("?v=")[1] ;

    const videoDetails = await youtubesearchapi.GetVideoDetails(extractedId) ;
    const thumbnails = videoDetails.thumbnail.thumbnails ;
    thumbnails.sort((a : {width : number} , b : {width : number}) => a.width < b.width ? -1 : 1) ; 

    let stream ;
    try {
      const user = await Prisma.user.findFirst({
        where : {
          email : session?.user?.email
        }
      }) ;

      if (!user){
        return NextResponse.json({
          error : "User not found"
        } , {
          status : 404
        })
      }

      stream = await Prisma.stream.create({
      data : {
        UserId : user?.id ,
        adminId : adminId ,
        url : data.url ,
        extractedId : extractedId ,
        type : "youtube" ,
        title : videoDetails.title ?? "can't find ",
        smallImg : (thumbnails.length > 1 ? thumbnails[thumbnails.length - 2].url : thumbnails[thumbnails.length - 1].url) ?? "https://tse4.mm.bing.net/th/id/OIP.spIliNW2QPq2ndCzDXLdnQHaFj?pid=Api&P=0&h=180",
        largeImg : thumbnails[thumbnails.length - 1].url ?? "https://tse4.mm.bing.net/th/id/OIP.spIliNW2QPq2ndCzDXLdnQHaFj?pid=Api&P=0&h=180" 
      }
    }) ;
    } catch (error) {
      console.log(error) ;
    }

    return NextResponse.json({
      message : "Added stream",
      id : stream?.id 
    })

  } catch (error) {
    return NextResponse.json({
      error : error ,
      "hii" : "hello"
    } , {
      status : 411
    })
  }
}

export async function GET(req : NextRequest) {
  const createrId = req.nextUrl.searchParams.get("createrId") ;
  const streams = await Prisma.stream.findMany({
    where : {
      UserId : createrId || ""
    }
  })
  return NextResponse.json ({
    streams : streams
  })
}