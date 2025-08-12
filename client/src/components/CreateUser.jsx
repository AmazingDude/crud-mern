import { React, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function CreateUser() {
	const [name, setName] = useState();
	const [email, setEmail] = useState();
	const [age, setAge] = useState();
	const navigate = useNavigate();

	const Submit = (e) => {
		e.preventDefault();
		axios
			.post("https://crud-mern-34nb.onrender.com/createUser", {
				name,
				email,
				age,
			})
			.then((result) => {
				console.log(result);
				navigate("/");
			})
			.catch((err) => console.log(err));
	};

	return (
		<section className="flex h-[100vh] justify-center items-center bg-neutral-900">
			<div className="bg-neutral-800 rounded-3xl p-5 text-neutral-100 w-80">
				<form onSubmit={Submit}>
					<h2 className="text-xl font-bold mb-3 text-center">Add User</h2>
					<div className="mb-2 flex flex-col gap-1">
						<label htmlFor="">Name</label>
						<input
							type="text"
							placeholder="Enter Name"
							className="block w-full rounded-md border border-neutral-500 shadow-sm
         px-3 py-2 sm:text-sm"
							onChange={(e) => setName(e.target.value)}
						/>
					</div>
					<div className="mb-2 flex flex-col gap-1">
						<label htmlFor="">Email</label>
						<input
							type="text"
							placeholder="Enter Email"
							className="block w-full rounded-md border border-neutral-500 shadow-sm
         px-3 py-2 sm:text-sm"
							onChange={(e) => setEmail(e.target.value)}
						/>
					</div>
					<div className="mb-2 flex flex-col gap-1">
						<label htmlFor="">Age</label>
						<input
							type="text"
							placeholder="Enter Age"
							className="block w-full rounded-md border border-neutral-500 shadow-sm
         px-3 py-2 sm:text-sm"
							onChange={(e) => setAge(e.target.value)}
						/>
					</div>
					<button className="px-2 py-1.5 bg-neutral-100 text-black w-full mt-3 rounded-full text-sm hover:bg-neutral-300 cursor-pointer transition duration-150">
						Submit
					</button>
				</form>
			</div>
		</section>
	);
}

export default CreateUser;
