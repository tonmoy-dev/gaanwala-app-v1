import Button from 'react-bootstrap/Button';
import Container from 'react-bootstrap/Container';
import Form from 'react-bootstrap/Form';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import NavDropdown from 'react-bootstrap/NavDropdown';
import Offcanvas from 'react-bootstrap/Offcanvas';

import Image from "next/image"
import Link from 'next/link'
import { BsList } from 'react-icons/bs'
import { BiSearch,BiUserCircle } from 'react-icons/bi'
import { GiTwoCoins } from 'react-icons/gi'
import { AiOutlineUser } from 'react-icons/ai'
import { MDBBtn} from 'mdb-react-ui-kit';

export default function OffCanvas() {
  const expand = 'md'
  return (
    <div className="navbar-bg">
        <Navbar key={expand} expand={expand}>
          <Container>
            <Navbar.Brand>
              <div>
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
            </Navbar.Brand>
            <Navbar.Toggle aria-controls={`offcanvasNavbar-expand-${expand}`} />
            <Navbar.Offcanvas
              id={`offcanvasNavbar-expand-${expand}`}
              aria-labelledby={`offcanvasNavbarLabel-expand-${expand}`}
              placement="start"
            >
              <Offcanvas.Header closeButton>
                <Offcanvas.Title id={`offcanvasNavbarLabel-expand-${expand}`}>
                  <div>
                    <Image
                        src="/Image/logo.png"
                        alt="Picture "
                        width={50}
                        height={50}
                        style={{ borderRadius: "15px" }}
                    />
                    <span>
                        <Link href={'/'}>
                            GanwalaBD
                        </Link>
                    </span>
                  </div>
                </Offcanvas.Title>
              </Offcanvas.Header>
              <Offcanvas.Body>
                <Nav className="justify-content-end flex-grow-1 pe-3">
                  <Link className="text-white btn" href={'/'}>
                      Home
                  </Link>
                  {!session?.user?.email && (
                      <Link className="text-white btn" href={'/login'}>
                          Sign In
                      </Link>)}
                  {session?.user?.email && (
                    <>
                    <span className="text-white btn bg-nav" style={{cursor: 'default'}}>
                        <GiTwoCoins className="fs-6 text-danger"/> 10
                    </span>
                    <div className="nav-item dropdown my-auto">
                      <a className="nav-link d-flex align-items-center text-white rounded-circle" href="#" id="navbarDropdownMenuLink"
                        role="button" data-mdb-toggle="dropdown" aria-expanded="false">
                        <img src="https://mdbcdn.b-cdn.net/img/Photos/Avatars/img (31).webp" className="rounded-circle"
                        height="25" alt="Avatar" loading="lazy" />
                        {/* <AiOutlineUser className="text-white fs-5"/> */}
                      </a>
                      <ul className="dropdown-menu end-0 py-1" aria-labelledby="navbarDropdownMenuLink">
                        <li>
                          <a className="dropdown-item text-black" href="#">My profile</a>
                        </li>
                        <li>
                          <Link className="dropdown-item text-black" href={'/dashboard'}>
                          Dashboard
                        </Link>
                      </li>
                      <li>
                        <button className="dropdown-item text-black" onClick={handleSignOut}>Sign Out</button>
                      </li>
                    </ul>
                  </div>
                  </>
                  )
                  }
                </Nav>
                <form className='input-group w-auto mx-4 nav-search-bar'>
                  <input type='search' className='form-control bg-color border border-0' style={{width: '300px'}} placeholder='Search song ...' aria-label='Search'/>
                  <MDBBtn color='bg-dark px-3 text-white'><BiSearch className='fs-6'/></MDBBtn>
                </form>
              </Offcanvas.Body>
            </Navbar.Offcanvas>
          </Container>
        </Navbar>
    </div>
  );
}
