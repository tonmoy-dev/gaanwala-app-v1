// import styles from '../../styles/Layout.module.css'

export default function Layout({ children }) {
    return (
        <div className="d-flex vh-100 bg-dark">
            <div className="m-auto rounded w-75 h-75 row row-cols-1 row-cols-md-2">
                <div className="col">
                    images
                </div>
                <div className="col">
                    <div className="text-center py-10">
                        {children}
                    </div>
                </div>
            </div>
  
        </div>
    )
}