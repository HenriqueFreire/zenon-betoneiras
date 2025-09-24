/*
  Warnings:

  - You are about to drop the column `delivery_address` on the `rentals` table. All the data in the column will be lost.
  - Added the required column `address_id` to the `rentals` table without a default value. This is not possible if the table is not empty.

*/
-- CreateTable
CREATE TABLE "addresses" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "street" TEXT NOT NULL,
    "number" TEXT NOT NULL,
    "complement" TEXT,
    "neighborhood" TEXT NOT NULL,
    "city" TEXT NOT NULL,
    "state" TEXT NOT NULL,
    "zip_code" TEXT NOT NULL
);

-- RedefineTables
PRAGMA defer_foreign_keys=ON;
PRAGMA foreign_keys=OFF;
CREATE TABLE "new_concrete_mixers" (
    "serial_code" TEXT NOT NULL PRIMARY KEY,
    "model" TEXT NOT NULL,
    "capacity_liters" INTEGER NOT NULL,
    "daily_rate_brl" REAL NOT NULL,
    "status" TEXT NOT NULL DEFAULT 'disponível',
    "image_url" TEXT,
    "description" TEXT,
    "power" REAL,
    "voltage" TEXT,
    "created_at" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" DATETIME NOT NULL
);
INSERT INTO "new_concrete_mixers" ("capacity_liters", "created_at", "daily_rate_brl", "description", "image_url", "model", "power", "serial_code", "status", "updated_at", "voltage") SELECT "capacity_liters", "created_at", "daily_rate_brl", "description", "image_url", "model", "power", "serial_code", "status", "updated_at", "voltage" FROM "concrete_mixers";
DROP TABLE "concrete_mixers";
ALTER TABLE "new_concrete_mixers" RENAME TO "concrete_mixers";
CREATE TABLE "new_rentals" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "user_id" TEXT NOT NULL,
    "concrete_mixer_id" TEXT NOT NULL,
    "start_date" DATETIME NOT NULL,
    "end_date" DATETIME NOT NULL,
    "total_price_brl" REAL NOT NULL,
    "status" TEXT NOT NULL DEFAULT 'pendente',
    "created_at" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" DATETIME NOT NULL,
    "address_id" TEXT NOT NULL,
    CONSTRAINT "rentals_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "users" ("id") ON DELETE RESTRICT ON UPDATE CASCADE,
    CONSTRAINT "rentals_concrete_mixer_id_fkey" FOREIGN KEY ("concrete_mixer_id") REFERENCES "concrete_mixers" ("serial_code") ON DELETE RESTRICT ON UPDATE CASCADE,
    CONSTRAINT "rentals_address_id_fkey" FOREIGN KEY ("address_id") REFERENCES "addresses" ("id") ON DELETE RESTRICT ON UPDATE CASCADE
);
INSERT INTO "new_rentals" ("concrete_mixer_id", "created_at", "end_date", "id", "start_date", "status", "total_price_brl", "updated_at", "user_id") SELECT "concrete_mixer_id", "created_at", "end_date", "id", "start_date", "status", "total_price_brl", "updated_at", "user_id" FROM "rentals";
DROP TABLE "rentals";
ALTER TABLE "new_rentals" RENAME TO "rentals";
CREATE TABLE "new_users" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "name" TEXT NOT NULL,
    "email" TEXT NOT NULL,
    "password_hash" TEXT NOT NULL,
    "role" TEXT NOT NULL DEFAULT 'CLIENT',
    "created_at" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" DATETIME NOT NULL
);
INSERT INTO "new_users" ("created_at", "email", "id", "name", "password_hash", "role", "updated_at") SELECT "created_at", "email", "id", "name", "password_hash", "role", "updated_at" FROM "users";
DROP TABLE "users";
ALTER TABLE "new_users" RENAME TO "users";
CREATE UNIQUE INDEX "users_email_key" ON "users"("email");
PRAGMA foreign_keys=ON;
PRAGMA defer_foreign_keys=OFF;
