import Image from "next/image";
import React from "react";
import { Card, Container } from "react-bootstrap";
import styles from "./Card.module.css";

function MusicCard2({ playlist, handelMusicPlay }) {
  return (
    <Container
      style={{
        display: "flex",
        justifyContent: "space-around",
        flexWrap: "wrap",
        marginBottom: "80px",
      }}
    >
      {!playlist ? (
        <div
          style={{ background: "red" }}
          className="mt-5 py-2 px-3 text-light rounded"
        >
          {" "}
          Please purchase a song to add your playlist.
        </div>
      ) : (
        playlist?.map((dt, index) => (
          <Card
            onClick={() => handelMusicPlay(dt)}
            key={index}
            style={{ width: "13rem", marginTop: "40px" }}
            className={styles.card}
          >
            <Image
              src={dt?.thumbnail || "https://i.ibb.co/3Nxr724/Gift-bro-1.png"}
              alt="Picture"
              width={208}
              height={208}
              style={{ borderRadius: "15px" }}
            />
            <div style={{ lineHeight: ".5", marginTop: "10px" }}>
              <p
                style={{
                  color: "red",
                  marginTop: "10px",
                  fontSize: "20px",
                  fontWeight: "bold",
                }}
              >
                {dt?.title}
              </p>
              <p
                style={{
                  color: "red",
                  marginTop: "10px",
                  fontSize: "15px",
                  fontWeight: "bold",
                }}
              >
                {dt?.artist_name}
              </p>
            </div>
          </Card>
        ))
      )}
    </Container>
  );
}

export default MusicCard2;
