import { BrowserRouter } from "react-router-dom";
import {Contact, Profile, Achievement, Experience, Education, Hero, Navbar, Tech, Project, StarsCanvas, Content, Footer } from "./components";

// Set this to true to show the "Coming Soon" page
const showComingSoon = false;

const App = () => {

  return (
    <div>
      <BrowserRouter>
        {showComingSoon ? (
          <div className='coming-soon-container'>
            <h1>Coming Soon!</h1>
            <p>Our site is currently under development. Stay tuned!</p>
          </div>
        ) : (
          <div className='relative z-0 bg-primary'>
            <div className='bg-hero-pattern bg-cover bg-no-repeat bg-center'>
              <Navbar />
              <Hero />
            </div>
            <Content />
            <Education />
            <Project />
            <Experience />
            <Achievement />
            <Profile/>
            <Tech />
            <div className='relative z-0'>
              <Contact />
              <StarsCanvas />
            </div>
            <Footer/>
          </div>
        )}
      </BrowserRouter>
    </div>
  );
};

export default App;
