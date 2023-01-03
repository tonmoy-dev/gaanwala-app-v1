import Image from "next/image";
import { Card } from "react-bootstrap";
import { AiFillPlayCircle } from "react-icons/ai";
import styles from "./Card.module.css";
import { usePersistStore } from "../../services/store";

function SongPlayCard({ dt }) {
  const { setPlayingItem, playingItem } = usePersistStore();
  function handleMusicPlay(dt) {
    // console.log(dt);
    setPlayingItem(dt);
  }
  // console.log(playingItem);
  return (
    <div className="col">
      <div className="w-100 h-100 rounded">
        <Card className={styles.card}>
          <div className={styles.wrapper}>
            <Image
              src={dt?.thumbnail_url || "https://i.ibb.co/9s431C3/google.png"}
              alt="Picture"
              width={170}
              height={170}
            />
            <div className={styles.info}>
              <div className={styles.play_content}>
                <AiFillPlayCircle
                  onClick={() => handleMusicPlay(dt)}
                  className="text-light"
                  style={{ fontSize: "50px" }}
                />
              </div>
            </div>
          </div>
          <div className="d-flex flex-column">
            <p className="fs-6 text-light">{dt?.name.slice(0, 20)}</p>
            <small className="text-secondary">{dt?.artist}</small>
          </div>
        </Card>
      </div>
    </div>
  );
}

export default SongPlayCard;
