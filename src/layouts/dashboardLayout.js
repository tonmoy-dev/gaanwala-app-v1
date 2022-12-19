import dynamic from 'next/dynamic';
import DashboardNavbar from '../components/Navbar/DashboardNavbar';

export default function DashboardLayout({children}){
  return (
    <>
      <DashboardNavbar />
      <main>{children}</main>
      <footer></footer>
    </>
  );
};
