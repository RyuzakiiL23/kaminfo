"use client";

import { useState } from "react";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";

type Group = { label?: string; items: string[] };

type MultiSelectFieldProps = {
  label: string;
  hint?: string;
  groups: Group[];
  defaultSelected?: string[];
  idPrefix: string;
};

export function MultiSelectField({
  label,
  hint,
  groups,
  defaultSelected = [],
  idPrefix,
}: MultiSelectFieldProps) {
  const [selected, setSelected] = useState<string[]>(defaultSelected);

  function toggle(item: string, checked: boolean) {
    setSelected((prev) =>
      checked ? [...prev, item] : prev.filter((value) => value !== item)
    );
  }

  const labelId = `${idPrefix}-label`;

  return (
    <div role="group" aria-labelledby={labelId} className="flex flex-col gap-2">
      <div className="flex items-baseline justify-between gap-2">
        <span id={labelId} className="text-sm font-medium">
          {label}
        </span>
        <span className="text-xs tabular-nums text-muted-foreground">
          {selected.length} selected
        </span>
      </div>
      {hint && <p className="-mt-1 text-xs text-muted-foreground">{hint}</p>}

      <div className="max-h-56 overflow-y-auto rounded-md border">
        {groups.map((group, groupIndex) => (
          <div key={group.label ?? groupIndex} className="border-b last:border-b-0">
            {group.label && (
              <p className="bg-muted px-3 py-1.5 text-xs font-semibold text-muted-foreground">
                {group.label}
              </p>
            )}
            <ul>
              {group.items.map((item, itemIndex) => {
                const id = `${idPrefix}-${groupIndex}-${itemIndex}`;
                return (
                  <li key={id} className="flex items-center gap-2.5 px-3 py-2">
                    <Checkbox
                      id={id}
                      checked={selected.includes(item)}
                      onCheckedChange={(checked) => toggle(item, checked === true)}
                    />
                    <Label htmlFor={id} className="flex-1 cursor-pointer font-normal">
                      {item}
                    </Label>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}