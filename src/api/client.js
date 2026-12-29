// The one door to the Go backend. Every loader and every admin action goes through here.
// The website calls its own address (/api/...), and that is forwarded to the backend:
// on a laptop by vite.config.js, on the live site by a rewrite in vercel.json.
//
//   await apiGet("/events")                              public data
//   await adminRequest("POST", "/events", { title })     staff only (adds the login token)

const BASE = "/api/v1/outdoor";

let accessToken = null; // kept in memory only, so other scripts can't read it from storage
let refreshing = null;
let onLoggedOut = () => {};

export class ApiError extends Error {
  constructor(message, status) {
    super(message);
    this.status = status;
  }
}

async function send(method, path, body, token) {
  const options = { method, headers: {} };
  if (token) options.headers.Authorization = `Bearer ${token}`;
  if (body instanceof FormData) options.body = body;
  else if (body !== undefined) {
    options.headers["Content-Type"] = "application/json";
    options.body = JSON.stringify(body);
  }
  const response = await fetch(BASE + path, options);
  const answer = await response.json().catch(() => null);
  if (!response.ok || !answer?.success) {
    throw new ApiError(answer?.message || "The server could not be reached. Try again.", response.status);
  }
  return answer.data;
}

export function apiGet(path) {
  return send("GET", path);
}

export async function login(email, password) {
  const data = await send("POST", "/auth/login", { email, password });
  accessToken = data.access_token;
  return data.email;
}

// Gets a new access token using the login cookie. Shared, because each cookie works only once.
export function refresh() {
  refreshing ??= send("POST", "/auth/refresh")
    .then((data) => {
      accessToken = data.access_token;
      return data.email;
    })
    .finally(() => (refreshing = null));
  return refreshing;
}

export async function logout() {
  await send("POST", "/auth/logout");
  accessToken = null;
}

// Called when the login has run out, so the admin pages can show the login screen.
export function setLoggedOutHandler(handler) {
  onLoggedOut = handler;
}

export async function adminRequest(method, path, body) {
  try {
    return await send(method, "/admin" + path, body, accessToken);
  } catch (error) {
    if (error.status !== 401) throw error;
  }
  // The short-lived token ran out: get a new one and try once more.
  try {
    await refresh();
  } catch (error) {
    if (error.status === 401) onLoggedOut();
    throw error;
  }
  return send(method, "/admin" + path, body, accessToken);
}
