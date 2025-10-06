import React from "react";
import bookimg from "../../assets/pngwing 1.png";

const Baner = () => {
  return (
    <>
      <div className="flex justify-between items-center p-20 w-full bg-[#13131310] rounded-xl mt-10 ">
        <div className="flex flex-col lg:flex-row-reverse gap-5 items-center">
          <img className="h-[394] w-[318]" src={bookimg} alt="" />
          <div className="flex justify-center flex-col">
            <h1 className="font-bold text-[56px]">
              {" "}
              Books to freshen up <br /> your bookshelf
            </h1>
            <div>
              <button className="btn btn-primary mt-8">View The List</button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Baner;
