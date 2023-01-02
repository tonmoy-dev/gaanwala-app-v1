import Image from "next/image";
import axios from "axios";
import { getSession, useSession } from "next-auth/react";
import { useRouter } from "next/router";
import { useEffect, useState } from "react";
import { usePersistStore } from "../../../services/store";
import { useSWRConfig } from "swr";
import GiftCoins from "../../../components/GiftCoins";

export default function Success() {
  const {
    checkoutItem: item,
    setCheckoutItem,
    mail,
    paymentInfo,
    setPaymentInfo,
  } = usePersistStore();
  const [isLoading, setLoading] = useState(false);
  const [email, setEmail] = useState(mail);
  const router = useRouter();
  const transactionId = router?.query?.success || "";
  const { mutate } = useSWRConfig();

  const baseURL = `${process.env.BASE_URL}/api/user/playlist`;
  // const cusInfoUrl = `${process.env.BASE_URL}/api/customers`;

  useEffect(() => {
    setLoading(true);
    if (item._id && email.length > 0) {
      handleGet(item);
      // console.log("item handled");
    }
    return () => {
      // console.log("effect cleaned");
      setLoading(false);
    };
  }, [email.length]);

  // async function handlePostInfo() {
  //   await axios.post(`${cusInfoUrl}`, paymentInfo).then((response) => {
  //     if (response.data.insertedId) {
  //       mutate(`${baseURL}?email=${email}`);
  //       mutate(`${cusInfoUrl}`);
  //       setPaymentInfo();
  //       setCheckoutItem({});
  //       setEmail("");
  //       // console.log("item send");
  //     }
  //   });
  // }

  async function handlePost(item) {
    const data = {
      email: email,
      songs: [
        {
          _id: item?._id,
          name: item?.name,
          category: item?.category,
          artist: item?.artist,
          thumbnail_url: item?.thumbnail_url,
          song_src_url: item?.song_src_url,
        },
      ],
    };
    await axios.post(`${baseURL}`, data).then((response) => {
      if (response.data.insertedId) {
        mutate(`${baseURL}?email=${email}`);
        setPaymentInfo({});
        setCheckoutItem({});
        setEmail("");
      }
      setLoading(false);
    });
  }

  async function handleGet(item) {
    setLoading(false);
    await axios.get(`${baseURL}?email=${email}`).then((response) => {
      // console.log("got item");
      if (response?.data?.email) {
        handleUpdate(response?.data?.songs, item);
      } else {
        handlePost(item);
      }
    });
  }

  async function handleUpdate(playlistSongs, item) {
    await axios
      .put(`${baseURL}?email=${email}`, {
        email: email,
        songs: [
          ...playlistSongs,
          {
            _id: item?._id,
            name: item?.name,
            category: item?.category,
            artist: item?.artist,
            thumbnail_url: item?.thumbnail_url,
            song_src_url: item?.song_src_url,
          },
        ],
      })
      .then((response) => {
        if (response.data.modifiedCount) {
          mutate(`${baseURL}?email=${email}`);
          // console.log("item updated");
          setCheckoutItem({});
          setEmail("");
        }
        setLoading(false);
      });
  }

  return (
    <>
      <div className="container py-5 bg-color">
        <div className="mx-auto my-5" style={{ maxWidth: "500px" }}>
          <div className="row g-0">
            <div className="col-md-1"></div>
            <div className="col-md-10">
              <div className="card position-relative">
                <div className="card-header p-0 border border-0">
                  <Image
                    className="position-absolute top-0 left-0 start-0 end-0 m-auto"
                    src="/assets/images/checked.png"
                    alt="Picture"
                    width={80}
                    height={80}
                    style={{
                      maxWidth: "100%",
                      height: "auto",
                      translate: "0 -50%",
                    }}
                  />
                </div>
                <div className="card-body mt-5 mb-2 text-center">
                  <h3 className="fs-3 card-title">Awesome!</h3>
                  <p className="card-text text-muted">
                    Your payment succesfully done! <br />
                    Payment transaction id is &quot;{transactionId}&quot;
                  </p>
                </div>
              </div>
            </div>
            <div className="col-md-1"></div>
          </div>
        </div>
      </div>
      <GiftCoins />
    </>
  );
}

export async function getServerSideProps({ req }) {
  const session = await getSession({ req });

  if (!session) {
    return {
      redirect: {
        destination: "/login",
        premanent: false,
      },
    };
  }

  return {
    props: { session },
  };
}
