// var createError = require('http-errors');

var express = require('express');
var cors = require("cors");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const verifyToken = require("./middleware/verifyToken");
const isAdmin = require("./middleware/isAdmin");
require("dotenv").config();

var fileUpload = require("express-fileupload");
var path = require("path");
var mongoose = require("mongoose");
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("Connected to DB"))
  .catch((err) => console.log(err));



var app = express();

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(fileUpload());

 


const hero = new mongoose.Schema({
  src:String,
  title:String,
  para:String,
  icon1:String,
  location:String,
  icon2:String,
  email:String,
  icon3:String,
  phone:String,
  icon4:String,
  link:String
},{collection: "hero"});

const Heros = mongoose.model("hero",hero);


app.post("/addhero", verifyToken, isAdmin,(req,res)=>{
  // console.log(req.body);
  console.log("Itls Working");
   
  var targetpic = req.files.pic;
  var pic = targetpic.name;
  var title = req.body.title;
  var para = req.body.para;
  var icon1 = req.body.icon1;
  var location = req.body.location;
  var icon2 = req.body.icon2;
  var email = req.body.email;
  var icon3 = req.body.icon3;
  var phone = req.body.phone;
  var icon4 = req.body.icon4;
  var link = req.body.link;
  
  
  const Mainpic = path.join(__dirname,"../frontend","public","img",pic);

  targetpic.mv(Mainpic,(err)=>{
    if(err)
      console.log(err);
  
  })


 const user = new Heros({src:pic,title:title,para:para,icon1:icon1,location:location,icon2:icon2,email:email,icon3:icon3,phone:phone,icon4:icon4,link:link});

  user.save()
  .then(() => {
    res.json({ message: "Job added successfully to the database" });
  })
  .catch((err) => {
    res.status(400).json(err);
  });


});

/////////////////////////////////////add about ///////////////////////////////

const Aboutschema = new mongoose.Schema({
  src:String,
  title:String,
  para:String,
  title1:String,
  phone:String,
  title2:String,
  adress:String,
  title3:String,
  nationality:String,
  title4:String,
  email:String,
  button:String
},{collection: "about"});

const About = mongoose.model("about",Aboutschema);


app.post("/addabout", verifyToken, isAdmin,(req,res)=>{
  // console.log(req.body);
  console.log("Itls Working");
   
 var targetpic = req.files.pic;
  var pic = targetpic.name;
  var title = req.body.title;
  var para = req.body.para;

  var title1 = req.body.title1;
  var phone = req.body.phone;
  var title2 = req.body.title2;
  var adress = req.body.adress;
  var title3 = req.body.title3;
  var nationality = req.body.nationality;
  var title4 = req.body.title4;
  var email = req.body.email;
  var button = req.body.button;
  
  
  const Mainpic = path.join(__dirname,"../frontend","public","img",pic);

  targetpic.mv(Mainpic,(err)=>{
    if(err)
      console.log(err);
  
  })


 const user = new About({src:pic,title:title,para:para,title1:title1,phone:phone,title2:title2,adress:adress,title3:title3,nationality:nationality,title4:title4,email:email,button:button});

  user.save()
  .then(() => {
    res.json({ message: "Job added successfully to the database" });
  })
  .catch((err) => {
    res.status(400).json(err);
  });


});

///////////////////////////////////////////ADD EDUCATION////////////////////////////////////////////

const Educationschema = new mongoose.Schema({
  company:String,
  number:String,
  title1:String,
  para:String,
 
},{collection: "education"});

const Education = mongoose.model("education",Educationschema);


app.post("/addeducation", verifyToken, isAdmin,(req,res)=>{
  // console.log(req.body);
  console.log("Itls Working");
   

  var company = req.body.company;
  var number = req.body.number;

  var title1 = req.body.title1;
  var para = req.body.para;
 const user = new Education({company:company,number:number,title1:title1,para:para});

  user.save()
  .then(() => {
    res.json({ message: "Job added successfully to the database" });
  })
  .catch((err) => {
    res.status(400).json(err);
  });


});

