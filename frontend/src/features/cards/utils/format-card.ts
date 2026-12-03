const SHOW_CARD_NUMBER_DIGIT_COUNT = 4;
export const formatCardNumber = (digits: string): string => {
    const lastDigits = digits.slice(-SHOW_CARD_NUMBER_DIGIT_COUNT).padStart(
        SHOW_CARD_NUMBER_DIGIT_COUNT,
        "*"
    );

    return `**** **** **** ${lastDigits}`;
};

export const formatCardBalance = (amount: number): string => {
    return new Intl.NumberFormat("es-MX", {
        style: "currency",
        currency: "MXN",
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
    }).format(amount);
};