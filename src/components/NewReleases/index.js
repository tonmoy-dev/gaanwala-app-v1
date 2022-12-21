import useSWR, { SWRConfig } from "swr";
import SongCard from "../SongCards/SongCard";
import SongsSlider from "../Songs/SongsSlider";

const fetcher = (url) => fetch(url).then((res) => res.json());

function NewReleases() {
  const { data, isLoading } = useSWR("/api/songs", fetcher);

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
      {!isLoading && <SongsSlider data={data} />}
    </div>
  );
}

export default NewReleases;
