import React from 'react'
import Row from "react-bootstrap/Row";
import Col from "react-bootstrap/Col";
import Button from 'react-bootstrap/Button';
import Card from 'react-bootstrap/Card';

function Projects() {

  const myProjects=[
    {title:"Student Management",description:"abc",Image:"/projects/project1.jpg"},
    {title:"Employee Management",description:"pqr",Image:"/projects/project2.jpg"},
    {title:"Work Management",description:"xyz",Image:"/projects/project3.jpg"},
    {title:"Portfolio Management",description:"Abc",Image:"/projects/profile.jpg"}
  ]
  return (
    <div id='project'>
      <h3 className=' m-5 text-center text-primary-emphasis'>My works</h3>
        <Row className='m-5'>
        {
          myProjects.map((project)=>(
            <Col className='mb-3'>
              <Card style={{ width: '18rem' }}>
                <Card.Img variant="top" src={project.Image} height={'200px'} />
                  <Card.Body>
                    <Card.Title>
                      {project.title}
                    </Card.Title>
                    <Card.Text>
                      {project.description}
                    </Card.Text>
                    <Button variant="primary">Go somewhere</Button>
                  </Card.Body>
                </Card>
            </Col>
    ))
        }
        </Row>
    </div>
    )
}

export default Projects