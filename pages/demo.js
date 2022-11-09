import { getSession, signOut, useSession } from 'next-auth/react';

export default function Demo () {
    const { data: session } = useSession();
    function handleSignOut(){
        signOut()
    };
    return (
        <section className="container w-50 mx-auto py-5 d-flex align-items-center justify-content-center bg-light">
            <p className="h4 fw-normal me-3">Protected Page</p>
            <button onClick={handleSignOut} className='px-10 py-1 rounded'>Sign Out</button>
        </section>
    );
};

export async function getServerSideProps({ req }){
    const session = await getSession({ req });

    if(!session){
        return {
            redirect : {
                destination : "/login",
                premanent: false
            }
        }
    };
    // authorize user return session
    return {
        props: { session }
    }
};