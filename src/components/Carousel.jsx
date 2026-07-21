import React from 'react'

const Carousel = () => {
  return (
   <section class="row">
    <div class="col-md-12">
      <div class="carousel slide" data-bs-ride="carousel" id="MC">
        {/* <!-- division containing images   --> */}
         <div class="carousel-inner">
          {/* <!-- div with image 1  --> */}
           <div class="carousel-item active text-center"> <img src="images/cr1.jpeg" alt="cr1" width="40%" class="bag"/></div>
           {/* <!-- div with image 2  --> */}
            <div class="carousel-item text-center"><img src="images/add.jpeg" alt="add1" width="40%" class="bag" /></div>
            {/* <!-- div with image 3  --> */}
             <div class="carousel-item text-center"><img src="images/cr3.jpeg" alt="cr3" width="40%" class="bag"/></div>
             {/* <!-- div with image 4  --> */}
              <div class="carousel-item text-center"><img src="images/cr4.jpg" alt="cr4" width="40%" class="bag"/></div>
         </div>
         {/* <!-- previous control icon  --> */}
          <a href="#MC" class="carousel-control-prev" data-bs-slide="prev">
            <span class="carousel-control-prev-icon bg-danger"></span>
          </a>
          {/* <!-- next control icon  --> */}
           <a href="#MC" class="carousel-control-next" data-bs-slide="next">
            <spam class="carousel-control-next-icon bg-warning"></spam>
           </a>
      </div>
    </div>
    </section>
  )
}

export default Carousel