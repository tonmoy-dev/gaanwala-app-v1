import { useFormik } from "formik";
import { MDBBtn, MDBCheckbox, MDBInput } from "mdb-react-ui-kit";
import { signIn } from "next-auth/react";
import Head from "next/head";
import Link from "next/link";
import { useRouter } from "next/router";
import GoogleButton from "react-google-button";
import login_validate from "../features/validation/validate";
import AuthLayout from "../layouts/authLayout";
import useCallbackPathStore from "../services/stores/callbackPathStore";

export default function Login() {
  const router = useRouter();
  const { pathName } = useCallbackPathStore((state) => state);
  console.log("ok", pathName);
  const formik = useFormik({
    initialValues: {
      email: "",
      password: "",
    },
    validate: login_validate,
    onSubmit,
  });

  async function onSubmit(values, { resetForm }) {
    // console.log(values)
    const status = await signIn("credentials", {
      redirect: false,
      email: values.email,
      password: values.password,
      callbackUrl: "/",
    });
    resetForm();

    if (status.ok) router.push(status.url);
  }

  const url = pathName
    ? `${process.env.BASE_URL}${pathName}`
    : `${process.env.BASE_URL}`;

  // Google Handler function
  async function handleGoogleSignin() {
    signIn("google", { callbackUrl: url });
    // signIn('google', { callbackUrl : 'http://localhost:3000' })
  }

  return (
    <AuthLayout>
      <Head>
        <title>Login</title>
      </Head>

      <section className="w-100 mx-auto d-flex flex-column bg-light p-2 rounded">
        <form
          className="d-flex flex-column  py-2"
          onSubmit={formik.handleSubmit}
        >
          <div className="text-center">
            <div className="mx-auto px-1">
              <GoogleButton
                className="shadow w-100"
                style={{ paddingRight: "30px" }}
                type="light"
                onClick={handleGoogleSignin}
              />
            </div>
            <p className="text-center my-3">Or</p>
          </div>
          <div className="mb-3">
            <MDBInput
              required
              wrapperClass="mb-1"
              className={` ${
                formik.errors.email && formik.touched.email ? "" : ""
              }`}
              size="lg"
              label="Email address"
              id="form1"
              type="email"
              name="email"
              {...formik.getFieldProps("email")}
            />
            {formik.errors.email && formik.touched.email ? (
              <span className="text-danger small">{formik.errors.email}*</span>
            ) : (
              <></>
            )}
          </div>
          <div className="mb-3">
            <MDBInput
              required
              wrapperClass="mb-1"
              className={` ${
                formik.errors.password && formik.touched.password ? "" : ""
              }`}
              size="lg"
              label="Password"
              id="form2"
              type="password"
              name="password"
              {...formik.getFieldProps("password")}
            />
            {formik.errors.email && formik.touched.password ? (
              <span className="text-danger small">
                {formik.errors.password}*
              </span>
            ) : (
              <></>
            )}
          </div>
          <div className="d-flex justify-content-between mx-2 mb-4">
            <MDBCheckbox
              required
              name="flexCheck"
              value=""
              id="flexCheckDefault"
              label="Remember me"
            />
            {/* <a href="!#" className="">Forgot password?</a> */}
          </div>
          <button type="submit" className="btn mb-4 w-100 bg-danger text-light">
            Sign in
          </button>
          <p className="text-center">
            Not a member?{" "}
            <Link href={"/register"} className="text-danger fw-bolder">
              Sign Up
            </Link>{" "}
            now.
          </p>
        </form>
      </section>
    </AuthLayout>
  );
}
