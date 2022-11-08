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
   // Reset to `initialValues`
  //  formik.resetForm();
  const router = useRouter()
  // const [show, setShow] = useState(false)
  const formik = useFormik({
    initialValues: {
        email: '',
        password: ''
    },
    validate : login_validate,
    onSubmit
})

async function onSubmit(values,{resetForm}){
    // console.log(values)
    const status = await signIn('credentials', {
      redirect: false,
      email: values.email,
      password: values.password,
      callbackUrl: "/"
    })
    resetForm();

  if (status.ok) router.push(status.url)
}

  // Google Handler function
  async function handleGoogleSignin(){
    signIn('google', { callbackUrl : "http://localhost:3000"})
  }
  
    return (
        <Layout>
        <Head>
            <title>Login</title>
        </Head>

        <section className='w-75 mx-auto d-flex flex-column bg-light p-4 rounded border border-1'>
                <form className='d-flex flex-column' onSubmit={formik.handleSubmit}>
                
              <div className="text-center mb-3">
                <p>Continue with</p>

                <div className='d-flex justify-content-between mx-auto' style={{ width: '40%' }}>
                  <MDBBtn tag='a' color='none' className='m-1' style={{ color: '#1266f1' }}>
                    <MDBIcon fab icon='facebook-f' size="sm" />
                  </MDBBtn>

                  <MDBBtn tag='a' color='none' className='m-1' style={{ color: '#1266f1' }}>
                    <MDBIcon fab icon='twitter' size="sm" />
                  </MDBBtn>

                  <MDBBtn type='button' onClick={handleGoogleSignin} tag='a' color='none' className='m-1' style={{ color: '#1266f1' }}>
                    <MDBIcon fab icon='google' size="sm" />
                  </MDBBtn>

                  <MDBBtn tag='a' color='none' className='m-1' style={{ color: '#1266f1' }}>
                    <MDBIcon fab icon='github' size="sm" />
                  </MDBBtn>
                </div>

                <p className="text-center mt-3">Or</p>
              </div>
              <div className={` ${formik.errors.email && formik.touched.email ? 'border border-danger' : ''}`}>
            <MDBInput wrapperClass='mb-4' label='Email address' id='form1' type='email' name='email'
                {...formik.getFieldProps('email')} />
              {formik.errors.email && formik.touched.email ? <span className='text-danger'>{formik.errors.email}</span> : <></>}
            </div> 
            <div className={` ${formik.errors.password && formik.touched.password ? 'border-rose-600' : ''}`}>
            <MDBInput wrapperClass='mb-4' label='Password' id='form2' type='password' name='password'
                {...formik.getFieldProps('password')} />
              {formik.errors.password && formik.touched.password ? <span className='text-danger'>{formik.errors.password}</span> : <></>}
            </div>
              <div className="d-flex justify-content-between mx-4 mb-4">
                <MDBCheckbox name='flexCheck' value='' id='flexCheckDefault' label='Remember me' />
                <a href="!#">Forgot password?</a>
              </div>

                <MDBBtn type='submit' className="mb-4 w-100">Sign in</MDBBtn>

              <p className="text-center">Not a member? <Link href={'/register'}>
                      Sign Up
                    </Link> now.</p>

                {/* <div className="input-group">
                    <input 
                    type="email"
                    name='email'
                    placeholder='Email'
                    />
                </div>
                <div className="input-group">
                    <input 
                    type="password"
                    name='password'
                    placeholder='password'
                    />
                </div>
                <div className="input-button">
                    <button type='submit'>
                        Login
                    </button>
                </div>
                <div className="input-button">
                    <button type='submit'>
                        Sign In with Google
                    </button>
                </div>
                <div className="input-button">
                    <button type='submit'>
                        Sign In with Github
                    </busumatton>
                </div> */}
              
            </form>

            
        </section>
        </Layout>
    )
}