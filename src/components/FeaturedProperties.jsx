import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination } from "swiper/modules";
import FeaturedPropertyCard from "./FeaturedPropertyCard";
import data from "../data/featuredProperties.json";

const FeaturedProperties = () => {
  return (
    <section className="featured-section">
      <h2 className="section-title">Featured Properties</h2>
      <p className="section-subtitle">Based on your view history</p>

      <Swiper modules={[Pagination]} spaceBetween={30} slidesPerView={4} pagination={{ clickable: true }} breakpoints={{
          1200: { slidesPerView: 4 },900: { slidesPerView: 3 },600: { slidesPerView: 2 },0: { slidesPerView: 1 } }}>
        {data.map((item, index) => (
          <SwiperSlide key={index}>
            <FeaturedPropertyCard item={item} />
          </SwiperSlide>
        ))}
      </Swiper>
    </section>
  );
};

export default FeaturedProperties;
