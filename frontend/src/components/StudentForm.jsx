import { Loader2, Save } from "lucide-react";
import { useEffect, useState } from "react";

const defaultState = {
  name: "",
  email: "",
  course: ""
};

function StudentForm({
  initialValues = defaultState,
  onSubmit,
  submitLabel = "Save Student",
  isSubmitting = false
}) {
  const [formData, setFormData] = useState(defaultState);

  useEffect(() => {
    setFormData({ ...defaultState, ...initialValues });
  }, [initialValues]);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    await onSubmit({
      name: formData.name.trim(),
      email: formData.email.trim(),
      course: formData.course.trim()
    });
  };

  return (
    <section className="fade-in rounded-2xl border border-white/70 bg-white/90 p-6 shadow-soft sm:p-8">
      <form className="space-y-5" onSubmit={handleSubmit}>
        <div>
          <label htmlFor="name" className="mb-2 block text-sm font-semibold text-slate-700">
            Full Name
          </label>
          <input
            id="name"
            name="name"
            type="text"
            value={formData.name}
            onChange={handleChange}
            placeholder="e.g., Alex Johnson"
            required
            className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm text-slate-800 outline-none transition focus:border-brand-500 focus:ring-4 focus:ring-brand-100"
          />
        </div>

        <div>
          <label htmlFor="email" className="mb-2 block text-sm font-semibold text-slate-700">
            Email Address
          </label>
          <input
            id="email"
            name="email"
            type="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="student@email.com"
            required
            className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm text-slate-800 outline-none transition focus:border-brand-500 focus:ring-4 focus:ring-brand-100"
          />
        </div>

        <div>
          <label htmlFor="course" className="mb-2 block text-sm font-semibold text-slate-700">
            Course
          </label>
          <input
            id="course"
            name="course"
            type="text"
            value={formData.course}
            onChange={handleChange}
            placeholder="e.g., Computer Science"
            required
            className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm text-slate-800 outline-none transition focus:border-brand-500 focus:ring-4 focus:ring-brand-100"
          />
        </div>

        <button
          type="submit"
          disabled={isSubmitting}
          className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-brand-500 px-4 py-3 text-sm font-semibold text-white shadow-soft transition hover:bg-brand-600 disabled:cursor-not-allowed disabled:opacity-70"
        >
          {isSubmitting ? <Loader2 size={16} className="animate-spin" /> : <Save size={16} />}
          {isSubmitting ? "Saving..." : submitLabel}
        </button>
      </form>
    </section>
  );
}

export default StudentForm;
