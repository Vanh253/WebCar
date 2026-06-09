import { Car } from "@/app/data/cars";
import ProductCard from "./ProductCard";

interface ProductGridProps {
  cars: Car[];
}

export default function ProductGrid({ cars }: ProductGridProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {cars.map((car) => (
        <ProductCard key={car.id} car={car} />
      ))}
    </div>
  );
}
