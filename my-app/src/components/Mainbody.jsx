import React from "react";
import Card from "./Card";
import coffeeCup from "../assets/cup-coffee.jpg";

function MainBody() {
  return (
    <div className=" bg-gray-200 flex justify-center items-center p-10 ">
      <div className="bg-white rounded-2xl shadow-2xl p-10 w-full max-w-6xl ">
        <div className="flex justify-end m-5 mr-20">
         <select name="languages" id="language-dropdown" className="border-2 w-30 h-10 p-2 bg-gray-200 border-gray-200">
    <option value="">category</option>
    <option value="html">HTML</option>
    <option value="css">CSS</option>
    <option value="javascript">JavaScript</option>
    <option value="python">Python</option>
  </select></div>

        <div className="flex flex-wrap justify-evenly items-center gap-5+">
          <Card
            link={coffeeCup}
            title="Card Title 1"
            description="This is a description for Card 1."
          />
          <Card
            link={coffeeCup}
            title="Card Title 2"
            description="This is a description for Card 2."
          />
          <Card
            link={coffeeCup}
            title="Card Title 3"
            description="This is a description for Card 3."
          />
          <Card
            link={coffeeCup}
            title="Card Title 4"
            description="This is a description for Card 4."
          />
           <Card
            link={coffeeCup}
            title="Card Title 4"
            description="This is a description for Card 4."
          />
           <Card
            link={coffeeCup}
            title="Card Title 4"
            description="This is a description for Card 4."
          />

           <Card
            link={coffeeCup}
            title="Card Title 4"
            description="This is a description for Card 4."
          />
           <Card
            link={coffeeCup}
            title="Card Title 4"
            description="This is a description for Card 4."
          />
           <Card
            link={coffeeCup}
            title="Card Title 4"
            description="This is a description for Card 4."
          />
        </div >
      <button className="border-2 border-green-600 p-2 w-10 mt-5 ml-1"> 1 </button>
      <button className="border-2 border-green-600 p-2 w-10 mt-5 ml-1"> 2 </button>
      <button className="border-2 border-green-600 p-2 w-15 mt-5 ml-1 "> next</button>
      </div>
    </div>
  );
}

export default MainBody;
