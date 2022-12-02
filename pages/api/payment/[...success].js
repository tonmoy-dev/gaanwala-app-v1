import connectdb from '../../../src/configs/database/conn';
import Order from '../../../src/models/Oder'

export default async function SSLCommerz_payment_success(req, res) {
  connectdb().catch(error => res.json({ error: "Connection Failed...!" }));

  const { transactionId } = req.query;

  if (!transactionId) {
    return res.json({ message: "transactionId must be required" });
  } else {
    await Order
      .findByIdAndUpdate(transactionId, {
      paymentDone: true,
      updatedAt: Date.now(),
      })
      .exec(function (err, data) {
        res.redirect(`${process.env.CLIENT_URL}/checkout/success/${transactionId}`)
      });
    }
    // currentOrder.exec((err, result) => {
    //
    // });

};
