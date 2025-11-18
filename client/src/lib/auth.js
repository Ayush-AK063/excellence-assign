import Cookies from "js-cookie";

// Cached snapshot of the current auth user for useSyncExternalStore
let currentUser = typeof window !== "undefined"
  ? (() => {
      try {
        const raw = localStorage.getItem("user");
        return raw ? JSON.parse(raw) : null;
      } catch {
        return null;
      }
    })()
  : null;

const authListeners = new Set();
let eventsRegistered = false;

function emitAuthChange() {
  // Refresh snapshot from storage
  if (typeof window !== "undefined") {
    try {
      const raw = localStorage.getItem("user");
      currentUser = raw ? JSON.parse(raw) : null;
    } catch {
      currentUser = null;
    }
    // Also notify any non-subscribing parts of the app
    window.dispatchEvent(new Event("auth-changed"));
  } else {
    currentUser = null;
  }
  // Notify subscribers
  authListeners.forEach((l) => l());
}

export const subscribeAuth = (listener) => {
  authListeners.add(listener);

  if (!eventsRegistered && typeof window !== "undefined") {
    window.addEventListener("auth-changed", emitAuthChange);
    window.addEventListener("storage", (e) => {
      if (e.key === "user") emitAuthChange();
    });
    eventsRegistered = true;
  }

  return () => {
    authListeners.delete(listener);
  };
};

export const getAuthSnapshot = () => currentUser;
export const getAuthServerSnapshot = () => null;

export const saveAuth = (user, token) => {
  Cookies.set("token", token, { expires: 7 });
  localStorage.setItem("user", JSON.stringify(user));

  // Notify subscribers and the app
  emitAuthChange();
};

export const getUser = () => {
  if (typeof window === "undefined") return null;
  return JSON.parse(localStorage.getItem("user"));
};

export const logout = () => {
  Cookies.remove("token");
  localStorage.removeItem("user");

  // Notify subscribers and the app
  emitAuthChange();

  window.location.href = "/login";
};
