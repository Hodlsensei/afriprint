-- CreateEnum
CREATE TYPE "ProductStatus" AS ENUM ('AVAILABLE', 'COMING_SOON', 'OUT_OF_STOCK');

-- AlterTable
ALTER TABLE "Product" ADD COLUMN "status" "ProductStatus" NOT NULL DEFAULT 'AVAILABLE',
ADD COLUMN "weightGrams" INTEGER NOT NULL DEFAULT 500;

-- AlterTable
ALTER TABLE "ProductVariant" ADD COLUMN "colorHex" TEXT;

-- AlterTable
ALTER TABLE "Order" ADD COLUMN "deliveryEta" TEXT,
ADD COLUMN "shippingSource" TEXT,
ADD COLUMN "shipmentError" TEXT;
