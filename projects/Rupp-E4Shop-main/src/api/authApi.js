const API_URL =
  import.meta.env.VITE_AUTH_API_URL || "http://localhost:8080/api/login.php";

const DEMO_KEY = "e4shop-demo-users";

function readDemoUsers() {
  try {
    return JSON.parse(localStorage.getItem(DEMO_KEY)) || [];
  } catch {
    return [];
  }
}

// Demo mode: used when the PHP backend is not reachable (for example on the
// portfolio site). Accounts are kept only in this browser's localStorage.
function demoAuth({ mode, username, telephone, email, password, address }) {
  const users = readDemoUsers();
  const key = String(email || "").trim().toLowerCase();
  const found = users.find((user) => user.email === key);

  if (mode === "signup") {
    if (found) {
      throw new Error("This email is already registered.");
    }
    const user = {
      username: username || key.split("@")[0],
      telephone,
      email: key,
      password,
      address,
    };
    localStorage.setItem(DEMO_KEY, JSON.stringify([...users, user]));
    const { password: _omit, ...data } = user;
    return { success: true, data };
  }

  if (!found || found.password !== password) {
    throw new Error("Invalid email or password. Demo: sign up first.");
  }
  const { password: _omit, ...data } = found;
  return { success: true, data };
}

async function submitAuth(payload) {
  let response;
  try {
    response = await fetch(API_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(payload),
    });
  } catch {
    return demoAuth(payload);
  }
  const data = await response.json();

  if (!response.ok || !data.success) {
    throw new Error(data.message || "Authentication failed.");
  }

  return data;
}

export function loginCustomer({ email, password }) {
  return submitAuth({
    mode: "login",
    email,
    password,
  });
}

export function signupCustomer({
  username,
  telephone,
  email,
  password,
  address,
}) {
  return submitAuth({
    mode: "signup",
    username,
    telephone,
    email,
    password,
    address,
  });
}
