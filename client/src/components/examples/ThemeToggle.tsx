import ThemeToggle from '../ThemeToggle';

export default function ThemeToggleExample() {
  return (
    <div className="p-8">
      <div className="flex items-center gap-4">
        <h3 className="text-lg font-semibold">Theme Toggle</h3>
        <ThemeToggle />
      </div>
      <p className="text-sm text-muted-foreground mt-2">
        Click the button to toggle between light and dark themes
      </p>
    </div>
  );
}