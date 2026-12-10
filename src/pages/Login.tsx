import React, { useState } from "react";
import Button from "../components/Button";
import { IoMdEyeOff } from "react-icons/io";
import { IoEye } from "react-icons/io5";
import logo from "../assets/Background.png";
import { Link } from "react-router-dom";
import { registerUser, loginUser } from "../services/authService";

const Login = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [showSignupPassword, setShowSignupPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [toggleButton, setToggleButton] = useState<"login" | "signup">("login");
  const loginInitialValue = { email: "", password: "" };
  const signUpInitialValue = { email: "", password: "", confirmPassword: "" };
  const [formLogin, setFormLogin] = useState(loginInitialValue);
  const [formSignUp, setFormSignUp] = useState(signUpInitialValue);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormLogin((f) => ({ ...f, [name]: value }));
  };

  const handleSignupChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormSignUp((f) => ({ ...f, [name]: value }));
  };

  //signup handler
  const handleSignUp = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (formSignUp.password != formSignUp.confirmPassword) {
      alert("Password doesnot match");
      return;
    }

    try {
      const user = await registerUser(formSignUp.email, formSignUp.password);
      console.log("Register user:", user);
      alert("Signup successfully");
      setFormSignUp(signUpInitialValue);
      setToggleButton("login");
    } catch (err) {
      console.error(err);
      alert("Registration failed. Please try again.");
    }
  };

  //login handler
  const handleLogin = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    try {
      const user = await loginUser(formLogin.email, formLogin.password);
      console.log("Login successfull:", user);
      alert("Loign successfull");
      setFormLogin(loginInitialValue);
    } catch (err) {
      console.error(err);
      alert("Invalid email or password");
    }
  };

  return (
    <div className="h-screen flex flex-col items-center justify-center bg-[#F7FAF8] ">
      <Link to={"/"}>
        <div className="flex gap-3 items-center">
          <img src={logo} alt="LeafLedger logo" />
          <h1 className="text-xl font-semibold">LeafLedger</h1>
        </div>
      </Link>

      <div className="p-8 border border-neutral-400 my-6 rounded-xl bg-white">
        <div className="flex bg-neutral-300 gap-3 items-center border-neutral-300 px-1 py-1 rounded-lg text-neutral-700">
          <Button
            type="button"
            className={`${toggleButton === "login" ? "bg-white" : "bg-neutral-300"} py-2 w-[50%] rounded-lg cursor-pointer border-none`}
            onClick={() => setToggleButton("login")}
            aria-pressed={toggleButton === "login"}
          >
            Log in
          </Button>
          <Button
            type="button"
            className={` ${toggleButton === "signup" ? "bg-white" : "bg-neutral-300"} py-2 w-[50%] rounded-lg cursor-pointer border-none`}
            onClick={() => setToggleButton("signup")}
            aria-pressed={toggleButton === "signup"}
          >
            Create account
          </Button>
        </div>
        {toggleButton === "login" ? (
          <div>
            <div className="mt-6 mb-5">
              <h1 className="text-2xl">Welcome back</h1>
              <span className="text-neutral-600">
                Sign in to manage your monthly budget and saving pots.
              </span>
            </div>
            <form onSubmit={handleLogin}>
              <div className="my-3 flex flex-col gap-1 ">
                <label htmlFor="login-email" className="">
                  Email Address
                </label>
                <input
                  id="login-email"
                  type="email"
                  autoComplete="email"
                  name="email"
                  value={formLogin.email}
                  onChange={handleChange}
                  placeholder="alex@example.com"
                  className="w-full border border-neutral-400 outline-none p-2 rounded-xl"
                />
              </div>
              <div className="my-3 flex flex-col gap-1">
                <label htmlFor="login-password">Password</label>
                <div className="relative">
                  <input
                    id="login-password"
                    type={showPassword ? "text" : "password"}
                    autoComplete="current-password"
                    placeholder="*********"
                    name="password"
                    value={formLogin.password}
                    onChange={handleChange}
                    className="w-full border border-neutral-400 outline-none p-2 pr-10 rounded-xl"
                  />

                  <Button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 cursor-pointer border-none"
                    aria-label={
                      showPassword ? "Hide password" : "Show password"
                    }
                  >
                    {showPassword ? <IoMdEyeOff /> : <IoEye />}
                  </Button>
                </div>
              </div>
              <Button
                type="submit"
                text="Log in"
                variant="secondary"
                className="w-full"
              />
            </form>
          </div>
        ) : (
          <div>
            <div className="mt-6 mb-5">
              <h1 className="text-2xl">Create an account</h1>
              <span className="text-neutral-600">
                Sign up to manage your monthly budget and saving pots.
              </span>
            </div>
            <form onSubmit={handleSignUp}>
              <div className="my-3 flex flex-col gap-1 ">
                <label htmlFor="signup-email" className="">
                  Email Address
                </label>
                <input
                  id="signup-email"
                  type="email"
                  autoComplete="email"
                  placeholder="alex@example.com"
                  name="email"
                  value={formSignUp.email}
                  onChange={handleSignupChange}
                  className="w-full border border-neutral-400 outline-none p-2 rounded-xl"
                />
              </div>
              <div className="my-3 flex flex-col gap-1">
                <label htmlFor="signup-password">Password</label>
                <div className="relative mb-2">
                  <input
                    id="signup-password"
                    type={showSignupPassword ? "text" : "password"}
                    autoComplete="new-password"
                    placeholder="*********"
                    name="password"
                    value={formSignUp.password}
                    onChange={handleSignupChange}
                    className="w-full border border-neutral-400 outline-none p-2 pr-10 rounded-xl "
                  />

                  <Button
                    type="button"
                    onClick={() => setShowSignupPassword(!showSignupPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 cursor-pointer border-none"
                    aria-label={
                      showSignupPassword ? "Hide password" : "Show password"
                    }
                  >
                    {showSignupPassword ? <IoMdEyeOff /> : <IoEye />}
                  </Button>
                </div>

                <label htmlFor="signup-confirm-password">
                  Confirm Password
                </label>
                <div className="relative">
                  <input
                    id="signup-confirm-password"
                    type={showConfirmPassword ? "text" : "password"}
                    autoComplete="new-password"
                    placeholder="*********"
                    name="confirmPassword"
                    value={formSignUp.confirmPassword}
                    onChange={handleSignupChange}
                    className="w-full border border-neutral-400 outline-none p-2 pr-10 rounded-xl "
                  />

                  <Button
                    type="button"
                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 cursor-pointer border-none"
                    aria-label={
                      showConfirmPassword
                        ? "Hide confirm password"
                        : "Show confirm password"
                    }
                  >
                    {showConfirmPassword ? <IoMdEyeOff /> : <IoEye />}
                  </Button>
                </div>
              </div>
              <Button
                type="submit"
                text="Sign up"
                variant="secondary"
                className="w-full"
              />
            </form>
          </div>
        )}
      </div>
    </div>
  );
};

export default Login;
