/*
  Warnings:

  - You are about to drop the column `unitPrice` on the `InventoryItem` table. All the data in the column will be lost.
  - A unique constraint covering the columns `[barcode]` on the table `InventoryItem` will be added. If there are existing duplicate values, this will fail.
  - A unique constraint covering the columns `[qrCode]` on the table `InventoryItem` will be added. If there are existing duplicate values, this will fail.

*/
-- AlterTable
ALTER TABLE "public"."InventoryItem" DROP COLUMN "unitPrice",
ADD COLUMN     "costPrice" DECIMAL(12,2) NOT NULL DEFAULT 0,
ADD COLUMN     "isActive" BOOLEAN NOT NULL DEFAULT true,
ADD COLUMN     "maximumStock" INTEGER,
ADD COLUMN     "minimumStock" INTEGER NOT NULL DEFAULT 0,
ADD COLUMN     "sellingPrice" DECIMAL(12,2) NOT NULL DEFAULT 0;

-- AlterTable
ALTER TABLE "public"."Transaction" ADD COLUMN     "userId" TEXT;

-- CreateIndex
CREATE UNIQUE INDEX "InventoryItem_barcode_key" ON "public"."InventoryItem"("barcode");

-- CreateIndex
CREATE UNIQUE INDEX "InventoryItem_qrCode_key" ON "public"."InventoryItem"("qrCode");

-- CreateIndex
CREATE INDEX "InventoryItem_itemCode_idx" ON "public"."InventoryItem"("itemCode");

-- CreateIndex
CREATE INDEX "InventoryItem_barcode_idx" ON "public"."InventoryItem"("barcode");

-- CreateIndex
CREATE INDEX "InventoryItem_name_idx" ON "public"."InventoryItem"("name");

-- AddForeignKey
ALTER TABLE "public"."Transaction" ADD CONSTRAINT "Transaction_userId_fkey" FOREIGN KEY ("userId") REFERENCES "public"."User"("id") ON DELETE SET NULL ON UPDATE CASCADE;
