import axios from 'axios';
import React from 'react';

const Addbook = () => {
    const handleSubmit = (e) => {
        e.preventDefault();
        const formData = new FormData(e.target);
        const bookData = Object.fromEntries(formData);
        console.log(bookData);

      axios.post('http://localhost:5000/api/books', bookData)
  .then(res => {
    alert('Book added successfully!');
    console.log(res.data);
    e.target.reset();
  })
  .catch(err => {
    console.error(err);
    alert('Failed to add book');
  });

    }
    return (
           <div className="max-w-lg mx-auto bg-white shadow p-6 rounded mt-6">
      <h2 className="text-2xl font-bold mb-4">➕ Add a New Book</h2>
      <form onSubmit={handleSubmit} className="space-y-3">
        <input
          type="text"
          name="title"
          placeholder="Title"
         
          className="w-full p-2 border rounded"
          required
        />
        <input
          type="text"
          name="author"
          placeholder="Author"
         
          className="w-full p-2 border rounded"
          required
        />
        <select
          name="genre"
          
          className="w-full p-2 border rounded"
          required
        >
          <option value="">Select Genre</option>
          <option value="Fiction">Fiction</option>
          <option value="Non-Fiction">Non-Fiction</option>
          <option value="Mystery">Mystery</option>
          <option value="Sci-Fi">Sci-Fi</option>
        </select>
        <input
          type="number"
          name="year"
          placeholder="Published Year"
       
          className="w-full p-2 border rounded"
          required
        />
        <textarea
          name="description"
          placeholder="Description"
         
          className="w-full p-2 border rounded"
          rows="4"
          required
        />
        <button
          type="submit"
          className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700"
        >
          Submit Book
        </button>
      </form>
    </div>
    );
};

export default Addbook;