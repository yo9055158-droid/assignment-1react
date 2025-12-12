import React from 'react'
import style from './Apout.module.css'
export default function Apout() {
  return (
    <>
      <div className={`container-fluit ${style['main-bg']}  `}>

        <div className="dev d-flex flex-column justify-content-center align-items-center">

          <h2 className={`text-white text-uppercase fw-bolder fs-1 mb-4`}>
            about component
            <span><i className="fa-solid fa-star text-white"></i></span>
            </h2>

          <div className="row">
            <div className="col-md-6">
              <div className="dev">
                <p className='text-white'>
                  Freelancer is a free bootstrap theme created by Route. The download includes the complete source files including HTML, CSS, and JavaScript as well as optional SASS stylesheets for easy customization.</p>
              </div>
            </div>
            <div className="col-md-6">
              <div className="dev">
                <p className='text-white'>
                  Freelancer is a free bootstrap theme created by Route. The download includes the complete source files including HTML, CSS, and JavaScript as well as optional SASS stylesheets for easy customization.</p>
              </div>
            </div>
          </div>
        </div>

      </div>
    </>
  )
}
