import {
  MDBCollapse,
  MDBContainer,
  MDBListGroup,
  MDBNavbar,
  MDBNavbarItem,
  MDBNavbarNav,
  MDBNavbarToggler,
} from "mdb-react-ui-kit";
import { signOut, useSession } from "next-auth/react";
import Image from "next/image";
import Link from "next/link";
import React, { useState } from "react";
import Dropdown from "react-bootstrap/Dropdown";
import { AiOutlineUser } from "react-icons/ai";
import { BsList } from "react-icons/bs";
import { usePersistStore } from "../../services/store";

export default function SideNav() {
  const [showShow, setShowShow] = useState(false);
  const { data: session } = useSession();
  const { setMail, setPathName, setCheckoutItem, setPaymentInfo } =
    usePersistStore();

  const toggleShow = () => setShowShow(!showShow);

  const navItems = [
    { name: "Home", path: "/" },
    { name: "Songs", path: "/dashboard/admin/manageSongs" },
    { name: "Add Song", path: "/dashboard/admin/addSong" },
    { name: "Customers", path: "/dashboard/admin/manageCustomers" },
    { name: "Update Banner", path: "/dashboard/admin/updateSlider" },
    {name: "Update Combinations", path: "/dashboard/admin/updateCombinations"}
  ];
  function handleSignOut() {
    setMail("");
    setPathName("");
    setCheckoutItem({});
    setPaymentInfo({});
    signOut();
  }

  return (
    <>
      <MDBCollapse
        show={showShow}
        tag="nav"
        className="d-lg-block sidebar navbar-bg"
      >
        <div className="position-sticky">
          <MDBListGroup flush className="mx-3 mt-4">
            {navItems.map((item, index) => (
              <Link
                key={index}
                className="text-start py-3 rounded text-light btn w-100 text-capitalize"
                style={{ fontSize: "15px" }}
                href={item.path}
              >
                {item.name}
              </Link>
            ))}
            <div className="p-4 d-block d-lg-none">
              <Dropdown align="start" drop="down">
                <Dropdown.Toggle
                  split={true}
                  id="dropdown-button-dark-example1"
                  variant="transparent"
                  className="p-0"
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

                <Dropdown.Menu align="start" variant="light" className="py-1">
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
            </div>
          </MDBListGroup>
        </div>
      </MDBCollapse>

      <MDBNavbar expand="lg" className="navbar-bg wrapper-container py-2">
        <MDBContainer fluid>
          <MDBNavbarNav className="d-flex flex-row align-items-center w-auto">
            <div className="">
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
          </MDBNavbarNav>
          <MDBNavbarNav className="d-flex flex-row justify-content-end w-auto">
            <MDBNavbarToggler
              type="button"
              aria-label="Toggle navigation"
              onClick={toggleShow}
            >
              <BsList className="fs-2 text-white" />
            </MDBNavbarToggler>

            <MDBNavbarItem className="me-3 me-lg-0 d-flex align-items-center d-none d-lg-block">
              <Dropdown align="start" drop="down">
                <Dropdown.Toggle
                  split={true}
                  id="dropdown-button-dark-example1"
                  variant="transparent"
                  className="p-0"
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

                <Dropdown.Menu align="start" variant="light" className="py-1">
                  <Dropdown.Item className="py-1">
                    <button
                      className="dropdown-item text-black"
                      onClick={handleSignOut}
                    >
                      Sign Out
                    </button>
                  </Dropdown.Item>
                </Dropdown.Menu>
              </Dropdown>
            </MDBNavbarItem>
          </MDBNavbarNav>
        </MDBContainer>
      </MDBNavbar>
    </>
  );
}
