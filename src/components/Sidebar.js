import React , {useContext} from 'react';
// import link 
import {Link} from 'react-router-dom'
// import icon 
import {IoMdArrowForward} from 'react-icons/io'
import {FiTrash2} from 'react-icons/fi' 
// import cart item 
import CartItem from '../components/CartItem'
// import sidebarContext
import { sidebarContext } from '../contexts/SidebarContext';
// import cart context 
import {CartContext}  from '../contexts/CartContext'

const Sidebar = () => {
  const {isOpen , handleClose} = useContext(sidebarContext);
  console.log(useContext(CartContext));
  return (
    <div className={` ${ isOpen ? 'right-0' : '-right-full'} w-full h-full bg-white fixed top-0 shadow-2xl md:w-[35vw] xl:max-w-[30pvw] translate-all duration-300 z-20 px-4 lg:px[35px]`}>
      <div className="flex items-center justify-between py-6 border-b">
        <div className="uppercase text-sm font-semibold"> Shopping Bag (0) </div>
        <div onClick={handleClose} className='cursor-pointer w-8 h-8 flex justify-center items-center'> 
          <IoMdArrowForward className='text-2xl' />
        </div>
      </div>
    </div>
  );
};

export default Sidebar;
