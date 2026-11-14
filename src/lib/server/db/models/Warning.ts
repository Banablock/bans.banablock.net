/*
 * SPDX-FileCopyrightText: 2026 Damien Vesper <ldamienvesper@gmail.com>
 * SPDX-License-Identifier: AGPL-3.0-only
 */

import { index, mysqlTable } from "drizzle-orm/mysql-core";

import { bitBoolean, punishmentCols, removedByCols } from "../utils.ts";

export const Warning = mysqlTable(
    "litebans_warnings",
    () => ({
        ...punishmentCols(),
        ...removedByCols(),
        warned: bitBoolean().notNull()
    }),
    t => [
        index("idx_litebans_warnings_uuid").on(t.uuid),
        index("idx_litebans_warnings_ip").on(t.ip),
        index("idx_litebans_warnings_banned_by_uuid").on(t.bannedByUuid),
        index("idx_litebans_warnings_time").on(t.time),
        index("idx_litebans_warnings_until").on(t.until),
        index("idx_litebans_warnings_ipban").on(t.ipban),
        index("idx_litebans_warnings_ipban_wildcard").on(t.ipbanWildcard),
        index("idx_litebans_warnings_active").on(t.active)
    ]
);

export type WarningType = typeof Warning.$inferSelect;
