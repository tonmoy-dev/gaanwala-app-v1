import { ObjectId } from "mongodb";
import clientPromise from "../../../configs/database/connectDB";

export default async function handler(req, res) {
  const client = await clientPromise;
  const Customers = client.db("ganwala_bd").collection("customers");

  switch (req.method) {
    case "GET":
      const customer = await Customers.findOne({ email: req.query.mail });
      res.status(200).json(customer);
      break;
    case "PUT":
      const data = req.body;
      const updateCustomerData = await Customers.replaceOne(
        { email: req.query.mail },
        data,
        { upsert: "true" }
      );
      res.status(200).json(updateCustomerData);
      break;
    default:
      console.log("HTTP method is not valid");
  }
}
