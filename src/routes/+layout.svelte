<!--
SPDX-FileCopyrightText: 2026 Damien Vesper <ldamienvesper@gmail.com>
SPDX-License-Identifier: AGPL-3.0-only
-->

<script lang="ts">
    import { APP_DESCRIPTION, APP_NAME } from "$app/env/public";
    import { asset } from "$app/paths";
    import { page } from "$app/state";

    import Footer from "#lib/components/Footer.svelte";
    import Header from "#lib/components/Header.svelte";

    import "#lib/css/index.css";

    const { children, data } = $props();
</script>

<svelte:head>
    <title>Punishments | {APP_NAME}</title>
    <meta name="description" content={APP_DESCRIPTION} />

    <link rel="canonical" href="{page.url.origin}{page.url.pathname}" />

    <meta property="og:type" content="website" />
    <meta property="og:site_name" content="Punishments | {APP_NAME}" />
    <meta property="og:title" content="Punishments | {APP_NAME}" />
    <meta property="og:description" content="" />
    <meta property="og:image" content={asset("favicon.ico")} />
    <meta property="og:url" content="{page.url.origin}{page.url.pathname}" />

    <meta name="twitter:card" content="summary_large_image" />
</svelte:head>

<div class="flex min-h-screen flex-col bg-background text-foreground selection:bg-primary/30">
    <div class="absolute inset-0 opacity-50">
        <img src={asset("splash.webp")} alt="Banablock background" class="h-full w-full object-cover" />
    </div>
    <div class="absolute inset-0 bg-linear-to-b from-slate-950/60 via-slate-900/75 to-slate-950"></div>
    <Header {data} />
    <main class="z-1 flex-1">
        {@render children()}
    </main>
    <Footer />
</div>

<style>
</style>
