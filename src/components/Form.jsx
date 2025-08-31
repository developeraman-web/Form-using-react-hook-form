import React, { useState } from "react";
import { useForm } from "react-hook-form";

export default function Form() {
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm({ mode: "onBlur" });
  const [submitted,setSubmitted] = useState(false);

  const onSubmit = (data) => {
    console.log(data);
    setSubmitted(true);
    reset();
    setTimeout(()=>{
        setSubmitted(false);
    },3000)

  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-black">
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="bg-white/10 md:w-lg w-full  flex flex-wrap justify-between px-5 py-5 rounded-md"
      >
        <h2 className="w-full text-white text-center mb-3 font-bold text-xl">Add School</h2> 
        <div>
          <label className="block text-white mb-1">First Name</label>
          <input
            {...register("name", { required: "Name is required" })}
            className="w-full py-1 rounded-md bg-white text-black focus:outline-none"
            placeholder="Enter Name..."
          />
          {errors.name && (
            <p className="text-red-400 text-sm mt-1">{errors.name.message}</p>
          )}
        </div>

        <div>
          <label className="block text-white mb-1">Address</label>
          <input
            {...register("address", { required: "Address is required" })}
            className="w-full py-1 rounded-md bg-white text-black focus:outline-none"
            placeholder="Enter Address..."
          />
          {errors.address && (
            <p className="text-red-400 text-sm mt-1">
              {errors.address.message}
            </p>
          )}
        </div>

        <div>
          <label className="block text-white mb-1">City</label>
          <input
            {...register("city", { required: "City is required" })}
            className="w-full py-1 rounded-md bg-white text-black focus:outline-none"
            placeholder="Enter city..."
          />
          {errors.city && (
            <p className="text-red-400 text-sm mt-1">{errors.city.message}</p>
          )}
        </div>

        <div>
          <label className="block text-white mb-1">State</label>
          <input
            {...register("state", { required: "State is required" })}
            className="w-full py-1 rounded-md bg-white text-black focus:outline-none"
            placeholder="Enter State..."
          />
          {errors.state && (
            <p className="text-red-400 text-sm mt-1">{errors.state.message}</p>
          )}
        </div>

        <div>
          <label className="block text-white mb-1">Contact</label>
          <input
            type="number"
            {...register("contact", {
              required: "Contact is required",
              minLength: { value: 10, message: "At least 10 digits required" },
             
            })}
            className="w-full py-1 rounded-md bg-white text-black focus:outline-none"
            placeholder="Enter Contact..."
          />
          {errors.contact && (
            <p className="text-red-400 text-sm mt-1">
              {errors.contact.message}
            </p>
          )}
        </div>

        <div>
          <label className="block text-white mb-1">Image URL</label>
          <input
            {...register("image", {
              required: "Image URL is required",
              pattern: {
                value: /^(https?:\/\/.*\.(?:png|jpg|jpeg|gif|webp))$/i,
                message: "Enter a valid image URL",
              },
            })}
            className="w-full py-1 rounded-md bg-white text-black focus:outline-none"
            placeholder=" https://example.jpg"
          />
          {errors.image && (
            <p className="text-red-400 text-sm mt-1">{errors.image.message}</p>
          )}
        </div>

        <div>
          <label className="block text-white mb-1">Email</label>
          <input
            {...register("email", {
              required: "Email is required",
              pattern: {
                value: /^\S+@\S+$/i,
                message: "Enter a valid email",
              },
            })}
            className="w-full py-1 rounded-md bg-white text-black focus:outline-none"
            placeholder="Enter valid email id"
          />
          {errors.email && (
            <p className="text-red-400 text-sm mt-1">{errors.email.message}</p>
          )}
        </div>

      <div className="w-full flex justify-center items-center">
          {submitted? <><h2 className="text-green-500 font-bold text-lg">Success!!</h2></>:<>
          <button
          type="submit"
          className="w-24 bg-green-600 text-white font-semibold py-1 px-4 rounded-md hover:bg-green-700 transition mt-5 hover:scale-105"
        >
          Submit
        </button></>}
      </div>
      </form>

      
    </div>
  );
}
