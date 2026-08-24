import {useState,useEffect} from 'react'
import { useNavigate} from 'react-router-dom'
import axios from 'axios'
import Carousel from './Carousel';
const Getproducts=()=>{
    let navigate = useNavigate();
        // declare the state 
    const[visibleCount,setVisibleCount]=useState(8);     
    const[search,setSearch]=useState("")    
    const [loading, setLoading] = useState("")
    const [products, setProducts] = useState([])
    const [error, setError] = useState("") 
    const [category,setCategory]= useState("All")

    const categories =[
        "All",...new Set(products.map((item)=>item.product_category))
    ];




    const filtered_products = products.filter((item)=>{
  const matchesSearch=      
     item.product_name.toLowerCase().includes(search.toLowerCase())||
    item.product_description.toLowerCase().includes(search.toLowerCase());
  const matchesCategory=
     category=="All"||
     item.product_category==category;
     
  return matchesSearch && matchesCategory;   
});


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
            <h1>{loading}</h1>
            <h1>{error}</h1>
            <div className="row justify-content-center mt-3 mb-3">
                <input type="search" className="form-control w-50" placeholder='Search Products...'  onChange={(e)=>setSearch(e.target.value)} />
            </div>


        {/* category  */}
        <div className="text-center mb-4">
            {categories.map((item)=>(
                <button 
                key={item} 
                className='btn btn-outline-success me-2 mb-2' 
                onClick={()=>setCategory(item)}>
                    {item}
                </button>
            ))}
        </div>

            <h3 className="text-center text-info  mb-4"> Selected Category:{categories}</h3>

            {/* map the Products  */}
            {filtered_products.slice(0,visibleCount).map(singleproduct=>(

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
            <div className="text-center mt-3">
                {visibleCount<filtered_products.length&&(
                  <button className='btn btn-danger' onClick={()=> setVisibleCount(visibleCount + 8)}>Load More</button>      
                )}
            </div>
        </div>
    )
}
export default Getproducts