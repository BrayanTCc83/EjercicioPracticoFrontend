import { create } from "zustand";

import type { SearchCardFilters } from "../services/card-service";

interface SearchStore {
    isLoading: boolean
    filters: SearchCardFilters

    setLoading: (loading: boolean) => void
    setSearchCardsFilters: (search: SearchCardFilters) => void
}

const useSearchStore = create<SearchStore>((set) => ({
    isLoading: false,
    filters: {},
    
    setLoading: (isLoading) => set(({ isLoading })),
    setSearchCardsFilters: (filters) => set({ filters }),
}));

export default useSearchStore;