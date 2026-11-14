/*
 * SPDX-FileCopyrightText: 2026 Damien Vesper <ldamienvesper@gmail.com>
 * SPDX-License-Identifier: AGPL-3.0-only
 */

import type { DeepPartial } from "./utils/util.ts";

export interface Config {
    /**
     * The name of the network. Used in the header of all pages.
     * @default "litebans-svelte"
     */
    name: string;
    /**
     * Permanent invite to your Discord server.
     */
    discordInvite: string;
    /**
     * The IP of the network. Used to get the playercount on the main page.
     * @default "example.com"
     */
    serverIP: string;
    /**
     * Logging configuration.
     */
    logging: {
        /**
         * Whether to log the current timestamp. Useful to disable if a timestamp is already prepended to logs (i.e.
         * `journalctl`).
         */
        timestamp: boolean;
        /**
         * Whether to log informative messages.
         * @default true
         */
        info: boolean;
        /**
         * Whether to log `debug` information. Default enabled on development, disabled otherwise.
         */
        debug: boolean;
        /**
         * Whether to log warnings.
         * @default true
         */
        warn: boolean;
        /**
         * Whether to log errors. In production, these are sent to the server / client webhooks if available.
         * @default true
         */
        error: boolean;
        /**
         * Webhook to log client errors.
         */
        clientWebhook?: string;
        /**
         * Webhook to log bot + SSR errors.
         */
        serverWebhook?: string;
    };
    /**
     * MySQL database for bans storage.
     */
    database: {
        /**
         * @default "127.0.0.1"
         */
        host: string;
        /**
         * @default "root"
         */
        user: string;
        /**
         * @default "password"
         */
        password: string;
        /**
         * @default "database"
         */
        database: string;
        /**
         * @default 3306
         */
        port: number;
    };
    /**
     * API keys
     */
    secrets: Record<never, never>;
}

export type PartialConfig = DeepPartial<Config>;
