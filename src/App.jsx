import './App.css';
//import { useState } from 'react';
const TitleWelcome = ["My first App", "Welcome React", "This is my JSX"];

const RandomTitle = () => {
  const randomIndex = Math.floor(Math.random() * TitleWelcome.length);
  return TitleWelcome[randomIndex];
}

const MyApp = () => {
  let User = {
    name : "Ngô Bách Thắng",
    age : 20,
    major : "Node.js",
    status : true,
    hobbies : ["Music", "Mine", "Misc"],
  }

  return (
    <>
      <div>
        <h1><RandomTitle /></h1>
        <p>Your name: <strong>{User.name}</strong></p>
        <p>Age: <strong>{User.age}</strong></p>
        <p>Major: <strong>{User.major}</strong></p>
        <p><strong>{User.status ? "Online" : "Offline"}</strong></p>
        
        <p>My hobbies:</p>
        <ul>
          {User.hobbies.map((value, index) => (
            <li key={index}>{value}</li>
          ))}
        </ul>
        <img src="avatar.jpg" alt="Avatar của người dùng" />
      </div>
    </>
  )
}

const App = () => {
  return (
    <>
      <MyApp />
    </>
  )
}

export default App;