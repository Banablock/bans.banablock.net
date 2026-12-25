<!--
SPDX-FileCopyrightText: 2026 Damien Vesper <ldamienvesper@gmail.com>
SPDX-License-Identifier: AGPL-3.0-only
-->

<script lang="ts">
    import CircleCheck from "@lucide/svelte/icons/circle-check";

    import * as Avatar from "#lib/components/ui/avatar/index.ts";
    import { Badge } from "#lib/components/ui/badge/index.ts";
    import * as Card from "#lib/components/ui/card/index.ts";
    import * as Table from "#lib/components/ui/table/index.ts";
    import { util } from "#lib/utils/util.ts";

    const { data } = $props();

    const punishments = $derived(
        [
            ...data.bans.map(x => ({ ...x, type: "Ban" as const })),
            ...data.mutes.map(x => ({ ...x, type: "Mute" as const })),
            ...data.warnings.map(x => ({ ...x, type: "Warning" as const })),
            ...data.kicks.map(x => ({ ...x, type: "Kick" as const }))
        ].sort((a, b) => b.time - a.time)
    );
</script>

<svelte:head>
    <title>Punishments | {data.player.name}</title>
</svelte:head>

<article class="container mx-auto mt-25">
    <Card.Root>
        <Card.Content class="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
            <div class="flex items-center gap-4">
                <Avatar.Root class="h-16 w-16 rounded-full">
                    <Avatar.Image src={util.playerAvatar(data.player.uuid, 64)} alt={data.player.name} />
                    <Avatar.Fallback class="rounded-xl text-lg">{data.player.name.slice(0, 2)}</Avatar.Fallback>
                </Avatar.Root>
                <div>
                    <h1 class="text-2xl font-extrabold tracking-tight">{data.player.name}</h1>
                    <p class="mt-0.5 text-xs text-muted-foreground">{data.player.uuid}</p>
                    {#if data.player.aliases.length > 0}
                        <p class="mt-1.5 text-xs text-muted-foreground">
                            Past Aliases: <span class="text-foreground">{data.player.aliases.join(", ")}</span>
                        </p>
                    {/if}
                </div>
            </div>
            <div class="flex flex-wrap gap-2 text-muted-foreground">
                Bans
                <Badge variant="outline" class="bg-background px-3 py-1 text-xs font-normal">
                    {data.bans.length}
                </Badge>
                Mutes
                <Badge variant="outline" class="bg-background px-3 py-1 text-xs font-normal">
                    {data.mutes.length}
                </Badge>
                Kicks
                <Badge variant="outline" class="bg-background px-3 py-1 text-xs font-normal">
                    {data.kicks.length}
                </Badge>
                Warnings
                <Badge variant="outline" class="bg-background px-3 py-1 text-xs font-normal">
                    {data.warnings.length}
                </Badge>
            </div>
        </Card.Content>
    </Card.Root>
    <Card.Root class="mt-4 overflow-hidden">
        <Card.Header class="border-b border-border">
            <Card.Title class="text-base">Recent Punishments</Card.Title>
        </Card.Header>
        <Card.Content>
            {#if punishments.length}
                <Table.Root>
                    <Table.Header>
                        <Table.Row class="uppercase">
                            <Table.Head>Type</Table.Head>
                            <Table.Head>Staff</Table.Head>
                            <Table.Head>Reason</Table.Head>
                            <Table.Head>Date</Table.Head>
                            <Table.Head>Duration</Table.Head>
                            <Table.Head>Status</Table.Head>
                        </Table.Row>
                    </Table.Header>
                    <Table.Body>
                        {#each punishments as entry}
                            {const expired = $derived(
                                entry.type === "Kick" ? true : util.isExpired(entry.active, entry.until)
                            )}

                            <Table.Row>
                                <Table.Cell class="whitespace-nowrap">
                                    <Badge variant="outline" class="text-muted-foreground">{entry.type}</Badge>
                                </Table.Cell>
                                <Table.Cell>
                                    <a
                                        href={entry.bannedByUuid ? `/player/${entry.bannedByUuid}` : "#"}
                                        class="inline-flex items-center gap-2.5 font-semibold hover:text-primary"
                                    >
                                        <Avatar.Root class="h-7 w-7 rounded-md">
                                            <Avatar.Image
                                                src={util.playerAvatar(entry.bannedByUuid)}
                                                alt={entry.bannedByName}
                                            />
                                            <Avatar.Fallback class="rounded-md text-[10px]">
                                                {entry.bannedByName?.slice(0, 2)}
                                            </Avatar.Fallback>
                                        </Avatar.Root>
                                        <span>{entry.bannedByName}</span>
                                    </a>
                                </Table.Cell>
                                <Table.Cell class="max-w-xs truncate text-muted-foreground">
                                    {entry.reason || "No reason provided"}
                                </Table.Cell>
                                <Table.Cell class="whitespace-nowrap text-muted-foreground">
                                    {util.formatEpoch(entry.time)}
                                </Table.Cell>
                                <Table.Cell class="whitespace-nowrap text-muted-foreground">
                                    {util.formatDuration(entry.time, entry.until)}
                                </Table.Cell>
                                <Table.Cell class="whitespace-nowrap">
                                    {#if expired}
                                        <Badge variant="outline" class="text-muted-foreground">
                                            {#if (entry as any).removedByName && (entry as any).removedByName !== "#expired"}
                                                Revoked by {(entry as any).removedByName}
                                            {:else}
                                                Expired
                                            {/if}
                                        </Badge>
                                    {:else}
                                        <Badge variant="destructive">Active</Badge>
                                    {/if}
                                </Table.Cell>
                            </Table.Row>
                        {/each}
                    </Table.Body>
                </Table.Root>
            {:else}
                <!-- TODO: Use shadcn-svelte empty component. -->
                <div class="flex flex-col items-center gap-2 p-2 text-sm text-muted-foreground">
                    <CircleCheck />
                    This player has no punishments!
                </div>
            {/if}
        </Card.Content>
    </Card.Root>
</article>
