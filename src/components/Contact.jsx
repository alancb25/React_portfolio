import React from 'react'
import Row from 'react-bootstrap/esm/Row'
import Col from 'react-bootstrap/esm/Col'
import FloatingLabel from 'react-bootstrap/FloatingLabel';
import Form from 'react-bootstrap/Form';



function Contact() {
  return (
    <>
    <Row className='m-5' id='contact'>
      <Col>
        <h3 className='text-primary-emphasis text-center' >Let's Connect...!</h3>
        <FloatingLabel controlId="name" label="Enter Your Name" className="mb-3">
            <Form.Control type="text" placeholder="..." />
        </FloatingLabel>
        <FloatingLabel controlId="phone" label="Phone" className="mb-3">
            <Form.Control type="text" placeholder="..." />
        </FloatingLabel>
        <FloatingLabel controlId="message" label="Message">
            <Form.Control as="textarea" placeholder="Leave a Message Here..." style={{height:'100px'}}/>
        </FloatingLabel>

      <div className='d-flex justify-content-center align-items-center m-3'>
        <button className='btn btn-primary px-4'>Connect</button>
      </div>
      </Col>
      <Col className='d-flex flex-column justify-content-center align-items-center'>
        <h3 className='text-primary-emphasis text-center'>Get in Touch!</h3>
        <a href="tel:903020XXXX">903020XXXX</a>
        <a href="mailto:abc@gmail.com">abc@gmail.com</a>
        <a href="projects/profile.jpg">Download</a>
      </Col>
    </Row>
    
    </>
  )
}

export default Contact