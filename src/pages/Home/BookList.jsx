import React, {  useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router";


const BookList = () => {
  const [books, setBooks] = useState([]);
  const token = localStorage.getItem("token");
  console.log(token);
  useEffect(() => {
    axios
      .get(`http://localhost:5000/api/books`,{
        headers: {
          Authorization: `Bearer ${token}`,
        },
      })
      .then((res) => {
        console.log(res.data);
        setBooks(res.data);
      })
      .catch((err) => console.error(err));
  }, []);

  return (
    <div className="container mx-auto px-6 py-12">
      <h1 className="text-3xl sm:text-4xl font-bold mb-10 text-center text-gray-800">
        Explore All Books
      </h1>

      {/* Books Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3  gap-8">
        {books?.map((book) => (
          <div
            key={book._id}
            className="bg-white shadow-lg rounded-2xl overflow-hidden hover:scale-105 transform transition duration-300"
          >
         

            {/* Book Info */}
            <div className="p-5">
              <h3 className="text-lg font-semibold text-gray-800 truncate">
                {book?.title}
              </h3>
              <p className="text-sm text-gray-500 mt-1 truncate">
                by {book?.author}
              </p>

              <div className="flex justify-between items-center mt-2">
                <span className="text-xs text-gray-400">
                  {book?.genre} • {book?.year}
                </span>
                <span className="text-yellow-500 font-semibold text-sm">
                  ⭐ {book?.averageRating || "No rating"}
                </span>
              </div>

              <Link
                to={`/books/${book?._id}`}
                className="mt-4 block w-full text-center bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition"
              >
                View Details
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default BookList;
