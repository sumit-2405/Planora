import { Client, Databases } from "appwrite";

const client = new Client()
    .setEndpoint("https://fra.cloud.appwrite.io/v1")
    .setProject("695fd5450025fea7bf2e");

const database = new Databases(client);

async function checkTrips() {
    try {
        const res = await database.listDocuments("695ff0a4000f306a6184", "695ff2a60015d326bede");
        console.log("Total trips:", res.total);
        console.log("Trips:", res.documents.map(d => ({
            name: d.name,
            userId: d.userId
        })));
    } catch (e) {
        console.error("Error fetching trips:", e.message);
    }
}

checkTrips();
