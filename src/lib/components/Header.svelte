<!--
SPDX-FileCopyrightText: 2026 Damien Vesper <ldamienvesper@gmail.com>
SPDX-License-Identifier: AGPL-3.0-only
-->

<script lang="ts">
    import { APP_NAME } from "$app/env/public";
    import { goto } from "$app/navigation";
    import { asset } from "$app/paths";
    import { page } from "$app/state";
    import House from "@lucide/svelte/icons/house";
    import LogOut from "@lucide/svelte/icons/log-out";
    import MessageSquareOff from "@lucide/svelte/icons/message-square-off";
    // import Store from "@lucide/svelte/icons/store";
    import Scale from "@lucide/svelte/icons/scale";
    import Search from "@lucide/svelte/icons/search";
    import ShieldBan from "@lucide/svelte/icons/shield-ban";
    import TriangleAlert from "@lucide/svelte/icons/triangle-alert";

    import { Badge } from "#lib/components/ui/badge/index.ts";
    import { Button } from "#lib/components/ui/button/index.ts";
    import { Input } from "#lib/components/ui/input/index.ts";

    const { data }: { data: Record<"bans" | "mutes" | "warnings" | "kicks", number> } = $props();

    const leftNavLinks = [
        { href: `https://banablock.net`, label: "Home", icon: House },
        // { href: `https://store.banablock.net`, label: "Store", icon: Store },
        { href: `https://banablock.net/rules`, label: "Rules", icon: Scale }
    ];

    const rightNavLinks = $derived([
        { href: "/bans", label: "Bans", icon: ShieldBan, value: data.bans },
        { href: "/mutes", label: "Mutes", icon: MessageSquareOff, value: data.mutes },
        { href: "/warnings", label: "Warnings", icon: TriangleAlert, value: data.warnings },
        { href: "/kicks", label: "Kicks", icon: LogOut, value: data.kicks }
    ]);

    let searchQuery = $state("");

    function handleSearch(e: SubmitEvent): void {
        e.preventDefault();

        const trimmed = searchQuery.trim();
        if (!trimmed) return;

        goto(`/player/${encodeURIComponent(trimmed)}`);
        searchQuery = "";
    }
</script>

<header class="sticky top-0 z-100 border-b border-border bg-slate-900/45 py-3 tracking-tight backdrop-blur-md">
    <div class="container mx-auto text-primary">
        <nav class="flex flex-col items-start gap-2 text-sm font-semibold xl:flex-row xl:items-center">
            <a href="/" class="me-4 flex gap-1 text-xl font-bold hover:underline">
                <img src={asset("logo.webp")} alt="{APP_NAME} logo" class="w-8" />
                <span class="text-primary">{APP_NAME}</span>
                <span class="text-white">Bans</span>
            </a>
            {#each leftNavLinks as link}
                {const Icon = $derived(link.icon)}
                <Button
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    variant="ghost"
                    size="sm"
                    class="gap-1.5 text-muted-foreground hover:text-foreground"
                >
                    <Icon class="h-3.5 w-3.5" />
                    {link.label}
                </Button>
            {/each}
            <div class="flex-1"></div>
            {#each rightNavLinks as link}
                {const active = $derived(page.url.pathname === link.href)}
                {const Icon = $derived(link.icon)}
                <Button
                    href={link.href}
                    variant={active ? "secondary" : "ghost"}
                    size="sm"
                    class="gap-1.5 {active
                        ? 'text-foreground hover:bg-secondary'
                        : 'text-muted-foreground hover:text-foreground'}"
                >
                    <Icon class="h-3.5 w-3.5 {active ? 'text-primary' : ''}" />
                    {link.label}
                    <Badge variant="secondary" class="text-[11px] font-medium">{link.value}</Badge>
                </Button>
            {/each}
            <form class="relative hidden sm:block" onsubmit={handleSearch}>
                <Search
                    class="pointer-events-none absolute top-1/2 left-2.5 h-3.5 w-3.5 -translate-y-1/2 text-muted-foreground"
                />
                <Input
                    type="text"
                    bind:value={searchQuery}
                    placeholder="Search player or UUID..."
                    class="h-9 w-48 bg-card pl-8 lg:w-60"
                />
            </form>
        </nav>
    </div>
</header>
