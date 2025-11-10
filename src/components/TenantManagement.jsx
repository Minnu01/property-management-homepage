import React from "react";
import { Container } from "react-bootstrap";
import { FaUserCheck, FaTools, FaUsers, FaMoneyCheckAlt } from "react-icons/fa";


const TenantManagement = () => {
  return (
    <>
    <section className="tm-section">
     <div className="tm-overlay"></div>

      <Container className="tm-content text-center text-white">
        <h2 className="tm-title">Tenant Management Done Right</h2>

        <div className="tm-grid">
          
          <div className="tm-box">
            <FaUserCheck className="tm-icon" />
            <h4>Verified Tenants</h4>
            <p>We ensure responsible and trustworthy tenants occupy your property, giving you peace of mind.</p>
          </div>

          <div className="tm-box">
            <FaTools className="tm-icon" />
            <h4>Property Upkeep & Management</h4>
            <p>Your property stays safe and well-maintained — we handle inspections and repair coordination.</p>
          </div>

          <div className="tm-box">
            <FaUsers className="tm-icon" />
            <h4>Tenant Management</h4>
            <p>We support tenants from move-in to move-out, ensuring smooth rental experience.</p>
          </div>

          <div className="tm-box">
            <FaMoneyCheckAlt className="tm-icon" />
            <h4>Rent Collection</h4>
            <p>We ensure timely rent payments with transparent follow-ups and payment tracking.</p>
          </div>

        </div>
      </Container>
      </section>
    </>
  )
}

export default TenantManagement
