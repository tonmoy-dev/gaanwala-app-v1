import Navigation from '../components/Navigation/.';

export default function WrapperLayout({children}){
  return (
    <>
      <Navigation />
      <main style={{overflowX: 'hidden'}}>{children}</main>
      <footer></footer>
    </>
  );
};
