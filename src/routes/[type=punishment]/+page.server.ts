/*
 * SPDX-FileCopyrightText: 2026 Damien Vesper <ldamienvesper@gmail.com>
 * SPDX-License-Identifier: AGPL-3.0-only
 */

import { count, desc, eq, getTableColumns } from "drizzle-orm";

import { db } from "#lib/server/db.ts";
import { Ban } from "#lib/server/db/models/Ban.ts";
import { History } from "#lib/server/db/models/History.ts";
import { Kick } from "#lib/server/db/models/Kick.ts";
import { Mute } from "#lib/server/db/models/Mute.ts";
import { Warning } from "#lib/server/db/models/Warning.ts";

import type { PageServerLoad } from "./$types";

// TODO: Extract to config.
const PAGE_SIZE = 20;

enum Punishment {
    Ban = "bans",
    Mute = "mutes",
    Warning = "warnings",
    Kick = "kicks"
}

export const load: PageServerLoad = async ({ params, url }) => {
    const type = params.type as Punishment;
    const page = Math.max(1, Number(url.searchParams.get("page") ?? 1)) - 1;

    const tables = {
        [Punishment.Ban]: Ban,
        [Punishment.Mute]: Mute,
        [Punishment.Warning]: Warning,
        [Punishment.Kick]: Kick
    };

    const table = tables[type];
    const total = (await db.select({ total: count() }).from(table))[0].total;
    const entries = await db
        .select({
            ...getTableColumns(table),
            history: History
        })
        .from(table)
        .leftJoin(History, eq(table.uuid, History.uuid))
        .orderBy(desc(table.time))
        .limit(PAGE_SIZE)
        .offset(page * PAGE_SIZE);

    return {
        type,
        entries,
        page: page + 1,
        totalPages: Math.max(1, Math.ceil(total / PAGE_SIZE))
    };
};
