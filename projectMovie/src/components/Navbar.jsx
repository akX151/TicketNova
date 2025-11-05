import React, { useState, useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom';
import { assets } from '../assets/assets';
import { MenuIcon, SearchIcon, XIcon} from 'lucide-react'

const Navbar = () => {

  const [isOpen, setIsOpen] = useState(false);
  const navigate = useNavigate();
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [user, setUser] = useState(null);
  const [dropdownOpen, setDropdownOpen] = useState(false);


  useEffect(() => {
    const loggedIn = localStorage.getItem('isLoggedIn');
    const userData = JSON.parse(localStorage.getItem('user'));
    setIsLoggedIn(!!loggedIn);
    setUser(userData);
  }, []);
  
  return (
    <div className='fixed top-0 left-0 z-50 w-full flex items-center justify-between py-5 px-6 md:px-16 lg:px-36 '>
       <Link to='/' className='max-md:flex-1'>
       <img src={assets.newLogo} alt="" className='w-36 h-auto'/>
       </Link> 

       <div className={`max-md:absolute max-md:top-0 max-md:left-0 max-md:font-medium max-md:text-lg z-50 flex flex-col md:flex-row items-center max-md:justify-center gap-8 min-md:px-8 py-3 max-md:h-screen min-md:rounded-full backdrop-blur bg-black/70 md:bg-white/10 md:border border-gray-300/20 overflow-hidden transition-[width] duration-300 ${isOpen ? 'max-md:w-full' : 'max-md:w-0'}` }>

        <XIcon className='md:hidden absolute top-6 right-6 w-6 h-6 cursor-pointer' onClick={() => setIsOpen(!isOpen)}/>

        <Link onClick={() => {scrollTo(0,0); setIsOpen(false)}} to='/'>Home</Link>
        <Link onClick={() => {scrollTo(0,0); setIsOpen(false)}} to='/movies'>Movies</Link>
        <Link onClick={() => {scrollTo(0,0); setIsOpen(false)}} to='/'>Theaters</Link>
        <Link onClick={() => {scrollTo(0,0); setIsOpen(false)}} to='/'>Releases</Link>
        <Link onClick={() => {scrollTo(0,0); setIsOpen(false)}} to='/favorite'>Favorites</Link>

       </div>

       <div className='flex items-center gap-8'>

        <SearchIcon className='max-md:hidden w-6 h-6 cursor-pointer'/>
        
        {!isLoggedIn ? (
          <button onClick={() => navigate('/login')} className='px-4 py-1 sm:px-7 sm:py-2 bg-primary hover:bg-primary-dull rounded-full font-medium cursor-pointer transition-all duration-300 transform hover:scale-[1.05]'>Login</button>
        ) : (

          <div className='relative'>

            <div id='profileIcon' className='w-10 h-10 rounded-full border-2 border-primary bg-primary-dull flex items-center text-white font-bold cursor-pointer transition-all duration-300 hover:scale-110 pl-3.5 ' onClick={() => setDropdownOpen(!dropdownOpen)}>
              {user?.name ? user.name.charAt(0).toUpperCase() : 'U'}
            </div>

            {dropdownOpen && (
              <div id="profileDropdown" className='absolute right-0 mt-2 w-48 bg-white shadow-lg rounded-lg overflow-hidden z-50'>

                <div className='py-2 px-4 text-gray-800 border-b'> {user?.email} </div>

                <button className='w-full text-left px-4 py-2 hover:bg-gray-100'>Profile</button>


                <button className='w-full text-left py-2 px-4 hover:bg-gray-100 text-primary' onClick={() => { localStorage.removeItem('isLoggedIn');
                  setIsLoggedIn(false);
                  setUser(null);
                  navigate('/login');}} >Logout </button>
              </div>
            )}

          </div>
        )

        }
        
       </div>

       <MenuIcon className='ma-md:ml-4 md:hidden w-8 h-8 cursor-pointer' onClick={() => setIsOpen(!isOpen)}/>
        
    </div>
  )
}

export default Navbar;