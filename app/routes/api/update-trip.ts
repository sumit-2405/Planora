import {type ActionFunctionArgs, data} from "react-router";
import {appwriteConfig, database} from "~/appwrite/client";

export const action = async ({ request }: ActionFunctionArgs) => {
    try {
        const { tripId, tripDetail } = await request.json();

        if (!tripId || !tripDetail) {
            return new Response(JSON.stringify({ error: "Missing required fields" }), { status: 400 });
        }

        const result = await database.updateDocument(
            appwriteConfig.databaseId,
            appwriteConfig.tripCollectionId,
            tripId,
            {
                tripDetail: typeof tripDetail === 'string' ? tripDetail : JSON.stringify(tripDetail),
            }
        )

        return data({ id: result.$id })
    } catch (e: any) {
        console.error('Error updating travel plan: ', e);
        return new Response(
            JSON.stringify({ error: e.message || 'Failed to update travel plan' }), 
            { status: 500, headers: { 'Content-Type': 'application/json' } }
        );
    }
}
