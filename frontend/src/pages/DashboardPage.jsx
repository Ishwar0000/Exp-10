import { Search } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import StudentTable from "../components/StudentTable";
import { deleteStudent, getStudents } from "../services/studentApi";

function DashboardPage() {
  const navigate = useNavigate();
  const [students, setStudents] = useState([]);
  const [searchText, setSearchText] = useState("");
  const [isLoading, setIsLoading] = useState(true);
  const [deletingId, setDeletingId] = useState("");

  const loadStudents = async () => {
    setIsLoading(true);
    try {
      const data = await getStudents();
      setStudents(data);
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to fetch students");
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    loadStudents();
  }, []);

  const filteredStudents = useMemo(() => {
    const q = searchText.toLowerCase().trim();
    if (!q) return students;

    return students.filter((student) =>
      [student.name, student.email, student.course].some((value) => value.toLowerCase().includes(q))
    );
  }, [searchText, students]);

  const handleDelete = async (id) => {
    const shouldDelete = window.confirm("Are you sure you want to delete this student?");
    if (!shouldDelete) return;

    setDeletingId(id);
    try {
      await deleteStudent(id);
      setStudents((prev) => prev.filter((item) => item._id !== id));
      toast.success("Student deleted successfully");
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to delete student");
    } finally {
      setDeletingId("");
    }
  };

  return (
    <div className="space-y-4">
      <section className="rounded-2xl border border-white/70 bg-white/90 p-4 shadow-soft sm:p-6">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <h2 className="text-xl font-bold text-slateBlue">All Students</h2>
          <div className="relative w-full sm:max-w-sm">
            <Search size={16} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={searchText}
              onChange={(event) => setSearchText(event.target.value)}
              placeholder="Search by name, email, or course"
              className="w-full rounded-xl border border-slate-200 py-2.5 pl-10 pr-3 text-sm outline-none transition focus:border-brand-500 focus:ring-4 focus:ring-brand-100"
            />
          </div>
        </div>
      </section>

      {isLoading ? (
        <section className="rounded-2xl border border-white/70 bg-white/90 p-8 text-center shadow-soft">
          <p className="text-sm font-medium text-slate-500">Loading students...</p>
        </section>
      ) : (
        <StudentTable
          students={filteredStudents}
          onEdit={(id) => navigate(`/students/${id}/edit`)}
          onDelete={handleDelete}
          deletingId={deletingId}
        />
      )}
    </div>
  );
}

export default DashboardPage;
