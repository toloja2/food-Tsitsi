import React, { useState } from "react";
import "./LogInPopUp.css";
import { assets } from "../../assets/assets";
import {useNavigate } from "react-router-dom";

const LogInPopUp = ({ setShowLogin,setIsLogin,form,setForm}) => {

  const [currState, setCurrState] = useState("Login");
  const [message, setMessage] = useState("");
  const [typeError, setTypeError] = useState("");
  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmmit = (e) => {
    e.preventDefault();
    const users = JSON.parse(localStorage.getItem("users")) || [];
    const existAccount = users.find((u) => u.email === form.email);
    if (currState === "Login") {
      if(!existAccount){
        setTypeError("error")
        setMessage("Account not found, please create one");
        setTimeout(() => {
          setMessage("")
        }, 4000);
        return;
      }

      else{
        if(existAccount.password === form.password){
          setTypeError("accept")
          setMessage("Welcome");
          setTimeout(() => {
            setMessage("");
            navigate("/");
            setShowLogin(false);
            setIsLogin(true);
        }, 1000);
        }
        else{
          setTypeError("error")
          setMessage("Password incorect");
          setTimeout(() => {
           setMessage("")
        }, 3000);
        return;

        }
      }
    } 
    else {
      
      if (existAccount) {
        setTypeError("error")
        setMessage("This email has an acount, please Login");
        setTimeout(() => {
          setMessage("")
        }, 4000);
        return;
      } else {
        const newUser = {
          name: form.name.trim(),
          email: form.email.toLowerCase(),
          password: form.password,
        };
        localStorage.setItem("users", JSON.stringify([...users, newUser]));
        setTypeError("accept")
        setMessage("Account created successfuly");
        setForm({ name: "", email: "", password: "" })
        setTimeout(() => {
          setCurrState("Login");
          setMessage("")
        }, 4000);
      }
    }
  };

  return (
    <div className="login-container fixed  z-10 w-full h-full bg-black/40 backdrop-blur-[2px] grid overflow-hidden">
      <form
        onSubmit={handleSubmmit}
        className="flex  flex-col place-self-center w-9/10 sm:w-auto text-[max(2vh,2px)] text-gray-500 bg-white rounded-xl font-semibold "
      >
        <div className="flex justify-between items-center text-black ">
          <h2 className="font-extrabold text-xl">{currState}</h2>
          <img
            className="w-4 cursor-pointer hover:scale-95 transition duration-200 ease-in-out "
            onClick={() => setShowLogin(false)}
            src={assets.cross_icon}
            alt=""
          />
        </div>
        <div className="login-input flex flex-col gap-4">
          {currState === "Login" ? (
            <></>
          ) : (
            <input
              value={form.name}
              onChange={handleChange}
              name="name"
              className="outline-0 font-semibold ring-1 focus:ring-blue-500 focus:ring-2 rounded-sm"
              type="text"
              placeholder="Your name"
              required
            />
          )}
          <input
            value={form.email}
            onChange={handleChange}
            name="email"
            className="outline-0 font-semibold ring-1 focus:ring-blue-500 focus:ring-2 rounded-sm"
            type="email"
            placeholder="example@gmail.com"
            required
          />
          <input
            value={form.password}
            onChange={handleChange}
            name="password"
            className="outline-0 font-semibold ring-1 focus:ring-blue-500 focus:ring-2 rounded-sm"
            type="password"
            placeholder="Password"
            minLength={"4"}
            maxLength={"8"}
            required
          />
        </div>
        <div className={`${typeError === "error" ? "text-red-600 bg-red-200 " : typeError === "accept" ?"text-green-600 bg-green-200" : "bg-transparent" } fade text-center rounded`} >{message}</div>
        <button className="bg-amber-600 border-0 font-semibold text-white rounded-lg hover:shadow-olive-400 hover:shadow-md hover:scale-99 duration-400 boutton cursor-pointer">
          {currState === "Sing Up" ? "Create account" : "Login"}
        </button>
        <div className="login-condition flex items-baseline gap-2 ">
          <input type="checkbox" className="accent-green-600" required />
          <p>By cotinuing, i agree to the terms of us & privacy policy</p>
        </div>
        {currState === "Login" ? (
          <p>
            Create a new account?{" "}
            <span
              onClick={() => {
                (setCurrState("Sing Up"),
                  setForm({ name: "", email: "", password: "" })),
                  setMessage("")
              }}
              className="text-amber-600 font-bold cursor-pointer hover:scale-105"
            >
              Click here
            </span>
          </p>
        ) : (
          <p>
            Already have an account?{" "}
            <span
              onClick={() => {
                (setCurrState("Login"),
                  setForm({ name: "", email: "", password: "" })),
                  setMessage("")
              }}
              className="text-amber-600 font-bold cursor-pointer hover:scale-105"
            >
              Login here
            </span>
          </p>
        )}
      </form>
    </div>
  );
};

export default LogInPopUp;
