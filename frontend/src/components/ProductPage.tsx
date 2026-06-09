import { useEffect, useState } from "react"
import type { Product } from "../types/productType"
import { useSearchParams } from "react-router-dom"

export const ProductPage = () => {
  const [products, setProducts] = useState<Product[]>([])
  const [input, setInput] = useState("")
  const [searchParams, setSearchParams] = useSearchParams()
  const search = searchParams.get("search") || ""
  const category = searchParams.get('category') || ""
  const brand = searchParams.get('brand')||""
  const brands = ["Apple", "Samsung", "Nothing"]
  const getData = async () => {
    const response = await fetch(`http://localhost:5000/api/products?search=${search}&category=${category}&brand=${brand}`)
    const data = await response.json()
    setProducts(data.products)
  }
  useEffect(() => {
    getData()
  }, [search, brand, category])
  return (
    <div className="max-w-[1440px] mx-auto px-10">
      <input type="text" value={input} onChange={(e) => setInput(e.target.value)} className="p-2 border" />
      <div className="p-2">

        <label className="">
          {brands.map((item) => (
            <>
            <input
              type="checkbox"
              checked={item === brand}
              onChange={()=>{
                setSearchParams({
                  search,
                  brand: brand===item? "": item,
                  category
                })
              }}
            />
            <p>{item}</p>
            </>
          ))}
        </label>

      </div>
      <div className="grid grid-cols-3 gap-10">
        {products.map((product) => (
          <div key={product.name} className="p-4 border shadow-md rounded-md">
            <p>{product.name}</p>
            <p>Brand:{product.brand} </p>
            <p>Category:{product.category} </p>
            <p>Rs: {product.price}/pcs</p>
            <button onClick={() => console.log("add to cart")} className="p-3 bg-green-200 border rounded-md">Add</button>
          </div>
        ))
        }

      </div>
    </div>
  )
}
