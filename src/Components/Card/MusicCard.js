import Image from 'next/image'
import React from 'react'
import { Card, Container } from 'react-bootstrap'
import styles from './Card.module.css'


function MusicCard() {
    return (
        <Container>
            <Card style={{ width: '18rem', marginTop: "40px" }} className={styles.card}>
                <Image
                    src="/rapCaviar.jpg"
                    alt="Picture of the author"
                    width={500}
                    height={500} />
            </Card>
        </Container>
    )
}

export default MusicCard