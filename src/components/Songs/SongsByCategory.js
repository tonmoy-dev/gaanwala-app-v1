import useSWR from "swr";
import SongsSlider from "../Songs/SongsSlider";

const fetcher = (url) => fetch(url).then((res) => res.json());

function SongsByCategory() {
  const { data, isLoading } = useSWR("/api/songs", fetcher);
  const popSongs = data?.filter(
    (element) =>
      element?.category?.includes("Pop") || element?.category?.includes("pop")
  );
  // let dt = [];
  // data?.map((d) =>
  //   dt.push(
  //     data?.filter(
  //       (e) => e?.category?.toLowerCase() === d?.category?.toLowerCase()
  //     )
  //   )
  // );
  // dt?.map((d) => console.log(d));

  return (
    <div className="mx-auto" style={{ marginTop: "50px 0" }}>
      <div className="d-flex justify-content-between mb-4 text-light wrapper-container">
        <h2 className="fs-3">Pop Songs</h2>
        {/* <button type="button" className="btn btn-outline-danger text-capitalize" >
          More
        </button> */}
      </div>
      {isLoading && <div>Loading......</div>}
      {!isLoading && <SongsSlider data={popSongs} />}
    </div>
  );
}

export default SongsByCategory;
