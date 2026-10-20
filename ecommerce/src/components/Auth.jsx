import React, { useState } from 'react'
import toast from 'react-hot-toast';

const Auth = ({ onClose }) => {
  const [isLogin, setIsLogin] = useState(false);

  const [formData, setFormData] = useState({
    username: "",
    email: "",
    password: "",
    confirmPassword: "",
  })

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const switchMode = (loginMode) => {
    setIsLogin(loginMode);
    // Reset form when switching modes
    setFormData({ username: "", email: "", password: "", confirmPassword: "" });
  }

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Validate confirm password on signup
    if (!isLogin && formData.password !== formData.confirmPassword) {
      alert("Passwords do not match!");
      return;
    }

    // Validate required fields
    if (!formData.email || !formData.password) {
      alert("Please fill in all required fields.");
      return;
    }

    if (!isLogin && !formData.username) {
      alert("Please enter a username.");
      return;
    }

    const url = isLogin
      ? "http://localhost:5500/api/auth/login"
      : "http://localhost:5500/api/auth/signup";

    // Only send relevant fields
    const payload = isLogin
      ? { email: formData.email, password: formData.password }
      : { username: formData.username, email: formData.email, password: formData.password };

    try {
      const response = await fetch(url, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });

      const data = await response.json();
      if (response.ok) {
        toast.success(data.message || (isLogin ? "Login successful" : "Signup successful"))
        if (isLogin && data.token) {
          localStorage.setItem("token", data.token);
        }
        onClose();
      } else {
        alert(data.message || "Something went wrong. Please try again.");
      }
    } catch (error) {
      console.error("Network Error:", error);
      alert("Cannot connect to server. Make sure the backend is running on port 5500.");
    }
  }

  return (
    <div className='fixed inset-0 bg-black/40 backdrop-blur-sm z-[999] flex items-center justify-center'>

      <div className='bg-pink-100 h-auto w-[500px] p-10 rounded-2xl shadow-2xl relative flex flex-col items-center justify-center'>

        <button className='absolute top-4 right-5 font-bold hover:text-red-500' onClick={onClose}>✕</button>

        <h2 className='font-bold tracking-wide text-2xl font-serif mb-6'>
          {isLogin ? "WELCOME BACK" : "CREATE ACCOUNT"}
        </h2>

        <form className='w-full space-y-3' onSubmit={handleSubmit}>

          {/* Username — only shown on signup */}
          {!isLogin && (
            <div className='space-y-1'>
              <label className='text-xs font-semibold text-gray-600 uppercase tracking-wider'>Username</label>
              <input
                type='text'
                name='username'
                value={formData.username}
                onChange={handleChange}
                placeholder='Enter your name'
                required
                className='w-full rounded-xl border border-gray-300 px-4 py-2.5 outline-none transition-all focus:border-black focus:ring-2 focus:ring-black/10'
              />
            </div>
          )}

          <div className='space-y-1'>
            <label className='text-xs font-semibold text-gray-600 uppercase tracking-wider'>E-mail</label>
            <input
              type='email'
              name='email'
              value={formData.email}
              onChange={handleChange}
              placeholder='Enter your email'
              required
              className='w-full rounded-xl border border-gray-300 px-4 py-2.5 outline-none transition-all focus:border-black focus:ring-2 focus:ring-black/10'
            />
          </div>

          <div className='space-y-1'>
            <label className='text-xs font-semibold text-gray-600 uppercase tracking-wider'>Password</label>
            <input
              type='password'
              name='password'
              value={formData.password}
              onChange={handleChange}
              placeholder={isLogin ? 'Enter your password' : 'Create a password'}
              required
              className='w-full rounded-xl border border-gray-300 px-4 py-2.5 outline-none transition-all focus:border-black focus:ring-2 focus:ring-black/10'
            />
          </div>

          {/* Confirm Password — only shown on signup */}
          {!isLogin && (
            <div className='space-y-1'>
              <label className='text-xs font-semibold text-gray-600 uppercase tracking-wider'>Confirm Password</label>
              <input
                type='password'
                name='confirmPassword'
                value={formData.confirmPassword}
                onChange={handleChange}
                placeholder='Repeat password'
                required
                className='w-full rounded-xl border border-gray-300 px-4 py-2.5 outline-none transition-all focus:border-black focus:ring-2 focus:ring-black/10'
              />
            </div>
          )}

          <button type='submit' className='mt-2 w-full rounded-xl bg-black py-3 text-sm font-bold uppercase tracking-[0.2em] text-white transition-colors hover:bg-gray-800'>
            {isLogin ? "Login" : "Sign Up"}
          </button>

          <div className='flex justify-center pt-1'>
            {isLogin ? (
              <>
                <h2>Don't have an account?</h2>
                <button
                  type='button'
                  className='pl-2 font-bold cursor-pointer hover:underline'
                  onClick={() => switchMode(false)}
                >
                  Sign Up
                </button>
              </>
            ) : (
              <>
                <h2>Already have an Account?</h2>
                <button
                  type='button'
                  className='pl-2 font-bold cursor-pointer hover:underline'
                  onClick={() => switchMode(true)}
                >
                  Login
                </button>
              </>
            )}
          </div>
        </form>
      </div>
    </div>
  )
}

export default Auth
