import Button from 'react-bootstrap/Button';
import Form from 'react-bootstrap/Form';
import './Registration.css';
import axiosClient from '../../utils/axiosClient';
import { useState } from 'react';
export default function Signup() {
    const [userDetails,setUserDetails]=useState({
        name:null,
        email:null,
        password:null
    })

    function updateFieldData(fieldName,newValue)
    {
        setUserDetails(prevDetails=>({
            ...prevDetails,
            [fieldName]:newValue
        }))
    }

    async function submitUserDetails()
    {  
       let response=await axiosClient.post('/register',userDetails)
      console.log(response)
    }

  return (
    <div class='d-flex' style={{ height: "100vh" }}>
      <div
        class="signup-left-half w-50"
        style={{ maxHeight: "100%", overflow: "hidden" }}
      >
        <img
          src="/authcover.png"
          alt="authentication cover"
          style={{ width: "100%" }}
        />
      </div>
      <div class="signup-right-half w-50  d-flex align-items-center justify-content-center">
        <div className=' w-75' >
        <h1>SignUp</h1>
        <Form>
            <Form.Group className="mb-3" controlId="formBasicEmail">
           
            <Form.Control type="text" placeholder="Enter name" className='form-field' value={userDetails.name} onChange={(e)=>{updateFieldData('name',e.target.value)}}/>
            
          </Form.Group>

          <Form.Group className="mb-3" controlId="formBasicEmail">
            
            <Form.Control type="email" placeholder="Enter email" className='form-field' value={userDetails.email} onChange={(e)=>{updateFieldData('email',e.target.value)}}/>
            <Form.Text className="text-muted">
              We'll never share your email with anyone else.
            </Form.Text>
          </Form.Group>

          <Form.Group className="mb-3" controlId="formBasicPassword">
            
            <Form.Control type="password" placeholder="Password" className='form-field' value={userDetails.password} onChange={(e)=>{updateFieldData('password',e.target.value)}}/>
          </Form.Group>
         
          <Button variant="primary" type="button" className='w-100'onClick={()=>{submitUserDetails()}}>
            Submit
          </Button>
        </Form>
        <p>Already Registered? <a href="#"style={{textDecoration:'underline'}}>signin</a></p>
        </div>
      </div>
    </div>
  );
}
