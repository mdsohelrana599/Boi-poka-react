import React from "react";
import Baner from "../../components/Baner/Baner";
import Books from "../Books/Books";
import { useLoaderData } from "react-router";

const Home = () => {
  const data = useLoaderData();
 
  return (
    <div>
      <Baner></Baner>
      <Books data={data}></Books>
    </div>
  );
};

export default Home;
