"use client"
import { BubbleBackgroundDemo } from '../components/demo-components-backgrounds-bubble';
import clsx from "clsx";

interface BubbleBackgroundDemoProps {
  interactive?: boolean;
  className?: string; // <-- add this
  // ...other props
}

export default function BubbleBackgroundDemo({ interactive, className }: BubbleBackgroundDemoProps) {
  return (
    <div className={clsx("absolute inset-0 flex items-center justify-center rounded-xl", className)}>
      {/* ...component internals */}
    </div>
  );
}