<!--
SPDX-FileCopyrightText: 2026 Damien Vesper <ldamienvesper@gmail.com>
SPDX-License-Identifier: AGPL-3.0-only
-->

<script lang="ts">
    import { APP_NAME, DISCORD_INVITE, SERVER_IP } from "$app/env/public";
    import Check from "@lucide/svelte/icons/check";
    import Copy from "@lucide/svelte/icons/copy";
    import Link from "@lucide/svelte/icons/link";
    import SquareArrowUpRightExit from "@lucide/svelte/icons/square-arrow-up-right-exit";

    import { Badge } from "#lib/components/ui/badge/index.ts";
    import { Button } from "#lib/components/ui/button/index.ts";
    import * as Card from "#lib/components/ui/card/index.ts";
    import Separator from "#lib/components/ui/separator/separator.svelte";

    const { data } = $props();

    let showCopiedIP = $state(false);

    /**
     * Copy the server IP to the clipboard.
     */
    async function copyToClipboard(): Promise<void> {
        await navigator.clipboard.writeText(SERVER_IP);
        showCopiedIP = true;

        setTimeout(() => {
            showCopiedIP = false;
        }, 2e3);
    }
</script>

<svelte:head>
    <title>Punishments | {APP_NAME}</title>
</svelte:head>

<article class="container mx-auto mt-30 h-full text-center">
    <section class="grid w-full gap-2 lg:grid-cols-4">
        <div>
            <Card.Root>
                <Card.Header>
                    <Card.Title class="text-xl font-bold text-muted-foreground uppercase">
                        Join the Minecraft Server
                    </Card.Title>
                </Card.Header>
                <div class="px-4">
                    <Separator />
                </div>
                <Card.Content>
                    <Card.Root class="mx-auto w-fit rounded-sm px-0 py-2">
                        <Card.Content class="px-4">
                            <div class="flex items-center justify-center gap-2">
                                <span>Server IP:</span>
                                <code class="text-xs text-muted-foreground">{SERVER_IP}</code>
                                <Button
                                    size="sm"
                                    class="h-8 cursor-pointer text-xs"
                                    onclick={copyToClipboard}
                                    aria-label="Copy server IP"
                                >
                                    {#if showCopiedIP}
                                        <Check />
                                    {:else}
                                        <Copy />
                                    {/if}
                                </Button>
                            </div>
                        </Card.Content>
                    </Card.Root>
                    {#if data.mc}
                        <div class="flex w-full justify-center gap-1.5">
                            <Badge variant="outline" class="py-3 text-muted-foreground">
                                {data.mc.version.name}+
                            </Badge>
                            <Badge variant="outline" class="py-3 text-muted-foreground">Java</Badge>
                            <Badge variant="outline" class="py-3 text-muted-foreground">Bedrock</Badge>
                        </div>
                        <span class="text-xs text-primary">
                            {data.mc?.players.online ?? 0} / {data.mc?.players.max ?? 0} players currently online
                        </span>
                    {:else}
                        <span class="text-sm text-muted-foreground">Minecraft server information unavailable.</span>
                    {/if}
                </Card.Content>
            </Card.Root>
        </div>
        <div class="col-span-2">
            <h1 class="mb-2 text-4xl font-bold">
                Welcome to <br />
                <span class="text-primary">{APP_NAME}</span>
                Bans
            </h1>
            <p class="text-md text-muted-foreground">Here is where all of our punishments are listed.</p>
            <Button
                href="https://banablock.net/appeal"
                target="_blank"
                rel="noopener noreferrer"
                variant="secondary"
                size="lg"
                class="mt-4 h-16 cursor-pointer gap-3 border-border px-4 text-xl font-semibold tracking-tight"
                onclick={copyToClipboard}
            >
                Appeal a Ban
                <SquareArrowUpRightExit />
            </Button>
        </div>
        <div>
            <Card.Root class="h-full">
                <Card.Header>
                    <Card.Title class="text-xl font-bold text-muted-foreground uppercase">Join the Discord</Card.Title>
                </Card.Header>
                <div class="px-4">
                    <Separator />
                </div>
                <Card.Content>
                    <Button
                        href="https://discord.gg/{DISCORD_INVITE}"
                        target="_blank"
                        rel="noopener noreferrer"
                        variant="default"
                        size="sm"
                        class="mx-8 cursor-pointer gap-3 border-border py-6 font-semibold text-primary-foreground"
                        onclick={copyToClipboard}
                    >
                        Open Discord
                        <Link />
                    </Button>
                    {#if data.discord.ok}
                        {const res = $derived(data.discord.data)}
                        <span class="text-xs text-muted-foreground">
                            {res.approximate_presence_count ?? 0} currently online &middot;
                            {res.approximate_member_count ?? 0} total members
                        </span>
                    {:else}
                        <span class="text-sm text-muted-foreground">Discord information unavailable.</span>
                    {/if}
                </Card.Content>
            </Card.Root>
        </div>
    </section>
</article>
