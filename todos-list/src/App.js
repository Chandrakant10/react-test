import logo from "./logo.svg";
import "./App.css";
import Header from "./MyComponents/Header";
// import TodoItem from './MyComponents/TodoItem';
import Todos from "./MyComponents/Todos";
import Footer from "./MyComponents/Footer";
import React, { useState } from "react";
import AddTodo from "./MyComponents/AddTodo";
import couponData from "./MyComponents/coupon/page";
import Customers from "./MyComponents/custmer/page";
import { Dropdown } from "primereact/dropdown";
import abc from "./MyComponents/abc/page";

function App() {
  const onDelete = (todo) => {
    console.log("I am ondelete of todo", todo);
    // let index = todos.indexOf(todo);
    // todos.slice(index, 1);

    setTodos(
      todos.filter((e) => {
        return e !== todo;
      })
    );
    localStorage.getItem("todos");
  };

  const addTodo = (title, desc) => {
    console.log("I am adding this todo", title, desc);
    let sno;
    if (todos.length == 0) {
      sno = 0;
    } else {
      sno = todos[todos.length - 1].sno + 1;
    }

    const myTodo = {
      sno: sno,
      title: title,
      desc: desc,
    };
    setTodos([...todos, myTodo]);
    console.log(myTodo);
    if (localStorage.getItem("todos")) {
      localStorage.getItem("todos", JSON.stringify(todos));
    }
  };

  const [todos, setTodos] = useState([]);
  return (
    <>
      <Header title="My Todos List" searchBar={false} />
      <AddTodo addTodo={addTodo} />
      <Todos todos={todos} onDelete={onDelete} />
      <Customers />

      {/* <Coupon couponData = {couponData} /> */}
      <Footer />
    </>

    // <div className="App">
    //   <header className="App-header">
    //     <img src={logo} className="App-logo" alt="logo" />
    //     <p>
    //       Edit <code>src/App.js</code> and save to reload.
    //     </p>
    //     <a
    //       classNameName="App-link"
    //       href="https://reactjs.org"
    //       target="_blank"
    //       rel="noopener noreferrer"
    //     >
    //       Learn React
    //     </a>
    //   </header>
    // </div>
  );
}

export default App;
