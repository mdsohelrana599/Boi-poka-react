import React, { useEffect, useState } from "react";
import { useLoaderData } from "react-router";
import { Tab, Tabs, TabList, TabPanel } from "react-tabs";
import "react-tabs/style/react-tabs.css";
import { getStoredBooks } from "../../Utility/addToDB";
import Book from "../Book/Book";
import { ChevronDown } from "lucide-react";

const ReadList = () => {
  const [readList, setReadList] = useState([]);
  const [sort, setSort]= useState('')
  const data = useLoaderData();

  useEffect(() => {
    const storedData = getStoredBooks();
    const ConvertedStorBooks = storedData.map((id) => parseInt(id));
    const readListedBooks = data.filter((book) =>
      ConvertedStorBooks.includes(book.bookId)
    );
    setReadList(readListedBooks);
  }, [data]);

  const handSort = (type)=>{
    setSort(type)
    if(type === 'pages'){
        const sortedByPages = [...readList].sort((a,b) => a.totalPages - b.totalPages)
        setReadList(sortedByPages)
        console.log(sortedByPages)
    }
    if(type === 'ratings'){
        const sortedByRatings = [...readList].sort((a,b) => a.rating - b.rating)
        setReadList(sortedByRatings)
    }
  }

  return (
    <>
      <details className="dropdown">
        <summary className="btn m-1">Sort by <ChevronDown></ChevronDown>  {sort?sort:''}</summary>
        <ul className="menu dropdown-content bg-base-100 rounded-box z-1 w-52 p-2 shadow-sm">
          <li>
            <a onClick={()=> handSort('pages')}>pages</a>
          </li>
          <li>
            <a onClick={()=> handSort('ratings')}>ratings</a>
          </li>
        </ul>
      </details>

      <Tabs className="p-5 md:p-0">
        <TabList>
          <Tab>Read Books</Tab>
          <Tab>WishList Books</Tab>
        </TabList>

        <TabPanel>
          <h2>Any content {readList.length}</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 justify-items-center mt-10 mb-10">
            {readList.map((b) => (
              <Book key={b.bookId} singelBook={b}></Book>
            ))}
          </div>
        </TabPanel>
        <TabPanel>
          <h2>Any content </h2>
        </TabPanel>
      </Tabs>
    </>
  );
};

export default ReadList;
