import { useEffect, useState } from "react";
import "./App.css";
import axios from "axios";
import Card from "./compoonent/Card";

function App() {
  const [data, setData] = useState([]);
  const getData = async () => {
    try {
      const res = await axios.get(
        "https://openlibrary.org/search.json?title=javascript+programming"
      );
      console.log(res);
      

      setData(res.data.docs);
    } catch (err) {
      console.log(err.message);
    }
  };
  useEffect(() => {
    getData();
  }, []);

  return (
    <>
      <h1>Javascript Books</h1>
      <ol>
       {data.map((item , index) =>(
        <Card key={index} title={item.title} author_name={item.author_name} />
       ))}
      </ol>
    </>
  );
}

export default App;
