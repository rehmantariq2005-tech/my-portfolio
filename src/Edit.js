import axios from 'axios';
import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router'

const Edit = () => {
    const {id} = useParams();
    const[data,setdata] = useState({
      name : "",
      description : "",
      status :"",
      price :""
    })

    useEffect(()=>{
      axios.get(`http://localhost:3210/editpost/${id}`)
      .then((res)=>setdata(res.data))
      .catch((err)=>{
        console.log(err)
      })
    }, [id])

    const handleChange = (e) => {
      setdata({
        ...data, [e.target.name] : e.target.value
      })
    }
    const handleUpdate = () => {
      axios.put(`http://localhost:3210/updatepost/${id}`, data)
      .then(()=>{
        alert("data Updated")
      })
      .catch((err)=>
        console.log(err)
      )
      //console.log("data Updated")
    }
  return (
    <>
      <div style={{ padding: '20px' }}>
                <h3> Post Name :</h3>
                <input type='text' name='name' value={data.name} onChange={handleChange}></input>
                <h3> Post Description :</h3>
                <input type='text' name='description' value={data.description} onChange={handleChange}></input>
                <h3> Post Status :</h3>
                <input type='text' name='status' value={data.status} onChange={handleChange}></input>
                <h3> Post Price :</h3>
                <input type='text' name='price' value={data.price} onChange={handleChange}></input>
                <br></br>
                <button style={{
                    backgroundColor: 'green', color: 'white', border: 'none'
                    , borderRadius: '10px', padding: '10px 20px', fontWeight: '900', margin: '20px'
                }}
                    onClick={handleUpdate}>Update</button>
            </div>
    </>
  )
}
export default Edit