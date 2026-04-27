import React, { useEffect, useState } from "react";
import api from "../../services/api";
import { Link } from "react-router-dom";
import { Search, ChevronRight, Filter, ChevronLeft, Car } from "lucide-react";
import { Section } from "../../components/ui/Section";
import { Button } from "../../components/ui/Button";

export default function UserVehicles() {
    const [vehicles, setVehicles] = useState([]);
    const [isLoading, setIsLoading] = useState(true);

    // Filtering & Pagination State
    const [searchTerm, setSearchTerm] = useState("");
    const [categoryFilter, setCategoryFilter] = useState("all");
    const [currentPage, setCurrentPage] = useState(1);
    const itemsPerPage = 6;

    useEffect(() => {
        const fetchVehicles = async () => {
            try {
                const { data } = await api.get("/vehicles");
                setVehicles(data);
            } finally {
                setIsLoading(false);
            }
        };
        fetchVehicles();
    }, []);

    // Compute unqiue brands for the filter assuming type might not be heavily populated
    const uniqueBrands = [...new Set(vehicles.map(v => v.brand))].filter(Boolean);

    // Apply filters
    const filteredVehicles = vehicles.filter((v) => {
        const matchesSearch = v.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
            v.brand?.toLowerCase().includes(searchTerm.toLowerCase());
        const matchesCategory = categoryFilter === "all" || v.brand === categoryFilter;
        return matchesSearch && matchesCategory;
    });

    // Calculate pagination
    const totalPages = Math.ceil(filteredVehicles.length / itemsPerPage);
    const displayedVehicles = filteredVehicles.slice(
        (currentPage - 1) * itemsPerPage,
        currentPage * itemsPerPage
    );

    const handlePageChange = (newPage) => {
        if (newPage > 0 && newPage <= totalPages) {
            setCurrentPage(newPage);
            window.scrollTo({ top: 0, behavior: 'smooth' });
        }
    };

    // Reset page when filters change
    useEffect(() => {
        setCurrentPage(1);
    }, [searchTerm, categoryFilter]);

    return (
        <Section className="pt-8 pb-16">
            <div className="mb-10 text-center sm:text-left">
                <h1 className="text-4xl font-extrabold text-gray-900 tracking-tight">Our Fleet</h1>
                <p className="text-lg text-text-muted mt-2">Find the perfect reliable vehicle to suit your journey.</p>
            </div>

            <div className="flex flex-col md:flex-row gap-6 mb-10">

                {/* Search */}
                <div className="relative flex-1">
                    <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                        <Search size={18} className="text-gray-400" />
                    </div>
                    <input
                        type="text"
                        placeholder="Search by name or brand..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="w-full pl-11 pr-4 py-3.5 border border-border rounded-2xl bg-white shadow-sm focus:outline-none focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 transition-all font-medium text-gray-900"
                    />
                </div>

                {/* Filters */}
                <div className="relative min-w-[200px]">
                    <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                        <Filter size={18} className="text-gray-400" />
                    </div>
                    <select
                        value={categoryFilter}
                        onChange={(e) => setCategoryFilter(e.target.value)}
                        className="w-full pl-11 pr-10 py-3.5 border border-border rounded-2xl bg-white shadow-sm focus:outline-none focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 transition-all appearance-none cursor-pointer font-medium text-gray-900"
                    >
                        <option value="all">All Brands</option>
                        {uniqueBrands.map(brand => (
                            <option key={brand} value={brand}>{brand}</option>
                        ))}
                    </select>
                </div>
            </div>

            {isLoading ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                    {[1, 2, 3, 4, 5, 6].map((sk) => (
                        <div key={sk} className="rounded-2xl border border-border h-80 bg-white shadow-sm animate-pulse flex flex-col">
                            <div className="h-48 bg-gray-200 rounded-t-2xl w-full"></div>
                            <div className="p-5 flex-1 flex flex-col justify-between">
                                <div>
                                    <div className="h-6 bg-gray-200 rounded-full w-2/3 mb-2"></div>
                                    <div className="h-4 bg-gray-100 rounded-full w-1/3"></div>
                                </div>
                                <div className="h-4 bg-gray-200 rounded-full w-1/4 self-end"></div>
                            </div>
                        </div>
                    ))}
                </div>
            ) : filteredVehicles.length === 0 ? (
                <div className="bg-white border border-dashed border-border rounded-3xl p-16 text-center flex flex-col items-center">
                    <div className="bg-gray-50 p-6 rounded-full mb-4">
                        <Car size={36} className="text-gray-400" />
                    </div>
                    <h3 className="text-xl font-bold text-gray-900 mb-2">No vehicles found</h3>
                    <p className="text-text-muted">Adjust your filters or search term to discover more options.</p>
                    <Button variant="secondary" className="mt-6" onClick={() => { setSearchTerm(''); setCategoryFilter('all'); }}>
                        Reset Filters
                    </Button>
                </div>
            ) : (
                <>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
                        {displayedVehicles.map((veh) => (
                            <Link to={`/vehicle/${veh._id}`} key={veh._id} className="group block h-full">
                                <div className="bg-white rounded-2xl border border-border overflow-hidden hover:shadow-xl hover:shadow-primary-600/5 transition-all duration-300 flex flex-col h-full hover:-translate-y-1">
                                    <div className="aspect-[4/3] w-full overflow-hidden relative bg-gray-100">
                                        <img
                                            src={veh.image}
                                            alt={veh.name}
                                            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                                        />
                                        <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-semibold shadow-sm text-gray-900 uppercase">
                                            {veh.brand}
                                        </div>
                                    </div>

                                    <div className="p-6 flex flex-col flex-1">
                                        <h2 className="text-xl font-bold text-gray-900 mb-1 group-hover:text-primary-600 transition-colors">{veh.name}</h2>
                                        <div className="mt-auto pt-4 flex items-center justify-between border-t border-border">
                                            <p className="font-bold text-lg text-gray-900">
                                                {veh.pricePerDay} <span className="text-sm text-text-muted font-normal uppercase">MAD / Day</span>
                                            </p>
                                            <div className="bg-primary-50 text-primary-600 w-8 h-8 rounded-full flex items-center justify-center group-hover:bg-primary-600 group-hover:text-white transition-colors">
                                                <ChevronRight size={16} />
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </Link>
                        ))}
                    </div>

                    {/* Pagination */}
                    {totalPages > 1 && (
                        <div className="flex justify-center items-center gap-2 mt-8">
                            <button
                                disabled={currentPage === 1}
                                onClick={() => handlePageChange(currentPage - 1)}
                                className="p-2 border border-border rounded-lg disabled:opacity-50 disabled:bg-gray-50 hover:bg-gray-50 transition-colors"
                                aria-label="Previous page"
                            >
                                <ChevronLeft size={20} />
                            </button>

                            <div className="flex gap-2">
                                {[...Array(totalPages)].map((_, i) => (
                                    <button
                                        key={i}
                                        onClick={() => handlePageChange(i + 1)}
                                        className={`w-10 h-10 rounded-lg font-medium transition-colors ${currentPage === i + 1 ? 'bg-primary-600 text-white shadow-sm' : 'border border-border hover:bg-gray-50 text-gray-700'}`}
                                    >
                                        {i + 1}
                                    </button>
                                ))}
                            </div>

                            <button
                                disabled={currentPage === totalPages}
                                onClick={() => handlePageChange(currentPage + 1)}
                                className="p-2 border border-border rounded-lg disabled:opacity-50 disabled:bg-gray-50 hover:bg-gray-50 transition-colors"
                                aria-label="Next page"
                            >
                                <ChevronRight size={20} />
                            </button>
                        </div>
                    )}
                </>
            )}
        </Section>
    );
}
