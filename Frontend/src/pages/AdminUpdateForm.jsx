import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import instance from "../axiosConfig";

export default function AdminUpdateForm() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [title, setTitle] = useState("");
  const [fields, setFields] = useState([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  const [isDeleted, setIsDeleted] = useState(false);

  useEffect(() => {
    const fetchForm = async () => {
      try {
        setError("");
        setLoading(true);
        const res = await instance.get(`/api/admin/forms/get/${id}`);
        setTitle(res.data.title || "");
        // setFields(res.data.fields || []);
        setFields(
          (res.data.fields || []).map((f) => ({
            ...f,
            options: Array.isArray(f.options) ? f.options : [],
            optionsText: Array.isArray(f.options) ? f.options.join(", ") : "",
          })),
        );
        setIsDeleted(res.data.isDeleted || false);
      } catch (err) {
        console.error("Error loading form:", err);
        setError("Could not load this form. Please go back and try again.");
      } finally {
        setLoading(false);
      }
    };

    fetchForm();
  }, [id]);

  //   const updateField = (index, key, value) => {
  //     setFields((currentFields) =>
  //       currentFields.map((field, fieldIndex) =>
  //         fieldIndex === index ? { ...field, [key]: value } : field,
  //       ),
  //     );
  //   };

  const updateField = (index, key, value) => {
    setFields((currentFields) =>
      currentFields.map((field, fieldIndex) =>
        fieldIndex === index
          ? {
              ...field,
              [key]:
                key === "options" ? (Array.isArray(value) ? value : []) : value,
            }
          : field,
      ),
    );
  };

  const addField = () => {
    setFields((currentFields) => [
      ...currentFields,
      { label: "", type: "text", options: [], optionsText: "" },
    ]);
  };

  const removeField = (index) => {
    const fieldName = fields[index]?.label || `Field ${index + 1}`;
    const confirmDelete = window.confirm(
      `Remove "${fieldName}" from this form?`,
    );

    if (!confirmDelete) return;

    setFields((currentFields) =>
      currentFields.filter((_, fieldIndex) => fieldIndex !== index),
    );
  };

  const updateForm = async () => {
    try {
      setSaving(true);
      const sanitizedFields = fields.map(({ optionsText, ...field }) => {
        const fieldType = field.type || "text";

        return {
          ...field,
          options:
            fieldType === "text"
              ? []
              : (optionsText || "")
                  .split(",")
                  .map((option) => option.trim())
                  .filter(Boolean),
        };
      });

      await instance.put(`/api/admin/forms/update-form/${id}`, {
        title,
        fields: sanitizedFields,
        isDeleted, // 🔥 ADD THIS
      });

      navigate("/admin/forms");
    } catch (err) {
      console.error("Error updating form:", err);
      alert("Could not update this form.");
    } finally {
      setSaving(false);
    }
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
              Update Form
            </h1>
            <p className="mt-2 max-w-2xl text-sm text-slate-600">
              Adjust the form title, labels, field types, and options before
              publishing the next version.
            </p>
          </div>

          <button
            onClick={() => navigate("/admin/forms")}
            className="inline-flex items-center justify-center rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 shadow-sm transition hover:bg-slate-50 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2"
          >
            Back to Forms
          </button>
        </div>

        {error && (
          <div className="rounded-xl border border-red-200 bg-red-50 px-5 py-4 text-sm font-medium text-red-700">
            {error}
          </div>
        )}

        {loading && (
          <div className="space-y-4">
            <div className="h-32 animate-pulse rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
              <div className="h-4 w-24 rounded bg-slate-200" />
              <div className="mt-6 h-11 w-full rounded bg-slate-100" />
            </div>
            {[1, 2, 3].map((item) => (
              <div
                key={item}
                className="h-36 animate-pulse rounded-xl border border-slate-200 bg-white p-5 shadow-sm"
              >
                <div className="h-5 w-28 rounded bg-slate-200" />
                <div className="mt-6 grid gap-4 md:grid-cols-2">
                  <div className="h-10 rounded bg-slate-100" />
                  <div className="h-10 rounded bg-slate-100" />
                </div>
              </div>
            ))}
          </div>
        )}

        {!loading && !error && (
          <>
            <section className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
              <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                <div>
                  <label className="block text-sm font-semibold text-slate-700">
                    Form Title
                  </label>
                  <p className="mt-1 text-sm text-slate-500">
                    This is the name users see before opening the form.
                  </p>
                </div>
                <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-600">
                  {fields.length} fields
                </span>
              </div>

              <input
                className="mt-4 w-full rounded-lg border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-100"
                value={title}
                placeholder="Enter form title"
                onChange={(e) => setTitle(e.target.value)}
              />
              <div className="mt-4 flex items-center gap-3">
                <input
                  type="checkbox"
                  checked={isDeleted}
                  onChange={(e) => setIsDeleted(e.target.checked)}
                  className="h-4 w-4 cursor-pointer"
                />
                <label className="text-sm font-medium text-red-600">
                  Mark this form as deleted (Soft Delete)
                </label>
              </div>
            </section>

            <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h2 className="text-xl font-bold text-slate-950">Fields</h2>
                <p className="mt-1 text-sm text-slate-500">
                  Add new questions or remove fields that no longer belong in
                  this form.
                </p>
              </div>

              <button
                onClick={addField}
                className="inline-flex items-center justify-center rounded-lg bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2"
              >
                Add Field
              </button>
            </div>

            <div className="mt-4 space-y-4">
              {fields.length === 0 && (
                <div className="rounded-xl border border-dashed border-slate-300 bg-white px-6 py-10 text-center shadow-sm">
                  <h2 className="text-lg font-semibold text-slate-900">
                    No fields in this form
                  </h2>
                  <p className="mt-2 text-sm text-slate-500">
                    Add your first field here, then save the form.
                  </p>
                  <button
                    onClick={addField}
                    className="mt-6 inline-flex items-center justify-center rounded-lg bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2"
                  >
                    Add Field
                  </button>
                </div>
              )}

              {fields.map((field, index) => (
                <article
                  key={index}
                  className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm transition hover:border-indigo-200 sm:p-6"
                >
                  <div className="mb-4 flex items-center justify-between gap-4">
                    <div className="min-w-0">
                      <p className="text-xs font-medium uppercase tracking-wide text-slate-500">
                        Field {index + 1}
                      </p>
                      <h2 className="mt-1 truncate text-lg font-semibold text-slate-950">
                        {field.label || "Untitled field"}
                      </h2>
                    </div>
                    <div className="flex shrink-0 items-center gap-2">
                      <span className="rounded-full bg-indigo-50 px-3 py-1 text-xs font-semibold capitalize text-indigo-700">
                        {field.type || "text"}
                      </span>
                      <button
                        type="button"
                        onClick={() => removeField(index)}
                        className="inline-flex items-center justify-center rounded-lg border border-red-200 bg-white px-3 py-1.5 text-xs font-semibold text-red-600 transition hover:bg-red-50 focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-2"
                      >
                        Remove
                      </button>
                    </div>
                  </div>

                  <div className="grid gap-4 md:grid-cols-2">
                    <div>
                      <label className="block text-sm font-medium text-slate-700">
                        Label
                      </label>
                      <input
                        className="mt-2 w-full rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-100"
                        value={field.label || ""}
                        placeholder="Question label"
                        onChange={(e) =>
                          updateField(index, "label", e.target.value)
                        }
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-slate-700">
                        Field Type
                      </label>
                      <select
                        className="mt-2 w-full rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm text-slate-900 outline-none transition focus:border-indigo-500 focus:ring-4 focus:ring-indigo-100"
                        value={field.type || "text"}
                        onChange={(e) => {
                          const nextType = e.target.value;
                          updateField(index, "type", nextType);

                          if (nextType === "text") {
                            updateField(index, "options", []);
                            updateField(index, "optionsText", "");
                          } else if (!Array.isArray(field.options)) {
                            updateField(index, "options", []);
                          }
                        }}
                      >
                        <option value="text">Text</option>
                        <option value="dropdown">Dropdown</option>
                        <option value="radio">Radio</option>
                        <option value="checkbox">Checkbox</option>
                      </select>
                    </div>
                  </div>

                  {(field.type || "text") !== "text" && (
                    <div className="mt-4">
                      <label className="block text-sm font-medium text-slate-700">
                        Options
                      </label>
                      <input
                        className="mt-2 w-full rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-100"
                        value={field.optionsText || ""}
                        placeholder="Option one, option two, option three"
                        onChange={(e) =>
                          updateField(
                            index,
                            "optionsText",
                            e.target.value,
                          )
                        }
                      />
                    </div>
                  )}
                </article>
              ))}
            </div>

            <div className="mt-8 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
              <button
                onClick={() => navigate("/admin/forms")}
                className="inline-flex items-center justify-center rounded-lg border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-700 shadow-sm transition hover:bg-slate-50 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2"
              >
                Cancel
              </button>
              <button
                onClick={updateForm}
                disabled={saving}
                className="inline-flex items-center justify-center rounded-lg bg-slate-950 px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-slate-800 focus:outline-none focus:ring-2 focus:ring-slate-900 focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-70"
              >
                {saving ? "Saving..." : "Save Changes"}
              </button>
            </div>
          </>
        )}
      </div>
    </main>
  );
}
