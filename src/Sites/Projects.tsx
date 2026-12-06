import { Link } from "react-router";
import { ViewTransition } from "react";
import "../CSS/Projects.css";
import ArrowLeft from "../assets/SVGs/arrowLeft.svg?react";
import ArrowLink from "../assets/SVGs/arrowLink.svg?react";
import CatFlix from "../assets/PNGs/CatFlix_MainScreen.png";
import PortfolioV1 from "../assets/PNGs/PortfolioV1.png";
import WeatherApp from "../assets/PNGs/WeatherApp.png";
import Checkout from "../assets/PNGs/CheckoutScreen.png";
import LeipfingerBader from "../assets/PNGs/LeipfingerBader.png";
import CarrierHub from "../assets/PNGs/CarrierHub.png";
import { useTheme } from "../components/useTheme";
import { useEffect } from "react";

function ProjectImg({ id, src }: { id: string; src: string }) {
  return (
    <ViewTransition name={`project-${id}`} share="hero">
      <img src={src} className="projectImg" />
    </ViewTransition>
  );
}

function Projects() {
  const { theme } = useTheme();
  const currentTheme = theme;

  useEffect(() => {
    const starter = document.getElementById("starterCard");
    if (!starter) return;

    const STEP = 50; // ms zwischen den Elementen
    const items = document.querySelectorAll<HTMLElement>("[data-reveal]");
    const timers: number[] = [];

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;

        items.forEach((el, i) => {
          // data-reveal="3" überschreibt die Reihenfolge, sonst zählt die Position im DOM
          const order = Number(el.dataset.reveal) || i + 1;
          timers.push(
            window.setTimeout(() => el.classList.add("show"), order * STEP),
          );
        });

        observer.disconnect(); // nur einmal auslösen
      },
      { threshold: 0 },
    );

    observer.observe(starter);

    return () => {
      observer.disconnect();
      timers.forEach(clearTimeout);
    };
  }, []);

  return (
    <>
      <div id="starterCard" className="projectsSection">
        <div className="projectsSectionHeader">
          <Link to="/" className="returnHome">
            <ArrowLeft width={18} height={18} className="arrowHome" />
            <span>return to HOME</span>
          </Link>
          <p className="projectHeaderTitle">my PROJECTS</p>
        </div>

        <Link
          to="/projects/LeipfingerBader"
          className="projectCard"
          data-reveal
        >
          <ProjectImg id="LeipfingerBader" src={LeipfingerBader} />

          <div className="projectContent">
            <div className="projectHeader">
              <span>06</span>
              <div className="tools">
                <div className="tool">HTML</div>
                <div className="tool">CSS</div>
                <div className="tool">JavaScript</div>
                <div className="tool">API</div>
                <div className="tool">nginx</div>
              </div>
            </div>
            <div className="projectTitleSection">
              <span>Leipfinger Bader revised UI</span>
              <ArrowLink width={20} height={20} className="projectLinkIcon" />
            </div>
            <span className="prjectDescription">
              Redesigned a cluttered fan control UI where every value looked the
              same and key information got lost. Designed a modern UI/UX with
              metrics grouped into clear categories, implemented it in the
              original code, and deployed it on a home server.
            </span>
          </div>
        </Link>

        <div className="projectSpacer" data-reveal></div>

        <Link to="/projects/CarrierHub" className="projectCard" data-reveal>
          <ProjectImg id="CarrierHub" src={CarrierHub} />

          <div className="projectContent">
            <div className="projectHeader">
              <span>05</span>
              <div className="tools">
                <div className="tool">HTML</div>
                <div className="tool">SCSS</div>
                <div className="tool">JavaScript</div>
              </div>
            </div>
            <div className="projectTitleSection">
              <span>CarrierHub Login Screen</span>
              <ArrowLink width={20} height={20} className="projectLinkIcon" />
            </div>
            <span className="prjectDescription">
              Rebuilt the post-login landing page that lacked key information,
              as part of a student project. Implemented the new design with all
              its features and added a guide that leads users through the
              website.
            </span>
          </div>
        </Link>

        <div className="projectSpacer" data-reveal></div>

        <Link to="/projects/CatFlix" className="projectCard" data-reveal>
          <ProjectImg id="CatFlix" src={CatFlix} />

          <div className="projectContent">
            <div className="projectHeader">
              <span>04</span>
              <div className="tools">
                <div className="tool">HTML</div>
                <div className="tool">CSS</div>
                <div className="tool">TypeScript</div>
                <div className="tool">React</div>
                <div className="tool">Supabase</div>
                <div className="tool">PostgreSQL</div>
                <div className="tool">API</div>
                <div className="tool">Git</div>
              </div>
            </div>
            <div className="projectTitleSection">
              <span>CatFlix</span>
              <ArrowLink width={20} height={20} className="projectLinkIcon" />
            </div>
            <span className="prjectDescription">
              Built a Netflix-inspired, cat-themed streaming platform to deepen
              my skills in backend development and databases.
            </span>
          </div>
        </Link>

        <div className="projectSpacer" data-reveal></div>

        <Link to="/projects/PortfolioV1" className="projectCard" data-reveal>
          <ProjectImg id="PortfolioV1" src={PortfolioV1} />

          <div className="projectContent">
            <div className="projectHeader">
              <span>03</span>
              <div className="tools">
                <div className="tool">HTML</div>
                <div className="tool">CSS</div>
                <div className="tool">TypeScript</div>
                <div className="tool">React</div>
                <div className="tool">Figma</div>
                <div className="tool">Git</div>
              </div>
            </div>
            <div className="projectTitleSection">
              <span>Portfolio V1</span>
              <ArrowLink width={20} height={20} className="projectLinkIcon" />
            </div>
            <span className="prjectDescription">
              Designed and built my first portfolio website to showcase my
              projects and skills in one place.
            </span>
          </div>
        </Link>

        <div className="projectSpacer" data-reveal></div>

        <Link to="/projects/WeatherApp" className="projectCard" data-reveal>
          <ProjectImg id="WeatherApp" src={WeatherApp} />

          <div className="projectContent">
            <div className="projectHeader">
              <span>02</span>
              <div className="tools">
                <div className="tool">HTML</div>
                <div className="tool">CSS</div>
                <div className="tool">JavaScript</div>
                <div className="tool">React</div>
                <div className="tool">API</div>
                <div className="tool">Git</div>
              </div>
            </div>
            <div className="projectTitleSection">
              <span>Weather Web Application</span>
              <ArrowLink width={20} height={20} className="projectLinkIcon" />
            </div>
            <span className="prjectDescription">
              Built a modern, minimalist weather app to practice working with
              APIs. Designed the UI and connected it to the OpenWeather API, so
              it displays real-time data in a clean, distraction-free layout.
            </span>
          </div>
        </Link>

        <div className="projectSpacer" data-reveal></div>

        <Link to="/projects/CheckoutUI" className="projectCard" data-reveal>
          <ProjectImg id="CheckoutUI" src={Checkout} />

          <div className="projectContent">
            <div className="projectHeader">
              <span>01</span>
              <div className="tools">
                <div className="tool">HTML</div>
                <div className="tool">CSS</div>
                <div className="tool">JavaScript</div>
                <div className="tool">Git</div>
              </div>
            </div>
            <div className="projectTitleSection">
              <span>Modern Checkout Screen</span>
              <ArrowLink width={20} height={20} className="projectLinkIcon" />
            </div>
            <span className="prjectDescription">
              Designed and built a modern checkout screen with multiple payment
              methods and coupon code support. Built as a standalone component,
              it can be integrated into any shop website.
            </span>
          </div>
        </Link>
      </div>
    </>
  );
}
export default Projects;
