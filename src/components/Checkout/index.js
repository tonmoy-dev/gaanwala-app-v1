import axios from 'axios';
import { useEffect, useState } from 'react';
import { VscLoading } from 'react-icons/vsc';
import cartData from '../../data';
import styles from '../../styles/CheckoutStyles.module.scss';
import CartItems from './CartItems';
import CustomerInfo from './CustomerInfo';
import PaymentInfo from './PaymentInfo';

const Checkout = ({ item2, setIsPurchase }) => {
    const [active, setActive] = useState(1);
    const [loading, setLoading] = useState(false);
    const [itemPurchased, setItemPurchased] = useState(false);
    const [error, setError] = useState('');
    const [name, setName] = useState({
        firstName: '',
        lastName: '',
    });
    const [formData, setFormData] = useState({
        cartItems: cartData,
        totalAmount: 100,
        numItem: cartData.length,
        customerInfo: {
            cusName: '',
            cusEmail: '',
            cusAdd1: '',
            cusAdd2: '',
            cusCity: '',
            cusState: '',
            cusPostcode: '',
            cusCountry: 'Bangladesh',
            cusPhone: '',
        },
    });
    const onNameChange = (event) => {
        setName({
            ...name,
            [event.target.name]: event.target.value.trim(),
        });
    };

    const handleInputChange = (event) => {
        setFormData({
            ...formData,
            [event.target.name]: event.target.value.trim(),
        });
    };

    const handleInputChangeCustomer = (event) => {
        setFormData({
            ...formData,
            customerInfo: {
                ...formData.customerInfo,
                [event.target.name]: event.target.value.trim(),
            },
        });
    };
    useEffect(() => {
        localStorage.removeItem('items');
        localStorage.setItem('items', JSON.stringify(item2));
    }, [itemPurchased, item2])

    const onHandleCheckout = async () => {
        // setLoading(true);

        const res = await axios.post(`${process.env.BASE_URL}/api/payment/checkout`, formData);
        // console.log(res);
        // console.log(res.data);
        // console.log(formData)
        if (res?.data) {
            setItemPurchased(true);
            setLoading(false);
            setIsPurchase(true);
            console.log(res.data);
            window.location.replace(res.data);

        } else {
            alert('Checkout failed');
        }
    };


    useEffect(() => {
        setFormData({
            ...formData,
            customerInfo: {
                ...formData.customerInfo,
                cusName: `${name.firstName} ${name.lastName}`,
            },
        });
    }, [name]);

    return (
        <section className='bg-light'>
            <main className={styles.checkout} style={{ flexDirection: "column", alignItems: "center" }}>
                <aside className={styles.checkout__cartItems} style={{ width: '300px' }}>
                    <div className='bg-light p-2'>
                        <h3 className="fs-5 text-center fw-semibold">
                            Purchase Summary
                        </h3>
                        <CartItems
                            item2={item2}
                            checkoutBtn={false}
                            customStyles={{
                                boxShadow: 'none',
                                backgroundImage: 'none',
                                background: '#f5f5f5',
                            }}
                            divStyle={{ background: '#ddd' }}
                        />
                    </div>
                </aside>

                <aside className={styles.checkout__checkoutForm}>
                    <div className='container'>
                        <CustomerInfo
                            formData={formData}
                            setFormData={setFormData}
                            name={name}
                            setName={setName}
                            onNameChange={onNameChange}
                            handleInputChangeCustomer={handleInputChangeCustomer}
                            setError={setError}
                        />
                        <PaymentInfo
                            item2={item2}
                            formData={formData}
                            handleInputChange={handleInputChange}
                            setError={setError}
                        />
                    </div>
                    {error !== '' && <div className={styles.error}>{error}</div>}

                    <button
                        type="button"
                        className="btn btn-success w-100 text-capitalize fs-6"
                        id="button"
                        onClick={() => onHandleCheckout()}
                        disabled={!loading}
                    >
                      {!loading && <span>Checkout</span>}
                        {loading && (
                            <>
                            {/* <button
                                type="button"
                                className="btn btn-success w-100 text-capitalize fs-6"
                                id="button"
                                onClick={() => onHandleCheckout()}
                                disabled={!loading}
                            > */}
                                <VscLoading className={styles.checkout__loading__icon} />
                                <span>Checking out...</span>

                            {/* </button> */}
                            </>
                        )}
                      </button>
                        {/* {!loading &&
                          <button type="button"
                          className="btn btn-success w-100 text-capitalize fs-6"
                          id="button">
                            <span>Checkout</span>
                          </button>
                        } */}
                </aside>
            </main>
        </section>
    );
};

export default Checkout;
