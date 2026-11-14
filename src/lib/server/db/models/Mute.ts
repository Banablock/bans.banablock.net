/*
 * SPDX-FileCopyrightText: 2026 Damien Vesper <ldamienvesper@gmail.com>
 * SPDX-License-Identifier: AGPL-3.0-only
 */

import type { InferSelectModel } from "drizzle-orm";
import { index, mysqlTable } from "drizzle-orm/mysql-core";

import { punishmentCols, removedByCols } from "../utils.ts";

export const Mute = mysqlTable(
    "litebans_mutes",
    () => ({
        ...punishmentCols(),
        ...removedByCols()
    }),
    t => [
        index("idx_litebans_mutes_uuid").on(t.uuid),
        index("idx_litebans_mutes_ip").on(t.ip),
        index("idx_litebans_mutes_banned_by_uuid").on(t.bannedByUuid),
        index("idx_litebans_mutes_time").on(t.time),
        index("idx_litebans_mutes_until").on(t.until),
        index("idx_litebans_mutes_ipban").on(t.ipban),
        index("idx_litebans_mutes_ipban_wildcard").on(t.ipbanWildcard),
        index("idx_litebans_mutes_active").on(t.active)
    ]
);

export type MuteType = InferSelectModel<typeof Mute>;
