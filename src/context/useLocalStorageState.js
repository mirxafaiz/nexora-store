"use client";

import { useEffect, useRef, useState } from "react";

// Like useState, but the value is also saved in the browser (localStorage),
// so it survives a page refresh. It also stays in sync between browser tabs.
// `ready` becomes true once the saved value has been read.
export function useLocalStorageState(key, initialValue) {
  const [value, setValue] = useState(initialValue);
  const [ready, setReady] = useState(false);
  const skipNextSave = useRef(true);

  // 1) Read the saved value once, after the page has loaded in the browser.
  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(key);
      if (saved) setValue(JSON.parse(saved));
    } catch {
      // Storage blocked or damaged: start empty.
    }
    setReady(true);
  }, [key]);

  // 2) Save whenever the value changes (but not the very first time).
  useEffect(() => {
    if (!ready) return;
    if (skipNextSave.current) {
      skipNextSave.current = false;
      return;
    }
    try {
      window.localStorage.setItem(key, JSON.stringify(value));
    } catch {
      // Storage full or blocked: the cart still works until refresh.
    }
  }, [key, value, ready]);

  // 3) If another tab changes the value, update this tab too.
  useEffect(() => {
    const onStorage = (e) => {
      if (e.key !== key) return;
      try {
        skipNextSave.current = true;
        setValue(e.newValue ? JSON.parse(e.newValue) : initialValue);
      } catch {}
    };
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key]);

  return [value, setValue, ready];
}
