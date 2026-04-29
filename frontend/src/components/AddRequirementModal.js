import { useState } from "react";

const PRESET_CATEGORIES = [
  "Tea Stall",
  "Coffee Shop",
  "Hospital",
  "Clinic",
  "Pharmacy",
  "Grocery Store",
  "General Shop",
  "Salon",
  "Restaurant",
  "School",
  "ATM",
  "Park",
  "Petrol Bunk",
];

export default function AddRequirementModal({
  open,
  onClose,
  onSubmit,
  location,
}) {
  const [category, setCategory] = useState("");
  const [customCategory, setCustomCategory] = useState("");
  const [description, setDescription] = useState("");
  const [useCustom, setUseCustom] = useState(false);

  if (!open) return null;

  const finalCategory = useCustom ? customCategory.trim() : category;

  const handleSubmit = () => {
    if (!finalCategory) return alert("Please choose or enter a category");
    onSubmit(finalCategory, description.trim());
    setCategory("");
    setCustomCategory("");
    setDescription("");
    setUseCustom(false);
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-card" onClick={(e) => e.stopPropagation()}>
        <h2>📌 Pin a Need</h2>
        <p className="coords">
          📍 {location?.lat.toFixed(4)}, {location?.lng.toFixed(4)}
        </p>

        <p className="field-label">Category</p>
        <div className="chip-grid">
          {PRESET_CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              className={`chip ${!useCustom && category === cat ? "chip--active" : ""}`}
              onClick={() => { setCategory(cat); setUseCustom(false); }}
            >
              {cat}
            </button>
          ))}
          <button
            type="button"
            className={`chip chip--other ${useCustom ? "chip--active" : ""}`}
            onClick={() => setUseCustom(true)}
          >
            ✏️ Other
          </button>
        </div>

        {useCustom && (
          <input
            type="text"
            className="text-input"
            placeholder="Type your category..."
            value={customCategory}
            onChange={(e) => setCustomCategory(e.target.value)}
            autoFocus
          />
        )}

        <p className="field-label" style={{ marginTop: "14px" }}>
          Description <span className="optional">(optional)</span>
        </p>
        <textarea
          className="text-input"
          placeholder="Add details about this need..."
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          rows={2}
          style={{ resize: "vertical" }}
        />

        <div className="modal-actions">
          <button className="create-btn" onClick={handleSubmit}>
            📌 Pin it
          </button>
          <button className="cancel-btn" onClick={onClose}>
            Cancel
          </button>
        </div>
      </div>

      <style>{`
        .modal-overlay {
          position: fixed; inset: 0;
          background: rgba(0,0,0,0.6);
          display: flex; justify-content: center; align-items: center;
          z-index: 2000;
        }
        .modal-card {
          background: #1a2235;
          border: 1px solid rgba(251,191,36,0.15);
          padding: 24px; border-radius: 14px;
          width: 360px; max-width: 92vw;
          animation: pop 0.2s ease;
          color: #f0f6fc; font-family: 'DM Sans', sans-serif;
        }
        .modal-card h2 { margin: 0 0 6px; font-size: 17px; font-weight: 600; }
        .coords { font-size: 11px; color: #6b7280; margin: 0 0 16px; }
        .field-label {
          font-size: 12px; font-weight: 500; color: #9ca3af;
          margin: 0 0 8px; text-transform: uppercase; letter-spacing: 0.5px;
        }
        .optional { font-weight: 400; text-transform: none; color: #4b5563; }
        .chip-grid { display: flex; flex-wrap: wrap; gap: 6px; margin-bottom: 10px; }
        .chip {
          padding: 5px 11px; border-radius: 100px;
          border: 1px solid rgba(255,255,255,0.1);
          background: rgba(255,255,255,0.04);
          color: #9ca3af; font-size: 12px; cursor: pointer;
          transition: all 0.15s; font-family: inherit;
        }
        .chip:hover { background: rgba(255,255,255,0.08); color: #f0f6fc; }
        .chip--active {
          background: rgba(251,191,36,0.15);
          border-color: rgba(251,191,36,0.4);
          color: #fbbf24; font-weight: 600;
        }
        .chip--other { border-style: dashed; }
        .text-input {
          width: 100%; padding: 9px 12px; border-radius: 8px;
          border: 1px solid rgba(255,255,255,0.1);
          background: rgba(255,255,255,0.06);
          color: #f0f6fc; font-size: 13px; font-family: inherit;
          outline: none; margin-bottom: 4px; box-sizing: border-box;
        }
        .text-input:focus { border-color: rgba(251,191,36,0.4); }
        .text-input::placeholder { color: #4b5563; }
        .modal-actions { display: flex; gap: 10px; margin-top: 18px; }
        .create-btn {
          flex: 1; padding: 10px; border: none; border-radius: 8px;
          background: linear-gradient(135deg,#fbbf24,#f59e0b);
          color: #0a0a0f; font-weight: 700; font-size: 13px;
          cursor: pointer; font-family: inherit; transition: opacity 0.2s;
        }
        .create-btn:hover { opacity: 0.88; }
        .cancel-btn {
          padding: 10px 18px; border: 1px solid rgba(255,255,255,0.1);
          border-radius: 8px; background: transparent; color: #6b7280;
          font-size: 13px; cursor: pointer; font-family: inherit; transition: all 0.15s;
        }
        .cancel-btn:hover { color: #f0f6fc; border-color: rgba(255,255,255,0.2); }
        @keyframes pop {
          from { transform: scale(.92); opacity: 0; }
          to   { transform: scale(1);  opacity: 1; }
        }
      `}</style>
    </div>
  );
}
