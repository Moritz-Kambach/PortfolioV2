import { Clock } from "../components/Clock";
import { CalendarWidget } from "../components/CalendarWidget";
import { useTheme } from "../components/useTheme";
import { useEffect } from "react";
import { Link } from "react-router";

import "../CSS/StartScreen.css";
import CV from "../assets/Lebenslauf.pdf";

import ArrowLink from "../assets/SVGs/arrowLink.svg?react";
import Download from "../assets/SVGs/download.svg?react";
import Github from "../assets/SVGs/github.svg?react";
import Linkedin from "../assets/SVGs/linkedin.svg?react";
import Instagram from "../assets/SVGs/instagram.svg?react";
import Network from "../assets/SVGs/network.svg?react";
import Wifi from "../assets/SVGs/wifi.svg?react";
import Battery from "../assets/SVGs/battery.svg?react";
import Sun from "../assets/SVGs/sun-svgrepo-com.svg?react";
import Moon from "../assets/SVGs/moon-svgrepo-com.svg?react";
import Hsmw from "../assets/SVGs/hsmw.svg?react";

import Html from "../assets/Skills/html-svgrepo-com.svg?react";
import Css from "../assets/Skills/css-svgrepo-com.svg?react";
import Js from "../assets/Skills/javascript-svgrepo-com.svg?react";
import Ts from "../assets/Skills/typescript-svgrepo-com.svg?react";
import C from "../assets/Skills/csharp-svgrepo-com.svg?react";
import Python from "../assets/Skills/python-svgrepo-com.svg?react";
import Java from "../assets/Skills/java-svgrepo-com.svg?react";
import GithubIcon from "../assets/Skills/github-svgrepo-com (2).svg?react";
import React from "../assets/Skills/react-logo-programming-2-svgrepo-com.svg?react";
import Supabase from "../assets/Skills/supabase-icon (1).svg?react";
import Springboot from "../assets/Skills/spring-boot.svg?react";
import Figma from "../assets/Skills/figma-svgrepo-com (1).svg?react";
import Adobe from "../assets/Skills/adobe-svgrepo-com.svg?react";

