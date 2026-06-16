const express=require ("express");
const app=express();
const port=8080;
const mongoose=require("mongoose");
const Listing=require("./models/listing.js");
const path=require("path");


const MONGO_URL="mongodb://127.0.0.1:27017/wonderlust";

main()
    .then(() =>{
        console.log("connected to db");
    }).catch(err => {
        console.log(err);
    })

async function main(){
    mongoose.connect(MONGO_URL);
}


app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));
app.use(express.urlencoded({extended: true}));

//index route
app.get("/listings", async (req, res)=>{
        const allListings = await Listing.find({});
        res.render("./listings/index.ejs", {allListings});
}) ;

//new route
app.get("/listings/new", async(req, res)=>{
    res.render("listings/new.ejs");''
})

//show route
app.get("/listings/:id", async(req, res)=>{
    let {id}=req.params;
    const listing= await Listing.findById(id);
    res.render("./listings/show.ejs", {listing});
})

//create route

app.post("/listings", async (req, res)=>{
    let listing=req.body.listing;
    console.log(listing);
})
app.get("/", (req, res)=>{
    res.send("server is running");
});

app.listen(port, ()=>{
    console.log(`server is running on port: ${port}`);
})
