import React from 'react'
import ProgressBar from 'react-bootstrap/ProgressBar';
import Row from 'react-bootstrap/esm/Row';
import Col from 'react-bootstrap/esm/Col';

function Skills() {
  return (
    <>
    <div className='mt-5 mx-5' id='skills'>
      <h3 className='text-primary-emphasis text-center m-3'>My Skills</h3>
      <Row>
          <Col className='d-flex justify-content-center flex-column m-5'>
            <span>HTML</span>
                <ProgressBar now={90} label={`90%`} variant='success' />    
            <span>CSS</span>
                <ProgressBar now={70} label={`70%`} variant='primary' />    
          </Col>   
          <Col className='d-flex justify-content-center flex-column'>
            <span>AI</span>
                <ProgressBar now={50} label={`50%`} variant='warning' />    
            <span>Machine Learning</span>
                <ProgressBar now={30} label={`30%`} variant='danger' />    
          </Col>      
      </Row>
    </div>

    </>
  )
}

export default Skills