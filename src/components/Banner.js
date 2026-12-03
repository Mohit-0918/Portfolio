import React from 'react';
import { Container, Row, Col } from "react-bootstrap";
import headerImg from "../assets/img/header-img.svg";
import profileImg from "../assets/img/ProfileImage.jpg";
import StatsBanner from "./StatsBanner";
export const Banner = () => {
    return (
        <section className="banner" id="home">
            <Container>
                <Row className="align-items-center">
                    <Col xs={12} md={6} xl={7}>
                        <div className="profile-image-container">
                            <img src={profileImg} alt="Mohit Sharma" className="profile-image" />
                        </div>
                        <p className="banner-eyebrow">SAP TECHNO-FUNCTIONAL · SOFTWARE ENGINEERING · APPLIED AI</p>
                        <h1>Mohit Sharma</h1>
                        <h2 className="banner-role">SAP Techno-Functional Consultant<br />&amp; Software Engineer</h2>
                        <p className="banner-intro">
                            I connect SAP Quality Management and enterprise workflows with custom software
                            and applied AI. My work spans QM-focused AI agents, ABAP enhancements, and
                            Angular and Node.js applications backed by SAP data.
                        </p>
                        <div className="banner-actions">
                            <a className="banner-primary-link" href="#experience">Explore my experience</a>
                            <a className="banner-secondary-link" href="#connect">Get in touch</a>
                        </div>
                    </Col>
                    <Col className="ImageMove banner-art" xs={12} md={6} xl={5}>
                        <img src={headerImg} alt="Abstract technology illustration" />
                    </Col>
                </Row>
                    <StatsBanner />
            </Container>
        </section>
    );
};