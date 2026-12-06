import { Link } from "react-router";
import { useTheme } from "../../components/useTheme";

import ArrowLeft from "../SVGs/arrowLeft.svg?react";
import ArrowRight from "../SVGs/arrowRight.svg?react";
import Github from "../SVGs/github.svg?react";
import ArrowLink from "../SVGs/arrowLink.svg?react";
import "../../CSS/projectTemplate.css";
import ImgSlider from "../../components/ImgSlider";
import CarrierHubLoginNew1 from "./CarrierHubPNGs/CarrierHubLoginNew1.png";
import CarrierHubLoginOld1 from "./CarrierHubPNGs/CarrierHubLoginOld1.png";

import CarrierHubLoginNew2 from "./CarrierHubPNGs/CarrierHubLoginNew2.png";
import CarrierHubLoginOld2 from "./CarrierHubPNGs/CarrierHubLoginOld2.png";

import CarrierHubLoginNew3 from "./CarrierHubPNGs/CarrierHubLoginNew3.png";

import CarrierHubLoginNew4 from "./CarrierHubPNGs/CarrierHubLoginNew4.png";

import CarrierHubLeitfaden from "./CarrierHubPNGs/CarrierHubLeitfaden.png";

function ProjectCarrierHub() {
  const { theme, setTheme } = useTheme();
  const currentTheme = theme;

  return (
    <div className="projectTemplate">
      <div className="templateHeader">
        <div className="templateTitleCard">
          <Link to="/projects" className="returnHome">
            <ArrowLeft width={18} height={18} className="arrowHome" />
            <span>all PROJECTS</span>
          </Link>

          <span className="templateTitle">CarrierHub Login Screen</span>
        </div>

        <div className="templateLinksCard">
          {/* <div className="githubLink">
            <Github width={16} height={16} className="socialIcon" />
            <a
              href="https://github.com/Moritz-Kambach"
              target="_blank"
              rel="noopener noreferrer"
              className="socialText"
            >
              GitHub
            </a>
            <ArrowLink width={20} height={20} className="arrow" />
          </div> */}

          <div className="githubError ">
            <span>No GitHub Repository connected</span>
          </div>

          {/* <div className="demoLinkButton">
            <a
              href="https://github.com/Moritz-Kambach"
              target="_blank"
              rel="noopener noreferrer"
              className="demoLink"
            ></a>
            <span>Live Demo</span>
            <ArrowRight width={18} height={18} className="demoIcon" />
          </div> */}

          <div className="demoError ">
            <span>No live demo connected</span>
          </div>
        </div>
      </div>

      <div className="templateImgGallery">
        <ImgSlider
          images={[
            {
              src: CarrierHubLoginNew1,
              before: CarrierHubLoginOld1,
            },
            {
              src: CarrierHubLoginNew2,
              before: CarrierHubLoginOld2,
            },
            {
              src: CarrierHubLoginNew3,
            },
            { src: CarrierHubLoginNew4 },
            { src: CarrierHubLeitfaden },
          ]}
        />
      </div>

      <div className="templateProjectInformation">
        <p className="templateDescTitle">Project Description</p>
        <span className="templateDesc">
          Rebuilt the post-login landing page that lacked key information, as
          part of a student project. Implemented the new design with all its
          features and added a guide that leads users through the website.
          <br />
          Result: new features, more visible key paths, and clearer navigation
          overall.
        </span>
        <p className="templateToolsTitle">TOOLS</p>
        <div className="tools">
          <div className="tool">HTML</div>
          <div className="tool">SCSS</div>
          <div className="tool">JavaScript</div>
        </div>
      </div>
    </div>
  );
}
export default ProjectCarrierHub;
