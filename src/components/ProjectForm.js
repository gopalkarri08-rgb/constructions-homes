"use client";

import Link from "next/link";
import { useActionState, useEffect, useState } from "react";
import { windSetting, zonesForState } from "@/lib/build-profile";
import { saveProject } from "@/lib/project-actions";

const fieldClass =
  "mt-2 h-12 w-full rounded-lg border border-line bg-ink px-3.5 text-base text-cream outline-none placeholder:text-[#8a96a3] focus:border-gold/70";

function Field({ label, children, hint }) {
  return (
    <label className="block">
      <span className="text-sm text-cream">{label}</span>
      {children}
      {hint ? <span className="mt-1.5 block text-sm leading-6 text-cream-dim">{hint}</span> : null}
    </label>
  );
}

const ZONE_LOOKUP = "https://basc.pnnl.gov/building-assemblies/climate-zone-lookup";

/** Climate zone: filled in for one-zone states, limited to the state's zones otherwise. */
function ClimateZoneField({ stateName, zones, allZones, initial, fromZip }) {
  if (fromZip?.zone) {
    return (
      <div>
        <span className="text-sm text-cream">Climate zone</span>
        <input type="hidden" name="climate_zone" value={String(fromZip.zone)} />
        <p className="mt-2 rounded-lg border border-line bg-panel px-3.5 py-3 text-sm text-cream">
          Zone {fromZip.zone}, from your ZIP ({fromZip.county}). Change the ZIP to change it.
        </p>
      </div>
    );
  }
  if (zones.length === 1) {
    return (
      <div>
        <span className="text-sm text-cream">Climate zone</span>
        <input type="hidden" name="climate_zone" value={String(zones[0])} />
        <p className="mt-2 rounded-lg border border-line bg-panel px-3.5 py-3 text-sm text-cream">
          Zone {zones[0]}. All of {stateName} is in this zone, so there is nothing to look up.
        </p>
      </div>
    );
  }
  const options = zones.length ? zones.map(String) : allZones;
  return (
    <Field
      label="Climate zone"
      hint={
        <>
          {zones.length
            ? `${stateName} spans zones ${zones.join(", ")}, depending on the county. `
            : "Choose your state first. "}
          Your permit&apos;s energy form names it, or{" "}
          <a href={ZONE_LOOKUP} target="_blank" rel="noreferrer" className="text-gold underline">
            look it up by ZIP code
          </a>
          . Not sure is fine: we show the numbers for each zone in your state.
        </>
      }
    >
      <select className={fieldClass} name="climate_zone" defaultValue={initial}>
        <option value="">Not sure</option>
        {options.map((zone) => (
          <option key={zone} value={zone}>
            Zone {zone}
          </option>
        ))}
      </select>
    </Field>
  );
}