/////////////////////////////////////////add experience ///////////////////////////////////////

const Experienceschema = new mongoose.Schema({
  company:String,
  number:String,
  title1:String,
  para:String,
  
},{collection: "experience"});

const Experience = mongoose.model("experience",Experienceschema);


app.post("/addexperience", verifyToken, isAdmin,(req,res)=>{
  // console.log(req.body);
  console.log("Itls Working");
   

  var company = req.body.company;
  var number = req.body.number;

  var title1 = req.body.title1;
  var para = req.body.para;
  
 
  

 const user = new Experience({company:company,number:number,title1:title1,para:para});

  user.save()
  .then(() => {
    res.json({ message: "Job added successfully to the database" });
  })
  .catch((err) => {
    res.status(400).json(err);
  });


});

////////////////////////////////////////////addservice ////////////////////////////


const Serviceschema = new mongoose.Schema({
  icon1:String,
  title1:String,
  para1:String,
  name1:String,
  name2:String,
  name3:String,
  
},{collection: "service"});

const Service = mongoose.model("service",Serviceschema);


app.post("/addservice", verifyToken, isAdmin,(req,res)=>{
  // console.log(req.body);
  console.log("Itls Working");
   

  var icon1 = req.body.icon1;
  var title1 = req.body.title1;
  var para1 = req.body.para1;
  var name1 = req.body.name1;
  var name2 = req.body.name2;
  var name3 = req.body.name3;
  
 const user = new Service({icon1:icon1,title1:title1,para1:para1,name1:name1,name2:name2,name3:name3});

  user.save()
  .then(() => {
    res.json({ message: "Job added successfully to the database" });
  })
  .catch((err) => {
    res.status(400).json(err);
  });


});

// ///////////////////////////////////////add portfolio /////////////////////////////////////////


const Portfolioschema = new mongoose.Schema({
  title:String,
  name:String,
  src:String,
  icon:String,
  link:String
  
  
},{collection: "portfolio"});

const Portfolio = mongoose.model("portfolio",Portfolioschema);


app.post("/addportfolio", verifyToken, isAdmin,(req,res)=>{
  // console.log(req.body);
  console.log("Itls Working");
   

  var title = req.body.title;
  var name = req.body.name;
   var targetpic = req.files.pic;
  var pic = targetpic.name;
  var link = req.body.link;
  var icon = req.body.icon;
  
  
 const Mainpic = path.join(__dirname,"../frontend","public","img",pic);

  targetpic.mv(Mainpic,(err)=>{
    if(err)
      console.log(err);
  
  })

  

 const user = new Portfolio({title:title,name:name,src:pic,link:link,icon:icon});

  user.save()
  .then(() => {
    res.json({ message: "Job added successfully to the database" });
  })
  .catch((err) => {
    res.status(400).json(err);
  });


});

///////////////////////////////get api /////////////////////////////////////
// ////////////////////////////////////Hero ////////////////////////////////

app.get("/hero",async(req,res)=>{
  //const user = new User({name: "Asad",age:21,contact:"3242342"});

  const AllHero = await Heros.find({});
  res.send({status: "OK",data:AllHero});
  
});

//////////////////////////////////delete ///////////////////////////////////////
app.delete("/delhero/:ind", verifyToken, isAdmin, async(req,res)=>{
  const id=req.params.ind;
  console.log(id);
  
  await Heros.deleteOne({ _id: id })
});

///////////////////////////////////Update ///////////////////////////////////////
app.get("/mhero/:id", verifyToken, isAdmin, async(req,res)=>{
  const _id=req.params.id;
  const singlehero= await Heros.findOne({ _id})
  
  console.log("Edit Page"+singlehero);
  res.send(singlehero);
  // res.send({status: "OK",data:singleHero});

  
});

