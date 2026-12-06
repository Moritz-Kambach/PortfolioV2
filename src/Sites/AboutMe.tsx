import "../CSS/AboutMe.css";
import CV from "../assets/Lebenslauf.pdf";
import { Link } from "react-router";
import ArrowLeft from "../assets/SVGs/arrowLeft.svg?react";
import { useTheme } from "../components/useTheme";
import { useEffect } from "react";

function AboutMe() {
  useTheme();

  useEffect(() => {
    const starter = document.getElementById("starterCard");

    const textSection = document.querySelector(".textSection");
    const aboutMeImg = document.querySelector(".aboutMeImg");
    const stats = document.querySelector(".stats");
    const graduation = document.querySelector(".graduation");
    const workspace = document.querySelector(".workspace");

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setTimeout(() => {
              textSection?.classList.add("show");
            }, 100);

            setTimeout(() => {
              stats?.classList.add("show");
            }, 200);

            setTimeout(() => {
              graduation?.classList.add("show");
            }, 200);

            setTimeout(() => {
              workspace?.classList.add("show");
            }, 200);

            setTimeout(() => {
              aboutMeImg?.classList.add("show");
            }, 400);
          }
        });
      },
      { threshold: 0 },
    );

    if (starter) {
      observer.observe(starter);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <>
      <div id="starterCard" className="sectionAboutMe">
        <div className="sectionAboutMeTop">
          <div className="textSection">
            <Link to="/" className="returnHome">
              <ArrowLeft width={18} height={18} className="arrowHome" />
              <span>return to HOME</span>
            </Link>
            <p className="aboutMeTitle">Hi, I'm MORITZ</p>
            <p className="aboutMeDesc">
              I'm an aspiring web developer and student at Hochschule Mittweida.
            </p>
            <p className="aboutMeDesc">
              I focuse on building modern web applications with React. With that
              in mind, I've already delivered real client projects, combining
              solid technical implementation with clean, user-friendly design.
            </p>
            <a href={CV} download className="downloadCV">
              <span>Download CV</span>
              <ArrowLeft width={22} height={22} className="arrowCV" />
            </a>
          </div>
          <div className="aboutMeImg"></div>
        </div>

        <div className="sectionAboutMeBottom">
          <div className="stats">
            <div className="yearsExperience">
              <p>2+</p>
              <span>Years of Experience</span>
            </div>
            <div className="completedProjects">
              <p>6</p>
              <span>Completed projects</span>
            </div>
          </div>
          <div className="graduation">
            <span>Graduation</span>
            <p>B. of Science</p>
            <div>Hochschule Mittweida 2026</div>
          </div>
          <div className="workspace">
            <span>Workspace</span>
            <p>Looking for jobs</p>
          </div>
        </div>
      </div>
    </>
  );
}
export default AboutMe;
