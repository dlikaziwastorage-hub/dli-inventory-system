import FormCard from "@/components/cards/FormCard";

interface Category {
  id: string;
  name: string;
}

interface Unit {
  id: string;
  name: string;
}

interface InventoryItem {
  id: string;
  itemCode: string;
  name: string;
  soraniName: string | null;
  categoryId: string | null;
  unitId: string | null;
  unitPrice: any;
}

interface InventoryFormProps {
  action: (formData: FormData) => void | Promise<void>;

  categories: Category[];

  units: Unit[];

  item?: InventoryItem;
}

export default function InventoryForm({
  action,
  categories,
  units,
  item,
}: InventoryFormProps) {
  return (
    <FormCard>
      <form action={action} className="space-y-6">

        {item && (
          <input
            type="hidden"
            name="id"
            defaultValue={item.id}
          />
        )}

        <div className="grid grid-cols-2 gap-6">

          <div>
            <label className="mb-2 block font-medium">
              Item Code
            </label>

            <input
              name="itemCode"
              defaultValue={item?.itemCode}
              className="w-full rounded-lg border p-3"
              required
            />
          </div>

          <div>
            <label className="mb-2 block font-medium">
              Item Name
            </label>

            <input
              name="name"
              defaultValue={item?.name}
              className="w-full rounded-lg border p-3"
              required
            />
          </div>

          <div>
            <label className="mb-2 block font-medium">
              Sorani Name
            </label>

            <input
              name="soraniName"
              defaultValue={item?.soraniName ?? ""}
              className="w-full rounded-lg border p-3"
            />
          </div>

          <div>
            <label className="mb-2 block font-medium">
              Category
            </label>

            <select
              name="categoryId"
              defaultValue={item?.categoryId ?? ""}
              className="w-full rounded-lg border p-3"
            >
              <option value="">Select Category</option>

              {categories.map((category) => (
                <option
                  key={category.id}
                  value={category.id}
                >
                  {category.name}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="mb-2 block font-medium">
              Unit
            </label>

            <select
              name="unitId"
              defaultValue={item?.unitId ?? ""}
              className="w-full rounded-lg border p-3"
            >
              <option value="">Select Unit</option>

              {units.map((unit) => (
                <option
                  key={unit.id}
                  value={unit.id}
                >
                  {unit.name}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="mb-2 block font-medium">
              Unit Price
            </label>

            <input
              name="unitPrice"
              type="number"
              step="0.01"
              defaultValue={item?.unitPrice?.toString()}
              className="w-full rounded-lg border p-3"
              required
            />
          </div>

        </div>

        <button
          className="rounded-lg bg-black px-6 py-3 text-white"
        >
          {item ? "Update Item" : "Save Item"}
        </button>

      </form>
    </FormCard>
  );
}