app.post("/uhero", verifyToken, isAdmin, async(req,res)=>{

  
  var _id = req.body.id;
  var targetpic = req.files.pic;
  var pic = targetpic.name;
  var title = req.body.title;
  var para = req.body.para;
  var icon1 = req.body.icon1;
  var location = req.body.location;
  var icon2 = req.body.icon2;
  var email = req.body.email;
  var icon3 = req.body.icon3;
  var phone = req.body.phone;
  var icon4 = req.body.icon4;
  var link = req.body.link;
  
  
  const Mainpic = path.join(__dirname,"../frontend","public","img",pic);

  targetpic.mv(Mainpic,(err)=>{
    if(err)
      console.log(err);
  
  })


      
    const updatedUser = await Heros.findByIdAndUpdate(
            _id, 
            {src: pic, title: title, para:para,icon1:icon1,location:location,icon2:icon2,email:email,icon3:icon3,phone:phone,icon4:icon4,link:link}, 
            { 
                new: true,          // Crucial: returns the freshly updated document
                runValidators: true // Ensures the data adheres to your Mongoose schema rules
            }
        );

 

  
});


///////////////////////////////////End///////////////////////////////////////////

/////////////////////////////////About ///////////////////////////////////////
app.get("/about",async(req,res)=>{
  //const user = new User({name: "Asad",age:21,contact:"3242342"});

  const AllAbout = await About.find({});
  res.send({status: "OK",data:AllAbout});
  
});

////////////////////////////////delete api ///////////////////////////////////////
app.delete("/delabout/:ind", verifyToken, isAdmin, async(req,res)=>{
  const id=req.params.ind;
  console.log(id);
  
  await About.deleteOne({ _id: id })
});

//////////////////////////////update //////////////////////////////////////////
app.get("/mabout/:id", verifyToken, isAdmin, async(req,res)=>{
  const _id=req.params.id;
  const singleabout= await About.findOne({ _id})
  
  console.log("Edit Page"+singleabout);
  res.send(singleabout);
  // res.send({status: "OK",data:singleHero});

  
});

app.post("/uabout", verifyToken, isAdmin, async(req,res)=>{

  
  var _id = req.body.id;
  var targetpic = req.files.pic;
  var pic = targetpic.name;
  var title = req.body.title;
  var para = req.body.para;
  var title1 = req.body.title1;
  var phone = req.body.phone;
  var title2 = req.body.title2;
  var adress = req.body.adress;
  var title3 = req.body.title3;
  var nationality = req.body.nationality;
  var title4 = req.body.title4;
  var email = req.body.email;
  var button = req.body.button;
  
  
  const Mainpic = path.join(__dirname,"../frontend","public","img",pic);

  targetpic.mv(Mainpic,(err)=>{
    if(err)
      console.log(err);
  
  })


      
    const updatedUser = await About.findByIdAndUpdate(
            _id, 
            {src: pic, title: title, para:para,title1:title1,phone:phone,title2:title2,adress:adress,title3:title3,nationality:nationality,title4:title4,email:email,button:button}, 
            { 
                new: true,          // Crucial: returns the freshly updated document
                runValidators: true // Ensures the data adheres to your Mongoose schema rules
            }
        );

 

  
});
///////////////////////////////////End///////////////////////////////////////////

///////////////////////////////////Education ///////////////////////////////////
app.get("/education",async(req,res)=>{
  //const user = new User({name: "Asad",age:21,contact:"3242342"});

  const AllEducation = await Education.find({});
  res.send({status: "OK",data:AllEducation});
  
});
////////////////////////////////////delete /////////////////////////////////
app.delete("/deleducation/:ind", verifyToken, isAdmin, async(req,res)=>{
  const id=req.params.ind;
  console.log(id);
  
  await Education.deleteOne({ _id: id })
});
//////////////////////////////////update ////////////////////////////////
app.get("/meducation/:id", verifyToken, isAdmin, async(req,res)=>{
  const _id=req.params.id;
  const singleeducation= await Education.findOne({ _id})
  
  console.log("Edit Page"+singleeducation);
  res.send(singleeducation);
  // res.send({status: "OK",data:singleHero});

  
});

