
import { useState, useMemo } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Checkbox } from '@/components/ui/checkbox';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Search, Filter, MapPin, Calendar, DollarSign, Gift, Clock } from 'lucide-react';
import { Listing } from '@/types';
import { sampleListings } from '@/data/sampleData';

interface ListingsPageProps {
  searchQuery: string;
}

export function ListingsPage({ searchQuery }: ListingsPageProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 1000]);
  const [showFreeOnly, setShowFreeOnly] = useState(false);
  const [showRentalsOnly, setShowRentalsOnly] = useState(false);
  const [showDonationsOnly, setShowDonationsOnly] = useState(false);
  const [sortBy, setSortBy] = useState<'newest' | 'price-low' | 'price-high'>('newest');

  const categories = [
    { id: 'all', label: 'All Categories' },
    { id: 'equipment', label: 'Equipment' },
    { id: 'apparel', label: 'Apparel' },
    { id: 'electronics', label: 'Electronics' },
    { id: 'home', label: 'Home & Garden' },
    { id: 'misc', label: 'Miscellaneous' }
  ];

  const filteredListings = useMemo(() => {
    let filtered = sampleListings.filter(listing => {
      // Search query filter
      if (searchQuery && !listing.title.toLowerCase().includes(searchQuery.toLowerCase()) &&
          !listing.description.toLowerCase().includes(searchQuery.toLowerCase())) {
        return false;
      }

      // Category filter
      if (selectedCategory !== 'all' && listing.category !== selectedCategory) {
        return false;
      }

      // Price filters
      if (showFreeOnly && !listing.isFree) {
        return false;
      }

      if (!listing.isFree && (listing.price < priceRange[0] || listing.price > priceRange[1])) {
        return false;
      }

      // Type filters
      if (showRentalsOnly && !listing.isRental) {
        return false;
      }

      if (showDonationsOnly && !listing.isDonation) {
        return false;
      }

      return true;
    });

    // Sort listings
    switch (sortBy) {
      case 'price-low':
        filtered.sort((a, b) => a.price - b.price);
        break;
      case 'price-high':
        filtered.sort((a, b) => b.price - a.price);
        break;
      case 'newest':
      default:
        filtered.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
        break;
    }

    return filtered;
  }, [searchQuery, selectedCategory, priceRange, showFreeOnly, showRentalsOnly, showDonationsOnly, sortBy]);

  const getStatusBadge = (listing: Listing) => {
    if (listing.status === 'available') {
      return <Badge className="bg-microsoft-green text-white">Available</Badge>;
    } else if (listing.status === 'rented') {
      return <Badge className="bg-microsoft-blue text-white">Rented</Badge>;
    } else if (listing.status === 'sold') {
      return <Badge className="bg-microsoft-gray-600 text-white">Sold</Badge>;
    } else {
      return <Badge className="bg-microsoft-yellow text-microsoft-gray-800">Reserved</Badge>;
    }
  };

  return (
    <div className="max-w-7xl mx-auto p-6">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-microsoft-gray-800 mb-2">Browse Listings</h1>
        <p className="text-microsoft-gray-600">
          Discover great items from your Microsoft colleagues
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Filters Sidebar */}
        <div className="lg:col-span-1">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Filter className="w-5 h-5" />
                Filters
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* Category Filter */}
              <div>
                <Label className="text-sm font-medium mb-3 block">Category</Label>
                <div className="space-y-2">
                  {categories.map((category) => (
                    <div key={category.id} className="flex items-center space-x-2">
                      <input
                        type="radio"
                        id={category.id}
                        name="category"
                        checked={selectedCategory === category.id}
                        onChange={() => setSelectedCategory(category.id)}
                        className="w-4 h-4 text-microsoft-blue"
                      />
                      <Label htmlFor={category.id} className="text-sm">
                        {category.label}
                      </Label>
                    </div>
                  ))}
                </div>
              </div>

              {/* Type Filters */}
              <div>
                <Label className="text-sm font-medium mb-3 block">Type</Label>
                <div className="space-y-2">
                  <div className="flex items-center space-x-2">
                    <Checkbox
                      id="free-only"
                      checked={showFreeOnly}
                      onCheckedChange={(checked) => setShowFreeOnly(checked === true)}
                    />
                    <Label htmlFor="free-only" className="text-sm">Free items only</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Checkbox
                      id="rentals-only"
                      checked={showRentalsOnly}
                      onCheckedChange={(checked) => setShowRentalsOnly(checked === true)}
                    />
                    <Label htmlFor="rentals-only" className="text-sm">Rentals only</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Checkbox
                      id="donations-only"
                      checked={showDonationsOnly}
                      onCheckedChange={(checked) => setShowDonationsOnly(checked === true)}
                    />
                    <Label htmlFor="donations-only" className="text-sm">Donations only</Label>
                  </div>
                </div>
              </div>

              {/* Price Range */}
              {!showFreeOnly && (
                <div>
                  <Label className="text-sm font-medium mb-3 block">Price Range</Label>
                  <div className="space-y-2">
                    <div className="flex items-center space-x-2">
                      <Input
                        type="number"
                        placeholder="Min"
                        value={priceRange[0]}
                        onChange={(e) => setPriceRange([Number(e.target.value), priceRange[1]])}
                        className="w-20"
                      />
                      <span>-</span>
                      <Input
                        type="number"
                        placeholder="Max"
                        value={priceRange[1]}
                        onChange={(e) => setPriceRange([priceRange[0], Number(e.target.value)])}
                        className="w-20"
                      />
                    </div>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        </div>

        {/* Listings Grid */}
        <div className="lg:col-span-3">
          {/* Sort Controls */}
          <div className="flex justify-between items-center mb-6">
            <p className="text-microsoft-gray-600">
              {filteredListings.length} items found
            </p>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as typeof sortBy)}
              className="fluent-input w-48"
            >
              <option value="newest">Newest first</option>
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
            </select>
          </div>

          {/* Listings Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
            {filteredListings.map((listing) => (
              <Card key={listing.id} className="hover:microsoft-shadow-elevated transition-shadow cursor-pointer">
                <div className="aspect-square bg-microsoft-gray-100 rounded-t-lg">
                  <img
                    src={listing.imageUrl}
                    alt={listing.title}
                    className="w-full h-full object-cover rounded-t-lg"
                  />
                </div>
                <CardContent className="p-4">
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="font-semibold text-microsoft-gray-800 line-clamp-2">
                      {listing.title}
                    </h3>
                    {getStatusBadge(listing)}
                  </div>
                  
                  <p className="text-sm text-microsoft-gray-600 mb-3 line-clamp-2">
                    {listing.description}
                  </p>

                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-2">
                      {listing.isFree ? (
                        <span className="flex items-center text-microsoft-green font-semibold">
                          <Gift className="w-4 h-4 mr-1" />
                          Free
                        </span>
                      ) : (
                        <span className="flex items-center text-microsoft-blue font-semibold">
                          <DollarSign className="w-4 h-4 mr-1" />
                          ${listing.price}
                        </span>
                      )}
                    </div>
                    
                    <div className="flex gap-1">
                      {listing.isRental && (
                        <Badge variant="outline" className="text-xs">
                          <Clock className="w-3 h-3 mr-1" />
                          Rental
                        </Badge>
                      )}
                      {listing.isDonation && (
                        <Badge variant="outline" className="text-xs bg-microsoft-green/10 text-microsoft-green">
                          Donation
                        </Badge>
                      )}
                    </div>
                  </div>

                  <div className="flex items-center justify-between text-xs text-microsoft-gray-500">
                    <span className="flex items-center">
                      <MapPin className="w-3 h-3 mr-1" />
                      {listing.sellerName}
                    </span>
                    <span className="flex items-center">
                      <Calendar className="w-3 h-3 mr-1" />
                      {new Date(listing.createdAt).toLocaleDateString()}
                    </span>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {filteredListings.length === 0 && (
            <div className="text-center py-12">
              <Search className="w-12 h-12 mx-auto mb-4 text-microsoft-gray-400" />
              <h3 className="text-lg font-semibold text-microsoft-gray-600 mb-2">
                No listings found
              </h3>
              <p className="text-microsoft-gray-500">
                Try adjusting your filters or search terms
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
