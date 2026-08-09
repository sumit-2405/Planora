const PROJECT_ID = "695fd5450025fea7bf2e";
const API_KEY = "standard_c04b157306c5cf2cb9ec93cad65b0f6b569f1ed89bb84874918cd7014c2117f473f8a1dddc24c5fea3b7587641fad13a134e0c65584bec65078864997717f5bc0e6f88f5d6b55c7ae840912f3ca052635c27ee93c2218f9a78284a7417efaba910862d381e2ac70a3d7eb80c93b6ef491b30da591f8c0d727fe08525b9eca31e";
const ENDPOINT = "https://fra.cloud.appwrite.io/v1";

async function changeTripsOwner() {
    try {
        console.log("Fetching trips...");
        const response = await fetch(`${ENDPOINT}/databases/695ff0a4000f306a6184/collections/695ff2a60015d326bede/documents`, {
            headers: {
                "X-Appwrite-Project": PROJECT_ID,
                "X-Appwrite-Key": API_KEY,
                "Content-Type": "application/json"
            }
        });
        
        const data = await response.json();
        
        for (const trip of data.documents) {
            console.log(`Changing owner of trip: ${trip.$id}`);
            await fetch(`${ENDPOINT}/databases/695ff0a4000f306a6184/collections/695ff2a60015d326bede/documents/${trip.$id}`, {
                method: "PATCH",
                headers: {
                    "X-Appwrite-Project": PROJECT_ID,
                    "X-Appwrite-Key": API_KEY,
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    data: {
                        userId: "some_other_user_id_123"
                    }
                })
            });
        }
        
        console.log("✅ All trips now belong to a different user!");
    } catch (e) {
        console.error("Error:", e.message);
    }
}

changeTripsOwner();
