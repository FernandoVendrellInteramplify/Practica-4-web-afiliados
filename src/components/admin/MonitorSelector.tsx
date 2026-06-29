"use client";

type Monitor = {
  id: number;
  name: string;
};

type Props = {
  monitors: Monitor[];
  selected: number;
};

export default function MonitorSelector({
  monitors,
  selected,
}: Props) {
  return (
    <form>
      <select
        name="monitor"
        defaultValue={String(selected)}
        onChange={(e) => e.currentTarget.form?.requestSubmit()}
        className="w-full rounded-xl border border-slate-300 p-3"
      >
        {monitors.map((monitor) => (
          <option
            key={monitor.id}
            value={monitor.id}
          >
            {monitor.name}
          </option>
        ))}
      </select>
    </form>
  );
}