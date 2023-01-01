import SideNav from "../components/Navbar/SideNav";
import { SSRProvider } from "react-bootstrap";

export default function DashboardLayout({ children }) {
  return (
    <>
      <SSRProvider>
        <SideNav />
        <main className="dashboard-contents-wrapper">{children}</main>
      </SSRProvider>
      <footer></footer>
    </>
  );
}
