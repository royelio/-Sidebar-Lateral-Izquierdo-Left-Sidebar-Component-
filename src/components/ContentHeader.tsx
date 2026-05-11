import { Menu } from 'lucide-react';

interface ContentHeaderProps {
  onToggleSidebar: () => void;
}

export function ContentHeader({ onToggleSidebar }: ContentHeaderProps) {
  return (
    <header className="h-16 bg-white border-b border-gray-200 flex items-center px-6">
      <button
        onClick={onToggleSidebar}
        className="flex items-center gap-2 text-gray-700 hover:text-gray-900 transition-colors"
      >
        <Menu className="w-6 h-6" />
        <span>Panel de control</span>
      </button>
    </header>
  );
}
