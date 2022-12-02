import Navigation from '../Components/Navigation/Navigation';

export default function WrapperLayout({children}){
  return (
    <>
      <Navigation/>
      <main>{children}</main>
      <footer></footer>
    </>
  )
}
