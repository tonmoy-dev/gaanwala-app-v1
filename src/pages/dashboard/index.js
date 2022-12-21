import { getSession, useSession } from "next-auth/react";
const Dashboard = () => {
  const { data: session } = useSession();

  return (
    <div
      className="d-flex flex-column align-items-center justify-content-center text-light"
      style={{ height: "50vh" }}
    >
      <h3 className="fs-3 mb-3">Welcome to Admin Dashboard!!!</h3>
      <p className="fs-5">Hi! {session?.user?.name} ... </p>
    </div>
  );
};
export default Dashboard;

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
