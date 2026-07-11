import { createProject } from "../actions";

export default function NewProjectPage() {
  return (
    <div className="max-w-2xl mx-auto space-y-6">

      <div>
        <h1 className="text-3xl font-bold">
          Add Project
        </h1>

        <p className="text-muted-foreground">
          Create a construction project.
        </p>
      </div>

      <form
        action={createProject}
        className="space-y-6 rounded-xl border p-6"
      >

        <div>
          <label className="block mb-2 font-medium">
            Project Code
          </label>

          <input
            name="code"
            className="w-full rounded-lg border p-3"
            placeholder="PRJ-001"
            required
          />
        </div>

        <div>
          <label className="block mb-2 font-medium">
            Project Name
          </label>

          <input
            name="name"
            className="w-full rounded-lg border p-3"
            placeholder="Villa A"
            required
          />
        </div>

        <button
          type="submit"
          className="rounded-lg bg-black px-6 py-3 text-white"
        >
          Save Project
        </button>

      </form>

    </div>
  );
}