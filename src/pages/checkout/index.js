import { getSession } from "next-auth/react";
import dynamic from "next/dynamic";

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
