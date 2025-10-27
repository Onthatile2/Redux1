import { INCREASE_COUNT,
    DECREASE_COUNT,
     RESET, FETCH_PRODUCTS} 
     from './actions';

     
     
   export default  function AppReducer(state, action){
       switch (action.type) {
           case INCREASE_COUNT:
               // copy everything from state, inside change the counter to increase.
               return{...state, counter: state.counter++};
       

               case  DECREASE_COUNT:
               // copy everything from state, inside change the counter to decrease.
               return{...state, counter: state.counter--};
       
               case    RESET:
               // copy everything from state, reset counter to 0
               return{...state, counter: 0};
          

               case   FETCH_PRODUCTS:
               // copy everything from state, reset counter to 0
               return{...state, products: action.payload};
           default:
               return state;
       }
     }