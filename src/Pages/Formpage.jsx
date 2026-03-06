import React, { useContext } from 'react'
import '../CSS/Formpage.css'
import { useState } from 'react'
import { Storecontext } from './Store'

function Formpage() {
    let {dispatch,userData} = useContext(Storecontext)
  const [item,setItem]=useState({
    name:'',
    age:'',
    mobile:'',
    disease:''
  })

  function hello(e){
    let {name,value}=e.target
    setItem({...item,[name]:value})
  }
function addTodata(){

  if(!item.name || !item.age || !item.mobile || !item.disease){
    alert("Please fill all fields");
    return;
  }
 
  dispatch(item);

  setItem({
    name:'',
    age:'',
    mobile:'',
    disease:''
  });
}
  function removeItem(){

  }

  function editData(){

  }
  console.log("user data value",userData);
  return (
    <div className='main'>
      <div className='container'>
        <h1 className='header'>Hospital Management System</h1>
        <br />
      <input type="text" placeholder='Name' name='name' onChange={hello}  />
      <br />
      <input type="text" placeholder='Age' name='age'  onChange={hello}  />
      <br />
      <input type="text" placeholder='Mobile' name='mobile'  onChange={hello} />
      <br />
      <input type="text" placeholder='Disease' name='disease' onChange={hello} />
      <br />
      <button style={{backgroundColor:'green'}} onClick={addTodata}>Save Patient</button>
      <br />
      <br />

      <input type="text" placeholder='Search Patient....' />
      <table>
        <thead>
        <tr>
          <th>Name</th>
          <th>Age</th>
          <th>Mobile</th>
          <th>Disease</th>
          <th>Actions</th>
        </tr>
        </thead>
        <tbody>
          {userData?.map((li,index)=>(
             <tr key={index}> 
               <td>{li.name}</td>
              <td>{li.age}</td>
              <td>{li.mobile}</td>
              <td>{li.disease}</td>
              <td>
                <button className='btn1' onClick={()=>editData(index)}>Edit</button>
                <br />
                <br />
                <button className='btn1' onClick={()=>removeItem(index)}>Delete</button>
                </td>
            </tr>
          ))} 
         </tbody>
      </table>
      </div>
    </div>
  )
}

export default Formpage
