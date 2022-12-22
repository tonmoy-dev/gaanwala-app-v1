import Image from 'next/image';
import React, { useEffect, useRef, useState } from 'react';
import { Container } from 'react-bootstrap';
import { FaPause, FaPlay } from "react-icons/fa";
import { MdDownloadForOffline, MdSkipNext, MdSkipPrevious } from "react-icons/md";
import styles from './Player.module.css';

function Player({ item, showPlayer, isPurchase }) {
    const [isPlaying, setIsPlaying] = useState(false);
    const [duration, setDuration] = useState(0);
    const [currentTime, setCurrentTime] = useState(0);

    // references
    const audioPlayer = useRef(0);   // reference our audio component
    const progressBar = useRef({});   // reference our progress bar
    const animationRef = useRef(0);  // reference the animation

    useEffect(() => {
        const seconds = Math.floor(audioPlayer?.current?.duration);
        setDuration(seconds);
        progressBar.current.max = seconds;
    }, [audioPlayer?.current?.loadedmetadata, audioPlayer?.current?.readyState, showPlayer]);

    const calculateTime = (secs) => {
        const minutes = Math.floor(secs / 60);
        const returnedMinutes = minutes < 10 ? `0${minutes}` : `${minutes}`;
        const seconds = Math.floor(secs % 60);
        const returnedSeconds = seconds < 10 ? `0${seconds}` : `${seconds}`;
        return `${returnedMinutes}:${returnedSeconds}`;
    }

    const togglePlayPause = () => {
        const prevValue = isPlaying;
        setIsPlaying(!prevValue);
        if (!prevValue) {
            audioPlayer.current.play();
            animationRef.current = requestAnimationFrame(whilePlaying)
        } else {
            audioPlayer.current.pause();
            cancelAnimationFrame(animationRef.current);
        }
    }

    const whilePlaying = () => {
        progressBar.current.value = audioPlayer?.current?.currentTime;
        changePlayerCurrentTime();
        animationRef.current = requestAnimationFrame(whilePlaying);
    }

    const changeRange = () => {
        audioPlayer.current.currentTime = progressBar.current.value;
        changePlayerCurrentTime();
    }

    const changePlayerCurrentTime = () => {
        progressBar.current.style.setProperty('--seek-before-width', `${progressBar.current.value / duration * 100}%`)
        setCurrentTime(progressBar.current.value);
    }

    const backThirty = () => {
        progressBar.current.value = Number(progressBar.current.value - 30);
        changeRange();
    }

    const forwardThirty = () => {
        progressBar.current.value = Number(progressBar.current.value + 30);
        changeRange();
    }

    return (
        <Container className='fixed-bottom bg-dark'>
            {(showPlayer || isPurchase) && (
                <div className={styles.audioPlayer} style={{ height: "70px" }}>
                    <div style={{ display: "flex", alignItem: "center" }}>
                        <Image
                            src={item?.thumbnail_url}
                            alt="Player Image"
                            width={50}
                            height={50}
                            style={{ paddingRight: "10px" }}
                        />
                        <div style={{ lineHeight: "0.5" }}>
                            <h4 style={{ color: "white" }}>{item?.title}</h4>
                            <p style={{ color: "white" }}>{item?.artist}</p>
                        </div>
                    </div>
                    <div className={styles.audio}>
                        <audio ref={audioPlayer} src={item?.song_src_url} preload="metadata"></audio>
                        <button className={styles.forwardBackward} onClick={backThirty}><MdSkipPrevious /></button>
                        <button onClick={togglePlayPause} className={styles.playPause}>
                            {isPlaying ? <FaPause /> : <FaPlay />}
                        </button>
                        <button className={styles.forwardBackward} onClick={forwardThirty}><MdSkipNext /></button>

                        {/* current time */}
                        <div className={styles.currentTime}>{calculateTime(currentTime)}</div>

                        {/* progress bar */}
                        <div>
                            <input type="range" className={styles.progressBar} defaultValue="0" ref={progressBar} onChange={changeRange} />
                        </div>

                        {/* duration */}
                        {(duration) && (<div className={styles.duration}>{calculateTime(duration)}</div>)}
                    </div>
                    <a href={item?.song_src_url} download={item?.title}><MdDownloadForOffline style={{ color: "white", fontSize: "30px" }} />  </a>
                </div>
            )}

        </Container>
    );
};


export default Player
