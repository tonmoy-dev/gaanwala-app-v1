import "bootstrap/dist/css/bootstrap.min.css";
import "mdb-react-ui-kit/dist/css/mdb.min.css";
import { SessionProvider } from "next-auth/react";
import { useRouter } from "next/router";
import DashboardLayout from "../layouts/dashboardLayout";
import WrapperLayout from "../layouts/wrapperLayout";
import "../styles/globals.css";
import "../styles/index.scss";

function MyApp({ Component, pageProps: { session, ...pageProps } }) {
  const router = useRouter();

  return (
    <>
      <SessionProvider session={session}>
        {router.pathname === "/dashboard" ||
          router.pathname.startsWith("/dashboard") ? (
            <DashboardLayout>
              <Component {...pageProps} />
            </DashboardLayout>
          ) : (
            <WrapperLayout>
              <Component {...pageProps} />
            </WrapperLayout>
          )}
      </SessionProvider>
    </>
  );
}

export default MyApp;
