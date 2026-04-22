export default function Filters({ onChange }) {
  return (
    <div className="flex gap-3">
      <select onChange={(e) => onChange("project", e.target.value)}>
        <option value="scrum">Scrum</option>
        <option value="kanban">Kanban</option>
        <option value="itsm">ITSM</option>
        <option value="governance">Governance</option>
        <option value="compliance">Compliance</option>
      </select>

      <input type="date" onChange={(e) => onChange("start", e.target.value)} />
      <input type="date" onChange={(e) => onChange("end", e.target.value)} />
    </div>
  );
}