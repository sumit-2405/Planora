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
                accountId: "test_null_image_123",
                email: "testnull@example.com",
                name: "Test User",
                imageUrl: null,
                joinedAt: new Date().toISOString(),
                status: "user"
            }
        );
        console.log("Successfully created user with null image:", res);
        
        // Cleanup
        await database.deleteDocument("695ff0a4000f306a6184", "695ff22b00291c494464", res.$id);
    } catch (e) {
        console.error("Error creating user with null image:", e.message);
    }
}

testCreateUser();
