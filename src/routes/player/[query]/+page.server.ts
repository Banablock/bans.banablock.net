/*
 * SPDX-FileCopyrightText: 2026 Damien Vesper <ldamienvesper@gmail.com>
 * SPDX-License-Identifier: AGPL-3.0-only
 */

import { error } from "@sveltejs/kit";
import { desc, eq, or } from "drizzle-orm";

import { db } from "#lib/server/db.ts";
import { Ban } from "#lib/server/db/models/Ban.ts";
import { History } from "#lib/server/db/models/History.ts";
import { Kick } from "#lib/server/db/models/Kick.ts";
import { Mute } from "#lib/server/db/models/Mute.ts";
import { Warning } from "#lib/server/db/models/Warning.ts";
import { util } from "#lib/utils/util.ts";

import type { PageServerLoad } from "./$types";

export const load: PageServerLoad = async ({ params }) => {
    const [history] = await db
        .select()
        .from(History)
        .where(or(eq(History.uuid, util.normalizeUUID(params.query.trim())), eq(History.name, params.query.trim())))
        .orderBy(desc(History.date))
        .limit(1);

    const uuid = history?.uuid;
    if (!uuid) throw error(404, "Player not found.");

    const [bans, mutes, warnings, kicks, aliases] = await Promise.all([
        db.select().from(Ban).where(eq(Ban.uuid, uuid)).orderBy(desc(Ban.time)),
        db.select().from(Mute).where(eq(Mute.uuid, uuid)).orderBy(desc(Mute.time)),
        db.select().from(Warning).where(eq(Warning.uuid, uuid)).orderBy(desc(Warning.time)),
        db.select().from(Kick).where(eq(Kick.uuid, uuid)).orderBy(desc(Kick.time)),
        db
            .selectDistinct({ name: History.name })
            .from(History)
            .where(eq(History.uuid, uuid))
            .orderBy(desc(History.date))
            .limit(10)
    ]);

    return {
        player: {
            name: history.name ?? "Unknown",
            uuid,
            lastSeen: history.date,
            aliases: aliases.map(x => x.name).filter((x): x is string => Boolean(x && x !== history.name))
        },
        bans,
        mutes,
        warnings,
        kicks
    };
};
