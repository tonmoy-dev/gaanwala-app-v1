import { ObjectId } from 'mongodb';
import clientPromise from "../../../src/configs/database/dbconnect";

export default async function handler(req, res) {
  const client = await clientPromise;
  const db = client.db("ganwala_bd");
  const songs = db.collection('songs');

  switch (req.method) {
    case "GET":
      const query = {
        _id: ObjectId(req.query.songid)
      };
      const song = await songs.findOne(query);
      res.json(song);
      break;
    case "DELETE":
      const removeSong = await songs.deleteOne({
        _id: ObjectId(req.query.songid)
      });
      res.status(200).json(removeSong);
      break;
    default:
      console.log('HTTP method is not valid');
  }

}
