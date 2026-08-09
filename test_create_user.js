import { Client, Databases, ID } from "appwrite";

const client = new Client()
    .setEndpoint("https://fra.cloud.appwrite.io/v1")
    .setProject("695fd5450025fea7bf2e");

const database = new Databases(client);

async function testCreateUser() {
    try {
        const res = await database.createDocument(
            "695ff0a4000f306a6184", 
            "695ff22b00291c494464",
            ID.unique(),
            {
                accountId: "test_account_id_123",
                email: "test@example.com",
                name: "Test User",
                imageUrl: "https://example.com/image.jpg",
                joinedAt: new Date().toISOString(),
                status: "user"
            }
        );
        console.log("Successfully created user:", res);
        
        // Cleanup
        await database.deleteDocument("695ff0a4000f306a6184", "695ff22b00291c494464", res.$id);
        console.log("Deleted test user");
    } catch (e) {
        console.error("Error creating user:", e.message);
    }
}

testCreateUser();
