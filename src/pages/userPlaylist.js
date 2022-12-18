import { getSession, } from 'next-auth/react';
import SongPlayCard from '../components/SongCards/SongPlayCard';
import axios from 'axios';
import useSWR from 'swr';
import {useState} from 'react';
import Player from '../components/Player';
import CarouselSlider from '../components/CarouselSlider';

const UserPlaylist = () => {
    const [item, setItem] = useState({});
    const [showPlayer, setShowPlayer] = useState(false);
  const address = `${process.env.BASE_URL}/api/songs`;
  const fetcher = async (url) => await axios.get(url).then((res) => {
    return res.data;
  });
  const { data, error, isLoading, isValidating } = useSWR(address, fetcher, {
    revalidateOnFocus: false
  });

  const handelMusicPlay = (e) => {
    setItem(e);
    setShowPlayer(true);
  }

  return(
    <div>
      <div className="container mx-auto">
          <div className="d-flex justify-content-between py-4 text-light">
            <h2 className="fs-3">Your Playlist</h2>
            <button type="button" className="btn btn-outline-danger text-capitalize">More</button>
          </div>
          <div className="row row-cols-2 row-cols-sm-2 row-cols-md-4 row-cols-lg-6 g-4">
            {isLoading && <div>Loading......</div>}
            {
              !isLoading && data
                ?.slice(0, 6)
                  ?.map((dt) => (
                    <SongPlayCard dt={dt} key={dt._id} handelMusicPlay={handelMusicPlay}/>
                  ))
            }
          </div>
        </div>
      {isLoading && <div>Loading......</div>}
      {/* {
        !isLoading && (
          <CarouselSlider data={data} handelMusicPlay={handelMusicPlay}/>
        )
      } */}

      {/* <CarouselSlider/> */}

        <footer style={{
            marginTop: "50px"
          }}>
          <Player item={item} showPlayer={showPlayer}/>
        </footer>

    </div>
  )
};
export default UserPlaylist;

export async function getServerSideProps({ req }){
    const session = await getSession({ req });

    if(!session){
        return {
            redirect : {
                destination : "/login",
                premanent: false
            }
        }
    };

    return {
        props: { session }
    }
};
