// import axios from 'axios';
import axios from "axios";
import { getSession } from "next-auth/react";
import { useEffect, useState } from 'react';
import Navigation from "../../../src/Components/Navigation/Navigation";

export default function Success ({session}){
  // const [song, setSong] = useState({});
  // const [playlistSongs, setPlaylistSongs] = useState([]);
  const [isLoading, setLoading] = useState(false);
  // const [email, setEmail] = useState();

  const baseURL = 'http://localhost:3000/api/userplaylist'
  
  useEffect(() => {
    setLoading(true);
    const item = JSON.parse(localStorage.getItem('items'));
    // if (item) {
    //  setSong(item);
    // }
    handleGet(item);
  }, []);

  async function handlePost(item) { 
    const options = {
      method: "POST",
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        // _id: 1,
        email: session.user.email,
         songs: [
           {
             _id: item?._id,
             title: item?.title,
             artist_name: item?.artist_name,
             thumbnail: item?.thumbnail,
             song_url: item?.song_url
           }
         ]
      })
    }
    await fetch('http://localhost:3000/api/userplaylist', options)
      .then(res => res.json())
      .then((data) => {
        localStorage.removeItem('items');
        setLoading(false)
        // if (data) router.push('http://localhost:3000/login')
      })
  }

  function handleGet(item) { 
    axios.get(`http://localhost:3000/api/userplaylist?email=${session.user.email}`)
      .then((response) => {
        // setPlaylistSongs(response?.data?.songs);
        
        if (response?.data?.email) {
          handleUpdate(response?.data?.songs, item);
          console.log('item updated');
        }else{
          handlePost(item);
          console.log('item send');
        }
      })
  }

  function handleUpdate(playlistSongs,item) {
    axios
      .put(`${baseURL}?email=${session.user.email}`, {
        email: session.user.email,
        songs: [
          ... playlistSongs,
          {
            _id: item?._id,
            title: item?.title,
            artist_name: item?.artist_name,
            thumbnail: item?.thumbnail,
            song_url: item?.song_url
          }
        ]
      })
      .then((response) => {
        localStorage.removeItem('items');
        setLoading(false)
      });
  }

  // useEffect(() => {
    
  //   axios
  //      .post(baseURL, {
  //        email: session.user.email,
  //        songs: [
  //          {
  //            _id: song._id,
  //            title: song.title,
  //            artist_name: song.artist_name,
  //            thumbnail: song.thumbnail,
  //            song_url: song.song_url
  //          }
  //        ]
  //      })
  //      .then((response) => {
  //        console.log(response.data);
  //        // localStorage.removeItem('items');
  //      });
  // },[song])
  //  useEffect(()=>{

  //   //
  //   // if(playlistSongs){
  //   //   axios
  //   //   .put(`${baseURL}/${session.user.email}`, {
  //   //     email: session.user.email,
  //   //     songs: [
  //   //       playlistSongs.songs,
  //   //       {... song}
  //   //     ]
  //   //   })
  //   //   .then((response) => {
  //   //      console.log(response.data);
  //   //     localStorage.removeItem('items');
  //   //   });
  //   //   }
  //   // if(!playlistSongs){
  //     axios
  //      .post(baseURL, {
  //        email: session.user.email,
  //        songs: [
  //          {... song}
  //        ]
  //      })
  //      .then((response) => {
  //        console.log(response.data);
  //        // localStorage.removeItem('items');
  //      });
  //   // }

  //   } ,[]);
    return (
        <>
            <Navigation session={session}/>
            <div className="vh-100 d-flex justify-content-center align-items-center">
            <div className="p-5 bg-light text-center">
              <p>payment succesfull</p>
            </div>

        </div>
        </>
    )
}

export async function getServerSideProps({ req }) {
  const session = await getSession({ req })

  return {
    props: { session }
  };

};