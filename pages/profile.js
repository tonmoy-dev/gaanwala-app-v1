import { getSession, signOut, useSession } from 'next-auth/react';
import Link from "next/link";

export default () => {
    const { data: session } = useSession()
    function handleSignOut(){
        signOut()
      }
    return (
        <section className="container mx-auto text-center">
                <h3 className="text-4xl font-bold">Profile Page</h3>

            <Link href={"/"}>Home Page</Link>
            <div className="d-flex justify-center">
            <button onClick={handleSignOut} className='mt-5 px-10 py-1 rounded'>Sign Out</button>
          </div>
        </section>
    )
}

export async function getServerSideProps({ req }){
    const session = await getSession({ req })

    if(!session){
        return {
            redirect : {
                destination : "/login",
                premanent: false
            }
        }
    }
    // authorize user return session
    return {
        props: { session }
    }
}