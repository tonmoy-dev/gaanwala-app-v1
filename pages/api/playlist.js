import clientPromise from "../../src/configs/database/dbconnect";

export default async function handler(req, res) {
  const client = await clientPromise;
  const db = client.db("ganwala_bd");

  const { method } = req;
  if (method === "GET") {
      const playlistData = await db.collection("userplaylists").findOne({ "email": req.query.email });
      res.status(200).json(playlistData);
  }
  if (method === "POST") {
    const data = req.body;
    const playlistData = await db.collection("userplaylists").insertOne(data);
    res.status(200).json(playlistData);
  }
  if (method === "PUT") {
    const data = req.body;
    const playlistData = await db.collection("userplaylists").replaceOne({"email": req.query.email},data,{upsert:"true"})
    res.status(200).json(playlistData);
  }
}
