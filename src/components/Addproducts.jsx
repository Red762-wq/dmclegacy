import {useState} from 'react'
import axios from 'axios'
const Addproducts=()=>{
    // declare the state 
    const [productname , setProductName] = useState("")
    const [productcategory , setProductCategory] = useState("")
    const [Productdescription , setProductDescription] = useState("")
    const [productcost , setProductcost] = useState("")
    const [productphoto , setProductPhoto] = useState("")

     // declare the states for posting data 
    const [loading,setLoading] = useState ("")
    const [success,setSuccess] = useState ("")
    const [error,setError] = useState ("")   

    // function to handlesubmit 
    const handlesubmit = async (e) =>{
          e.preventDefault()
          setLoading("please wait..")
        //   create empty envelop 
        const formdata = new FormData()
        formdata.append("product_name",productname)
        formdata.append("product_description",Productdescription)
        formdata.append("product_cost",productcost)
        formdata.append("product_category",productcategory )
        formdata.append("product_photo",productphoto)
        try{
            const response = await axios.post("https://kiarie.alwaysdata.net/api/addproduct",formdata)
            setSuccess(response.data.message)
            setLoading("")
        }catch(error){
            setError(error.message)
            setLoading("")
        }
    }
   


    return(
        <div className="row justify-content-center mt-5">
        <div className="col-md-6 card shadow p-5">
            <h1 className="text-secondary">Upload Products</h1>
            {/* bind the states here  */}
                <h3 className="text-warninng">{loading}</h3>
                <h3 className="text-success">{success}</h3>
                <h3 className="text-danger">{error}</h3>
            <form onSubmit={handlesubmit}>
              <input type="text" className="form-control" placeholder="Enter Product Name" required onChange={(e)=>setProductName(e.target.value)} /><br /> 
              <input type="text" className="form-control" placeholder="Enter Product Category" required  onChange={(e)=>setProductCategory(e.target.value)} /> <br /> 
              <textarea className="form-control" placeholder="Describe your Product" required onChange={(e)=>setProductDescription(e.target.value)}  ></textarea> <br />
              <input type="text" className="form-control" placeholder="Enter product Cost" required  onChange={(e)=>setProductcost(e.target.value)} /> <br /> 
              <h6 className="text-center">Browse/Upload Product Image</h6>
              <input type="file" className="form-control"  required accept='image/*' onChange={(e)=>setProductPhoto(e.target.files[0])} /><br />
              <div className="text-center"><input type="submit" className="btn btn-primary " value="Upload Product" /> </div> 
            </form>
        </div>
        </div>
    )
}
export default Addproducts