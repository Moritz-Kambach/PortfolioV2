import { useTheme } from "../components/useTheme";

function Privacy() {
  const { theme, setTheme } = useTheme();
  const currentTheme = theme;
  return (
    <>
      <span>Privacy</span>
    </>
  );
}
export default Privacy;
