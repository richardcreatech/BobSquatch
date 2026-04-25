import {
  faArchive,
  faArrowLeft,
  faCameraRetro,
  faFileArchive,
} from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import React, { useEffect, useRef } from "react";

function Camera() {
  const vidRef = useRef(null);

  useEffect(() => {
    navigator.mediaDevices.getUserMedia({ video: true }).then((stream) => {
      vidRef.current.srcObject = stream;
      vidRef.current.play();
    });
  }, []);

  return (
    <main id="camera_page">
      <FontAwesomeIcon id="back_btn" icon={faArrowLeft} />
      {/* Camera window */}
      <section id="camera_window">
        <video ref={vidRef} id="camera_video" />
      </section>

      <div id="camera_ctrls">
        <button id="pick_file">
          <FontAwesomeIcon icon={faArchive} />
        </button>
        {/* Controls outside */}
        <button id="capture_btn">
          <FontAwesomeIcon icon={faCameraRetro} />
        </button>
      </div>

    </main>
  );
}

export default Camera;
