import { Link } from "react-router";
import { useTheme } from "../../components/useTheme";

import ArrowLeft from "../SVGs/arrowLeft.svg?react";
import ArrowRight from "../SVGs/arrowRight.svg?react";
import Github from "../SVGs/github.svg?react";
import ArrowLink from "../SVGs/arrowLink.svg?react";
import "../../CSS/projectTemplate.css";
import ImgSlider from "../../components/ImgSlider";
import LeipfingerBaderLoginNew from "./LeipfingerBaderPNGs/LeipfingerBaderLoginNew.png";
import LeipfingerBaderLoginOld from "./LeipfingerBaderPNGs/LeipfingerBaderLoginOld.png";

import LeipfingerBaderListNew from "./LeipfingerBaderPNGs/LeipfingerBaderListNew.png";
import LeipfingerBaderListOld from "./LeipfingerBaderPNGs/LeipfingerBaderListOld.png";
import LeipfingerBaderControls from "./LeipfingerBaderPNGs/LeipfingerBaderControls.png";

function ProjectLeipfingerBader() {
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

          <span className="templateTitle">Leipfinger Bader revised UI</span>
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

          {/*<div className="demoLinkButton">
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
              src: LeipfingerBaderLoginNew,
              before: LeipfingerBaderLoginOld,
            },
            {
              src: LeipfingerBaderListNew,
              before: LeipfingerBaderListOld,
            },
            { src: LeipfingerBaderControls },
          ]}
        />
      </div>

      <div className="templateProjectInformation">
        <p className="templateDescTitle">Project Description</p>
        <span className="templateDesc">
          Redesigned a cluttered fan control UI where every value looked the
          same and key information got lost. Designed a modern UI/UX with
          metrics grouped into clear categories, implemented it in the original
          code, and deployed it on a home server. <br /> Result: no more
          information overload, faster access to the data that matters, and a
          new overview of all connected devices.
        </span>
        <p className="templateToolsTitle">TOOLS</p>
        <div className="tools">
          <div className="tool">HTML</div>
          <div className="tool">CSS</div>
          <div className="tool">JavaScript</div>
          <div className="tool">API</div>
          <div className="tool">nginx</div>
        </div>
      </div>
    </div>
  );
}
export default ProjectLeipfingerBader;
