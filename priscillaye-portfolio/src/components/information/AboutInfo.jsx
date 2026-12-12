import React from "react";
import "./AboutInfo.scss";

const AboutInfo = () => {
  return (
    <section className="about">
      {/* Top right heading */}
      <div className="about-heading">
        <span className="about-heading-text">About me</span>
      </div>

      {/* Left side text */}
      <div className="about-content">
        <div className="about-intro">
          <span className="about-star">✦</span>
          <h1>
            <span className="hello">H</span>ello I’m
          </h1>
          <h2>Priscilla Ye</h2>
        </div>

        {/* Right side image */}
        <div className="about-image">
          <img
            src="/images/about.webp" // replace with your image path
            alt="Priscilla"
          />
        </div>
      </div>
      <div className="about-me">
        <h3>Building products that solve problems</h3>
        <p>
          Hey everyone! I'm Priscilla Ye, a Computer Science &amp; Business Honors
          student at <span>The University of Texas at Austin</span>. I love
          building things at the intersection of AI, product, + community. I'm
          creating my own startup :)
        </p>
        <p>When I'm free, you'll find me bird watching (or playing online bird ID games), vlogging, running at the gym, and sometimes watching Uncle Roger.</p>
      </div>
      <div className="exploring">
        <h2 className="exploring-text">What I'm up to:</h2>
        <ul>
          <li>Leading Hook 'Em Hacks as President and running hackathons for UT students</li>
          <li>TA for Data Structures (CS314H)</li>
          <li>Interned on Cisco's CX Engineering team</li>
          <li>Building iOS apps, including Glowly, a skincare ingredient scanner :0</li>
        </ul>
      </div>
    <hr className="divider" />
      <div className="credits">
        <h1>Portfolio Credits:</h1>
        <ul>
            <li>
                This portfolio was inspired by <a href="https://github.com/andrewwoan">Andrew Woan's</a> RoomFolio and @Artbytran_ on Instagram
            </li>
            <li>
                Music is called Firm Foundation (Biblofi) - Instrumental
            </li>
            <li>
                Site logo made from <a href="https://www.onlinewebfonts.com/icon">svg icons</a> is licensed by CC BY 4.0
            </li>
            <li>
                The dog statues are my pets: Cookie and Ginger.
            </li>
        </ul>
      </div>
    </section>
  );
};

export default AboutInfo;