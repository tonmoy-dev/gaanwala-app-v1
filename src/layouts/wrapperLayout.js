import dynamic from 'next/dynamic'
// import Navigation from '../components/Navigation';
import { SSRProvider } from "react-bootstrap";

const Navigation = dynamic(() => import('../components/Navigation'))

export default function WrapperLayout({children}){
  return (
    <>
      <SSRProvider>
        <Navigation />
      </SSRProvider>
      <main style={{overflowX: 'hidden'}}>{children}</main>
      <footer></footer>
    </>
  );
};
