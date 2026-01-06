// ProductCard component - refined card with subtle hover effects
import { Card, CardContent } from "@/components/ui/card";
import StatusBadge from "./StatusBadge";

const ProductCard = ({ product, onClick }) => (
    <Card
        onClick={onClick}
        className="cursor-pointer transition-all duration-200 hover:shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
        tabIndex={0}
        onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                onClick();
            }
        }}
    >
        <CardContent className="p-4 space-y-2">
            <div className="flex justify-between">
                <h3 className="font-medium">{product.name}</h3>
                <StatusBadge status={product.status} />
            </div>
            <p className="text-sm text-muted-foreground">
                {product.category} · {product.producer}
            </p>
            <p className="text-xs text-muted-foreground">
                Last updated: {product.updatedAt}
            </p>
        </CardContent>
    </Card>
);

export default ProductCard;
