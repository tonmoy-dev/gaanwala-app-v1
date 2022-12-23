import { getSession, useSession } from "next-auth/react";
import dynamic from "next/dynamic";
import { usePersistStore } from "../../services/store";

const CheckoutInfo = dynamic(
  () => import("../../components/Purchase/CheckoutInfo"),
  { ssr: false }
);
const Checkout = () => {
  return (
    <>
      <CheckoutInfo />
    </>
  );
};

export default Checkout;

export async function getServerSideProps({ req }) {
  const session = await getSession({ req });

  if (!session) {
    return {
      redirect: {
        destination: "/login",
        premanent: false,
      },
    };
  }

  return {
    props: { session },
  };
}
