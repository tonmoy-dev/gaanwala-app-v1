import Image from "next/image";
import React from "react";
import { Card, Container } from "react-bootstrap";
import styles from "./Card.module.css";
import { AiFillPlayCircle } from "react-icons/ai";

function SongPlayCard({ dt, handelMusicPlay }) {
  return (
    <div className="col">
      <div className="w-100 h-100 rounded">
        <Card className={styles.card}>
          <div className={styles.wrapper}>
            <Image
              src={dt?.thumbnail || "https://i.ibb.co/9s431C3/google.png"}
              alt="Picture"
              width={170}
              height={170}
            />
            <div className={styles.info}>
              <div className={styles.play_content}>
                <AiFillPlayCircle
                  onClick={() => handelMusicPlay(dt)}
                  className="fs-1 text-light"
                />
              </div>
            </div>
          </div>
          <div className="d-flex flex-column">
            <p className="fs-6 text-light">{dt?.song_title.slice(0, 20)}</p>
            <small className="text-secondary">{dt?.artist_name}</small>
          </div>
        </Card>
      </div>
    </div>
  );
}

export default SongPlayCard;
