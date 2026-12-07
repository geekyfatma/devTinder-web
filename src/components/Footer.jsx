
import {
  FaYoutube,
  FaFacebook,
  FaInstagram,
  FaGithub,
} from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="flex flex-row justify-between items-center bg-base-200 text-base-content px-6 py-5 shadow-lg">

      {/* Copyright - Left */}
      <div>
        <p className="text-sm opacity-70">
          Copyright © {new Date().getFullYear()} - DevTinder.
          All rights reserved.
        </p>
      </div>

      {/* Social Icons - Right */}
      <nav className="flex items-center gap-5">

        <a
          href="https://www.youtube.com/@fatimakifamily"
          target="_blank"
          rel="noreferrer"
          aria-label="YouTube"
          className="text-red-500 text-2xl hover:scale-125 transition-transform"
        >
          <FaYoutube />
        </a>

        <a
          href="https://www.facebook.com/fatimakifamily7"
          target="_blank"
          rel="noreferrer"
          aria-label="Facebook"
          className="text-blue-500 text-2xl hover:scale-125 transition-transform"
        >
          <FaFacebook />
        </a>

        <a
          href="https://www.instagram.com/fatimakifamily7/"
          target="_blank"
          rel="noreferrer"
          aria-label="Instagram"
          className="text-pink-500 text-2xl hover:scale-125 transition-transform"
        >
          <FaInstagram />
        </a>

        <a
          href="https://github.com/geekyfatma"
          target="_blank"
          rel="noreferrer"
          aria-label="GitHub"
          className="text-base-content text-2xl hover:scale-125 transition-transform"
        >
          <FaGithub />
        </a>

      </nav>

    </footer>
  );
};

export default Footer;
