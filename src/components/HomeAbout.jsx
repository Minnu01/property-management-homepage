import homeImage from '../assets/luxury-home.jpg'
import { Container, Row, Col, Image, Button } from 'react-bootstrap';


const HomeAbout = () => {
  return (
    <>
    <section>
        <Container fluid className="my-5 about-content-container">
            <Row className="d-flex align-items-center justify-content-center"> 
                
                <Col md={6} className="p-0 pe-md-5 about-col1"> 
                <Image src={homeImage} fluid alt="Happy family" className="w-100 rounded-5 col1-img" />
                </Col>

                <Col md={5} className="my-auto ps-md-5 about-col2">
                    
                    <h1 className="mb-3">
                        Kodwil is a Property Management & Rental company in California
                    </h1>
                    <p className="mb-0">
                        At Kodwill Enterprises, we make property ownership effortless. Based in
                        California, we specialize in end-to-end property management — from finding
                        verified tenants to handling documentation, rent collection, and property
                        maintenance.
                    </p>
                    <p className="mb-4">
                        Our mission is simple: to help property owners protect their investments while
                        ensuring tenants enjoy a safe, comfortable living experience.
                    </p>
                    <Button className="mt-3 border-0 home-btn">
                        Know More →
                    </Button>
                </Col>
            </Row>
        </Container>
    </section>
    </>
  )
}

export default HomeAbout;