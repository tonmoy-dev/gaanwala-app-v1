import axios from 'axios';
import { useEffect, useState } from 'react';
import { VscLoading } from 'react-icons/vsc';
import cartData from '../../data';
import styles from '../../styles/CheckoutStyles.module.scss';
import CartItems from './CartItems';
import CustomerInfo from './CustomerInfo';
import PaymentInfo from './PaymentInfo';

const CheckoutPage = ({item,setIsPurchase}) => {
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
      useEffect(()=>{
        localStorage.removeItem('items');
        localStorage.setItem('items', JSON.stringify(item));
      },[itemPurchased])

    const onHandleCheckout = async () => {
        setLoading(true);

        const SERVER_URL =
            process.env.REACT_APP_SERVER_URL || 'http://localhost:5000';

        const res = await axios.post(`${SERVER_URL}/api/payment/checkout`, formData);
        console.log(res);
        console.log(res.data);
        console.log(formData)
        if (res?.data) {
            setItemPurchased(true);
            setLoading(false);
            setIsPurchase(true);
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
             <main className={styles.checkout}>
                <aside className={styles.checkout__cartItems} style={{ width: '300px' }}>
                <div className='bg-light p-2'>
                <h3
                        style={{
                            textAlign: 'center',
                            fontFamily: 'Comic Sans MS',
                            fontWeight: 'bold',
                        }}
                    >
                        Order Summary
                    </h3>
                        <CartItems
                            item={item}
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
                                formData={formData}
                                handleInputChange={handleInputChange}
                                setError={setError}
                            />
                    </div>
                    {error !== '' && <div className={styles.error}>{error}</div>}

                    <button
                            type="button"
                            className={styles.checkout__checkoutForm__btn}
                            id="button"
                            style={{ marginTop: '2rem' }}
                            onClick={() => onHandleCheckout()}
                            disabled={loading}
                        >
                            {loading && (
                                <>
                                    <VscLoading className={styles.checkout__loading__icon} />
                                    <span>Checking out...</span>
                                </>
                            )}
                            {!loading && <span>Checkout</span>}
                        </button>
                </aside>
            </main>
           </section>
    );
};

export default CheckoutPage;
