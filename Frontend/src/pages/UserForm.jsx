import { useEffect, useState } from "react";
import instance from "../axiosConfig";
import { useParams } from "react-router-dom";
import { useNavigate } from "react-router-dom";
export default function UserForm() {
  const { id } = useParams();
  const [form, setForm] = useState(null);
  const [answers, setAnswers] = useState({});
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchForm = async () => {
      try {
        const res = await instance.get(`/api/user/forms/get/${id}`);
        setForm(res.data);
      } catch (error) {
        console.error("Error fetching form:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchForm();
  }, [id]);

  const submitForm = async () => {
    try {
      await instance.post(`/api/user/forms/submit/${id}`, {
        formId: id,
        answers,
      });
      alert("Submitted");
      navigate("/");

    } catch (error) {
      console.error("Submit error:", error);
    }
  };

  if (loading)
    return (
      <main className="flex min-h-screen items-center justify-center bg-slate-50 px-4 text-slate-900">
        <div className="rounded-xl border border-slate-200 bg-white px-8 py-6 text-center shadow-sm">
          <p className="text-sm font-medium text-slate-600">Loading...</p>
        </div>
      </main>
    );
  if (!form)
    return (
      <main className="flex min-h-screen items-center justify-center bg-slate-50 px-4 text-slate-900">
        <div className="rounded-xl border border-dashed border-slate-300 bg-white px-8 py-8 text-center shadow-sm">
          <h1 className="text-lg font-semibold text-slate-950">
            No form found
          </h1>
        </div>
      </main>
    );

  return (
    <main className="min-h-screen bg-slate-50 px-4 py-8 text-slate-900 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-3xl">
        <div className="mb-8 rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
          <p className="text-sm font-medium uppercase tracking-wide text-indigo-600">
            Form
          </p>
          <h1 className="mt-2 text-3xl font-bold text-slate-950">
            {form.title}
          </h1>
          <p className="mt-2 text-sm text-slate-600">
            Complete all relevant fields and submit your response.
          </p>
        </div>

        <section className="space-y-4">
          {form.fields.map((f, i) => (
            <div
              key={i}
              className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6"
            >
              <label className="block text-sm font-semibold text-slate-800">
                {f.label}
              </label>

              {f.type === "text" && (
                <input
                  className="mt-3 w-full rounded-lg border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-100"
                  onChange={(e) =>
                    setAnswers({ ...answers, [f.label]: e.target.value })
                  }
                />
              )}

              {f.type === "dropdown" && (
                <select
                  className="mt-3 w-full rounded-lg border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-indigo-500 focus:ring-4 focus:ring-indigo-100"
                  onChange={(e) =>
                    setAnswers({ ...answers, [f.label]: e.target.value })
                  }
                >
                  <option value="">Select</option>
                  {f.options.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>
              )}

              {f.type === "radio" && (
                <div className="mt-3 space-y-2">
                  {f.options.map((opt) => (
                    <label
                      key={opt}
                      className="flex cursor-pointer items-center gap-3 rounded-lg border border-slate-200 px-4 py-3 text-sm text-slate-700 transition hover:border-indigo-200 hover:bg-indigo-50"
                    >
                      <input
                        className="h-4 w-4 border-slate-300 text-indigo-600 focus:ring-indigo-500"
                        type="radio"
                        name={f.label}
                        value={opt}
                        onChange={(e) =>
                          setAnswers({ ...answers, [f.label]: e.target.value })
                        }
                      />
                      <span>{opt}</span>
                    </label>
                  ))}
                </div>
              )}

              {f.type === "checkbox" && (
                <div className="mt-3 space-y-2">
                  {f.options.map((opt) => (
                    <label
                      key={opt}
                      className="flex cursor-pointer items-center gap-3 rounded-lg border border-slate-200 px-4 py-3 text-sm text-slate-700 transition hover:border-indigo-200 hover:bg-indigo-50"
                    >
                      <input
                        className="h-4 w-4 rounded border-slate-300 text-indigo-600 focus:ring-indigo-500"
                        type="checkbox"
                        value={opt}
                        onChange={(e) => {
                          const prev = answers[f.label] || [];

                          if (e.target.checked) {
                            setAnswers({
                              ...answers,
                              [f.label]: [...prev, opt],
                            });
                          } else {
                            setAnswers({
                              ...answers,
                              [f.label]: prev.filter((item) => item !== opt),
                            });
                          }
                        }}
                      />
                      <span>{opt}</span>
                    </label>
                  ))}
                </div>
              )}
            </div>
          ))}
        </section>

        <div className="mt-8 flex justify-end">
          <button
            onClick={submitForm}
            className="inline-flex items-center justify-center rounded-lg bg-indigo-600 px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2"
          >
            Submit
          </button>
        </div>
      </div>
    </main>
  );
}
