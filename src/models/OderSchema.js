import { model, models, Schema } from 'mongoose';

const OrderSchema = new Schema({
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
    deliveryMethod: {
        type: String,
        default: "",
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
          name: "",
          email: "",
          phone: "",
        },
      },
});

const Order = models.order || model('order', OrderSchema);

export default Order;