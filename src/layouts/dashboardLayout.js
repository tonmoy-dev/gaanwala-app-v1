import dynamic from 'next/dynamic';
import SideNav from '../components/Navbar/SideNav';

export default function DashboardLayout({children}){
  return (
    <>
      <SideNav />
      <main>{children}</main>
      <footer></footer>
    </>
  );
};
