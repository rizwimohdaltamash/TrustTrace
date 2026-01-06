// ProductList page - enhanced with search, filter, sort, and empty states
import React, { useState, useMemo } from 'react';
import ProductCard from '@/components/ProductCard';
import ProductFilters from '@/components/ProductFilters';
import LoadingSkeleton from '@/components/LoadingSkeleton';
import { products } from '@/data/products';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

import Navbar from '@/components/Navbar';

const ProductList = () => {
    const [isLoading] = useState(false);
    const [searchQuery, setSearchQuery] = useState('');
    const [categoryFilter, setCategoryFilter] = useState('all');
    const [statusFilter, setStatusFilter] = useState('all');
    const [sortBy, setSortBy] = useState('date-desc');

    // Filter and sort products
    const filteredAndSortedProducts = useMemo(() => {
        let result = [...products];

        // Search filter
        if (searchQuery) {
            result = result.filter(product =>
                product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                product.producer.toLowerCase().includes(searchQuery.toLowerCase())
            );
        }

        // Category filter
        if (categoryFilter !== 'all') {
            result = result.filter(product => product.category === categoryFilter);
        }

        // Status filter
        if (statusFilter !== 'all') {
            result = result.filter(product => product.status === statusFilter);
        }

        // Sort
        result.sort((a, b) => {
            switch (sortBy) {
                case 'name-asc':
                    return a.name.localeCompare(b.name);
                case 'name-desc':
                    return b.name.localeCompare(a.name);
                case 'date-asc':
                    return new Date(a.updatedAt) - new Date(b.updatedAt);
                case 'date-desc':
                    return new Date(b.updatedAt) - new Date(a.updatedAt);
                default:
                    return 0;
            }
        });

        return result;
    }, [searchQuery, categoryFilter, statusFilter, sortBy]);

    return (
        <div className="min-h-screen bg-slate-50">
            {/* Navigation Bar */}
            <Navbar />

            {/* Main Content */}
            <div className="container mx-auto px-4 py-8">
                {/* Header */}
                <div className="mb-8">
                    <h2 className="text-3xl font-bold mb-2">Product Disclosures</h2>
                    <p className="text-muted-foreground">
                        Producer-declared information (not independently verified)
                    </p>
                </div>

                {/* Filters and Search */}
                <div className="mb-6 space-y-4">
                    {/* Search Bar */}
                    <div className="w-full">
                        <Input
                            type="text"
                            placeholder="Search by product name or producer..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            className="max-w-md"
                        />
                    </div>

                    {/* Filter and Sort Controls */}
                    <div className="flex gap-4 flex-wrap">
                        {/* Category Filter */}
                        <Select value={categoryFilter} onValueChange={setCategoryFilter}>
                            <SelectTrigger className="w-[180px]">
                                <SelectValue placeholder="Category" />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="all">All Categories</SelectItem>
                                <SelectItem value="Textiles">Textiles</SelectItem>
                                <SelectItem value="Synthetic Materials">Synthetic Materials</SelectItem>
                                <SelectItem value="Natural Fibers">Natural Fibers</SelectItem>
                                <SelectItem value="Regenerated Fibers">Regenerated Fibers</SelectItem>
                            </SelectContent>
                        </Select>

                        {/* Status Filter */}
                        <Select value={statusFilter} onValueChange={setStatusFilter}>
                            <SelectTrigger className="w-[180px]">
                                <SelectValue placeholder="Status" />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="all">All Status</SelectItem>
                                <SelectItem value="Draft">Draft</SelectItem>
                                <SelectItem value="Submitted">Submitted</SelectItem>
                                <SelectItem value="Published">Published</SelectItem>
                            </SelectContent>
                        </Select>

                        {/* Sort By */}
                        <Select value={sortBy} onValueChange={setSortBy}>
                            <SelectTrigger className="w-[180px]">
                                <SelectValue placeholder="Sort by" />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="date-desc">Latest First</SelectItem>
                                <SelectItem value="date-asc">Oldest First</SelectItem>
                                <SelectItem value="name-asc">Name (A-Z)</SelectItem>
                                <SelectItem value="name-desc">Name (Z-A)</SelectItem>
                            </SelectContent>
                        </Select>
                    </div>
                </div>

                {/* Results */}
                {isLoading ? (
                    <LoadingSkeleton count={6} />
                ) : (
                    <>
                        <div className="mb-4 text-sm text-muted-foreground">
                            Showing {filteredAndSortedProducts.length} of {products.length} products
                        </div>

                        {filteredAndSortedProducts.length === 0 ? (
                            <div className="text-center py-12">
                                <p className="text-muted-foreground text-lg">No products found</p>
                                <p className="text-sm text-muted-foreground mt-2">
                                    Try adjusting your search or filter criteria
                                </p>
                            </div>
                        ) : (
                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                                {filteredAndSortedProducts.map(product => (
                                    <ProductCard
                                        key={product.id}
                                        product={product}
                                        onClick={() => console.log('Product clicked:', product.id)}
                                    />
                                ))}
                            </div>
                        )}
                    </>
                )}
            </div>
        </div>
    );
};

export default ProductList;
