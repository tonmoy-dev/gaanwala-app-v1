export default function SSLCommerz_payment_cancel(req, res){
  res.redirect(`${process.env.CLIENT_URL}/checkout/cancel`);
};
