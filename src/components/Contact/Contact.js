import React, { useRef, useEffect } from "react";
import "./contact.css";
import emailjs from "@emailjs/browser";
import Swal from "sweetalert2";

const Contact = () => {
  const form = useRef();

  // Initialize EmailJS with Public Key
  useEffect(() => {
    emailjs.init("hI0qFz7I8sBX9fIh0");
  }, []);

  const sendEmail = (e) => {
    e.preventDefault();

    // Show loading alert with mobile-responsive config
    Swal.fire({
      title: 'Sending...',
      html: 'Please wait while we send your message',
      allowOutsideClick: false,
      width: 'auto',
      padding: '1rem',
      customClass: {
        popup: 'swal-popup',
        title: 'swal-title',
        htmlContainer: 'swal-html',
        confirmButton: 'swal-button'
      },
      showClass: {
        popup: 'animate__animated animate__fadeInDown animate__faster'
      },
      hideClass: {
        popup: 'animate__animated animate__fadeOutUp animate__faster'
      },
      didOpen: () => {
        Swal.showLoading();
      }
    });

    emailjs
      .sendForm(
        "service_nlrcw5s",
        "template_5myekzn",
        form.current
      )
      .then(
        () => {
          // Success alert with mobile-responsive config
          Swal.fire({
            icon: 'success',
            title: 'Message Sent!',
            text: 'Thank you for reaching out! I will get back to you soon.',
            confirmButtonColor: '#D4AF37',
            background: '#1A1A1A',
            color: '#FFFFFF',
            iconColor: '#D4AF37',
            width: 'auto',
            padding: '1rem',
            customClass: {
              popup: 'swal-popup',
              title: 'swal-title',
              htmlContainer: 'swal-html',
              confirmButton: 'swal-button',
              icon: 'swal-icon'
            },
            showClass: {
              popup: 'animate__animated animate__fadeInDown animate__faster'
            },
            hideClass: {
              popup: 'animate__animated animate__fadeOutUp animate__faster'
            }
          });
          form.current.reset();
        },
        (error) => {
          // Error alert with mobile-responsive config
          Swal.fire({
            icon: 'error',
            title: 'Oops...',
            text: 'Something went wrong! Please try again.',
            footer: `Error: ${error.text}`,
            confirmButtonColor: '#D4AF37',
            background: '#1A1A1A',
            color: '#FFFFFF',
            width: 'auto',
            padding: '1rem',
            customClass: {
              popup: 'swal-popup',
              title: 'swal-title',
              htmlContainer: 'swal-html',
              confirmButton: 'swal-button',
              icon: 'swal-icon'
            },
            showClass: {
              popup: 'animate__animated animate__fadeInDown animate__faster'
            },
            hideClass: {
              popup: 'animate__animated animate__fadeOutUp animate__faster'
            }
          });
          console.error("FAILED...", error);
        }
      );
  };

  return (
    <section id="client" className="contactPage">
      {/* ====== CLIENTS SECTION ====== */}
      <div className="clients">
        <h1 className="contactPageTitle">My Clients</h1>
        <p className="clientDesc">
          Trusted by industry-leading companies and organizations worldwide
        </p>
        <div className="clientImgs">
          {/* Replace these src values with your actual client logos */}
          <img 
            src='https://upload.wikimedia.org/wikipedia/commons/2/2f/Google_2015_logo.svg' 
            alt='Google' 
            className="clientImg" 
          />
          <img 
            src='https://upload.wikimedia.org/wikipedia/commons/a/a9/Amazon_logo.svg' 
            alt='Amazon' 
            className="clientImg" 
          />
          <img 
            src='https://upload.wikimedia.org/wikipedia/commons/4/44/Microsoft_logo.svg' 
            alt='Microsoft' 
            className="clientImg" 
          />
          
          <img 
            src='https://upload.wikimedia.org/wikipedia/commons/5/51/IBM_logo.svg' 
            alt='IBM' 
            className="clientImg" 
          />
          <img 
            src='https://upload.wikimedia.org/wikipedia/commons/thumb/9/95/Infosys_logo.svg/2560px-Infosys_logo.svg.png' 
            alt='Infosys' 
            className="clientImg" 
          />
        </div>
      </div>

      {/* ====== CONTACT FORM SECTION ====== */}
      <div id="contact">
        <h2 className="contactTitle">Get In Touch</h2>
        <p className="contactDesc">
          Have a project in mind or want to collaborate? Feel free to reach out!
        </p>

        {/* Contact Form */}
        <form ref={form} onSubmit={sendEmail} className="contactForm">
          {/* NAME */}
          <input
            type="text"
            name="name"
            className="formInput"
            placeholder="Your Name"
            required
          />

          {/* EMAIL */}
          <input
            type="email"
            name="email"
            className="formInput"
            placeholder="Your Email"
            required
          />

          {/* SUBJECT */}
          <input
            type="text"
            name="title"
            className="formInput"
            placeholder="Subject"
            required
          />

          {/* MESSAGE */}
          <textarea
            name="message"
            className="formTextarea"
            placeholder="Message"
            required
          ></textarea>

          <button type="submit" className="submitBtn">
            Send Message
          </button>
        </form>

        {/* Contact Info Cards */}
        <div className="contactInfo">
          <div className="infoCard">
            <svg className="infoIcon" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M4 4H20C21.1 4 22 4.9 22 6V18C22 19.1 21.1 20 20 20H4C2.9 20 2 19.1 2 18V6C2 4.9 2.9 4 4 4Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              <path d="M22 6L12 13L2 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
            <h3>Email</h3>
            <p>ayushmansahuayus@gmail.com</p>
          </div>

          <div className="infoCard">
            <svg className="infoIcon" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M22 16.92V19.92C22.0011 20.1985 21.9441 20.4742 21.8325 20.7293C21.7209 20.9845 21.5573 21.2136 21.3521 21.4019C21.1469 21.5901 20.9046 21.7335 20.6407 21.8227C20.3769 21.9119 20.0974 21.9451 19.82 21.92C16.7428 21.5856 13.787 20.5341 11.19 18.85C8.77382 17.3147 6.72533 15.2662 5.18999 12.85C3.49997 10.2412 2.44824 7.27099 2.11999 4.18C2.095 3.90347 2.12787 3.62476 2.21649 3.36162C2.30512 3.09849 2.44756 2.85669 2.63476 2.65162C2.82196 2.44655 3.0498 2.28271 3.30379 2.17052C3.55777 2.05833 3.83233 2.00026 4.10999 2H7.10999C7.5953 1.99522 8.06579 2.16708 8.43376 2.48353C8.80173 2.79999 9.04207 3.23945 9.10999 3.72C9.23662 4.68007 9.47144 5.62273 9.80999 6.53C9.94454 6.88792 9.97366 7.27691 9.8939 7.65088C9.81415 8.02485 9.62886 8.36811 9.35999 8.64L8.08999 9.91C9.51355 12.4135 11.5864 14.4864 14.09 15.91L15.36 14.64C15.6319 14.3711 15.9751 14.1858 16.3491 14.1061C16.7231 14.0263 17.1121 14.0555 17.47 14.19C18.3773 14.5286 19.3199 14.7634 20.28 14.89C20.7658 14.9585 21.2094 15.2032 21.5265 15.5775C21.8437 15.9518 22.0122 16.4296 22 16.92Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
            <h3>Phone</h3>
            <p>+91 82603 43949</p>
          </div>

          <div className="infoCard">
            <svg className="infoIcon" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M21 10C21 17 12 23 12 23C12 23 3 17 3 10C3 7.61305 3.94821 5.32387 5.63604 3.63604C7.32387 1.94821 9.61305 1 12 1C14.3869 1 16.6761 1.94821 18.364 3.63604C20.0518 5.32387 21 7.61305 21 10Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              <path d="M12 13C13.6569 13 15 11.6569 15 10C15 8.34315 13.6569 7 12 7C10.3431 7 9 8.34315 9 10C9 11.6569 10.3431 13 12 13Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
            <h3>Location</h3>
            <p>Bhubaneswar, Odisha, India</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;