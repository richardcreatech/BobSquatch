import { faCamera, faPenAlt, faPerson, faPooStorm, faUserFriends } from '@fortawesome/free-solid-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import React from 'react'
import { Link } from 'react-router-dom'

function Aside() {
  return (
        <aside>
        <nav>
          <ul>
            <li>
              <Link to="/profile">
                <FontAwesomeIcon icon={faPerson} />
              </Link>
            </li>
            <li>
              <Link to="/hub">
                <FontAwesomeIcon icon={faPenAlt} />
              </Link>
            </li>
            <li className='camera_box'>
              <Link to="/camera">
                <FontAwesomeIcon icon={faCamera} />
              </Link>
            </li>
            <li>
              <Link to="/feed">
                <FontAwesomeIcon icon={faPooStorm} />
              </Link>
            </li>
            <li>
              <Link to="#">
                <FontAwesomeIcon icon={faUserFriends} />
              </Link>
            </li>
          </ul>
        </nav>
          </aside>
          
  )
}

export default Aside