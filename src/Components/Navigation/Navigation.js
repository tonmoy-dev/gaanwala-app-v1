import { signOut } from "next-auth/react"
import Head from "next/head"
import Image from "next/image"
import Link from 'next/link'
import Script from "next/script"
import React from 'react'
import { Button, Container, Nav, Navbar } from 'react-bootstrap'

function Navigation({ session }) {
    // let { data: session } = useSession()
    function handleSignOut() {
        signOut()
    }

    return (
        <>
            <Script src="https://cdn.jsdelivr.net/npm/bootstrap@5.2.2/dist/js/bootstrap.bundle.min.js" integrity="sha384-OERcA2EqjJCMA+/3y+gxIOqMEjwtxJY7qPCqsdltbNJuaOe923+mo//f6V8Qbsw3" crossorigin="anonymous"></Script>
            <nav class="navbar navbar-expand-lg bg-dark  fixed-top">
                <div class="container">
                    <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarTogglerDemo03" aria-controls="navbarTogglerDemo03" aria-expanded="false" aria-label="Toggle navigation">
                        <span class="navbar-toggler-icon"></span>
                    </button>
                    <a class="navbar-brand" href="#"><Image
                        src="/Image/logo.png"
                        alt="Picture "
                        width={50}
                        height={50}
                        style={{ borderRadius: "15px" }} />
                        <span style={{ color: "white" }}>GanwalaBD</span></a>
                    <div class="collapse navbar-collapse" id="navbarTogglerDemo03">
                        <div className="ms-auto navbar-nav">
                            <Link className="text-white btn btn-dark" href={'/'}>
                                Home
                            </Link>
                            {
                                ((session?.user.email) === 'ganwalabd1@gmail.com') ? (
                                    <Link className="text-white btn btn-dark" href={'/uploadMusic'}>
                                        Upload
                                    </Link>
                                ) : ''
                            }
                            {!session && (
                                <Link className="text-white btn btn-dark" href={'/login'}>
                                    Sign In
                                </Link>)}
                            {session && (<Button variant="btn btn-dark" onClick={handleSignOut}>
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
