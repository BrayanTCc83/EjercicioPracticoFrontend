import type { CardModel } from "@/models/card";
import TableRow from "./TableRow";

interface TableProps {
    cards: CardModel[]
};

const Table = ({ cards }: TableProps) => {
    return (
        <table className="cards-table">
            <thead>
                <tr>
                    <td>ID</td>
                    <td>ALIAS</td>
                    <td>ESTADO</td>
                    <td>SALDO</td>
                    <td>NÚMERO DE TARJETA</td>
                </tr>
            </thead>
            <tbody>
                {
                    cards.map( card => <TableRow key={`card_row_${card.id}`} {...card}/> )
                }
            </tbody>
        </table>
    );
};

export default Table;