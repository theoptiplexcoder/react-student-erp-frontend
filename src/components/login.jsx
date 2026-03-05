
// function LoginPage(){
//     const [username,setUsername] = useState("");
//     const [password,setPassword] = useState("");    

//     const handleSubmit = () => {
//         alert(`Username: ${username}, Password: ${password}`);
//     }

//     return(
//         <>
//         <div>
//             <div>
//                 <h2>Login</h2>
//                 <label htmlFor="username">Username:</label>
//                 <input id="username" type="text" placeholder="Username" value={username} onChange={(e) => setUsername(e.target.value)} />
//                 <label htmlFor="password">Password:</label>
//                 <input id="password" type="password" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} />
//                 <button onClick={handleSubmit}>Login</button>
//             </div>
//         </div>
//         </>
//     )
// }

// import React , { useState } from "react";

// export default function Login() {
//   const [username, setUsername] = useState("");
//   const [password, setPassword] = useState("");

//   const handleSubmit = () => {
//     alert(`Username: ${username}, Password: ${password}`);
//   };
//   return (
//     <div className="login-container">
//       <h2>Login</h2>
//       <form onSubmit={handleSubmit}>
//         <div className="form-group">
//           <label>Username:</label>
//           <input
//             type="text"
//             value={username}
//             onChange={(e) => setUsername(e.target.value)}
//             required
//           />
//         </div>
//         <div className="form-group">
//           <label>Password:</label>
//           <input
//             type="password" 
//             value={password}
//             onChange={(e) => setPassword(e.target.value)}
//             required
//           />
//         </div>
//         <button type="submit">Login</button>
//       </form>
//     </div>
//   );
// }

import {  useState, useEffect } from "react";
import { createRoot } from "react-dom/client";

function LoginPage() {

function Timer(){
  const [count, setCount] = useState(0);
  useEffect(() => {
    setTimeout(() => {
      setCount(count + 1);
    }, 1000);
  }, [count]);
  return <h1>I've rendered {count} times!</h1>;
}
createRoot(document.getElementById('root')).render(
  <Timer />
);
}



export default LoginPage;