import * as Yup from "yup";
import { useFormik } from "formik";
import { useSession } from "next-auth/react";
import axios from "axios";
import {
  MDBContainer,
  MDBInput,
  MDBCheckbox,
  MDBBtn,
  MDBIcon,
} from "mdb-react-ui-kit";
import { useState, useEffect } from "react";
import { usePersistStore } from "../../services/store";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { useRouter } from "next/router";

const CheckoutInfo = () => {
  const { data: session } = useSession();
  const router = useRouter();
  const {
    setMail,
    mail,
    checkoutItem,
    setCheckoutItem,
    setPaymentInfo,
    paymentInfo,
  } = usePersistStore();
  if (mail.length <= 0) {
    setMail(`${session.user.email}`);
    // console.log("mail added");
  }

  const formik = useFormik({
    initialValues: {
      yourName: "",
      phone: "",
    },
    validationSchema: Yup.object({
      yourName: Yup.string()
        .max(10, "Must be 10 characters or less")
        .required("Required"),
      phone: Yup.string()
        .min(11, "Must be 11 characters.")
        .max(11, "It will be 11 characters long.")
        .required("Required"),
      // email: Yup.string().email("Invalid email address").required("Required"),
    }),
    onSubmit: async (values, { resetForm }) => {
      const txId = Math.random().toString(36).slice(2, 10);
      const data = {
        email: mail,
        name: values.yourName,
        phone: values.phone,
      };
      const res = await axios.post(`${process.env.BASE_URL}/api/payments`, {
        ...data,
        songPurchased: { ...checkoutItem },
        txId,
      });
      if (res?.data?.insertedId) {
        setPaymentInfo(data);
        resetForm();
        toast.success("Yay! Payment accepted..", {
          position: "bottom-center",
          autoClose: 5000,
          hideProgressBar: false,
          closeOnClick: true,
          pauseOnHover: true,
          draggable: true,
          theme: "light",
        });
        router.push(`/checkout/success/${txId}`);
      } else {
        toast.error("Payment canceled! Try again..", {
          position: "bottom-center",
          autoClose: 5000,
          hideProgressBar: false,
          closeOnClick: true,
          pauseOnHover: true,
          draggable: true,
          theme: "light",
        });
      }
    },
  });

  return (
    <MDBContainer className="bg-light mx-auto my-4 rounded checkout-info-wrapper px-3 py-5 px-md-5">
      <div className="pb-4 text-center">
        <h3 className="fs-3">Payment Summary</h3>
      </div>
      <section>
        <div className="card rounded-3 mb-4">
          <div className="card-body p-4">
            <div className="row d-flex justify-content-between align-items-center">
              <div className="col-md-3">
                <img
                  src={checkoutItem?.thumbnail_url}
                  className="img-fluid rounded-3"
                  alt="thumbnail_url"
                />
              </div>
              <div className="col-md-6">
                <p className="lead fw-normal">{checkoutItem?.name}</p>
                <p className="mb-2">
                  <small className="text-muted">{checkoutItem?.artist}</small>
                </p>
              </div>
              <div className="col-md-3">
                <h5 className="mb-0">Price: &#2547; {checkoutItem?.price}</h5>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section>
        <div className="card">
          <div className="card-body">
            <p className="text-info fw-medium fs-6 mb-3">
              Provide Required Informations.
            </p>
            <form
              onSubmit={formik.handleSubmit}
              className="d-flex flex-column p-1 w-100 bg-light"
            >
              <div className="mb-3">
                <MDBInput
                  size="lg"
                  label="Email address"
                  id="email"
                  name="email"
                  type="email"
                  value={mail}
                  readonly
                  // {...formik.getFieldProps("email")}
                />
                {/* {formik.touched.email && formik.errors.email ? (
                  <div className="text-danger fw-medium">
                    <small>{formik.errors.email}</small>
                  </div>
                ) : null} */}
              </div>
              <div className="mb-3">
                <MDBInput
                  size="lg"
                  label="Your Name"
                  id="yourName"
                  name="yourName"
                  type="text"
                  {...formik.getFieldProps("yourName")}
                />
                {formik.touched.yourName && formik.errors.yourName ? (
                  <div className="text-danger fw-medium">
                    <small>{formik.errors.yourName}</small>
                  </div>
                ) : null}
              </div>
              <div className="mb-3">
                <MDBInput
                  size="lg"
                  label="Phone number"
                  name="phone"
                  id="phone"
                  type="tel"
                  {...formik.getFieldProps("phone")}
                />
                {formik.touched.phone && formik.errors.phone ? (
                  <div className="text-danger fw-medium">
                    <small>{formik.errors.phone}</small>
                  </div>
                ) : null}
              </div>

              <button
                type="submit"
                className="btn btn-warning btn-block btn-lg"
                disabled={
                  formik.errors.yourName || formik.errors.phone ? true : false
                }
              >
                Proceed to Pay &#2547; {checkoutItem?.price}
              </button>
            </form>
          </div>
        </div>
      </section>
      <ToastContainer
        position="bottom-center"
        autoClose={5000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="light"
      />
    </MDBContainer>
  );
};

export default CheckoutInfo;
