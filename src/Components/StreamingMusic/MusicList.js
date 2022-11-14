import axios from 'axios';
import { useEffect, useState } from 'react';
import Music from "./music";

export default function MusicList() {
  const [musicList, setMusicList] = useState([]);
  const [isLoading, setLoading] = useState(false)

  const getData = () => {
    setLoading(true);
    axios.get('http://localhost:3000/api/uploads/audio')
      .then((response) => {
        setMusicList(response.data)
        setLoading(false)
    })
  }
  
  useEffect(() => getData(), []);

  if (isLoading) return <p>Loading...</p>
  if (musicList) return (
    <div className="row">
      {musicList.map((music, index) => (
        <Music music={music} key={index} />
      ))}
    </div>
  );

}