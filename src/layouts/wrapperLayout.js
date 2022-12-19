import dynamic from 'next/dynamic'
import Navbar from '../components/Navbar';
import { SSRProvider } from "react-bootstrap";

export default function WrapperLayout({children}){
  return (
    <>
      <SSRProvider>
        <Navbar />
      </SSRProvider>
      <main style={{overflowX: 'hidden'}}>{children}</main>
      <footer></footer>
    </>
  );
};
