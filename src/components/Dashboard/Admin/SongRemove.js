import axios from 'axios';
import {
  MDBBtn,
  MDBModal, MDBModalBody, MDBModalContent, MDBModalDialog, MDBModalFooter
} from 'mdb-react-ui-kit';
import { useEffect, useState } from 'react';
import { useSWRConfig } from 'swr';
import useDashboardStore from '../../../services/stores/dashboardStore';

export default function SongRemove() {
  const [isBrowser, setIsBrowser] = useState(false);
  const { songId, centredModal, setCentredModal } = useDashboardStore(state => state);
  const { mutate } = useSWRConfig();
  const api = `${process.env.BASE_URL}/api/songs`;

  const toggleShow = () => setCentredModal();

  useEffect(() => {
    setIsBrowser(typeof window !== "undefined");
  }, []);

  function handleRemove(id) {
    const response = axios.delete(`${api}/${id}`);
    if (response.data.deletedCount) {
      mutate(`${api}/songs`);
      setCentredModal();
    }
  };

  return (
    <>
      {isBrowser ? (
        <MDBModal tabIndex='-1' show={centredModal} setShow={() => setCentredModal}>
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
                <button className="btn bg-danger text-light" onClick={() => handleRemove(songId)}>Yes</button>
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
