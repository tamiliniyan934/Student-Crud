import { useEffect, useState } from "react";
import { getAllUsers, getUserById, createUser } from "../services/userService";

function UserList() {
    const [users, setUsers] = useState([]);
    const [singleUser, setSingleUser] = useState(null);

    // 👉 NEW states for form
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");

    useEffect(() => {
        getAllUsers()
            .then((response) => {
                setUsers(response.data);
            })
            .catch((error) => {
                console.error("Error fetching users:", error);
            });
    }, []);

    // GET BY ID
    const fetchUser = () => {
        getUserById(1).then((res) => {
            setSingleUser(res.data);
        });
    };

    // ✅ POST METHOD
    const addUser = () => {
        const newUser = {
            name: name,
            email: email
        };

        createUser(newUser)
            .then((res) => {
                console.log("User Added:", res.data);

                // refresh list
                setUsers([...users, res.data]);

                // clear input
                setName("");
                setEmail("");
            })
            .catch((err) => console.log(err));
    };

    return (
        <div>
            <h2>All Users</h2>

            {/* 👉 FORM */}
            <input
                type="text"
                placeholder="Enter name"
                value={name}
                onChange={(e) => setName(e.target.value)}
            />

            <input
                type="email"
                placeholder="Enter email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
            />

            <button onClick={addUser}>Add User</button>

            <br /><br />

            {/* GET BY ID */}
            <button onClick={fetchUser}>Get User By ID</button>

            {singleUser && (
                <div>
                    <h3>{singleUser.name}</h3>
                    <p>{singleUser.email}</p>
                </div>
            )}

            <ul>
                {users.map((user) => (
                    <li key={user.id}>
                        {user.name} - {user.email}
                    </li>
                ))}
            </ul>
        </div>
    );
}

export default UserList;