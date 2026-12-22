import { Analytics } from "@vercel/analytics/next"
import { Routes, Route } from "react-router";
import "./App.css";
import { LoadingScreen } from "./components/LoadingScreen";
import StartScreen from "./Sites/StartScreen";
import Projects from "./Sites/Projects";
import LegalDisclosure from "./Sites/LegalDisclosure";
import Privacy from "./Sites/Privacy";
import AboutMe from "./Sites/AboutMe";
import ProjectLeipfingerBader from "./assets/projects/ProjectLeipfingerBader";
import ProjectCatFlix from "./assets/projects/ProjectCatFlix";
import ProjectPortfolioV1 from "./assets/projects/ProjectPortfolioV1";
import ProjectWeatherApp from "./assets/projects/ProjectWeatherApp";
import ProjectCheckoutUI from "./assets/projects/ProjectCheckoutUI";
import ProjectCarrierHub from "./assets/projects/ProjectCarrierHub";

function App() {
  return (
    <>
      <LoadingScreen initials="MK" />
      <Routes>
        <Route path="/" element={<StartScreen />} />
        <Route path="/aboutme" element={<AboutMe />} />
        <Route path="/projects" element={<Projects />} />

        <Route
          path="/projects/LeipfingerBader"
          element={<ProjectLeipfingerBader />}
        />
        <Route path="/projects/CarrierHub" element={<ProjectCarrierHub />} />

        <Route path="/projects/CatFlix" element={<ProjectCatFlix />} />
        <Route path="/projects/PortfolioV1" element={<ProjectPortfolioV1 />} />
        <Route path="/projects/WeatherApp" element={<ProjectWeatherApp />} />
        <Route path="/projects/CheckoutUI" element={<ProjectCheckoutUI />} />

        <Route path="/legalDisclosure" element={<LegalDisclosure />} />
        <Route path="/privacy" element={<Privacy />} />
      </Routes>
      
      <Analytics />
    </>
  );
}
export default App;
