import type { ReactNode } from "react";

export function PageTitle({ title, description, action }: { title: string; description?: string; action?: ReactNode }) {
  return (
    <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-gutter-md mb-gutter-xl">
      <div>
        <h1 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-light-on-surface">{title}</h1>
        {description && <p className="font-body text-body-md text-light-on-surface-variant">{description}</p>}
      </div>
      {action}
    </div>
  );
}
