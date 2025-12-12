import React from 'react'
import style from './Home.module.css'
import smile from '../../assets/smile.png'

export default function Home() {

  return (
    <>
      <div className={`container-fluit ${style['main-bg']}  `}>

        <div className="dev d-flex flex-column justify-content-center align-items-center">
          <div className="image-holder w-25 m-auto">
            <img src={smile} alt="smile_man" className='img-fluit' />
          </div>
          <h2 className={`text-white text-uppercase fw-bolder fs-1`}>
            start Framework
            <span><i className="fa-solid fa-star text-white"></i></span>
            </h2>
         
          <p className="text-white">Graphic Artist - Web Designer - Illustrator</p>
        </div>

      </div>
    </>
  )
}
