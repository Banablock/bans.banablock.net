/*
 * SPDX-FileCopyrightText: 2026 Damien Vesper <ldamienvesper@gmail.com>
 * SPDX-License-Identifier: AGPL-3.0-only
 */

import type { InferSelectModel } from "drizzle-orm";
import { index, mysqlTable } from "drizzle-orm/mysql-core";

export const History = mysqlTable(
    "litebans_history",
    t => ({
        id: t.bigint({ mode: "number", unsigned: true }).primaryKey().autoincrement(),
        date: t.timestamp().defaultNow().notNull(),
        name: t.varchar({ length: 16 }),
        uuid: t.varchar({ length: 36 }),
        ip: t.varchar({ length: 45 })
    }),
    t => [
        index("idx_litebans_history_uuid").on(t.uuid),
        index("idx_litebans_history_name").on(t.name),
        index("idx_litebans_history_ip").on(t.ip)
    ]
);

export type HistoryType = InferSelectModel<typeof History>;
