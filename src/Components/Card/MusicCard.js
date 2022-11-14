import Image from 'next/image'
import React from 'react'
import { Card, Container } from 'react-bootstrap'
import styles from './Card.module.css'
import data from '../../../data/data.json'


function MusicCard({ handelMusicPlay, isLoading, items }) {

    return (
        <Container style={{ display: "flex", justifyContent: "space-around", flexWrap: "wrap", marginBottom: "120px" }}>
            {isLoading && <div>Loading......</div>}
            {
                !isLoading &&
                items.map(dt => (
                    <Card onClick={() => handelMusicPlay(dt)} key={dt.song_name} style={{ width: '13rem', marginTop: "40px" }} className={styles.card}>
                        <Image
                            src={dt?.thumbnail}
                            alt="Picture "
                            width={208}
                            height={208}
                            style={{ borderRadius: "15px" }} />
                        <div style={{ lineHeight: ".5", marginTop: "10px" }}>
                            <p style={{ color: "red", marginTop: "10px", fontSize: "20px", fontWeight: "bold" }}>{dt.title}</p>
                            <p style={{ color: "red", marginTop: "10px", fontSize: "15px", fontWeight: "bold" }}>{dt?.artist_name}</p>
                        </div>
                    </Card>

                ))
            }

        </Container>
    )
}

export default MusicCard