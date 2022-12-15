import Image from 'next/image';
import React from 'react';
import { Card, Container } from 'react-bootstrap';
import styles from './Card.module.css';


function MusicCard({ handelMusicPlay2, isLoading, items, showToggle }) {

    return (
        <Container style={{ display: "flex", justifyContent: "space-around", flexWrap: "wrap", marginBottom: "120px" }}>
            {isLoading && <div>Loading......</div>}
            {
                !isLoading &&
                items?.map((dt, index) => (
                    <div onClick={showToggle} key={index}>
                        <Card onClick={() => handelMusicPlay2(dt)} style={{ width: '13rem', marginTop: "40px" }} className={styles.card}>
                            <Image
                                src={dt?.thumbnail || 'https://i.ibb.co/3Nxr724/Gift-bro-1.png'}
                                alt="Picture "
                                width={208}
                                height={208}
                                style={{ borderRadius: "15px" }}
                            />
                            <div style={{ lineHeight: ".5", marginTop: "10px" }}>
                                <p style={{ color: "red", marginTop: "10px", fontSize: "20px", fontWeight: "bold" }}>{dt?.title}</p>
                                <p style={{ color: "red", marginTop: "10px", fontSize: "15px", fontWeight: "bold" }}>{dt?.artist_name}</p>
                            </div>
                        </Card>
                    </div>
                ))
            }

        </Container>
    );
};

export default MusicCard
