import { useFormik } from 'formik';
import {
    MDBBtn, MDBCheckbox, MDBInput
} from 'mdb-react-ui-kit';
import Head from 'next/head';
import Link from 'next/link';
import { useRouter } from 'next/router';
import { registerValidate } from '../src/features/validation/validate';
import Layout from '../src/layouts/layout';


export default function Register() {
    const router = useRouter()
    // const [show, setShow] = useState({ password: false, cpassword: false })
    const formik = useFormik({
        initialValues: {
            username : '',
            email: '',
            password: '',
            cpassword: ''
        },
        validate: registerValidate,
        onSubmit
    })

    async function onSubmit(values){
        // console.log(values)
        const options = {
            method: "POST",
            headers : { 'Content-Type': 'application/json'},
            body: JSON.stringify(values)
        }

        await fetch('http://localhost:3000/api/auth/signup', options)
            .then(res => res.json())
            .then((data) => {
                if(data) router.push('http://localhost:3000')
            })
    }


    return (
        <Layout>
        <Head>
            <title>Register</title>
        </Head>

            <section className='w-75 mx-auto d-flex d-flex flex-column bg-light p-4 rounded border border-1'>
            
                <form className='d-flex flex-column' onSubmit={formik.handleSubmit}>
                <div className="text-center mb-3">
                <p>Create an account</p>
                    </div>
                    <div className={`${formik.errors.username && formik.touched.username ? 'border border-danger' : ''}`}>
                    <MDBInput wrapperClass='mb-4' label='Username' id='form1' type='text' name='Username'
                            {...formik.getFieldProps('username')} />
                        {formik.errors.username && formik.touched.username ? <span className='text-danger'>{formik.errors.username}</span> : <></>}
                    </div>
                    <div className={` ${formik.errors.email && formik.touched.email ? 'border-rose-600' : ''}`}>
                    <MDBInput wrapperClass='mb-4' label='Email' id='form1' type='email' name='email'
                            {...formik.getFieldProps('email')} />
                        {formik.errors.email && formik.touched.email ? <span className='text-danger'>{formik.errors.email}</span> : <></>}
                    </div>
                    
                    <div className={` ${formik.errors.password && formik.touched.password ? 'border-rose-600' : ''}`}>
                    <MDBInput wrapperClass='mb-4' label='Password' id='form1' type='password' name='password'
                            {...formik.getFieldProps('password')} />
                        {formik.errors.password && formik.touched.password ? <span className='text-danger'>{formik.errors.password}</span> : <></>}
                    </div>
                    <div className={`${formik.errors.cpassword && formik.touched.cpassword ? 'border-rose-600' : ''}`}>
                    <MDBInput wrapperClass='mb-4' label='Confirm Password' id='form1' type='password' name='cpassword'
                            {...formik.getFieldProps('cpassword')} />
                        {formik.errors.cpassword && formik.touched.cpassword ? <span className='text-danger'>{formik.errors.cpassword}</span> : <></>}
                    </div>
                    
              <div className='d-flex justify-content-center mb-4'>
                <MDBCheckbox name='flexCheck' id='flexCheckDefault' label='I have read and agree to the terms' />
              </div>

              <MDBBtn type='submit' className="mb-4 w-100">Sign up</MDBBtn>
               
{/* 
                <div className={styles.input_group}>
                    <input 
                    type="text"
                    name='Username'
                    placeholder='Username'
                    className={styles.input_text}
                    />
                    <span className='icon flex items-center px-4'>
                        <HiOutlineUser size={25} />
                    </span>
                </div>
                <div className={styles.input_group}>
                    <input 
                    type="email"
                    name='email'
                    placeholder='Email'
                    className={styles.input_text}
                    />
                    <span className='icon flex items-center px-4'>
                        <HiAtSymbol size={25} />
                    </span>
                </div>
                <div className={styles.input_group}>
                    <input 
                    type={`${show.password ? "text" : "password"}`}
                    name='password'
                    placeholder='password'
                    className={styles.input_text}
                    />
                     <span className='icon flex items-center px-4' onClick={() => setShow({ ...show, password: !show.password})}>
                        <HiFingerPrint size={25} />
                    </span>
                </div>

                <div className={styles.input_group}>
                    <input 
                    type={`${show.cpassword ? "text" : "password"}`}
                    name='cpassword'
                    placeholder='Confirm Password'
                    className={styles.input_text}
                    />
                     <span className='icon flex items-center px-4' onClick={() => setShow({ ...show, cpassword: !show.cpassword})}>
                        <HiFingerPrint size={25} />
                    </span>
                </div>

       
                <div className="input-button">
                    <button type='submit' className={styles.button}>
                        Login
                    </button>
                </div> */}
                </form>
                
                <p className="text-center">Alreay have an account? <Link href={'/login'}>Sign In</Link> now.</p>
        </section>
        </Layout>
    )
}                                                                                     