/*
 * SPDX-FileCopyrightText: 2026 Damien Vesper <ldamienvesper@gmail.com>
 * SPDX-License-Identifier: AGPL-3.0-only
 */

import { defineParams } from "@sveltejs/kit/params";

const PUNISHMENT_TYPES = ["bans", "mutes", "warnings", "kicks"];

export const params = defineParams({
    punishment(param): string | undefined {
        return PUNISHMENT_TYPES.find(x => x === param);
    }
});
