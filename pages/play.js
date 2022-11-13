
import { Helmet } from "react-helmet";
import Header from "../src/Components/StreamingMusic/Header";
import MusicList from "../src/Components/StreamingMusic/MusicList";
// import "./styles.css";

export default function App() {
        return (
            <div className="container mt-5 mb-3">
                <Helmet>
                    <meta charSet="utf-8" />
                    <script
                        src="https://widget.Cloudinary.com/v2.0/global/all.js"
                        type="text/javascript"
                    ></script>
                </Helmet>
                <Header />
                <MusicList />
            </div>
        );
    }