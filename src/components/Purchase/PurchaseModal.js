import {
  MDBBtn,
  MDBCard,
  MDBCardBody,
  MDBCardImage,
  MDBCardTitle,
  MDBCol,
  MDBModal,
  MDBModalBody,
  MDBModalContent,
  MDBModalDialog,
  MDBModalFooter,
  MDBModalHeader,
  MDBModalTitle,
  MDBRow,
} from "mdb-react-ui-kit";
import Link from "next/link";
import Image from "next/image";
import React, { useEffect, useState } from "react";
import useCheckoutStore from "../../services/stores/checkoutStore";
import useCallbackPathStore from "../../services/stores/callbackPathStore";

const PurchaseModal = ({
  item2,
  session,
  centredModal,
  setCentredModal,
  showToggle,
  showToggle2,
}) => {
  const [isBrowser, setIsBrowser] = useState(false);
  useEffect(() => {
    setIsBrowser(typeof window !== "undefined");
  }, []);
  const { setItem } = useCheckoutStore((state) => state);
  const { setPathName } = useCallbackPathStore((state) => state);
  const {
    _id,
    song_title,
    artist_name,
    song_category,
    song_cost,
    song_details,
    production_name,
    thumbnail,
    song_url,
  } = item2;
  return (
    <>
      {isBrowser ? (
        <MDBModal tabIndex="-1" show={centredModal} setShow={setCentredModal}>
          <MDBModalDialog centered size="md">
            <MDBModalContent>
              <MDBModalBody>
                <MDBCard className="shadow-none">
                  <MDBRow className="g-0">
                    <MDBCol md="5">
                      <Image
                        src={item2?.thumbnail}
                        width={200}
                        height={250}
                        className="rounded"
                        alt="thumbnail"
                        style={{ objectFit: "cover" }}
                      />
                    </MDBCol>
                    <MDBCol md="7">
                      <MDBCardBody>
                        <span className="fs-6 fw-semibold">{song_title}</span>{" "}
                        <br />
                        <small>{artist_name}</small> <br />
                        <small>{song_category}</small> <br />
                        <small>Song Cost {song_cost} Tk</small> <br />
                        <small>{song_details}</small> <br />
                        <small>{production_name}.</small> <br />
                      </MDBCardBody>
                    </MDBCol>
                  </MDBRow>
                </MDBCard>
              </MDBModalBody>
              <MDBModalFooter className="border border-0">
                <button className="btn btn-dark" onClick={showToggle}>
                  Close
                </button>
                {!session?.user?.email ? (
                  <Link className="text-white" href="/login">
                    <button
                      className="btn btn-danger"
                      onClick={() => setPathName("/checkout")}
                    >
                      Purchase Now
                    </button>
                  </Link>
                ) : (
                  <Link href={"/checkout"}>
                    <button
                      className="btn btn-danger"
                      onClick={() => setItem(item2)}
                    >
                      Purchase Now
                    </button>
                  </Link>
                )}
              </MDBModalFooter>
            </MDBModalContent>
          </MDBModalDialog>
        </MDBModal>
      ) : (
        <div>loading...</div>
      )}
    </>
  );
};

export default PurchaseModal;
