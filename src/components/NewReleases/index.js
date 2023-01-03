import useSWR from "swr";
import SongsSlider from "../Songs/SongsSlider";
import { useStore } from "../../services/store";
const fetcher = (url) => fetch(url).then((res) => res.json());

function NewReleases() {
  const { setIsDataLoading, isDataLoading } = useStore();
  const { data, isLoading } = useSWR("/api/songs", fetcher);

  return (
    <div className="mx-auto" style={{ margin: "50px 0" }}>
      <div className="d-flex justify-content-between pb-4 text-light wrapper-container">
        <h2 className="fs-3">New Releases</h2>
        {/* <button type="button" className="btn btn-outline-danger text-capitalize">
            More
          </button> */}
      </div>
      {!isLoading && <SongsSlider data={data} />}
    </div>
  );
}

export default NewReleases;
