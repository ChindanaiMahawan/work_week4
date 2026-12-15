/*
  Warnings:

  - A unique constraint covering the columns `[sku]` on the table `menus` will be added. If there are existing duplicate values, this will fail.

*/
-- AlterTable
ALTER TABLE `menus` ADD COLUMN `sku` VARCHAR(20) NULL;

-- CreateIndex
CREATE UNIQUE INDEX `menus_sku_key` ON `menus`(`sku`);
