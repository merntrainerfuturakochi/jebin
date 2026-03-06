import React, { useState } from 'react'

function First() {

    const [num,setNum]=useState(0)
    const [colour,setColour]=useState('blue')

    function display(){
        setNum((prev)=>{
            let newNumber=prev+1
            if(newNumber%2==0){
                setColour('green')
            }else{
                setColour('red')
            }

            return newNumber
        })
    }

    console.log("outside a function num value",num);
    


  return (
    <div>
<div style={{width:"250px",height:"250px",backgroundColor:colour,margin:"20px"}}></div>
<h1>{num}</h1>
<button onClick={display}>click</button>
    </div>
  )
}

export default First