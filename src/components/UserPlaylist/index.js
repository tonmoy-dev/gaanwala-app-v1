import Container from 'react-bootstrap/Container';
import styles from '../Releases/Releases.module.css';
import MusicCard2 from '../SongCards/MusicCard2';

const UserPlaylist = ({ playlist, handelMusicPlay }) => {
  return (
    <>
      <Container>
        <div className={styles.releases}>
          <h2 className={styles.releasesHeader}>Your Playlist</h2>
          <a href="#" className={styles.releasesHeaderLink}>More</a>
        </div>
      </Container>
      <MusicCard2 playlist={playlist} handelMusicPlay={handelMusicPlay} />
    </>
  );
};

export default UserPlaylist;
