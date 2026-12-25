/*
 * SPDX-FileCopyrightText: 2026 Damien Vesper <ldamienvesper@gmail.com>
 * SPDX-License-Identifier: AGPL-3.0-only
 */

export const util = {
    /**
     * Safely fetch a URL without having to handle errors.
     * @param url The URL to fetch.
     * @param init Request options.
     */
    async fetchSafe<T>(
        url: string | URL | Request,
        init?: RequestInit
    ): Promise<{ ok: false; data?: T } | { ok: true; data: T }> {
        try {
            const res = await fetch(url, init);
            const type = res.headers.get("Content-Type");

            if (!type?.toLowerCase().includes("application/json")) {
                return {
                    ok: false
                };
            }

            return {
                ok: res.ok,
                data: await res.json()
            };
        } catch {
            return {
                ok: false
            };
        }
    },

    /**
     * Convert a time to duration form.
     * @param ms The time, in milliseconds.
     */
    formatDuration(start: number, end: number): string {
        if (end <= 0) return "Permanent";
        const s = (end - start) / 1e3;

        const days = ~~(s / 86400);
        const hours = ~~(s / 3600) % 24;
        const minutes = ~~(s / 60) % 60;
        const seconds = s % 60;

        if (days > 0) return `${days}d ${hours}h`;
        if (hours > 0) return `${hours}h ${minutes}m`;

        if (days > 0) return `${days}d ${hours}h`;
        if (hours > 0) return `${hours}h ${minutes}m`;
        return `${minutes}m ${seconds}s`;
    },

    /**
     * Format a punishment issue time.
     * @param ms The time, in milliseconds.
     */
    formatEpoch(ms: number): string {
        return new Date(ms).toLocaleDateString("en-US", {
            month: "short",
            day: "numeric",
            year: "numeric",
            hour: "2-digit",
            minute: "2-digit"
        });
    },

    /**
     * Check if a punishment is expired.
     * @param active Whether the
     * @param until
     * @returns
     */
    isExpired(active: boolean, until: number): boolean {
        if (!active) return true;
        if (until > 0 && Date.now() > until) return true;
        return false;
    },

    /**
     * Check if an item is an object.
     * @param item The item to check.
     */
    isObject(item: unknown): item is Record<string, unknown> {
        return Boolean(item) && typeof item === "object" && !Array.isArray(item);
    },

    /**
     * @param target The object to merge all other objects into.
     * @param sources The objects to be merged.
     * @link https://stackoverflow.com/questions/27936772/how-to-deep-merge-instead-of-shallow-merge
     */
    mergeDeep<T extends Record<string, any>>(target: T, ...sources: Array<Partial<T>>): T {
        if (!sources.length) return target;
        const source = sources.shift();

        if (this.isObject(target) && this.isObject(source)) {
            for (const key in source) {
                if (Object.prototype.hasOwnProperty.call(source, key)) {
                    if (this.isObject(source[key])) {
                        if (!target[key] || !this.isObject(target[key])) Object.assign(target, { [key]: {} });
                        this.mergeDeep(target[key] as Record<string, unknown>, source[key]);
                    } else Object.assign(target, { [key]: source[key] });
                }
            }
        }

        return this.mergeDeep(target, ...sources);
    },

    /**
     * Normalize a player UUID.
     * @param uuid The UUID of the player.
     */
    normalizeUUID(uuid: string): string {
        const filteredUUID = uuid.replace(/-/g, "").toLowerCase();
        return /^[0-9a-f]{32}$/.test(filteredUUID)
            ? `${filteredUUID.slice(0, 8)}-${filteredUUID.slice(8, 12)}-${filteredUUID.slice(12, 16)}-${filteredUUID.slice(16, 20)}-${filteredUUID.slice(20)}`
            : uuid;
    },

    /**
     * Gets a Minecraft player's avatar, using Steve as the fallback icon.
     * @param uuid The UUID of the player.
     * @param size The size of the avatar.
     */
    playerAvatar(uuid: string | null, size = 32): string {
        const filteredUUID = uuid?.replace(/-/g, "") ?? "8667ba71b85a4004af54457a9734eed7";
        return `https://mc-heads.net/avatar/${filteredUUID}/${size}`;
    }
};

// oxfmt-ignore
export type DeepPartial<T> = T extends object ? {
    [P in keyof T]?: DeepPartial<T[P]>;
} : T;
