const BASE_URL = import.meta.env.VITE_BACKEND_URL || "http://localhost:5000/api/farmers";


async function apiRequest(endpoint, method = "GET", body = null, token = null) {
  const headers = { "Content-Type": "application/json" };
  if (token) headers["Authorization"] = `Bearer ${token}`;

  const options = { method, headers };
  if (body) options.body = JSON.stringify(body);

  const res = await fetch(`${BASE_URL}${endpoint}`, options);


  let data;
  try {
    data = await res.json();
  } catch {
    const text = await res.text();
    throw new Error(`Invalid JSON response: ${text}`);
  }

  if (!res.ok) throw new Error(data.message || "Request failed");
  return data;
}

export const registerFarmer = (form) => apiRequest("/register", "POST", form);
export const loginFarmer = (form) => apiRequest("/login", "POST", form);
export const getFarmerProfile = (token) => apiRequest("/profile", "GET", null, token);
