import { SSRProvider } from "react-bootstrap";
import Navbar from '../components/Navbar';

export default function WrapperLayout({ children }) {
  return (
    <>
      <SSRProvider>
        <Navbar />
      </SSRProvider>
      <main style={{ overflow: 'hidden' }}>{children}</main>
      <footer></footer>
    </>
  );
};
