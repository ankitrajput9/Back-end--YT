import React from 'react';

const Cards = ({elem}) => {
  return (
    <div className=' w-90 bg-red-300 rounded-md flex flex-col gap-5  p-4 items-center'>
      <h1 className='text-2xl  font-bold' >{elem.title}</h1>
      <p className='text-center font-medium'>{elem.content}</p>
    </div>
  );
}

export default Cards;