app.post("/ueducation", verifyToken, isAdmin, async(req,res)=>{

  
  var _id = req.body.id;
   var company = req.body.company;
  var number = req.body.number;
  var title1 = req.body.title1;
  var para = req.body.para;


      
    const updatedUser = await Education.findByIdAndUpdate(
            _id, 
            {company: company, number: number, title1:title1,para:para}, 
            { 
                new: true,          // Crucial: returns the freshly updated document
                runValidators: true // Ensures the data adheres to your Mongoose schema rules
            }
        );

 

  
});

/////////////////////////////////////end ........................../////////
////////////////////////////////////experience ///////////////////////////////

app.get("/experience",async(req,res)=>{
  //const user = new User({name: "Asad",age:21,contact:"3242342"});

  const AllExperience = await Experience.find({});
  res.send({status: "OK",data:AllExperience});
  });
/////////////////////////////////////delete //////////////////////////////
app.delete("/delexperience/:ind", verifyToken, isAdmin, async(req,res)=>{
  const id=req.params.ind;
  console.log(id);
  
  await Experience.deleteOne({ _id: id })
});
/////////////////////////////update //////////////////////////////////////////
app.get("/mexperience/:id", verifyToken, isAdmin, async(req,res)=>{
  const _id=req.params.id;
  const singleexperience= await Experience.findOne({ _id})
  
  console.log("Edit Page"+singleexperience);
  res.send(singleexperience);
  // res.send({status: "OK",data:singleHero});

  
});

app.post("/uexperience", verifyToken, isAdmin, async(req,res)=>{

  
  var _id = req.body.id;
   var company = req.body.company;
  var number = req.body.number;
  var title1 = req.body.title1;
  var para = req.body.para;


      
    const updatedUser = await Experience.findByIdAndUpdate(
            _id, 
            {company: company, number: number, title1:title1,para:para}, 
            { 
                new: true,          // Crucial: returns the freshly updated document
                runValidators: true // Ensures the data adheres to your Mongoose schema rules
            }
        );

 

  
});


///////////////////////////////////end ////////////////////////////////////////

//////////////////////////////////Service ////////////////////////////////////
app.get("/service",async(req,res)=>{
  //const user = new User({name: "Asad",age:21,contact:"3242342"});

  const AllService = await Service.find({});
  res.send({status: "OK",data:AllService});
  });


  ///////////////////////////////delete /////////////////////////////////////
app.delete("/delservice/:ind", verifyToken, isAdmin, async(req,res)=>{
  const id=req.params.ind;
  console.log(id);
  
  await Service.deleteOne({ _id: id })
});

//////////////////////////update //////////////////////////////////////////
app.get("/mservice/:id", verifyToken, isAdmin, async(req,res)=>{
  const _id=req.params.id;
  const singleservice= await Service.findOne({ _id})
  
  console.log("Edit Page"+singleservice);
  res.send(singleservice);
  // res.send({status: "OK",data:singleHero});

  
});

app.post("/uservice", verifyToken, isAdmin, async(req,res)=>{

  
  var _id = req.body.id;
  var icon1 = req.body.icon1;
  var title1 = req.body.title1;
  var para1 = req.body.para1;
  var name1 = req.body.name1;
  var name2 = req.body.name2;
  var name3 = req.body.name3;

      
    const updatedUser = await Service.findByIdAndUpdate(
            _id, 
            {icon1: icon1, title1: title1, para1:para1,name1:name1,name2:name2,name3:name3}, 
            { 
                new: true,          // Crucial: returns the freshly updated document
                runValidators: true // Ensures the data adheres to your Mongoose schema rules
            }
        );

 

  
});


/////////////////////////////////////////////////end //////////////////

//////////////////////////////////////Portfolio////////////////////////
app.get("/portfolio",async(req,res)=>{
  //const user = new User({name: "Asad",age:21,contact:"3242342"});

  const AllPortfolio = await Portfolio.find({});
  res.send({status: "OK",data:AllPortfolio});
  });


////////////////////////////////////delete ///////////////////////////////////
app.delete("/delportfolio/:ind", verifyToken, isAdmin, async(req,res)=>{
  const id=req.params.ind;
  console.log(id);
  
  await Portfolio.deleteOne({ _id: id })
});

