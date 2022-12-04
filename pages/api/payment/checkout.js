import shortid from 'shortid';
import SSLCommerz from 'ssl-commerz-node';
import connectdb from '../../../src/configs/database/conn';
import Order from '../../../src/models/Oder';

const PaymentSession = SSLCommerz.PaymentSession;
const payment = new PaymentSession(
  true,
  `rxdev636c975799614`,
  `rxdev636c975799614@ssl`
  // process.env.SSLCOMMERZ_STORE_ID,
  // process.env.SSLCOMMERZ_STORE_PASSWORD
);

// SSLCOMMERZ_STORE_ID = rxdev636c975799614
// SSLCOMMERZ_STORE_PASSWORD = rxdev636c975799614@ssl
// const shortid = require("shortid");
// const Order = require("../models/Order");
// require("dotenv").config();

// For live payment set first parameter `false` and for sandbox set it `true`


export default async function SSLCommerz_payment_init(req, res) {
  connectdb().catch(error => res.json({ error: "Connection Failed...!" }));

  const {
    cartItems,
    totalAmount,
    numItem,
    customerInfo,
  } = req.body;

  const transactionId = `transaction_${shortid.generate()}`;
  // let paymentDone = false;
/*
  if (
    !(cartItems.length >= 0) ||
    !(totalAmount > 0) ||
    !(numItem > 0) ||
    !customerInfo
  ) {
    return res.json({ message: "All filled must be required" });
  } else { */
    try {
      // Set the urls
      payment.setUrls({
        // success: "yoursite.com/success", // If payment Succeed
        success: `${process.env.BASE_URL}/checkout/success/${transactionId}`, // If payment Succeed
        // success: `${process.env.BASE_URL}/api/payment/success?transactionId=${transactionId}`, // If payment Succeed
        fail: `${process.env.BASE_URL}/checkout/fail`, // If payment failed
        // fail: `${process.env.BASE_URL}/api/payment/fail`, // If payment failed
        cancel: `${process.env.BASE_URL}/api/payment/cancel`, // If user cancel payment
        ipn: `${process.env.BASE_URL}/ipn`, // SSLCommerz will send http post request in this link
      });
      // Set order details
      payment.setOrderInfo({
        total_amount: totalAmount, // Number field
        currency: "BDT", // Must be three character string
        tran_id: transactionId, // Unique Transaction id
        emi_option: 0, // 1 or 0
        multi_card_name: "internetbank", // Do not Use! If you do not customize the gateway list,
        allowed_bin: "371598,371599,376947,376948,376949", // Do not Use! If you do not control on transaction
        emi_max_inst_option: 3, // Max instalment Option
        emi_allow_only: 0, // Value is 1/0, if value is 1 then only EMI transaction is possible
      });

      // Set customer info
      const { cusName, cusEmail, cusAdd1, cusAdd2, cusCity, cusState, cusPostcode, cusCountry, cusPhone } = customerInfo;
      payment.setCusInfo({
        name: cusName,
        email: cusEmail,
        add1: cusAdd1,
        add2: cusAdd2,
        city: cusCity,
        state: cusState,
        postcode: cusPostcode,
        country: cusCountry,
        phone: cusPhone,
      });

      // Set shipping info
      const deliveryMethod = 'Courier'
      payment.setShippingInfo({
        method: deliveryMethod, //Shipping method of the order. Example: YES or NO or Courier
        num_item: "3",
        name: "name",
        add1: "shippingAdd1",
        add2: "shippingAdd2",
        city: "shippingCity",
        state: "shippingState",
        postcode:"shippingPostcode",
        country: "shippingCountry",
      });


      // Set Product Profile
      payment.setProductInfo({
        product_name: cartItems.map(i => i.productName).join(', '),
        product_category: "Music",
        product_profile: "general",
      });

      // Initiate Payment and Get session key
      payment.paymentInit().then(async (response) => {
        // console.log(response);
        res.send(response["GatewayPageURL"]);
        // paymentDone = response["status"] === "SUCCESS";

        const newOrder = new Order({
          _id: transactionId,
          cartItems: cartItems.map(item => {
            return {
              ...item, productImage: process.env.CLIENT_URL + item.productImage,
            }
          }),
          totalAmount,
          numItem,
          customerInfo,
          transactionId,
          // paymentDone,
        });
        const save = await newOrder.save();

      });
    } catch (err) {
      return res.status(400).json({ error });
    }

};


// export const SSLCommerz_payment_success = async (req, res) => {
//   const { transactionId } = req.query;
//
//   if (!transactionId) {
//     return res.json({ message: "transactionId must be required" });
//   } else {
//     const currentOrder = Order.findByIdAndUpdate(transactionId, {
//       paymentDone: true,
//       updatedAt: Date.now(),
//     });
//
//     currentOrder.exec((err, result) => {
//       if (err) console.log(err);
//       res.redirect(`${process.env.CLIENT_URL}/checkout/success/${transactionId}`)
//     });
//   }
// };

// export const SSLCommerz_payment_fail = (req, res) => {
//   res.redirect(`${process.env.CLIENT_URL}/checkout/fail`);
// };

// export const SSLCommerz_payment_cancel = (req, res) => {
//   res.redirect(`${process.env.CLIENT_URL}/checkout/cancel`);
// };

// -------------------------------- After Success

// console.log(response['sessionkey']);
//     D37CD2C0A0D322991531D217E194F981

// console.log(response['GatewayPageURL']);
//     https://sandbox.sslcommerz.com/EasyCheckOut/testcded37cd2c0a0d322991531d217e194f981

// -------------------------------- After Failure (Wrong Store ID)

// console.log(response['status']);
//     FAILED

// console.log(response['failedreason']);
//     Store Credential Error Or Store is De-active
