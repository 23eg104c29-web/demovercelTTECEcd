import { useState } from "react"
import axios from "axios"

function Register (){
  const[data,setData] = useState(
    {
      username:"",
      email:"",
      password:""
    }
  )
  const changeName = (e)=>{
    setData({...data,[e.target.name]:e.target.value})
  }
  const submit = async () =>{
    try{
      const res = await axios.post("http://localhost:8080/reg",data)
      alert(res.data)
    }
    catch(xyz){
      alert(xyz.response.data)
    }

  }
  return(
    <br>
    <h1> Hello World </h1>
    <input onChange={changeName} name="username" placeholder="Enter your name" /> <br />
    <input onChange={changeName} name="email" placeholder="Enter email" /> <br />
    <input onChange={changeName} name="password" placeholder="Enter password" />
    <button onClick={submit}> register </button>


    </br>
  )

}
export default Register;