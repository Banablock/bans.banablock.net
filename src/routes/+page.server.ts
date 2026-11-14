/*
 * SPDX-FileCopyrightText: 2026 Damien Vesper <ldamienvesper@gmail.com>
 * SPDX-License-Identifier: AGPL-3.0-only
 */

import { DISCORD_INVITE, SERVER_IP } from "$app/env/public";
import type { APIInvite } from "discord-api-types/v10";
import { status } from "mcstatus-util";

import { helpers } from "#lib/utils/helpers.ts";

import type { PageServerLoad } from "./$types";

export const load: PageServerLoad = async () => {
    const mcStatus = await status(SERVER_IP, 25565, {
        timeout: 5e3,
        enableSRV: true
    }).catch(err => console.error(err));

    const discordStatus = await helpers.fetchSafe<APIInvite>(
        `https://discord.com/api/v10/invites/${DISCORD_INVITE}?with_counts=true`
    );

    return {
        discord: discordStatus,
        mc: mcStatus
    };
};
