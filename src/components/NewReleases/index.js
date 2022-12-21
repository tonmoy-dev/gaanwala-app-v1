import useSWR, { SWRConfig } from "swr";
import SongCard from "../SongCards/SongCard";
import SongsSlider from "../Songs/SongsSlider";
// import { fetcher } from "../../hooks/useSongsFetcher";
// const API = `${process.env.BASE_URL}/api/songs`;
const fetcher = (url) => fetch(url).then((res) => res.json());

function NewReleases({ handelMusicPlay2, isLoading, showToggle }) {
  const { data } = useSWR("/api/songs", fetcher);

  return (
    <div className="mx-auto">
      <div className="d-flex justify-content-between py-4 text-light wrapper-container">
        <h2 className="fs-3">New Releases</h2>
        <button
          type="button"
          className="btn btn-outline-danger text-capitalize"
        >
          More
        </button>
      </div>
      {isLoading && <div>Loading......</div>}
      {!isLoading && (
        <SongsSlider
          data={data}
          showToggle={showToggle}
          handelMusicPlay2={handelMusicPlay2}
        />
      )}
    </div>
  );
}

export default NewReleases;
