import { getSession } from "next-auth/react";
import Script from 'next/script';
// import { Helmet } from "react-helmet";
import Navigation from '../src/Components/Navigation/Navigation';
import Header from "../src/Components/StreamingMusic/Header";

const uploadMusic = ({session}) => {
    return (
        <div>
            {/* <Helmet> */}
                    <meta charSet="utf-8" />
                    <Script
                        src="https://widget.Cloudinary.com/v2.0/global/all.js"
                        type="text/javascript"
                    ></Script>
            {/* </Helmet> */}
            <Navigation session={session} />
            <Header/>
        </div>
    )
}

export default uploadMusic;


export async function getServerSideProps({ req }) {
  const session = await getSession({ req })
  if(!session){
        return {
            redirect : {
                destination : "/login",
                premanent: false
            }
        }
    }
    
  return {
    props: { session }
  };

};
