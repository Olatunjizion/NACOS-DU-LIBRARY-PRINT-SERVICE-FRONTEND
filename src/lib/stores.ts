import { writable } from "svelte/store";
import { PrintStages, type PrintFile, type User } from "./types.js";

export const currentUser = writable<User|null>(null)

export const printStagesStore = writable<{
    file: File | null | undefined,
    currentStep: PrintStages,
    texture: 'black and white' | 'colored',
    fileRecord: PrintFile | null
}>({
    currentStep: PrintStages.SELECT,
    file: null,
    texture: 'black and white',
    fileRecord: null,
})