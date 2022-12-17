import {
    MDBBtn,
    MDBModal, MDBModalBody, MDBModalContent, MDBModalDialog, MDBModalFooter, MDBModalHeader
} from 'mdb-react-ui-kit';
import Link from 'next/link';
import { useRouter } from 'next/router';
import React, { useEffect, useState } from 'react';
import Checkout from './.';

export default function CheckoutModal({ item2, showToggle2, centredModal2, setCentredModal2, setIsPurchase }) {
    const [isBrowser, setIsBrowser] = useState(false);
    const router = useRouter();
    const [response, setResponse] = useState('');
    const path = router.pathname?.split('/')[2];

    useEffect(() => {
        setIsBrowser(typeof window !== "undefined");
    }, []);

    useEffect(() => {
        if (path && path === 'success') setResponse('success');
        else if (path && path === 'fail') setResponse('failed');
        else if (path && path === 'cancel') setResponse('canceled');
    }, []);

    return (
        <>
            {isBrowser ? (
                <MDBModal tabIndex='-1' show={centredModal2} setShow={setCentredModal2}>
                    <MDBModalDialog centered size="lg">
                        <MDBModalContent>
                            <MDBModalHeader>
                                <button className='btn text-dark btn-close' color='none' onClick={showToggle2}></button>
                            </MDBModalHeader>
                            <MDBModalBody>
                                <>
                                    {response.length > 0 && (
                                        <div className='bg-light' style={{ margin: '1rem', textAlign: 'center' }}>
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

                                    <Checkout item2={item2} setIsPurchase={setIsPurchase} />
                                </>
                            </MDBModalBody>
                            <MDBModalFooter>
                                <button className="btn btn-dark" onClick={showToggle2}>
                                    Close
                                </button>
                            </MDBModalFooter>
                        </MDBModalContent>
                    </MDBModalDialog>
                </MDBModal>
            )
                : <div>loading...</div>
            }
        </>
    );
};
