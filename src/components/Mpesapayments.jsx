import axios from 'axios'
import {useState} from 'react'
import { useLocation } from "react-router-dom"
const Mpesapayments=()=>{
    const{singleproduct}=useLocation().state||{}
    // image path goes here 
    const imagepath="https://kiarie.alwaysdata.net/static/images/"    
    const [phone,setPhone] = useState("")    
    const [loading, setLoading] = useState("")
    const [success, setSuccess] = useState([])
    const [error, setError] = useState("") 
    
    // function to handelesubmit 
    const handelesubmit = async(e)=>{
        e.preventDefault()
        setLoading("Please wait...")
        const formdata = new FormData()
        formdata.append("phone",phone)
        formdata.append("amount",singleproduct.product_cost)
        try {
            const response = await axios.post("https://kiarie.alwaysdata.net/api/mpesa_payments",formdata)
            setSuccess(response.data.message)
            setLoading("")
        } catch (error) {
            setLoading("")
            setError("Something went wrong")
            
        }
    


    }

    return(    
        <div className="row justify-content-center mt-5">
            <div className=" col-md-6 card shadow text-center">
            {/* image goes here  */}
                <img src={imagepath + singleproduct.product_photo} alt=""height={400} />
                <div className="card-body">
                <h5 className='text-primary'>{singleproduct.product_name}</h5>
                <p>{singleproduct.product_description}</p>
                <b>Ksh {singleproduct.product_cost}</b><br />
                <span  class='badge bg-success'>{singleproduct.product_category}</span>
                <h3 className="text-warninng">{loading}</h3>
                <h3 className="text-success">{success}</h3>
                <h3 className="text-danger">{error}</h3>         

                <form onSubmit={handelesubmit}> 
                    <input type="tel" className="form-control" placeholder=" ☎️Enter phone 254XXXXXXXXX" onChange={(e)=>setPhone(e.target.value)}/><br />
                    <button className="btn btn-info">make payment</button>
                </form>
                </div>
            </div>

        </div>
    )
}
export default Mpesapayments