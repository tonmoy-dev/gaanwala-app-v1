import redirect from 'nextjs-redirect';
import connectdb from '../../../src/configs/database/conn';
import Order from '../../../src/models/Oder';

export default async function SSLCommerz_payment_success(req, res){
  connectdb().catch(error => res.json({ error: "Connection Failed...!" }));

  const { transactionId } = req.query;
  try {
    await Order.findByIdAndUpdate(transactionId, {
      paymentDone: true,
      updatedAt: Date.now(),
      }).exec(function (err, data) {
        console.log('success')
        if (err) return res.status(404).json({ err });
        // res.status(200).json({ status: true, order: data })
        // res.redirect(307, '/')
        // return res.redirect(307, `${process.env.CLIENT_URL}/checkout/success/${transactionId}`)
        // res.redirect(`${process.env.CLIENT_URL}/checkout/success/${transactionId}`)
      });
    // res.redirect(307, `/`)
    redirect(`${process.env.CLIENT_URL}/checkout/success/${transactionId}`, { statusCode: 307 })
  } catch (err) {
    res.status(500).send({ error: 'failed to fetch data' })
  }
  // if (transactionId) {
  //   console.log('payment done')
  //     await Order.findByIdAndUpdate(transactionId, {
  //     paymentDone: true,
  //     updatedAt: Date.now(),
  //     }).exec(function (err, data) {
  //       console.log('success')
  //       if (err) return res.status(404).json({ err });
  //       // res.status(200).json({ status: true, order: data })
  //       return res.redirect(307, `${process.env.CLIENT_URL}/checkout/success/${transactionId}`)
  //       // res.redirect(`${process.env.CLIENT_URL}/checkout/success/${transactionId}`)
  //     });
    
  // } else {
  //   return res.json({ message: "transactionId must be required" });
  //   }
};

