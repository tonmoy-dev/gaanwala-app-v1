import axios from "axios";
import { useFormik } from "formik";
import { MDBInput } from "mdb-react-ui-kit";
import { useRouter } from "next/router";
import { useState } from "react";
import { Button } from "react-bootstrap";
import { useSWRConfig } from "swr";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

export default function UploadForm() {
  const [songUrl, setSongUrl] = useState("");
  const [thumbnailUrl, setThumbnailUrl] = useState("");
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");
  const { mutate } = useSWRConfig();
  const api = `${process.env.BASE_URL}/api/songs`;

  const router = useRouter();
  const formik = useFormik({
    initialValues: {
      name: "",
      artist: "",
      category: "",
      price: "",
      details: "",
      production: "",
    },
    onSubmit,
  });

  const openWidgetToSong = () => {
    // create the widget
    const widget = window.cloudinary.createUploadWidget(
      {
        cloudName: "drrngvn7i",
        uploadPreset: "exkycwbb",
      },
      (error, result) => {
        if (result.event === "success") {
          setSongUrl(result.info.secure_url);
        }
      }
    );
    widget.open();
  };
  const openWidgetTothumbnail_url = () => {
    // create the widget
    const widget = window.cloudinary.createUploadWidget(
      {
        cloudName: "drrngvn7i",
        uploadPreset: "exkycwbb",
      },
      (error, result) => {
        if (result.event === "success") {
          setThumbnailUrl(result.info.secure_url);
        }
      }
    );
    widget.open();
  };

  async function onSubmit(
    { name, artist, category, price, details, production },
    { resetForm }
  ) {
    if (thumbnailUrl && songUrl) {
      const data = {
        name,
        artist,
        category,
        price,
        details,
        production,
        thumbnail_url: thumbnailUrl,
        song_src_url: songUrl,
      };
      const response = await axios.post(api, data);
      if (response.data.insertedId) {
        toast.success("Yay! Song Added Successfully...", {
          position: "bottom-center",
          autoClose: 5000,
          hideProgressBar: false,
          closeOnClick: true,
          pauseOnHover: true,
          draggable: true,
          theme: "light",
        });
        resetForm();
        setSongUrl("");
        setThumbnailUrl("");
        mutate(api);
        setSuccess(true);
        // router.push(`${process.env.BASE_URL}`);
      }
    } else {
      setError(
        "Please fill out all the fields, upload song and its thumbnail_url image !!!"
      );
    }
  }

  return (
      <>
    <div className="container mx-auto bg-light w-75 px-5 py-4 mt-2">
      <h3 className="font-weight-normal mt-2 mb-4 fs-3 text-center">
        Upload Your Song!
      </h3>
      <form
        className="d-flex flex-column px-3 py-1 mx-auto"
        onSubmit={formik.handleSubmit}
      >
        <div className="mb-3">
          <MDBInput
            required
            wrapperClass="mb-1"
            size="lg"
            label="Song Name"
            id="form1"
            type="text"
            name="name"
            {...formik.getFieldProps("name")}
          />
        </div>
        <div className="mb-3">
          <MDBInput
            required
            wrapperClass="mb-1"
            size="lg"
            label="Song Artist Name"
            id="form1"
            type="text"
            name="artist"
            {...formik.getFieldProps("artist")}
          />
        </div>
        <div className="mb-3">
          <MDBInput
            required
            wrapperClass="mb-1"
            size="lg"
            label="Song Category"
            id="form1"
            type="text"
            name="category"
            {...formik.getFieldProps("category")}
          />
        </div>
        <div className="mb-3">
          <MDBInput
            required
            wrapperClass="mb-1"
            size="lg"
            label="Song Price (in Tk)"
            id="form1"
            type="number"
            name="price"
            {...formik.getFieldProps("price")}
          />
        </div>
        <div className="mb-3">
          <MDBInput
            required
            wrapperClass="mb-1"
            size="lg"
            label="Song Details"
            id="form1"
            type="text"
            name="details"
            {...formik.getFieldProps("details")}
          />
        </div>
        <div className="mb-3">
          <MDBInput
            required
            wrapperClass="mb-1"
            size="lg"
            label="Song Production"
            id="form1"
            type="text"
            name="production"
            {...formik.getFieldProps("production")}
          />
        </div>
        <div className="mb-3 d-flex align-items-center">
          {/* <p className='m-0 p-0'>Upload Song</p> */}
          <Button
            id="btnUpload"
            className="btn text-capitalize" style={{fontSize:'14px'}}
            onClick={() => openWidgetToSong()}
            variant="outline-warning"
          >
            Upload Song From Here
          </Button>
          {songUrl && (
            <small className="text-success fw-bold m-0 ms-4">Uploaded...</small>
          )}
        </div>
        <div className="mb-3 d-flex align-items-center">
          {/* <p className='m-0 p-0'>Upload Song thumbnail_url</p> */}
          <Button
            id="btnUpload"
            className="btn text-capitalize" style={{fontSize:'14px'}}
            onClick={() => openWidgetTothumbnail_url()}
            variant="outline-warning"
          >
            Upload Song thumbnail Image From Here
          </Button>
          {thumbnailUrl && (
            <small className="text-success fw-bold m-0 ms-4">Uploaded...</small>
          )}
        </div>
        <button
          type="submit"
          className="mt-4 w-100 me-auto btn bg-danger text-white text-capitalize" style={{fontSize:'15px'}}
        >
          Send
        </button>
      </form>

      {/* {success && (
        <div className="mt-3 mx-auto rounded bg-success w-50">
          <p className="text-center text-white p-2 m-0">
            Uploaded Successfully
          </p>
        </div>
      )} */}
      {error && !success && (
        <div className="mt-3 rounded w-100 mx-auto text-center">
          <small className="text-danger fw-bold p-2">{error}</small>
        </div>
      )}
    </div>
      <ToastContainer/>
    </>
  );
}
