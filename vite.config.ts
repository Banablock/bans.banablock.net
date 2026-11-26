/*
 * SPDX-FileCopyrightText: 2026 Damien Vesper <ldamienvesper@gmail.com>
 * SPDX-License-Identifier: AGPL-3.0-only
 */

import adapter from "@sveltejs/adapter-bun";
import { sveltekit } from "@sveltejs/kit/vite";
import { vitePreprocess } from "@sveltejs/vite-plugin-svelte";
import tailwindcss from "@tailwindcss/vite";
import { defineConfig, type PluginOption, type ServerOptions } from "vite";
import { ViteImageOptimizer } from "vite-plugin-image-optimizer";

export default defineConfig(({ mode }) => {
    const isDev = mode === "development";

    const plugins: PluginOption[] = [
        tailwindcss({
            optimize: false
        }),
        sveltekit({
            adapter: adapter({ precompress: true }),
            compilerOptions: {
                // Force runes mode for the project, except for libraries. Can be removed in svelte 6.
                runes: ({ filename }) => (filename.split(/[/\\]/).includes("node_modules") ? undefined : true)
            },
            preprocess: vitePreprocess()
        })
    ];

    if (!isDev) plugins.push(ViteImageOptimizer({ logStats: true }));

    const serverOptions: ServerOptions = {
        host: "127.0.0.1",
        port: 3000,
        strictPort: true
    };

    return {
        build: {
            rolldownOptions: {
                checks: {
                    bundlerTimings: false
                }
            }
        },
        clearScreen: false,
        dev: {
            sourcemap: {
                css: isDev
            }
        },
        json: {
            stringify: true
        },
        plugins,
        preview: serverOptions,
        server: serverOptions
    };
});
