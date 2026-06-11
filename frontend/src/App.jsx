import { useState, useEffect } from "react";
import AddPost from "./AddPost";
const API_URL = "http://127.0.0.1:8000/api/";

export default function App() {
  const [posts, setPosts] = useState({});
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const [todos, setTodos] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [loading, setLoading] = useState(false)
  const fetchTodos = async () => {
    const res = await fetch(API_URL);
    const data = await res.json();
    console.log(data);
    setPosts(data)
    
    // setPosts(Object.entries(data));
  };

  useEffect(() => {

    fetchTodos();
    setLoading(false)
  }, []);

  const deleteTodo = async (id) => {
    await fetch(`${API_URL}${id}`, {
      method: "DELETE",
    });

    fetchTodos();
  };

  const addTodo = async () => {
    console.log("========", title, body)
    if (!title.trim()) return;
    if (!body.trim()) return;

    await fetch(API_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        title: title,
        body: body,
      }),
    });
    fetchTodos();
    setTitle("")
    setBody("")

  }
console.log("posts", posts);

  return (
    // import { useState } from "react";

    // export default function App() {


    // return (
    <>
    {loading && "loading...."}
      <div className="w-full mt-10 text-center">

        <button
          onClick={() => setShowModal(true)}
          className="cursor-pointer bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded"
        >
          Add Post
        </button>

        <table className="container m-auto text-center border-4 mt-4">
          <thead className="bg-amber-950 text-white">
            <tr>
              <th className="border-4">Title</th>
              <th className="border-4">Body</th>
              <th className="border-4">Delete</th>
            </tr>
          </thead>

          <tbody>
            
            {/* {posts.map((element, index) => ( */}
              {Object.entries(posts).map(([id, post]) => (
              <tr key={id}>
                <td className="border-4">
                  {post.title}
                </td>

                <td className="border-4">
                  {post.body}
                </td>

                <td className="border-4">
                  <button onClick={() => deleteTodo(id)} className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded">
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {showModal && (
        <div className="fixed inset-0 bg-black/50 flex justify-center items-center z-50">

          <div className="bg-white p-6 rounded-xl w-96 shadow-xl">

            <h2 className="text-2xl font-bold mb-4">
              Add New Post
            </h2>

            <input
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              type="text"
              placeholder="Title"
              className="w-full border p-2 rounded mb-3"
            />

            <textarea
              value={body}
              onChange={(e) => setBody(e.target.value)}
              placeholder="Body"
              className="w-full border p-2 rounded mb-3"
              rows="4"
            />

            <div className="flex justify-end gap-2">

              <button
                onClick={() => setShowModal(false)}
                className="bg-gray-400 text-white px-4 py-2 rounded"
              >
                Cancel
              </button>

              <button onClick={addTodo}
                className="bg-green-500 text-white px-4 py-2 rounded"
              >
                Save
              </button>

            </div>
          </div>
        </div>
      )}
    </>
  );
}
// }