import React from "react";
import { Navbar, Nav, Container } from "react-bootstrap";
import { useState, useEffect } from "react";
import logo from '../assets/img/Logo3.png';  
import navIcon1 from '../assets/img/nav-icon1.svg';
import navIcon5 from '../assets/img/nav-icon5.svg';

export const NavBar = () => {
    const [activeLink, setActiveLink] = useState('home');
    const [scrolled, setScrolled] = useState(false);
    const [menuOpen, setMenuOpen] = useState(false);

    useEffect(() => {
        const onScroll = () => {
            if (window.scrollY > 50) {
                setScrolled(true);
            } else {
                setScrolled(false);
            }
        };
        window.addEventListener("scroll", onScroll);

        return () => window.removeEventListener("scroll", onScroll);
    }, []);

    const onNavigate = (value) => {
        setActiveLink(value);
        setMenuOpen(false);
    };

    return (
            <Navbar expand="md" expanded={menuOpen} onToggle={setMenuOpen} className={`${scrolled ? "scrolled" : ""} ${menuOpen ? "menu-open" : ""}`}>
                <Container>
                    <Navbar.Brand href="#home">
                        <img src={logo} alt="Mohit Sharma home" />
                    </Navbar.Brand>
                    <Navbar.Toggle aria-controls="basic-navbar-nav" aria-label="Toggle navigation">
                        <span className="navbar-toggler-icon"></span>
                    </Navbar.Toggle>
                    <Navbar.Collapse id="basic-navbar-nav">
                        <Nav className="me-auto">
                            <Nav.Link href="#home" className={activeLink === 'home' ? 'active navbar-link' : 'navbar-link'} onClick={() => onNavigate('home')}>Home</Nav.Link>
                            <Nav.Link href="#experience" className={activeLink === 'experience' ? 'active navbar-link' : 'navbar-link'} onClick={() => onNavigate('experience')}>Experience</Nav.Link>
                            <Nav.Link href="#skills" className={activeLink === 'skills' ? 'active navbar-link' : 'navbar-link'} onClick={() => onNavigate('skills')}>Expertise</Nav.Link>
                            <Nav.Link href="#projects" className={activeLink === 'projects' ? 'active navbar-link' : 'navbar-link'} onClick={() => onNavigate('projects')}>Projects</Nav.Link>
                        </Nav>
                        <span className="navbar-text">
                            <div className="social-icon">
                                <a href="https://www.linkedin.com/in/mohit-sharma0918" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn"><img src={navIcon1} alt="" /></a>
                                <a href="https://github.com/Mohit-0918" target="_blank" rel="noopener noreferrer" aria-label="GitHub"><img src={navIcon5} alt="" /></a>
                            </div>
                            <a
                              href="#connect"
                              className={
                                (activeLink === 'connect' ? 'active navbar-link ' : '') + 'lets-connect-btn'
                              }
                              onClick={() => onNavigate('connect')}
                            >
                              <span>Lets Connect</span>
                            </a>
                        </span>
                    </Navbar.Collapse>
                </Container>
            </Navbar>
    );
}