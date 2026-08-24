// import logo from './logo.svg';
import './App.css';
import Addproducts from './components/Addproducts';
import Getproducts from './components/Getproducts';
import Mpesapayments from './components/Mpesapayments';
import Signin from './components/Signin';
import Signup from './components/Signup';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.min.js';
import { BrowserRouter,Route,Routes } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Videos from './components/Videos';
function App() {
  return (
    <BrowserRouter> 
    <div className="App bg-secondary">   
      <div className='bg-warning text-danger text-center'><h1>Welcome to DMC Legacy ⚔️</h1></div>
      {/* navbar goes here  */}
      <Navbar/>
      <header className="App-header">
      <Routes>
          <Route path="/add" element={<Addproducts/>}></Route>
          <Route path="/get" element={<Getproducts/>}></Route>
          <Route path="/mpesa" element={<Mpesapayments/>}></Route>
          <Route path="/signin" element={<Signin/>}></Route>
          <Route path="/signup" element={<Signup/>}></Route>
          <Route path="/videos" element={<Videos/>}></Route>

      </Routes>
      </header>
      {/* footer goes here  */}
      <Footer/>
    </div>
    </BrowserRouter>
  );
}

export default App;
