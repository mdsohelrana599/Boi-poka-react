const getStoredBooks = () => {
  const storedBooks = localStorage.getItem("readlist");
  if (storedBooks) {
    const storedData = JSON.parse(storedBooks);
    return storedData;
  } else {
    return [];
  }
};

const addToStoredDB = (id) => {
  const storedData = getStoredBooks();
  if (storedData.includes(id)) {
    alert("You have already added this book");
  } else {
    storedData.push(id);
    const data = JSON.stringify(storedData);
    localStorage.setItem("readlist", data);
  }
};
export { addToStoredDB, getStoredBooks };
