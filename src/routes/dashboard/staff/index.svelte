<script lang="ts">
    import { createQuery, keepPreviousData } from "@tanstack/svelte-query";
    import {
        DownloadIcon,
        PrinterIcon,
        SearchIcon,
        XIcon,
    } from "@lucide/svelte";
    import {
        createTable,
        tableFeatures,
        rowPaginationFeature,
        type PaginationState,
    } from "@tanstack/svelte-table";
    import { client } from "../../../lib/api.js";
    import type { PrintFile } from "../../../lib/types.js";
    import { formatFileSize } from "../../../lib/utils.js";
    import MarkPrintedButton from "../../../components/MarkPrintedButton.svelte";

    let search = $state("");
    let debouncedSearch = $state("");

    $effect(() => {
        const value = search.trim();
        const timer = setTimeout(() => {
            debouncedSearch = value;
            pagination.pageIndex = 0;
        }, 1000);
        return () => clearTimeout(timer);
    });

    const features = tableFeatures({ rowPaginationFeature });

    let pagination = $state<PaginationState>({ pageIndex: 0, pageSize: 20 });

    const query = createQuery(() => ({
        queryKey: [
            "files",
            pagination.pageIndex,
            pagination.pageSize,
            debouncedSearch,
        ],
        queryFn: async () => {
            const { data, error } = await client.api.v1[
                "print-service"
            ].files.get({
                query: {
                    pageIndex: pagination.pageIndex,
                    pageSize: pagination.pageSize,
                    search: debouncedSearch || undefined,
                },
                fetch: { credentials: "include" },
            });
            if (error) throw new Error(String(error.value));
            return data.data;
        },
        placeholderData: keepPreviousData,
    }));

    const table = createTable({
        features,
        columns: [],
        get data() {
            return query.data?.rows ?? [];
        },
        get rowCount() {
            return query.data?.rowCount ?? 0;
        },
        manualPagination: true,
        state: {
            get pagination() {
                return pagination;
            },
        },
        onPaginationChange: (updater) => {
            pagination =
                typeof updater === "function" ? updater(pagination) : updater;
        },
    });

    const headers = [
        "Pickup Code",
        "File",
        "Uploaded by",
        "Type",
        "Pages",
        "Colour",
        "Amount",
        "Status",
        "Uploaded",
        "",
    ];

    const fmtDate = (d: Date | string | null) =>
        d
            ? new Date(d).toLocaleString("en-NG", {
                  dateStyle: "medium",
                  timeStyle: "short",
              })
            : "-";

    const statusClass = (s: PrintFile["status"]) =>
        ({
            printed: "bg-primary text-primary-foreground",
            "in queue": "bg-primary/10 text-primary",
            "awaiting payment": "border border-muted text-foreground",
            "pending upload": "border border-muted text-muted",
            "upload failed": "bg-red-500 text-white",
        })[s];

    let busy = $state<Record<string, "download" | "print" | undefined>>({});

    async function fetchBlob(file: PrintFile) {
        const { data, error } = await client.api.v1["print-service"].files[
            "get-download-url"
        ]({ fileId: file.id }).get({ fetch: { credentials: "include" } });
        if (error) throw new Error(String(error.value));

        const res = await fetch(data.data.url);
        if (!res.ok) throw new Error("Could not load file");
        return res.blob();
    }

    async function downloadFile(file: PrintFile) {
        busy[file.id] = "download";
        try {
            const objectUrl = URL.createObjectURL(await fetchBlob(file));
            const a = document.createElement("a");
            a.href = objectUrl;
            a.download = file.fileName;
            a.click();
            URL.revokeObjectURL(objectUrl);
        } catch (e) {
            console.error(e);
            alert("Download failed");
        } finally {
            busy[file.id] = undefined;
        }
    }

    async function printFile(file: PrintFile) {
        busy[file.id] = "print";
        try {
            const objectUrl = URL.createObjectURL(await fetchBlob(file));
            const iframe = document.createElement("iframe");
            iframe.style.cssText = "position:fixed;width:0;height:0;border:0;";
            iframe.src = objectUrl;
            iframe.onload = () => {
                const win = iframe.contentWindow!;
                win.onafterprint = () => {
                    iframe.remove();
                    URL.revokeObjectURL(objectUrl);
                };
                win.focus();
                win.print();
            };
            document.body.appendChild(iframe);
        } catch (e) {
            console.error(e);
            alert("Could not print file");
        } finally {
            busy[file.id] = undefined;
        }
    }

    const canAct = (f: PrintFile) =>
        f.status !== "pending upload" && f.status !== "upload failed";
</script>

