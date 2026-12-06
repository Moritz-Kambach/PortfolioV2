import { useTheme } from "../components/useTheme";

function LegalDisclosure() {
  const { theme, setTheme } = useTheme();
  const currentTheme = theme;
  return (
    <>
      <span>Legal Disclosure</span>
    </>
  );
}
export default LegalDisclosure;
