import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card.jsx";
import { Button } from "@/components/ui/button.jsx";
import { Badge } from "@/components/ui/badge.jsx";
import { ShoppingCart, Heart } from "lucide-react";
import { toast } from "sonner";

export default function Catalog() {
  const products = [
    {
      name: "Premium Vitamin D3",
      category: "Supplements",
      price: "$29.99",
      image: "https://images.unsplash.com/photo-1550572017-4870127e38e1?w=400&h=300&fit=crop",
      description: "High-potency vitamin D3 for immune support",
      inStock: true,
    },
    {
      name: "Organic Protein Powder",
      category: "Nutrition",
      price: "$49.99",
      image: "https://images.unsplash.com/photo-1593095948071-474c5cc2989d?w=400&h=300&fit=crop",
      description: "Plant-based protein with essential amino acids",
      inStock: true,
    },
    {
      name: "Omega-3 Fish Oil",
      category: "Supplements",
      price: "$34.99",
      image: "https://images.unsplash.com/photo-1505751172876-fa1923c5c528?w=400&h=300&fit=crop",
      description: "Premium quality omega-3 for heart health",
      inStock: true,
    },
    {
      name: "Multivitamin Complex",
      category: "Supplements",
      price: "$39.99",
      image: "https://images.unsplash.com/photo-1584017911766-d451b3d0e843?w=400&h=300&fit=crop",
      description: "Complete daily multivitamin formula",
      inStock: false,
    },
    {
      name: "Probiotic Blend",
      category: "Digestive Health",
      price: "$44.99",
      image: "https://images.unsplash.com/photo-1607619056574-7b8d3ee536b2?w=400&h=300&fit=crop",
      description: "Advanced probiotic for gut health",
      inStock: true,
    },
    {
      name: "Collagen Peptides",
      category: "Beauty & Wellness",
      price: "$54.99",
      image: "https://images.unsplash.com/photo-1556228720-195a672e8a03?w=400&h=300&fit=crop",
      description: "Premium collagen for skin and joints",
      inStock: true,
    },
  ];

  const handleAddToCart = (productName) => {
    toast.success(`${productName} added to cart`);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">BB Catalog</h1>
          <p className="text-muted-foreground mt-1">Impact health product catalog</p>
        </div>
        <Button variant="outline">
          <ShoppingCart className="h-4 w-4 mr-2" />
          View Cart (0)
        </Button>
      </div>

      {/* Filters */}
      <Card>
        <CardContent className="pt-6">
          <div className="flex flex-wrap gap-2">
            <Button variant="secondary" size="sm">All Products</Button>
            <Button variant="outline" size="sm">Supplements</Button>
            <Button variant="outline" size="sm">Nutrition</Button>
            <Button variant="outline" size="sm">Digestive Health</Button>
            <Button variant="outline" size="sm">Beauty & Wellness</Button>
          </div>
        </CardContent>
      </Card>

      {/* Products Grid */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {products.map((product, index) => (
          <Card key={index} className="overflow-hidden hover:shadow-lg transition-shadow">
            <div className="relative">
              <img
                src={product.image}
                alt={product.name}
                className="w-full h-48 object-cover"
              />
              <Button
                variant="ghost"
                size="icon"
                className="absolute top-2 right-2 bg-background/80 backdrop-blur-sm hover:bg-background"
              >
                <Heart className="h-4 w-4" />
              </Button>
              {!product.inStock && (
                <Badge className="absolute top-2 left-2 bg-destructive">
                  Out of Stock
                </Badge>
              )}
            </div>
            <CardHeader>
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <Badge variant="secondary" className="mb-2">
                    {product.category}
                  </Badge>
                  <CardTitle className="text-lg">{product.name}</CardTitle>
                  <CardDescription className="mt-1">{product.description}</CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="flex items-center justify-between">
                <span className="text-2xl font-bold text-primary">{product.price}</span>
                <Button
                  disabled={!product.inStock}
                  onClick={() => handleAddToCart(product.name)}
                >
                  <ShoppingCart className="h-4 w-4 mr-2" />
                  Add to Cart
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}