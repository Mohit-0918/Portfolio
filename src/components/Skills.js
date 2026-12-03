import React from 'react';
import { Col, Container, Row } from "react-bootstrap";
import "../CSS/Skills.css";

export const Skills = () => {
    const skillCategories = [
        {
            category: "SAP and business processes",
            skills: ["SAP Quality Management", "Work orders and notifications", "ABAP (intermediate)", "BAdIs", "RESTful ABAP"]
        },
        {
            category: "Application engineering",
            skills: ["Angular", "Node.js", "REST APIs", "SAP data integration"]
        },
        {
            category: "AI and delivery",
            skills: ["AI agent development", "Model capability evaluation", "Business use-case design", "AWS", "Jenkins"]
        }
    ];

    return (
        <section className="skill" id="skills">
            <Container>
                <div className="section-heading">
                    <p className="section-eyebrow">A PRACTICAL TOOLKIT</p>
                    <h2>Skills and focus areas</h2>
                    <p>Capabilities applied across SAP delivery, enterprise applications, and AI-enabled workflows.</p>
                </div>
                <Row className="skills-grid">
                    {skillCategories.map((category, index) => (
                        <Col key={category.category} xs={12} md={4}>
                            <article className="skill-category">
                                <span className="skill-index">0{index + 1}</span>
                                <h3>{category.category}</h3>
                                <ul>
                                    {category.skills.map((skill) => <li key={skill}>{skill}</li>)}
                                </ul>
                            </article>
                        </Col>
                    ))}
                </Row>
            </Container>
        </section>
    );
};
