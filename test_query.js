import { Client, Databases, Query } from "appwrite";

const client = new Client()
    .setEndpoint("https://fra.cloud.appwrite.io/v1")
    .setProject("695fd5450025fea7bf2e");

const database = new Databases(client);

async function checkQuery() {
    try {
        const res = await database.listDocuments(
            "695ff0a4000f306a6184", 
            "695ff22b00291c494464",
            [Query.equal("accountId", "fake_id_123")]
        );
        console.log("Total users for fake ID:", res.total);
        console.log("Users:", res.documents.map(d => ({
            name: d.name,
            email: d.email
        })));
    } catch (e) {
        console.error("Error fetching users:", e.message);
    }
}

checkQuery();
