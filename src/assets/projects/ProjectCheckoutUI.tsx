import { Link } from "react-router";
import { useTheme } from "../../components/useTheme";

import ArrowLeft from "../SVGs/arrowLeft.svg?react";
import ArrowRight from "../SVGs/arrowRight.svg?react";
import Github from "../SVGs/github.svg?react";
import ArrowLink from "../SVGs/arrowLink.svg?react";
import "../../CSS/projectTemplate.css";
import ImgSlider from "../../components/ImgSlider";
import CheckoutUIMain from "./CheckoutPNGs/MainScreen.png";
import CheckoutUICoupon from "./CheckoutPNGs/CouponFunction.png";

function ProjectCheckoutUI() {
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

          <span className="templateTitle">Modern Checkout UI</span>
        </div>

        <div className="templateLinksCard">
          <div className="githubLink">
            <Github width={16} height={16} className="socialIcon" />
            <a
              href="https://github.com/Moritz-Kambach/CheckOut-UI"
              target="_blank"
              rel="noopener noreferrer"
              className="socialText"
            >
              GitHub
            </a>
            <ArrowLink width={20} height={20} className="arrow" />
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
              src: CheckoutUIMain,
            },
            { src: CheckoutUICoupon },
          ]}
        />
      </div>

      <div className="templateProjectInformation">
        <p className="templateDescTitle">Project Description</p>
        <span className="templateDesc">
          Designed and built a modern checkout screen with multiple payment
          methods and coupon code support. Built as a standalone component, it
          can be integrated into any shop website.
        </span>
        <p className="templateToolsTitle">TOOLS</p>
        <div className="tools">
          <div className="tool">HTML</div>
          <div className="tool">CSS</div>
          <div className="tool">TypeScript</div>
          <div className="tool">React</div>
          <div className="tool">Figma</div>
          <div className="tool">Git</div>
        </div>
      </div>
    </div>
  );
}
export default ProjectCheckoutUI;
