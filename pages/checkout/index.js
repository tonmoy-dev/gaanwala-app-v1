import Link from 'next/link';
import { useRouter } from 'next/router';
import { useEffect, useState } from 'react';
import CheckoutPage from '../../src/Components/Checkout/CheckoutPage';


const Checkout = () => {
    const router = useRouter();
    const [response, setResponse] = useState('');
    const path = router.pathname?.split('/')[2];

    useEffect(() => {
        if (path && path === 'success') setResponse('success');
        else if (path && path === 'fail') setResponse('failed');
        else if (path && path === 'cancel') setResponse('canceled');
    }, [path]);

    return (
        <>
        {response.length > 0 && (
                <div className='bg-light' style={{ margin: '5rem', textAlign: 'center' }}>
                    <h3
                        style={{
                            margin: '2.5rem 0',
                            color:
                                // eslint-disable-next-line no-nested-ternary
                                response === 'success'
                                    ? 'green'
                                    : response === 'failed'
                                    ? 'red'
                                    : '#ff8300',
                        }}
                    >
                        payment {response}
                    </h3>
                    {response === 'success' && (
                        <h4 style={{ margin: '2.5rem 0' }}>
                            Your transaction id is{' '}
                            <strong style={{ color: 'gray' }}>
                                {router.pathname.split('/')[3]}
                            </strong>
                        </h4>
                    )}
                        <button
                            type="button"
                            style={{
                                margin: '2.5rem 0',
                                padding: '8px 14px',
                                border: 'none',
                                background: 'black',
                                color: 'white',
                                fontSize: '14px',
                                fontWeight: 'bold',
                                borderRadius: '25px',
                            }}
                        >
                            <Link href="/">Home</Link>
                        </button>
                </div>
            )}

            <CheckoutPage />
        </>
    );
};

export default Checkout;
