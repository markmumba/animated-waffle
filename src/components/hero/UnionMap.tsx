"use client";

import Link from "next/link";
import { useState, type ReactNode } from "react";
import { MAP_HEIGHT, MAP_WIDTH } from "@/lib/uganda";

export type MapUnion = { id: number; district: string; region: string; x: number; y: number; projects: number };

/**
 * The hero's map of district unions with a finder. The select is the way in
 * for keyboard and screen reader users; the dots on the map do the same thing
 * for pointer users, so they are left out of the tab order.
 */
export function UnionMap({ unions, total, children }: { unions: MapUnion[]; total: string; children: ReactNode }) {
  const [selectedId, setSelectedId] = useState<number | null>(null);
  const sorted = [...unions].sort((a, b) => a.district.localeCompare(b.district));
  const selected = unions.find((u) => u.id === selectedId);

  return (
    <div className="umap">
      <div className="umap__map" style={{ aspectRatio: `${MAP_WIDTH} / ${MAP_HEIGHT}` }}>
        {children}
        {unions.map((u) => (
          <button
            key={u.id}
            type="button"
            tabIndex={-1}
            className="umap__pin"
            aria-pressed={u.id === selectedId}
            aria-label={`${u.district} District Union`}
            style={{ left: `${(u.x / MAP_WIDTH) * 100}%`, top: `${(u.y / MAP_HEIGHT) * 100}%` }}
            onClick={() => setSelectedId(u.id)}
          >
            <span className="umap__label" aria-hidden="true">
              {u.district}
            </span>
          </button>
        ))}
      </div>

      <div className="umap__panel">
        <label className="umap__field">
          <span>Find your district union</span>
          <select value={selectedId ?? ""} onChange={(e) => setSelectedId(e.target.value ? Number(e.target.value) : null)}>
            <option value="">Choose a district</option>
            {sorted.map((u) => (
              <option key={u.id} value={u.id}>
                {u.district}
              </option>
            ))}
          </select>
        </label>
        <div className="umap__result" aria-live="polite">
          {selected ? (
            <>
              <p className="umap__name">{selected.district} District Union</p>
              <p>
                {selected.region} region · {selected.projects}{" "}
                {selected.projects === 1 ? "ongoing project" : "ongoing projects"}
              </p>
              <Link className="text-link" href={`/members?district=${encodeURIComponent(selected.district)}#find`}>
                Contact this union <span aria-hidden="true">→</span>
              </Link>
            </>
          ) : (
            <p>{total} district unions, one in nearly every district. Pick yours on the map or from the list.</p>
          )}
        </div>
      </div>
    </div>
  );
}
