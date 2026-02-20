import { NextResponse } from "next/server";
import clientPromise from "lib/mongodb"

export async function POST (request){
    
    const body = await request.json()
    const client = await clientPromise
    const db = client.db("ZipURL")
    const collection = db.collection("url")

    const doc = await collection.findOne({shorturl: body.shorturl})
    if(doc){
        return Response.json({success: false, error: true, message:'URL not Generated'})
    }

    const result = await collection.insertOne({
        url: body.url,
        shorturl: body.shorturl
    })
     
    return Response.json({success: true, error: false, message:'URL Generated Successfully'})
}



