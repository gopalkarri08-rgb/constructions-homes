"use client";

const stores = new Map();

function createStore(read, write) {
  const listeners = new Set();
  return {
    get: read,
    set(value) {
      write(value);
      listeners.forEach((listener) => listener());
    },
    subscribe(listener) {
      listeners.add(listener);
      return () => listeners.delete(listener);
    },
  };
}

export function textStore(key) {
  if (!stores.has(key)) {
    stores.set(
      key,
      createStore(
        () => (typeof window === "undefined" ? null : localStorage.getItem(key)),
        (value) => {
          if (value == null) localStorage.removeItem(key);
          else localStorage.setItem(key, value);
        },
      ),
    );
  }
  return stores.get(key);
}
