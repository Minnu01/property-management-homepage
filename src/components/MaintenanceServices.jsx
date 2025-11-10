import React, { useEffect } from "react";
import maintenanceServices from "../data/maintenanceServices";
import WOW from "wowjs";

const MaintenanceServices = () => {

  useEffect(() => {
    new WOW.WOW().init();
  }, []);

  return (
    <section className="maintenance-section text-center">
      <h2 className="fw-bold wow fadeInUp pb-5 pt-5">Our Property Management Services</h2>

      <div className="services-grid wow fadeInUp" data-wow-delay="0.1s">
        {maintenanceServices.map((service, index) => (
          <div className="service-box wow fadeInUp d-flex " data-wow-delay={`${0.1 + index * 0.05}s`} key={index}>
            <div className="icon-wrapper me-3">
              <i className={`fa-solid ${service.icon}`}></i>
            </div>
            <p className="service-title fw-bolder">{service.title}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default MaintenanceServices;
