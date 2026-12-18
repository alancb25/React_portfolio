import React from 'react';
import Container from 'react-bootstrap/esm/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import profile from '../assets/profile.jpg';
import About from './About';
import '../App.css';



function Home() {
  return (
    <>
    <Container id='home'>
        <Row className="mt-5">
          <Col className="d-flex flex-column justify-content-center align-items-center">
            <h1 className='text-primary'>Alan C B</h1>
            <h4 className='text-muted'><span className='text-success'>Python</span>  Full Stack Developer</h4>
            <About/>
            <button class="btn btn-primary px-5">Contact Me</button>
          </Col>
          <Col className="d-flex flex-column justify-content-center align-items-center">
            <img src={profile}alt=""className="border rounded-circle"width={"300"}height={"300"} id='profile'/>
          </Col>
        </Row>
      </Container>
    

    </>
  )
}

export default Home