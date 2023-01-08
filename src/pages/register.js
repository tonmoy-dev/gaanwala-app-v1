import { useFormik } from 'formik';
import { MDBCheckbox, MDBInput } from 'mdb-react-ui-kit';
import Head from 'next/head';
import Link from 'next/link';
import { useRouter } from 'next/router';
import { registerValidate } from '../features/validation/validate';
import AuthLayout from '../layouts/authLayout';

export default function Register() {
	const router = useRouter();
	const formik = useFormik({
		initialValues: {
			username: '',
			email: '',
			password: '',
			cpassword: ''
		},
		validate: registerValidate,
		onSubmit
	});

	async function onSubmit(values, { resetForm }) {
		const options = {
			method: "POST",
			headers: { 'Content-Type': 'application/json' },
			body: JSON.stringify(values)
		}
		await fetch(`${process.env.BASE_URL}/api/auth/signup`, options)
			.then(res => res.json())
			.then((data) => {
				resetForm();
				if (data) router.push(`${process.env.BASE_URL}/login`)
			})

	};

	return (
		<AuthLayout>
			<Head>
				<title>Register</title>
			</Head>

			<section className='w-100 mx-auto d-flex flex-column bg-light p-2 rounded'>
				<form className='d-flex flex-column py-1' onSubmit={formik.handleSubmit}>
					<div className="text-center mb-3">
						<p className="h5 fw-normal">Create an account</p>
					</div>
					<div className="mb-3">
						<MDBInput required wrapperClass='mb-1' className={`${formik.errors.username && formik.touched.username ? '' : ''}`} size="lg" label='Username' id='username' type='text' name='Username'
							{...formik.getFieldProps('username')} />
						{formik.errors.username && formik.touched.username ? <span className='text-danger small'>{formik.errors.username}*</span> : <></>}
					</div>
					<div className="mb-3">
						<MDBInput required wrapperClass='mb-1' className={` ${formik.errors.email && formik.touched.email ? '' : ''}`} size="lg" label='Email' id='email' type='email' name='email'
							{...formik.getFieldProps('email')} />
						{formik.errors.email && formik.touched.email ? <span className='text-danger small'>{formik.errors.email}*</span> : <></>}
					</div>
					<div className="mb-3">
						<MDBInput required wrapperClass='mb-1' className={` ${formik.errors.password && formik.touched.password ? '' : ''}`} size="lg" label='Password' id='password' type='password' name='password'
							{...formik.getFieldProps('password')} />
						{formik.errors.password && formik.touched.password ? <span className='text-danger small'>{formik.errors.password}*</span> : <></>}
					</div>
					<div className="mb-3">
						<MDBInput required wrapperClass='mb-1' className={`${formik.errors.cpassword && formik.touched.cpassword ? '' : ''}`} size="lg" label='Confirm Password' id='cpassword' type='password' name='cpassword'
							{...formik.getFieldProps('cpassword')} />
						{formik.errors.cpassword && formik.touched.cpassword ? <span className='text-danger small'>{formik.errors.cpassword}*</span> : <></>}
					</div>
					<div className='d-flex justify-content-center px-2 mb-4'>
						<MDBCheckbox required name='flexCheck' id='flexCheckDefault' label='I have read and agreed to the terms and conditions' />
					</div>
					<button type='submit' className="btn text-light bg-danger mb-4 w-100 text-capitalize" style={{fontSize:'15px'}}>Sign up</button>
				</form>
				<div className="mb-4 bg-light">
					<small className="text-center">Alreay have an account? <Link href={'/login'} className="text-danger fw-bolder">Sign In</Link> now.</small>
				</div>
			</section>
		</AuthLayout>
	);
};
