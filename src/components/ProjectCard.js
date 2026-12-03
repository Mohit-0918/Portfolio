import React from 'react';
import { Col } from "react-bootstrap";

export const ProjectCard = ({ title, description, imgUrl, githubUrl }) => {
    return (
        <Col sm={6} md={4}>
            <article className="project-card">
                <a href={githubUrl} target="_blank" rel="noopener noreferrer" aria-label={`View ${title}`}>
                    <div className="proj-imgbx"><img src={imgUrl} alt="" /></div>
                    <div className="project-card-copy">
                        <h3>{title}</h3>
                        <p>{description}</p>
                        <span className="project-card-link">View project <span aria-hidden="true">↗</span></span>
                    </div>
                </a>
            </article>
        </Col>
    );
};
