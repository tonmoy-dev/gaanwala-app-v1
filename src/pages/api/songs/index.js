import clientPromise from "../../../configs/database/connectDB";

export default async function handler(req, res) {
  const client = await clientPromise;
  const Songs = client.db("ganwala_bd").collection("songs");

  switch (req.method) {
    case "GET":
      const getSongs = await Songs.find({}).toArray();
      res.status(200).json(getSongs);
      break;
    case "POST":
      const data = req.body;
      const addSong = await Songs.insertOne(data);
      res.status(200).json(addSong);
      break;
    default:
      console.log("HTTP method is not valid");
  }
}
