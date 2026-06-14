/**
 * @typedef {Object} Task
 * @property {number} id
 * @property {string} title
 * @property {string | null} description
 * @property {boolean} done
 */

const BASE_URL = (import.meta.env.VITE_API_URL ?? "http://localhost:8000").replace(/\/$/, "");

/** Error carrying the HTTP status so callers can branch on, e.g., 422. */
export class ApiError extends Error {
  constructor(message, status) {
    super(message);
    this.name = "ApiError";
    this.status = status;
  }
}

// Turn a FastAPI error body into a readable message
function messageFromBody(body, fallback) {
  const detail = body?.detail;
  if (typeof detail === "string") return detail;
  if (Array.isArray(detail) && detail.length > 0) {
    return detail.map((d) => d.msg).filter(Boolean).join(", ") || fallback;
  }
  return fallback;
}

async function request(path, options = {}) {
  let res;
  try {
    res = await fetch(`${BASE_URL}${path}`, {
      headers: { "Content-Type": "application/json" },
      ...options,
    });
  } catch {
    // fetch only rejects on network/CORS failures, never on HTTP status.
    throw new ApiError(`Could not reach the API at ${BASE_URL}. Is the backend running?`, 0);
  }

  if (!res.ok) {
    const body = await res.json().catch(() => null);
    throw new ApiError(messageFromBody(body, `Request failed (${res.status})`), res.status);
  }

  if (res.status === 204) return null;
  const text = await res.text();
  return text ? JSON.parse(text) : null;
}

/** @returns {Promise<Task[]>} */
export function getTasks() {
  return request("/tasks");
}

/**
 * @param {{ title: string, description?: string | null }} input
 * @returns {Promise<Task>}
 */
export function createTask(input) {
  return request("/tasks", {
    method: "POST",
    body: JSON.stringify({ title: input.title, description: input.description ?? null }),
  });
}

/**
 * Partial update
 * @param {number} id
 * @param {{ title?: string, description?: string | null, done?: boolean }} patch
 * @returns {Promise<Task>}
 */
export function updateTask(id, patch) {
  return request(`/tasks/${id}`, {
    method: "PATCH",
    body: JSON.stringify(patch),
  });
}

/**
 * @param {number} id
 * @returns {Promise<null>}
 */
export function deleteTask(id) {
  return request(`/tasks/${id}`, { method: "DELETE" });
}
