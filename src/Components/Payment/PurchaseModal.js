import {
  MDBBtn, MDBCard, MDBCardBody,
  MDBCardImage, MDBCardText, MDBCardTitle, MDBCol, MDBModal, MDBModalBody, MDBModalContent, MDBModalDialog, MDBModalFooter, MDBModalHeader,
  MDBModalTitle, MDBRow
} from 'mdb-react-ui-kit';
import React, { useEffect, useState } from 'react';

const PurchaseModal = () => {
  const [isBrowser, setIsBrowser] = useState(false);
  useEffect(() => {
      setIsBrowser(typeof window !== "undefined");
  }, []);
  
  const [centredModal, setCentredModal] = useState(false);

  const toggleShow = () => setCentredModal(!centredModal);

  return (
    <>
      <MDBBtn onClick={toggleShow}>Purchase Song</MDBBtn>
      {isBrowser ? (
        <MDBModal tabIndex='-1' show={centredModal} setShow={setCentredModal}>
          <MDBModalDialog centered size="lg">
            <MDBModalContent>
              <MDBModalHeader>
                <MDBModalTitle>Gaanwala</MDBModalTitle>
                <MDBBtn className='btn-close' color='none' onClick={toggleShow}></MDBBtn>
              </MDBModalHeader>
              <MDBModalBody>
                <MDBCard className="mx-3" style={{ maxWidth: '100%' }}>
                  <MDBRow className='g-0'>
                    <MDBCol md='4'>
                      <MDBCardImage src='https://mdbootstrap.com/wp-content/uploads/2020/06/vertical.webp' alt='...' fluid />
                    </MDBCol>
                    <MDBCol md='8'>
                      <MDBCardBody>
                        <MDBCardTitle>Purchase your favourite song.</MDBCardTitle>
                        <MDBCardText>
                          This is a wider card with supporting text below as a natural lead-in to additional content. This
                          content is a little bit longer.
                        </MDBCardText>
                        <MDBCardText>
                          <small className='text-muted'>Last updated 3 mins ago</small>
                        </MDBCardText>
                      </MDBCardBody>
                    </MDBCol>
                  </MDBRow>
                </MDBCard>
              </MDBModalBody>
              <MDBModalFooter>
                <MDBBtn color='secondary' onClick={toggleShow}>
                  Close
                </MDBBtn>
                <MDBBtn>Purchase Now</MDBBtn>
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