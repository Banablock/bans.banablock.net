/*
 * SPDX-FileCopyrightText: 2026 Damien Vesper <ldamienvesper@gmail.com>
 * SPDX-License-Identifier: AGPL-3.0-only
 */

import { defineRelations } from "drizzle-orm";

import { Ban } from "./models/Ban.ts";
import { History } from "./models/History.ts";
import { Kick } from "./models/Kick.ts";
import { Mute } from "./models/Mute.ts";
import { Server } from "./models/Server.ts";
import { Sync } from "./models/Sync.ts";
import { Warning } from "./models/Warning.ts";

export const relations = defineRelations({ Ban, History, Kick, Mute, Server, Sync, Warning }, r => ({
    Ban: {
        targetHistory: r.many.History({
            from: r.Ban.uuid,
            to: r.History.uuid
        }),
        issuerHistory: r.many.History({
            from: r.Ban.bannedByUuid,
            to: r.History.uuid
        })
    },
    History: {
        bans: r.many.Ban({
            from: r.History.uuid,
            to: r.Ban.uuid
        }),
        mutes: r.many.Mute({
            from: r.History.uuid,
            to: r.Mute.uuid
        }),
        warnings: r.many.Warning({
            from: r.History.uuid,
            to: r.Warning.uuid
        }),
        kicks: r.many.Kick({
            from: r.History.uuid,
            to: r.Kick.uuid
        })
    },
    Kick: {
        targetHistory: r.many.History({
            from: r.Kick.uuid,
            to: r.History.uuid
        }),
        issuerHistory: r.many.History({
            from: r.Kick.bannedByUuid,
            to: r.History.uuid
        })
    },
    Mute: {
        targetHistory: r.many.History({
            from: r.Mute.uuid,
            to: r.History.uuid
        }),
        issuerHistory: r.many.History({
            from: r.Mute.bannedByUuid,
            to: r.History.uuid
        })
    },

    Warning: {
        targetHistory: r.many.History({
            from: r.Warning.uuid,
            to: r.History.uuid
        }),
        issuerHistory: r.many.History({
            from: r.Warning.bannedByUuid,
            to: r.History.uuid
        })
    }
}));
