// ProductDetail page - detailed view of a single product
import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import StatusBadge from '@/components/StatusBadge';

const ProductDetail = ({ productId }) => {
    // This would typically fetch product details based on productId
    // For now, using placeholder content

    return (
        <div className="container mx-auto px-4 py-8">
            <Button variant="outline" className="mb-6">
                ← Back to Products
            </Button>

            <Card className="max-w-3xl">
                <CardHeader>
                    <div className="flex justify-between items-start">
                        <div>
                            <CardTitle className="text-3xl mb-2">Product Name</CardTitle>
                            <CardDescription>Category</CardDescription>
                        </div>
                        <StatusBadge status="Active" />
                    </div>
                </CardHeader>
                <CardContent>
                    <div className="space-y-6">
                        <div>
                            <h3 className="text-lg font-semibold mb-2">Description</h3>
                            <p className="text-gray-600">
                                Detailed product description will be displayed here. This page can be expanded
                                to show more information about the product disclosure.
                            </p>
                        </div>

                        <div>
                            <h3 className="text-lg font-semibold mb-2">Price</h3>
                            <p className="text-2xl font-bold">$299.99</p>
                        </div>

                        <div className="flex gap-4">
                            <Button>Edit Product</Button>
                            <Button variant="outline">Delete Product</Button>
                        </div>
                    </div>
                </CardContent>
            </Card>
        </div>
    );
};

export default ProductDetail;
