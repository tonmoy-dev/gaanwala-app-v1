import ReactAudioPlayer from "react-audio-player";

    export default function Music({music}) {
      return (
        <div className="col-md-4">
          <div className="card p-3 mb-2">
            <div className="d-flex justify-content-between">
              <div className="d-flex flex-row align-items-center">
                <div className="icon">
                  {" "}
                  <i className="bx bxl-mailchimp"></i>{" "}
                </div>
              </div>
              <div className="badge">
                {" "}
                <span role="img" aria-label="">
                  Hot 🔥
                </span>{" "}
              </div>
            </div>
            <div className="mt-2">
              <h4 className="heading">{music.title}</h4>
              <div className="mt-2">
                <ReactAudioPlayer src={`${music.url}`} controls />
              </div>
            </div>
          </div>
        </div>
      );
    }