function StartScreen() {
  const { theme, setTheme } = useTheme();
  const currentTheme = theme;

  useEffect(() => {
    const starter = document.getElementById("starterCard");

    const skill = document.querySelector(".skillCard");
    const about = document.querySelector(".aboutCard");
    const socials = document.querySelector(".socialsCard");
    const themeMode = document.querySelector(".switchCard");
    const projects = document.querySelector(".projectsCard");
    const contact = document.querySelector(".contactCard");
    const title = document.querySelector(".heroText");

    const intersectionObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setTimeout(() => skill?.classList.add("show"), 100);
            setTimeout(() => title?.classList.add("show"), 200);
            setTimeout(() => about?.classList.add("show"), 200);
            setTimeout(() => socials?.classList.add("show"), 300);
            setTimeout(() => projects?.classList.add("show"), 400);
            setTimeout(() => themeMode?.classList.add("show"), 500);
            setTimeout(() => contact?.classList.add("show"), 600);

            intersectionObserver.disconnect();
          }
        });
      },
      { threshold: 0 },
    );

    const mutationObserver = new MutationObserver(() => {
      if (!document.contains(starter)) {
        intersectionObserver.observe(skill!);
        mutationObserver.disconnect();
      }
    });

    if (starter) {
      mutationObserver.observe(document.body, {
        childList: true,
        subtree: true,
      });
    } else {
      intersectionObserver.observe(skill!);
    }

    return () => {
      mutationObserver.disconnect();
      intersectionObserver.disconnect();
    };
  }, []);

  return (
    <>
      <div className="heroGrid">
        <div className="leftGrid">
          <div className="card skillCard">
            <div className="phoneOverlay">
              <div className="phoneHeader">
                <div className="timeSection">
                  <Clock timeZone="Europe/Berlin" />
                </div>
                <div className="dynamikIsland"></div>
                <div className="batterySection">
                  <Network width={15} height={15} />
                  <Wifi width={15} height={15} />
                  <Battery width={16} height={16} />
                </div>
              </div>

              <div className="phoneGrid">
                <div className="phoneGridItem html">
                  <Html />
                  <span>Html</span>
                </div>
                <div className="phoneGridItem css">
                  <Css />
                  <span>Css</span>
                </div>
                <div className="phoneGridItem js">
                  <Js />
                  <span>JavaScript</span>
                </div>
                <div className="phoneGridItem ts">
                  <Ts />
                  <span>TypeScript</span>
                </div>
                <div className="phoneGridItem c">
                  <C />
                  <span>C#</span>
                </div>
                <div className="phoneGridItem python">
                  <Python />
                  <span>Python</span>
                </div>
                <div className="phoneGridItem java">
                  <Java />
                  <span>Java</span>
                </div>
                <div className="phoneGridItem github">
                  <GithubIcon />
                  <span>GitHub</span>
                </div>
                <div className="phoneGridItem react">
                  <React />
                  <span>React</span>
                </div>
                <div className="phoneGridItem supabase">
                  <Supabase />
                  <span>Supabase</span>
                </div>
                <div className="phoneGridItem springboot">
                  <Springboot />
                  <span>Spring Boot</span>
                </div>
                <div className="phoneGridItem figma">
                  <Figma />
                  <span>Figma</span>
                </div>
                <div className="phoneGridItem adobe">
                  <Adobe />
                  <span>Adobe</span>
                </div>

                <div className="phoneWidget toDoList">
                  <div className="listContent">
                    <p>To-Do List</p>
                    <div className="listItem">
                      <input type="checkbox" id="item1" />
                      <div className="listItemCheck">
                        <div className="listItemDot"></div>
                      </div>
                      <label htmlFor="item1">get WLAN password</label>
                    </div>

                    <div className="listItem">
                      <input type="checkbox" id="item2" />
                      <div className="listItemCheck">
                        <div className="listItemDot"></div>
                      </div>
                      <label htmlFor="item2">start Visual Studio Code</label>
                    </div>

                    <div className="listItem">
                      <input type="checkbox" id="item3" />
                      <div className="listItemCheck">
                        <div className="listItemDot"></div>
                      </div>
                      <label htmlFor="item3">charge MacBook</label>
                    </div>

                    <div className="listItem">
                      <input type="checkbox" id="item4" />
                      <div className="listItemCheck">
                        <div className="listItemDot"></div>
                      </div>
                      <label htmlFor="item4">get some coffee</label>
                    </div>

                    <div className="listItem">
                      <input type="checkbox" id="item5" />
                      <div className="listItemCheck">
                        <div className="listItemDot"></div>
                      </div>
                      <label htmlFor="item5">reply to emails</label>
                    </div>

                    <div className="listItem">
                      <input type="checkbox" id="item6" />
                      <div className="listItemCheck">
                        <div className="listItemDot"></div>
                      </div>
                      <label htmlFor="item6">don't forget Meeting!</label>
                    </div>
                  </div>
                  <span>Notes</span>
                </div>
                <div className="phoneWidget calendar">
                  <div className="calendarContent">
                    <CalendarWidget />
                  </div>
                  <span>Calendar</span>
                </div>
              </div>

              <div className="phoneFooter">
                <div className="navigator"></div>
              </div>
            </div>
            <span className="skillTitle">SKILL Overview</span>
          </div>
        </div>

        <div className="middleGrid">
          <div className="middleCards">
            <div className="card aboutCard">
              <Link to="/aboutme" className="aboutLink" />
              <div className="aboutHeader">
                <span className="aboutTitle">about ME</span>
                <ArrowLink width={24} height={24} className="linkIcon" />
              </div>

              <div className="aboutImg"></div>

              <div className="downloadLink">
                <a href={CV} download className="downloadText">
                  Download CV
                </a>
                <Download width={18} height={18} className="downloadIcon" />
              </div>
            </div>

            <div className="card socialsCard">
              <span className="socialsTitle">my SOCIALS</span>

              <div className="social">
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
              </div>

              <div className="social">
                <Linkedin width={16} height={16} className="socialIcon" />
                <a
                  href="https://www.linkedin.com/in/moritz-kambach-473467409/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="socialText"
                >
                  LinkedIn
                </a>
                <ArrowLink width={20} height={20} className="arrow" />
              </div>

              <div className="social">
                <Instagram width={16} height={16} className="socialIcon" />
                <a
                  href="https://www.instagram.com/ichverstehdasni/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="socialText"
                >
                  Instagram
                </a>
                <ArrowLink width={20} height={20} className="arrow" />
              </div>
            </div>
          </div>

          <div className="heroText">
            <span className="heroTitle">
              Hi, I'm MORITZ. <br /> I build powerful websites that scale.
            </span>

            <div className="currentPosition">
              <span className="positionTitle">Currently at</span>
              <a
                href="https://www.hs-mittweida.de/"
                target="_blank"
                rel="noopener noreferrer"
                className="socialText"
              >
                <div className="companyCard">
                  <Hsmw className="companyIcon" width={24} height={24} />
                  <span>Hochschule Mittweida</span>
                </div>
              </a>
              <div className="positionCard">MI Student</div>
            </div>

            <div className="siteManager">
              <span>© 2026 Moritz Kambach. All rights reserved.</span>
              <Link to="/legalDisclosure" className="siteLink">
                Legal Disclosure
              </Link>
              <Link to="/privacy" className="siteLink">
                Privacy
              </Link>
            </div>
          </div>
        </div>

        <div className="rightGrid">
          <div className="card switchCard">
            <div className="switchHeader">
              <span className="switchTitle">switch to {currentTheme}</span>
              <label className="switch">
                <input
                  type="checkbox"
                  role="switch"
                  checked={theme === "WHITEMODE"}
                  onChange={(e) =>
                    setTheme(e.target.checked ? "WHITEMODE" : "DARKMODE")
                  }
                />
                <span className="track">
                  <span className="thumb" />
                  <Sun className="icon sun" />
                  <Moon className="icon moon" />
                </span>
              </label>
            </div>
          </div>

          <Link to="/projects" className="card projectsCard">
            <ArrowLink width={24} height={24} className="linkIcon" />

            <div className="projectsFooter">
              <span className="projectsTitle">PROJECTS</span>
              <span className="projectsSubtitle">Explore my Projects</span>
            </div>
          </Link>

          <div className="card contactCard">
            <Link to="/contact" className="contactLink" />
            <div className="contactHeader">
              <span className="contactTitle">CONTACT me</span>
              <ArrowLink width={24} height={24} className="linkIcon" />
            </div>
            <span className="contactSubtitle">Lets build something great.</span>
          </div>
        </div>
      </div>
    </>
  );
}

export default StartScreen;
