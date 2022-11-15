import { Helmet } from "react-helmet";
import Header from "../src/Components/StreamingMusic/Header";
import { getSession } from "next-auth/react";
import Navigation from '../src/Components/Navigation/Navigation';

const uploadMusic = ({session}) => {
    return (
        <div>
            <Helmet>
                    <meta charSet="utf-8" />
                    <script
                        src="https://widget.Cloudinary.com/v2.0/global/all.js"
                        type="text/javascript"
                    ></script>
            </Helmet>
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
