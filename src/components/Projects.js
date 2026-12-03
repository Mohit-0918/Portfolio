import React from 'react'
import { Col, Container, Row} from "react-bootstrap";
import { ProjectCard } from "./ProjectCard";
import projImg1 from "../assets/img/project-img9.jpg"
import projImg2 from "../assets/img/project-img5.png"
import projImg3 from "../assets/img/project-img6.png"
import projImg4 from "../assets/img/project-img7.png"
import colorSharp2 from "../assets/img/color-sharp2.png"
export const Projects=()=>{
    const projects = [
        {
            title: "Vidya Vatra",
            description: "An educational platform for academic content and learning tools.",
            imgUrl: projImg1,
            githubUrl: "https://mohit-0918.github.io/Vidya-Vatra/",
        },
        {
            title: "Aura - AI Voice Assistant",
            description: "A personal voice assistant capable of performing intelligent tasks.",
            imgUrl: projImg4,
            githubUrl: "https://github.com/Mohit-0918/AURA",
        },
        {
            title: "Library Management",
            description: "A system to manage book inventories, members, and borrowing records.",
            imgUrl: projImg3,
            githubUrl: "https://github.com/Mohit-0918/Library_Management_Software",
        },
        {
            title: "Ganpati Grid",
            description: "A platform to manage project tasks for college students.",
            imgUrl: projImg2,
            githubUrl: "https://github.com/Mohit-0918/Ganpati-Grid",
        },
    ];
    
    return(
        <section className="project" id="projects">
            <Container>
                <Row>
                    <Col>
                    <div className="section-heading">
                        <p className="section-eyebrow">INDEPENDENT WORK</p>
                        <h2>Selected projects</h2>
                        <p>Personal and learning projects that complement my professional work across enterprise software and AI.</p>
                    </div>
                    <Row className='g-4 mt-3'>
                    { projects.map((project, index) => {
                            return (
                                <ProjectCard key={index} {...project} />
                            );
                        })
                    }
                    </Row>
                    </Col>
                </Row>
            </Container>
            <img className="background-image-right" src={colorSharp2} alt="Background design" />
        </section>
    )
}