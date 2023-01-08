import axios from "axios";
import {
  MDBModal,
  MDBModalBody,
  MDBModalContent,
  MDBModalDialog,
  MDBModalFooter
} from "mdb-react-ui-kit";
import { useEffect, useState } from "react";
import { useSWRConfig } from "swr";
import { useStore } from "../../services/store";

export default function SongRemove() {
  const [isBrowser, setIsBrowser] = useState(false);
  const { songId, setSongId, staticModal, setStaticModal } = useStore();

  const { mutate } = useSWRConfig();

  const toggleShow = () => {
    setStaticModal();
    setSongId("");
  };

  useEffect(() => {
    setIsBrowser(typeof window !== "undefined");
  }, []);

  const apiURL = `${process.env.BASE_URL}/api/songs`;
  async function handleRemove(id) {
    const response = await axios.delete(`${apiURL}/${id}`);

    if (response.data.deletedCount) {
      mutate(`${apiURL}`);
      setStaticModal();
      setSongId("");
    }
  }

  return (
    <>
      {isBrowser ? (
        <MDBModal
          staticBackdrop
          tabIndex="-1"
          show={staticModal}
          setShow={() => setStaticModal}
        >
          <MDBModalDialog centered className="w-50">
            <MDBModalContent>
              <MDBModalBody className="pt-4">
                <p className="text-center fw-semibold">
                  Hey! Do you want to remove this song?
                </p>
              </MDBModalBody>
              <MDBModalFooter>
                <button className="btn bg-dark text-light text-capitalize" style={{fontSize:'14px'}} onClick={toggleShow}>
                  No
                </button>
                <button
                  className="btn bg-danger text-light text-capitalize" style={{fontSize:'14px'}}
                  onClick={() => handleRemove(songId)}
                >
                  Yes
                </button>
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