/////////////////////////////update ..........///////////////////////////////
app.get("/mportfolio/:id", verifyToken, isAdmin, async(req,res)=>{
  const _id=req.params.id;
  const singlePortfolio= await Portfolio.findOne({ _id})
  
  console.log("Edit Page"+singlePortfolio);
  res.send(singlePortfolio);
  // res.send({status: "OK",data:singleHero});

  
});

app.post("/uportfolio", verifyToken, isAdmin, async(req,res)=>{

  
  var _id = req.body.id;
  var title = req.body.title;
  var name = req.body.name;
   var targetpic = req.files.pic;
  var pic = targetpic.name;
  var link = req.body.link;
  var icon = req.body.icon;
  
  
 const Mainpic = path.join(__dirname,"../frontend","public","img",pic);

  targetpic.mv(Mainpic,(err)=>{
    if(err)
      console.log(err);
  
  })

      
    const updatedUser = await Portfolio.findByIdAndUpdate(
            _id, 
            {title: title, name: name, src:pic,link:link,icon:icon}, 
            { 
                new: true,          // Crucial: returns the freshly updated document
                runValidators: true // Ensures the data adheres to your Mongoose schema rules
            }
        );

 

  
});
////////////////////////////ACCOUNT  ////////////////////////////////////
app.get("/account",async(req,res)=>{
  //const user = new User({name: "Asad",age:21,contact:"3242342"});

  const Allaccount = await AccountModel.find({});
  res.send({status: "OK",data:Allaccount});
  });

////////////////////////////////delete ///////////////////////////////////
app.delete("/delaccount/:ind", verifyToken, isAdmin, async(req,res)=>{
  const id=req.params.ind;
  console.log(id);
  
  await AccountModel.deleteOne({ _id: id })
});

//////////////////////////////////////End/////////////////////////////////




//////////////////////////register ////////////////////////////////////////
const RegisterSchema = new mongoose.Schema({
    name: String,
    email: String,
    password: String,
    role: {
        type: String,
        default: "user"
    }
});


const AccountModel = mongoose.model("accounts", RegisterSchema);

app.post("/userregister", async (req, res) => {

    const { name, email, password } = req.body;

    try {

        const hashPassword = await bcrypt.hash(password, 10);

        const newAccount = new AccountModel({
            name,
            email,
            password: hashPassword
        });

        await newAccount.save();

        res.json({
            success: true,
            message: "Account created successfully"
        });

    } catch (err) {

        console.log(err);

        res.json({
            success: false
        });

    }
});

app.post("/login", async (req, res) => {

    const { name, email, password } = req.body;

    try {

        const account = await AccountModel.findOne({
            name: name,
            email: email
        });

        if (!account) {
            return res.json({
                success: false,
                message: "Invalid Name or Email"
            });
        }

        const match = await bcrypt.compare(
            password,
            account.password
        );

        if (!match) {
            return res.json({
                success: false,
                message: "Wrong Password"
            });
        }

        const token = jwt.sign(
            {
                id: account._id,
                name: account.name,
                email: account.email,
                role: account.role
            },
            process.env.JWT_SECRET,
            {
                expiresIn: "1d"
            }
        );

        res.json({
            success: true,
            message: "Login successful",
            token: token,
            role: account.role
        });

    } catch (error) {

        console.log(error);

        res.json({
            success: false
        });

    }
});




// app.post("/login", async (req, res) => {

//     const { name, email, password } = req.body;

//     try {

//         const account = await AccountModel.findOne({
//             name: name,
//             email: email
//         });

//         if (!account) {

//             return res.json({
//                 success: false,
//                 message: "Invalid Name or Email"
//             });

//         }

//         const match = await bcrypt.compare(
//             password,
//             account.password
//         );

//         if (!match) {

//             return res.json({
//                 success: false,
//                 message: "Wrong Password"
//             });

//         }

//         res.json({
//             success: true,
//             message: "Login successful"
//         });

//     } catch (error) {

//         console.log(error);

//         res.json({
//             success: false
//         });

//     }
// });





module.exports = app;
