import { signOut } from "next-auth/react"
import Link from 'next/link'
import React from 'react'
import { Button, Container, Nav, Navbar } from 'react-bootstrap'

function Navigation({session}) {
    function handleSignOut(){
        signOut()
      }
    return (
        <>
            <Navbar bg="dark" variant='dark' expand="lg" fixed="top">
                <Container className='flex w-full'>
                    <Navbar.Brand href="#home">React-Bootstrap</Navbar.Brand>
                    <Navbar.Toggle aria-controls="basic-navbar-nav" />
                    <Navbar.Collapse id="basic-navbar-nav" className='items-center'>
                        <Nav className="justify-content-end" style={{ width: "100%", alignItems: "center" }}>
                            <Nav.Link href="#home">Home</Nav.Link>
                            <Nav.Link href="#link">About</Nav.Link>
                            <Nav.Link href="#link">Register</Nav.Link>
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
