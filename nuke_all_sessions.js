const PROJECT_ID = "695fd5450025fea7bf2e";
const API_KEY = "standard_c04b157306c5cf2cb9ec93cad65b0f6b569f1ed89bb84874918cd7014c2117f473f8a1dddc24c5fea3b7587641fad13a134e0c65584bec65078864997717f5bc0e6f88f5d6b55c7ae840912f3ca052635c27ee93c2218f9a78284a7417efaba910862d381e2ac70a3d7eb80c93b6ef491b30da591f8c0d727fe08525b9eca31e";
const ENDPOINT = "https://fra.cloud.appwrite.io/v1";

async function nukeAllSessions() {
    try {
        console.log("Fetching users...");
        const response = await fetch(`${ENDPOINT}/users`, {
            headers: {
                "X-Appwrite-Project": PROJECT_ID,
                "X-Appwrite-Key": API_KEY,
                "Content-Type": "application/json"
            }
        });
        
        if (!response.ok) {
            throw new Error(`Failed to fetch users: ${response.statusText}`);
        }
        
        const data = await response.json();
        console.log(`Found ${data.total} users. Deleting all sessions...`);
        
        for (const user of data.users) {
            console.log(`Deleting sessions for user: ${user.email} (${user.$id})`);
            const delResponse = await fetch(`${ENDPOINT}/users/${user.$id}/sessions`, {
                method: "DELETE",
                headers: {
                    "X-Appwrite-Project": PROJECT_ID,
                    "X-Appwrite-Key": API_KEY
                }
            });
            
            if (delResponse.ok) {
                console.log(`✅ Successfully nuked sessions for ${user.email}`);
            } else {
                console.error(`❌ Failed to nuke sessions for ${user.email}: ${delResponse.statusText}`);
            }
        }
        
        console.log("All sessions nuked! You can now log in safely.");
    } catch (e) {
        console.error("Error nuking sessions:", e.message);
    }
}

nukeAllSessions();
