export const getUser = () => JSON.parse(localStorage.getItem("user") || sessionStorage.getItem("user") || "null");

export async function api(path, method = "GET", body) {
  const token = localStorage.getItem("token") || sessionStorage.getItem("token");
  const baseUrl = window.location.hostname === "localhost"
    ? "http://localhost:8000/api"
    : "https://hiddenhorizon-production-84b4295d.up.railway.app/api";

  const res = await fetch(baseUrl + path, {
    method,
    headers: { "Content-Type": "application/json", ...(token && { Authorization: "Bearer " + token }) },
    body: body && JSON.stringify(body)
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.message);
  return data;
}