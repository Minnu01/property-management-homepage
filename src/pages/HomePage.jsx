import ServiceCard from '../components/ServiceCard'
import services from '../management-services.json';
import TenantManagement from '../components/TenantManagement.jsx';
import MaintenanceServices from '../components/MaintenanceServices.jsx';
import FeaturedProperties from '../components/FeaturedProperties.jsx';
import HomeAbout from '../components/HomeAbout.jsx';
import TenantReview from '../components/TenantReview.jsx';

const HomePage = () => {
  return (
    <>
    <main>
        {/* Banner Section */}
        <section className='banner d-flex justify-content-center align-items-center text-center'>
            <h1 className='text-light'>Your Property Managed like it's our own</h1>
        </section>

        {/* Account Section */}
            <section className='account-section'>
                <div className='container my-1'>
                    <div className='row align-items-center'>
                        <div className='col-md-8 text-center text-md-start'>
                            <h2>End-to-End Property Management Services</h2>
                            <p>Complete care for your property, from tenants to maintenance</p>
                        </div>
                        <div className='col-md-4 d-flex justify-content-center justify-content-md-end mt-3 mt-md-0'>
                            <button className='btn'>Sign in or create an account →</button>
                        </div>
                    </div>
                </div>
        </section>


      {/* Services Section */}

        <section className="services-section text-center py-5 px-2">
            <h2 className="fw-bold mb-4">We Help You With</h2>
                <div className="services-row">
                    {services.map((item, index) => (
                        <div key={index} className=''>
                            <div className='service-wrapper'>
                            <ServiceCard service={item} />
                            </div>
                        </div>
                    ))}

                </div>

        </section>  

        <TenantManagement />
        <MaintenanceServices/>
        <FeaturedProperties/>
        <HomeAbout/>
        
        {/*Get in touch*/}

        <section className='gt-section'>
            <div className='text-center'>
                <h2>Got a Property to be Management?</h2>
                <p>Our expert team is ready to assist you.</p> 
                <button className='rounded-pill border-0'>Get in Touch</button>
            </div>
        </section>

        <TenantReview/>

    </main>
    </>
  )
}

export default HomePage
