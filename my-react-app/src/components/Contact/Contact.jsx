import React from 'react'
import style from './Contact.module.css'

export default function Contact() {
  return (
    <>
      <div className={`container ${style['padding']}`}>
         <h2 className={`d-flex justify-content-center align-items-cente  text-uppercase fw-bolder fs-1 my-5 ${style['color']} ${style['bg_h2']}`}>
          conatct section
          <span><i className="fa-solid fa-star"></i></span>
          </h2>
        <div className="form w-50 m-auto">
          <input _ngcontent-qjc-c16="" id="userName" type="text" placeholder="userName" name="userName" className="form-control border-0 border-bottom py-3 position-relative ng-pristine ng-valid ng-touched mb-3"></input>
          <input _ngcontent-qjc-c16="" id="userAge" type="text" placeholder="userAge" name="userAge" className="form-control border-0 border-bottom py-3 position-relative ng-pristine ng-valid ng-touched mb-3"></input>
          <input _ngcontent-qjc-c16="" id="userEmail" type="text" placeholder="userEmail" name="userEmail" className="form-control border-0 border-bottom py-3 position-relative ng-pristine ng-valid ng-touched mb-3"></input>
          <input _ngcontent-qjc-c16="" id="userPassword" type="text" placeholder="userPassword" name="userPassword" className="form-control border-0 border-bottom py-3 position-relative ng-pristine ng-valid ng-touched"></input>
        </div>
      </div>
    </>
  )
}
