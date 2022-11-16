import MusicCard2 from '../Card/MusicCard2';
import styles from '../Releases/Releases.module.css'
import Container from 'react-bootstrap/Container';

const UserPlaylist = ({playlist,handelMusicPlay}) =>{
  return(
    <>
    <Container>
        <div className={styles.releases}>
            <h2 className={styles.releasesHeader}>Your Playlist</h2>
            <a href="#" className={styles.releasesHeaderLink}>More</a>
        </div>
    </Container>
    <MusicCard2 playlist={playlist} handelMusicPlay={handelMusicPlay} />
    </>
  )
}

export default UserPlaylist;
