import { SSRProvider } from "react-bootstrap";
import { useSession } from "next-auth/react";
import Navigation from "../components/Navbar/Navigation";
import Player from "../components/Player";
import { usePersistStore } from "../services/store";

export default function WrapperLayout({ children }) {
  const { data: session } = useSession();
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
        {session?.user?.email && <Player />}
      </footer>
    </>
  );
}
