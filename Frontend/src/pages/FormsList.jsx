import { useEffect, useState } from "react";
import instance from "../axiosConfig";
import { useNavigate } from "react-router-dom";

export default function FormsList() {
  const [forms, setForms] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchForms = async () => {
      try {
        const res = await instance.get("/api/user/forms/get-all");
        setForms(res.data);
        console.log(res.data); // ✅ actual data
      } catch (error) {
        console.error("Error fetching forms:", error);
      }
    };

    fetchForms();
  }, []);

  return (
    <main className="min-h-screen bg-slate-50 px-4 py-8 text-slate-900 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-5xl">
        <div className="mb-8">
          <p className="text-sm font-medium uppercase tracking-wide text-indigo-600">
            Form Builder
          </p>
          <h1 className="mt-2 text-3xl font-bold text-slate-950">
            Choose Your Workspace
          </h1>
          <p className="mt-2 text-sm text-slate-600">
            User workspace is selected by default. Admins can sign in to manage
            forms and responses.
          </p>
        </div>

        <section className="mb-8 grid gap-4 md:grid-cols-4">
          <button
            type="button"
            className="rounded-xl border-2 border-indigo-500 bg-white p-6 text-left shadow-sm transition hover:-translate-y-0.5 hover:shadow-md focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2"
          >
            <span className="rounded-full bg-indigo-50 px-3 py-1 text-xs font-semibold text-indigo-700">
              Default
            </span>
            <h2 className="mt-4 text-xl font-bold text-slate-950">User</h2>
            <p className="mt-2 text-sm text-slate-600">
              Fill available forms and submit your response.
            </p>
          </button>

          <button
            type="button"
            onClick={() => navigate("/admin/forms")}
            className="rounded-xl border border-slate-200 bg-white p-6 text-left shadow-sm transition hover:-translate-y-0.5 hover:border-indigo-200 hover:shadow-md focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2"
          >
            <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-600">
              Login required
            </span>
            <h2 className="mt-4 text-xl font-bold text-slate-950">Admin</h2>
            <p className="mt-2 text-sm text-slate-600">
              Sign in to create forms, update fields, and review responses.
            </p>
          </button>
        </section>

        <div className="mb-5 flex items-center justify-between gap-4">
          <div>
            <h2 className="text-2xl font-bold text-slate-950">
              Available Forms
            </h2>
            <p className="mt-1 text-sm text-slate-600">
              Choose a form below and submit your response.
            </p>
          </div>
          <span className="rounded-full bg-indigo-50 px-3 py-1 text-xs font-semibold text-indigo-700">
            User
          </span>
        </div>

        {forms.length === 0 ? (
          <div className="rounded-xl border border-dashed border-slate-300 bg-white px-6 py-12 text-center shadow-sm">
            <h2 className="text-lg font-semibold text-slate-900">
              No forms available
            </h2>
            <p className="mt-2 text-sm text-slate-500">
              New forms will appear here when they are created.
            </p>
          </div>
        ) : (
          <div className="grid gap-4 md:grid-cols-2">
            {forms.map((form) => (
              <article
                key={form._id}
                className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:border-indigo-200 hover:shadow-md"
              >
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h2 className="text-lg font-semibold text-slate-950">
                      {form.title}
                    </h2>
                    <p className="mt-1 text-sm text-slate-500">
                      {form.fields.length} fields
                    </p>
                  </div>
                  <span className="rounded-full bg-indigo-50 px-3 py-1 text-xs font-semibold text-indigo-700">
                    Ready
                  </span>
                </div>

                <button
                  onClick={() => navigate(`/user-forms/${form._id}`)}
                  className="mt-6 inline-flex w-full items-center justify-center rounded-lg bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2"
                >
                  Fill Form
                </button>
              </article>
            ))}
          </div>
        )}
      </div>
    </main>
  );
}
