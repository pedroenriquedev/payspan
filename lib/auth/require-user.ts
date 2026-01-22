import { createClient } from "../supabase/server";

export async function requireUser() {
    const supabase =  await createClient();

    const {
        data: { user },
        error,
    } = await supabase.auth.getUser();

    if (error) {
        // session invalid/expired
        const err = new Error(error.message) as Error & {status?: number};
        err.status = 401;
        throw err;
    }

    if (!user) {
        const err = new Error('Unauthorized') as Error & {status?: number};
        err.status = 401;
        throw err;
    }

    return {supabase, user, userId: user.id};
}
