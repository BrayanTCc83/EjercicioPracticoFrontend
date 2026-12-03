import type { CardModel } from "@/models/card";
import type { KeyboardEventHandler, MouseEventHandler } from "react";

import { useNavigate } from "react-router";
import { formatCardBalance, formatCardNumber } from "@/features/cards/utils/format-card";

const TableRow = ({ id, alias, estado, saldo, ultimos4 }: CardModel) => {
    const navigate = useNavigate();

    const handleClick: MouseEventHandler<HTMLTableRowElement> = (event) => {
        event.preventDefault();
        event.stopPropagation();
        navigate(`/tarjetas/${id}/editar`);
    }

    const handleKeyDown: KeyboardEventHandler<HTMLTableRowElement> = (event) => {
        if(event.key === 'Enter') {
            navigate(`/tarjetas/${id}/editar`);
        }
    }

    return (
        <tr
            tabIndex={0}
            onKeyDown={handleKeyDown}
            onClick={handleClick}
            aria-label={`Consultar tarjeta ${ultimos4}`}
            title={`Consultar tarjeta ${ultimos4}`}
            role="button"
        >
            <td className="table-card-row-id">
                {id}
            </td>
            <td className="table-card-row-alias">
                {alias}
            </td>
            <td className="table-card-row-status">
                {estado}
            </td>
            <td className="table-card-row-amount">
                {formatCardBalance(saldo)}
            </td>
            <td className="table-card-row-number">
                {formatCardNumber(ultimos4)}
            </td>
        </tr>
    );
};

export default TableRow;