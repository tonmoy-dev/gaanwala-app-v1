import CustomersList from "../../../components/Admin/CustomersList";
import { getSession, useSession } from "next-auth/react";

export default function ManageCustomers() {
  return (
    <>
      <div className="py-4 text-center">
        <h3 className=" text-light fs-3">All Customers</h3>
      </div>
      <CustomersList />
    </>
  );
}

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
