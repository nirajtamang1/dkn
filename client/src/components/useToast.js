import { useCallback, useMemo, useState } from "react";

export function useToast() {
  const [items, setItems] = useState([]);

  const push = useCallback((t) => {
    const id = crypto.randomUUID?.() || String(Date.now() + Math.random());
    const toast = { id, ...t };
    setItems((s) => [toast, ...s].slice(0, 3));
    setTimeout(() => {
      setItems((s) => s.filter((x) => x.id !== id));
    }, 3500);
  }, []);

  const api = useMemo(() => ({ push }), [push]);

  return [items, api, setItems];
}
