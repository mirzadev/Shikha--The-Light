import React from "react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import "./ExComAboutStyle.css";
import img1 from "../../Assets/ExecComAbout/AbulIbrahim.jpg";
import img2 from "../../Assets/ExecComAbout/AkterHossain.png";
import img3 from "../../Assets/ExecComAbout/AmeBdBusinessAssn.png";
import img4 from "../../Assets/ExecComAbout/AminulZillanyCollins.jpg";
import img5 from "../../Assets/ExecComAbout/AnandaMela.png";
import img6 from "../../Assets/ExecComAbout/ArghyaSarathiSikder.jpg";
import img7 from "../../Assets/ExecComAbout/AtiquerRahman.jpg";
import img8 from "../../Assets/ExecComAbout/AbulIbrahim.jpg";
import img9 from "../../Assets/ExecComAbout/AmeBdBusinessAssn.png";
import img10 from "../../Assets/ExecComAbout/AmeBdBusinessAssn.png";
import Shikhaa_Logo from "../../Assets/Cover/Shikhaa_Logo.png";

const ExecComAbout = () => {
  // Settings for react-slick carousel
  const settings = {
    dots: false, // Disable the default dots
    infinite: true, // Infinite looping
    speed: 800, // Transition speed (in ms)
    slidesToShow: 5, // Show 5 slides at a time
    slidesToScroll: 1, // Scroll 1 slide at a time
    autoplay: true, // Enable autoplay
    autoplaySpeed: 5000, // Auto-slide every 5 seconds
    pauseOnHover: true, // Pause autoplay when the user hovers over the carousel
    prevArrow: (
      <div className="slick-arrow slick-prev">
        {/* <div>&lt;</div> Left arrow symbol */}
      </div>
    ),
    nextArrow: (
      <div className="slick-arrow slick-next">
        {/* <span>&gt;</span> Right arrow symbol */}
      </div>
    ),
    responsive: [
      {
        breakpoint: 1024, // iPhone screens
        settings: {
          slidesToShow: 1, // Show only 1 slide at a time on smaller screens
          autoplaySpeed: 3000, // Speed up autoplay for better experience on mobile
        },
      },
    ],
  };

  // List of images and titles
  const images = [
    { src: img1, title: "Atiquer Rahman: Chairperson" },
    { src: img2, title: "Zahid Hossain: Vice Chairperson" },
    { src: img3, title: "Niehal Rahim: Executive Secretary" },
    {
      src: img4,
      title: "Aminul Zillany: NRB Association, Joint Secretary",
    },
    { src: img5, title: "Shahida Sikder Hai: Treasurer" },
    {
      src: img6,
      title: "Bedarul Islam Babla: Executive Member",
    },
    { src: img7, title: "Zakaria Chowdhury: Executive Member" },
    { src: img8, title: "Kamrul Huda Rashal: Executive Member" },
    { src: img9, title: "Khaled Hossain: Executive Member" },
    { src: img10, title: "Dewan Moniruzzaman: Executive Member" },
  ];

  return (
    <div className="execCom-About-container">
      <div>
        <div className="Shikha_logo_Exec">
          <img id="Shikha-logo" src={Shikhaa_Logo}></img>
        </div>
        {/* <h1 id="featured_Album">SHIKHAA - THE LIGHT</h1> */}
      </div>
      <div>
        <h1 id="exec-com-title">EXECUTIVE COMMITTEE 2024-25</h1>
      </div>
      <Slider {...settings}>
        {images.map((image, index) => (
          <div key={index} className="carousel-item">
            <img
              src={image.src}
              alt={`Image ${index + 1}`}
              style={{ width: "95%", height: "auto" }}
            />
            <div className="image-title">{image.title}</div>
          </div>
        ))}
      </Slider>
    </div>
  );
};

export default ExecComAbout;
