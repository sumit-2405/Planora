import {Header, TripCard} from "../../../components";
import {type LoaderFunctionArgs, type ActionFunctionArgs, useSearchParams, useSubmit} from "react-router";
import {getAllTrips, getTripById, deleteTrip} from "~/appwrite/trips";
import {parseTripData} from "~/lib/utils";
import type {Route} from './+types/trips'
import {useState} from "react";
import {PagerComponent} from "@syncfusion/ej2-react-grids";

import { getUser, getUsersByAccountIds } from "~/appwrite/auth";

export const clientAction = async ({ request }: ActionFunctionArgs) => {
    const formData = await request.formData();
    const intent = formData.get("intent");
    const tripId = formData.get("tripId") as string;
    
    const user = await getUser();
    const isAdmin = user?.email === 'admin@tourvisto.com' || user?.status === 'admin';

    if (intent === "delete" && tripId && isAdmin) {
        const success = await deleteTrip(tripId);
        if (success) {
            // Trigger a reload by returning something, Remix handles the revalidation automatically.
            return { success: true };
        }
    }
    return { success: false };
}

export const clientLoader = async ({ request }: LoaderFunctionArgs) => {
    const url = new URL(request.url);
    const page = parseInt(url.searchParams.get('page') || '1', 10);
    const limit = 8;
    const offset = (page - 1) * limit;

    const user = await getUser();
    const isAdmin = user?.email === 'admin@tourvisto.com' || user?.status === 'admin';

    const { allTrips, total } = await getAllTrips(limit, offset, isAdmin ? undefined : user?.accountId);

    // If admin, resolve user names
    let userProfiles: Record<string, any> = {};
    if (isAdmin && allTrips.length > 0) {
        const accountIds = Array.from(new Set(allTrips.map(t => t.userId).filter(Boolean)));
        if (accountIds.length > 0) {
            const profiles = await getUsersByAccountIds(accountIds as string[]);
            profiles.forEach(p => {
                userProfiles[p.accountId] = p;
            });
        }
    }

    return {
        isAdmin,
        trips: allTrips.map((trip) => {
            const parsed = parseTripData(trip.tripDetail);
            return {
                id: trip.$id,
                ...parsed,
                imageUrls: trip.imageUrls ?? [],
                creatorName: userProfiles[trip.userId]?.name || undefined,
            }
        }),
        total
    }
}

const Trips = ({ loaderData }: Route.ComponentProps) => {
    const trips = loaderData.trips as (Trip & { creatorName?: string })[] | [];
    const isAdmin = loaderData.isAdmin;
    const submit = useSubmit();

    const [searchParams] = useSearchParams();
    const initialPage = Number(searchParams.get('page') || '1')

    const [currentPage, setCurrentPage] = useState(initialPage);

    const handlePageChange = (page: number) => {
        setCurrentPage(page);
        window.location.search = `?page=${page}`
    }

    const handleDelete = (tripId: string) => {
        const formData = new FormData();
        formData.append("intent", "delete");
        formData.append("tripId", tripId);
        submit(formData, { method: "post" });
    }

    return (
        <main className="all-users wrapper">
            <Header
                title="Trips"
                description="View and edit AI-generated travel plans"
                ctaText="Create a trip"
                ctaUrl="/trips/create"
            />

            <section>
                <h1 className="p-24-semibold text-dark-100 mb-4">
                    Manage Created Trips
                </h1>

                <div className="trip-grid mb-4">
                    {trips.map((trip) => (
                        <TripCard
                            key={trip.id}
                            id={trip.id}
                            name={trip.name}
                            imageUrl={trip.imageUrls[0]}
                            location={trip.itinerary?.[0]?.location ?? ""}
                            tags={[trip.interests, trip.travelStyle]}
                            price={trip.estimatedPrice}
                            creatorName={trip.creatorName}
                            isAdmin={isAdmin}
                            onDelete={handleDelete}
                        />
                    ))}
                </div>

                <PagerComponent
                    totalRecordsCount={loaderData.total}
                    pageSize={8}
                    currentPage={currentPage}
                    click={(args) => handlePageChange(args.currentPage)}
                    cssClass="!mb-4"
                />
            </section>
        </main>
    )
}
export default Trips
