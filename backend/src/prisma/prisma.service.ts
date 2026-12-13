import { Injectable, OnModuleInit, OnModuleDestroy } from '@nestjs/common';
import { PrismaClient, Prisma } from '@prisma/client';
import { PrismaPg } from '@prisma/adapter-pg';
import { Pool } from 'pg';

/**
 * Mengubah PascalCase (e.g. "Customer", "ProjectCategory")
 * menjadi camelCase (e.g. "customer", "projectCategory")
 */
function toCamelCase(str: string): string {
  if (!str) return str;
  return str.charAt(0).toLowerCase() + str.slice(1);
}

// Helper function khusus untuk inferensi tipe TypeScript dari $extends
function getExtendedClient() {
  const client = new PrismaClient();
  return client.$extends({
    query: {
      $allModels: {
        async findMany({ args, query }) {
          args.where = { ...args.where, deleted_at: null };
          return query(args);
        },
        async findFirst({ args, query }) {
          args.where = { ...args.where, deleted_at: null };
          return query(args);
        },
        async create({ args, query }) {
          return query(args);
        },
        async update({ args, query }) {
          return query(args);
        },
        async delete({ model, args }) {
          const modelKey = toCamelCase(model);
          return (client as any)[modelKey].update({
            where: args.where,
            data: { deleted_at: new Date() },
          });
        },
      },
    },
  });
}

export type ExtendedPrismaClient = ReturnType<typeof getExtendedClient>;

@Injectable()
export class PrismaService extends PrismaClient implements OnModuleInit, OnModuleDestroy {
  public extended: ExtendedPrismaClient;

  constructor() {
    const connectionString = process.env.DATABASE_URL;

    if (!connectionString) {
      throw new Error('DATABASE_URL is not set in environment variables');
    }

    // Fix BigInt JSON serialization
    (BigInt.prototype as any).toJSON = function () {
      return this.toString();
    };

    const pool = new Pool({ connectionString });
    const adapter = new PrismaPg(pool);

    super({ adapter });

    // Referensi stabil ke instance PrismaClient dasar
    const basePrisma = this;

    // Inisialisasi Prisma Extension (Soft Delete + Audit Logs)
    this.extended = this.$extends({
      query: {
        $allModels: {
          // 1. FILTER OTOMATIS DATA TIDAK TERHAPUS
          async findMany({ args, query }) {
            args.where = { ...args.where, deleted_at: null };
            return query(args);
          },
          async findFirst({ args, query }) {
            args.where = { ...args.where, deleted_at: null };
            return query(args);
          },

          // 2. OTOMASI AUDIT LOG: CREATE
          async create({ model, args, query }) {
            const result = await query(args);

            if (model !== 'AuditLog' && result && (result as any).id) {
              const createdBy = (args.data as any)?.created_by 
                ? BigInt((args.data as any).created_by) 
                : null;

              await basePrisma.auditLog.create({
                data: {
                  table_name: model.toLowerCase(),
                  record_id: BigInt((result as any).id),
                  action: 'CREATE',
                  old_values: Prisma.JsonNull, // Gunakan Prisma.JsonNull
                  new_values: JSON.parse(JSON.stringify(result)),
                  created_by: createdBy,
                },
              });
            }

            return result;
          },

          // 3. OTOMASI AUDIT LOG: UPDATE
          async update({ model, args, query }) {
            let oldData: any = null;
            const modelKey = toCamelCase(model);
            const delegate = (basePrisma as any)[modelKey];

            if (model !== 'AuditLog' && args.where && delegate) {
              oldData = await delegate.findUnique({
                where: args.where,
              });
            }

            const result = await query(args);

            if (model !== 'AuditLog' && result && (result as any).id) {
              const updatedBy = (args.data as any)?.updated_by 
                ? BigInt((args.data as any).updated_by) 
                : null;

              await basePrisma.auditLog.create({
                data: {
                  table_name: model.toLowerCase(),
                  record_id: BigInt((result as any).id),
                  action: 'UPDATE',
                  old_values: oldData ? JSON.parse(JSON.stringify(oldData)) : Prisma.JsonNull,
                  new_values: JSON.parse(JSON.stringify(result)),
                  created_by: updatedBy,
                },
              });
            }

            return result;
          },

          // 4. OTOMASI SOFT DELETE + AUDIT LOG: DELETE
          async delete({ model, args }) {
            let oldData: any = null;
            const modelKey = toCamelCase(model);
            const delegate = (basePrisma as any)[modelKey];

            if (model !== 'AuditLog' && args.where && delegate) {
              oldData = await delegate.findUnique({
                where: args.where,
              });
            }

            // Ubah query DELETE fisik menjadi SOFT DELETE (Update deleted_at)
            const result = await delegate.update({
              where: args.where,
              data: { 
                deleted_at: new Date(),
                ...(args as any)?.data?.deleted_by ? { deleted_by: (args as any).data.deleted_by } : {}
              },
            });

            // Catat ke audit_logs sebagai DELETE
            if (model !== 'AuditLog' && oldData && oldData.id) {
              const deletedBy = (args as any)?.where?.deleted_by 
                ? BigInt((args as any).where.deleted_by) 
                : null;

              await basePrisma.auditLog.create({
                data: {
                  table_name: model.toLowerCase(),
                  record_id: BigInt(oldData.id),
                  action: 'DELETE',
                  old_values: JSON.parse(JSON.stringify(oldData)),
                  new_values: Prisma.JsonNull, // Gunakan Prisma.JsonNull
                  created_by: deletedBy,
                },
              });
            }

            return result;
          },
        },
      },
    }) as unknown as ExtendedPrismaClient;
  }

  async onModuleInit() {
    await this.$connect();
  }

  async onModuleDestroy() {
    await this.$disconnect();
  }
}