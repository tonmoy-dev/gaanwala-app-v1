import { signOut, useSession } from "next-auth/react";
import Image from "next/image";
import Link from "next/link";
import Script from "next/script";
import Dropdown from "react-bootstrap/Dropdown";
import Nav from "react-bootstrap/Nav";
import Navbar from "react-bootstrap/Navbar";
import Offcanvas from "react-bootstrap/Offcanvas";
import { AiOutlineUser } from "react-icons/ai";
import { BsList } from "react-icons/bs";
import { GiTwoCoins } from "react-icons/gi";
import { usePersistStore } from "../../services/store";
import useSWR from "swr";

export default function Navigation() {
  const { data: session } = useSession();
  const {
    mail: email,
    setMail,
    setPathName,
    setCheckoutItem,
    setPaymentInfo,
  } = usePersistStore();

  const fetcher = (url) => fetch(url).then((res) => res.json());
  const { data, isLoading } = useSWR(
    `/api/customers/${session?.user?.email}`,
    fetcher
  );

  const expand = "md";
  function handleSignOut() {
    setMail("");
    setPathName("");
    setCheckoutItem({});
    setPaymentInfo({});
    signOut();
  }
  function handleSubmit(e) {
    e.preventDefault();
  }
  return (
    <>
      <Script
        type="text/javascript"
        src="https://cdnjs.cloudflare.com/ajax/libs/mdb-ui-kit/6.0.1/mdb.min.js"
      ></Script>
      <div className="navbar-bg">
        <Navbar
          key={expand}
          expand={expand}
          className="wrapper-container  py-2"
        >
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
                <Link className="text-white" href={"/"}>
                  GanwalaBD
                </Link>
              </span>
            </div>
          </Navbar.Brand>
          <Navbar.Toggle aria-controls={`offcanvasNavbar-expand-${expand}`}>
            <BsList className="fs-2 text-white" />
          </Navbar.Toggle>
          <Navbar.Offcanvas
            id={`offcanvasNavbar-expand-${expand}`}
            aria-labelledby={`offcanvasNavbarLabel-expand-${expand}`}
            placement="start"
            style={{ width: "80vw" }}
            className="navbar-bg text-white"
            backdrop={true}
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
                    <Link href={"/"}>GanwalaBD</Link>
                  </span>
                </div>
              </Offcanvas.Title>
            </Offcanvas.Header>
            <Offcanvas.Body>
              <Nav className="justify-content-end align-items-stretch align-items-md-center flex-grow-1">
                <Link
                  className="text-white navbar-nav-item btn mb-3 mb-md-0 mx-1"
                  href={"/"}
                >
                  Home
                </Link>
                {!session && (
                  <Link
                    className="text-white navbar-nav-item  mb-3 mb-md-0 mx-1 btn"
                    href={"/login"}
                  >
                    Sign In
                  </Link>
                )}
                {session && (
                  <>
                    <div
                      className="d-flex align-items-center text-white navbar-nav-item  mb-3 mb-md-0 mx-1 btn bg-nav"
                      style={{ cursor: "default" }}
                    >
                      <GiTwoCoins className="fs-6 text-danger" />
                      {data && <p className="mx-2 text-white">{data.coins}</p>}
                      {!data && <p className="mx-2 text-white">0</p>}
                    </div>

                    <div className="d-flex align-items-center gap-2">
                      <Dropdown drop="start" className="my-2 my-md-0 mx-1">
                        <Dropdown.Toggle
                          id="dropdown-button-dark-example1"
                          variant="transparent"
                          className="p-0 rounded-circle"
                        >
                          {!session?.user?.image && (
                            <AiOutlineUser
                              className="text-white fs-4 rounded-circle border border-2"
                              style={{ padding: "2px" }}
                            />
                          )}
                          {session?.user?.image && (
                            <Image
                              src={session?.user?.image}
                              alt="user"
                              width={30}
                              height={30}
                              className="rounded-circle"
                            />
                          )}
                        </Dropdown.Toggle>

                        <Dropdown.Menu
                          variant="light"
                          className="py-1 w-100"
                          style={{ top: "40px", right: "10px" }}
                        >
                          <Dropdown.Item as="div" className="py-1">
                            {session?.user?.email ===
                              "ganwalabd1@gmail.com" && (
                              <Link
                                className="dropdown-item text-black"
                                href={"/dashboard"}
                              >
                                Dashboard
                              </Link>
                            )}
                          </Dropdown.Item>
                          <Dropdown.Item as="div" className="py-1">
                            <Link
                              className="dropdown-item text-black"
                              href={"/playlist"}
                            >
                              Your Playlist
                            </Link>
                          </Dropdown.Item>
                          <Dropdown.Item as="div" className="py-1">
                            <button
                              className="dropdown-item text-black"
                              onClick={handleSignOut}
                            >
                              Sign Out
                            </button>
                          </Dropdown.Item>
                        </Dropdown.Menu>
                      </Dropdown>
                      <small className="d-md-none">
                        Hi! {session?.user?.name}
                      </small>
                    </div>
                  </>
                )}
                {/* <form
                  className="input-group w-auto mx-4 my-2 my-md-0 nav-search-bar order-md-first"
                  onSubmit={handleSubmit}
                  >
                  <input
                    required
                    type="text"
                    className="form-control bg-color border border-0"
                    style={{ height: "100%" }}
                    placeholder="Search song ..."
                    aria-label="Search"
                  />
                  <button
                    type="submit"
                    className="px-3 py-0 text-white btn btn-danger"
                  >
                    <BiSearch className="fs-6" />
                  </button>
                </form> */}
              </Nav>
            </Offcanvas.Body>
          </Navbar.Offcanvas>
        </Navbar>
      </div>
    </>
  );
}