<div class="size-full flex flex-col gap-4 p-4">
    <div class="relative max-w-md">
        <SearchIcon
            class="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted"
        />
        <input
            type="text"
            bind:value={search}
            placeholder="Search by pickup code or user..."
            class="w-full rounded-2xl border border-muted bg-background py-2 pl-9 pr-9 text-sm focus:border-primary"
        />
        {#if search}
            <button
                class="absolute right-3 top-1/2 -translate-y-1/2 text-muted hover:text-foreground"
                onclick={() => (search = "")}
                aria-label="Clear search"
            >
                <XIcon class="size-4" />
            </button>
        {/if}
    </div>

    <div class="overflow-x-auto rounded-2xl border border-muted">
        <table class="w-full text-left text-sm">
            <thead class="gradient-bg rounded-none">
                <tr>
                    {#each headers as h}
                        <th class="whitespace-nowrap px-4 py-3 font-medium"
                            >{h}</th
                        >
                    {/each}
                </tr>
            </thead>

            <tbody>
                {#each table.getRowModel().rows as row (row.id)}
                    {@const f = row.original}
                    <tr
                        class="border-t border-muted transition-colors hover:bg-primary/5"
                    >
                        <td
                            class="px-4 py-3 font-mono font-medium tracking-wider"
                            >{f.pickupCode ?? "-"}</td
                        >
                        <td class="px-4 py-3">
                            <div
                                class="max-w-64 truncate font-medium"
                                title={f.fileName}
                            >
                                {f.fileName}
                            </div>
                            <small class="text-muted"
                                >{formatFileSize(f.fileSize)}</small
                            >
                        </td>
                        <td class="px-4 py-3">
                            <div>
                                {f.user?.firstName}
                                {f.user?.lastName ?? ""}
                            </div>
                            {#if f.user?.username}
                                <small class="text-muted"
                                    >@{f.user.username}</small
                                >
                            {/if}
                        </td>
                        <td class="px-4 py-3 uppercase text-muted"
                            >{f.fileType}</td
                        >
                        <td class="px-4 py-3">{f.pages ?? "-"}</td>
                        <td class="px-4 py-3 capitalize">{f.texture ?? "-"}</td>
                        <td class="px-4 py-3"
                            >{f.amount != null
                                ? `₦${((f.amount || 0) / 100).toLocaleString()}`
                                : "-"}</td
                        >
                        <td class="px-4 py-3">
                            <span
                                class="whitespace-nowrap rounded-full px-2.5 py-1 text-xs font-medium capitalize {statusClass(
                                    f.status,
                                )}"
                            >
                                {f.status}
                            </span>
                        </td>
                        <td class="whitespace-nowrap px-4 py-3 text-muted"
                            >{fmtDate(f.uploadedAt)}</td
                        >
                        <td class="px-4 py-3">
                            <div class="flex items-center justify-end gap-2">
                                <button
                                    class="btn btn-secondary px-3"
                                    title="Download"
                                    disabled={!canAct(f) || !!busy[f.id]}
                                    onclick={() => downloadFile(f)}
                                >
                                    <DownloadIcon class="size-4" />
                                    <span class="hidden lg:inline"
                                        >{busy[f.id] === "download"
                                            ? "..."
                                            : "Download"}</span
                                    >
                                </button>
                                <MarkPrintedButton file={f} />
                                <button
                                    class="btn btn-primary px-3 hidden"
                                    title="Print"
                                    disabled={!canAct(f) || !!busy[f.id]}
                                    onclick={() => printFile(f)}
                                >
                                    <PrinterIcon class="size-4" />
                                    <span class="hidden lg:inline"
                                        >{busy[f.id] === "print"
                                            ? "..."
                                            : "Print"}</span
                                    >
                                </button>
                            </div>
                        </td>
                    </tr>
                {:else}
                    <tr>
                        <td
                            colspan={headers.length}
                            class="px-4 py-10 text-center text-muted"
                        >
                            {query.isPending
                                ? "Loading files..."
                                : debouncedSearch
                                  ? `No files match "${debouncedSearch}"`
                                  : "No files yet"}
                        </td>
                    </tr>
                {/each}
            </tbody>
        </table>
    </div>

    <div class="flex flex-wrap items-center justify-between gap-3">
        <small class="text-muted">
            {query.data?.rowCount ?? 0} files · Page {pagination.pageIndex + 1} of
            {Math.max(table.getPageCount(), 1)}
        </small>

        <div class="flex items-center gap-2">
            <button
                class="btn btn-secondary"
                onclick={() => table.previousPage()}
                disabled={!table.getCanPreviousPage()}
            >
                Previous
            </button>
            <button
                class="btn btn-primary"
                onclick={() => table.nextPage()}
                disabled={!table.getCanNextPage()}
            >
                Next
            </button>

            <select
                class="rounded border border-muted bg-background px-2 py-2 text-sm"
                value={pagination.pageSize}
                onchange={(e) =>
                    table.setPageSize(Number(e.currentTarget.value))}
            >
                {#each [10, 20, 50, 100] as size}
                    <option value={size}>{size} / page</option>
                {/each}
            </select>
        </div>
    </div>
</div>
