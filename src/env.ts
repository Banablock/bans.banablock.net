/*
 * SPDX-FileCopyrightText: 2026 Damien Vesper <ldamienvesper@gmail.com>
 * SPDX-License-Identifier: AGPL-3.0-only
 */

import { defineEnvVars } from "@sveltejs/kit/env";
import { z } from "zod";

import config from "#lib/server/config.ts";

import pkg from "../package.json" with { type: "json" };

export const variables = defineEnvVars({
    APP_NAME: {
        description: "The application name.",
        schema: z.string().nonoptional().default(config.name),
        public: true,
        static: true
    },
    APP_DESCRIPTION: {
        description: "The application description.",
        schema: z.string().nonoptional().default(pkg.description),
        public: true,
        static: true
    },
    APP_VERSION: {
        description: "The application version.",
        schema: z.string().nonoptional().default(pkg.version),
        public: true,
        static: true
    },
    DISCORD_INVITE: {
        description: "The Discord invite code.",
        schema: z.string().nonoptional().default(config.discordInvite),
        static: true,
        public: true
    },
    DATABASE_URL: {
        description: "The MySQL database URL for authentication and data storage.",
        schema: z
            .string()
            .nonoptional()
            .default(
                `mysql://${config.database.user}:${config.database.password}@${config.database.host}:${config.database.port}/${config.database.database}`
            ),
        static: true
    },
    SERVER_IP: {
        description: "The server / network IP.",
        schema: z.string().nonoptional().default(config.serverIP),
        public: true,
        static: true
    }
});
