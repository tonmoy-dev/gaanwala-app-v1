import Image from 'next/image'
import React from 'react'
import { Card, Container } from 'react-bootstrap'
import styles from './Card.module.css'


function MusicCard() {
    return (
        <Container>
            <Card style={{ width: '13rem', marginTop: "40px", height: "208px" }} className={styles.card}>
                <Image
                    src="/rapCaviar.jpg"
                    alt="Picture "
                    width={208}
                    height={208} />
            </Card>
        </Container>
    )
}

export default MusicCard