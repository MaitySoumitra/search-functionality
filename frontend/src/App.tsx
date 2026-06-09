
import { ProductPage } from "./components/ProductPage"
import { Cupons } from "./components/Cupons"
import { useState } from "react"
function App() {
    const [cart, setCart]=useState(false)
  
   

    return (
        <div className="max-w-[1440px]  gap-6 mx-auto  pt-10">

           
           <ProductPage/>
           {cart &&(
            <div>
                 <Cupons/>
                </div>
           )}
           
        </div>
    )
}

export default App