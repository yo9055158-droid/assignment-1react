import React from 'react'
import style from './Footer.module.css'

export default function Footer() {
  return (
    <>
      <div className={`container-fluit  ${style['main-bg']} `}>
        <div className={`row w-100 py-5`}>
          <div className="col-md-4">
            <div className="dev d-flex flex-column justify-content-center align-items-center text-white">
              <h3>LOCATION</h3>
            <p>2215 John Daniel Drive</p>
            <p>Clark, MO 65243</p>
            </div>
          </div>

          <div className="col-md-4">
        <div className="dev d-flex flex-column justify-content-center align-items-center text-white">

            <h3>AROUND THE WEB</h3>
            <ul className='d-flex list-unstyled mt-3'>
              <li ><a className="border rounded-circle p-2 d-flex justify-content-center align-items-center text-decoration-none me-2" href=""><i className="fa-brands fa-facebook-f text-white "></i></a></li>
              <li><a className="border rounded-circle p-2 d-flex justify-content-center align-items-center text-decoration-none me-2" href=""><i className="fa-brands fa-twitter text-white "></i></a></li>
              <li><a className="border rounded-circle p-2 d-flex justify-content-center align-items-center text-decoration-none me-2" href=""><i className="fa-brands fa-linkedin-in text-white "></i></a></li>
              <li><a className="border rounded-circle p-2 d-flex justify-content-center align-items-center text-decoration-none" href=""><i className="fa-solid fa-globe text-white"></i></a></li>

            </ul>
            </div>
          </div>

          <div className="col-md-4">
            <div className="dev d-flex flex-column justify-content-center align-items-center text-white">
              <h3>ABOUT FREELANCER</h3>
            <p>Freelance is a free to use, licensed Bootstrap theme created by Route</p>
            
            </div>
          </div>
        </div>

        <div className={`${style['bg-color']} py-3 d-flex justify-content-center align-items-center`}><p className='text-white'>Copyright © Your Website 2021</p></div>
      </div>
    </>
  )
}
