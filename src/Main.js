import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { Link } from 'react-router'

const Main = () => {
    const [formdata, setformdata] = useState({
        name: "",
        description: "",
        status: "",
        price: ""
    })
    const [data, setdata] = useState([])
    const handleChange = (e) => {
        setformdata({
            ...formdata, [e.target.name]: e.target.value
        })
        // console.log(formdata)
    }
    const handleSubmit = (e) => {
        try {
            e.preventDefault();
            axios.post("http://localhost:3210/addpost", formdata, {
                header: { "Content-Type": "application/json" }
            })
            console.log("data added")
        } catch (error) {
            console.log("data not added", error)
        }
    }

    useEffect(() => {
        axios.get("http://localhost:3210/getpost/")
            .then((res) => setdata(res.data))
            .catch((err) => console.log(err))
    })

    const handleDelete = (id) => {
        try{
            axios.delete(`http://localhost:3210/deletepost/${id}`)
            alert("data deleted")
        }catch(err){
            console.log("not deleted", err)
        }
    }
    return (
        <>
            <div style={{ padding: '20px', textAlign: 'center', backgroundColor: '#fffc57f6' }}>
                <h3>Enter Post Name :</h3>
                <input type='text' name='name' value={formdata.name} onChange={handleChange}></input>
                <h3>Enter Post Description :</h3>
                <input type='text' name='description' value={formdata.description} onChange={handleChange}></input>
                <h3>Enter Post Status :</h3>
                <input type='text' name='status' value={formdata.status} onChange={handleChange}></input>
                <h3>Enter Post Price :</h3>
                <input type='text' name='price' value={formdata.price} onChange={handleChange}></input>
                <br></br>
                <button style={{
                    backgroundColor: 'green', color: 'white', border: 'none'
                    , borderRadius: '10px', padding: '10px 20px', fontWeight: '900', margin: '20px'
                }}
                    onClick={handleSubmit}>SUBMIT</button>
            </div>
            {
                data.map((item) => {
                    return <>
                        <div style={{
                            margin: '20px', padding: '10px', background: '#ebebeb',
                            borderRadius: '10px', boxShadow: '10px 10px 10px gray'
                        }}>
                            <h3>{item.name} - {item.description}</h3>
                           <p>Status-{item.status}</p>
                           <p>Price-{item.price}</p>
                           
                            <button style={{
                                backgroundColor: 'red', color: 'white', border: 'none'
                                , borderRadius: '10px', padding: '10px 20px', fontWeight: '900', margin: '5px'
                            }}
                                onClick={() => handleDelete(item._id)}>Delete</button>

                            <Link to={`/edit/${item._id}`}><button style={{
                                backgroundColor: 'lightblue', color: 'black', border: 'none'
                                , borderRadius: '10px', padding: '10px 20px', fontWeight: '900', margin: '5px'
                            }}
                            >Update Information</button></Link>
                        </div>
                    </>
                })
            }
        </>
    )
}

export default Main