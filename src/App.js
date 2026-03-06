
// import './App.css';
// import {Routes, Route} from "react-router-dom"

// function App() {
//   return (
//   //   <div className ="App">
//   //     crypto
//   //  </div>
//   <Routes>
//     <Route path = '/' element={<Exchanges/>}/>
//   </Routes>
//   );
// }

// export default App;


// import './App.css';
// import { Routes, Route } from "react-router-dom";
// import Exchanges  from './components/Exchanges';
// import Coin  from './components/Coins';
// import CoinDetails  from './components/CoinDetails';
// function App() {
//   return (
//     <Routes>
//       <Route path='/' element={<Exchanges/>} />
//       <Route path='coin' element={<Coin/>} />
//       <Route path='coinDetails/:id' element={<CoinDetails/>} />
//     </Routes>
//   );
// }

// export default App;
import './App.css';
import './components/Header.jsx'
import { FaEthereum } from "react-icons/fa";
import { Routes, Route, Link } from "react-router-dom";

import Coin from './components/Coins';
import CoinDetails from './components/CoinDetails.jsx';

function App() {
  return (
    <>
      {/* Navigation Bar */}
      <nav>
      <div className="logo">
        <h1>Cryptex Capital</h1>
        <FaEthereum color='orange' size={"35"}/>
      </div>
        <ul>
          <li>
            <Link to="/">Home</Link>
          </li>
          <li>
            <Link to="/coin">Coins</Link>
          </li>
        </ul>
      </nav>

      {/* Routes */}
      <Routes>
        <Route path="/" element={<Exchanges />} />
        <Route path="/coin" element={<Coin />} />
        <Route path='/coins/:id' element={<CoinDetails />} />
        

     
      </Routes>
    </>
  );
}




export default App;