import { Mail, Pencil, Trash2, UserCircle2 } from "lucide-react";

function StudentTable({ students, onEdit, onDelete, deletingId }) {
  if (!students.length) {
    return (
      <section className="rounded-2xl border border-dashed border-slate-300 bg-white/70 p-10 text-center shadow-soft">
        <UserCircle2 size={32} className="mx-auto mb-3 text-slate-400" />
        <h3 className="text-lg font-semibold text-slateBlue">No students found</h3>
        <p className="mt-1 text-sm text-slate-500">Try changing your search or add your first student.</p>
      </section>
    );
  }

  return (
    <section className="fade-in overflow-hidden rounded-2xl border border-white/70 bg-white/90 shadow-soft">
      <div className="overflow-x-auto">
        <table className="min-w-full text-sm">
          <thead className="bg-slate-50 text-left text-xs uppercase tracking-wider text-slate-500">
            <tr>
              <th className="px-5 py-4 font-semibold">Name</th>
              <th className="px-5 py-4 font-semibold">Email</th>
              <th className="px-5 py-4 font-semibold">Course</th>
              <th className="px-5 py-4 text-right font-semibold">Actions</th>
            </tr>
          </thead>
          <tbody>
            {students.map((student) => (
              <tr key={student._id} className="border-t border-slate-100 text-slate-700">
                <td className="px-5 py-4 font-semibold text-slate-800">{student.name}</td>
                <td className="px-5 py-4">
                  <div className="inline-flex items-center gap-2 text-slate-600">
                    <Mail size={14} className="text-slate-400" />
                    {student.email}
                  </div>
                </td>
                <td className="px-5 py-4">{student.course}</td>
                <td className="px-5 py-4">
                  <div className="flex items-center justify-end gap-2">
                    <button
                      onClick={() => onEdit(student._id)}
                      className="inline-flex items-center gap-1 rounded-lg border border-brand-200 px-3 py-2 text-xs font-semibold text-brand-700 transition hover:bg-brand-50"
                    >
                      <Pencil size={14} /> Edit
                    </button>
                    <button
                      onClick={() => onDelete(student._id)}
                      disabled={deletingId === student._id}
                      className="inline-flex items-center gap-1 rounded-lg border border-rose-200 px-3 py-2 text-xs font-semibold text-rose-700 transition hover:bg-rose-50 disabled:cursor-not-allowed disabled:opacity-70"
                    >
                      <Trash2 size={14} /> {deletingId === student._id ? "Deleting..." : "Delete"}
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}

export default StudentTable;
