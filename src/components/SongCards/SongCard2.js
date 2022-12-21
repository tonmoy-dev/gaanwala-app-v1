import Image from "next/image";
import React from "react";
import { Card } from "react-bootstrap";
import styles from "./Card.module.css";
import { useStore } from "../../services/store";

export default function SongCard2({ dt }) {
  const { setCentredModal, setShowItem } = useStore();

  function showToggle() {
    setShowItem(dt);
    setCentredModal();
  }
  return (
    <div className="rounded mx-2 mx-sm-3 mx-md-3 mx-xl-4 mx-xxl-3">
      <Card onClick={showToggle} className={styles.card}>
        <div className={styles.wrapper}>
          <Image
            src={dt?.thumbnail || "https://i.ibb.co/9s431C3/google.png"}
            alt="Picture"
            width={170}
            height={170}
            style={{
              maxWidth: "100%",
              height: "auto",
            }}
          />
          <div className={styles.info}>
            <div className={styles.content}>
              <small>{dt?.song_details}</small>
              <br />
              <small>
                Song cost {dt?.song_cost}
                Tk
              </small>
            </div>
          </div>
        </div>
        <div className="d-flex flex-column">
          <p className="fs-6 text-light">
            {dt.song_title.length >= 14
              ? dt?.song_title.slice(0, 14) + "..."
              : dt?.song_title}
          </p>
          <small className="text-secondary">
            {dt.artist_name.length >= 14
              ? dt?.artist_name.slice(0, 14) + "..."
              : dt?.artist_name}
          </small>
        </div>
      </Card>
    </div>
  );
}
