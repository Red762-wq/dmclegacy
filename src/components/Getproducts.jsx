import {useState,useEffect} from 'react'
import { useNavigate} from 'react-router-dom'
import axios from 'axios'
import Carousel from './Carousel';
const Getproducts=()=>{
    let navigate = useNavigate();
        // declare the state  
    const [loading, setLoading] = useState("")
    const [products, setProducts] = useState([])
    const [error, setError] = useState("") 

        // function to getp 
    const Getproducts = async () =>{
        setLoading("please wait...")
        try{
            const response= await axios.get("https://kiarie.alwaysdata.net/api/getproducts")
            setProducts(response.data)
            setLoading("")
        }catch(error){
         setError(error.message)
         setLoading("")   
        }
    }

    // call function 
    useEffect(()=>{

        Getproducts()
    },[])
    // log to see if we have products 
    console.log(products);
    // image path 
    const imagepath="https://kiarie.alwaysdata.net/static/images/"
    return(
        <div className='row container-fluid justify-content-center'>
            {/* carousel goes here  */}
            <Carousel/>
            <h1 className="text-info text-center">war machines</h1>
            {/* map the Products  */}
            {products.map(singleproduct=>(

                <div className="col-md-3 text-center mb-4 ">
                <div className='card shadow p-2 bg-warning width=70% height=70%'>
                    {/* image goes here  */}
                    <img src={imagepath + singleproduct.product_photo} alt=""height={400} />
                    <div className="card-body">
                    <h5 className='text-primary'>{singleproduct.product_name}</h5>
                    <p >{singleproduct.product_description.slice(0,30)}...</p>
                    <b>Ksh {singleproduct.product_cost}</b><br />
                    <span class='badge bg-success'>{singleproduct.product_category}</span><p></p>
                    <button class='btn btn-info w-100'onClick={()=>navigate("/mpesa",{state:{singleproduct}})}>Pay now</button><br />
                    </div>
                </div>
            </div>
            ))}
            </div>
    )
}
export default Getproducts