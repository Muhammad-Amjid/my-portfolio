import React, { useRef } from "react";
import "./Nav.css";
import { Link } from "react-scroll";

function Nav() {
    let menu = useRef();
    let mobile = useRef();

    return (
        <nav>
            <h1>PORTFOLIO</h1>

            <ul className="desktopMenu">
                <Link to="home" activeClass="active" spy={true} smooth={true}>
                    <li>Home</li>
                </Link>

                <Link to="about" activeClass="active" spy={true} smooth={true}>
                    <li>About</li>
                </Link>

                <Link to="project" activeClass="active" spy={true} smooth={true}>
                    <li>Project</li>
                </Link>

                <Link to="contact" activeClass="active" spy={true} smooth={true}>
                    <li>Contact Us</li>
                </Link>
            </ul>

            <div
                className="menu"
                ref={menu}
                onClick={() => {
                    menu.current.classList.toggle("activemobile");
                    mobile.current.classList.toggle("activemobile");
                }}
            >
                <div className="mobile"></div>
                <div className="mobile"></div>
                <div className="mobile"></div>
            </div>

            <ul className="mobileMenu" ref={mobile}>
                <Link to="home" activeClass="active" spy={true} smooth={true}>
                    <li>Home</li>
                </Link>

                <Link to="about" activeClass="active" spy={true} smooth={true}>
                    <li>About</li>
                </Link>

                <Link to="project" activeClass="active" spy={true} smooth={true}>
                    <li>Project</li>
                </Link>

                <Link to="contact" activeClass="active" spy={true} smooth={true}>
                    <li>Contact Us</li>
                </Link>
            </ul>
        </nav>
    );
}

export default Nav;