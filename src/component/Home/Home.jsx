import React from "react";
import "./Home.css";
import man from "../../assets/man.png";
import { Typewriter } from "react-simple-typewriter";

const Home = () => {
  return (
    <div id="home">
      <div className="leftHome">
        <div className="detailHome">
          <div className="line1">I'M</div>

          <div className="line2">
            Muhammad Amjid
          </div>

          <div className="line3">
            <Typewriter
              words={[
                "WEB DEVELOPER",
                "REACT DEVELOPER",
                "FRONTEND DEVELOPER",
              ]}
              loop={0}
              cursor
              cursorStyle="_"
              typeSpeed={100}
              deleteSpeed={50}
              delaySpeed={1000}
            />
          </div>
          <button>HIRE ME</button>
        </div>
      </div>

      <div className="rightHome">
        <img src={man} alt="Muhammad Amjid" />
      </div>
    </div>
  );
};

export default Home;