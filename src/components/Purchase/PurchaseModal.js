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
import { usePersistStore, useStore } from "../../services/store";

export default function PurchaseModal() {
  const [isBrowser, setIsBrowser] = useState(false);
  const {
    setCentredModal,
    centredModal,
    showItem: item,
    setShowItem,
  } = useStore();
  const { setCheckoutItem, setPathName } = usePersistStore((state) => state);

  const showToggle = () => {
    setCentredModal();
  };
  function handlePurchase() {
    setCentredModal();
    setCheckoutItem(item);
    setPathName("/checkout");
  }
  useEffect(() => {
    setIsBrowser(typeof window !== "undefined");
  }, []);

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
  } = item;

  return (
    <>
      {isBrowser ? (
        <MDBModal
          staticBackdrop
          tabIndex="-1"
          show={centredModal}
          setShow={() => setCentredModal}
        >
          <MDBModalDialog centered size="md">
            <MDBModalContent>
              <MDBModalBody>
                <MDBCard className="shadow-none">
                  <MDBRow className="g-0">
                    <MDBCol md="5">
                      <Image
                        src={thumbnail}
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
                <Link href={"/checkout"}>
                  <button className="btn btn-danger" onClick={handlePurchase}>
                    Purchase Now
                  </button>
                </Link>
              </MDBModalFooter>
            </MDBModalContent>
          </MDBModalDialog>
        </MDBModal>
      ) : (
        <div>loading...</div>
      )}
    </>
  );
}
