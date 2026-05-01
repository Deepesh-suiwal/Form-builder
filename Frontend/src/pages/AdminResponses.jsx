import { useEffect, useState } from "react";
import instance from "../axiosConfig";

export default function AdminResponses() {
  const [forms, setForms] = useState([]);
  const [responses, setResponses] = useState([]);
  const [selectedForm, setSelectedForm] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetchForms();
  }, []);

  const fetchForms = async () => {
    try {
      const res = await instance.get("/api/admin/forms/get-all"); // 🔥 better API
      setForms(res.data);
    } catch (err) {
      console.error("Error fetching forms:", err);
    }
  };

  const fetchResponses = async (formId) => {
    try {
      setLoading(true);
      const res = await instance.get(`/api/admin/forms/get-response/${formId}`);
      console.log(res.data);
      setResponses(res.data);
    } catch (err) {
      console.error("Error fetching responses:", err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-slate-50 px-4 py-8 text-slate-900 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-5xl">
        <div className="mb-8">
          <p className="text-sm font-medium uppercase tracking-wide text-indigo-600">
            Admin
          </p>
          <h1 className="mt-2 text-3xl font-bold text-slate-950">
            Responses
          </h1>
          <p className="mt-2 text-sm text-slate-600">
            Select a form to review submitted answers.
          </p>
        </div>

        <section className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
          <label className="block text-sm font-semibold text-slate-700">
            Form
          </label>
          <select
            className="mt-2 w-full rounded-lg border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-indigo-500 focus:ring-4 focus:ring-indigo-100"
            value={selectedForm}
            onChange={(e) => {
              const id = e.target.value;
              setSelectedForm(id);
              fetchResponses(id);
            }}
          >
            <option value="">Select Form</option>
            {forms.map((f) => (
              <option key={f._id} value={f._id}>
                {f.title}
              </option>
            ))}
          </select>
        </section>

        <div className="mt-8 flex items-center justify-between">
          <h2 className="text-xl font-bold text-slate-950">Responses</h2>
          {selectedForm && (
            <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-600">
              {responses.length} total
            </span>
          )}
        </div>

        {loading && (
          <div className="mt-4 rounded-xl border border-slate-200 bg-white px-6 py-8 text-center shadow-sm">
            <p className="text-sm font-medium text-slate-600">
              Loading responses...
            </p>
          </div>
        )}

        {!loading && !selectedForm && (
          <div className="mt-4 rounded-xl border border-dashed border-slate-300 bg-white px-6 py-10 text-center shadow-sm">
            <h3 className="text-lg font-semibold text-slate-900">
              Pick a form
            </h3>
            <p className="mt-2 text-sm text-slate-500">
              Responses will show here after you choose a form.
            </p>
          </div>
        )}

        {!loading && responses.length === 0 && selectedForm && (
          <div className="mt-4 rounded-xl border border-dashed border-slate-300 bg-white px-6 py-10 text-center shadow-sm">
            <h3 className="text-lg font-semibold text-slate-900">
              No responses yet
            </h3>
            <p className="mt-2 text-sm text-slate-500">
              Submitted answers for this form will appear here.
            </p>
          </div>
        )}

        <div className="mt-4 space-y-4">
          {responses.map((r) => (
            <article
              key={r._id}
              className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6"
            >
              <p className="text-xs font-medium uppercase tracking-wide text-slate-500">
                {new Date(r.createdAt).toLocaleString()}
              </p>

              <div className="mt-4 divide-y divide-slate-100">
                {Object.entries(r.answers || {}).map(([key, value]) => (
                  <div
                    key={key}
                    className="grid gap-1 py-3 text-sm sm:grid-cols-[220px_1fr] sm:gap-4"
                  >
                    <span className="font-semibold text-slate-700">{key}</span>
                    <span className="text-slate-600">
                      {Array.isArray(value) ? value.join(", ") : value}
                    </span>
                  </div>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </main>
  );
}
