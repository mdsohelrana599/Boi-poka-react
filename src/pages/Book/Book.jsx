import { Star } from "lucide-react";
import React from "react";
import { ToastContainer, toast } from "react-toastify";
import { Link } from "react-router";

const Book = ({ singelBook }) => {
  //   const data = use(booksPromise);
  //   console.log(data);
  const {
    yearOfPublishing,
    image,
    bookName,
    category,
    publisher,
    rating,
    tags,
    bookId,
  } = singelBook;

  const handlarMarkAsRead = () => {
    
    toast("Wow so easy!");
  };

  return (
    <>
      <Link
        to={`/bookDetails/${bookId}`}
        onClick={() => handlarMarkAsRead()}
      >
        <div className="w-[370px] h-[480px] shadow-sm border-1 rounded-xl p-6">
          <figure className="p-4 bg-[#13131310] w-[326px] mx-auto rounded-xl flex items-center justify-center">
            <img className="w-[110px] h-[166px] object-cover" src={image} />
          </figure>

          <div className="py-5 flex gap-4">
            {tags.map((tag) => (
              <button className="btn rounded-full">{tag}</button>
            ))}
          </div>

          <div className="">
            <h2 className="card-title">
              {bookName}
              <div className="badge badge-secondary">{yearOfPublishing}</div>
            </h2>

            <p className="mt-3 text-lg">By : {publisher}</p>

            <div className="flex justify-between items-center mt-6 border-t-1 border-dashed pt-4">
              <div className="">{category}</div>
              <div className="flex gap-2">
                {rating} <Star></Star>
              </div>
            </div>
          </div>
        </div>
      </Link>
    </>
  );
};

export default Book;
