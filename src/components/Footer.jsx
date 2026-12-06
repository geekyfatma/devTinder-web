
import {
    FaYoutube,
    FaFacebook,
    FaInstagram,
    FaGithub,
} from "react-icons/fa";
const Footer = () => {
    return (
        <>

            <footer className="footer sm:footer-horizontal  bg-base-200 text-base-content items-center p-4 fixed bottom-0 ">
                <aside className="grid-flow-col items-center ml-5">

                    <p>Copyright © {new Date().getFullYear()} - DevTinder All right reserved</p>
                </aside>
                <nav className="grid-flow-col gap-4 md:place-self-center md:justify-self-end mx-5">
                    <div className="flex gap-6 text-1.5xl">
                        <a href="https://www.youtube.com/@fatimakifamily"
                            target="_blank" rel="noreferrer"
                            aria-label="YouTube"
                            className="text-red-600 hover:scale-125 transition">
                            <FaYoutube />
                        </a>

                        <a href="https://www.facebook.com/fatimakifamily7"
                            target="_blank" rel="noreferrer"
                            aria-label="Facebook"
                            className="text-blue-600 hover:scale-125 transition">
                            <FaFacebook />
                        </a>

                        <a href="https://www.instagram.com/fatimakifamily7/"
                            target="_blank" rel="noreferrer"
                            aria-label="Instagram"
                            className="text-pink-600 hover:scale-125 transition">
                            <FaInstagram />
                        </a>

                        <a href="https://github.com/geekyfatma"
                            target="_blank" rel="noreferrer"
                            aria-label="GitHub"
                            className="text-base-content hover:scale-125 transition">
                            <FaGithub />
                        </a>
                    </div>
                </nav>
            </footer>

        </>
    )
}

export default Footer