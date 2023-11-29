import React from 'react';
import { Link } from 'react-router-dom';
import { BsPlus, BsEyeFill } from 'react-icons/bs';
const Product = ({ product }) => {
  // destructure the data from product object
  const { id, title, price, category, image } = product;
  return (
    <>
      <div className="border border-[#e4e4e4] h-[300px] mb-4 relative overflow-hidden group transition" key={id}>
        <div className="w-full h-full flex justify-center items-center">
          <div className="w-[200px] mx-auto flex justify-center items-center">
            <img src={image} alt={title} className="max-h-[160px] group-hover:scale-110 transition duration-300" />
          </div>
          <div className="absolute top-0 right-0 bg-red-500/40 p-2 flex flex-col items-center justify-center gap-y-2 opacity-0 group-hover:opacity-100 transition-all duration-300">
            <button>
              <div className='flex justify-center items-center text-white w-12 h-12 bg-red-500'>
                <BsPlus className='text-3xl' />
              </div>
            </button>
            <Link to={'/'} className='w-12 h-12 bg-white flex justify-center items-center'>
              <BsEyeFill className='text-3xl'/>
            </Link>
          </div>
          <div>2</div>
        </div>
      </div>
    </>
  );
};

export default Product;
