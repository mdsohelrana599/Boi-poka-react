import React from "react";
import { useLoaderData, useParams } from "react-router";
import { addToStoredDB } from "../../Utility/addToDB";

import Swal from "sweetalert2";
import withReactContent from "sweetalert2-react-content";

const MySwal = withReactContent(Swal);

const BookDetails = () => {
  const { id } = useParams();
  const bookId = parseInt(id);
  const data = useLoaderData();
  const singleBook = data.find((book) => book.bookId === bookId);
  console.log(singleBook);

  const {
    bookName,
    image,
    publisher,
    category,
    yearOfPublishing,
    tags,
    review,
    totalPages,
    author,
    rating,
  } = singleBook;

  const handleMarkAsRead = () => {
    addToStoredDB(id);

    MySwal.fire({
      title: "Drag me!",
      icon: "success",
      draggable: true,
    });
  };

  return (
    <>
      <div className=" my-20">
        <div className="flex flex-col lg:flex-row gap-8">
          <div className="p-15 md:w-5/2 bg-[#13131310] rounded-lg flex justify-center items-center ">
            <img
              src={image}
              className=" w-[425px] h-[564px] rounded-lg shadow-2xl"
            />
          </div>
          <div className="pl-8">
            <h1 className="text-2xl font-bold">{bookName}</h1>
            <p className="mt-5">By : {publisher}</p>
            <div className="border-t-1 border-b-1 border-gray-300 my-4 py-4">
              <p>{category}</p>
            </div>
            <div className="">
              <p>Review : {review}</p>
            </div>
            <div className="py-5 flex items-center gap-4 border-b-1 border-gray-300">
              <span>Tags :</span>
              {tags.map((tag) => (
                <button className="btn rounded-full">#{tag}</button>
              ))}
            </div>

            <div className="">
              <h4 className="my-4">
                Number of Pages : <span>{totalPages}</span>
              </h4>

              <h4>
                Publisher : <span>{author}</span>
              </h4>
              <h4 className="my-4">
                Year of Publishing: : <span>{yearOfPublishing}</span>
              </h4>
              <h4>
                Rating : <span>{rating}</span>
              </h4>
            </div>
            <div className="mt-6">
              <button onClick={() => handleMarkAsRead(id)} className="btn ">
                Mark as Read
              </button>
              <button className="btn btn-primary ml-5">Add to Wishlist</button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default BookDetails;
