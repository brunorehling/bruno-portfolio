export function TechTags({ tech, label }: { tech: string[]; label: string }) {
  return (
    <ul aria-label={label} className="mt-6 flex flex-wrap gap-1.5">
      {tech.map(item => (
        <li
          key={item}
          className="rounded-md border border-line bg-surface-2 px-2.25 py-0.75 font-mono text-xs text-text-2"
        >
          {item}
        </li>
      ))}
    </ul>
  )
}
