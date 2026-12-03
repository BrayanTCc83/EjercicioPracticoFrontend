import { describe, it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";

import Input from "@/common/forms/Input";
import { ERRORS } from "@/features/cards/utils/validate-alias";

describe("Input for alias", () => {
    it("should render label and value correctly", () => {
        render(
            <Input
                label="Alias"
                name="alias"
                value="Viajes"
            />
        );

        expect(screen.getByLabelText("Alias")).toHaveValue("Viajes");
    });

    it("should call onChange with name and new value", async () => {
        const user = userEvent.setup();
        const onChange = vi.fn();

        render(
            <Input
                label="Alias"
                name="alias"
                value=""
                onChange={onChange}
            />
        );

        await user.type(screen.getByLabelText("Alias"), "Viajes");

        expect(onChange).toHaveBeenLastCalledWith("alias", "s");
        expect(onChange).toHaveBeenCalledTimes(6);
    });

    it("should display error message when provided", () => {
        render(
            <Input
                label="Alias"
                name="alias"
                value="AB"
                error={ERRORS.SPECIAL_CHARS}
            />
        );

        expect(
            screen.getByText(ERRORS.SPECIAL_CHARS)
        ).toBeInTheDocument();
    });

    it("should not display error message when error is null", () => {
        render(
            <Input
                label="Alias"
                name="alias"
                value="Viajes"
                error={null}
            />
        );

        expect(
            screen.queryByText(ERRORS.SPECIAL_CHARS)
        ).not.toBeInTheDocument();
    });

    it("should be disabled when disabled prop is true", () => {
        render(
            <Input
                label="Alias"
                name="alias"
                value="Viajes"
                disabled
            />
        );

        expect(screen.getByLabelText("Alias")).toBeDisabled();
    });
});