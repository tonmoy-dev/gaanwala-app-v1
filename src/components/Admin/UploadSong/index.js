import Script from 'next/script';
import UploadForm from './UploadForm';

const UploadSong = ({ session }) => {
    return (
        <div>
            <meta charSet="utf-8" />
            <Script
                src="https://widget.Cloudinary.com/v2.0/global/all.js"
                type="text/javascript"
            ></Script>
            <UploadForm />
        </div>
    )
}

export default UploadSong;
