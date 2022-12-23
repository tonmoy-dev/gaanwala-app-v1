import UploadSong from "../../../components/Admin/UploadSong";
import { getSession, useSession } from "next-auth/react";

export default function AddSong() {
  return (
    <>
      <UploadSong />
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
