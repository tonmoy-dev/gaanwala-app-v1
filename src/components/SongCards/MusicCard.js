import Image from 'next/image';
import React from 'react';
import {Card, Container} from 'react-bootstrap';
import styles from './Card.module.css';

function MusicCard({handelMusicPlay2, isLoading, items, showToggle}) {

  return (
    <Container>
    <div className="row row-cols-2 row-cols-sm-2 row-cols-md-4 row-cols-lg-6 g-4 mx-auto">
      {isLoading && <div>Loading......</div>}
      {
        !isLoading && items
          ?.slice(0, 10)
            ?.map((dt) => (<div key={dt._id} className="col">
              <div className="w-100 h-100 rounded" onClick={showToggle}>
                <Card onClick={() => handelMusicPlay2(dt)} className={styles.card}>
                  <div className={styles.wrapper}>
                    <Image src={dt
                        ?.thumbnail || 'https://i.ibb.co/3Nxr724/Gift-bro-1.png'} alt="Picture" width={170} height={170}/>
                    <div className={styles.info}>
                      <div className={styles.content}>
                        <small>{
                            dt
                              ?.song_details
                          }</small>
                        <br/>
                        <small>Song cost {
                            dt
                              ?.song_cost
                          }
                          Tk</small>
                      </div>
                    </div>
                  </div>
                  <div className="d-flex flex-column">
                    <p className="fs-6 text-light">{
                        dt
                          ?.song_title.slice(0, 20)
                      }</p>
                    <small className="text-secondary">{
                        dt
                          ?.artist_name
                      }</small>
                  </div>
                </Card>
              </div>
            </div>))
      }
    </div>
  </Container>);
};

export default MusicCard
