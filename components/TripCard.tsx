import {Link, useLocation} from "react-router";
import {ChipDirective, ChipListComponent, ChipsDirective} from "@syncfusion/ej2-react-buttons";
import {cn, getFirstWord} from "~/lib/utils";

const TripCard = ({ id, name, location, imageUrl, tags, price, creatorName, isAdmin, onDelete }: TripCardProps & { creatorName?: string, isAdmin?: boolean, onDelete?: (id: string) => void }) => {
    const path = useLocation();

    return (
        <Link to={path.pathname === '/' || path.pathname.startsWith('/travel') ? `/travel/${id}` : `/trips/${id}`} className="trip-card">
            <img src={imageUrl} alt={name} />

            <article>
                <h2>{name}</h2>
                <figure>
                    <img
                        src="/assets/icons/location-mark.svg"
                        alt="location" className="size-4"
                    />
                    <figcaption>{location}</figcaption>
                </figure>
            </article>

            <div className="mt-5 pl-[18px] pr-3.5 pb-5">
                <ChipListComponent id="travel-chip">
                    <ChipsDirective>
                        {tags?.map((tag, index) => (
                            <ChipDirective
                                key={index}
                                text={getFirstWord(tag)}
                                cssClass={cn(index===1
                                ? '!bg-pink-50 !text-pink-500'
                                : '!bg-success-50 !text-success-700')}
                            />
                        ))}
                    </ChipsDirective>
                </ChipListComponent>
            </div>

            <article className="tripCard-pill">{price}</article>

            {isAdmin && onDelete && (
                <div 
                    role="button"
                    tabIndex={0}
                    onClick={(e) => {
                        e.preventDefault(); // Prevent triggering the Link
                        e.stopPropagation();
                        if (confirm('Are you sure you want to delete this trip?')) {
                            onDelete(id);
                        }
                    }}
                    className="absolute top-2 right-2 bg-red-100 p-2 rounded-full hover:bg-red-200 transition-colors z-50 cursor-pointer"
                    title="Delete Trip"
                >
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-red-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                    </svg>
                </div>
            )}

            {creatorName && (
                <div className="absolute top-2 left-2 bg-white/90 backdrop-blur-sm px-2 py-1 rounded-md text-xs font-semibold text-gray-700 shadow-sm z-10">
                    By {creatorName}
                </div>
            )}
        </Link>
    )
}
export default TripCard
