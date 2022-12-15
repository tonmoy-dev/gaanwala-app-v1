import { signOut, useSession } from "next-auth/react"
import Image from "next/image"
import Link from 'next/link'
import Script from "next/script"
import React from 'react'
import { Button } from 'react-bootstrap'
import { BsList } from 'react-icons/bs'

function Navigation() {
    const { data: session } = useSession();
    function handleSignOut() {
        signOut()
    }

    return (
        <>
            <Script src="https://cdn.jsdelivr.net/npm/bootstrap@5.2.2/dist/js/bootstrap.bundle.min.js" integrity="sha384-OERcA2EqjJCMA+/3y+gxIOqMEjwtxJY7qPCqsdltbNJuaOe923+mo//f6V8Qbsw3" crossorigin="anonymous"></Script>
            <nav className="navbar navbar-expand-lg navbar-bg">
                <div className="container">
                    <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarTogglerDemo03" aria-controls="navbarTogglerDemo03" aria-expanded="false" aria-label="Toggle navigation">
                        <BsList className="fs-2 text-white" />
                    </button>
                    <div className="navbar-brand">
                        <Image
                            src="/Image/logo.png"
                            alt="Picture "
                            width={50}
                            height={50}
                            style={{ borderRadius: "15px" }}
                        />
                        <span style={{ color: "white" }}>
                            <Link className="text-white" href={'/'}>
                                GanwalaBD
                            </Link>
                        </span>
                    </div>
                    <div className="collapse navbar-collapse" id="navbarTogglerDemo03">
                        <div className="ms-auto navbar-nav">
                            <Link className="text-white btn" href={'/'}>
                                Home
                            </Link>
                            <Link className="text-white btn" href={'/dashboard'}>
                                Dashboard
                            </Link>
                            <span className="text-white btn">
                                0 coins
                            </span>
                            {
                                ((session?.user?.email) === 'ganwalabd1@gmail.com') ? (
                                    <Link className="text-white btn" href={'/uploadMusic'}>
                                        Upload
                                    </Link>
                                ) : ''
                            }
                            {!session?.user?.email && (
                                <Link className="text-white btn" href={'/login'}>
                                    Sign In
                                </Link>)}
                            {session?.user?.email && (<Button variant="btn text-white" onClick={handleSignOut}>
                                Sign Out
                            </Button>)
                            }
                        </div>
                    </div>
                </div>
            </nav>
        </>
    );
};

export default Navigation;
