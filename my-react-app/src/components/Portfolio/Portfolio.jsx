import React, { useState } from 'react'
import img1 from '../../assets/home.png'
import img2 from '../../assets/cake.png'
import img3 from '../../assets/home2.png'
import style from './Portfolio.module.css'

export default function Portfolio() {

  const [selectedImg, setSelectedImg] = useState(null)

  function openImg(img) {
    setSelectedImg(img)
  }

  function closeImg() {
    setSelectedImg(null)
  }

  return (
    <>
      <h2 className={`d-flex justify-content-center align-items-cente  text-uppercase fw-bolder fs-1 my-5 ${style['color']} ${style['bg_h2']}`}>
        portfolio component
        <span><i className="fa-solid fa-star"></i></span>
        </h2>

      <div className="container pb-5">
        <div className="row gy-4">

          {[img1, img2, img3, img1, img2, img3].map((img, index) => (
            <div className="col-md-4" key={index}>
              <div
                className={`${style.img_holder} position-relative overflow-hidden ${style.br}`}
                onClick={() => openImg(img)}
              >
                <img className="d-block w-100" src={img} alt="" />
                <div className={`${style.overlay} text-white fs-1`}>
                  <i className="fa-solid fa-plus"></i>
                </div>
              </div>
            </div>
          ))}

        </div>
      </div>

      
      {selectedImg && (
        <div className={style.modal} onClick={closeImg}>
          <img src={selectedImg} alt="" />
        </div>
      )}
    </>
  )
}
