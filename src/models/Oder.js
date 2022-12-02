import { model, models, Schema } from 'mongoose';

const OrderSchema = new Schema(
  {
    _id: {
      type: String,
    },
    cartItems: {
      type: Array,
      default: [],
    },
    totalAmount: {
      type: Number,
      default: 0,
    },
    numItem: {
      type: Number,
      default: 0,
    },
    transactionId: {
      type: String,
      required: true,
    },
    paymentDone: {
      type: Boolean,
      default: false,
    },
    customerInfo: {
      type: Object,
      default: {
        cusName: "",
        cusEmail: "",
        cusAdd1: "",
        cusAdd2: "",
        cusCity: "",
        cusState: "",
        cusPostcode: "",
        cusCountry: "Bangladesh",
        cusPhone: "",
      },
    },
    shippingInfo: {
      type: Object,
      default: {
        name: "",
        shippingAdd1: "",
        shippingAdd2: "",
        shippingCity: "",
        shippingState: "",
        shippingPostcode: "",
        shippingCountry: "Bangladesh",
        cusPhone: "",
      },
    }
  },
  { timestamps: true }
);


const Order = models.order || model('order', OrderSchema);

export default Order;
