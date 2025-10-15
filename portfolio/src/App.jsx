import Navbar from "./components/Navbar";
import Home from "./components/Home";
import About from "./components/About";
import Works from "./components/Works";
import Certifications from "./components/Certifications";
import Clients from "./components/Clients";
import Services from "./components/Services";
import Projects from "./components/Projects";
import Contact from "./components/Contact";






function App() {
  return (
    <>
      <Navbar />
      <Home/>
      <About/>
      <Works/>
      <Certifications/>
      <Clients/>
      <Services/>
      <Projects/>
      <Contact/>
    </>
  );
}

export default App;
