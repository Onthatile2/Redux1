import React, { useActionState, useContext } from "react";
import App from "../assets/store/AppContext";
import { INCREASE_COUNT, 
    DECREASE_COUNT, 
    RESET  } 
    from '../assets/store/actions'
import AppContext from "../assets/store/AppContext";

    function Button(){
    // Dispatcher
    const {dispatch} = useContext(AppContext)
    
        return(
        <div>
       <button onClick={()=> dispatch ({type: INCREASE_COUNT})}>UP</button>
       <button onClick={()=> dispatch ({type: DECREASE_COUNT})}>DOWN</button>
       <button onClick={()=> dispatch ({type: RESET})}>RESET</button>
       </div>

    )
}
export default Button