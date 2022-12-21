import SideNav from '../components/Navbar/SideNav';

export default function DashboardLayout({ children }) {
  return (
    <>
      <SideNav />
      <main className="dashboard-contents-wrapper">{children}</main>
      <footer></footer>
    </>
  );
};
