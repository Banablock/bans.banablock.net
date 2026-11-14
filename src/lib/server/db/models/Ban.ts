/*
 * SPDX-FileCopyrightText: 2026 Damien Vesper <ldamienvesper@gmail.com>
 * SPDX-License-Identifier: AGPL-3.0-only
 */

import type { InferSelectModel } from "drizzle-orm";
import { index, mysqlTable } from "drizzle-orm/mysql-core";

import { punishmentCols, removedByCols } from "../utils.ts";

export const Ban = mysqlTable(
    "litebans_bans",
    () => ({
        ...punishmentCols(),
        ...removedByCols()
    }),
    t => [
        index("idx_litebans_bans_uuid").on(t.uuid),
        index("idx_litebans_bans_ip").on(t.ip),
        index("idx_litebans_bans_banned_by_uuid").on(t.bannedByUuid),
        index("idx_litebans_bans_time").on(t.time),
        index("idx_litebans_bans_until").on(t.until),
        index("idx_litebans_bans_ipban").on(t.ipban),
        index("idx_litebans_bans_ipban_wildcard").on(t.ipbanWildcard),
        index("idx_litebans_bans_active").on(t.active)
    ]
);

export type BanType = InferSelectModel<typeof Ban>;
