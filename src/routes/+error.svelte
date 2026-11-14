<!--
SPDX-FileCopyrightText: 2026 Damien Vesper <ldamienvesper@gmail.com>
SPDX-License-Identifier: AGPL-3.0-only
-->

<script lang="ts">
    import { APP_NAME } from "$app/env/public";
    import { asset } from "$app/paths";

    const { error } = $props();
</script>

<svelte:head>
    <title>Error | {APP_NAME}</title>
</svelte:head>

<article class="mx-auto mt-30 text-center">
    <h1 class="mb-2 text-8xl font-bold">{error.status}</h1>
    <p class="text-xl text-muted-foreground">{error.message}</p>
    <img
        src={asset("error.webp")}
        alt="Chicken in the cave? What's he gonna do?"
        class="mx-auto mt-10 w-3/4 rounded-2xl lg:w-1/3 2xl:w-1/4"
    />
</article>
