// DEV-only stats overview panel — toggled with F10 (Esc closes). Rendered by
// main.tsx behind `import.meta.env.DEV`, exactly like the F9 damage-popup
// stress test: in production builds the flag compiles to `false`, the JSX
// branch is dead-code eliminated and the panel (plus its imports) never
// ships. All numbers are computed LIVE from the real defs + the shared
// scaling curves (data/scaling.ts, sim/world.ts) — never hard-coded.
import { useState, useEffect } from "preact/hooks";
import {
  TOWER_DEFS,
  ENEMY_DEFS,
  BUILDING_LIST,
  NPC_DEFS,
  FROST_RULES,
  BURN_RULES,
  SOFT_STATUS_RULES,
  DOT_KINDS,
  type MapDef,
} from "../data/types.ts";
import { towerStats, npcStats, buildingStats } from "../sim/world.ts";
import {
  enemyWaveHpMult,
  enemyWaveSpeedMult,
  enemyWaveReward,
  enemyWaveStatusRes,
  enemyWaveDefense,
  wavePlan,
  waveClearBonusFor,
} from "../data/scaling.ts";
import { useUI } from "./store.ts";

const CSS = `
  #debug-panel {
    position: fixed;
    top: 8px;
    right: 8px;
    bottom: 8px;
    width: 420px;
    max-width: calc(100vw - 16px);
    z-index: 60;
    display: flex;
    flex-direction: column;
    background: var(--glass-bg-strong);
    backdrop-filter: blur(16px);
    -webkit-backdrop-filter: blur(16px);
    border: 1px solid var(--accent-gold);
    border-radius: 14px;
    box-shadow: var(--shadow-lg), 0 0 24px rgba(251, 191, 36, 0.15);
    pointer-events: auto;
    font-size: 12px;
    color: var(--text-primary);
    user-select: text;
    -webkit-user-select: text;
  }
  #debug-panel .dp-header {
    display: flex;
    align-items: center;
    gap: 8px;
    padding: 8px 12px;
    border-bottom: 1px solid var(--glass-border);
  }
  #debug-panel .dp-title { font-weight: 800; color: var(--accent-gold); font-size: 13px; }
  #debug-panel .dp-hint { flex: 1; color: var(--text-secondary); font-size: 11px; }
  #debug-panel .dp-close {
    background: none; border: none; color: var(--text-secondary);
    font-size: 14px; cursor: pointer; padding: 2px 6px; border-radius: 6px;
  }
  #debug-panel .dp-close:hover { color: var(--text-primary); background: var(--glass-highlight); }
  #debug-panel .dp-body {
    overflow-y: auto;
    padding: 10px 12px 16px;
    display: flex;
    flex-direction: column;
    gap: 14px;
    scrollbar-width: thin;
  }
  #debug-panel .dp-section-title {
    font-weight: 800;
    font-size: 12px;
    text-transform: uppercase;
    letter-spacing: 0.06em;
    color: var(--accent-sky);
    margin-bottom: 6px;
  }
  #debug-panel .dp-card {
    border: 1px solid var(--glass-border);
    border-radius: 10px;
    padding: 8px 10px;
    margin-bottom: 8px;
    background: rgba(255, 255, 255, 0.02);
  }
  #debug-panel .dp-card-head {
    display: flex; align-items: baseline; gap: 8px; flex-wrap: wrap; margin-bottom: 4px;
  }
  #debug-panel .dp-card-head strong { font-size: 13px; }
  #debug-panel .dp-meta { color: var(--text-secondary); font-size: 11px; }
  #debug-panel .dp-table {
    width: 100%;
    border-collapse: collapse;
    font-variant-numeric: tabular-nums;
  }
  #debug-panel .dp-table th, #debug-panel .dp-table td {
    padding: 2px 6px;
    text-align: right;
    white-space: nowrap;
  }
  #debug-panel .dp-table th:first-child, #debug-panel .dp-table td:first-child { text-align: left; }
  #debug-panel .dp-table thead th {
    color: var(--text-secondary);
    font-weight: 600;
    border-bottom: 1px solid var(--glass-border);
    font-size: 11px;
  }
  #debug-panel .dp-formula {
    color: var(--text-secondary);
    font-size: 11px;
    margin-top: 6px;
    line-height: 1.5;
  }
  #debug-panel .dp-wave-row {
    display: flex; align-items: center; gap: 8px; margin-bottom: 8px;
  }
  #debug-panel .dp-wave-row input[type="range"] { flex: 1; accent-color: var(--accent-gold); }
  #debug-panel .dp-wave-val { font-weight: 800; color: var(--accent-gold); min-width: 56px; text-align: right; }
  #debug-panel .dp-sync {
    background: var(--glass-highlight); border: 1px solid var(--glass-border);
    color: var(--text-secondary); border-radius: 8px; padding: 3px 8px;
    font-size: 11px; cursor: pointer;
  }
  #debug-panel .dp-sync:hover { color: var(--text-primary); }
  #debug-panel .dp-note { color: var(--text-secondary); font-size: 11px; font-style: italic; margin-top: 4px; }
`;

