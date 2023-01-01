import { MDBCard, MDBCardImage, MDBCol, MDBRow } from "mdb-react-ui-kit";
import { useEffect, useState } from "react";

export default function Gifts() {
  const [randomNumbers, setRandomNumbers] = useState([0, 0, 0]);
  const [isLoading, setIsloading] = useState(false);
  const [numArr, setNumArr] = useState([]);
  const [coins, setCoins] = useState(0);
  const arr1 = [1, 3, 1];
  const arr2 = [2, 1, 4];
  const arr3 = [1, 3, 2]; // 100
  const arr4 = [2, 1, 3]; // 50
  const arr5 = [1, 1, 1]; // 25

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

  return (
    <div className="mx-auto prize-wrapper px-5 py-4 mb-6">
      <MDBRow className="row-cols-1 row-cols-md-3 g-4">
        {randomNumbers.map((num, index) => {
          const img_src = `/assets/images/img_${num}.png`;
          return (
            <MDBCol key={index}>
              <MDBCard className="h-100 p-3">
                <MDBCardImage src={img_src} alt="Gift Card" position="top" />
              </MDBCard>
            </MDBCol>
          );
        })}
      </MDBRow>
      <div className="d-flex text-light align-items-center justify-content-center flex-column gap-2 mt-4">
        <p className="m-0">Click the button below to see your gift cards.</p>
        <button
          onClick={handleGiftCard}
          type="button"
          className="btn btn-outline-success text-light"
        >
          Show Gift Cards
        </button>
        {coins > 0 ? (
          <div className="d-flex align-items-center gap-3 p-2">
            <p className="m-0">Congrats! You got {coins} coins.</p>
            <button type="button" className="btn btn-success text-light">
              Claim
            </button>
          </div>
        ) : (
          <p className="m-0">You got 0 coins.</p>
        )}
      </div>
    </div>
  );
}

const dholsArr = [
  [0, 0, 0],
  [0, 0, 1],
  [0, 1, 1],
  [0, 0, 2],
  [0, 2, 2],
  [2, 2, 2],
  [0, 0, 3],
  [0, 3, 3],
  [3, 3, 3],
  [0, 0, 4],
  [0, 4, 4],
  [4, 4, 4],
  [1, 1, 2],
  [1, 2, 2],
  [2, 2, 1],
  [2, 1, 1],
  [3, 3, 1],
  [3, 1, 1],
  [4, 4, 1],
  [4, 1, 1],
  [1, 1, 1],
  [1, 1, 1],
  [1, 1, 1],
  [1, 1, 1],
  [1, 1, 1],
  [1, 1, 1],
  [1, 1, 1],
  [1, 1, 1],
  [1, 1, 1],
  [1, 1, 1],
  [2, 1, 3],
  [2, 1, 3],
  [1, 3, 2],
];
