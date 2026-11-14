/*
 * SPDX-FileCopyrightText: 2026 Damien Vesper <ldamienvesper@gmail.com>
 * SPDX-License-Identifier: AGPL-3.0-only
 */

import type { InferSelectModel } from "drizzle-orm";
import { mysqlTable } from "drizzle-orm/mysql-core";

export const Sync = mysqlTable("litebans_sync", t => ({
    id: t.bigint({ mode: "number", unsigned: true }).primaryKey().autoincrement(),
    info: t.bigint({ mode: "number" }).notNull(),
    msg: t.text().notNull(),
    time: t.timestamp().defaultNow().notNull()
}));

export type SyncType = InferSelectModel<typeof Sync>;
