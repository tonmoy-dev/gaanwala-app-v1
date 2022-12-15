import "@fortawesome/fontawesome-free/css/all.min.css";
import 'bootstrap/dist/css/bootstrap.min.css';
import 'mdb-react-ui-kit/dist/css/mdb.min.css';
import { SessionProvider } from 'next-auth/react';
import { SSRProvider } from "react-bootstrap";
import WrapperLayout from '../src/layouts/wrapperLayout';
import '../src/styles/globals.css';

function MyApp({
  Component,
  pageProps: { session, ...pageProps },
}) {
  return (
    <SSRProvider>
      <SessionProvider session={session}>
        <WrapperLayout>
          <Component {...pageProps} />
        </WrapperLayout>
      </SessionProvider>
    </SSRProvider>
  );
};

export default MyApp;
