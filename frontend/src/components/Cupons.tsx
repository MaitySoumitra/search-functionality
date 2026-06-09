import { useEffect, useState } from "react"
import type{ CuponsType } from "../types/productType"

export const Cupons = () => {
    const [cupons, setCupons]=useState<CuponsType[]>()

    const cuponsData=async()=>{
        const response=await fetch("http://localhost:3000/api/cupons")
        const data= await response.json()
        setCupons(data.cupons)
    }
    useEffect(()=>{
        cuponsData()
    }, [cupons])
  return (
    <div>
        {cupons?.map((cupon)=>(
            <div key={cupon.code}>
                <p>{cupon.code}</p>
            </div>
        ))}
    </div>
  )
}
