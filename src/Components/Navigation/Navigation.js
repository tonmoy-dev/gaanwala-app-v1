import { signOut } from "next-auth/react"
import Image from "next/image"
import Link from 'next/link'
import React from 'react'
import { Button, Container, Nav, Navbar } from 'react-bootstrap'

function Navigation({ session }) {
  // let { data: session } = useSession()
    function handleSignOut() {
        signOut()
    }

    return (
        <>
            <Navbar bg="dark" variant='dark' expand="lg" fixed="top">
                <Container className='w-100'>
                    <Navbar.Brand href="#home">
                        <Image
                            src="/Image/logo.png"
                            alt="Picture "
                            width={50}
                            height={50}
                            style={{ borderRadius: "15px" }} />
                        GanwalaBD
                    </Navbar.Brand>
                    <Navbar.Toggle aria-controls="basic-navbar-nav" />
                    <Navbar.Collapse id="basic-navbar-nav" className='items-center'>
                        <Nav className="justify-content-end" style={{ width: "100%", alignItems: "center" }}>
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
                        </Nav>
                    </Navbar.Collapse>
                </Container>
            </Navbar>
        </>
    );
};

export default Navigation;
