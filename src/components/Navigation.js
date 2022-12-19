import { MDBBtn, MDBInput } from 'mdb-react-ui-kit'
import { signOut, useSession } from "next-auth/react"
import Image from "next/image"
import Link from 'next/link'
import Script from "next/script"
import Container from 'react-bootstrap/Container'
import Nav from 'react-bootstrap/Nav'
import Navbar from 'react-bootstrap/Navbar'
import Offcanvas from 'react-bootstrap/Offcanvas'
import { BiSearch } from 'react-icons/bi'
import { GiTwoCoins } from 'react-icons/gi'
import { BsList } from 'react-icons/bs'
import { AiOutlineUser } from 'react-icons/ai'

export default function Navigation() {
  const { data: session } = useSession();
  const expand = 'md'
  function handleSignOut() {
    signOut()
  }
  function handleSubmit(e) {
    e.preventDefault();
  }
  return (
    <>
      <Script src="https://cdn.jsdelivr.net/npm/bootstrap@5.2.2/dist/js/bootstrap.bundle.min.js" integrity="sha384-OERcA2EqjJCMA+/3y+gxIOqMEjwtxJY7qPCqsdltbNJuaOe923+mo//f6V8Qbsw3" crossorigin="anonymous"></Script>
      <Script
        type="text/javascript"
        src="https://cdnjs.cloudflare.com/ajax/libs/mdb-ui-kit/6.0.1/mdb.min.js"
      ></Script>
      <div className="navbar-bg">
        <Navbar key={expand} expand={expand} className="wrapper-container  py-2">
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
            <Navbar.Toggle  aria-controls={`offcanvasNavbar-expand-${expand}`}>
              <BsList className="fs-2 text-white"/>
            </Navbar.Toggle>
            <Navbar.Offcanvas
              id={`offcanvasNavbar-expand-${expand}`}
              aria-labelledby={`offcanvasNavbarLabel-expand-${expand}`}
              placement="start"
              className="navbar-bg text-white"
              backdrop= {true}
            >
              <Offcanvas.Header closeButton closeVariant="white">
                <Offcanvas.Title id={`offcanvasNavbarLabel-expand-${expand}`}>
                  <div>
                    <Image
                      src="/Image/logo.png"
                      alt="Picture "
                      width={50}
                      height={50}
                      style={{ borderRadius: "15px" }}
                    />
                    <span style={{ color: "white" }}>
                      <Link href={'/'}>
                        GanwalaBD
                      </Link>
                    </span>
                  </div>
                </Offcanvas.Title>
              </Offcanvas.Header>
              <Offcanvas.Body>
                <Nav className="justify-content-end align-items-stretch align-items-md-center flex-grow-1">
                  <Link className="text-white btn mb-3 mb-md-0 mx-1" href={'/'}>
                    Home
                  </Link>
                  {!session?.user?.email && (
                    <Link className="text-white  mb-3 mb-md-0 mx-1 btn" href={'/login'}>
                      Sign In
                    </Link>)}
                  {session?.user?.email && (
                    <>
                      <span className="text-white  mb-3 mb-md-0 mx-1 btn bg-nav" style={{ cursor: 'default' }}>
                        <GiTwoCoins className="fs-6 text-danger" /> 10
                      </span>
                      <div className="nav-item dropdown my-2 my-md-0 mx-1  order-last">
                        <a className="nav-link d-flex align-items-center text-white rounded-circle" href="#" id="navbarDropdownMenuLink"
                          role="button" data-mdb-toggle="dropdown" aria-expanded="false">
                          <img src="https://mdbcdn.b-cdn.net/img/Photos/Avatars/img (31).webp" className="rounded-circle"
                            height="28" alt="Avatar" loading="lazy" />
                          {/* <AiOutlineUser className="text-white fs-4 rounded-circle border border-2" style={{padding: '2px'}}/> */}
                        </a>
                        <ul className="dropdown-menu w-100 text-justify px-1 py-1" style={{left: 100}} aria-labelledby="navbarDropdownMenuLink">
                          {/* <li>
                            <a className="dropdown-item text-black" href="#">My profile</a>
                          </li> */}
                          <li>
                            {
                              (session?.user?.email === 'ganwalabd1@gmail.com') ? (
                                <Link className="dropdown-item text-black" href={'/dashboard'}>
                                  Dashboard
                                </Link>
                              ) : (
                                <Link className="dropdown-item text-black" href={'/userPlaylist'}>
                                  Songs Playlist
                                </Link>
                              )
                            }
                          </li>
                          <li>
                            <button className="dropdown-item text-black" onClick={handleSignOut}>Sign Out</button>
                          </li>
                        </ul>
                      </div>
                    </>
                  )
                  }
                  <form className='input-group w-auto mx-4 my-2 my-md-0 nav-search-bar order-md-first' onSubmit={handleSubmit}>
                    <input required type='text' className='form-control bg-color border border-0' style={{height: '100%'}} placeholder='Search song ...' aria-label='Search' />
                    <button type="submit" className='px-3 py-0 text-white btn btn-danger'>
                      <BiSearch className='fs-6' />
                    </button>
                  </form>
                </Nav>

              </Offcanvas.Body>
            </Navbar.Offcanvas>
        </Navbar>
      </div>
    </>
  );
};
