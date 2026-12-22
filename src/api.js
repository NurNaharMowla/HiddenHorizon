export const getUser = () => JSON.parse(localStorage.getItem("user") || sessionStorage.getItem("user") || "null");
export async function api(path, method = "GET", body) {
  const token = localStorage.getItem("token") || sessionStorage.getItem("token");
  const res = await fetch((process.env.REACT_APP_API_URL || "http://localhost:8000/api") + path, {
    method,
    headers: { "Content-Type": "application/json", ...(token && { Authorization: "Bearer " + token }) },
    body: body && JSON.stringify(body)
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.message);
  return data;
}
