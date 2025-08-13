import { getToken } from "./authenticate";

const BASE = (process.env.NEXT_PUBLIC_API_URL || "").replace(/\/$/, ""); 

function buildUrl(path = "") {
  const p = path.startsWith("/") ? path : `/${path}`;
  return `${BASE}${p}`; 
}

async function makeRequest(path, method) {
  const url = buildUrl(path);
  console.log("FETCH:", url);

  const res = await fetch(url, {
    method,
    headers: {
      "Content-Type": "application/json",
      Authorization: `JWT ${getToken()}`
    },
  });

  
  if (res.status === 204) return [];

  
  const ct = res.headers.get("content-type") || "";
  const data = ct.includes("application/json") ? await res.json() : null;

  if (res.ok) return data ?? [];
  return [];
}


export const addToFavourites = (id) => makeRequest(`/favourites/${id}`, "PUT");
export const removeFromFavourites = (id) => makeRequest(`/favourites/${id}`, "DELETE");
export const getFavourites = () => makeRequest(`/favourites`, "GET");


export const addToHistory = (id) => makeRequest(`/history/${id}`, "PUT");
export const removeFromHistory = (id) => makeRequest(`/history/${id}`, "DELETE");
export const getHistory = () => makeRequest(`/history`, "GET");
