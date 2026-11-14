/*
 * SPDX-FileCopyrightText: 2026 Damien Vesper <ldamienvesper@gmail.com>
 * SPDX-License-Identifier: AGPL-3.0-only
 */

import type { InferSelectModel } from "drizzle-orm";
import { index, mysqlTable } from "drizzle-orm/mysql-core";

import { punishmentCols } from "../utils.ts";

export const Kick = mysqlTable(
    "litebans_kicks",
    () => ({ ...punishmentCols() }),
    t => [
        index("idx_litebans_kicks_uuid").on(t.uuid),
        index("idx_litebans_kicks_ip").on(t.ip),
        index("idx_litebans_kicks_banned_by_uuid").on(t.bannedByUuid),
        index("idx_litebans_kicks_time").on(t.time),
        index("idx_litebans_kicks_until").on(t.until),
        index("idx_litebans_kicks_ipban").on(t.ipban),
        index("idx_litebans_kicks_ipban_wildcard").on(t.ipbanWildcard),
        index("idx_litebans_kicks_active").on(t.active)
    ]
);

export type KickType = InferSelectModel<typeof Kick>;
