import React from 'react'
import "./App.css"
import logo from "../src/assets/img/logo2.png"
import tele2 from "../src/assets/img/tele2.png"
import katta from "../src/assets/img/kattta.png"


function App() {
  return (
    <div className='container'>
      <nav>
        <img src={logo} alt="Logo" />
        <button>Request Beta Access</button>
      </nav>
      <header>
        <div className="ong">
          <h1>A <span>super solution <br /></span> for you <span>business.</span></h1>
          <p>Our marketing and sales automations <br /> help you scale your outreach to get <br /> more leads for your company.</p>
          <button>Request Beta Access</button>
        </div>

        <div className="chap">
          <img src={tele2} alt="Logo" />
          <div className='chapich'>

            <h1>2K+</h1>
            <p>COMPANIES</p>

            <h1>8</h1>
            <p>LANGUAGES</p>

            <h1>1.2M</h1>
            <p>LEADS</p>

          </div>
        </div>
      </header>

      <div className='katta'>
        <img src={katta} alt="" />
      </div>

      <footer>
        <img src={logo} alt="" />
        <p>Copyright-Suite</p>
        <div>
          <a href="https://facebook.com" target="_blank">
            <i className="fab fa-facebook"></i>
          </a>
          <a href="https://twitter.com" target="_blank">
            <i className="fab fa-twitter"></i>
          </a>
          <a href="https://linkedin.com" target="_blank">
            <i className="fab fa-linkedin"></i>
          </a>
        </div>
      </footer>

    </div>
  )
}

export default App
