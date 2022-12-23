import clientPromise from "../../../configs/database/connectDB";

export default async function handler(req, res) {
  const client = await clientPromise;
  const Playlists = client.db("ganwala_bd").collection("playlists");

  const { method } = req;
  if (method === "GET") {
    const playlistData = await Playlists.findOne({ email: req.query.email });
    res.status(200).json(playlistData);
  }
  if (method === "POST") {
    const data = req.body;
    const playlistData = await Playlists.insertOne(data);
    res.status(200).json(playlistData);
  }
  if (method === "PUT") {
    const data = req.body;
    const playlistData = await Playlists.replaceOne(
      { email: req.query.email },
      data,
      { upsert: "true" }
    );
    res.status(200).json(playlistData);
  }
}
