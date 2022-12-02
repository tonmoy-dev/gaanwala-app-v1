export default function SSLCommerz_payment_fail(req, res){
  res.redirect(`${process.env.CLIENT_URL}/checkout/fail`);
};
