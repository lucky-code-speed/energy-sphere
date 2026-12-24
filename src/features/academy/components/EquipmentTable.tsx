import type { EquipmentItem } from "@/types/academy";

export function EquipmentTable({ items }: { items: EquipmentItem[] }) {
  return (
    <div className="overflow-x-auto rounded-2xl border border-slate-200">
      <table className="min-w-full divide-y divide-slate-200 text-sm">
        <caption className="sr-only">Key equipment, its role, where it is used and an engineering note</caption>
        <thead className="bg-navy-900 text-left text-white">
          <tr>
            <th scope="col" className="px-4 py-3 font-semibold">Equipment</th>
            <th scope="col" className="px-4 py-3 font-semibold">Role</th>
            <th scope="col" className="px-4 py-3 font-semibold">Where it is used</th>
            <th scope="col" className="px-4 py-3 font-semibold">Engineering note</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-100 bg-white">
          {items.map((e) => (
            <tr key={e.name} className="align-top hover:bg-slate-50">
              <th scope="row" className="min-w-44 px-4 py-3 text-left font-semibold text-navy-900">
                {e.name}
              </th>
              <td className="min-w-48 px-4 py-3 text-slate-700">{e.role}</td>
              <td className="min-w-40 px-4 py-3 text-slate-600">{e.whereUsed}</td>
              <td className="min-w-56 px-4 py-3 text-slate-600">{e.engineeringNote}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
