import { React, useState, useEffect, useRef } from "react";
import { useLocation } from "react-router-dom";
import {
  Plus,
  Eye,
  Edit,
  Trash2,
  MapPin,
  Camera,
  IndianRupee,
  Calendar,
  Package,
  Mic,
} from "lucide-react";
import { mockCrops, mockLocationData } from "../Mock.jsx";

const formatToINR = (amount) => {
  const formatter = new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0, 
  });
  return formatter.format(amount);
};

export const DashboardHome = () => {
  const location = useLocation();
  const [user, setUser] = useState(null);
  const [crops, setCrops] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [showUploadForm, setShowUploadForm] = useState(false);
  const [formData, setFormData] = useState({
    crop: "",
    quantity: "",
    amount_per_quintal: "",
    state: "",
    district: "",
    tehsil: "",
    village: "",
    harvestDate: "",
    qualityGrade: "A",
    photos: [],
  });

  const [cropToEdit, setCropToEdit] = useState(null);
  const [isRecording, setIsRecording] = useState(false);
  const recognitionRef = useRef(null);

  useEffect(() => {
    const userData = localStorage.getItem("agrisetu_user");
    if (userData) {
      const parsedUser = JSON.parse(userData);
      if (parsedUser.type === "farmer") setUser(parsedUser.data);
    }
  }, []);

    useEffect(() => {
    if (location.hash) {
      const id = location.hash.substring(1); // Remove the '#'
      const element = document.getElementById(id);
      if (element) {
        // Use block: 'start' to align the top of the element to the top of the viewport
        element.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    }
  }, [location]);

  useEffect(() => {
      const fetchCrops = async () => {
        setIsLoading(true);
        try {
          // 1. Get user info and token from localStorage
          const userInfo = JSON.parse(localStorage.getItem('agrisetu_user'));
          const token = userInfo ? userInfo.token : null;

          // 2. If there's no token, don't even try to fetch.
          if (!token) {
            setIsLoading(false);
            console.log("User not logged in, cannot fetch crops.");
            return; // Stop the function here
          }

          // 3. Make the fetch request WITH the Authorization header
          const response = await fetch('https://agrisetu-backend-ooxf.onrender.com/api/farmers/crops', {
            headers: {
              // This is the "ID card" your backend is looking for
              'Authorization': `Bearer ${token}` 
            }
          }); 

          if (!response.ok) {
            // This will now give a more useful error, like "401 Unauthorized" if the token is bad
            throw new Error(`Failed to fetch crops: ${response.status} ${response.statusText}`);
          }
          
          const data = await response.json();
          console.log("Data received from API:", data); 
          setCrops(data);
          
        } catch (error) {
          console.error("Error fetching crops:", error);
        } finally {
          setIsLoading(false);
        }
      };

      fetchCrops();
    }, []);

  const processSpeech = async (text) => {
    try {
      const API_URL = "https://agrisetu-backend-ooxf.onrender.com/details";
      const response = await fetch(API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text }),
      });
      if (!response.ok) throw new Error("API request failed");
      const data = await response.json();
      setFormData((prev) => ({
        ...prev,
        crop: data.crop || prev.crop,
        quantity: data.quantity || prev.quantity,
        amount_per_quintal: data.amount_per_quintal || prev.amount_per_quintal,
        state: data.state || prev.state,
        district: data.district || prev.district,
        tehsil: data.tehsil || prev.tehsil,
        village: data.village || prev.village,
        harvestDate: data.harvestDate || prev.harvestDate,
      }));
    } catch (err) {
      console.error(err);
    }
  };

  const toggleRecording = () => {
    if (!recognitionRef.current) return;
    isRecording ? recognitionRef.current.stop() : recognitionRef.current.start();
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleEditClick = (crop) => {
  setCropToEdit(crop); // Remember which crop we're editing
  
  setFormData({
    crop: crop.name, 
    quantity: crop.quantity.toString(),
    amount_per_quintal: (crop.price / crop.quantity).toString(), // Use 'price' instead of 'priceExpected'
    state: crop.state, // Use direct properties, not nested 'location'
    district: crop.district,
    tehsil: crop.tehsil,
    village: crop.village,
    harvestDate: crop.harvestDate,
    qualityGrade: crop.qualityGrade || "A",
    photos: crop.photos || [],
  });
    
    setShowUploadForm(true); // Open the form modal
  };

const handleFileUpload = (e) => {
  const newFiles = Array.from(e.target.files);
  const currentPhotosCount = formData.photos.length;
  const limit = 4;

  if (currentPhotosCount + newFiles.length > limit) {
    alert(`You can only upload a maximum of ${limit} images.`);
    e.target.value = null;
    return;
  }

  setFormData((prev) => ({
    ...prev,
    photos: [...prev.photos, ...newFiles],
  }));

  e.target.value = null;
};

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // ... The FormData creation is correct ...
    const dataToSubmit = new FormData();
    // ... (all the dataToSubmit.append calls are correct) ...

    try {
      const userInfo = JSON.parse(localStorage.getItem('agrisetu_user'));
      const token = userInfo ? userInfo.token : null;
      
      if (!token) {
        alert("You must be logged in to submit a crop.");
        return;
      }
      
      let response;

      if (cropToEdit) {
        // --- UPDATE LOGIC ---
        console.log("Sending UPDATE request to backend...");

        response = await fetch(`https://agrisetu-backend-ooxf.onrender.com/api/farmers/crops/${cropToEdit._id}`, {
          method: 'PUT',
          headers: { 'Authorization': `Bearer ${token}` },
          body: dataToSubmit,
        });

        if (!response.ok) throw new Error('Failed to update crop.');
        
        const updatedCropFromServer = await response.json();
        
        // Update the UI with the real data from the server
        setCrops(prevCrops => prevCrops.map(c => 
          c._id === updatedCropFromServer._id ? updatedCropFromServer : c
        ));

      } else {
        // --- CREATE LOGIC ---
        console.log("Sending CREATE request to backend...");

        response = await fetch(`https://agrisetu-backend-ooxf.onrender.com/api/farmers/crops`, {
          method: 'POST',
          headers: { 'Authorization': `Bearer ${token}` },
          body: dataToSubmit,
        });

        if (!response.ok) throw new Error('Failed to create crop.');

        const newCropFromServer = await response.json();

        // Update the UI with the real data from the server
        setCrops((prev) => [newCropFromServer, ...prev]);
      }

    } catch (error) {
      console.error("Failed to submit crop:", error);
      alert("There was an error submitting your crop. Please try again.");
    } finally {
      closeUploadForm();
    }
  };

  const closeUploadForm = () => {
    setShowUploadForm(false);
    setCropToEdit(null); 
    setFormData({
      crop: "", quantity: "", amount_per_quintal: "", state: "", district: "",
      tehsil: "", village: "", harvestDate: "", qualityGrade: "A", photos: [],
    });
  };

  if (!user)
    return (
      <div className="flex items-center justify-center h-screen bg-gradient-to-br from-[#F9FAFB] to-[#E8F5E9] text-[#2F855A] font-medium text-lg">
        Loading your dashboard...
      </div>
    );

  return (
    <div className="p-8 flex-1 bg-gradient-to-br from-[#F9FAFB] via-[#ECFDF5] to-[#E8F5E9] min-h-screen transition-all duration-300 font-inter">
      {/* Header */}
      <div className="bg-white/70 backdrop-blur-md rounded-2xl border border-[#E8F5E9] shadow-[0_8px_30px_rgba(0,0,0,0.06)] p-8 mb-10 transition-all">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div>
            <h1 className="text-3xl font-bold text-[#14532D]">
              Welcome, {user.name || "Farmer"} 🌾
            </h1>
            <p className="text-[#4B5563] flex items-center mt-1">
              <MapPin className="inline w-4 h-4 mr-1 text-[#34D399]" />
              {user.tehsil || "Kalan"}, {user.district || "Bhora"},{" "}
              {user.state || "Haryana"}
            </p>
          </div>
          <button
            onClick={() => setShowUploadForm(true)}
            className="px-5 py-2.5 flex items-center rounded-full bg-gradient-to-r from-[#34D399] to-[#6FCF97] text-white shadow-md hover:shadow-xl transition-all duration-300 hover:scale-105"
          >
            <Plus className="w-4 h-4 mr-2" /> Upload Crop
          </button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-12">
        {[
          {
            icon: Package,
            value: crops.length,
            label: "Total Crops",
          },
          {
            icon: IndianRupee,
              value: formatToINR(
                crops.reduce((sum, c) => sum + c.price, 0)
            ),
            label: "Expected Earnings",
          },
          {
            icon: Calendar,
            value: crops.filter((c) => c.status === "available").length,
            label: "Available",
          },
          {
            icon: Eye,
            value: 0,
            label: "Pending Orders",
          },
        ].map((card, idx) => (
          <div
            key={idx}
            className="bg-white/80 backdrop-blur-lg rounded-2xl border border-[#E8F5E9] shadow-[0_6px_25px_rgba(0,0,0,0.04)] hover:shadow-[0_10px_30px_rgba(0,0,0,0.07)] transition-all p-6 text-center"
          >
            <card.icon className="w-8 h-8 text-[#34D399] mx-auto mb-3" />
            <h3 className="text-xl font-semibold text-[#14532D]">
              {card.value}
            </h3>
            <p className="text-[#6B7280] text-sm">{card.label}</p>
          </div>
        ))}
      </div>

      {/* Crop List */}
      <div 
        id="your-crops-section"
        className="bg-white/80 backdrop-blur-md rounded-2xl border border-[#E8F5E9] shadow-[0_6px_25px_rgba(0,0,0,0.05)] p-8">
        <h3 className="text-2xl font-semibold text-[#14532D] mb-6">
          Your Crops
        </h3>
        {crops.length === 0 ? (
          <div className="text-center py-10">
            <Package className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <p className="text-[#6B7280] text-sm">No crops uploaded yet.</p>
          </div>
        ) : (
          crops.map((crop) => (
            <div
              key={crop._id}
              className="border border-[#E8F5E9] rounded-xl p-6 mb-5 bg-gradient-to-br from-white to-[#F9FAFB] shadow-sm hover:shadow-md hover:-translate-y-1 transition-all duration-300"
            >
              <div className="grid md:grid-cols-4 gap-6 items-start">
                <div>
                  <h4 className="font-semibold text-lg text-[#14532D]">
                    {crop.name}
                  </h4>
                  <p className="text-[#6B7280] text-sm flex items-center mt-1">
                    <MapPin className="inline w-3 h-3 mr-1 text-[#34D399]" />
                    {crop.village}, {crop.district}
                  </p>
                  <span
                    className={`inline-block px-2 py-1 text-xs rounded-full mt-2 ${
                      crop.status === "available"
                        ? "bg-[#D1FAE5] text-[#166534]"
                        : "bg-[#FEF9C3] text-[#854D0E]"
                    }`}
                  >
                    {crop.status}
                  </span>
                </div>
                <div>
                  <p className="text-[#6B7280] text-sm">Quantity</p>
                  <p className="font-semibold text-[#14532D]">
                    {crop.quantity} tons
                  </p>
                  <p className="text-[#6B7280] text-sm">
                    Harvest Date: {crop.harvestDate}
                  </p>
                </div>
                <div>
                  <p className="text-[#6B7280] text-sm">Expected Price</p>
                  <p className="font-semibold text-[#34D399]">
                    {formatToINR(crop.price)}
                  </p>
                  <p className="text-[#6B7280] text-sm">
                    {formatToINR(crop.pricePerTon)}/ton
                  </p>
                </div>
                <div className="flex space-x-2 justify-end">
                  <button className="p-2 text-[#2563EB] hover:bg-[#EFF6FF] rounded-lg transition">
                    <Eye className="w-4 h-4" />
                  </button>
                  <button onClick={() => handleEditClick(crop)}
                    className="p-2 text-[#059669] hover:bg-[#ECFDF5] rounded-lg transition">
                    
                    <Edit className="w-4 h-4" />
                  </button>
                  <button 
                      className="p-2 text-[#DC2626] hover:bg-[#FEF2F2] rounded-lg transition">
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Upload Form Modal */}
      {showUploadForm && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm p-4"
          onClick={closeUploadForm}
        >
          <div
            className="bg-white/90 rounded-3xl shadow-2xl border border-[#E8F5E9] max-w-2xl w-full relative p-10 overflow-y-auto max-h-[90vh]"
            onClick={(e) => e.stopPropagation()}
          >
            <h3 className="text-2xl font-semibold text-[#14532D] mb-6">
              {cropToEdit ? 'Edit Crop' : 'Upload New Crop'}
            </h3>

            {/* Floating Mic */}
            <div className="fixed bottom-8 left-1/2 transform -translate-x-1/2 z-50">
              <div className="relative w-20 h-20 flex items-center justify-center">
                {isRecording && (
                  <span className="absolute w-20 h-20 rounded-full bg-[#34D399] opacity-30 animate-ping"></span>
                )}
                <button
                  onClick={toggleRecording}
                  className={`relative z-10 w-16 h-16 rounded-full flex items-center justify-center text-white transition-all duration-300 ${
                    isRecording
                      ? "bg-[#34D399] shadow-[0_0_20px_#6FCF97] scale-110"
                      : "bg-gradient-to-r from-[#34D399] to-[#6FCF97] shadow-lg hover:scale-105 hover:shadow-[0_0_20px_#6FCF97]"
                  }`}
                >
                  <Mic className="w-8 h-8" />
                </button>
              </div>
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit} className="space-y-6 mt-4">
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <label className="text-[#374151] font-medium">
                    Crop Name
                  </label>
                  <input
                    name="crop"
                    type="text"
                    value={formData.crop}
                    onChange={handleInputChange}
                    className="mt-1 w-full border border-[#E5E7EB] rounded-lg px-3 py-2 focus:ring-2 focus:ring-[#6FCF97] outline-none transition"
                    placeholder="e.g., Wheat, Rice"
                    required
                  />
                </div>
                <div>
                  <label className="text-[#374151] font-medium">
                    Quantity (Quintal)
                  </label>
                  <input
                    name="quantity"
                    type="text"
                    value={formData.quantity}
                    onChange={handleInputChange}
                    className="mt-1 w-full border border-[#E5E7EB] rounded-lg px-3 py-2 focus:ring-2 focus:ring-[#6FCF97] outline-none transition"
                    placeholder="0"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="text-[#374151] font-medium">
                  Expected Price (₹)
                </label>
                <input
                  name="amount_per_quintal"
                  type="text"
                  value={formData.amount_per_quintal}
                  onChange={handleInputChange}
                  className="mt-1 w-full border border-[#E5E7EB] rounded-lg px-3 py-2 focus:ring-2 focus:ring-[#6FCF97] outline-none transition"
                  placeholder="Total expected amount"
                  required
                />
              </div>

              <div>
                <label className="text-[#374151] font-medium">Location</label>
                <div className="grid grid-cols-2 gap-4 mt-1">
                  <select
                    name="state"
                    value={formData.state}
                    onChange={handleInputChange}
                    className="border border-[#E5E7EB] rounded-lg px-3 py-2 focus:ring-2 focus:ring-[#6FCF97] outline-none transition"
                    required
                  >
                    <option value="">Select State</option>
                    {mockLocationData.states.map((state) => (
                      <option key={state} value={state}>
                        {state}
                      </option>
                    ))}
                  </select>
                  <select
                    name="district"
                    value={formData.district}
                    onChange={handleInputChange}
                    className="border border-[#E5E7EB] rounded-lg px-3 py-2 focus:ring-2 focus:ring-[#6FCF97] outline-none transition"
                    disabled={!formData.state}
                    required
                  >
                    <option value="">Select District</option>
                    {formData.state &&
                      mockLocationData.districts[formData.state]?.map((d) => (
                        <option key={d} value={d}>
                          {d}
                        </option>
                      ))}
                  </select>
                  <input
                    name="tehsil"
                    type="text"
                    value={formData.tehsil}
                    onChange={handleInputChange}
                    className="border border-[#E5E7EB] rounded-lg px-3 py-2 focus:ring-2 focus:ring-[#6FCF97] outline-none transition"
                    placeholder="Tehsil"
                    required
                  />
                  <input
                    name="village"
                    type="text"
                    value={formData.village}
                    onChange={handleInputChange}
                    className="border border-[#E5E7EB] rounded-lg px-3 py-2 focus:ring-2 focus:ring-[#6FCF97] outline-none transition"
                    placeholder="Village"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="text-[#374151] font-medium">
                  Harvest Date
                </label>
                <input
                  name="harvestDate"
                  type="date"
                  value={formData.harvestDate}
                  onChange={handleInputChange}
                  className="border border-[#E5E7EB] rounded-lg px-3 py-2 focus:ring-2 focus:ring-[#6FCF97] outline-none w-full mt-1 transition"
                  required
                />
              </div>

              <div>
                <label className="text-[#374151] font-medium flex items-center gap-2">
                  <Camera className="w-4 h-4" /> Upload Photos
                </label>
                <input
                  type="file"
                  multiple
                  accept="image/*"
                  onChange={handleFileUpload}
                  className="mt-1 border border-[#E5E7EB] rounded-lg px-3 py-2 focus:ring-2 focus:ring-[#6FCF97] outline-none w-full transition"
                />
              </div>
              {formData.photos.length > 0 && (
                <div className="mt-4 grid grid-cols-2 md:grid-cols-4 gap-4">
                  {formData.photos.map((photo, index) => (
                    <div key={index} className="relative group">
                      <img
                        src={typeof photo === 'string' ? photo : URL.createObjectURL(photo)}
                        alt={`Preview ${index + 1}`}
                        className="w-full h-24 object-cover rounded-lg shadow-sm"
                      />
                      <button
                        type="button"
                        onClick={() => handleRemovePhoto(index)}
                        className="absolute top-[-8px] right-[-8px] bg-red-500 text-white rounded-full p-1 w-6 h-6 flex items-center justify-center text-sm leading-none opacity-0 group-hover:opacity-100 transition-opacity"
                      >
                        &times;
                      </button>
                    </div>
                  ))}
                </div>
              )}

              <div className="flex justify-end space-x-4 pt-4">
                <button
                  type="button"
                  onClick={closeUploadForm}
                  className="px-5 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-6 py-2 bg-gradient-to-r from-[#34D399] to-[#6FCF97] hover:shadow-lg text-white rounded-lg shadow-md transition-all duration-300 hover:scale-105"
                >
                  {cropToEdit ? 'Save Changes' : 'Upload Crop'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
