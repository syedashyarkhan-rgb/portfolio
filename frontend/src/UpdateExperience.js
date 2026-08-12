import  Axios  from 'axios';
import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom';

export default function UpdateExperience() {


    const [company, setCompany] = useState("");
    const [number1, setNumber1] = useState("");
    const [title1, setTitle1] = useState("");
    const [para1, setPara1] = useState("");
    const { id } = useParams();


    useEffect(() => {
        Axios.get("https://portfolio-backend-five-ochre.vercel.app/mexperience/" + id,
                 {
        headers: {
            Authorization: localStorage.getItem("token")
        }
    })
            .then(res => {
                setCompany(res.data.company)
                setNumber1(res.data.number)
                setTitle1(res.data.title1)
                setPara1(res.data.para)

            })
    }, [id])

    const add = (e) => {

        e.preventDefault()

        const data = new FormData();
        data.append("id", id)
        data.append("company", company);
        data.append("number", number1);
        data.append("title1", title1);
        data.append("para", para1);


        Axios.post("https://portfolio-backend-five-ochre.vercel.app/uexperience", data,
                 {
        headers: {
            Authorization: localStorage.getItem("token")
        }
    })
            .then(response => { console.log(response.data) })
            .catch(err => { console.log(err) });
    }
    return (
        <>
     <table>
                  <tbody>
                    <tr>
                        <th><label>COMPANY NAME: </label></th><td><input type="text" value={company}  onChange={(e)=>{setCompany(e.target.value)}} /></td>
                    </tr>
                    <tr>
                        <th><label>NUMBER: </label></th><td><input type="text" value={number1} onChange={(e)=>{setNumber1(e.target.value)}} /></td>
                    </tr>
                    <tr>
                        <th><label> TITLE: </label></th><td><input type="text" value={title1} onChange={(e)=>{setTitle1(e.target.value)}} /></td>
                    </tr>
                    <tr>
                        <th><label> PARAGRAPH: </label></th><td><input type="text" value={para1} onChange={(e)=>{setPara1(e.target.value)}} /></td>
                    </tr>

                   

                  </tbody>
                 
                </table>
                 {/* <input type="submit" value="Add Record" /> */}
                 <button onClick={add} style={{width:"130px",height:"40px", color:"white",backgroundColor:"blueviolet", cursor:"pointer"}}> Add Course </button>
   
        </>
    )
}
