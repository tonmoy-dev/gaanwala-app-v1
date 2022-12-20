import SongCard from '../SongCards/SongCard';
import SongsSlider from '../Songs/SongsSlider'

function NewReleases({handelMusicPlay2, isLoading, data, showToggle}) {
  return (
    <div className="mx-auto">
      <div className="d-flex justify-content-between py-4 text-light wrapper-container">
        <h2 className="fs-3">New Releases</h2>
        <button type="button" className="btn btn-outline-danger text-capitalize">More</button>
      </div>
      { isLoading && <div>Loading......</div> }
      {
        !isLoading && (
          <SongsSlider data={data} showToggle={showToggle} handelMusicPlay2={handelMusicPlay2}/>
        )
      }
    </div>
  )
}

export default NewReleases;
