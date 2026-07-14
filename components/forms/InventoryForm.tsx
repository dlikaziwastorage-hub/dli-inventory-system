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
  itemClass: string;
  openingStock: number;
  minimumStock: number;
  maximumStock: number | null;
  costPrice: number;
  sellingPrice: number;
  shelf: string | null;
  box: string | null;
  barcode: string | null;
  qrCode: string | null;
  notes: string | null;
  categoryId: string | null;
  unitId: string | null;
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
            <label className="block mb-2 font-medium">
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
            <label className="block mb-2 font-medium">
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
            <label className="block mb-2 font-medium">
              Sorani Name
            </label>

            <input
              name="soraniName"
              defaultValue={item?.soraniName ?? ""}
              className="w-full rounded-lg border p-3"
            />
          </div>

          <div>
            <label className="block mb-2 font-medium">
              Item Class
            </label>

            <select
              name="itemClass"
              defaultValue={item?.itemClass ?? "INVENTORY"}
              className="w-full rounded-lg border p-3"
            >
              <option value="INVENTORY">Inventory</option>
              <option value="OFFICE_ASSET">Office Asset</option>
              <option value="EQUIPMENT">Equipment</option>
            </select>
          </div>

          <div>
            <label className="block mb-2 font-medium">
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
            <label className="block mb-2 font-medium">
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
            <label className="block mb-2 font-medium">
              Opening Stock
            </label>

            <input
              type="number"
              name="openingStock"
              defaultValue={item?.openingStock ?? 0}
              className="w-full rounded-lg border p-3"
            />
          </div>

          <div>
            <label className="block mb-2 font-medium">
              Minimum Stock
            </label>

            <input
              type="number"
              name="minimumStock"
              defaultValue={item?.minimumStock ?? 0}
              className="w-full rounded-lg border p-3"
            />
          </div>

          <div>
            <label className="block mb-2 font-medium">
              Maximum Stock
            </label>

            <input
              type="number"
              name="maximumStock"
              defaultValue={item?.maximumStock ?? ""}
              className="w-full rounded-lg border p-3"
            />
          </div>

          <div>
            <label className="block mb-2 font-medium">
              Cost Price
            </label>

            <input
              type="number"
              step="0.01"
              name="costPrice"
              defaultValue={item?.costPrice ?? 0}
              className="w-full rounded-lg border p-3"
            />
          </div>

          <div>
            <label className="block mb-2 font-medium">
              Selling Price
            </label>

            <input
              type="number"
              step="0.01"
              name="sellingPrice"
              defaultValue={item?.sellingPrice ?? 0}
              className="w-full rounded-lg border p-3"
            />
          </div>

          <div>
            <label className="block mb-2 font-medium">
              Shelf
            </label>

            <input
              name="shelf"
              defaultValue={item?.shelf ?? ""}
              className="w-full rounded-lg border p-3"
            />
          </div>

          <div>
            <label className="block mb-2 font-medium">
              Box
            </label>

            <input
              name="box"
              defaultValue={item?.box ?? ""}
              className="w-full rounded-lg border p-3"
            />
          </div>

          <div>
            <label className="block mb-2 font-medium">
              Barcode
            </label>

            <input
              name="barcode"
              defaultValue={item?.barcode ?? ""}
              className="w-full rounded-lg border p-3"
            />
          </div>

          <div>
            <label className="block mb-2 font-medium">
              QR Code
            </label>

            <input
              name="qrCode"
              defaultValue={item?.qrCode ?? ""}
              className="w-full rounded-lg border p-3"
            />
          </div>

        </div>

        <div>
          <label className="block mb-2 font-medium">
            Notes
          </label>

          <textarea
            name="notes"
            rows={4}
            defaultValue={item?.notes ?? ""}
            className="w-full rounded-lg border p-3"
          />
        </div>

        <button
          type="submit"
          className="rounded-lg bg-black px-6 py-3 text-white"
        >
          {item ? "Update Item" : "Save Item"}
        </button>

      </form>
    </FormCard>
  );
}