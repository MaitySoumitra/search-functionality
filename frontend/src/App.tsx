import { useEffect, useState } from "react"
import {useSearchParams} from 'react-router-dom'

interface Product {
    name: String,
    category: String,
    brand: String,
    price: Number
}
function App() {
    const [products, setProducts] = useState<Product[]>([])
    const [input, setInput]=useState("")
    const [searchParams, setSearchParams] =useSearchParams()
     const search=searchParams.get("search")|| ""
     const brand=searchParams.get("brand")|| ""
     const category=searchParams.get("category")|| ""
    const getData = async () => {
        try {
            const response = await fetch(
                `http://localhost:5000/api/products?search=${search}&brand=${brand}&category=${category}`
            );
            console.log("status:", response.status);
            const data = await response.json();

            setProducts(data.products);
        } catch (err) {
            console.error("Fetch error:", err);
        }
    };

    useEffect(() => {
        getData();
        setInput(search)
    }, [search, brand, category]);
    const filteredSearch = () => {
        setSearchParams({search:input})
    }


    return (
        <>
            <p>Product search</p>
            <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)} />

            <button onClick={filteredSearch}>Search</button>
            <label>
                <input 
                type="checkbox" 
                checked={brand==="Apple"}
                onChange={()=>{
                    setSearchParams({search, brand:"Apple", category})
                }}
                />
                Apple
            </label>
            <label>
                <input 
                type="checkbox" 
                checked={brand==="Samsung"}
                onChange={()=>{
                    setSearchParams({search, brand:"Samsung", category})
                }}
                />
                Samsung
            </label>
             <label>
                <input 
                type="checkbox" 
                checked={brand==="Nothing"}
                onChange={()=>{
                    setSearchParams({search, brand:"Nothing", category})
                }}
                />
                Nothing
            </label>
            {products.map((product) => (
                <div>{product.name}</div>
            ))}
        </>
    )
}

export default App