import { Button } from "react-bootstrap";

export default function Header() {

    async function onUpload(url,title,thumbnail){
        const media = {
            url : url,
            title : title,
            thumbnail : thumbnail
        }
    const options = {
        method: "POST",
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(media)
    }
    await fetch('http://localhost:3000/api/uploads/audio', options)
        .then(res => res.json())
        .then((data) => {
            // if (data) router.push('http://localhost:3000/')
            console.log(data);
        })
    };

    const openWidget = () => {
        // create the widget
        const widget = window.cloudinary.createUploadWidget(
          {
            cloudName: "drrngvn7i",
            uploadPreset: "exkycwbb"
          },
            (error, result) => {
                // console.log(result);
                if (result.event === "success") {
                    onUpload(result.info.secure_url,result.info.original_filename,result.info.thumbnail_url)
            }
          }
        );
        widget.open(); 
    };


      return (
        <div className="d-flex flex-column flex-md-row align-items-center p-3 px-md-4 mb-3 bg-white border-bottom shadow-sm">
          <h5 className="font-weight-normal">
            Music Streaming App with Cloudinary
          </h5>
          <Button
        id="btnUpload"
        className="btn m-3"
        onClick={() => openWidget()} // Updated
        variant="primary"
      >
        Upload Song
      </Button>
        </div>
      );
    } 