/*
 * SPDX-FileCopyrightText: 2026 Damien Vesper <ldamienvesper@gmail.com>
 * SPDX-License-Identifier: AGPL-3.0-only
 */

import { count } from "drizzle-orm";

import { db } from "#lib/server/db.ts";
import { Ban } from "#lib/server/db/models/Ban.ts";
import { Kick } from "#lib/server/db/models/Kick.ts";
import { Mute } from "#lib/server/db/models/Mute.ts";
import { Warning } from "#lib/server/db/models/Warning.ts";

import type { LayoutServerLoad } from "./$types";

export const load: LayoutServerLoad = async () => {
    const [bans] = await db.select({ bans: count() }).from(Ban);
    const [mutes] = await db.select({ mutes: count() }).from(Mute);
    const [warnings] = await db.select({ warnings: count() }).from(Warning);
    const [kicks] = await db.select({ kicks: count() }).from(Kick);

    return {
        ...bans,
        ...mutes,
        ...warnings,
        ...kicks
    };
};
