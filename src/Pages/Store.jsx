import { createContext, useReducer,useEffect } from "react"


export let Storecontext = createContext()

function Store ({children}){

    let initialState ={
        userInfo:JSON.parse(localStorage.getItem("Hospital_Data")) || []
    }



function display(state,action){
    console.log("action values" , action);


    return {
    userInfo: [...state.userInfo, action]
  }

}

const [state,dispatch] =  useReducer(display,initialState)


useEffect(()=>{
    localStorage.setItem("Hospital_Data",JSON.stringify(state.userInfo))
},[state])


return(
    <>
    <Storecontext.Provider value={{dispatch,userData:state.userInfo}}>
        {children}
    </Storecontext.Provider>

    </>   
)
}
export default Store