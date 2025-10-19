// import './App.css';
// import  './index.css';
import Header from './components/Header';
import Section from './components/Section';
import Service from './components/Service';
import About from './components/About';
import Footer from './components/Footer';
import AboutUs from './components/AboutUs';

function App() {
  return (
    <div className="App">
      {/* <h1 className='text-red-400 bg-slate-700'>pavan</h1>
            <h1 className=' ' style={{color:'red'}}>pavan</h1> */}

      <Header/>
      <Section/>
      <Service/>
      <About/>
      <AboutUs/>
      <Footer/>
      {/* <header className="App-header">
        <img src={logo} className="App-logo" alt="logo" />
        <p>
          Edit <code>src/App.js</code> and save to reload.
        </p>
        <a
          className="App-link"
          href="https://reactjs.org"
          target="_blank"
          rel="noopener noreferrer"
        >
          Learn React
        </a>
      </header> */}
    </div>
  );
}

export default App;
