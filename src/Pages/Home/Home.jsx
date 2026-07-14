
import { useState ,useEffect} from "react";
import HomeFPort from "../../Components/HomeFPort/HomeFPort";
import "./Home.css";


export function Home() {
const[Coffee , SetCoffee]=useState([]);


 async function coffeeApi(){
  try{
    const response = await fetch("https://api.sampleapis.com/coffee/hot");
    console.log(response);
    const data = await response.json();
    console.log(data.length);
    return SetCoffee(data);

  }catch(error){
    console.log(error);
  }
}

useEffect(()=>{
coffeeApi();
},[]);

  return (
    <>
    <div className="MaincoffeeCard">
      {Coffee?.map((c)=>(
      <div className="coffeeCard" key={c.id}>
      <img src={c.image || "/Images/dummy.jpg"} alt={c.title} className="coffeeCard_img1"/>
      <h1 className="HomeP">{c.title}</h1>
      <p className="HomeP1">{c.description}</p>
      <ul>{Array.isArray(c.ingredients) &&
       c?.ingredients.map((ingredients , index)=>(<li key={index}>{ingredients}</li>))}</ul>
    </div>
))}



    </div>
    
      <HomeFPort   coffee={Coffee}/>
       </>
  );
}
