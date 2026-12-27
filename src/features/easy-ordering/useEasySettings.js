// Feature: Easy ordering (OKU) · owner <matric>
// Reads and saves the user's text size and contrast settings.
import { useEffect, useState } from "react";
import { doc, onSnapshot, setDoc } from "firebase/firestore";
import { db } from "../../firebase"; // may be different in your app

const DEFAULTS = { largeText: false, highContrast: false };

export function useEasySettings(uid) {
  const [settings, setSettings] = useState(DEFAULTS);
  const [error, setError] = useState("");

  useEffect(() => {
    setSettings(DEFAULTS);
    if (!uid) return;
    const ref = doc(db, "users", uid, "settings", "easyOrdering");
    const stop = onSnapshot(
      ref,
      (snap) => setSettings({ ...DEFAULTS, ...snap.data() }),
      (e) => setError(e.message),
    );
    return stop;
  }, [uid]);

  const saveSetting = (name, value) =>
    setDoc(
      doc(db, "users", uid, "settings", "easyOrdering"),
      { [name]: value },
      { merge: true },
    );

  return { settings, error, saveSetting };
}
