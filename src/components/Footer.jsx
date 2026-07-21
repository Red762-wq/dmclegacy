import React from 'react'

const Footer = () => {
  return (
    <div>
            <section class="row bg-dark text-light">
        <div class="col-md-4 ">
            <h2 class="text-center">About DMC</h2>
            <p class="text-danger">Licensed weapon company founded by Sir Red to help sevarians protect themselves from danger.We also provide shooting lessons to intrested parties, and teach on gun maintainance and handling.</p>
        </div>
    <div class="col-md-4">
        <h2>Contact us on</h2>
        <input type="email" placeholder=" 📧Enter Your Email" class="form-control"/><br/>
        <textarea placeholder="Comment" class="form-control"></textarea><br/>
        <input type="submit" value="💬Message Us" class="btn bg-success"/>
    </div>
        <div class="col-md-4 text-center image-center">
            <h2 > Find Us On </h2><br/>
            <a  href="https://instagram.com"><img src="images/in.png" alt="ig"/></a>
            <a href="https://facebook.com"><img src="images/fb.png" alt="fb"/></a>
            <a href="https://x.com"><img src="images/x.png" alt=""/></a>
            <p class="text-center"><strong>Follow us in all social platforms for regural up dates and all our services.</strong></p>
        </div>
    </section>
    <footer className="bg-dark p-4 text-center">
        <b className="text-light">Developed by Red E.©;2026. All Right Reserved </b>
    </footer>
    </div>
  )
}

export default Footer