import { NextResponse } from "next/server";
import clientPromise from "lib/mongodb";

export async function GET(request, { params }) {
  const { shorturl } = await params

  const client = await clientPromise
  const db = client.db("ZipURL")
  const collection = db.collection("url")

  const data = await collection.findOne({ shorturl })

  if (data) {
    const url = data.url.startsWith('http') ? data.url : `https://${data.url}`
    return NextResponse.redirect(url)
  } else {
    return NextResponse.json({ error: 'URL not found' }, { status: 404 })
  }
}