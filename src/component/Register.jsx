import React, { use, useState } from "react";
import { Link, Navigate } from "react-router";
import { toast, Toaster } from "react-hot-toast";
import { AuthContex } from "../Provider/AuthProvider";
import { FcGoogle } from "react-icons/fc";

const Register = () => {
  const { register, profileUpdate, googleLogin } = use(AuthContex);
  const [error, setError, setUser] = useState("");

  const handleRegister = (e) => {
    e.preventDefault();
    const form = e.target;
    const name = form.name.value;
    const email = form.email.value;
    const photo = form.photo.value;
    const password = form.password.value;

    const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*[\W_]).{8,}$/;

    if (!passwordRegex.test(password)) {
      setError(
        "Password must be at least 8 characters, include 1 uppercase, 1 lowercase, and 1 special character."
      );
      return;
    }
    // register
    register(email, password)
      .then((result) => {
        console.log(result);
        setError("");
        toast.success(`🎉 Welcome, ${name}! You are registered.`);

        const userData = result.user;

        // Update profile
        profileUpdate({ displayName: name, photoURL: photo })
          .then(() => {
            setUser({ ...userData, displayName: name, photoURL: photo });
            // navigate("/");
          })
          .catch((error) => {
            console.log(error);
          });
      })
      .catch((err) => {
        console.log(err);
      });

    

    // Reset the form
    form.reset();
  };

  const handleGoogleLogin = () => {
      googleLogin()
        .then((result) => {
          console.log(result);
          toast.success(`🎉 Google login complete.`);
          Navigate("/");
        })
        .catch((err) => {
          console.log(err);
        });
    };

  return (
    <div className="min-h-screen bg-gradient-to-r from-green-400 via-blue-500 to-purple-600 flex items-center justify-center px-4">
      <Toaster />
      <div className="backdrop-blur-xl bg-white/20 border border-white/30 p-8 rounded-2xl shadow-lg max-w-md w-full">
        <h2 className="text-3xl font-bold text-white text-center mb-6 drop-shadow">
          🌿 Register Your Garden Profile
        </h2>

        <form onSubmit={handleRegister} className="flex flex-col gap-4">
          <input
            type="text"
            name="name"
            placeholder="Full Name"
            required
            className="input w-full"
          />
          <input
            type="email"
            name="email"
            placeholder="Email"
            required
            className="input w-full"
          />
          <input
            type="text"
            name="photo"
            placeholder="Photo URL"
            className="input w-full"
          />
          <input
            type="password"
            name="password"
            placeholder="Password"
            required
            className="input w-full"
          />

          {error && <p className="text-red-100 text-sm">{error}</p>}

          <button
            type="submit"
            className="bg-white text-blue-700 font-semibold py-2 rounded-xl hover:bg-blue-100 transition"
          >
            Register
          </button>
          <div className="text-center">
            <button onClick={handleGoogleLogin} className="cursor-pointer my-3">
              <FcGoogle size={30} />
            </button>
          </div>
        </form>

        <div className="mt-4 text-center">
          <p className="text-white text-sm">
            Already have an account?{" "}
            <Link to="/login" className="underline hover:text-yellow-200">
              Login
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Register;
