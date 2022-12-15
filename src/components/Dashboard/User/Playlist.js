import Container from 'react-bootstrap/Container';
import MusicCard2 from '../../SongCards/MusicCard2';

const Playlist = ({ playlist, handelMusicPlay }) => {
  return (
    <>
      <Container>
        <div >
          <h2 >Your Playlist</h2>
          <a href="#">More</a>
        </div>
      </Container>
      <MusicCard2 playlist={playlist} handelMusicPlay={handelMusicPlay} />
    </>
  );
};

export default Playlist;
