import { useState } from "react";
import instance from "../axiosConfig.js";
import { useNavigate } from "react-router-dom";
export default function AdminCreate() {
  const [title, setTitle] = useState("");
  const [fields, setFields] = useState([]);
  const navigate = useNavigate();

  const addField = () => {
    setFields([...fields, { label: "", type: "text", options: [] }]);
  };

  const updateField = (i, key, value) => {
    const newFields = [...fields];
    newFields[i][key] = value;
    setFields(newFields);
  };

  const createForm = async () => {
    const response = await instance.post("/api/admin/forms/create", {
      title,
      fields,
    });
    navigate("/admin/forms");

    // alert("Form Created");
  };

  return (
    <main className="min-h-screen bg-slate-50 px-4 py-8 text-slate-900 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-4xl">
        <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-sm font-medium uppercase tracking-wide text-indigo-600">
              Admin
            </p>
            <h1 className="mt-2 text-3xl font-bold text-slate-950">
              Create Form
            </h1>
            <p className="mt-2 max-w-2xl text-sm text-slate-600">
              Build a clean form by adding fields and choosing the input type.
            </p>
          </div>

          <button
            onClick={addField}
            className="inline-flex items-center justify-center rounded-lg bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2"
          >
            Add Field
          </button>
        </div>

        <section className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
          <label className="block text-sm font-semibold text-slate-700">
            Form Title
          </label>
          <input
            className="mt-2 w-full rounded-lg border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-100"
            placeholder="Enter form title"
            onChange={(e) => setTitle(e.target.value)}
          />
        </section>

        <div className="mt-6 space-y-4">
          {fields.length === 0 && (
            <div className="rounded-xl border border-dashed border-slate-300 bg-white px-6 py-10 text-center shadow-sm">
              <h2 className="text-lg font-semibold text-slate-900">
                No fields added yet
              </h2>
              <p className="mt-2 text-sm text-slate-500">
                Add your first field to start building this form.
              </p>
            </div>
          )}

          {fields.map((f, i) => (
            <div
              key={i}
              className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm transition hover:border-indigo-200 sm:p-6"
            >
              <div className="mb-4 flex items-center justify-between gap-4">
                <h2 className="text-base font-semibold text-slate-950">
                  Field {i + 1}
                </h2>
                <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-medium capitalize text-slate-600">
                  {f.type}
                </span>
              </div>

              <div className="grid gap-4 md:grid-cols-2">
                <div>
                  <label className="block text-sm font-medium text-slate-700">
                    Label
                  </label>
                  <input
                    className="mt-2 w-full rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-100"
                    placeholder="Question label"
                    onChange={(e) => updateField(i, "label", e.target.value)}
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-700">
                    Field Type
                  </label>
                  <select
                    className="mt-2 w-full rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm text-slate-900 outline-none transition focus:border-indigo-500 focus:ring-4 focus:ring-indigo-100"
                    value={f.type}
                    onChange={(e) => updateField(i, "type", e.target.value)}
                  >
                    <option value="text">Text</option>
                    <option value="dropdown">Dropdown</option>
                    <option value="radio">Radio</option>
                    <option value="checkbox">Checkbox</option>
                  </select>
                </div>
              </div>

              {f.type !== "text" && (
                <div className="mt-4">
                  <label className="block text-sm font-medium text-slate-700">
                    Options
                  </label>
                  <input
                    className="mt-2 w-full rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-100"
                    placeholder="Option one, option two, option three"
                    onChange={(e) =>
                      updateField(i, "options", e.target.value.split(","))
                    }
                  />
                </div>
              )}
            </div>
          ))}
        </div>

        <div className="mt-8 flex justify-end">
          <button
            onClick={createForm}
            className="inline-flex items-center justify-center rounded-lg bg-slate-950 px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-slate-800 focus:outline-none focus:ring-2 focus:ring-slate-900 focus:ring-offset-2"
          >
            Save Form
          </button>
        </div>
      </div>
    </main>
  );
}
