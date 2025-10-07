import React, { useEffect, useState } from "react";
import { useParams } from "react-router";
import axios from "axios";
import Stars from "react-stars";

const BookDetails = () => {
  const { id } = useParams();
  const [rating, setRating] = useState(0);
  const [book, setBook] = useState(null);

  // current review text (input)
  const [reviewText, setReviewText] = useState("");

  // all submitted reviews (local display)
  const [reviews, setReviews] = useState([]);

  // Fetch book details
  const fetchBook = async () => {
    try {
      const res = await axios.get(`http://localhost:5000/api/books/${id}`);
      setBook(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchBook();
  }, [id]);

  // Rating change
  const ratingChanged = (newRating) => {
    setRating(newRating);
  };

  // Submit review
  const handleSubmit = (e) => {
    e.preventDefault();

   

    const newReview = {
      text: reviewText,
      rating: rating,
    };

    console.log("Submitting review:", newReview);

    axios.post("http://localhost:5000/api/reviews", {  newReview , bookId: id})
    .then((res)=>{
      console.log("Review submitted:", res.data);
      setReviews([...reviews, res.data]);
    })

    // locally add review

    // reset form
    setReviewText("");
    setRating(0);

    // later you can also POST to backend:
    // await axios.post(`/api/reviews`, { bookId: id, ...newReview });
  };

  useEffect(()=>{
    axios.get(`http://localhost:5000/api/reviews/${id}`)
    .then((res)=>{
      setReviews(res.data);
    })
  }, [id])

  const handleDeleteReview = (reviewId) => {
     axios.delete(`http://localhost:5000/api/reviews/${reviewId}`)
     .then((res)=>{
       const update=reviews.filter((r)=>r._id !== reviewId)
       setReviews(update);
     })


  }
  return (
    <div className="container mx-auto px-6 py-8">
      {/* Book Info */}
      <div className="bg-white shadow rounded-xl p-6 mb-8">
        <h1 className="text-2xl font-bold">{book?.title}</h1>
        <p className="text-gray-600">by {book?.author}</p>
        <p className="text-sm text-gray-500">
          {book?.genre} • {book?.year}
        </p>
        <p className="mt-3">{book?.description}</p>
        <p className="mt-2 text-yellow-500 font-medium">
          ⭐ Average Rating: {book?.averageRating || "No rating yet"}
        </p>
      </div>

      {/* Reviews Section */}
      <div className="bg-white shadow rounded-xl p-6">
        <h2 className="text-xl font-bold mb-4">Reviews</h2>

        <form onSubmit={handleSubmit}>
          <Stars
            count={5}
            value={rating}
            onChange={ratingChanged}
            size={40}
            color2={"#ffd700"}
          />

          <textarea
            name="review"
            value={reviewText}
            onChange={(e) => setReviewText(e.target.value)}
            className="w-full p-2 border border-gray-300 rounded-md mt-3"
            placeholder="Write your review here..."
          ></textarea>

          <button
            type="submit"
            className="mt-2 bg-blue-500 text-white px-4 py-2 rounded-md hover:bg-blue-600"
          >
            Submit Review
          </button>
        </form>
      </div>

      {/* Display Reviews */}
      <div className="mt-6">
        {reviews.length > 0 ? (
          reviews.map((review, index) => (
            <div key={index} className="border-b py-4">
              <Stars
            count={5}
            value={review.rating}
            onChange={ratingChanged}
            size={40}
            color2={"#ffd700"}
          />
            
              <p className="mt-1">{review.text}</p>

              <button onClick={() => handleDeleteReview(review._id)} className="text-red-500">X</button>
            </div>
          ))
        ) : (
          <p>No reviews yet.</p>
        )}
      </div>
    </div>
  );
};

export default BookDetails;
