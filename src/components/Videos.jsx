import React from 'react'
import {useState} from 'react'

const Videos = () => {
  return (
    <div className='container mt-5'>
        {/* section 1  */}
        <h1>war machines</h1>
        <section className="row">
        <div className="col-md-4 mb-4"><iframe width="560" height="315" src="https://www.youtube.com/embed/uLSSrRfpiYI?si=i08PfD0YRk_NG-YU" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe></div>
        <div className="col-md-4 mb-4"><iframe width="560" height="315" src="https://www.youtube.com/embed/ZfojVjvaOGo?si=hiemfU_9lVCB-1jX" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe></div>
        <div className="col-md-4 mb-4"><iframe width="560" height="315" src="https://www.youtube.com/embed/oSZ6NGC_OhQ?si=uuof52AN6AYL8nRy" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe></div>
        </section>

    </div>
  )
}

export default Videos