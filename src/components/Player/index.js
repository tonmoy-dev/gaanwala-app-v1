import Image from "next/image";
import React, { useEffect, useRef, useState } from "react";
import { FaPause, FaPlay } from "react-icons/fa";
import { MdDownloadForOffline } from "react-icons/md";
import { TbPlayerTrackNext, TbPlayerTrackPrev } from "react-icons/tb";
import styles from "./Player.module.css";
import { usePersistStore } from "../../services/store";

function Player() {
  const { playingItem: item } = usePersistStore();
  const [isPlaying, setIsPlaying] = useState(false);
  const [duration, setDuration] = useState(0);
  const [currentTime, setCurrentTime] = useState(0);
  // console.log(item);
  // references
  let audioPlayer = useRef(0); // reference our audio component
  let progressBar = useRef({}); // reference our progress bar
  let animationRef = useRef(0); // reference the animation

  // const { song_src_url } = item;
  // const getPublicId = item?.song_src_url.split("/").pop().split(".")[0];
  // async function getfile() {
  //   return await song_src_url(getPublicId, {
  //     flags: `attachment:${item?.name}`,
  //   });
  // }
  // console.log(song_src_url);

  useEffect(() => {
    const seconds = Math.floor(audioPlayer?.current?.duration);
    setDuration(seconds);
    progressBar.current.max = seconds;
  }, [audioPlayer?.current?.loadedmetadata, audioPlayer?.current?.readyStates]);

  const calculateTime = (secs) => {
    const minutes = Math.floor(secs / 60);
    const returnedMinutes = minutes < 10 ? `0${minutes}` : `${minutes}`;
    const seconds = Math.floor(secs % 60);
    const returnedSeconds = seconds < 10 ? `0${seconds}` : `${seconds}`;
    return `${returnedMinutes}:${returnedSeconds}`;
  };

  const togglePlayPause = () => {
    setIsPlaying(!isPlaying);
    if (!isPlaying) {
      audioPlayer.current.play();
      animationRef.current = requestAnimationFrame(whilePlaying);
    } else {
      audioPlayer.current.pause();
      cancelAnimationFrame(animationRef.current);
    }
  };

  const whilePlaying = () => {
    progressBar.current.value = audioPlayer?.current?.currentTime;
    changePlayerCurrentTime();
    animationRef.current = requestAnimationFrame(whilePlaying);
  };

  const changeRange = () => {
    audioPlayer.current.currentTime = progressBar.current.value;
    changePlayerCurrentTime();
  };

  const changePlayerCurrentTime = () => {
    progressBar.current.style.setProperty(
      "--seek-before-width",
      `${(progressBar.current.value / duration) * 100}%`
    );
    setCurrentTime(progressBar.current.value);
  };

  const backThirty = () => {
    progressBar.current.value = Number(progressBar.current.value - 30);
    changeRange();
  };

  const forwardThirty = () => {
    progressBar.current.value = Number(progressBar.current.value + 30);
    changeRange();
  };

  return (
    <div className="fixed-bottom navbar-bg">
      {item?.name && (
        <div className={styles.audioPlayer} style={{ height: "70px" }}>
          <div style={{ display: "flex", alignItem: "center" }}>
            <Image
              src={item?.thumbnail_url}
              alt="Player Image"
              width={50}
              height={50}
              style={{ paddingRight: "10px" }}
            />
            <div className="text-white" style={{ lineHeight: "0.5" }}>
              <h4 className="mb-2">{item?.name}</h4>
              <small className="text-secondary">{item?.artist}</small>
            </div>
          </div>
          <div className={styles.audio}>
            <audio
              ref={audioPlayer}
              src={item?.song_src_url}
              preload="metadata"
            ></audio>
            <button className={styles.forwardBackward} onClick={backThirty}>
              <TbPlayerTrackPrev />
            </button>
            <button onClick={togglePlayPause} className={styles.playPause}>
              {isPlaying ? <FaPause /> : <FaPlay />}
            </button>
            <button className={styles.forwardBackward} onClick={forwardThirty}>
              <TbPlayerTrackNext />
            </button>

            {/* current time */}
            <div className={styles.currentTime}>
              {calculateTime(currentTime)}
            </div>

            {/* progress bar */}
            <div>
              <input
                type="range"
                className={styles.progressBar}
                defaultValue="0"
                max="00:00"
                ref={progressBar}
                onChange={changeRange}
              />
            </div>
            {/* duration */}
            {duration && (
              <div style={{ color: "white" }} className={styles.duration}>
                {calculateTime(duration)}
              </div>
            )}
          </div>
          <a
            href={item?.song_src_url}
            target="_blank"
            rel="noopener noreferrer"
            download={item?.name}
          >
            <MdDownloadForOffline
              style={{ color: "white", fontSize: "30px" }}
            />{" "}
          </a>
        </div>
      )}
    </div>
  );
}

export default Player;
