import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { Sprout, User, Phone, MapPin, Eye, EyeOff, Building } from 'lucide-react';
import { mockLocationData } from './Mock'; // mockLocationData is still useful for dropdowns
import AgriSetuLogo from './AgriSetuLogo.png';

export const WholesalerLogin = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const isSignup = location.pathname.includes('signup');
  
  const [formData, setFormData] = useState({
    phone: '',
    password: '',
    businessName: '',
    contactPerson: '',
    state: '',
    district: '',
    tehsil: '',
    city: ''
  });
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState({});
  const [apiError, setApiError] = useState(''); 

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
    setApiError(''); 
  };

  const validateForm = () => {
  
    const newErrors = {};
    if (!formData.phone) newErrors.phone = 'Phone number is required';
    if (!formData.password) newErrors.password = 'Password is required';
    if (isSignup) {
      if (!formData.businessName) newErrors.businessName = 'Business name is required';
      if (!formData.contactPerson) newErrors.contactPerson = 'Contact person name is required';
      if (!formData.state) newErrors.state = 'State is required';
      if (!formData.district) newErrors.district = 'District is required';
      if (!formData.tehsil) newErrors.tehsil = 'Tehsil is required';
      if (!formData.city) newErrors.city = 'City is required';
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

 
  const handleSubmit = async (e) => {
    e.preventDefault();
    setApiError('');

    if (!validateForm()) {
      return;
    }

    
    const apiUrl = isSignup 
      ? `${import.meta.env.VITE_API_URL}/api/wholesalers/register`
      : `${import.meta.env.VITE_API_URL}/api/wholesalers/login`;

    const body = isSignup ? formData : { phone: formData.phone, password: formData.password };

    try {
      const response = await fetch(apiUrl, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(body),
      });

      const data = await response.json();

      if (!response.ok) {
       
        throw new Error(data.message || 'Something went wrong');
      }

      
      localStorage.setItem('agrisetu_user', JSON.stringify({
        type: 'wholesaler',
        token: data.token, 
        data: data,
      }));
      
      navigate('/wholesaler/dashboard');

    } catch (error) {
   
      setApiError(error.message);
    }
  };


  return (
    <div className="min-h-screen bg-gray-50 flex flex-col justify-center py-12 sm:px-6 lg:px-8" style={{ paddingTop: '6rem' }}>
      <div className="sm:mx-auto sm:w-full sm:max-w-md">
        <div className="flex justify-center">
          <img src={AgriSetuLogo} alt="AgriSetu Logo" className="h-10 w-auto" />
        </div>
        <h2 className="mt-6 text-center heading-2">
          {isSignup ? 'Join as Wholesaler' : 'Wholesaler Login'}
        </h2>
        <p className="mt-2 text-center body-medium" style={{ color: 'var(--text-secondary)' }}>
          {isSignup ? 'Source quality crops directly from farmers' : 'Welcome back! Sign in to your account'}
        </p>
      </div>

      <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md">
        <div className="bg-white py-8 px-4 shadow sm:rounded-lg sm:px-10">
          <form className="space-y-6" onSubmit={handleSubmit}>
            
            
            {apiError && (
              <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded relative" role="alert">
                <span className="block sm:inline">{apiError}</span>
              </div>
            )}
            
          
            {isSignup && (
              <>
                <div className="form-group">
                  <label htmlFor="businessName" className="form-label">
                    <Building className="inline w-4 h-4 mr-1" />
                    Business Name
                  </label>
                  <input id="businessName" name="businessName" type="text" value={formData.businessName} onChange={handleInputChange} className="form-input" placeholder="Enter your business name" />
                  {errors.businessName && <p className="text-red-500 text-sm mt-1">{errors.businessName}</p>}
                </div>
                <div className="form-group">
                  <label htmlFor="contactPerson" className="form-label">
                    <User className="inline w-4 h-4 mr-1" />
                    Contact Person
                  </label>
                  <input id="contactPerson" name="contactPerson" type="text" value={formData.contactPerson} onChange={handleInputChange} className="form-input" placeholder="Primary contact person name" />
                  {errors.contactPerson && <p className="text-red-500 text-sm mt-1">{errors.contactPerson}</p>}
                </div>
              </>
            )}
            <div className="form-group">
              <label htmlFor="phone" className="form-label">
                <Phone className="inline w-4 h-4 mr-1" />
                Phone Number
              </label>
              <input id="phone" name="phone" type="tel" value={formData.phone} onChange={handleInputChange} className="form-input" placeholder="+91-9876543210" />
              {errors.phone && <p className="text-red-500 text-sm mt-1">{errors.phone}</p>}
            </div>
            <div className="form-group">
              <label htmlFor="password" className="form-label">Password</label>
              <div className="relative">
                <input id="password" name="password" type={showPassword ? 'text' : 'password'} value={formData.password} onChange={handleInputChange} className="form-input pr-10" placeholder="Enter your password" />
                <button type="button" className="absolute inset-y-0 right-0 flex items-center pr-3" onClick={() => setShowPassword(!showPassword)}>
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
              {errors.password && <p className="text-red-500 text-sm mt-1">{errors.password}</p>}
            </div>
            {isSignup && (
              <div className="form-group">
                <label className="form-label"><MapPin className="inline w-4 h-4 mr-1" /> Business Location</label>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <select name="state" value={formData.state} onChange={handleInputChange} className="form-select">
                      <option value="">Select State</option>
                      {mockLocationData.states.map(state => (<option key={state} value={state}>{state}</option>))}
                    </select>
                    {errors.state && <p className="text-red-500 text-sm mt-1">{errors.state}</p>}
                  </div>
                  <div>
                    <select name="district" value={formData.district} onChange={handleInputChange} className="form-select" disabled={!formData.state}>
                      <option value="">Select District</option>
                      {formData.state && mockLocationData.districts[formData.state]?.map(district => (<option key={district} value={district}>{district}</option>))}
                    </select>
                    {errors.district && <p className="text-red-500 text-sm mt-1">{errors.district}</p>}
                  </div>
                  <div>
                    <select name="tehsil" value={formData.tehsil} onChange={handleInputChange} className="form-select" disabled={!formData.district}>
                      <option value="">Select Tehsil</option>
                      {formData.district && mockLocationData.tehsils[formData.district]?.map(tehsil => (<option key={tehsil} value={tehsil}>{tehsil}</option>))}
                    </select>
                    {errors.tehsil && <p className="text-red-500 text-sm mt-1">{errors.tehsil}</p>}
                  </div>
                  <div>
                    <input name="city" type="text" value={formData.city} onChange={handleInputChange} className="form-input" placeholder="City name" />
                    {errors.city && <p className="text-red-500 text-sm mt-1">{errors.city}</p>}
                  </div>
                </div>
              </div>
            )}
            <div>
              <button type="submit" className="btn-orange w-full">
                {isSignup ? 'Create Account' : 'Sign In'}
              </button>
            </div>
          </form>

          <div className="mt-6">
            <div className="relative">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-gray-300" />
              </div>
              <div className="relative flex justify-center text-sm">
                <span className="px-2 bg-white text-gray-500">
                  {isSignup ? 'Already have an account?' : "Don't have an account?"}
                </span>
              </div>
            </div>
            <div className="mt-6 text-center">
              <Link to={isSignup ? '/wholesaler/login' : '/wholesaler/signup'} className="font-medium text-orange-500 hover:text-orange-400">
                {isSignup ? 'Sign in here' : 'Sign up here'}
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};