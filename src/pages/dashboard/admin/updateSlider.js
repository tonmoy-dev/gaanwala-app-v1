import { getSession } from "next-auth/react";
import Script from "next/script";
import {
  MDBInput,
  MDBCol,
  MDBRow,
  MDBCheckbox,
  MDBBtn,
} from "mdb-react-ui-kit";
import { Button } from "react-bootstrap";
import { useState, useEffect } from "react";
import axios from "axios";
import { useSWRConfig } from "swr";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

export default function UpdateSlider() {
  const [image, setImage] = useState(
    "https://i.ibb.co/fQtBNbL/BANNER-176537683427838.webp"
  );
  const [value, setValue] = useState(0);
  const [err, setErr] = useState("");
  const { mutate } = useSWRConfig();
  const apiURL = `${process.env.BASE_URL}/api/sliderImg`;

  const handleChange = (e) => {
    setValue(+e.target.value);
  };

  const openWidgetToImage = () => {
    // create the widget
    const widget = window.cloudinary.createUploadWidget(
      {
        cloudName: "drrngvn7i",
        uploadPreset: "exkycwbb",
      },
      (error, result) => {
        if (result.event === "success") {
          setImage(result.info.secure_url);
        }
      }
    );
    widget.open();
  };
  const handleUpdate = async () => {
    // console.log(image, value);
    setErr("");
    if (!value || value === 0) {
      setErr("Select an image serial no!");
    } else if (!image) {
      setErr("Upload an image!");
    } else {
      console.log("updating");
      const data = {
        img: `${image}`,
        slNo: value,
      };
      await axios.put(`${apiURL}?slNo=${value}`, data).then((response) => {
        // console.log(response);
        // console.log(data);
        if (response.data.modifiedCount) {
          mutate(`${apiURL}`);
          toast.success("Yay! Image Updated..", {
            position: "bottom-center",
            autoClose: 5000,
            hideProgressBar: false,
            closeOnClick: true,
            pauseOnHover: true,
            draggable: true,
            theme: "light",
          });
          setImage("");
          setValue(0);
        }
      });
    }
  };
  return (
    <>
      <Script
        src="https://widget.Cloudinary.com/v2.0/global/all.js"
        type="text/javascript"
      ></Script>
      <div className="bg-light p-5 w-75 mx-auto my-5">
        <div>
          <h3 className="fs-3 mb-4">Update Banner Sliding Images</h3>
        </div>
        <div className="mb-4">
          <select
            required
            className="form-select"
            value={value}
            onChange={handleChange}
            style={{ cursor: "pointer" }}
          >
            <option className="text-secondary" readOnly>
              Choose To Update The Image
            </option>
            <option value={1}>First Image</option>
            <option value={2}>Second Image</option>
            <option value={3}>Third Image</option>
            <option value={4}>Fourth Image</option>
          </select>
        </div>
        <div className="mb-2 d-flex align-items-center">
          {/* <p className='m-0 p-0'>Upload Song</p> */}
          <Button
            id="btnUpload"
            className="btn text-capitalize fs-6"
            onClick={() => openWidgetToImage()}
            variant="outline-warning"
          >
            Select & Upload Image From Here
          </Button>
          {/* {songUrl && (
              <small className="text-success fw-bold m-0 ms-4">Uploaded...</small>
          )} */}
        </div>
        <div className="mb-4">
          <small className="text-danger fw-semibold">{err}</small>
        </div>
        <button
          onClick={handleUpdate}
          className="text-capitalize btn-danger btn fs-6 w-100"
        >
          Update Image
        </button>
      </div>
      <ToastContainer
        position="bottom-center"
        autoClose={5000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="light"
      />
    </>
  );
}

export async function getServerSideProps({ req }) {
  const session = await getSession({ req });

  if (!session) {
    return {
      redirect: {
        destination: "/login",
        premanent: false,
      },
    };
  }

  return {
    props: { session },
  };
}
