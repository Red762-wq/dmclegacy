import React from 'react'

const Navbar = () => {
  return (
        <section class="row">
      <div class="col-md-12">
         <nav  class="navbar  navbar-expand-md bg-dark  ">
            {/* <!-- brand  --> */}
             <a href="/" class="navbar-brand"><h1 class="text-danger"><b>DMC Legacy's</b></h1></a>
            {/* <!-- button --> */}
             <button class="navbar-toggler" data-bs-toggle="collapse" data-bs-target="#navbarcollapse">
               <span class="navbar-toggler-icon"></span>
             </button>
             {/* <!-- division containing links  --> */}
              <div class="collapse navbar-collapse" id="navbarcollapse">
                 {/* <!-- left links  --> */}
                  <div class="navbar-nav">
                     <a href="/" class="nav-link">🏠</a>
                     <a href="/signup"  class="nav-link text-light">SignUp</a>
                     <a href="/signin" class="nav-link text-light">SignIn</a>
                     <a href="/add" class="nav-link text-light"> ➕Product</a>
                     <a href="/get" class="nav-link text-light">🛍️Get</a>
                     <a href="/Videos" class="nav-link text-light">📹videos</a>
                     {/* <a href="" class="nav-link"></a> */}
                  </div>
              </div>
         </nav>
      </div>
    </section>  
  )
}

export default Navbar