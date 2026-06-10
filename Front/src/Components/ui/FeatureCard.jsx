import React from 'react'

export default function FeatureCard({ icon, title, description }) {
  return (
    <div className="card border-0 shadow-sm p-4 h-100 rounded-4">
      <div
        className="d-flex justify-content-center align-items-center mb-4"
        style={{
          width: "70px",
          height: "70px",
          backgroundColor: "#FEF0F0",
          borderRadius: "20px"
        }}
      >
        <i className={`${icon} text-danger fs-2`}></i>
      </div>

      <h3 className="fw-bold mb-3">{title}</h3>

      <p className="text-secondary fs-5">
        {description}
      </p>
    </div>
  )
  
}
