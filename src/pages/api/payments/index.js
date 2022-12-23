import clientPromise from "../../../configs/database/connectDB";

export default async function handler(req, res) {
  const client = await clientPromise;
  const Payments = client.db("ganwala_bd").collection("payments");

  switch (req.method) {
    case "GET":
      const getPayments = await Payments.find({}).toArray();
      res.status(200).json(getPayments);
      break;
    case "POST":
      const data = req.body;
      const addPayment = await Payments.insertOne(data);
      res.status(200).json(addPayment);
      break;
    default:
      console.log("HTTP method is not valid");
  }
}
