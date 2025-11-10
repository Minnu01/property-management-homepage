import { IoIosArrowRoundForward } from "react-icons/io";

const ServiceCard = ({ service }) => {

  return (

  <div className='card-wrapper'>
    <div className='card-image' style={{backgroundImage: `url(${service.image})`}}>
      </div>
          <div className='arrow-btn'><IoIosArrowRoundForward size={40} className='m-auto text-center'/></div>
        <div className='card-text'>
          <h5>{service.title}</h5>
      </div>
    </div>

  );

};



export default ServiceCard;