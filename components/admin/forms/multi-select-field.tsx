"use client";

import { useState } from "react";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";

type Item = { id: number; name: string };
type Group = { label?: string; items: Item[] };

type MultiSelectFieldProps = {
  name: string;
  label: string;
  hint?: string;
  groups: Group[];
  defaultSelected?: number[];
  emptyMessage?: string;
  idPrefix: string;
};

export function MultiSelectField({
  name,
  label,
  hint,
  groups,
  defaultSelected = [],
  emptyMessage = "Nothing to choose from yet.",
  idPrefix,
}: MultiSelectFieldProps) {
  const [selected, setSelected] = useState<number[]>(defaultSelected);
  const isEmpty = groups.every((group) => group.items.length === 0);

  function toggle(id: number, checked: boolean) {
    setSelected((prev) =>
      checked ? [...prev, id] : prev.filter((value) => value !== id)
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

      {selected.map((id) => (
        <input key={id} type="hidden" name={name} value={id} />
      ))}

      {isEmpty ? (
        <p className="rounded-md border border-dashed p-3 text-sm text-muted-foreground">
          {emptyMessage}
        </p>
      ) : (
        <div className="max-h-56 overflow-y-auto rounded-md border">
          {groups.map((group, groupIndex) => (
            <div key={group.label ?? groupIndex} className="border-b last:border-b-0">
              {group.label && (
                <p className="bg-muted px-3 py-1.5 text-xs font-semibold text-muted-foreground">
                  {group.label}
                </p>
              )}
              <ul>
                {group.items.map((item) => {
                  const id = `${idPrefix}-${item.id}`;
                  return (
                    <li key={item.id} className="flex items-center gap-2.5 px-3 py-2">
                      <Checkbox
                        id={id}
                        checked={selected.includes(item.id)}
                        onCheckedChange={(checked) => toggle(item.id, checked === true)}
                      />
                      <Label htmlFor={id} className="flex-1 cursor-pointer font-normal">
                        {item.name}
                      </Label>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}