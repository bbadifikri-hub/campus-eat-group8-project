// Feature: Easy ordering (OKU) · owner <matric>
// Adds or removes the style classes on the whole page.
import { useEffect } from "react";
import { useEasySettings } from "./useEasySettings.js";
import "./easy-ordering.css";

function EasyOrderingStyle() {
  const { settings } = useEasySettings();

  useEffect(() => {
    const page = document.documentElement;
    page.classList.toggle("easy-large", settings.largeText);
    page.classList.toggle("easy-contrast", settings.highContrast);
  }, [settings]);

  return null;
}

export default EasyOrderingStyle;