export default function ProjectForm({
  initial,
  states,
  stories,
  foundations,
  climateZones,
  buildTypes,
  budgets,
  stages,
  nextPath,
  scopes = [],
  additionTypes = [],
}) {
  const [state, action, pending] = useActionState(saveProject, null);
  // After a failed save, show what was typed rather than the saved house.
  const typed = state?.values;
  const house = typed
    ? {
        ...(initial || {}),
        ...typed,
        coastal: typed.coastal === "yes" ? true : typed.coastal === "no" ? false : null,
        county_name: typed.zip === (initial?.zip || "") ? initial?.county_name : null,
      }
    : initial || {};
  const [stateName, setStateName] = useState(house.state || "");
  useEffect(() => {
    if (typed?.state !== undefined) setStateName(typed.state);
  }, [typed]);
  const zones = zonesForState(stateName);
  const [kind, setKind] = useState(house.construction_type || "");
  useEffect(() => {
    if (typed?.construction_type !== undefined) setKind(typed.construction_type);
  }, [typed]);
  const scopeSet = new Set(Array.isArray(house.scope) ? house.scope : []);
  const isAddition = kind === "addition";
  const isReno = kind === "major_renovation";

  return (
    <form action={action} className="space-y-5">
      <input type="hidden" name="next" value={nextPath || "/dashboard"} />
      <fieldset>
        <legend className="text-sm text-cream">What are you doing?</legend>
        <span className="mt-1 block text-sm leading-6 text-cream-dim">This decides which stages and checks you see.</span>
        <div className="mt-2 grid gap-2 sm:grid-cols-2">
          {buildTypes.map((type) => {
            const text = { new_custom: "Building a custom house", production: "Buying a new home from a builder", addition: "Adding on to my house", major_renovation: "Renovating my house" }[type.id] || type.label;
            return (
            <label key={type.id} className="flex min-h-12 cursor-pointer items-center justify-center rounded-lg border border-line bg-ink px-3 py-2 text-center text-sm text-cream has-[:checked]:border-gold has-[:checked]:bg-panel has-[:checked]:text-gold">
              <input
                className="sr-only"
                type="radio"
                name="construction_type"
                value={type.id}
                checked={kind === type.id}
                onChange={() => setKind(type.id)}
                aria-label={text}
                required
              />
              <span aria-hidden="true">{text}</span>
            </label>
            );
          })}
        </div>
      </fieldset>
      {kind === "major_renovation" ? (
        <fieldset>
          <legend className="text-sm text-cream">What does the renovation touch?</legend>
          <span className="mt-1 block text-sm leading-6 text-cream-dim">
            Pick everything that applies. Not sure yet? Leave it blank and you will see every stage; you can switch stages off later.
          </span>
          <div className="mt-2 grid grid-cols-2 gap-2 sm:grid-cols-3">
            {scopes.map((scope) => (
              <label key={scope.id} className="flex min-h-12 cursor-pointer items-center justify-center rounded-lg border border-line bg-ink px-3 py-2 text-center text-sm text-cream has-[:checked]:border-gold has-[:checked]:bg-panel has-[:checked]:text-gold">
                <input className="sr-only" type="checkbox" name="scope" value={scope.id} defaultChecked={scopeSet.has(scope.id)} aria-label={scope.label} />
                {scope.label}
              </label>
            ))}
          </div>
        </fieldset>
      ) : null}
      {kind === "addition" ? (
        <fieldset>
          <legend className="text-sm text-cream">What kind of addition?</legend>
          <div className="mt-2 grid gap-2 sm:grid-cols-2">
            {additionTypes.map((type) => (
              <label key={type.id} className="flex cursor-pointer gap-3 rounded-lg border border-line bg-ink px-4 py-3 has-[:checked]:border-gold has-[:checked]:bg-panel">
                <input className="mt-1 accent-[#c2410c]" type="radio" name="addition_type" value={type.id} defaultChecked={house.addition_type === type.id} />
                <span>
                  <span className="block text-sm text-cream">{type.label}</span>
                  <span className="mt-0.5 block text-sm leading-6 text-cream-dim">{type.hint}</span>
                </span>
              </label>
            ))}
          </div>
        </fieldset>
      ) : null}
      {kind === "addition" || kind === "major_renovation" ? (
        <div className="grid gap-5 sm:grid-cols-2">
          <Field label="Year the house was built" hint="Before 1978 adds lead-paint checks; before about 1980, asbestos. A rough year is fine.">
            <input
              className={fieldClass}
              name="year_built"
              inputMode="numeric"
              maxLength={4}
              defaultValue={house.year_built ?? ""}
              placeholder="e.g. 1962"
            />
          </Field>
          <fieldset>
            <legend className="text-sm text-cream">Will you live in the house during the work?</legend>
            <div className="mt-2 grid grid-cols-3 gap-2">
              {[
                ["yes", "Yes"],
                ["no", "No"],
                ["", "Not sure"],
              ].map(([value, label]) => (
                <label key={label} className="flex min-h-12 cursor-pointer items-center justify-center rounded-lg border border-line bg-ink px-3 py-2 text-center text-sm text-cream has-[:checked]:border-gold has-[:checked]:bg-panel has-[:checked]:text-gold">
                  <input
                    className="sr-only"
                    type="radio"
                    name="occupied"
                    value={value}
                    defaultChecked={(house.occupied === true || house.occupied === "yes" ? "yes" : house.occupied === false || house.occupied === "no" ? "no" : "") === value}
                  />
                  {label}
                </label>
              ))}
            </div>
          </fieldset>
        </div>
      ) : null}
      <Field label="House name" hint="A name you will recognize. The street address is fine.">
        <input
          className={fieldClass}
          name="name"
          required
          minLength={2}
          maxLength={80}
          defaultValue={house.name || ""}
          autoComplete="off"
        />
      </Field>
      <div className="grid gap-5 sm:grid-cols-[1fr_1fr_8rem]">
        <Field label="City">
          <input
            className={fieldClass}
            name="city"
            required
            minLength={2}
            maxLength={60}
            defaultValue={house.city || ""}
            autoComplete="address-level2"
          />
        </Field>
        <Field label="State">
          <select
            className={fieldClass}
            name="state"
            required
            value={stateName}
            onChange={(event) => setStateName(event.target.value)}
          >
            <option value="">Choose</option>
            {states.map((stateName) => (
              <option key={stateName} value={stateName}>
                {stateName}
              </option>
            ))}
          </select>
        </Field>
        <Field label="ZIP code">
          <input
            className={fieldClass}
            name="zip"
            inputMode="numeric"
            pattern="\d{5}"
            title="Five digits, like 78701"
            maxLength={5}
            defaultValue={house.zip || ""}
            placeholder="e.g. 78701"
            autoComplete="postal-code"
          />
        </Field>
      </div>
      <p className="-mt-2 text-sm leading-6 text-cream-dim">
        {house.county_name
          ? `From your ZIP: ${house.county_name}, climate zone ${house.climate_zone}${house.radon_zone ? `, EPA radon zone ${house.radon_zone}` : ""}.`
          : "Add the ZIP of the house or lot. We use it to work out your climate zone, radon and earthquake risk, so you do not have to look them up."}
      </p>
      <fieldset>
        <legend className="text-sm text-cream">{isAddition ? (house.addition_type === "detached" ? "Foundation of the new unit" : "Foundation (the addition's, or the house's for a second story)") : isReno ? "Foundation of the house" : "Foundation"}</legend>
        <div className="mt-2 grid gap-2 sm:grid-cols-3">
          {foundations.map((item) => (
            <label
              key={item.id}
              className="flex h-12 cursor-pointer items-center justify-center rounded-lg border border-line bg-ink px-2 text-center text-sm text-cream has-[:checked]:border-gold has-[:checked]:bg-panel has-[:checked]:text-gold"
            >
              <input
                className="sr-only"
                type="radio"
                name="foundation_type"
                value={item.id}
                defaultChecked={house.foundation_type === item.id}
                required
              />
              {item.label}
            </label>
          ))}
        </div>
      </fieldset>
      {windSetting(stateName) === "coastal" && house.county_name && house.state === stateName && house.coastal != null && !typed ? (
        <p className="rounded-lg border border-line bg-panel px-3.5 py-3 text-sm text-cream">
          {house.coastal
            ? `${house.county_name} is in ${stateName}'s coastal hurricane area, so we add the high-wind checks.`
            : `${house.county_name} is inland, so the coastal hurricane checks are left out.`}
          <input type="hidden" name="coastal" value={house.coastal ? "yes" : "no"} />
        </p>
      ) : windSetting(stateName) === "coastal" ? (
        <fieldset>
          <legend className="text-sm text-cream">Is the lot near the coast?</legend>
          <span className="mt-1 block text-sm leading-6 text-cream-dim">
            Coastal parts of {stateName} build to hurricane (windstorm) rules: impact windows, roof straps, a sealed roof deck.
            Your permit or building department can tell you if your address is in that area.
          </span>
          <div className="mt-2 grid gap-2 sm:grid-cols-3">
            {[
              ["yes", "Yes, coastal rules apply"],
              ["no", "No, it is inland"],
              ["", "Not sure yet"],
            ].map(([value, label]) => (
              <label
                key={label}
                className="flex h-12 cursor-pointer items-center justify-center rounded-lg border border-line bg-ink px-2 text-center text-sm text-cream has-[:checked]:border-gold has-[:checked]:bg-panel has-[:checked]:text-gold"
              >
                <input
                  className="sr-only"
                  type="radio"
                  name="coastal"
                  value={value}
                  defaultChecked={(house.coastal === true ? "yes" : house.coastal === false ? "no" : "") === value}
                />
                {label}
              </label>
            ))}
          </div>
        </fieldset>
      ) : null}
      <ClimateZoneField
        key={stateName}
        fromZip={house.county_name && house.state === stateName ? { county: house.county_name, zone: house.climate_zone } : null}
        stateName={stateName}
        zones={zones}
        allZones={climateZones}
        initial={zones.length === 0 || zones.includes(Number(house.climate_zone)) ? house.climate_zone || "" : ""}
      />
      <Field
        label={isAddition ? "Size of the addition" : isReno ? "Size of the house" : "Home size"}
        hint={isAddition ? "Square feet you are adding. Leave blank if you do not know it yet." : "Finished square feet. Leave blank if you do not know it yet."}
      >
        <input
          className={fieldClass}
          name="home_size_sqft"
          inputMode="numeric"
          min={20}
          max={20000}
          defaultValue={house.home_size_sqft ?? ""}
          placeholder="e.g. 2400"
        />
      </Field>
      <fieldset>
        <legend className="text-sm text-cream">{isAddition || isReno ? "Stories (the house when finished)" : "Stories"}</legend>
        <div className="mt-2 grid grid-cols-4 gap-2">
          {stories.map((item) => (
            <label
              key={item.id}
              className="flex h-12 cursor-pointer items-center justify-center rounded-lg border border-line bg-ink text-sm text-cream has-[:checked]:border-gold has-[:checked]:bg-panel has-[:checked]:text-gold"
            >
              <input
                className="sr-only"
                type="radio"
                name="stories"
                value={item.id}
                defaultChecked={house.stories === item.id}
                required
              />
              {item.label}
            </label>
          ))}
        </div>
      </fieldset>
      <Field label="Where the work is now" hint="Optional. We use this only as a reminder.">
        <select
          className={fieldClass}
          name="current_stage_slug"
          defaultValue={house.current_stage_slug || ""}
        >
          <option value="">Not started</option>
          {stages.map((stage) => (
            <option key={stage.slug} value={stage.slug}>
              {stage.title}
            </option>
          ))}
        </select>
      </Field>
      <fieldset>
        <legend className="text-sm text-cream">Budget preference</legend>
        <div className="mt-2 space-y-2">
          {budgets.map((budget) => (
            <label
              key={budget.id}
              className="flex cursor-pointer gap-3 rounded-lg border border-line bg-ink px-4 py-3 has-[:checked]:border-gold has-[:checked]:bg-panel"
            >
              <input
                className="mt-1 accent-[#c2410c]"
                type="radio"
                name="budget_preference"
                value={budget.id}
                defaultChecked={(house.budget_preference || "standard") === budget.id}
                required
              />
              <span>
                <span className="block text-sm text-cream">{budget.label}</span>
                <span className="mt-0.5 block text-sm leading-6 text-cream-dim">{budget.hint}</span>
              </span>
            </label>
          ))}
        </div>
      </fieldset>
      <Field
        label="Rough budget"
        hint={
          isReno
            ? "Dollars for the renovation, not counting a contingency. Leave blank if you are not sure."
            : isAddition
              ? "Dollars for the addition. Leave blank if you are not sure."
              : kind === "production"
                ? "The purchase price, including the lot and upgrades. Leave blank if you are not sure."
                : "Dollars for the whole project. Leave blank if you are not sure."
        }
      >
        <input
          className={fieldClass}
          name="budget_usd"
          inputMode="numeric"
          min={10000}
          defaultValue={house.budget_usd ?? ""}
          placeholder={isReno ? "e.g. 120000" : isAddition ? "e.g. 180000" : "e.g. 650000"}
        />
      </Field>
      {state?.error ? (
        <p role="alert" className="text-sm leading-relaxed text-[#991b1b]">
          {state.error}
        </p>
      ) : null}
      <div className="flex flex-col gap-3 pt-2 sm:flex-row sm:items-center">
        <button
          type="submit"
          disabled={pending}
          className="inline-flex h-12 items-center justify-center rounded-lg bg-cream px-6 text-sm font-medium text-ink hover:bg-gold-bright disabled:opacity-60"
        >
          {pending ? "Saving…" : "Save the house"}
        </button>
        <Link
          href="/dashboard?later=1"
          onClick={() => {
            // Remember the choice so the dashboard stays reachable on later visits.
            document.cookie = "skip_house=1; path=/; max-age=31536000; samesite=lax";
          }}
          className="text-sm text-cream-dim hover:text-cream"
        >
          I will add this later
        </Link>
      </div>
    </form>
  );
}
