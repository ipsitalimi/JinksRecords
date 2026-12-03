import { createContext, useContext, useEffect, useState } from "react";

const STORAGE_KEY = "jinks:hold-shelf";

const BagContext = createContext({ ids: [], add: () => {}, remove: () => {}, clear: () => {} });

export function BagProvider({ children }) {
  const [ids, setIds] = useState([]);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) setIds(JSON.parse(raw));
    } catch {
      /* storage unavailable — the shelf simply starts empty */
    }
    setReady(true);
  }, []);

  useEffect(() => {
    if (!ready) return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(ids));
    } catch {
      /* ignore */
    }
  }, [ids, ready]);

  const add = (id) => setIds((prev) => (prev.includes(id) ? prev : [...prev, id]));
  const remove = (id) => setIds((prev) => prev.filter((entry) => entry !== id));
  const clear = () => setIds([]);

  return (
    <BagContext.Provider value={{ ids, add, remove, clear }}>{children}</BagContext.Provider>
  );
}

export const useBag = () => useContext(BagContext);