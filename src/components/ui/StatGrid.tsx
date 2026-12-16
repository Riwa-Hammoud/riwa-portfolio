import type { StatGridProps } from "@/types";
import { Card } from "./Card";

/** Two to four headline numbers. Keep each label to a few words. */
export function StatGrid({ items }: StatGridProps) {
  return (
    <dl className="grid grid-cols-2 gap-3 md:grid-cols-4 [&>*:last-child:nth-child(odd)]:col-span-2 md:[&>*:last-child:nth-child(odd)]:col-span-1">
      {items.map((item) => (
        <Card key={item.label} className="flex flex-col gap-1 p-4">
          <dt className="order-2 text-sm leading-5 text-muted">{item.label}</dt>
          <dd className="order-1 text-2xl font-semibold text-foreground">{item.value}</dd>
        </Card>
      ))}
    </dl>
  );
}
