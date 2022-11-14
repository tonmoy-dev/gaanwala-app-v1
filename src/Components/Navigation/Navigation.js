import { signOut } from "next-auth/react"
import Image from "next/image"
import Link from 'next/link'
import React from 'react'
import { Button, Container, Nav, Navbar } from 'react-bootstrap'

function Navigation({ session }) {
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
                    </Navbar.Brand>
                    <Navbar.Toggle aria-controls="basic-navbar-nav" />
                    <Navbar.Collapse id="basic-navbar-nav" className='items-center'>
                        <Nav className="justify-content-end" style={{ width: "100%", alignItems: "center" }}>
                            <Nav.Link href="#home">Home</Nav.Link>
                            <Nav.Link href="#link">About</Nav.Link>
                            {!session && (<Button variant="outline-danger">
                                <Link href={'/login'}>
                                    Sign In
                                </Link>
                            </Button>)}
                            {session && (<Button variant="outline-danger" onClick={handleSignOut}>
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
