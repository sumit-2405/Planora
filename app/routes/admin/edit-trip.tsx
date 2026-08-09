import type {LoaderFunctionArgs} from "react-router";
import {getTripById} from "~/appwrite/trips";
import {Header} from "../../../components";
import type { Route } from './+types/edit-trip';
import {useState} from "react";
import {useNavigate} from "react-router";
import {parseTripData} from "~/lib/utils";
import {ButtonComponent} from "@syncfusion/ej2-react-buttons";
import {cn} from "~/lib/utils";

export const loader = async ({ params }: LoaderFunctionArgs) => {
    const { tripId } = params;
    if(!tripId) throw new Error ('Trip ID is required');

    const trip = await getTripById(tripId);
    return { trip };
}

const EditTrip = ({ loaderData }: Route.ComponentProps) => {
    const navigate = useNavigate();
    const trip = loaderData?.trip;
    const tripData = parseTripData(trip?.tripDetail);

    const [formData, setFormData] = useState({
        name: tripData?.name || '',
        description: tripData?.description || '',
        estimatedPrice: tripData?.estimatedPrice || '',
    });
    
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        setError(null);

        try {
            const updatedTripData = {
                ...tripData,
                name: formData.name,
                description: formData.description,
                estimatedPrice: formData.estimatedPrice,
            };

            const response = await fetch('/api/update-trip', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    tripId: trip.$id,
                    tripDetail: updatedTripData
                })
            });

            const result = await response.json();
            if (result?.id) {
                navigate(`/trips/${result.id}`);
            } else {
                setError(result?.error || 'Failed to update trip');
            }
        } catch (err: any) {
            setError(err.message || 'An unexpected error occurred');
        } finally {
            setLoading(false);
        }
    };

    return (
        <main className="flex flex-col gap-10 pb-20 wrapper">
            <Header title="Edit Trip" description="Update the basic details of your trip" />

            <section className="mt-2.5 wrapper-md">
                <form className="trip-form" onSubmit={handleSubmit}>
                    <div>
                        <label htmlFor="name">Trip Name</label>
                        <input
                            id="name"
                            name="name"
                            type="text"
                            value={formData.name}
                            onChange={handleChange}
                            className="form-input placeholder:text-gray-100"
                            required
                        />
                    </div>

                    <div>
                        <label htmlFor="description">Description</label>
                        <textarea
                            id="description"
                            name="description"
                            value={formData.description}
                            onChange={handleChange}
                            className="form-input placeholder:text-gray-100 min-h-[120px] resize-y"
                            required
                        />
                    </div>

                    <div>
                        <label htmlFor="estimatedPrice">Estimated Price (e.g. $1500)</label>
                        <input
                            id="estimatedPrice"
                            name="estimatedPrice"
                            type="text"
                            value={formData.estimatedPrice}
                            onChange={handleChange}
                            className="form-input placeholder:text-gray-100"
                            required
                        />
                    </div>

                    <div className="bg-gray-200 h-px w-full" />

                    {error && (
                        <div className="error">
                            <p>{error}</p>
                        </div>
                    )}
                    
                    <footer className="flex gap-4 px-6 w-full mt-4">
                        <ButtonComponent 
                            type="button" 
                            className="!h-12 flex-1"
                            cssClass="e-outline"
                            disabled={loading}
                            onClick={() => navigate(`/trips/${trip.$id}`)}
                        >
                            Cancel
                        </ButtonComponent>
                        
                        <ButtonComponent 
                            type="submit" 
                            className="button-class !h-12 flex-1" 
                            disabled={loading}
                        >
                            <img src={`/assets/icons/${loading ? 'loader.svg' : 'magic-star.svg'}`} className={cn("size-5", {'animate-spin': loading})} />
                            <span className="p-16-semibold text-white">
                                {loading ? 'Saving...' : 'Save Changes'}
                            </span>
                        </ButtonComponent>
                    </footer>
                </form>
            </section>
        </main>
    )
}

export default EditTrip;
