import React from "react";
import "./skills.css";
import UIDesign from '../../assets/fullwebsite.png';
import WebDesign from '../../assets/frontend.png';
import AppDesign from '../../assets/backend.png';
import CustomDesign from '../../assets/custom.png';
import EcommerceDesign from '../../assets/ecommerce.png';
import DataBase from '../../assets/Database.png';

const Skills = () => {
  return (
    <section id="skills">
      <span className="skillTitle">What I Do</span>

      <span className="skillDesc">
        I build complete, modern, and high-performance web solutions—handling
        everything from clean, responsive front-end designs to secure, scalable
        back-end systems. I turn ideas into fast, functional, and user-friendly
        digital products.
      </span>

      <div className="skillBars">

        <div className="skillBar">
          <span className="number">01</span>
          <img src={UIDesign} alt="Full Website Development" className="skillBarImg" />
          <div className="skillBarText">
            <h2>Full Website Development</h2>
            <p>Building complete, responsive, and high-performance websites with clean design and smooth user experience.</p>
          </div>
        </div>

        <div className="skillBar">
          <span className="number">02</span>
          <img src={WebDesign} alt="Frontend Development" className="skillBarImg" />
          <div className="skillBarText">
            <h2>Frontend Development</h2>
            <p>Creating modern, interactive interfaces using React with fast rendering, animations, and pixel-perfect layouts.</p>
          </div>
        </div>

        <div className="skillBar">
          <span className="number">03</span>
          <img src={AppDesign} alt="Backend & API Development" className="skillBarImg" />
          <div className="skillBarText">
            <h2>Backend & API Development</h2>
            <p>Developing secure, scalable backend systems and REST APIs using PHP, MySQL, and modern frameworks.</p>
          </div>
        </div>

        <div className="skillBar">
          <span className="number">04</span>
          <img src={CustomDesign} alt="CustomDesign" className="skillBarImg" />
          <div className="skillBarText">
            <h2>Custom Web Applications</h2>
            <p>From admin panels to management systems, building custom solutions tailored to business needs.</p>
          </div>
        </div>

        <div className="skillBar">
          <span className="number">05</span>
          <img src={EcommerceDesign} alt="E-Commerce Solutions" className="skillBarImg" />
          <div className="skillBarText">
            <h2>E-Commerce Solutions</h2>
            <p>Complete online stores with product management, cart systems, checkout, orders, and admin controls.</p>
          </div>
        </div>

         <div className="skillBar">
          <span className="number">05</span>
          <img src={DataBase} alt="E-Commerce Solutions" className="skillBarImg" />
          <div className="skillBarText">
            <h2>Database Design & Management</h2>
            <p>Efficient database structure, optimization, migrations, and secure data handling.</p>
          </div>
        </div>

      </div>
    </section>
  );
};

export default Skills;