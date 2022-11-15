import Script from 'next/script';
import { Helmet } from "react-helmet";
import Header from "../src/Components/StreamingMusic/Header";
import MusicList from "../src/Components/StreamingMusic/MusicList";

export default function App() {
        return (
            <div className="container mt-5 mb-3">
                <Helmet>
                    <meta charSet="utf-8" />
                    <Script
                        src="https://widget.Cloudinary.com/v2.0/global/all.js"
                        type="text/javascript"
                    ></Script>
                </Helmet>
                <Header />
                <MusicList />
            </div>
        );
    }