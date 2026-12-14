
import { Link } from "react-router";
import axios from "axios";
import { useState } from "react";
import { useAuth } from "../context/AuthContext";

function ArticleCard({ id, title, body, userId, onDelete }) {

  const { user, token } = useAuth();

  const [isLoading, setIsloading] = useState(false);

  const handleDelete = async () => {

    const confirmed = confirm("Are you sure to delete this article ?");
    if (!confirmed) return;

    try {
      setIsloading(true);

      await axios.delete(
        `http://127.0.0.1:8000/api/delete/${id}`,
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      onDelete(id);

    } catch (err) {
      alert("There is an unexpected error");
    } finally {
      setIsloading(false);
    }
  }

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-5 flex flex-col justify-between">

      <h2 className="text-lg font-bold text-gray-900 mb-2 line-clamp-2">
        {title}
      </h2>

      <p className="text-gray-500 text-sm leading-relaxed line-clamp-3 mb-4">
        {body}
      </p>

      <hr className="border-gray-100 mb-4" />

      <div className="flex items-center justify-between">

        <Link
          to={`/articles/${id}`}
          className="text-blue-600 text-sm font-medium hover:underline"
        >
          Read full article
        </Link>

        {user && user.id === userId && (
          <div className="flex items-center gap-2">

            <Link
              to="/edit"
              state={{ id, title, body }}
              className="flex items-center gap-1 bg-blue-50 text-blue-600 border border-blue-200 rounded-md px-3 py-1.5 text-sm font-medium hover:bg-blue-100 transition-colors"
            >
              ✏️ Edit
            </Link>

            <button
              onClick={handleDelete}
              disabled={isLoading}
              className="flex items-center gap-1 bg-red-50 text-red-500 border border-red-200 rounded-md px-3 py-1.5 text-sm font-medium hover:bg-red-100 transition-colors disabled:opacity-50"
            >
              {isLoading ? "Deleting..." : "🗑 Delete"}
            </button>

          </div>
        )}

      </div>
    </div>
  )
}

export default ArticleCard;
