import clientPromise from "../../../configs/database/connectDB";

export default async function handler(req, res) {
  const client = await clientPromise;
  const Customers = client.db("ganwala_bd").collection("customers");

  const { method } = req;
  if (method === "GET") {
    const getCustomersData = await Customers.find({}).toArray();
    res.status(200).json(getCustomersData);
  }
  if (method === "POST") {
    const data = req.body;
    const addCustomerData = await Customers.insertOne(data);
    res.status(200).json(addCustomerData);
  }
}
