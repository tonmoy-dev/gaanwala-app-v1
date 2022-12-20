import axios from "axios";
import {
  MDBBtn,
  MDBModal,
  MDBModalBody,
  MDBModalContent,
  MDBModalDialog,
  MDBModalFooter,
} from "mdb-react-ui-kit";
import { useEffect, useState } from "react";
import { useSWRConfig } from "swr";
import useDashboardStore from "../../services/stores/dashboardStore";

export default function SongRemove() {
  const [isBrowser, setIsBrowser] = useState(false);
  const { songId, setSongId, staticModal, setStaticModal } = useDashboardStore(
    (state) => state
  );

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
                <button className="btn bg-dark text-light" onClick={toggleShow}>
                  No
                </button>
                <button
                  className="btn bg-danger text-light"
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
