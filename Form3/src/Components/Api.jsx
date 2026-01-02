// import React, { useEffect, useState } from "react";
// import axios from "axios";

// const Api = () => {
//   const [formData, setFormData] = useState({ name: "", email: "", password: "" });
//   const [data, setData] = useState([]);

//   // Fetch data on mount
//   useEffect(() => {
//     axios
//       .get("https://692d25d4e5f67cd80a4a468d.mockapi.io/api/v1/form")
//       .then((response) => {
//         setData(response.data);
//       })
//       .catch((error) => {
//         console.error("Error fetching data:", error);
//       });
//   }, []);

//   // Handle input changes
//   const handleChange = (e) => {
//     const { name, value } = e.target;
//     setFormData({ ...formData, [name]: value });
//   };

//   // Handle form submission (Create)
//   const handleSubmit = (e) => {
//     e.preventDefault();
//     axios
//       .post("https://692d25d4e5f67cd80a4a468d.mockapi.io/api/v1/form", formData)
//       .then((response) => {
//         setData([...data, response.data]);
//         setFormData({ name: "", email: "", password: "" }); // Reset form
//       })
//       .catch((error) => {
//         console.error("Error posting data:", error);
//       });
//   };

//   // Handle Delete
//   const handleDelete = (id) => {
//     axios
//       .delete(`https://692d25d4e5f67cd80a4a468d.mockapi.io/api/v1/form/${id}`)
//       .then(() => {
//         setData(data.filter((item) => item.id !== id));
//       })
//       .catch((error) => {
//         console.error("Error deleting data:", error);
//       });
//   };

//   return (
//     <div>
//       <h1 style={{ fontSize: 40, marginBottom: 20 }}>THIS IS MY MOCKAPI DATA</h1>

//       {/* --- FORM SECTION --- */}
//       <form onSubmit={handleSubmit} style={{ marginBottom: "20px", display: "flex", gap: "10px", flexDirection: "column", maxWidth: "300px" }}>
//         <input
//           type="text"
//           name="name"
//           placeholder="Name"
//           value={formData.name}
//           onChange={handleChange}
//           required
//           style={{ padding: "8px", border: "1px solid #ccc" }}
//         />
//         <input
//           type="email"
//           name="email"
//           placeholder="Email"
//           value={formData.email}
//           onChange={handleChange}
//           required
//           style={{ padding: "8px", border: "1px solid #ccc" }}
//         />
//         <input
//           type="password"
//           name="password"
//           placeholder="Password"
//           value={formData.password}
//           onChange={handleChange}
//           required
//           style={{ padding: "8px", border: "1px solid #ccc" }}
//         />
//         <button type="submit" style={{ padding: "10px", backgroundColor: "blue", color: "white", border: "none", cursor: "pointer" }}>
//           Submit
//         </button>
//       </form>

//       {/* --- DATA LIST SECTION --- */}
//       <div style={{ display: "flex", flexWrap: "wrap", gap: "20px" }}>
//         {data &&
//           data.map((item) => (
//             <div key={item.id} style={{ border: "1px solid black", padding: "10px", width: "200px" }}>
//               <h3>Name: {item.name}</h3>
//               <p>Email: {item.email}</p>
//               <p>Pass: {item.password}</p>
//               <p>ID: {item.id}</p>
              
//               {/* Delete Button */}
//               <button 
//                 onClick={() => handleDelete(item.id)}
//                 style={{ marginTop: "10px", backgroundColor: "red", color: "white", padding: "5px 10px", border: "none", cursor: "pointer" }}
//               >
//                 Delete
//               </button>
//             </div>
//           ))}
//       </div>
//     </div>
//   );
// };

// export default Api;

import React, { useEffect, useState, useCallback, useMemo } from "react";
import axios from "axios";

const Api = () => {
  const [formData, setFormData] = useState({ name: "", email: "", password: "" });
  const [data, setData] = useState([]);
  const API_URL = "https://692d25d4e5f67cd80a4a468d.mockapi.io/api/v1/form";

  // Fetch data on mount
  useEffect(() => {
    axios
      .get(API_URL)
      .then((response) => {
        setData(response.data);
      })
      .catch((error) => {
        console.error("Error fetching data:", error);
      });
  }, []);

  // Optimized: useCallback ensures this function instance remains stable
  // unless dependencies change. We use the functional update form for state
  // so it doesn't need to depend on the current state value.
  const handleChange = useCallback((e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  }, []);

  // Optimized: Depends on formData (for the API call).
  const handleSubmit = useCallback((e) => {
    e.preventDefault();
    axios
      .post(API_URL, formData)
      .then((response) => {
        // Use functional state update to always get the latest data array
        setData((prevData) => [...prevData, response.data]);
        setFormData({ name: "", email: "", password: "" });
      })
      .catch((error) => {
        console.error("Error posting data:", error);
      });
  }, [formData]);

  // Optimized: Does not depend on external variables if we use functional updates.
  const handleDelete = useCallback((id) => {
    axios
      .delete(`${API_URL}/${id}`)
      .then(() => {
        setData((prevData) => prevData.filter((item) => item.id !== id));
      })
      .catch((error) => {
        console.error("Error deleting data:", error);
      });
  }, []);

  // Optimized: useMemo calculates and caches the list of elements.
  // It only re-runs if 'data' changes.
  const memoizedDataList = useMemo(() => {
    return data.map((item) => (
      <div 
        key={item.id} 
        className="border border-gray-300 p-4 rounded shadow-sm bg-white hover:shadow-md transition-shadow"
      >
        <h3 className="text-xl font-bold text-gray-800">{item.name}</h3>
        <p className="text-gray-600">{item.email}</p>
        <p className="text-gray-500 text-sm">Pass: {item.password}</p>
        <p className="text-xs text-gray-400 mt-2">ID: {item.id}</p>
        
        <button 
          onClick={() => handleDelete(item.id)}
          className="mt-3 bg-red-500 hover:bg-red-600 text-white py-1 px-3 rounded text-sm transition-colors cursor-pointer"
        >
          Delete
        </button>
      </div>
    ));
  }, [data, handleDelete]);

  return (
    <div className="p-8 max-w-6xl mx-auto font-sans">
      <h1 className="text-4xl font-bold mb-6 text-center text-blue-600">
        MOCKAPI DATA
      </h1>

      {/* --- FORM SECTION --- */}
      <div className="flex justify-center mb-10">
        <form 
          onSubmit={handleSubmit} 
          className="flex flex-col gap-4 w-full max-w-sm bg-gray-50 p-6 rounded-lg shadow-md"
        >
          <input
            type="text"
            name="name"
            placeholder="Name"
            value={formData.name}
            onChange={handleChange}
            required
            className="p-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-400"
          />
          <input
            type="email"
            name="email"
            placeholder="Email"
            value={formData.email}
            onChange={handleChange}
            required
            className="p-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-400"
          />
          <input
            type="password"
            name="password"
            placeholder="Password"
            value={formData.password}
            onChange={handleChange}
            required
            className="p-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-400"
          />
          <button 
            type="submit" 
            className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-4 rounded transition-colors cursor-pointer"
          >
            Submit
          </button>
        </form>
      </div>

      {/* --- DATA LIST SECTION --- */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {data && memoizedDataList}
      </div>
    </div>
  );
};

export default Api;
