import { getSession } from "next-auth/react";
import { useState } from "react";
import Player from "../components/Player";
import SongPlayCard from "../components/SongCards/SongPlayCard";
import usePlaylistFetcher from "../hooks/usePlaylistFetcher";
import { usePersistStore } from "../services/store";

const Playlist = () => {
  const [item, setItem] = useState({});
  const mail = usePersistStore((state) => state.mail);

  const [showPlayer, setShowPlayer] = useState(false);
  const { data, isLoading } = usePlaylistFetcher(mail);

  const handelMusicPlay = (e) => {
    setItem(e);
    setShowPlayer(true);
  };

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
          {isLoading && <div>Loading......</div>}
          {!isLoading &&
            data
              ?.reverse()
              ?.map((dt) => (
                <SongPlayCard
                  dt={dt}
                  key={dt._id}
                  handelMusicPlay={handelMusicPlay}
                />
              ))}
        </div>
      </div>

      <footer
        style={{
          marginTop: "50px",
        }}
      >
        <Player item={item} showPlayer={showPlayer} />
      </footer>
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
