import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Navigation } from "swiper/modules";
import { FaMapMarkerAlt, FaHeart, FaBath, FaBed, FaVectorSquare } from "react-icons/fa";
import { HiOutlineHeart } from "react-icons/hi2";

const FeaturedPropertyCard = ({ item }) => {
  return (
    <div className="property-card">
      <div className="property-image">
        
        <div className="tag-row">
          {item.tags.map((tag, index) => (
            <span key={index} className={`tag ${tag === "FEATURED" ? "featured" : ""}`}>
              {tag}
            </span>
          ))}
        </div>
        <button className="heart-btn"><HiOutlineHeart /></button>

        <Swiper 
          modules={[Pagination, Navigation]} pagination={{ clickable: true }} navigation>
          {item.images.map((img, i) => (
            <SwiperSlide key={i}>
              <img src={img} alt={item.title} />
            </SwiperSlide>
          ))}
        </Swiper>
      </div>

      <div className="property-content">
        <h4 className="price">{item.price}</h4>
        <h3 className="title">{item.title}</h3>

        <div className="location">
          <FaMapMarkerAlt />
          <p>{item.address}</p>
        </div>

        <div className="details">
          <span><FaBed /> {item.bed}</span>
          <span><FaBath /> {item.bath}</span>
          <span><FaVectorSquare /> {item.area}</span>
        </div>
      </div>
    </div>
  );
};

export default FeaturedPropertyCard;
