import type { Hooks } from "sv-router";
import { get } from "svelte/store";
import { currentUser } from "../../../lib/stores.js";
import { navigate } from "sv-router/generated";



export default {
    beforeLoad() {
        const user = get(currentUser)

        if(!user) throw navigate('/auth/login')

        if(user.role == 'user') throw navigate('/dashboard')
    },
} satisfies Hooks