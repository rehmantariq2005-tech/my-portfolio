import axios from 'axios';
import { useEffect, useState } from 'react';
import Button from 'react-bootstrap/Button';
import Card from 'react-bootstrap/Card';

const Apidata = () => {
    const[data,setData] =  useState([])
    useEffect(()=>{
    axios.get("http://localhost:3210/getallapi")
    .then((res)=>setData(res.data))
    .catch((err)=>{
        console.log(err)
    })
})
    return (
        <>
        { 
        data.map((item)=>{
            return<>
            <Card style={{ width: '18rem'}}>
            <Card.Img variant="top" src={item.image} />
            <Card.Body>
                <Card.Title>{item.title}</Card.Title>
                <Card.Text> 

                {item.description}
                </Card.Text>
                <Button variant="primary">Go Somewhere</Button>
                </Card.Body>    
            </Card>
            </>
        })
    }
        </>
    )
}
export default Apidata;