import {
  MDBCard,
  MDBCardBody, MDBCol,
  MDBModal,
  MDBModalBody,
  MDBModalContent,
  MDBModalDialog,
  MDBModalFooter, MDBRow
} from "mdb-react-ui-kit";
import Image from "next/image";
import Link from "next/link";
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
    name,
    artist,
    category,
    price,
    details,
    production,
    thumbnail_url,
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
              <MDBModalBody className="pb-0 py-md-2 mx-md-2 py-lg-0">
                <MDBCard className="shadow-none">
                  <MDBRow className="g-0">
                    <MDBCol md="5" className="my-auto d-flex">
                      <Image
                        src={thumbnail_url}
                        width={200}
                        height={250}
                        className="rounded"
                        alt="thumbnail_url"
                        style={{ objectFit: "cover", maxWidth: '100%' , height:'auto' , margin: '0 auto'}}
                      />
                    </MDBCol>
                    <MDBCol md="7">
                      <MDBCardBody>
                        <span className="fs-6 fw-semibold">{name}</span>{" "}
                        <br />
                        <small>{artist}</small> <br />
                        <small>{category}</small> <br />
                        <small>Price &#2547; {price}</small> <br />
                        <small>{details?.slice(0,50)}...</small> <br />
                        <small>Production: {production}</small> <br />
                      </MDBCardBody>
                    </MDBCol>
                  </MDBRow>
                </MDBCard>
              </MDBModalBody>
              <MDBModalFooter className="border border-0 pt-0">
                <button className="btn btn-dark text-capitalize" style={{fontSize:'14px'}} onClick={showToggle}>
                  Close
                </button>
                <Link href={"/checkout"}>
                  <button className="btn btn-danger text-capitalize" style={{fontSize:'14px'}} onClick={handlePurchase}>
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
