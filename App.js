/**
 *  <div id="parent">
    *  <div id="child1">
            <h1 id="heading1"></h1>
            <h2 id="heading2"></h2>
        </div>
        <div id="child2">
            <h1 id="heading1"></h1>
            <h2 id="heading2"></h2>
        </div>
 *  </div>
 */
import React from "react";
import ReactDOM from "react-dom/client"
const parent = React.createElement("div", {id:"parent"}, [
    React.createElement("div", {id: "child1"}, [
        React.createElement("h1", {id: "heading1"}, "I'm heading 1 of child 1"),
        React.createElement("h2", {id: "heading2"}, "I'm heading 2 of child 1")
    ]), 
    React.createElement("div", {id: "child2"}, [
        React.createElement("h1", {id: "heading1"}, "I'm heading 1 of child 2"),
        React.createElement("h2", {id: "heading2"}, "I'm heading 2 of child 2")
    ])
])
 console.log(parent);
 
// const heading = React.createElement("h1", {id: "heading"}, "Hello word from React CDN");
// console.log(heading);

const root = ReactDOM.createRoot(document.getElementById("root"));

root.render(parent);