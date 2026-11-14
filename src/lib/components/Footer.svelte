<!--
SPDX-FileCopyrightText: 2026 Damien Vesper <ldamienvesper@gmail.com>
SPDX-License-Identifier: AGPL-3.0-only
-->

<script lang="ts">
    import { APP_NAME, APP_VERSION } from "$app/env/public";

    import { Separator } from "#lib/components/ui/separator/index.ts";
</script>

<footer class="z-1 mt-20 border-t border-border backdrop-blur-md">
    <div class="mx-auto max-w-6xl px-4 py-6 sm:px-6">
        <div class="flex flex-col justify-between gap-8 md:flex-row md:items-center">
            <div>
                <div class="flex items-center gap-2 text-lg font-bold">
                    <span class="text-primary">{APP_NAME}</span>
                </div>
                <p class="mt-2 text-sm text-muted-foreground">
                    Experience Minecraft on our Java / Bedrock-compatible server network featuring Towny, Creative, and
                    Skyblock.
                </p>
            </div>
        </div>

        <Separator class="my-4" />
        <div class="mb-6 flex flex-wrap gap-6 text-sm text-muted-foreground">
            <a href="/" class="transition hover:text-foreground">Home</a>
            <a href="/bans" class="transition hover:text-foreground">Bans</a>
            <a href="/mutes" class="transition hover:text-foreground">Mutes</a>
            <a href="/warnings" class="transition hover:text-foreground">Warnings</a>
            <a href="/kicks" class="transition hover:text-foreground">Kicks</a>
        </div>

        <div class="flex">
            <p class="text-xs text-muted-foreground">
                v{APP_VERSION} | &copy; 2026 Banabyte LLC &middot; Colorado, United States. All rights reserved.
            </p>
            <div class="flex"></div>
        </div>
    </div>
</footer>
