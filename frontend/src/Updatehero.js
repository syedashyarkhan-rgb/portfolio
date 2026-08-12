import Axios from 'axios';
import React, { useEffect, useState } from 'react'
import { useParams } from "react-router-dom";

export default function Updatehero() {
     const [src,setSrc]=useState([]);
     const [title,SetTitle]=useState("");
     const [para,setPara]=useState("");
     const [icon1,setIcon1]=useState("");
     const [location,setLocation]=useState("");
     const [icon2,setIcon2]=useState("");
     const [email,setEmail]=useState("")
     const [icon3,setIcon3]=useState("")
     const [phone,setPhone]=useState("")
     const [icon4,setIcon4]=useState("")
     const [link,setLink]=useState("")


  const { id } = useParams();


  useEffect(()=>{
      Axios.get("https://portfolio-backend-five-ochre.vercel.app/mhero/"+id,
                 {
        headers: {
            Authorization: localStorage.getItem("token")
        }
    })
      .then(res=> {
          setSrc(res.data.src)
          SetTitle(res.data.title)
          setPara(res.data.para)
          setIcon1(res.data.icon1)
          setLocation(res.data.location)
          setIcon2(res.data.icon2)
          setEmail(res.data.email)
          setIcon3(res.data.icon3)
          setPhone(res.data.phone)
          setIcon4(res.data.icon4)
          setLink(res.data.link)
      })  
      },[id])




//     Axios.post("https://website-course-j357.vercel.app/updatehero", data, {
//       headers: {
//         Authorization: "Bearer " + localStorage.getItem("token")
//       }
//     })

const add=(e)=>{
        
        e.preventDefault()
        
        const data = new FormData();
         data.append("id", id)
        data.append("pic",src[0]);
        data.append("title",title);
        data.append("para",para);
        data.append("icon1",icon1);
        data.append("location",location);
        data.append("icon2",icon2);
        data.append("email",email);
        data.append("icon3",icon3);
        data.append("phone",phone);
        data.append("icon4",icon4);
        data.append("link",link);
       
        
     Axios.post("https://portfolio-backend-five-ochre.vercel.app/uhero",data,
                 {
        headers: {
            Authorization: localStorage.getItem("token")
        }
    })
        .then(response => {console.log(response.data)})
        .catch(err => {console.log(err)});
    }
    
  return (
    <>
     <table>
                  <tbody>
                    <tr>
                        <th><label>SRC: </label></th><td><input type="file"  onChange={(e)=>{setSrc(e.target.files)}} /></td>
                    </tr>
                    <tr>
                        <th><label>TITLE: </label></th><td><input type="text" value={title} onChange={(e)=>{SetTitle(e.target.value)}} /></td>
                    </tr>
                    <tr>
                        <th><label> PARA: </label></th><td><input type="text" value={para} onChange={(e)=>{setPara(e.target.value)}} /></td>
                    </tr>
                    <tr>
                        <th><label> ICON: </label></th><td><input type="text" value={icon1} onChange={(e)=>{setIcon1(e.target.value)}} /></td>
                    </tr>

                      <tr>
                        <th><label> LOCATION: </label></th><td><input type="text" value={location} onChange={(e)=>{setLocation(e.target.value)}} /></td>
                    </tr>
                    
                     <tr>
                        <th><label> ICON: </label></th><td><input type="text"value={icon2}  onChange={(e)=>{setIcon2(e.target.value)}} /></td>
                    </tr>
                     <tr>
                        <th><label> EMAIL: </label></th><td><input type="text" value={email}  onChange={(e)=>{setEmail(e.target.value)}} /></td>
                    </tr>
                     <tr>
                        <th><label> ICON: </label></th><td><input type="text" value={icon3}  onChange={(e)=>{setIcon3(e.target.value)}} /></td>
                    </tr>
                     <tr>
                        <th><label> PHONE: </label></th><td><input type="text" value={phone} onChange={(e)=>{setPhone(e.target.value)}} /></td>
                    </tr>
                     <tr>
                        <th><label> ICON: </label></th><td><input type="text" value={icon4} onChange={(e)=>{setIcon4(e.target.value)}} /></td>
                    </tr>
                     <tr>
                        <th><label> LINK: </label></th><td><input type="text" value={link} onChange={(e)=>{setLink(e.target.value)}} /></td>
                    </tr>

                  </tbody>
                 
                </table>
                 {/* <input type="submit" value="Add Record" /> */}
                 <button onClick={add} style={{width:"130px",height:"40px", color:"white",backgroundColor:"blueviolet", cursor:"pointer"}}> Add Course </button>
    </>
  )
}
