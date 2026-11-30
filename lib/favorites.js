import { useCallback, useSyncExternalStore } from "react";

// Favorites live only in this browser (localStorage). Storage can be unavailable
// (private mode, blocked site data), so every access is guarded.
const KEY = "stackhub:favorites";
const EVENT = "stackhub:favorites";
const EMPTY = [];

let cache = null;

function read() {
  if (cache) return cache;
  try {
    const parsed = JSON.parse(localStorage.getItem(KEY) || "[]");
    cache = Array.isArray(parsed) ? parsed : EMPTY;
  } catch {
    cache = EMPTY;
  }
  return cache;
}

function write(ids) {
  cache = ids;
  try {
    localStorage.setItem(KEY, JSON.stringify(ids));
  } catch {
    // keep in-memory state for this session
  }
  window.dispatchEvent(new Event(EVENT));
}

function subscribe(callback) {
  const onStorage = (e) => {
    if (e.key === KEY) {
      cache = null;
      callback();
    }
  };
  window.addEventListener(EVENT, callback);
  window.addEventListener("storage", onStorage);
  return () => {
    window.removeEventListener(EVENT, callback);
    window.removeEventListener("storage", onStorage);
  };
}

export function useFavorites() {
  const ids = useSyncExternalStore(subscribe, read, () => EMPTY);
  const toggle = useCallback((id) => {
    const current = read();
    write(current.includes(id) ? current.filter((x) => x !== id) : [...current, id]);
  }, []);
  return { ids, has: (id) => ids.includes(id), toggle };
}
