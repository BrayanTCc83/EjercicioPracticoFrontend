import { useEffect } from "react";
import { Outlet } from "react-router";
import { useSearch } from "../../hooks/useSearch";

import Table from "./components/Table";
import SearchForm from "./components/SearchForm";
import useCardStore from "../../stores/card-store";
import useSearchStore from "../../stores/search-store";

import './CardsList.css';
import '@/common/forms/forms.css';

const CardsList = () => {
    const { setSearchCardsFilters } = useSearchStore();
    const { isLoading, searchCards } = useSearch();
    const { cards } = useCardStore();

    useEffect(() => {
        searchCards();
    }, []);

    const resetFilters = () => {
        setSearchCardsFilters({});
        searchCards();
    }

    return (
        <>
            <section className="cards-page">
                <header>
                    <h1>Tarjetas</h1>
                    <SearchForm />
                </header>

                <main>
                    {isLoading ? (
                        <div className="loader">
                            <span>Cargando...</span>
                        </div>
                    ) : cards && cards.length ? (
                        <div className="cards-table-container">
                            <Table cards={cards} />
                        </div>
                    ) : (
                        <div className="not-coincidences" onClick={resetFilters}>
                            <span>No existen coincidencias con la búsqueda</span>
                            <button type="reset">Reintentar</button>
                        </div>
                    )}
                </main>
            </section>
            <Outlet/>
        </>
    );
};

export default CardsList;