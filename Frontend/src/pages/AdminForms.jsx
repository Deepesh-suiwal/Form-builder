import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import instance from "../axiosConfig";

export default function AdminForms() {
  const [forms, setForms] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [deletingId, setDeletingId] = useState("");
  const navigate = useNavigate();

  const fetchForms = async () => {
    try {
      setError("");
      setLoading(true);
      const res = await instance.get("/api/admin/forms/get-all");
      setForms(res.data);
    } catch (err) {
      console.error("Error fetching forms:", err);
      setError("Could not load forms. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchForms();
  }, []);

  const handleDelete = async (id) => {
    const confirmDelete = window.confirm("Delete this form?");
    if (!confirmDelete) return;

    try {
      setDeletingId(id);
      const res = await instance.delete(`/api/admin/forms/delete-form/${id}`);
      setForms((prev) => prev.filter((form) => form._id !== id));
    } catch (err) {
      console.error("Error deleting form:", err);
      alert("Could not delete this form.");
    } finally {
      setDeletingId("");
    }
  };

  return (
    <main className="min-h-screen bg-slate-50 px-4 py-8 text-slate-900 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-sm font-medium uppercase tracking-wide text-indigo-600">
              Admin
            </p>
            <h1 className="mt-2 text-3xl font-bold text-slate-950">
              Manage Forms
            </h1>
            <p className="mt-2 max-w-2xl text-sm text-slate-600">
              Review created forms, edit their fields, or remove forms that are
              no longer needed.
            </p>
          </div>

          <button
            onClick={() => navigate("/admin/create")}
            className="inline-flex items-center justify-center rounded-lg bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2"
          >
            Create Form
          </button>

          
        </div>
           <button
            onClick={() => navigate("/admin/responses")}
            className="inline-flex items-center justify-center rounded-lg bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 mb-3"
          >
            View Responses
          </button>

        <section className="grid gap-4 sm:grid-cols-3">
          <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
            <p className="text-sm font-medium text-slate-500">Total forms</p>
            <p className="mt-2 text-3xl font-bold text-slate-950">
              {forms.length}
            </p>
          </div>
          <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
            <p className="text-sm font-medium text-slate-500">Total fields</p>
            <p className="mt-2 text-3xl font-bold text-slate-950">
              {forms.reduce((total, form) => total + form.fields.length, 0)}
            </p>
          </div>
          <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
            <p className="text-sm font-medium text-slate-500">Average fields</p>
            <p className="mt-2 text-3xl font-bold text-slate-950">
              {forms.length
                ? Math.round(
                    forms.reduce(
                      (total, form) => total + form.fields.length,
                      0,
                    ) / forms.length,
                  )
                : 0}
            </p>
          </div>
        </section>

        {error && (
          <div className="mt-6 rounded-xl border border-red-200 bg-red-50 px-5 py-4 text-sm font-medium text-red-700">
            {error}
          </div>
        )}

        {loading && (
          <div className="mt-6 grid gap-4 md:grid-cols-2">
            {[1, 2, 3, 4].map((item) => (
              <div
                key={item}
                className="h-40 animate-pulse rounded-xl border border-slate-200 bg-white p-5 shadow-sm"
              >
                <div className="h-4 w-20 rounded bg-slate-200" />
                <div className="mt-6 h-6 w-2/3 rounded bg-slate-200" />
                <div className="mt-4 h-4 w-1/3 rounded bg-slate-100" />
              </div>
            ))}
          </div>
        )}

        {!loading && forms.length === 0 && (
          <div className="mt-6 rounded-xl border border-dashed border-slate-300 bg-white px-6 py-12 text-center shadow-sm">
            <h2 className="text-lg font-semibold text-slate-900">
              No forms created yet
            </h2>
            <p className="mt-2 text-sm text-slate-500">
              Create your first form to start collecting responses.
            </p>
            <button
              onClick={() => navigate("/admin/create")}
              className="mt-6 inline-flex items-center justify-center rounded-lg bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2"
            >
              Create Form
            </button>
          </div>
        )}

        {!loading && forms.length > 0 && (
          <div className="mt-6 grid gap-4 md:grid-cols-2">
            {forms.map((form) => (
              <article
                key={form._id}
                className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:border-indigo-200 hover:shadow-md sm:p-6"
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="min-w-0">
                    <span className="rounded-full bg-indigo-50 px-3 py-1 text-xs font-semibold text-indigo-700">
                      {form.fields.length} fields
                    </span>
                    <h2 className="mt-4 truncate text-xl font-bold text-slate-950">
                      {form.title || "Untitled form"}
                    </h2>
                    <p className="mt-2 text-sm text-slate-500">
                      Update the form structure or review this form in your
                      admin workspace.
                    </p>
                  </div>
                </div>

                <div className="mt-5 flex flex-wrap gap-2">
                  <button
                    onClick={() => navigate(`/admin/update/${form._id}`)}
                    className="inline-flex flex-1 items-center justify-center rounded-lg bg-slate-950 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-slate-800 focus:outline-none focus:ring-2 focus:ring-slate-900 focus:ring-offset-2 sm:flex-none"
                  >
                    Update
                  </button>
                  <button
                    onClick={() => handleDelete(form._id)}
                    disabled={deletingId === form._id}
                    className="inline-flex flex-1 items-center justify-center rounded-lg border border-red-200 bg-white px-4 py-2.5 text-sm font-semibold text-red-600 transition hover:bg-red-50 focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-60 sm:flex-none"
                  >
                    {deletingId === form._id ? "Deleting..." : "Delete"}
                  </button>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </main>
  );
}
