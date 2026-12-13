-- CreateEnum
CREATE TYPE "ProspectTemperature" AS ENUM ('COLD', 'WARM', 'HOT');

-- CreateEnum
CREATE TYPE "ProspectStatus" AS ENUM ('LEAD', 'QUALIFIED', 'PROPOSAL', 'NEGOTIATION', 'WON', 'LOST', 'CANCELLED');

-- CreateTable
CREATE TABLE "prospects" (
    "id" BIGSERIAL NOT NULL,
    "prospect_code" VARCHAR(50) NOT NULL,
    "project_id" BIGINT,
    "customer_id" BIGINT,
    "contact_name" VARCHAR(150) NOT NULL,
    "email" VARCHAR(150),
    "phone" VARCHAR(50),
    "source_id" BIGINT,
    "temperature" "ProspectTemperature" NOT NULL DEFAULT 'COLD',
    "assigned_to" BIGINT,
    "expected_decision_date" DATE,
    "opportunity_value" DECIMAL(20,2) NOT NULL DEFAULT 0,
    "procurement_mode" VARCHAR(50),
    "probability_pct" DECIMAL(5,2) NOT NULL DEFAULT 0,
    "status" "ProspectStatus" NOT NULL DEFAULT 'LEAD',
    "next_action" VARCHAR(255),
    "next_action_date" DATE,
    "notes" TEXT,
    "converted_at" TIMESTAMP(3),
    "converted_by" BIGINT,
    "lost_reason_id" BIGINT,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3),
    "deleted_at" TIMESTAMP(3),
    "created_by" BIGINT NOT NULL,
    "updated_by" BIGINT,
    "deleted_by" BIGINT,

    CONSTRAINT "prospects_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "prospects_prospect_code_key" ON "prospects"("prospect_code");

-- AddForeignKey
ALTER TABLE "prospects" ADD CONSTRAINT "prospects_project_id_fkey" FOREIGN KEY ("project_id") REFERENCES "projects"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "prospects" ADD CONSTRAINT "prospects_customer_id_fkey" FOREIGN KEY ("customer_id") REFERENCES "customers"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "prospects" ADD CONSTRAINT "prospects_assigned_to_fkey" FOREIGN KEY ("assigned_to") REFERENCES "users"("id") ON DELETE NO ACTION ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE "prospects" ADD CONSTRAINT "prospects_converted_by_fkey" FOREIGN KEY ("converted_by") REFERENCES "users"("id") ON DELETE NO ACTION ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE "prospects" ADD CONSTRAINT "prospects_created_by_fkey" FOREIGN KEY ("created_by") REFERENCES "users"("id") ON DELETE NO ACTION ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE "prospects" ADD CONSTRAINT "prospects_updated_by_fkey" FOREIGN KEY ("updated_by") REFERENCES "users"("id") ON DELETE NO ACTION ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE "prospects" ADD CONSTRAINT "prospects_deleted_by_fkey" FOREIGN KEY ("deleted_by") REFERENCES "users"("id") ON DELETE NO ACTION ON UPDATE NO ACTION;
