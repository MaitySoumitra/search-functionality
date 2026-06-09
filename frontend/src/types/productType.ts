export interface Product{
    name: string,
    category: string,
    brand: string,
    price: number
}

export interface CuponsType{
    code:string,
    discount:number,
    expiry: Date
}