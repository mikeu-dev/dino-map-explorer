import type { SVGProps } from 'react';
import { cn } from '@/lib/utils';

export function DinoIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="currentColor"
      stroke="currentColor"
      strokeWidth="1"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
      className={cn("drop-shadow-[0_2px_2px_rgba(0,0,0,0.5)]", props.className)}
    >
      <path d="M14.2 8.15c-.32.4-.69.75-1.12.98-1.55.85-3.32.44-4.3-1.02-.91-1.38-.63-3.23.6-4.47.19-.2.4-.38.62-.55 2.4-1.83 5.38-1.4 7.08.8.8.98 1.13 2.22.95 3.44" />
      <path d="M5.5 13.5c-1.34.42-2.68.2-3.7-.62-1.4-1.13-1.6-3.05-.68-4.43" />
      <path d="M12.5 21.5c-1.42.02-2.81-.38-3.93-1.2-2.13-1.55-2.6-4.4-1.02-6.49.1-.13.2-.25.32-.37" />
      <path d="M19.5 18.5c.32-1.38.03-2.88-.8-3.95-1.18-1.52-3.15-2.1-4.9-1.53" />
    </svg>
  );
}
