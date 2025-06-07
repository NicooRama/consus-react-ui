import { OptionImageCard } from "../OptionImageCard";
import {render} from "@test/test.utils";

describe('<OptionImageCard />', () => {
    it('renders <OptionImageCard /> successfully', () => {
        const {getByTestId} = render(<OptionImageCard data-testid={'option-image-card'}
                                                      image={'https://media.istockphoto.com/id/1316134499/photo/a-concept-image-of-a-magnifying-glass-on-blue-background-with-a-word-example-zoom-inside-the.jpg?s=612x612&w=0&k=20&c=sZM5HlZvHFYnzjrhaStRpex43URlxg6wwJXff3BE9VA='}
                                                      name={'example'}

        />)
        expect(getByTestId('option-image-card')).toBeInTheDocument();
    });
});
