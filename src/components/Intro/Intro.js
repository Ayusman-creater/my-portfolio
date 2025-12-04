import React from "react";
import "./intro.css";
import bg from "../../assets/image.png";
import btnImg from "../../assets/hireme.png";
import { Link } from "react-scroll";

const Intro = () => {
  return (
    <section id="intro">
      <div className="introContent">
        <span className="hello">Hello,</span>

        <span className="introText">
          I'm <span className="introName">Ayushman</span> <br />
          Full Stack Web Developer
        </span>

        <p className="introPara">
          I’m a Full-Stack Developer who loves building fast, modern, and
          user-friendly web applications. I work across both frontend and
          backend, turning ideas into clean, functional, and efficient digital
          solutions.
        </p>

        {/* Correct Scroll Link */}
        <Link 
          to="contact" 
          smooth={true} 
          duration={500} 
          offset={-50}
        >
          <button className="btn">
            <img src={btnImg} alt="Hire Me" />
            Hire Me
          </button>
        </Link>
      </div>

      <img src={bg} alt="Profile" className="bg" />
    </section>
  );
};

export default Intro;
