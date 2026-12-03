import { useEffect, useRef } from "react";
import { useNavigate, useParams } from "react-router";

import useGetCard from "../../hooks/useGetCard";
import UpdateForm from "./components/UpdateForm";

import '@/common/modals/modal.css';
import { formatCardNumber } from "../../utils/format-card";

const EditCardAlias = () => {
    const navigate = useNavigate();
    const params = useParams();

    const { card, error, isLoading } = useGetCard(params.cardId ?? '');
    const dialogRef = useRef<HTMLDialogElement>(null);

    useEffect(() => {
        if(!dialogRef.current) {
            return;
        }
        
        dialogRef.current.showModal();
    }, [ dialogRef ]);

    const onClose = () => {
        navigate('/tarjetas');
    }

    return (
        <dialog ref={dialogRef} className="card-modal" onClose={onClose}>
            {
                isLoading ? (
                    <div className="loader">
                        <span>Cargando...</span>
                    </div>
                ) : card && !error ? (
                    <>
                        <h2>Tarjeta: {formatCardNumber(card.ultimos4)}</h2>
                        <UpdateForm navigate={navigate} card={card}/>
                    </>
                ) : (
                    <div className="loader" role="alert" aria-label="error">
                        <span>{error}</span>
                    </div>
                )
            }
        </dialog>
    )
};

export default EditCardAlias;