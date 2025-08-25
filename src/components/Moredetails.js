import React from 'react'
import { useState , useEffect } from 'react';
import { useParams } from "react-router-dom";

const Moredetails = () => {

    const [datas,setdatas] = useState([]);
    const {id} = useParams();

    const getdata = () => {
        fetch(`https://www.themealdb.com/api/json/v1/1/search.php?f=a`)
          .then(res => {
            return res.json();
          })
          .then(data => {
            // console.log("Single data:", data); 
            // setdatas(data.meals[0]); 
             if (data.meals) {
          const smeal = data.meals.find(m => m.idMeal === id);
          setdatas(smeal);
             }
          })
      };
    
      useEffect(() => {
        getdata();
      }, []);

  return (
    <>
    
    <div className='body'>
        <div className='moredata'>
            <h1 >{datas.strMeal}</h1>
               <p> <b>Instructions :</b> <br></br>{datas.strInstructions} </p>
                <b>Videos : </b> <a href = {datas.strYoutube} target="_blank" 
  rel="noopener noreferrer">{datas.strMeal} </a>
        </div>
    </div>
    
    </>
  )
}

export default Moredetails