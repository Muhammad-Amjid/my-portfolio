import React from "react";
import "./About.css";
import Card from "../Card/Card";
import frontend from "../../assets/frontend.jpg";
import react from "../../assets/react.webp";
import mern from "../../assets/mern.png";

function About() {
    return (
        <div id="about">
            <div className="leftAbout">
                <div className="circleLine">
                    <div className="circle"></div>
                    <div className="line"></div>
                    <div className="circle"></div>
                    <div className="line"></div>
                    <div className="circle"></div>
                </div>

                <div className="aboutDetail">
                    <div className="personalDetails">
                        <h1>PERSONAL INFO</h1>

                        <ul>
                            <li><span>NAME</span> : MUHAMMAD AMJID</li>
                            <li><span>GENDER</span> : MALE</li>
                            <li><span>AGE</span> : 23 YEARS</li>
                            <li><span>LANGUAGE</span> : ENGLISH, URDU, PASHTO</li>
                        </ul>
                    </div>

                    <div className="education">
                        <h1>EDUCATION</h1>

                        <ul>
                            <li><span>DEGREE</span> : BS</li>
                            <li><span>FIELD</span> : COMPUTER SCIENCE</li>
                            <li><span>UNIVERSITY</span> : UNIVERSITY OF PESHAWAR</li>
                            <li><span>STATUS</span> : COMPLETE</li>
                            <li><span>CGPA</span> : 3.5</li>
                        </ul>
                    </div>

                    <div className="skill">
                        <h1>SKILLS</h1>

                        <ul>
                            <li>FRONTEND DEVELOPER</li>
                            <li>HTML, CSS, JAVASCRIPT</li>
                            <li>REACT.JS</li>
                            <li>NODE.JS, EXPRESS, MONGODB</li>
                        </ul>
                    </div>
                </div>
            </div>

            <div className="rightAbout">
                <Card title="FRONTEND DEVELOPER" image={frontend} />
                <Card title="REACT DEVELOPER" image={react} />
                <Card title="MERN STACK" image={mern} />
            </div>
        </div>
    );
}

export default About;