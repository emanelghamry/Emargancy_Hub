import React from 'react'
import heroimage from "../../../assets/heroimage.jpg"
import style from "./HeroSection.module.css"
import FeatureCard from "../../ui/FeatureCard"
export default function HeroSection() {
  const features = [

    {
      icon: "fa-solid fa-bolt",
      title: "Real-Time Reporting",
      description:
        "Report emergencies instantly with one-click access from anywhere, anytime."
    },
    {
      icon: "fa-solid fa-location-dot",
      title: "Live Incident Tracking",
      description:
        "Track emergency response teams in real-time with GPS location updates."
    },
    {
      icon: "fa-solid fa-users",
      title: "Smart Dispatch System",
      description:
        "AI-powered assignment of the nearest available emergency responders."
    },
    {
      icon: "fa-solid fa-map-location-dot",
      title: "Interactive Maps",
      description:
        "Visualize all incidents and response teams on an interactive map interface."
    },
    {
      icon: "fa-regular fa-bell",
      title: "Emergency Notifications",
      description:
        "Receive instant alerts and updates about incident status and responses."
    },
    {
      icon: "fa-solid fa-chart-column",
      title: "Analytics Dashboard",
      description:
        "Comprehensive insights and analytics for emergency management teams."
    }
  ];
  const steps = [
    {
      number: "01",
      title: "Report Incident",
      desc: "Citizens report emergencies through our easy-to-use platform with location and details."
    },
    {
      number: "02",
      title: "Dispatch Response",
      desc: "Our system automatically alerts and dispatches the nearest responders."
    },
    {
      number: "03",
      title: "Track Progress",
      desc: "Monitor response status and receive real-time updates until resolution."
    }
  ];
  const Make = [
    {
      number: "12,543",
      title: "Total Reports"
    },
    {
      number: "247",
      title: "Active Cases"
    },
    {
      number: "8.5 min",
      title: "Avg Response Time"
    },
    {
      number: "11,890",
      title: "Resolved Incidents"
    },

  ]
  return (
    <div className={` ${style.bge} container-fluid py-5 `}>
      <div className="row align-items-center">

        <div className="col-md-5 ms-5 gap-4">
          <h1 className={` ${style.heroTitle}  fw-bold `}>
            Smart Emergency
            <br />
            Response <span className="text-danger">When Seconds</span>
            <br />
            <span className="text-danger">Matter</span>
          </h1>

          <p className={` ${style.herodesc} mt-4 fw-normal lh-5 fs-4 fw-normal`}>
            Connect with emergency responders and volunteers instantly.
            Report incidents, track response status, and save lives with
            our intelligent emergency management system.
          </p>

          <div className="mt-5">
            <button className="btn btn-danger me-3 px-4 py-2">
              Report Emergency
            </button>

            <button className="btn btn-light border px-4 py-2">
              Login
            </button>
          </div>
        </div>

        <div className="col-md-6">
          <img
            src={heroimage}
            alt="Hero"
            className={` ${style.image} rounded-4 shadow  ms-5 `}
          />
        </div>

      </div>
      <div>
        <div className={` ${style.mar} text-center  `}>
          <h1>Powerful Features for Emergency Management</h1>
          <p className=' fw-normal fs-5'>Everything you need to report, track, and manage emergencies effectively</p>
        </div>
        <section className="py-5">
          <div className="container">
            <div className="row g-4">

              {features.map((item, index) => (
                <div className="col-md-4" key={index}>
                  <FeatureCard
                    icon={item.icon}
                    title={item.title}
                    description={item.description}
                  />
                </div>
              ))}

            </div>
          </div>
        </section>
        <section>
          <div className={`${style.mar} text-center mb-4`}>
            <h1>How It Works</h1>
            <p className="fw-normal fs-5 mb-2">
              Simple, fast, and effective emergency reporting in three steps
            </p>
          </div>
          <div className="d-flex justify-content-center gap-1 mt-5  container">
            {steps.map((step) => (
              <div
                key={step.number}
                className="d-flex flex-column align-items-center text-center W-75"

              >
                <div
                  className={`${style.card} d-flex justify-content-center align-items-center mb-3 text-light`}
                >
                  {step.number}
                </div>

                <h3>{step.title}</h3>
                <p className={`${style.textcolor} w-75 `}>{step.desc}</p>
              </div>
            ))}
          </div>
        </section>
        <section>
          <div className={`${style.mar} text-center`}>
            <h1>Making a Real Impact</h1>
            <p className="fw-normal fs-5 mb-2">
              Real-time statistics from our emergency management platform
            </p>
          </div>
          <div className="row g-3 mt-5 ms-5 text-center d-flex justify-content-center align-items-center  container">
            {Make.map((make, index) => (
              <div key={index} className="col-3">
                <div className="card text-danger d-flex justify-content-center align-items-center p-4 text-center rounded-4">
                  <h3>{make.number}</h3>
                  <h5>{make.title}</h5>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div >
    </div >
  )
}
