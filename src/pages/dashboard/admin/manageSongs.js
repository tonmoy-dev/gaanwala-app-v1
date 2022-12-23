import SongRemove from "../../../components/Admin/SongRemove";
import SongsList from "../../../components/Admin/SongsList";
import { getSession } from "next-auth/react";

export default function ManageSongs() {
  return (
    <>
      <div className="py-4 text-center">
        <h3 className=" text-light fs-3">All Songs</h3>
      </div>
      <SongsList />
      <SongRemove />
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
