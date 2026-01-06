// ProductFilters component - for filtering products by category, status, etc.
import React from 'react';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

const ProductFilters = ({ onFilterChange }) => {
    return (
        <div className="flex gap-4 mb-6 flex-wrap">
            <div className="flex-1 min-w-[200px]">
                <Input
                    type="text"
                    placeholder="Search products..."
                    onChange={(e) => onFilterChange({ search: e.target.value })}
                    className="w-full"
                />
            </div>

            <Select onValueChange={(value) => onFilterChange({ category: value })}>
                <SelectTrigger className="w-[180px]">
                    <SelectValue placeholder="Category" />
                </SelectTrigger>
                <SelectContent>
                    <SelectItem value="all">All Categories</SelectItem>
                    <SelectItem value="electronics">Electronics</SelectItem>
                    <SelectItem value="clothing">Clothing</SelectItem>
                    <SelectItem value="food">Food</SelectItem>
                </SelectContent>
            </Select>

            <Select onValueChange={(value) => onFilterChange({ status: value })}>
                <SelectTrigger className="w-[180px]">
                    <SelectValue placeholder="Status" />
                </SelectTrigger>
                <SelectContent>
                    <SelectItem value="all">All Status</SelectItem>
                    <SelectItem value="active">Active</SelectItem>
                    <SelectItem value="pending">Pending</SelectItem>
                    <SelectItem value="archived">Archived</SelectItem>
                </SelectContent>
            </Select>
        </div>
    );
};

export default ProductFilters;
