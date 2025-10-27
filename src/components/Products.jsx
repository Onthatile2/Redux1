import React from 'react'
import { useContext } from 'react';
import AppContext from '../assets/store/AppContext';

function Products() {


    const { products, dispatch } = useContext(AppContext);


  return (
    <div>
      <div>
      Products
      <ul>
        {products.map((p) => (
          <li key={p.id}>
            {p.title}
           
         
          </li>
        ))}
      </ul>
    </div>
    </div>
  )
}

export default Products