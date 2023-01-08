import styles from './layout.module.css';

export default function AuthLayout({ children }) {
    return (
        <div className="d-flex vh-100 bg-color mt-5">
            <div className={styles.wrapper}>
                <div className="m-auto rounded w-full row row-cols-1 row-cols-md-2 bg-light align-items-center gx-5 p-3" >
                    <div className="col">
                        <img
                            src="https://i.ibb.co/0Qj1Q4h/young-people-listening-music-illustration-concept-52683-27020.png"
                            className="img-fluid" alt="login_banner" />
                    </div>
                    <div className="col">
                        {children}
                    </div>
                </div>
            </div>
        </div>
    );
};
