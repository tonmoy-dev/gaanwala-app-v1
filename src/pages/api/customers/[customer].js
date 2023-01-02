import { ObjectId } from "mongodb";
import clientPromise from "../../../configs/database/connectDB";

export default async function handler(req, res) {
  const client = await clientPromise;
  const Customers = client.db("ganwala_bd").collection("customers");

  switch (req.method) {
    case "GET":
      const customer = await Customers.findOne({ email: req.query.customer });
      res.status(200).json(customer);
      break;
    case "PUT":
      const filter = { email: req.query.customer };
      const options = { upsert: true };
      const updateDoc = req.body;
      const result = await Customers.replaceOne(filter, updateDoc, options);
      res.status(200).json(result);
      break;
    default:
      console.log("HTTP method is not valid");
  }
}
