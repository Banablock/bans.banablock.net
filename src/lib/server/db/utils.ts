/*
 * SPDX-FileCopyrightText: 2026 Damien Vesper <ldamienvesper@gmail.com>
 * SPDX-License-Identifier: AGPL-3.0-only
 */

// oxlint-disable typescript/explicit-function-return-type
import { bigint, customType, timestamp, tinyint, varchar } from "drizzle-orm/mysql-core";

/**
 * Converts a 1-bit integer from the database to a boolean representation.
 * Because that's what Litebans wanted to store booleans as...
 */
export const bitBoolean = customType<{
    data: boolean;
    driverData: Buffer | number | boolean;
}>({
    dataType() {
        return "bit(1)";
    },
    toDriver(value: boolean): Buffer {
        return Buffer.from([value ? 1 : 0]);
    },
    fromDriver(value: Buffer | number | boolean): boolean {
        if (Buffer.isBuffer(value)) {
            return value[0] === 1;
        }
        return Boolean(value);
    }
});

/**
 * Columns used by all punishments.
 */
export const punishmentCols = () => ({
    id: bigint({ mode: "number", unsigned: true }).primaryKey().autoincrement(),
    uuid: varchar({ length: 36 }),
    ip: varchar({ length: 45 }),
    reason: varchar({ length: 2048 }),

    bannedByUuid: varchar("banned_by_uuid", { length: 36 }).notNull(),
    bannedByName: varchar("banned_by_name", { length: 128 }),

    time: bigint({ mode: "number" }).notNull(),
    until: bigint({ mode: "number" }).notNull(),

    template: tinyint({ unsigned: true }).default(255).notNull(),

    serverScope: varchar("server_scope", { length: 32 }),
    serverOrigin: varchar("server_origin", { length: 32 }),

    silent: bitBoolean().notNull(),
    active: bitBoolean().notNull(),

    ipban: bitBoolean().notNull(),
    ipbanWildcard: bitBoolean("ipban_wildcard").notNull()
});

/**
 * Columns used by all punishments besides kick.
 */
export const removedByCols = () => ({
    removedByUuid: varchar("removed_by_uuid", { length: 36 }),
    removedByName: varchar("removed_by_name", { length: 128 }),
    removedByReason: varchar("removed_by_reason", { length: 2048 }),
    removedByDate: timestamp("removed_by_date")
});
