
//Out courier component for dispatchinh all actions to an app
import React, { react, useEffect,useReducer } from 'react'
// We want to make sure dispatcher work when called
import AppContext from './AppContext'
import AppReducer from './AppReducer'
import { INCREASE_COUNT, 
    DECREASE_COUNT, 
    RESET,  
    FETCH_PRODUCTS} 
    from './actions'


function AppState({children}) {
    const initialState = {
    // STATE VARIABLE
        counter: 0,
        products: []
    }
 
    function countUp(){
        dispatch({type: INCREASE_COUNT})
    }

    useEffect(()=>{
        // fetching from API, link from dummny json
        fetch("https://dummyjson.com/products")
        // converting the response to JSON file
        .then((response)=> response.json())
        .then((data)=> 
            // type-send to products, now type has a function
        dispatch({type: FETCH_PRODUCTS, payload: data.products}))
        
// fetching data array must be empty.
    },[])

    // create a dispatcher with a reducer in 2 parameters(state, actions need to be taken)
    // we replace setState with dispatch


    // const-courier
    const [state, dispatch] = useReducer(AppReducer, initialState )


  return (
    // courier's vehicle.
    // it must pass state dispatch it
  
    <AppContext.Provider
    // parsing values
   value={{
    state, dispatch, countUp, 
    counter: state.counter, 
    products: state.products }}
    >
      {children}
     {/* parsing everything as a child */}
    </AppContext.Provider>
  )
}
export default AppState
 