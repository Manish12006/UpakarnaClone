
import './App.css';
import Home from './Components/frontend/Home.js'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Collections from './Components/frontend/Collections.js';
import CLBangles from './Components/frontend/CLBangles.js';
import CLEarrings from './Components/frontend/CLEarrings.js'
import Cart from './Components/Cart.js';
import { ContextProvider } from './Features/ContextProvider.js';
import Searchcomponent from './Components/Searchcomponent.js';
import Chatbot from './Components/frontend/Chatbot.js';
import PaymentGateway from './Components/frontend/paymentform.js';
import Productpage from './Components/Productpage.js';
import ProductList from './Components/frontend/ProductList.js';
import Temp from "./Components/frontend/temp.js"


function App() {
  return (
    <ContextProvider>
      <Router>
        <div className="App">
          <Routes>
            <Route exact path="/" element={<Home />} />
            <Route exact path="/collections" element={<Collections />} />
            <Route exact path="/collections/bangles" element={<CLBangles />} />
            <Route exact path='/collections/earrings' element={<CLEarrings />} ></Route>
            <Route exact path='/cart' element={<Cart />} ></Route>
            <Route exact path='/searchproduct' element={<Searchcomponent />} ></Route>
            <Route exact path='/chatbot' element={<Chatbot />} ></Route>
            <Route exact path='/payment' element={<PaymentGateway />} ></Route>
            <Route exact path='/product/:id' element={<Productpage />} ></Route>



            <Route exact path='/temp' element={<Temp />} ></Route>
          </Routes>
        </div>
      </Router>
    </ContextProvider>



  );
}

export default App;
