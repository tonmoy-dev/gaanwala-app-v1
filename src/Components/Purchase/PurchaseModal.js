import {
  MDBBtn, MDBCard, MDBCardBody,
  MDBCardImage, MDBCardTitle, MDBCol, MDBModal, MDBModalBody, MDBModalContent, MDBModalDialog, MDBModalFooter, MDBModalHeader,
  MDBModalTitle, MDBRow
} from 'mdb-react-ui-kit';
import React, { useEffect, useState } from 'react';

const PurchaseModal = ({session, centredModal, setCentredModal, showToggle, showToggle2 }) => {
  const [isBrowser, setIsBrowser] = useState(false);
  useEffect(() => {
    setIsBrowser(typeof window !== "undefined");
  }, []);

  return (
    <>
      {isBrowser ? (
        <MDBModal tabIndex='-1' show={centredModal} setShow={setCentredModal}>
          <MDBModalDialog centered size="lg">
            <MDBModalContent>
              <MDBModalHeader>
                <MDBModalTitle>Gaanwala</MDBModalTitle>
                <MDBBtn className='btn-close' color='none' onClick={showToggle}></MDBBtn>
              </MDBModalHeader>
              <MDBModalBody>
                <MDBCard className="mx-3" style={{ maxWidth: '100%' }}>
                  <MDBRow className='g-0'>
                    <MDBCol md='4'>
                      <MDBCardImage src='https://i.ibb.co/bJvPHQz/online-payment-2496112-2088555.png' alt='...' fluid />
                    </MDBCol>
                    <MDBCol md='8' style={{ textAlign: "center" }}>
                      <MDBCardBody>
                        <MDBCardTitle >Purchase your favourite song.</MDBCardTitle>
                      </MDBCardBody>
                    </MDBCol>
                  </MDBRow>
                </MDBCard>
              </MDBModalBody>
              <MDBModalFooter>
                <MDBBtn color='secondary' onClick={showToggle}>
                  Close
                </MDBBtn>
                {/* {
                  !(session?.user?.email) ? (
                    <MDBBtn>
                      <Link className="text-white" href="/login">Purchase Now</Link>
                    </MDBBtn>
                    ) : (
                      <MDBBtn onClick={showToggle2}>
                        Purchase Now
                      </MDBBtn>
                    )
                } */}
                <MDBBtn onClick={showToggle2}>
                        Purchase Now
                      </MDBBtn>
              </MDBModalFooter>
            </MDBModalContent>
          </MDBModalDialog>
        </MDBModal>
      )
        : <div>loading...</div>
      }
    </>
  );
}

export default PurchaseModal;
