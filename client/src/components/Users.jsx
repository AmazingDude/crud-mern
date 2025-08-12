import React, { useState } from "react";
import { useEffect } from "react";
import { Link } from "react-router-dom";
import axios from "axios";

function Users() {
	const [users, setUsers] = useState([]);

	const handleDelete = (id) => {
		axios
			.delete("https://crud-mern-34nb.onrender.com/deleteUser/" + id)
			.then((res) => {
				console.log(res);
				window.location.reload();
			})
			.catch((err) => console.log(err));
	};

	useEffect(() => {
		axios
			.get("https://crud-mern-34nb.onrender.com")
			.then((result) => setUsers(result.data))
			.catch((err) => console.log(err));
	}, []);

	return (
		<section className="flex h-[100vh] justify-center items-center bg-neutral-900">
			<div className="bg-neutral-800 rounded-3xl p-5 text-neutral-100">
				<div className="mb-3">
					<Link
						to="/create"
						className="bg-neutral-100 px-2 py-1.5 text-black rounded-xl hover:bg-neutral-300 transition duration-150"
					>
						Add +
					</Link>
				</div>
				<table className="min-w-full">
					<thead className="">
						<tr>
							<th className="px-4 py-2 border-b">Name</th>
							<th className="px-4 py-2 border-b">Email</th>
							<th className="px-4 py-2 border-b">Age</th>
							<th className="px-4 py-2 border-b">Action</th>
						</tr>
					</thead>
					<tbody>
						{users.map((user) => {
							return (
								<tr>
									<td className="px-4 py-2 border-b">{user.name}</td>
									<td className="px-4 py-2 border-b">{user.email}</td>
									<td className="px-4 py-2 border-b">{user.age}</td>
									<td className="px-4 py-2 border-b">
										<div className="flex gap-0.5">
											<Link
												to={`/update/${user._id}`}
												className="text-sm rounded-bl-lg rounded-tl-lg  px-2 py-1 bg-neutral-600 hover:bg-neutral-50 hover:text-black transition duration-150"
											>
												Edit
											</Link>
											<button
												className="text-sm rounded-br-lg rounded-tr-lg  px-2 py-1 bg-neutral-600 hover:bg-neutral-50 hover:text-black transition duration-150"
												onClick={(e) => handleDelete(user._id)}
											>
												Delete
											</button>
										</div>
									</td>
								</tr>
							);
						})}
					</tbody>
				</table>
			</div>
		</section>
	);
}

export default Users;
