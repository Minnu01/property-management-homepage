import React from 'react'
import { RiDoubleQuotesL } from "react-icons/ri";
import { Swiper, SwiperSlide } from "swiper/react"; 
import { Pagination } from "swiper/modules";      


const TenantReview = () => {
  return (
    <>
    <section className="review-section-wrapper py-5">
        
        {/* Swiper Configuration */}
        <Swiper 
          modules={[Pagination]} 
          spaceBetween={30} 
          pagination={{ clickable: true }}
          
          breakpoints={{
            1200: { slidesPerView: 3, spaceBetween: 30 }, 
            769: { slidesPerView: 2, spaceBetween: 20 },   
            0: { slidesPerView: 1.1, spaceBetween: 15 }    
          }}>

          {/* Review Card 1 */}
          <SwiperSlide>
            <div className="review-card">
                <div className="quote-header">
                    <div>
                        <p className="reviewer-name">Anita D'souza</p>
                        <p className="reviewer-title">Tenant</p>
                    </div>
                    <span className="quote-icon"><RiDoubleQuotesL /></span>
                </div>
                <p className="review-text">
                    "Easy agreement and shifting experience. All the paperwork was done digitally and without any confusion. The Kodwill team even helped resolve a few pending maintenance issues quickly"
                </p>
            </div>
          </SwiperSlide>

          {/* Review Card 2 */}
          <SwiperSlide>
             <div className="review-card">
                <div className="quote-header">
                    <div>
                        <p className="reviewer-name">Robert Willaims</p>
                        <p className="reviewer-title">Tenant</p>
                    </div>
                    <span className="quote-icon"><RiDoubleQuotesL /></span>
                </div>
                <p className="review-text">
                    "Tenant documentation used to be the hardest part of renting out my property. Kodwill streamlined the whole process - verified tenants, prepared lease papers, and kept everything transparent."
                </p>
            </div>
          </SwiperSlide>

          {/* Review Card 3 */}
          <SwiperSlide>
            <div className="review-card">
                <div className="quote-header">
                    <div>
                        <p className="reviewer-name">Lisa Donovan</p>
                        <p className="reviewer-title">Tenant</p>
                    </div>
                    <span className="quote-icon"><RiDoubleQuotesL /></span>
                </div>
                <p className="review-text">
                    "They made tenant documentation quick and compliant. I just provided basic info, and Kodwill managed the agreements, IDs, and even deposit records perfectly."
                </p>
            </div>
          </SwiperSlide>
        </Swiper>
      </section>
    </>
  );
};

export default TenantReview;