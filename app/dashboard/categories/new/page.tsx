import { createCategory } from "../actions";

export default function NewCategoryPage() {
  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Add Category</h1>
        <p className="text-muted-foreground">
          Create a new inventory category.
        </p>
      </div>

      <form action={createCategory} className="space-y-6 rounded-xl border p-6">

        <div>
          <label className="block mb-2 font-medium">
            Category Name
          </label>

          <input
            name="name"
            className="w-full rounded-lg border p-3"
            placeholder="Electrical"
            required
          />
        </div>

        <button
          type="submit"
          className="rounded-lg bg-black px-6 py-3 text-white"
        >
          Save Category
        </button>

      </form>
    </div>
  );
}