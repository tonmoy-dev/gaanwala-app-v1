import { getSession, signOut, useSession } from "next-auth/react"
import Head from 'next/head'
import Link from 'next/link'

export default function Demo() {

    const { data: session } = useSession()
    function handleSignOut(){
        signOut()
      }

  return (
    <div >
      <Head>
        <title>Home Page</title>
      </Head>

      {session ? User({ session, handleSignOut }) : Guest()}
    </div>
  )
}

// Guest
function Guest(){
  return (
    <main className="container mx-auto text-center py-20">
          <h3 className=''>Guest Homepage</h3>

          <div className='mx-auto d-flex'>
          <a className='mt-5 px-10 py-1 rounded'>
              <Link href={'/login'}>
                  Sign In
                  </Link>
                  </a>
          </div>
      </main>
  )
}

// Authorize User
function User({ session, handleSignOut }){
  return(
    <main className="container mx-auto text-center py-20">
          <h3 className=''>Authorize User Homepage</h3>

          <div className='text-center'>
          <h5>{session.user.name}</h5>
            <h5>{session.user.email}</h5>
          </div>

          <div className="d-flex justify-center">
            <button onClick={handleSignOut} className='mt-5 px-10 py-1 rounded'>Sign Out</button>
          </div>

          <div className='flex justify-center'>
          <a className='mt-5 px-10 py-1 rounded'>
                  <Link
                      href={'/profile'}
                  >Profile Page</Link>
                  </a>
          </div>
      </main>
  )
}

export async function getServerSideProps({ req }){
    const session = await getSession({ req })
  
    if(!session){
      return {
        redirect : {
          destination: '/login',
          permanent: false
        }
      }
    }
  
    return {
      props: { session }
    }
  
  }