import React, { use } from "react";
import { Link } from "react-router";
import { AuthContex } from "../Provider/AuthProvider";
import { toast, Toaster } from "react-hot-toast";

const Login = () => {
  const { login, googleLogin, user } = use(AuthContex);
  const handleLogin = (e) => {
    e.preventDefault();
    const form = e.target;
    const email = form.email.value;
    const password = form.password.value;
    console.log(email, password);

    // login
    login(email, password)
        .then(result=>{
            console.log(result)
            toast.success(`🎉 Welcome, Youre login complete.`);
            form.reset()

        })
        .catch(err=>{
            console.log(err)

        })
  
  };
  

    const handleGoogleLogin = () => {
        googleLogin()
            .then(result=> {
                console.log(result)
                toast.success(`🎉 Google login complete.`)
            })
            .catch(err=>{
                console.log(err)
            })
    };

  return (
    <div className="min-h-screen bg-gradient-to-r from-green-300 via-blue-500 to-purple-600 flex items-center justify-center">
        <Toaster></Toaster>
      <div className="backdrop-blur-sm bg-white/30 p-8 rounded-2xl shadow-2xl w-full max-w-md">
        <h2 className="text-3xl font-bold text-white text-center mb-6 drop-shadow-md">
          🌿 Gardeners Login
        </h2>

        <form onSubmit={handleLogin} className="flex flex-col gap-4">
          <div>
            <label className="text-white font-medium block mb-1">Email</label>
            <input
              type="email"
              name="email"
              placeholder="you@example.com"
              className="w-full px-4 py-2 rounded-xl border border-white/40 bg-white/20 text-white placeholder-white/70 focus:outline-none focus:ring-2 focus:ring-white focus:border-transparent"
            />
          </div>

          <div>
            <label className="text-white font-medium block mb-1">
              Password
            </label>
            <input
              type="password"
              name="password"
              placeholder="••••••••"
              className="w-full px-4 py-2 rounded-xl border border-white/40 bg-white/20 text-white placeholder-white/70 focus:outline-none focus:ring-2 focus:ring-white focus:border-transparent"
            />
          </div>

          <button
            type="submit"
            className="mt-4 bg-white text-purple-600 font-semibold py-2 rounded-xl hover:bg-purple-200 transition duration-300 shadow-md"
          >
            Login
          </button>
        </form>
        <div className="text-center">
          <button onClick={handleGoogleLogin} className="btn my-3">
            google
          </button>
        </div>

        <p className="mt-6 text-sm text-white text-center">
          Don’t have an account?{" "}
          <Link
            to={"/auth/register"}
            className="underline cursor-pointer hover:text-purple-200"
          >
            Register
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Login;
