import React from 'react'
import { useNavigate } from 'react-router-dom'
import { navbarStyles } from "../assets/dummyStyles"
import { useState } from 'react'
import { useUser, useAuth, Show } from "@clerk/react"


const Navbar = ({ logoSrc = null, siteName = "Tech Quiz Master", rightContent = null, onNavigate = null }) => {


  const [mobileOpen, setMobileOpen] = useState(false)
  const { isSignedIn } = useUser()
  const { getToken } = useAuth()

  const navigate = useNavigate()
  const handleNavigate = (href) => {
    setMobileOpen(false)
    if (onNavigate) return onNavigate(href)
    try {
      navigate(href)
    } catch (error) {
      window.location.href = href;
    }
  }

  return (
    <nav className={navbarStyles.nav}>
      <div className={navbarStyles.container}>
        <div className={navbarStyles.homeButton}>
          <button type='button' onClick={() => handleNavigate("/dashboard")} className={navbarStyles.homeButton}>
            <div className={navbarStyles.logoWrapper}>
              <img src={logoSrc || "https://cdn-icons-png.flaticon.com/128/5806/5806364.png"} alt={`${siteName} logo`} className={navbarStyles.logoImg} />
            </div>

            <div className={navbarStyles.siteNameWrapper}>
              <span className={navbarStyles.siteName}>
                {siteName}
              </span>
              <span className={navbarStyles.siteSubtitle}>Learning Platform</span>
            </div>
          </button>

          <Show when="signed-in">
            <div>{navbarStyles.desktopCenterContainer}</div>
            <div className={navbarStyles.desktopCenterInner}>
              <button onClick={()=>handleNavigate("/dashboard")} className={navbarStyles.dashboardButton}>

                
              </button>
            </div>
          </Show>
        </div>
      </div>
    </nav>
  )
}

export default Navbar