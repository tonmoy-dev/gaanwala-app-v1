import clientPromise from "../../configs/database/connectDB";

export default async function handler(req, res) {
  const client = await clientPromise;
  const Slider = client.db("ganwala_bd").collection("sliderImages");

  const { method } = req;
  if (method === "GET") {
    const getImages = await Slider.find({}).toArray();
    res.status(200).json(getImages);
  }
  if (method === "PUT") {
    const data = req.body;
    const imageData = await Slider.replaceOne(
      { slNo: Number(req.query.slNo) },
      data,
      {
        upsert: "true",
      }
    );
    res.status(200).json(imageData);
  }
}
