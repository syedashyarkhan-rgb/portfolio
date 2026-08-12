import  Axios  from 'axios';
import React, { useState } from 'react'

export default function Addabout() {
      const [src,setSrc]=useState([]);
    const [title,SetTitle]=useState("");
    const [para,setPara]=useState("");
    const [title1,setTitle1]=useState("");
    const [phone,setPhone]=useState("");
    const [title2,setTitle2]=useState("");
    const [adress,setAdress]=useState("")
    const [title3,setTitle3]=useState("")
    const [nationality,setNationality]=useState("")
    const [title4,setTitle4]=useState("")
    const [email,setEmail]=useState("")
    const [button,setButton]=useState("")

    const add=(e)=>{
        
        e.preventDefault()
        
        const data = new FormData();
        data.append("pic",src[0]);
        data.append("title",title);
        data.append("para",para);
        data.append("title1",title1);
        data.append("phone",phone);
        data.append("title2",title2);
        data.append("adress",adress);
        data.append("title3",title3);
        data.append("nationality",nationality);
        data.append("title4",title4);
        data.append("email",email);
        data.append("button",button);
       
        
     Axios.post("https://portfolio-backend-five-ochre.vercel.app/addabout",data,
         {
        headers: {
            Authorization: localStorage.getItem("token")
        }
    }
     )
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
                        <th><label> TITLE: </label></th><td><input type="text" value={title1} onChange={(e)=>{setTitle1(e.target.value)}} /></td>
                    </tr>

                      <tr>
                        <th><label> NUMBER: </label></th><td><input type="text" value={phone} onChange={(e)=>{setPhone(e.target.value)}} /></td>
                    </tr>
                    
                     <tr>
                        <th><label> TITLE: </label></th><td><input type="text"value={title2}  onChange={(e)=>{setTitle2(e.target.value)}} /></td>
                    </tr>
                     <tr>
                        <th><label> ADRESS: </label></th><td><input type="text" value={adress}  onChange={(e)=>{setAdress(e.target.value)}} /></td>
                    </tr>
                     <tr>
                        <th><label> TITLE: </label></th><td><input type="text" value={title3}  onChange={(e)=>{setTitle3(e.target.value)}} /></td>
                    </tr>
                     <tr>
                        <th><label> NATIONALITY: </label></th><td><input type="text" value={nationality} onChange={(e)=>{setNationality(e.target.value)}} /></td>
                    </tr>
                     <tr>
                        <th><label> TITLE4: </label></th><td><input type="text" value={title4} onChange={(e)=>{setTitle4(e.target.value)}} /></td>
                    </tr>
                     <tr>
                        <th><label> EMAIL: </label></th><td><input type="text" value={email} onChange={(e)=>{setEmail(e.target.value)}} /></td>
                    </tr>
                     <tr>
                        <th><label> BUTTON: </label></th><td><input type="text" value={button} onChange={(e)=>{setButton(e.target.value)}} /></td>
                    </tr>

                  </tbody>
                 
                </table>
                 {/* <input type="submit" value="Add Record" /> */}
                 <button onClick={add} style={{width:"130px",height:"40px", color:"white",backgroundColor:"blueviolet", cursor:"pointer"}}> Add Course </button>
  </>
  )
}
