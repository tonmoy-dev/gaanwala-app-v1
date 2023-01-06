import ScratchCard from '../Scratch/ScratchCard';
import { MDBCard, MDBCardImage, MDBCol, MDBRow } from "mdb-react-ui-kit";
import { useEffect, useState } from "react";
import axios from "axios";
import { usePersistStore } from "../../services/store";
import { useSWRConfig } from "swr";

export default function GiftCard({ toggleShow }) {
  const [randomNumbers, setRandomNumbers] = useState([0, 0, 0]);
  const [isLoading, setIsloading] = useState(false);
  const [numArr, setNumArr] = useState([]);
  const [coins, setCoins] = useState(0);
  const [isUpdated, setIsUpdated] = useState(true);
  const [cusInfo, setCusInfo] = useState({});
  const { mail: email,setIsOpenModal } = usePersistStore();
  const { mutate } = useSWRConfig();
  const arr1 = [1, 3, 1];
  const arr2 = [2, 1, 4];
  const arr3 = [1, 3, 2]; // 100
  const arr4 = [2, 1, 3]; // 50
  const arr5 = [1, 1, 1]; // 25

  const cusInfoUrl = `${process.env.BASE_URL}/api/customers`;
  async function handleGet() {
    await axios.get(`${cusInfoUrl}/${email}`).then((response) => {
      if (response?.data?.email) {
        setCusInfo(response.data);
      }
    });
  }
  async function handleCollectCoins() {
    const data = {
      email: cusInfo.email,
      name: cusInfo.name,
      phone: cusInfo.phone,
      coins: Number(cusInfo.coins) + Number(coins),
    }
    await axios
      .put(`${cusInfoUrl}/${email}`,data)
      .then((response) => {
        if (response.data) {
          mutate(`${cusInfoUrl}/${email}`);
          toggleShow();
          setIsOpenModal(false);
        }
      });
  }

  function generateRandomNumbers() {
    let n = [];
    if (n.length === 0) {
      for (let i = 0; i < 3; i++) {
        n.push(Math.floor(Math.random() * 4) + 1);
      }
    }
    setNumArr(n);
    // console.log('random generate');
    setIsloading(true);
    n = [];
  }
  const handleGiftCard = (e) => {
    // e.currentTarget.disabled = true;
    // console.log('gift cards')
    /*setNumArr([2,1,3]);
    setIsloading(true);*/
    generateRandomNumbers();
  };
  useEffect(() => {
    if (
      numArr.toString() === arr1.toString() ||
      numArr.toString() === arr2.toString()
    ) {
      // console.log('compare arrays');
      // console.log(numArr);
      setIsloading(false);
      generateRandomNumbers();
    } else {
      // console.log(numArr);
      isLoading && setRandomNumbers(numArr);
      // console.log('ok')
    }
  }, [numArr]);
  useEffect(() => {
    if (isLoading && randomNumbers.length === 3) {
      if (randomNumbers.toString() === arr3.toString()) {
        setCoins(100);
      } else if (randomNumbers.toString() === arr4.toString()) {
        setCoins(50);
      } else if (randomNumbers.toString() === arr5.toString()) {
        setCoins(25);
      } else {
        setCoins(0);
      }
    }
  }, [randomNumbers]);
  useEffect(() => {
    if (isUpdated) {
      handleGiftCard();
      handleGet();
    }
    return () => {
      setIsUpdated(false);
    };
  }, []);
  return (
    <div className="mx-3">
      <div className="position-relative pb-4">
      <MDBRow className="row-cols-3">
        {randomNumbers.map((num, index) => {
          const img_src = `/assets/images/img_${num}.png`;
          return (
            <MDBCol key={index}>
              <MDBCard className="h-100 p-3">
                <MDBCardImage
                  className="mx-auto"
                  src={img_src}
                  alt="Gift Card"
                  position="top"
                />
              </MDBCard>
            </MDBCol>
          );
        })}
      </MDBRow>
      <div className="position-absolute top-0 left-0 right-0 bottom-0" style={{maxWidth: '100%', overflow:'hidden'}}>
        <ScratchCard/>
      </div>

      <div className="d-flex text-light align-items-center justify-content-center flex-column gap-2 mt-4">
        {coins > 0 ? (
          <div className="d-flex align-items-center gap-3 p-2">
            <p className="m-0 mb-4 text-dark">Congrats! You got {coins} coins.</p>
            {/* <button
              onClick={handleCollectCoins}
              type="button"
              className="btn  text-capitalize fs-6  btn-success text-light"
              >
              Collect Coins
            </button> */}
          </div>
        ) : (
          <p className="m-0 mb-4 text-dark">Oops! You got No coins.</p>
        )}
        <button
          onClick={handleCollectCoins}
          type="button"
          className="btn text-capitalize fs-6  btn-success text-light"
          >
            Collect Coins
          </button>
      </div>
      </div>
    </div>
  );
}
