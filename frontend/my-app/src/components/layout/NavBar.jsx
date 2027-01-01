import { useState } from 'react';
import '../../index.css';
import quraan from "../../assets/quraan.svg"
import logo from "../../assets/logo.svg"
function NavBar() {
  const [count, setCount] = useState(0);

  return (
    <div className="app-container flex flex-row items-center w-full h-35">
      <div className="logo w-1/3 flex justify-center"><img className='w-min' src={logo} alt="" /></div>
      <div className="quraann flex justify-center w-1/3 "><img className='w-30' src={quraan} alt="" /></div>
      <div className="language w-1/3">العربية</div>
    </div>
  );
}

export default NavBar;
