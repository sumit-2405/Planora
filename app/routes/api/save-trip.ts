import {type ActionFunctionArgs, data} from "react-router";
import {appwriteConfig, database} from "~/appwrite/client";
import {ID} from "appwrite";
import {createProduct} from "~/lib/stripe";
import {parseTripData} from "~/lib/utils";

export const action = async ({ request }: ActionFunctionArgs) => {
    try {
        const { trip, imageUrls, userId } = await request.json();

        if (!trip || !userId) {
            return new Response(JSON.stringify({ error: "Missing required fields" }), { status: 400 });
        }

        const result = await database.createDocument(
            appwriteConfig.databaseId,
            appwriteConfig.tripCollectionId,
            ID.unique(),
            {
                tripDetail: typeof trip === 'string' ? trip : JSON.stringify(trip),
                createdAt: new Date().toISOString(),
                imageUrls: imageUrls || [],
                userId,
            }
        )

        const tripDetail = parseTripData(result.tripDetail) as Trip;
        const tripPrice = parseInt(tripDetail.estimatedPrice.replace('$', ''), 10)
        
        try {
            const paymentLink = await createProduct(
                tripDetail.name,
                tripDetail.description,
                imageUrls,
                tripPrice,
                result.$id
            )

            await database.updateDocument(
                appwriteConfig.databaseId,
                appwriteConfig.tripCollectionId,
                result.$id,
                {
                    payment_link: paymentLink.url
                }
            )
        } catch (stripeError) {
            console.warn("Stripe integration failed. Skipping payment link generation.", stripeError);
        }

        return data({ id: result.$id })
    } catch (e: any) {
        console.error('Error saving travel plan: ', e);
        return new Response(
            JSON.stringify({ error: e.message || 'Failed to save travel plan' }), 
            { status: 500, headers: { 'Content-Type': 'application/json' } }
        );
    }
}
