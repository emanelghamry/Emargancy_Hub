import React from 'react'
import style from "./Navbar/Navbar.module.css"
export default function Navbar() {
  return (
   <div className="container-fluid bg-danger-subtle py-3">
  <div className="row align-items-center">

    <div className="col-md-8">
      <div className="d-flex align-items-center gap-1 px-5">
        <i className="fa-solid fa-triangle-exclamation fs-1 text-danger"></i>
        <span className="fs-5 fw-bolder">
          EmergencyHub
        </span>
      </div>
    </div>

    <div className="col-md-4 text-end ">
      <button
        type="button"
        className="btn btn-light bg-danger-subtle me-2 border-0"
      >
        Login
      </button>

      <button
        type="button"
        className="btn btn-danger"
      >
        Get Started
      </button>
    </div>

  </div>
</div>
  )
}
