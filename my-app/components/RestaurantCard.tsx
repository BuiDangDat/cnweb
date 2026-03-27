import Link from "next/link";

export default function RestaurantCard({ restaurant }: { restaurant: any }) {
  return (
    <Link href={restaurant.href || "#"}>
      <div className="border rounded-md shadow hover:shadow-md transition overflow-hidden max-w-[350px] cursor-pointer">
        <img
          src={restaurant.imageUrl}
          alt={restaurant.name}
          className="w-full h-40 object-cover"
        />
        <div className="p-2">
          <h2 className="text-sm font-semibold truncate">{restaurant.name}</h2>
          <p className="text-gray-600 text-xs truncate">{restaurant.address}</p>
          <div className="flex justify-between items-center mt-1 text-xs text-gray-500">
            <span>📍 {restaurant.distance} km</span>
            {restaurant.rating && (
              <span>
                ⭐ {restaurant.rating} ({restaurant.reviews})
              </span>
            )}
          </div>
        </div>
      </div>
    </Link>
  );
}
