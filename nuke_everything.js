const PROJECT_ID = "695fd5450025fea7bf2e";
const API_KEY = "standard_c04b157306c5cf2cb9ec93cad65b0f6b569f1ed89bb84874918cd7014c2117f473f8a1dddc24c5fea3b7587641fad13a134e0c65584bec65078864997717f5bc0e6f88f5d6b55c7ae840912f3ca052635c27ee93c2218f9a78284a7417efaba910862d381e2ac70a3d7eb80c93b6ef491b30da591f8c0d727fe08525b9eca31e";
const ENDPOINT = "https://fra.cloud.appwrite.io/v1";
const DB_ID = "695ff0a4000f306a6184";
const USER_COLLECTION_ID = "695ff22b00291c494464";

async function nukeEverything() {
    try {
        // 1. Delete all Auth Users
        console.log("Fetching Auth users...");
        const authRes = await fetch(`${ENDPOINT}/users`, {
            headers: {
                "X-Appwrite-Project": PROJECT_ID,
                "X-Appwrite-Key": API_KEY,
                "Content-Type": "application/json"
            }
        });
        const authData = await authRes.json();
        
        for (const user of authData.users || []) {
            console.log(`Deleting Auth User: ${user.email}`);
            await fetch(`${ENDPOINT}/users/${user.$id}`, {
                method: "DELETE",
                headers: {
                    "X-Appwrite-Project": PROJECT_ID,
                    "X-Appwrite-Key": API_KEY
                }
            });
        }
        
        // 2. Delete all Database Users
        console.log("Fetching Database users...");
        const dbRes = await fetch(`${ENDPOINT}/databases/${DB_ID}/collections/${USER_COLLECTION_ID}/documents`, {
            headers: {
                "X-Appwrite-Project": PROJECT_ID,
                "X-Appwrite-Key": API_KEY,
                "Content-Type": "application/json"
            }
        });
        const dbData = await dbRes.json();
        
        for (const doc of dbData.documents || []) {
            console.log(`Deleting DB User Document: ${doc.email}`);
            await fetch(`${ENDPOINT}/databases/${DB_ID}/collections/${USER_COLLECTION_ID}/documents/${doc.$id}`, {
                method: "DELETE",
                headers: {
                    "X-Appwrite-Project": PROJECT_ID,
                    "X-Appwrite-Key": API_KEY
                }
            });
        }
        
        console.log("✅ Everything nuked! Starting completely fresh.");
    } catch (e) {
        console.error("Error:", e.message);
    }
}

nukeEverything();
