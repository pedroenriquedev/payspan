import { supabaseAdmin } from "../supabase/admin";

export default async function syncItemTransactions(itemId: string) {
    try {
        let { data, error } = await supabaseAdmin
        .from('plaid_item_cursors')
        .select("*")
        // Filters
        .eq('item_id', itemId)
        .single()

        if (error) return new Error('Invalid Supabase call. Try again.')

        return data;
    } catch (error) {
        throw new Error('Error retrieving Item from database. Try again.')
    }
}