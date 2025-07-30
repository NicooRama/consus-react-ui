import { InteractiveCheckIcon } from "../InteractiveCheckIcon";
import { render } from "../../../../../test/test.utils";
import React from "react";

describe('<InteractiveCheckIcon />', () => {
    it('renders <InteractiveCheckIcon /> successfully', () => {
        const {getByTestId} = render(<InteractiveCheckIcon data-testid={'interactive-check-icon'} active={true}/>)
        expect(getByTestId('interactive-check-icon')).toBeInTheDocument();
    });
});
