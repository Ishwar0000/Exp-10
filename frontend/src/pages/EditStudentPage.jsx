import { ArrowLeft } from "lucide-react";
import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import toast from "react-hot-toast";
import StudentForm from "../components/StudentForm";
import { getStudent, updateStudent } from "../services/studentApi";

function EditStudentPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [student, setStudent] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    const loadStudent = async () => {
      setIsLoading(true);
      try {
        const data = await getStudent(id);
        setStudent(data);
      } catch (error) {
        toast.error(error.response?.data?.message || "Failed to load student");
        navigate("/");
      } finally {
        setIsLoading(false);
      }
    };

    loadStudent();
  }, [id, navigate]);

  const handleUpdateStudent = async (payload) => {
    setIsSubmitting(true);
    try {
      await updateStudent(id, payload);
      toast.success("Student updated successfully");
      navigate("/");
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to update student");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="space-y-4">
      <div>
        <Link
          to="/"
          className="inline-flex items-center gap-2 rounded-lg px-1 py-1 text-sm font-semibold text-slate-600 transition hover:text-brand-600"
        >
          <ArrowLeft size={16} /> Back to Dashboard
        </Link>
      </div>

      {isLoading ? (
        <section className="rounded-2xl border border-white/70 bg-white/90 p-8 text-center shadow-soft">
          <p className="text-sm font-medium text-slate-500">Loading student details...</p>
        </section>
      ) : (
        <StudentForm
          initialValues={student}
          onSubmit={handleUpdateStudent}
          isSubmitting={isSubmitting}
          submitLabel="Update Student"
        />
      )}
    </div>
  );
}

export default EditStudentPage;
