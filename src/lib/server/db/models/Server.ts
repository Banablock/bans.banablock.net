/*
 * SPDX-FileCopyrightText: 2026 Damien Vesper <ldamienvesper@gmail.com>
 * SPDX-License-Identifier: AGPL-3.0-only
 */

import type { InferSelectModel } from "drizzle-orm";
import { mysqlTable, uniqueIndex } from "drizzle-orm/mysql-core";

export const Server = mysqlTable(
    "litebans_servers",
    t => ({
        id: t.bigint({ mode: "number", unsigned: true }).primaryKey().autoincrement(),
        name: t.varchar({ length: 32 }).notNull(),
        uuid: t.varchar({ length: 32 }).notNull(),
        date: t.timestamp().defaultNow().notNull()
    }),
    t => [uniqueIndex("idx_litebans_servers_uuid").on(t.uuid)]
);

export type ServerType = InferSelectModel<typeof Server>;
