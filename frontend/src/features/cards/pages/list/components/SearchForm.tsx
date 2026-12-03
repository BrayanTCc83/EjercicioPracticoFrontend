import type { CardStatus } from "@/models/card";
import type { SearchCardFilters, SearchCardKeys } from "@/features/cards/services/card-service";

import { useState, type SubmitEventHandler } from "react";
import { useSearch } from "@/features/cards/hooks/useSearch";
import { validateAlias } from "@/features/cards/utils/validate-alias";

import Input from "@/common/forms/Input";
import Select from "@/common/forms/Select";
import useSearchStore from "@/features/cards/stores/search-store";

const SearchForm = () => {
    const [ aliasError, setAliasError ] = useState<string | null>(null);
    const { filters, setSearchCardsFilters } = useSearchStore();
    const { isLoading, searchCards } = useSearch();

    const onChangeFilter = <K extends SearchCardKeys>(
        name: K,
        value: NonNullable<SearchCardFilters[K]>
    ) => {
        const newFilters = {
            ...filters,
            [name]: value,
        };

        setSearchCardsFilters(newFilters);
    };

    const validateInputAlias = (_: string, alias: string) => {
        const { error, normalizedAlias } = validateAlias(alias, false);
        if(error) {
            setAliasError(error);
            return;
        }
        onChangeFilter<'alias'>('alias', normalizedAlias);
    };

    const onSubmit: SubmitEventHandler<HTMLFormElement> = async (event) => {
        event.preventDefault();

        await searchCards();
    }

    return (
        <form onSubmit={onSubmit} className="cards-search">
            <Input
                label="Alias"
                name="alias"
                value={filters.alias ?? ''}
                disabled={isLoading}
                onChange={validateInputAlias}
                error={aliasError}
            />
            <Select
                label="Estado"
                name="estado"
                value={filters.estado ?? ''}
                options={[
                    { label: 'Activa', value: 'ACTIVA' },
                    { label: 'Bloqueada', value: 'BLOQUEADA' },
                ]}
                disabled={isLoading}
                onChange={(_, value) => onChangeFilter<'estado'>('estado', value as CardStatus)}
            />
            <button
                type="submit"
                disabled={isLoading}
            >
                Buscar
            </button>
        </form>
    );
};

export default SearchForm;