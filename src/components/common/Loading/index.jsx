import { Loader2 } from 'lucide-react';

export default function LoadingSpinner({ size = 24 }) {
  return (
    <div className="flex items-center justify-center min-h-screen">
      <Loader2
        className="animate-spin text-primary-600"
        style={{ width: size, height: size }}
      />
    </div>
  );
}
