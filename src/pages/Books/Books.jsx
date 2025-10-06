import React, { Suspense } from "react";
import Book from "../Book/Book";

const Books = ({ data }) => {
  // const [allBooks, setAllBooks] = useState([]);

  // useEffect(()=>{
  //   fetch('booksData.json').then(res => res.json()).then(data=>{setAllBooks(data)})
  // },[])
  // const booksPromise = fetch("booksData.json").then((res) => res.json());

  return (
    <div>
      <h1 className="font-bold text-[40px] text-center mt-10">Books</h1>
      <Suspense fallback={<div>Loading....</div>}>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 justify-items-center mt-10 mb-10">
          {data.map((singelBook) => (
            <Book key={singelBook.bookId} singelBook={singelBook}></Book>
          ))}
        </div>
      </Suspense>
    </div>
  );
};

export default Books;
