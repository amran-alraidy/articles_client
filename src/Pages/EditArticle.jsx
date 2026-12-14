
import axios from "axios";
import { useState } from "react";
import { useAuth } from "../context/AuthContext";
import { useNavigate, useLocation } from "react-router";

function EditArticle() {

    const location = useLocation();
    const navigate = useNavigate();

    const { token } = useAuth();

    const article = location.state;

    const [title, setTitle] = useState(article?.title || "");
    const [body, setBody] = useState(article?.body || "");

    const [isLoading, setIsloading] = useState(false);
    const [isError, setIsError] = useState(null);

    async function SendData(e) {
        e.preventDefault();

        if (title === "" || body === "") {
            setIsError("Please fill all fields");
            return;
        }

        try {
            setIsloading(true);
            setIsError(null);

            await axios.patch(
                `http://127.0.0.1:8000/api/update/${article.id}`,
                {
                    title: title,
                    body: body
                },
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            navigate("/articles");

        } catch (err) {
            setIsError("There is an unexpected error");
        } finally {
            setIsloading(false);
        }
    }

    return (
        <div className="flex justify-center items-center mt-10">

            <form
                onSubmit={SendData}
                className="flex flex-col border border-blue-400 rounded-xl w-1/2 justify-center items-center p-5 gap-4 shadow-sm"
            >

                <h1 className="text-2xl font-bold text-gray-800">
                    Edit Article
                </h1>

                <input
                    className="border border-blue-500 w-full p-2 rounded"
                    type="text"
                    placeholder="Enter article title..."
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                />

                <textarea
                    className="border border-blue-500 w-full p-2 rounded min-h-40"
                    placeholder="Enter article body..."
                    value={body}
                    onChange={(e) => setBody(e.target.value)}
                />

                <button
                    type="submit"
                    disabled={isLoading}
                    className="w-full bg-blue-700 text-white p-2 rounded hover:bg-blue-800 transition disabled:opacity-50"
                >
                    {isLoading ? "Updating..." : "Update Article"}
                </button>

                {isError && (
                    <p className="text-red-600">{isError}</p>
                )}

            </form>

        </div>
    );
}

export default EditArticle;
