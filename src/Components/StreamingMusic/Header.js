import { useFormik } from 'formik';
import {
  MDBBtn, MDBInput
} from 'mdb-react-ui-kit';
import { useRouter } from 'next/router';
import { useState } from 'react';
import { Button } from "react-bootstrap";

export default function Header() {
  const [songUrl, setSongUrl] = useState('');
  const [thumbnailUrl, setThumbnailUrl] = useState('');
  const [success, setSuccess] = useState(false);

  const router = useRouter();
  const formik = useFormik({
		initialValues: {
			title: '',
			artist_name: '',
		},
		onSubmit
	});

    const openWidgetToSong = () => {
        // create the widget
        const widget = window.cloudinary.createUploadWidget(
          {
            cloudName: "drrngvn7i",
            uploadPreset: "exkycwbb"
          },
            (error, result) => {
              // console.log(result)
              if (result.event === "success") {
                setSongUrl(result.info.secure_url)
            }
          }
        );
        widget.open();
    };
    const openWidgetToThumbnail = () => {
        // create the widget
        const widget = window.cloudinary.createUploadWidget(
          {
            cloudName: "drrngvn7i",
            uploadPreset: "exkycwbb"
          },
            (error, result) => {
              // console.log(result)
              if (result.event === "success") {
                setThumbnailUrl(result.info.secure_url)
            }
          }
        );
        widget.open();
  };
 
    async function onSubmit({title,artist_name},{resetForm}) {
      const options = {
        method: "POST",
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          title,
          artist_name,
          thumbnail: thumbnailUrl,
          song_url: songUrl,
        })
      }
      await fetch(`${process.env.BASE_URL}/api/uploads/audio`, options)
        .then(res => res.json())
        .then((data) => {
          resetForm();
          setSuccess(true);
          if (data) router.push(`${process.env.BASE_URL}`);
        });
    }

  return (
    <>
      <div className="container mx-auto bg-light w-50 p-5 mt-5">

        <form className='d-flex flex-column px-3 py-1 mx-auto' onSubmit={formik.handleSubmit}>
          <h5 className="font-weight-normal my-4">
            Fill this form to upload a song
          </h5>
          <div className="mb-3">
            <MDBInput wrapperClass='mb-1' size="lg" label='Song Title' id='form1' type='text' name='title'
              {...formik.getFieldProps('title')} />
          </div>
          <div className="mb-3">
            <MDBInput wrapperClass='mb-1' size="lg" label='Artist Name' id='form1' type='text' name='artist_name'
              {...formik.getFieldProps('artist_name')} />
          </div>
          <div className="mb-3 d-flex align-items-center">
            <p className='m-0 p-0'>Upload Song</p>
            <Button
              id="btnUpload"
              className="btn ms-4"
              onClick={() => openWidgetToSong()}
              variant="primary"
            >
              Choose From Here
            </Button>
            {
              songUrl && (
                <p className='text-success fw-bold m-0 ms-4'>Uploaded!</p>)
            }
          </div>
          <div className="mb-3 d-flex align-items-center">
            <p className='m-0 p-0'>Upload Song Thumbnail</p>
            <Button
              id="btnUpload"
              className="btn ms-4"
              onClick={() => openWidgetToThumbnail()}
              variant="primary"
            >
              Choose From Here
            </Button>
            {
              thumbnailUrl && (
                <p className='text-success fw-bold m-0 ms-4'>Uploaded!</p>)
            }
          </div>
          <MDBBtn type='submit' className="mt-4 w-100 me-auto">Send</MDBBtn>
        </form>

        {
          success && (<div className='mt-3 mx-auto rounded bg-success w-50'>
            <p className='text-center text-white p-2 m-0'>Uploaded Successfully</p>
          </div>)
        }
      </div>
    </>
  );
}
