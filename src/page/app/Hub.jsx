import { faAccusoft, faDAndD } from "@fortawesome/free-brands-svg-icons";
import {
  faEye,
  faPenAlt,
  faPerson,
  faPlugCirclePlus,
  faPlusCircle,
  faPooStorm,
  faSpaghettiMonsterFlying,
  faUserFriends,
  faUserPlus,
} from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import React from "react";
import { Link } from "react-router-dom";
import Aside from "../../components/Aside";

function Hub() {
  return (
    <main id="hub_main">
      
      <Aside />

      <section id="hub_page">
        <section id="curr_hub">
          <section id="hub_window">Lorem ipsum dolor sit amet, consectetur adipisicing elit. Delectus, beatae nisi temporibus eligendi laborum amet explicabo, omnis eaque qui quam eos veritatis voluptate possimus. Pariatur odio mollitia ut ducimus placeat.</section>
        </section>

        <section id="hub_room">

          <article className="hub">
            <div className="hub_cover">
              <button>
                <FontAwesomeIcon icon={faEye} />
              </button>
            </div>
          </article>

          <article className="hub">
            <div className="hub_cover">
              <button>
                <FontAwesomeIcon icon={faEye} />
              </button>
            </div>
          </article>

          <article className="hub">
            <div className="hub_cover">
              <button>
                <FontAwesomeIcon icon={faEye} />
              </button>
            </div>
          </article>

          <article className="hub">
            <div className="hub_cover">
              <button>
                <FontAwesomeIcon icon={faEye} />
              </button>
            </div>
          </article>

          <article className="hub">
            <div className="hub_cover">
              <button>
                <FontAwesomeIcon icon={faEye} />
              </button>
            </div>
          </article>

          <article className="hub">
            <div className="hub_cover">
              <button>
                <FontAwesomeIcon icon={faEye} />
              </button>
            </div>
          </article>


        </section>

      </section>
    </main>
  );
}

export default Hub;
