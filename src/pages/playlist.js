import { getSession, useSession } from "next-auth/react";
import { useState } from "react";
import SongPlayCard from "../components/SongCards/SongPlayCard";
import usePlaylistFetcher from "../hooks/usePlaylistFetcher";
import { usePersistStore } from "../services/store";

const Playlist = () => {
  const { data: session } = useSession();
  const [item, setItem] = useState({});
  // const [isPlaying, setIsPlaying] = useState(false);

  // const [showPlayer, setShowPlayer] = useState(false);
  const { data, isLoading } = usePlaylistFetcher(session?.user?.email);

  // const handelMusicPlay = (e) => {
  //   setItem(e);
  //   setShowPlayer(true);
  //   setIsPlaying(!isPlaying);
  // };
  // console.log(data);
  return (
    <div>
      <div className="wrapper-container mx-auto py-2">
        <div className="d-flex justify-content-between py-5 text-light">
          <h2 className="fs-3">Your Playlist</h2>
          <button
            type="button"
            className="btn btn-outline-danger text-capitalize"
          >
            More
          </button>
        </div>
        <div className="row row-cols-2 row-cols-sm-2 row-cols-md-4 row-cols-lg-6 g-4">
          {(!isLoading || data) &&
            data?.map((dt, index) => <SongPlayCard dt={dt} key={index} />)}
        </div>
        {(!data || isLoading) && (
          <div className="text-center text-white">
            <p className="fs-6">
              You have no songs to your playlist. Purchase Now!
            </p>
          </div>
        )}
      </div>
    </div>
  );
};
export default Playlist;

export async function getServerSideProps({ req }) {
  const session = await getSession({ req });

  if (!session) {
    return {
      redirect: {
        destination: "/login",
        premanent: false,
      },
    };
  }

  return {
    props: { session },
  };
}
