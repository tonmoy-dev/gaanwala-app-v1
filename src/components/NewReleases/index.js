import SongCard from '../SongCards/SongCard'

function NewReleases({handelMusicPlay2, isLoading, items, showToggle}) {
  return (<div className="container mx-auto">
    <div className="d-flex justify-content-between py-4 text-light">
      <h2 className="fs-3">New Releases</h2>
      <button type="button" className="btn btn-outline-danger text-capitalize">More</button>
    </div>
    <div className="row row-cols-2 row-cols-sm-2 row-cols-md-4 row-cols-lg-6 g-4">
      {isLoading && <div>Loading......</div>}
      {
        !isLoading && items
          ?.slice(0, 6)
            ?.map((dt) => (<SongCard dt={dt} key={dt._id} showToggle={showToggle} handelMusicPlay2={handelMusicPlay2}/>))
      }
    </div>
  </div>)
}

export default NewReleases;
