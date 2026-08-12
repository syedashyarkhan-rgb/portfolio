import Axios from 'axios';
import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'

export default function UpdateService() {

    const [icon1, setIcon1] = useState("");
    const [title1, setTitle1] = useState("");
    const [para1, setPara1] = useState("");
    const [name1, setName1] = useState("");
    const [name2, setName2] = useState("");
    const [name3, setName3] = useState("");
    const { id } = useParams();


    useEffect(() => {
        Axios.get("https://portfolio-backend-five-ochre.vercel.app/mservice/" + id,
                 {
        headers: {
            Authorization: localStorage.getItem("token")
        }
    })
            .then(res => {
                setIcon1(res.data.icon1)
                setTitle1(res.data.title1)
                setPara1(res.data.para1)
                setName1(res.data.name1)
                setName2(res.data.name2)
                setName3(res.data.name3)

            })
    }, [id])

    const add = (e) => {

        e.preventDefault()

        const data = new FormData();
        data.append("id", id)
        data.append("icon1", icon1);
        data.append("title1", title1);
        data.append("para1", para1);
        data.append("name1", name1);
        data.append("name2", name2);
        data.append("name3", name3);


        Axios.post("https://portfolio-backend-five-ochre.vercel.app/uservice", data,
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
                        <th><label>ICON: </label></th><td><input type="text" value={icon1}  onChange={(e)=>{setIcon1(e.target.value)}} /></td>
                    </tr>
                    <tr>
                        <th><label>TITLE: </label></th><td><input type="text" value={title1} onChange={(e)=>{setTitle1(e.target.value)}} /></td>
                    </tr>
                    <tr>
                        <th><label> PARAGRAPH: </label></th><td><input type="text" value={para1} onChange={(e)=>{setPara1(e.target.value)}} /></td>
                    </tr>
                    <tr>
                        <th><label> NAME: </label></th><td><input type="text" value={name1} onChange={(e)=>{setName1(e.target.value)}} /></td>
                    </tr>

                      <tr>
                        <th><label>  NAME: </label></th><td><input type="text" value={name2} onChange={(e)=>{setName2(e.target.value)}} /></td>
                    </tr>
                    
                     <tr>
                        <th><label> NAME: </label></th><td><input type="text"value={name3}  onChange={(e)=>{setName3(e.target.value)}} /></td>
                    </tr>


                  </tbody>
                 
                </table>
                 {/* <input type="submit" value="Add Record" /> */}
                 <button onClick={add} style={{width:"130px",height:"40px", color:"white",backgroundColor:"blueviolet", cursor:"pointer"}}> Add Course </button>
        </>
    )
}
