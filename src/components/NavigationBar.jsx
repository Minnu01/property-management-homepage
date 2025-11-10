import React, { useEffect, useRef, useState } from 'react';
import { Navbar, Nav, Container, Button } from 'react-bootstrap';
import logo from '../assets/kodwil-logo.svg'; 
import { PiPhoneLight } from 'react-icons/pi';
import { IoPersonOutline } from 'react-icons/io5';

const NavigationBar = () => {
    const [showNavbar, setShowNavbar] = useState(true);
    const lastScrollY = useRef(0);
    const navbarHeight = useRef(0); 

    useEffect(() => {
        const navElement = document.querySelector('.navbar');
        if (navElement) {
            navbarHeight.current = navElement.offsetHeight;
        }

        const onScroll = () => {
            const currentScrollY = window.scrollY;

            if (currentScrollY > lastScrollY.current && currentScrollY > navbarHeight.current) {
                setShowNavbar(false); 
            } 
            else {
                setShowNavbar(true); 
            }
            
            lastScrollY.current = currentScrollY;
        };

        window.addEventListener('scroll', onScroll, { passive: true });
        return () => window.removeEventListener('scroll', onScroll);
    }, []); 
    
    return (
        <Navbar expand="lg" fixed="top" className={`navbar nav-auto ${showNavbar ? 'show' : 'hide'}`}>
            <Container className="navbar-content-wrapper">
                <Navbar.Brand href="#home">
                    <img src={logo} 
                        height="90" className="d-inline-block align-top" alt="kodwil-logo" />
                </Navbar.Brand>

                <Navbar.Toggle aria-controls="basic-navbar-nav" />
                <Navbar.Collapse id="basic-navbar-nav" className="justify-content-end">
                    
                    <Nav className="gap-3 me-auto"> 
                        <Nav.Link href="#home">Home</Nav.Link>
                        <Nav.Link href="#about">About</Nav.Link>
                        <Nav.Link href="#property-management">Property Management</Nav.Link>
                        <Nav.Link href="#buy">Buy</Nav.Link>
                        <Nav.Link href="#rent">Rent</Nav.Link>
                        <Nav.Link href="#tenant-services">Tenant Services</Nav.Link>
                        <Nav.Link href="#contact">Contact</Nav.Link>
                    </Nav>

                    <Nav className="d-flex align-items-center gap-3">
                        <Nav.Link href="tel:+15105205664" className="d-flex align-items-center">
                            <PiPhoneLight size={22} color="black" className="me-2" />
                            <span className="phone-number-text">+1 510 5205 664</span> 
                        </Nav.Link>
                        
                        <Button
                            style={{ backgroundColor: '#f7f3f3', minWidth: '110px' }} 
                            className="border-0 rounded-pill text-dark d-flex align-items-center bt">
                            <IoPersonOutline className="me-2 text-dark" size={18} />
                            Sign In
                        </Button>
                    </Nav>
                    
                </Navbar.Collapse>
            </Container>
        </Navbar>
    );
};

export default NavigationBar;