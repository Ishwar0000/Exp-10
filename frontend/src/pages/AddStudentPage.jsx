import { ArrowLeft } from "lucide-react";
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import StudentForm from "../components/StudentForm";
import { createStudent } from "../services/studentApi";

function AddStudentPage() {
  const navigate = useNavigate();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleAddStudent = async (payload) => {
    setIsSubmitting(true);
    try {
      await createStudent(payload);
      toast.success("Student added successfully");
      navigate("/");
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to add student");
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
      <StudentForm onSubmit={handleAddStudent} isSubmitting={isSubmitting} submitLabel="Create Student" />
    </div>
  );
}

export default AddStudentPage;
