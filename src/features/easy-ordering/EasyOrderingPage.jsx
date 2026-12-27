// Feature: Easy ordering (OKU) · owner <matric>
// The settings page with two switches.
import { useEasySettings } from "./useEasySettings.js";

function EasyOrderingPage() {
  const { settings, error, saveSetting } = useEasySettings();

  return (
    <section>
      <h2 className="section-title">Easy ordering</h2>
      <div className="card">
        <p>
          <label>
            <input
              type="checkbox"
              checked={settings.largeText}
              onChange={(e) => saveSetting("largeText", e.target.checked)}
            />{" "}
            Large text
          </label>
        </p>
        <p>
          <label>
            <input
              type="checkbox"
              checked={settings.highContrast}
              onChange={(e) => saveSetting("highContrast", e.target.checked)}
            />{" "}
            High contrast
          </label>
        </p>
        {error && <p className="field-error">{error}</p>}
      </div>
    </section>
  );
}

export default EasyOrderingPage;
