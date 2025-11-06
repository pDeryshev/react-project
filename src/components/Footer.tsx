import type React from "react"
import { Link } from "react-router-dom"
import VkIcon from "../assets/images/icon/VkIcon"
import YouTubeIcon from "../assets/images/icon/YouTubeIcon"
import OkIcon from "../assets/images/icon/OkIcon"
import TgIcon from "../assets/images/icon/TgIcon"

const Footer: React.FC = () => {
  return (
    <footer className="footer">
      <div className="container">
        <ul className="footer__nav-list">
          <li className="footer__nav-item">
            <Link className="footer__nav-link" to={"https://vk.com/"}>
              <VkIcon className="footer__nav-icon" />
            </Link>
          </li>
          <li className="footer__nav-item">
            <Link className="footer__nav-link" to={"https://www.youtube.com/"}>
              <YouTubeIcon className="footer__nav-icon" />
            </Link>
          </li>
          <li className="footer__nav-item">
            <Link className="footer__nav-link" to={"https://ok.ru/"}>
              <OkIcon className="footer__nav-icon" />
            </Link>
          </li>
          <li className="footer__nav-item">
            <Link className="footer__nav-link" to={"https://telegram.org/"}>
              <TgIcon className="footer__nav-icon" />
            </Link>
          </li>
        </ul>
      </div>
    </footer>
  )
}

export default Footer