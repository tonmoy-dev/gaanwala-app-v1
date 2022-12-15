import { ObjectId } from 'mongodb';
import clientPromise from '../../../configs/database/connectDB';

export default async function handler(req, res) {
  const client = await clientPromise;
  const Songs = client.db('ganwala_bd').collection('songs');

  switch (req.method) {
    case "GET":
      const query = {
        _id: ObjectId(req.query.songid)
      };
      const song = await Songs.findOne(query);
      res.json(song);
      break;
    case "DELETE":
      const removeSong = await Songs.deleteOne({
        _id: ObjectId(req.query.songid)
      });
      res.status(200).json(removeSong);
      break;
    default:
      console.log('HTTP method is not valid');
  }

}
