import React from "react";
import { Col, Container, Row } from "react-bootstrap";

const experienceAreas = [
  {
    number: "01",
    label: "SAP QUALITY MANAGEMENT",
    title: "SAP QM delivery across build and AMS",
    description:
      "Work across SAP QM processes involving work orders and notifications, combining functional understanding with hands-on technical delivery.",
    details: ["Intermediate ABAP", "BAdI enhancements", "RESTful ABAP", "Build and AMS"],
  },
  {
    number: "02",
    label: "AI FOR ENTERPRISE WORKFLOWS",
    title: "Purpose-built AI agents for SAP QM",
    description:
      "Build AI agents for a custom SAP QM domain to support project build and Application Management Services activities. Apply model knowledge to choose approaches that fit a business need and its implementation context.",
    details: ["SAP QM domain", "Build activities", "AMS workflows", "Business-led AI"],
  },
  {
    number: "03",
    label: "LOGISTICS APPLICATIONS",
    title: "Transport and shipment tracking",
    description:
      "Develop Angular and Node.js applications for transport operations and shipment visibility, using purchase-order data sourced from SAP. A dedicated application can give transport users a focused workflow without making SAP transaction screens their day-to-day interface.",
    details: ["Angular", "Node.js", "SAP purchase-order data", "REST integrations"],
  },
];

export default function Experience() {
  return (
    <section className="experience-section" id="experience">
      <Container>
        <div className="section-heading">
          <p className="section-eyebrow">WHERE BUSINESS MEETS ENGINEERING</p>
          <h2>Experience that connects the dots</h2>
          <p>
            More than 2 years working across SAP, application development, and practical AI, with a focus on solving operational problems.
          </p>
        </div>
        <Row className="experience-grid">
          {experienceAreas.map((area) => (
            <Col key={area.number} xs={12} md={6} lg={4}>
              <article className="experience-item">
                <div className="experience-item-top">
                  <span>{area.number}</span>
                  <span>{area.label}</span>
                </div>
                <h3>{area.title}</h3>
                <p>{area.description}</p>
                <ul>
                  {area.details.map((detail) => <li key={detail}>{detail}</li>)}
                </ul>
              </article>
            </Col>
          ))}
        </Row>
      </Container>
    </section>
  );
}