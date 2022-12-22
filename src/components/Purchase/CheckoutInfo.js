import * as Yup from "yup";
import { useFormik } from "formik";
import { useSession } from "next-auth/react";
import {
  MDBContainer,
  MDBInput,
  MDBCheckbox,
  MDBBtn,
  MDBIcon,
} from "mdb-react-ui-kit";
import { useState, useEffect } from "react";
import { usePersistStore } from "../../services/store";

const CheckoutInfo = () => {
  const { data: session } = useSession();
  const checkoutItem = usePersistStore((state) => state.checkoutItem);

  const formik = useFormik({
    initialValues: {
      yourName: "",
      email: "",
      phone: "",
    },
    validationSchema: Yup.object({
      yourName: Yup.string()
        .max(10, "Must be 10 characters or less")
        .required("Required"),
      phone: Yup.string()
        .min(11, "Must be 11 characters.")
        .required("Required"),
      email: Yup.string().email("Invalid email address").required("Required"),
    }),
    onSubmit: (values) => {
      console.log(values);
      // const res = await axios.post(
      //   `${process.env.BASE_URL}/api/payment/checkout`,
      //   formData
      // );
      // // console.log(res);
      // // console.log(res.data);
      // // console.log(formData)
      // if (res?.data) {
      //   setItemPurchased(true);
      //   setLoading(false);
      //   setIsPurchase(true);
      //   console.log(res.data);
      //   window.location.replace(res.data);
      // } else {
      //   alert("Checkout failed");
      // }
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
                  src={checkoutItem?.thumbnail}
                  className="img-fluid rounded-3"
                  alt="thumbnail"
                />
              </div>
              <div className="col-md-6">
                <p className="lead fw-normal">{checkoutItem?.song_title}</p>
                <p className="mb-2">
                  <span className="text-muted">
                    {checkoutItem?.artist_name}
                  </span>
                </p>
              </div>
              <div className="col-md-3">
                <h5 className="mb-0">
                  Total Cost: &#2547; {checkoutItem?.song_cost}
                </h5>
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
                  {...formik.getFieldProps("email")}
                />
                {formik.touched.email && formik.errors.email ? (
                  <div className="text-danger fw-medium">
                    <small>{formik.errors.email}</small>
                  </div>
                ) : null}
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
                  formik.errors.yourName ||
                  formik.errors.email ||
                  formik.errors.phone
                    ? true
                    : false
                }
              >
                Proceed to Pay &#2547; {checkoutItem?.song_cost}
              </button>
            </form>
          </div>
        </div>
      </section>
    </MDBContainer>
  );
};

export default CheckoutInfo;
