import { createUnit } from "../actions";

export default function NewUnitPage() {
  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Add Unit</h1>

        <p className="text-muted-foreground">
          Create a new unit.
        </p>
      </div>

      <form action={createUnit} className="space-y-6 rounded-xl border p-6">

        <div>
          <label className="block mb-2 font-medium">
            Unit Name
          </label>

          <input
            name="name"
            className="w-full rounded-lg border p-3"
            placeholder="pcs"
            required
          />
        </div>

        <button
          type="submit"
          className="rounded-lg bg-black px-6 py-3 text-white"
        >
          Save Unit
        </button>

      </form>
    </div>
  );
}