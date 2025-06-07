import React from "react";
import { SelectableCard } from "../SelectableCard";
import {render} from "@test/test.utils";

describe('<SelectableCard />', () => {
    it('renders <SelectableCard /> successfully', () => {
        const {getByTestId} = render(<SelectableCard
            active={false}
            data-testid={'selectable-card'}>Content</SelectableCard>)
        expect(getByTestId('selectable-card')).toBeInTheDocument();
    });
});
