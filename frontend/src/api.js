import { supabase } from "./lib/supabase";

const API_URL = import.meta.env.VITE_API_URL || "";

async function request(path, options = {}) {
  let response;
  try {
    const { data: { session } } = await supabase.auth.getSession();
    response = await fetch(`${API_URL}${path}`, {
      headers: {
        "Content-Type": "application/json",
        ...(session?.access_token ? { Authorization: `Bearer ${session.access_token}` } : {}),
        ...options.headers,
      },
      ...options
    });
  } catch {
    throw new Error(
      "Unable to connect to the NirbhayMind backend. Start the backend on port 4000 or configure VITE_API_URL."
    );
  }

  if (!response.ok) {
    const body = await response.json().catch(() => ({}));
    throw new Error(body.error || `Request failed with status ${response.status}`);
  }

  return response.json();
}

export function getDashboard(victimId) {
  return request(`/api/v1/dashboard/${encodeURIComponent(victimId)}`);
}

export function login(victimId, caseId) {
  return request("/api/auth/login", {
    method: "POST",
    body: JSON.stringify({ victimId, caseId })
  });
}

export function loginCounsellor(counsellorId) {
  return request("/api/auth/counsellor-login", {
    method: "POST",
    body: JSON.stringify({ counsellorId })
  });
}

export function getCounsellorDashboard(counsellorId) {
  return request(`/api/v1/counsellors/${encodeURIComponent(counsellorId)}/dashboard`);
}

export function createCheckin(victimId, answers) {
  return request(`/api/v1/victims/${encodeURIComponent(victimId)}/checkins`, {
    method: "POST",
    body: JSON.stringify(answers)
  });
}

export function sendChatMessage(message) {
  return request("/api/v1/chat", {
    method: "POST",
    body: JSON.stringify({ message })
  });
}
