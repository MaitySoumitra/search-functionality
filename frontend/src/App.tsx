import { useEffect, useState } from "react"
import { useSearchParams } from 'react-router-dom'

interface Product {
    name: string,
    category: string,
    brand: string,
    price: number
}
function App() {
    const [products, setProducts] = useState<Product[]>([])
    const [input, setInput] = useState("")
    const [searchParams, setSearchParams] = useSearchParams()
    const search = searchParams.get("search") || ""
    const brand = searchParams.get("brand") || ""
    const category = searchParams.get("category") || ""
    const brands = ["Apple", "Samsung", "Nothing"];
    const getData = async () => {
        try {
            const response = await fetch(
                `http://localhost:5000/api/products?search=${search}&brand=${brand}&category=${category}`
            );
            console.log("status:", response.status);
            const data = await response.json();
            console.log(data)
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
        setSearchParams({ search: input })
    }


    return (
        <div className="max-w-[1440px] px-20 mx-auto py-10">
           
            <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)} 
                className="p-2 border rounded-md "
                />

            <button onClick={filteredSearch}>Search</button>
            {brands.map((item) => (
                <label className="">
                    <input
                        type="checkbox"
                        checked={item === brand}
                        onChange={() => {
                            setSearchParams({
                                search,
                                brand: brand === item ? "" : item,
                                category
                            })
                        }}
                    />
                    {item}
                </label>
            ))}
            <div className="max-w-[1440px] grid grid-cols-3 gap-6 mx-auto  pt-10">
            {products.map((product) => (
                
                    <div className=" p-4 border shadow-md rounded-lg min-h-2xl">

                        <p>{product.name}</p>
                        <p>brand:{product.brand}</p>
                        <p>brand:{product.category}</p>
                        <p>Rs. {product.price}</p>

                    </div>
               
            ))}
             </div>
        </div>
    )
}

export default App