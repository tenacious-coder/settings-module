interface Props {
  label: string;
  description?: string;
  value: boolean;
  onToggle: () => void;
  danger?: boolean;
  disabled?: boolean;
}

export default function ToggleRow({
  label,
  description,
  value,
  onToggle,
  danger = false,
  disabled = false,
}: Props) {
  return (
    <div className="flex justify-between items-center py-4 border-b last:border-none">
      <div>
        <p className={`font-medium ${danger ? "text-red-600" : ""}`}>
          {label}
        </p>
        {description && (
          <p className="text-sm text-gray-500">{description}</p>
        )}
      </div>

      <button
        type="button"
        onClick={disabled ? undefined : onToggle}
        disabled={disabled}
        aria-pressed={value}
        aria-label={label}
        className={`w-12 h-6 flex items-center rounded-full p-1 transition ${
          value
            ? danger
              ? "bg-red-500"
              : "bg-blue-500"
            : "bg-gray-300"
        } ${disabled ? "cursor-not-allowed opacity-50" : ""}`}
      >
        <div
          className={`bg-white w-4 h-4 rounded-full shadow-md transform transition ${
            value ? "translate-x-6" : "translate-x-0"
          }`}
        />
      </button>
    </div>
  );
}