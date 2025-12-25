import React, { useState, useEffect } from "react";
import axios from "axios";


const API_URL = "https://localhost:44384/api/mobiles";
const BASE_URL = "https://localhost:44384";

function Mobile() {
  const [mobiles, setMobiles] = useState([]);
  const [id, setId] = useState(0);
  const [modelName, setModelName] = useState("");
  const [price, setPrice] = useState("");
  const [coverImage, setCoverImage] = useState(null);
  const [galleryImages, setGalleryImages] = useState(null);

  // --- 1. Data Load Karna ---
  useEffect(() => {
    fetchMobiles();
  }, []);

  const fetchMobiles = async () => {
    try {
      const response = await axios.get(API_URL);
      console.log("Data from API:", response.data); 
      setMobiles(response.data);
    } catch (error) {
      console.error("Error fetching data:", error);
      alert("API Error! Console check karein.");
    }
  };


  const handleSubmit = async (e) => {
    e.preventDefault();
    const formData = new FormData();
    formData.append("modelName", modelName);
    formData.append("price", price);
    if (coverImage) formData.append("coverImage", coverImage);
    

    if (galleryImages) {
      for (let i = 0; i < galleryImages.length; i++) {
        formData.append("galleryImages", galleryImages[i]);
      }
    }

    try {
      if (id === 0) {
    
        await axios.post(API_URL, formData, {
          headers: { "Content-Type": "multipart/form-data" },
        });
        alert("Mobile Added Successfully!");
      } else {
   
        await axios.put(`${API_URL}/${id}`, formData, {
          headers: { "Content-Type": "multipart/form-data" },
        });
        alert("Mobile Updated Successfully!");
      }
      clearForm();
      fetchMobiles(); 
    } catch (error) {
      console.error(error);
      alert("Error saving data! Check Backend.");
    }
  };


  const handleDelete = async (itemId) => {
    if (window.confirm("Are you sure you want to delete?")) {
      try {
        await axios.delete(`${API_URL}/${itemId}`);
        fetchMobiles();
      } catch (error) {
        alert("Error deleting item");
      }
    }
  };


  const handleEdit = (item) => {
    setId(item.id);
    setModelName(item.modelName);
    setPrice(item.price);
    setCoverImage(null);
    setGalleryImages(null);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const clearForm = () => {
    setId(0);
    setModelName("");
    setPrice("");
    setCoverImage(null);
    setGalleryImages(null);

    document.getElementById("coverInput").value = "";
    document.getElementById("galleryInput").value = "";
  };

  return (
    <div className="min-h-screen bg-gray-100 p-8 font-sans">
      <div className="max-w-5xl mx-auto">
        
  
        <h2 className="text-3xl font-bold text-center text-gray-800 mb-8">
        Mobile Management System
        </h2>

       
        <div className="bg-white shadow-xl rounded-lg p-6 mb-10 border border-gray-200">
          <h3 className="text-xl font-semibold text-gray-700 mb-4 border-b pb-2">
            {id === 0 ? "Add New Mobile" : "Update Mobile Details"}
          </h3>
          
          <form onSubmit={handleSubmit} className="space-y-4">
       
            <div>
              <label className="block text-gray-700 font-medium mb-1">Model Name</label>
              <input
                type="text"
                className="w-full p-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="Enter Model Name (e.g. iPhone 15)"
                value={modelName}
                onChange={(e) => setModelName(e.target.value)}
                required
              />
            </div>

        
            <div>
              <label className="block text-gray-700 font-medium mb-1">Price</label>
              <input
                type="number"
                className="w-full p-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="Enter Price"
                value={price}
                onChange={(e) => setPrice(e.target.value)}
                required
              />
            </div>

      
            <div>
              <label className="block text-gray-700 font-medium mb-1">
                Cover Image {id === 0 && <span className="text-red-500">*</span>}
              </label>
              <input
                id="coverInput"
                type="file"
                className="w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded file:border-0 file:text-sm file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100"
                accept="image/*"
                onChange={(e) => setCoverImage(e.target.files[0])}
                required={id === 0}
              />
            </div>

        
            <div>
              <label className="block text-gray-700 font-medium mb-1">Gallery Images</label>
              <input
                id="galleryInput"
                type="file"
                className="w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded file:border-0 file:text-sm file:font-semibold file:bg-green-50 file:text-green-700 hover:file:bg-green-100"
                accept="image/*"
                multiple
                onChange={(e) => setGalleryImages(e.target.files)}
              />
            </div>

    
            <div className="pt-2 flex gap-2">
              <button
                type="submit"
                className={`w-full py-2 px-4 rounded font-bold text-white transition duration-200 ${
                  id === 0 ? "bg-green-600 hover:bg-green-700" : "bg-blue-600 hover:bg-blue-700"
                }`}
              >
                {id === 0 ? "Save Mobile" : "Update Mobile"}
              </button>
              
              {id !== 0 && (
                <button
                  type="button"
                  onClick={clearForm}
                  className="w-1/3 bg-gray-500 hover:bg-gray-600 text-white font-bold py-2 px-4 rounded"
                >
                  Cancel
                </button>
              )}
            </div>
          </form>
        </div>

    
        <div className="bg-white shadow-lg rounded-lg overflow-hidden border border-gray-200">
          <table className="w-full text-left border-collapse">
            <thead className="bg-gray-800 text-white">
              <tr>
                <th className="p-4 text-sm font-semibold uppercase tracking-wider">Image</th>
                <th className="p-4 text-sm font-semibold uppercase tracking-wider">Model Name</th>
                <th className="p-4 text-sm font-semibold uppercase tracking-wider">Price</th>
                <th className="p-4 text-sm font-semibold uppercase tracking-wider text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {mobiles.length === 0 ? (
                <tr>
                  <td colSpan="4" className="p-6 text-center text-gray-500">
                    No data found. Try adding a mobile!
                  </td>
                </tr>
              ) : (
                mobiles.map((mobile, index) => (
                  <tr key={mobile.id || index} className="hover:bg-gray-50 transition">
                    <td className="p-3">
                 
                      <img
                        src={`${BASE_URL}${mobile.coverImagePath}`}
                        alt="Mobile"
                        className="h-16 w-16 object-cover rounded shadow-sm border"
                        onError={(e) => { e.target.src = "https://via.placeholder.com/64"; }}
                      />
                    </td>
           
                    <td className="p-3 font-medium text-gray-800">{mobile.modelName}</td>
                    <td className="p-3 text-green-600 font-bold">Rs. {mobile.price}</td>
                    <td className="p-3 text-right space-x-2">
                      <button
                        onClick={() => handleEdit(mobile)}
                        className="bg-yellow-500 hover:bg-yellow-600 text-white px-3 py-1 rounded text-sm font-medium transition"
                      >
                        Edit
                      </button>
                      <button
                        onClick={() => handleDelete(mobile.id)}
                        className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded text-sm font-medium transition"
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

      </div>
    </div>
  );
}

export default Mobile;