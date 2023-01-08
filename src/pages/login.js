import { useFormik } from "formik";
import { MDBCheckbox, MDBInput } from "mdb-react-ui-kit";
import { signIn } from "next-auth/react";
import Head from "next/head";
import Link from "next/link";
import { useRouter } from "next/router";
import GoogleButton from "react-google-button";
import login_validate from "../features/validation/validate";
import AuthLayout from "../layouts/authLayout";
import { usePersistStore } from "../services/store";

export default function Login() {
  const router = useRouter();
  const { pathName, setPathName } = usePersistStore((state) => state);

  const formik = useFormik({
    initialValues: {
      email: "",
      password: "",
    },
    validate: login_validate,
    onSubmit,
  });

  const url = pathName ? `${pathName}` : "/";

  async function onSubmit(values, { resetForm }) {
    // console.log(values)
    const status = await signIn("credentials", {
      redirect: false,
      email: values.email,
      password: values.password,
      callbackUrl: url,
    });
    resetForm();
    if (status.ok) router.push(status.url);
    setPathName("");
  }

  // Google Handler function
  async function handleGoogleSignin() {
    signIn("google", { callbackUrl: url });
    setPathName("");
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
          <button type="submit" className="btn mb-4 w-100 bg-danger text-light text-capitalize" style={{fontSize:'15px'}}>
            Sign in
          </button>
          <small className="text-center">
            Not a member?{" "}
            <Link href={"/register"} className="text-danger fw-bolder">
              Sign Up
            </Link>{" "}
            now.
          </small>
        </form>
      </section>
    </AuthLayout>
  );
}
