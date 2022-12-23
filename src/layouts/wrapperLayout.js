import { SSRProvider } from "react-bootstrap";
import Navigation from "../components/Navbar/Navigation";

export default function WrapperLayout({ children }) {
  return (
    <>
      <SSRProvider>
        <Navigation />
      </SSRProvider>
      <main style={{ overflow: "hidden" }}>{children}</main>
      <footer></footer>
    </>
  );
}
