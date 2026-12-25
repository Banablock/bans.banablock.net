<!--
SPDX-FileCopyrightText: 2026 Damien Vesper <ldamienvesper@gmail.com>
SPDX-License-Identifier: AGPL-3.0-only
-->

<script lang="ts">
    import { APP_NAME } from "$app/env/public";
    import { cn } from "cn";

    import * as Avatar from "#lib/components/ui/avatar/index.ts";
    import { Badge } from "#lib/components/ui/badge/index.ts";
    import { Button } from "#lib/components/ui/button/index.ts";
    import * as Card from "#lib/components/ui/card/index.ts";
    import * as Table from "#lib/components/ui/table/index.ts";
    import { util } from "#lib/utils/util.ts";

    const { data } = $props();

    const titles = {
        bans: {
            heading: "Bans",
            desc: `Players currently or previously banned from ${APP_NAME}.`
        },
        mutes: {
            heading: "Mutes",
            desc: `Players currently or previously muted on ${APP_NAME}.`
        },
        warnings: {
            heading: "Warnings",
            desc: `Players formally warned on ${APP_NAME}.`
        },
        kicks: {
            heading: "Kicks",
            desc: `Players formally kicked on ${APP_NAME}.`
        }
    } as const;

    let meta = $derived(titles[data.type]);
</script>

<svelte:head>
    <title>{meta.heading} | {APP_NAME}</title>
</svelte:head>

<article class="mt-12 text-center">
    <h1 class="text-3xl font-extrabold tracking-tight">{meta.heading}</h1>
    <p class="mt-2 text-sm text-muted-foreground">{meta.desc}</p>
</article>
<section class="container mx-auto mt-6">
    <Card.Root class="overflow-hidden py-0">
        <Table.Root>
            <Table.Header>
                <Table.Row class="uppercase">
                    <Table.Head>Player</Table.Head>
                    <Table.Head>Staff</Table.Head>
                    <Table.Head>Reason</Table.Head>
                    {#if data.type !== "warnings"}
                        <Table.Head>Date</Table.Head>
                    {/if}
                    {#if data.type !== "kicks"}
                        <Table.Head>Duration</Table.Head>
                        <Table.Head>Status</Table.Head>
                    {/if}
                </Table.Row>
            </Table.Header>
            <Table.Body>
                {#each data.entries as entry}
                    {const playerName = $derived(entry.history?.name)}
                    {const expired = $derived(data.type === "kicks" ? true : util.isExpired(entry.active, entry.until))}

                    <Table.Row>
                        <Table.Cell>
                            <a
                                href={entry.uuid ? `/player/${entry.uuid}` : "#"}
                                class="inline-flex items-center gap-2.5 font-semibold hover:text-primary"
                            >
                                <Avatar.Root class="h-7 w-7 rounded-md">
                                    <Avatar.Image src={util.playerAvatar(entry.uuid)} alt={playerName} />
                                    <Avatar.Fallback class="rounded-md text-[10px]">
                                        {playerName?.slice(0, 2)}
                                    </Avatar.Fallback>
                                </Avatar.Root>
                                <span>{playerName}</span>
                            </a>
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
                        {#if data.type !== "warnings"}
                            <Table.Cell class="whitespace-nowrap text-muted-foreground">
                                {util.formatEpoch(entry.time)}
                            </Table.Cell>
                        {/if}
                        {#if data.type !== "kicks"}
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
                        {/if}
                    </Table.Row>
                {/each}
            </Table.Body>
        </Table.Root>
    </Card.Root>
    <Card.Footer class="my-1 flex items-center justify-between text-xs text-muted-foreground">
        <span>
            Page <strong class="text-primary">{data.page}</strong>
            /
            <strong class="text-primary">{data.totalPages}</strong>
        </span>
        <div class="flex gap-2">
            <Button
                href="/{data.type}?page={data.page - 1}"
                variant="outline"
                size="sm"
                class={cn("h-8 text-xs", data.page <= 1 ? "invisible" : "")}
            >
                Previous
            </Button>
            <Button
                href="/{data.type}?page={data.page + 1}"
                variant="outline"
                size="sm"
                class={cn("h-8 text-xs", data.page >= data.totalPages ? "invisible" : "")}
            >
                Next
            </Button>
        </div>
    </Card.Footer>
</section>
