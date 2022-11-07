import React from 'react'
import styles from './Releases.module.css'
import Container from 'react-bootstrap/Container';

function Releases() {
    return (
        <Container>
            <div className={styles.releases}>
                <h2 className={styles.releasesHeader}>New Releases</h2>
                <a href="#" className={styles.releasesHeaderLink}>More</a>
            </div>
        </Container>
    )
}

export default Releases