function fmt(n: number, digits = 2): string {
  return n.toFixed(digits);
}

export function DebugPanel({ getMap }: { getMap: () => MapDef }) {
  const [open, setOpen] = useState(false);
  const [wave, setWave] = useState(1);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      // Let text fields keep their keys; the wave slider (range) stays usable.
      const t = e.target;
      if (t instanceof HTMLTextAreaElement) return;
      if (t instanceof HTMLInputElement && t.type !== "range") return;
      if (e.key === "F10") {
        e.preventDefault();
        if (!open) setWave(Math.max(1, useUI.getState().waveIndex));
        setOpen(!open);
      } else if (e.key === "Escape" && open) {
        setOpen(false);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  if (!open) return null;

  const currentWave = Math.max(1, useUI.getState().waveIndex);
  const map = getMap();

  return (
    <div id="debug-panel">
      <style>{CSS}</style>
      <div className="dp-header">
        <span className="dp-title">DEV · Stats Overview</span>
        <span className="dp-hint">F10 toggle · Esc close</span>
        <button type="button" className="dp-close" aria-label="Close" onClick={() => setOpen(false)}>
          ✕
        </button>
      </div>

      <div className="dp-body">
        {/* ---------------- Towers ---------------- */}
        <section>
          <div className="dp-section-title">Towers (cumulative upgrade multipliers)</div>
          {Object.values(TOWER_DEFS).map((def) => {
            let invested = def.cost;
            const rows = [0, 1, 2].map((tier) => {
              if (tier > 0) invested += def.upgradeTiers![tier - 1].cost;
              const s = towerStats(def.id, tier);
              return {
                tier,
                range: s.range,
                cooldown: s.cooldown,
                damage: s.damage,
                dps: s.damage / s.cooldown,
                upCost: tier > 0 ? def.upgradeTiers![tier - 1].cost : null,
                invested,
              };
            });
            const payload = def.payload;
            return (
              <div className="dp-card" key={def.id}>
                <div className="dp-card-head">
                  <strong>{def.displayName}</strong>
                  <span className="dp-meta">
                    {def.cost}g · {def.targeting} · crit {Math.round(def.critChance * 100)}% ×
                    {def.critBoost} · {payload.type}
                    {payload.radius ? ` r${payload.radius}` : ""}
                    {payload.speed ? ` spd${payload.speed}` : ""}
                    {payload.slow ? ` slow ×${payload.slow.factor}/${payload.slow.duration}s` : ""}
                    {DOT_KINDS.map(
                      (kind) =>
                        payload.dots?.[kind]
                          ? ` ${kind} ${payload.dots[kind]!.damagePerSecond}/s ×${payload.dots[kind]!.duration}s${payload.dots[kind]!.meterSpeedTiers ? ` (meter ${payload.dots[kind]!.meterSpeedTiers.map((m) => `×${m}`).join("/")})` : ""}`
                          : ""
                    )}
                  </span>
                </div>
                <table className="dp-table">
                  <thead>
                    <tr>
                      <th>Lv</th>
                      <th>Range</th>
                      <th>CD</th>
                      <th>Dmg</th>
                      <th>DPS</th>
                      <th>Up+</th>
                      <th>Σ invested</th>
                    </tr>
                  </thead>
                  <tbody>
                    {rows.map((r) => (
                      <tr key={r.tier}>
                        <td>{r.tier + 1}</td>
                        <td>{fmt(r.range)}</td>
                        <td>{fmt(r.cooldown)}s</td>
                        <td>{fmt(r.damage, 1)}</td>
                        <td>{fmt(r.dps, 1)}</td>
                        <td>{r.upCost != null ? r.upCost : "—"}</td>
                        <td>{r.invested}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            );
          })}
        </section>

        {/* ---------------- Enemies ---------------- */}
        <section>
          <div className="dp-section-title">Enemies (wave scaling)</div>
          <div className="dp-wave-row">
            <span>Wave</span>
            <input
              type="range"
              min={1}
              max={100}
              value={wave}
              onInput={(e) => setWave(Number((e.target as HTMLInputElement).value))}
            />
            <span className="dp-wave-val">{wave}</span>
            <button type="button" className="dp-sync" onClick={() => setWave(currentWave)}>
              Sync (now: {currentWave})
            </button>
          </div>
          <div className="dp-card">
            <table className="dp-table">
              <thead>
                <tr>
                  <th>Enemy</th>
                  <th>HP</th>
                  <th>Speed</th>
                  <th>Reward</th>
                  <th>Def</th>
                  <th>Res</th>
                </tr>
              </thead>
              <tbody>
                {Object.values(ENEMY_DEFS).map((d) => (
                  <tr key={d.id}>
                    <td>{d.displayName}</td>
                    <td>{Math.round(d.health * enemyWaveHpMult(wave))}</td>
                    <td>{fmt(d.speed * enemyWaveSpeedMult(wave))}</td>
                    <td>{enemyWaveReward(d.reward, wave)}</td>
                    <td>{enemyWaveDefense(d.defense, wave)}</td>
                    <td>{fmt(enemyWaveStatusRes(d.statusResistance, wave))}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <div className="dp-formula">
              HP ×(1+(w−1)·0.16 + max(0,w−6)^1.6·0.12) · Speed ×(1+min(0.45,(w−1)·0.018))×0.5 ·
              Def +5%/w (flat, direct hits only, min 1) · Res +1.5%/w from w9, cap 0.85 · Reward →2× base
            </div>
          </div>
          <div className="dp-card">
            <div className="dp-card-head">
              <strong>Fixed (no wave scaling)</strong>
            </div>
            <table className="dp-table">
              <thead>
                <tr>
                  <th>Enemy</th>
                  <th>Melee</th>
                  <th>Beacon dmg</th>
                  <th>Crit</th>
                  <th>Routes S/M/L</th>
                  <th>Immune</th>
                </tr>
              </thead>
              <tbody>
                {Object.values(ENEMY_DEFS).map((d) => (
                  <tr key={d.id}>
                    <td>{d.displayName}</td>
                    <td>
                      {d.meleeDamage}/{fmt(d.meleeCooldown, 1)}s
                    </td>
                    <td>{d.damage}</td>
                    <td>
                      {Math.round(d.critChance * 100)}% ×{d.critBoost}
                    </td>
                    <td>
                      {Math.round(d.chanceShort * 100)}/
                      {Math.round(d.chanceMid * 100)}/
                      {Math.round(d.chanceLong * 100)}
                    </td>
                    <td>{Math.round(d.immuneChance * 100)}%</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <div className="dp-note">
              Elite / gold-multi / item-drop chances are defined but not wired
              into the sim yet (TBD).
            </div>
          </div>
        </section>

        {/* ---------------- Frost & Status mechanics ---------------- */}
        <section>
          <div className="dp-section-title">Frost &amp; Status mechanics (FrostPlan v2)</div>
          <div className="dp-card">
            <div className="dp-card-head">
              <strong>Rules (fixed — no wave/tier scaling)</strong>
            </div>
            <table className="dp-table">
              <thead>
                <tr>
                  <th>Rule</th>
                  <th>Value</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Freeze meter / s (passive)</td>
                  <td>{fmt(FROST_RULES.meterPerSecond)}</td>
                </tr>
                <tr>
                  <td>Freeze meter / landed hit</td>
                  <td>{fmt(FROST_RULES.meterPerHit)}</td>
                </tr>
                <tr>
                  <td>Meter resistance cap</td>
                  <td>{Math.round(FROST_RULES.meterResistCap * 100)}%</td>
                </tr>
                <tr>
                  <td>Frozen duration</td>
                  <td>{fmt(FROST_RULES.frozenDuration, 1)}s</td>
                </tr>
                <tr>
                  <td>Thaw window (no meter growth)</td>
                  <td>{fmt(FROST_RULES.thawDuration, 1)}s</td>
                </tr>
                <tr>
                  <td>Freeze resist lockout (failed roll)</td>
                  <td>{fmt(FROST_RULES.resistLockout, 1)}s</td>
                </tr>
                <tr>
                  <td>Soft-status damping (burn/slow)</td>
                  <td>&times;{fmt(SOFT_STATUS_RULES.immuneDamping)}</td>
                </tr>
                <tr>
                  <td>Soft-status resist lockout</td>
                  <td>{fmt(SOFT_STATUS_RULES.resistLockout, 1)}s</td>
                </tr>
                <tr>
                  <td>Burn max stacks</td>
                  <td>{BURN_RULES.maxStacks}</td>
                </tr>
              </tbody>
            </table>
            <div className="dp-formula">
              Freeze rolls vs <strong>full</strong> immuneChance &middot; burn/slow roll vs
              immuneChance &times; damping &middot; hard <code>statusImmunities</code> bypass the
              roll entirely (no lockout, no resist cue).
            </div>
          </div>
          <div className="dp-card">
            <div className="dp-card-head">
              <strong>Per-enemy immunity &amp; resistance</strong>
            </div>
            <table className="dp-table">
              <thead>
                <tr>
                  <th>Enemy</th>
                  <th>Freeze Immune</th>
                  <th>Soft Immune (burn/slow)</th>
                  <th>Status Res (base)</th>
                  <th>Res @wave {wave}</th>
                  <th>Hard Immunities</th>
                </tr>
              </thead>
              <tbody>
                {Object.values(ENEMY_DEFS).map((d) => (
                  <tr key={d.id}>
                    <td>{d.displayName}</td>
                    <td>{Math.round(d.immuneChance * 100)}%</td>
                    <td>
                      {fmt(d.immuneChance * SOFT_STATUS_RULES.immuneDamping * 100, 1)}%
                    </td>
                    <td>{fmt(d.statusResistance)}</td>
                    <td>{fmt(enemyWaveStatusRes(d.statusResistance, wave))}</td>
                    <td>
                      {d.statusImmunities && d.statusImmunities.length > 0
                        ? d.statusImmunities.join(", ")
                        : "\u2014"}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            <div className="dp-note">
              Freeze Immune = the single freeze-trigger roll (frost.ts). Soft Immune =
              damped burn/slow roll (attack.ts). Hard Immunities column stays &ldquo;&mdash;&rdquo;
              until a def sets <code>statusImmunities</code>.
            </div>
          </div>
          <div className="dp-card">
            <div className="dp-card-head">
              <strong>Freeze meter fill time &mdash; Frost tower</strong>
              <span className="dp-meta">
                seconds until the meter hits 1.0 at wave {wave} (then a roll vs Freeze Immune%)
              </span>
            </div>
            {(() => {
              const frost = TOWER_DEFS.frost;
              const tiers = frost.payload.dots?.frostbite?.meterSpeedTiers ?? [1, 1, 1];
              const enemies = Object.values(ENEMY_DEFS);
              const stacks = [1, 2]; // overlapping same-tier Frost towers
              return (
                <table className="dp-table">
                  <thead>
                    <tr>
                      <th>Lv</th>
                      <th>CD</th>
                      <th>Stack</th>
                      {enemies.map((d) => (
                        <th key={d.id}>{d.displayName}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {[0, 1, 2].flatMap((tier) =>
                      stacks.map((n) => {
                        const cd = towerStats(frost.id, tier).cooldown;
                        const meterSpeed = tiers[tier] ?? 1;
                        // Sustained meter rate: passive (per s) + hit gain (per
                        // landed hit x hits/s), both scaled by the tier multiplier.
                        // N overlapping same-tier towers stack ONLY the hit gain —
                        // the passive rate is shared via Math.max across sources
                        // (attack.ts applyFrostbiteMeter: meterPerSecond = max, but
                        // cur.meter += hitMeter per tower). Hence n x hitRate.
                        const baseRate =
                          FROST_RULES.meterPerSecond * meterSpeed +
                          n * (1 / cd) * FROST_RULES.meterPerHit * meterSpeed;
                        return (
                          <tr key={`${tier}-${n}`}>
                            <td>{tier + 1}</td>
                            <td>{fmt(cd, 2)}s</td>
                            <td>{n}&times;</td>
                            {enemies.map((d) => {
                              const resWave = enemyWaveStatusRes(d.statusResistance, wave);
                              const meterRes =
                                1 - Math.min(resWave, FROST_RULES.meterResistCap);
                              return (
                                <td key={d.id}>{fmt(1 / (baseRate * meterRes), 1)}s</td>
                              );
                            })}
                          </tr>
                        );
                      })
                    )}
                  </tbody>
                </table>
              );
            })()}
            <div className="dp-note">
              Meter resistance caps at {Math.round(FROST_RULES.meterResistCap * 100)}% (worst case =
              2&times; the res-0 time). <strong>Stack</strong> = overlapping same-tier towers: the
              passive meter rate is shared (max), only the per-hit gain stacks. A full meter triggers
              the freeze roll vs Freeze Immune%; a failed roll resets the meter and adds a{" "}
              {fmt(FROST_RULES.resistLockout, 1)}s lockout.
            </div>
          </div>
        </section>

        {/* ---------------- Buildings & NPCs ---------------- */}
        <section>
          <div className="dp-section-title">Buildings &amp; NPC garrisons (direct tier lookup)</div>
          {BUILDING_LIST.map((def) => {
            const npc = NPC_DEFS[def.npcDefId];
            let invested = def.cost;
            const rows = [0, 1, 2].map((tier) => {
              if (tier > 0) invested += def.upgradeTiers[tier - 1].cost;
              const s = npcStats(def.id, tier);
              const bs = buildingStats(def.id, tier);
              return {
                tier,
                health: s.health,
                damage: s.damage,
                dps: s.damage / npc.attackCooldown,
                range: s.attackRange,
                garrison: bs.garrisonSize,
                maxEngaged: def.maxEngaged ? bs.maxEngaged : null,
                burn: s.dots?.burn?.damagePerSecond ?? null,
                upCost: tier > 0 ? def.upgradeTiers[tier - 1].cost : null,
                invested,
              };
            });
            return (
              <div className="dp-card" key={def.id}>
                <div className="dp-card-head">
                  <strong>{def.displayName}</strong>
                  <span className="dp-meta">
                    {def.cost}g · garrison: {npc.displayName} ({npc.health}hp/{npc.damage}dmg/
                    {fmt(npc.attackCooldown, 1)}s)
                    {def.warmth
                      ? ` · warmth heal ${def.warmth.healPctPerSec.map((p) => `${p * 100}%`).join("/")} per s, revive ${def.warmth.reviveAfter.map((r) => (r == null ? "—" : `${r}s`)).join("/")} @${Math.round(def.warmth.revivePct * 100)}%`
                      : ""}
                  </span>
                </div>
                <table className="dp-table">
                  <thead>
                    <tr>
                      <th>Lv</th>
                      <th>HP</th>
                      <th>Dmg</th>
                      <th>DPS</th>
                      <th>Range</th>
                      <th>Garrison</th>
                      {def.maxEngaged && <th>Engaged</th>}
                      {def.id === "campfire" && <th>Burn</th>}
                      <th>Up+</th>
                      <th>Σ</th>
                    </tr>
                  </thead>
                  <tbody>
                    {rows.map((r) => (
                      <tr key={r.tier}>
                        <td>{r.tier + 1}</td>
                        <td>{fmt(r.health, 1)}</td>
                        <td>{fmt(r.damage, 1)}</td>
                        <td>{fmt(r.dps, 1)}</td>
                        <td>{fmt(r.range, 1)}</td>
                        <td>{r.garrison}</td>
                        {def.maxEngaged && <td>{r.maxEngaged}</td>}
                        {def.id === "campfire" && <td>{r.burn != null ? fmt(r.burn, 1) : "—"}</td>}
                        <td>{r.upCost != null ? r.upCost : "—"}</td>
                        <td>{r.invested}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            );
          })}
        </section>

        {/* ---------------- Wave composition ---------------- */}
        <section>
          <div className="dp-section-title">Wave {wave} composition ({map.displayName})</div>
          <div className="dp-card">
            {(() => {
              const plan = wavePlan(wave, map.startWave);
              const total = plan.reduce((s, g) => s + g.count, 0);
              return (
                <>
                  <table className="dp-table">
                    <thead>
                      <tr>
                        <th>Group</th>
                        <th>Count</th>
                        <th>Spacing</th>
                        <th>Lead-in</th>
                      </tr>
                    </thead>
                    <tbody>
                      {plan.map((g, i) => (
                        <tr key={`${g.defId}-${i}`}>
                          <td>{ENEMY_DEFS[g.defId]?.displayName ?? g.defId}</td>
                          <td>{g.count}</td>
                          <td>{fmt(g.spacing)}s</td>
                          <td>{g.leadIn !== 0 ? `${g.leadIn}s` : "—"}</td>
                        </tr>
                      ))}
                      <tr>
                        <td><strong>Total</strong></td>
                        <td colSpan={3}>{total} enemies · clear bonus {waveClearBonusFor(wave)}g</td>
                      </tr>
                    </tbody>
                  </table>
                  <div className="dp-formula">
                    Counts ×(1+(w−1)·0.18) · spacing ÷(1+(w−1)·0.04) · runner rush every 4th wave ·
                    tanks from w2 (heavy every 5th) · bosses from w6 (+1 every 4 waves)
                  </div>
                </>
              );
            })()}
          </div>
        </section>
      </div>
    </div>
  );
}