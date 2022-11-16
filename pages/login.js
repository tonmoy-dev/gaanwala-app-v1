import { useFormik } from 'formik';
import {
  MDBBtn, MDBCheckbox, MDBIcon,
  MDBInput
} from 'mdb-react-ui-kit';
import { signIn } from "next-auth/react";
import Head from 'next/head';
import Link from 'next/link';
import { useRouter } from 'next/router';
import login_validate from '../src/features/validation/validate';
import Layout from '../src/layouts/layout';

export default function Login() {
  const router = useRouter()
  const formik = useFormik({
    initialValues: {
      email: '',
      password: ''
    },
    validate: login_validate,
    onSubmit
  });

async function onSubmit(values,{resetForm}){
    // console.log(values)
  const status = await signIn('credentials', {
    redirect: false,
    email: values.email,
    password: values.password,
    callbackUrl: "/"
  });
    resetForm();

  if (status.ok) router.push(status.url)
  };

  // Google Handler function
  async function handleGoogleSignin(){
    signIn('google', { callbackUrl : `${process.env.BASE_URL}` })
    // signIn('google', { callbackUrl : 'http://localhost:3000' })
  };

  return (
    <Layout>
      <Head>
        <title>Login</title>
      </Head>

      <section className='w-100 mx-auto d-flex flex-column bg-light p-2 rounded'>
        <form className='d-flex flex-column px-3 py-2' onSubmit={formik.handleSubmit}>
          <div className="text-center ">
            <p className="h5 fw-normal mb-3">Continue with</p>
            <div className='d-flex justify-content-evenly mx-auto' style={{ width: '30%' }}>
              <MDBBtn tag='a' color='none' className='m-1' style={{ color: '#1266f1' }}>
                <MDBIcon fab icon='facebook-f' size="md" />
              </MDBBtn>
              <MDBBtn type='button' onClick={handleGoogleSignin} tag='a' color='none' className='m-1' style={{ color: '#1266f1' }}>
                <MDBIcon fab icon='google' size="md" />
              </MDBBtn>
              <MDBBtn tag='a' color='none' className='m-1' style={{ color: '#1266f1' }}>
                <MDBIcon fab icon='twitter' size="md" />
              </MDBBtn>
            </div>
            <p className="text-center mt-3">Or</p>
          </div>
          <div className="mb-3">
            <MDBInput wrapperClass='mb-1' className={` ${formik.errors.email && formik.touched.email ? '' : ''}`} size="lg" label='Email address' id='form1' type='email' name='email'
              {...formik.getFieldProps('email')} />
            {formik.errors.email && formik.touched.email ? <span className='text-danger small'>{formik.errors.email}*</span> : <></>}
          </div>
          <div className="mb-3">
            <MDBInput wrapperClass='mb-1' className={` ${formik.errors.password && formik.touched.password ? '' : ''}`} size="lg" label='Password' id='form2' type='password' name='password'
              {...formik.getFieldProps('password')} />
            {formik.errors.email && formik.touched.password ? <span className='text-danger small'>{formik.errors.password}*</span> : <></>}
          </div>
          <div className="d-flex justify-content-between mx-2 mb-4">
            <MDBCheckbox name='flexCheck' value='' id='flexCheckDefault' label='Remember me' />
            <a href="!#" className="">Forgot password?</a>
          </div>
          <MDBBtn type='submit' className="mb-4 w-100">Sign in</MDBBtn>
          <p className="text-center">Not a member? <Link href={'/register'} className="text-info fw-bolder">
            Sign Up
          </Link> now.</p>
        </form>
      </section>
    </Layout>
  );
};
