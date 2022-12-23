import axios from "axios";
import { useSession } from "next-auth/react";
import { useRouter } from "next/router";
import { useEffect, useState } from "react";
import Prizes from "../../../components/Prizes";
import { usePersistStore } from "../../../services/store";

export default function Success() {
  const { data: session } = useSession();
  const [isLoading, setLoading] = useState(false);
  const router = useRouter();
  const { checkoutItem: item, setCheckoutItem } = usePersistStore();
  const transactionId = router?.query?.success || "";
  const baseURL = `${process.env.BASE_URL}/api/user/playlist`;
  useEffect(() => {
    setLoading(true);
    item && handleGet(item);
    // console.log('effect called');
  }, [session?.user?.email]);

  async function handlePost(item) {
    const data = {
      email: session?.user?.email,
      songs: [
        {
          title: item?.title,
          artist: item?.artist,
          thumbnail_url: item?.thumbnail_url,
          song_src_url: item?.song_src_url,
        },
      ],
    };
    axios.post(`${baseURL}`, data).then((response) => {
      if (response.data.insertedId) {
        console.log("item send");
      }
      localStorage.removeItem("items");
      setLoading(false);
    });
  }

  function handleGet(item) {
    setLoading(false);
    axios.get(`${baseURL}?email=${session?.user?.email}`).then((response) => {
      if (response?.data?.email) {
        handleUpdate(response?.data?.songs, item);
      } else {
        handlePost(item);
      }
    });
  }

  function handleUpdate(playlistSongs, item) {
    axios
      .put(`${baseURL}?email=${session?.user?.email}`, {
        email: session?.user?.email,
        songs: [
          ...playlistSongs,
          {
            _id: item?._id,
            title: item?.title,
            artist: item?.artist,
            thumbnail_url: item?.thumbnail_url,
            song_src_url: item?.song_src_url,
          },
        ],
      })
      .then((response) => {
        if (response.data.modifiedCount) {
          console.log("item updated");
        }
        localStorage.removeItem("items");
        setLoading(false);
      });
  }

  return (
    <>
      <div className="container py-5 bg-color">
        <div
          className="mx-auto card my-5 bg-light"
          style={{ maxWidth: "540px" }}
        >
          <div className="row g-0">
            <div className="col-md-1">
              {/* <img src="..." className="img-fluid rounded-start" alt="..."/> */}
            </div>
            <div className="col-md-10">
              <div className="card-body text-center">
                <h5 className="card-title">YAY!</h5>
                <p className="card-text">
                  Payment succesfully done! <br />
                  Your payment transaction id is {transactionId}{" "}
                </p>
                <p className="card-text">
                  <small className="text-muted">payment received.</small>
                </p>
              </div>
            </div>
            <div className="col-md-1"></div>
          </div>
        </div>
        <Prizes />
      </div>
    </>
  );
}
