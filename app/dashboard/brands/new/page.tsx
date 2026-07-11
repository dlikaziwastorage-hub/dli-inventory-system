import { createBrand } from "../actions";

export default function NewBrandPage() {
  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Add Brand</h1>

        <p className="text-muted-foreground">
          Create a new brand.
        </p>
      </div>

      <form action={createBrand} className="space-y-6 rounded-xl border p-6">

        <div>
          <label className="block mb-2 font-medium">
            Brand Name
          </label>

          <input
            name="name"
            className="w-full rounded-lg border p-3"
            placeholder="Bosch"
            required
          />
        </div>

        <button
          type="submit"
          className="rounded-lg bg-black px-6 py-3 text-white"
        >
          Save Brand
        </button>

      </form>
    </div>
  );
}