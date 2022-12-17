import CustomInput from "../CustomInputs/CustomInput";

const styles = {
    infoItem: {
        display: 'flex',
        justifyContent: 'space-between',
    },
    title: {
        fontWeight: 'normal',
        fontSize: '14px',
        lineHeight: 'normal',
    },
    rate: {
        fontWeight: 'normal',
        fontSize: '14px'
    },
};

const PaymentInfo = ({ formData, handleInputChange, setError,item2 }) => {
    const subTotal = item2?.song_cost;

    return (
        <div>
            <h3 className="text-center fs-5 fw-semibold mb-3">
                Payment Information
            </h3>
            {/* Sub Total */}
            <div style={styles.infoItem}>
                <h5 style={styles.title}>Sub Total</h5>
                <h6 style={styles.rate}>&#2547; {subTotal?.toFixed(2)}</h6>
            </div>

            {/* Tax */}
            <div style={styles.infoItem}>
                <h5 style={styles.title}>Tax (0%)</h5>
                <h6 style={styles.rate}>&#2547; {(subTotal * 0)?.toFixed(2)}</h6>
            </div>

            {/* Total */}
            <div style={styles.infoItem}>
                <h5 style={styles.title}>Total</h5>
                <h6 style={styles.rate}> &#2547; {subTotal?.toFixed(2)}</h6>
            </div>

            <div className="orderNotes">
                <CustomInput
                    placeholder="Notes about your order, e.g. special notes for delivery."
                    label="Order notes (optional)"
                    name="notes"
                    value={formData?.notes}
                    onChange={handleInputChange}
                    setError={setError}
                />
            </div>
            <style>{`
                .orderNotes {
                    margin-top: 2rem;
                    min-width: 426px;
                }
                @media (max-width: 768px) {
                    .orderNotes {
                        min-width: 300px;
                    }
                }
                @media (max-width: 650px) {
                    .orderNotes {
                        min-width: 300px;
                    }
                }
            `}</style>
        </div>
    );
};

export default PaymentInfo;
