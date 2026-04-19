import { ReactNode } from "react";

interface SettingSectionProps {
  children: ReactNode;
}

export default function SettingSection({ children }: SettingSectionProps) {
  return (
    <div className="bg-white rounded-lg shadow-sm border p-4 mb-6">
      {children}
    </div>
  );
}