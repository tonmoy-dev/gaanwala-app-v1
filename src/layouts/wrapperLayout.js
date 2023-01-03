import { SSRProvider } from "react-bootstrap";
import Navigation from "../components/Navbar/Navigation";
import Player from "../components/Player";
import { usePersistStore } from "../services/store";

export default function WrapperLayout({ children}) {
  const { mail:email } = usePersistStore();
  return (
    <>
      <SSRProvider>
        <Navigation />
        <main style={{ overflow: "hidden" }}>{children}</main>
      </SSRProvider>
      <footer
        style={{
          marginTop: "100px",
        }}
      >
       {
        email &&  <Player />
       } 

      </footer>
    </>
  );
}
