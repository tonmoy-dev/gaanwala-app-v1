import { SSRProvider } from "react-bootstrap";
import Navigation from "../components/Navbar/Navigation";

export default function WrapperLayout({ children }) {
  return (
    <>
      <SSRProvider>
        <Navigation />
        <main style={{ overflow: "hidden" }}>{children}</main>
      </SSRProvider>
      <footer></footer>
    </>
  );
}
