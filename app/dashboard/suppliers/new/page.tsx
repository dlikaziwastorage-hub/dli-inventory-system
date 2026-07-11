import { createSupplier } from "../actions";

export default function NewSupplierPage() {
  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <div>
        <h1 className="text-3xl font-bold">
          Add Supplier
        </h1>

        <p className="text-muted-foreground">
          Create a new supplier.
        </p>
      </div>

      <form
        action={createSupplier}
        className="space-y-6 rounded-xl border p-6"
      >
        <div>
          <label className="block mb-2 font-medium">
            Supplier Name
          </label>

          <input
            name="name"
            className="w-full rounded-lg border p-3"
            placeholder="ABC Trading"
            required
          />
        </div>

        <button
          type="submit"
          className="rounded-lg bg-black px-6 py-3 text-white"
        >
          Save Supplier
        </button>
      </form>
    </div>
  );
}