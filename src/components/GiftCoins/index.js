import { useState, useEffect } from "react";
import ScratchCard from '../Scratch/ScratchCard';
import { FaRegHandPointDown } from 'react-icons/fa';
import {
  MDBBtn,
  MDBModal,
  MDBModalDialog,
  MDBModalContent,
  MDBModalHeader,
  MDBModalTitle,
  MDBModalBody,
  MDBModalFooter,
} from "mdb-react-ui-kit";
import GiftCard from "./GiftCard";
import { usePersistStore } from "../../services/store";

export default function App() {
  const [staticModal, setStaticModal] = useState(false);
  const [isShow, setIsShow] = useState(true);
  const { isOpenModal, setIsOpenModal } = usePersistStore();
  const toggleShow = () => {
    setStaticModal(!staticModal);
    setIsShow(false);
    setIsOpenModal(false);
  };

  useEffect(() => {
    if (isOpenModal === true) {
      toggleShow();
    }
    return () => {
      setIsShow(false);
    };
  }, []);

  return (
    <>
      {!isShow && (
        <MDBModal
          staticBackdrop
          tabIndex="-1"
          show={staticModal}
          setShow={setStaticModal}

        >
          <MDBModalDialog centered>
            <MDBModalContent>
              <MDBModalHeader className="border border-0 pb-0">
                <button
                  className="btn btn-
                  dark btn-close fs-6 p-2"
                  onClick={toggleShow}
                ></button>
              </MDBModalHeader>
              <MDBModalBody>
                <div className="text-center mb-2">
                  <span className="fs-4">Collect Your Coins</span>
<p className="mt-1 mb-2">To see the combinations and your gift coins scratch below.</p>
<FaRegHandPointDown className="fs-4"/>
                </div>
                <GiftCard toggleShow={toggleShow} />
              </MDBModalBody>
            </MDBModalContent>
          </MDBModalDialog>
        </MDBModal>
      )}
    </>
  );
}
