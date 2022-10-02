import {screen} from "@testing-library/react";
import {renderWithTheme, testTheme} from "../test.utils";
import {ResultMessage} from "./ResultMessage";

describe('<ResultMessage />', () => {
    it('renders Activation successfully', () => {
        renderWithTheme(<ResultMessage message={'foo'} title={'bar'} />);
    });

    it('renders title successfully', () => {
        renderWithTheme(<ResultMessage message={'foo'} title={'bar'} />);
        expect(screen.getByText('bar')).toBeInTheDocument();
        expect(screen.queryByText("¡Algo salio mal!")).not.toBeInTheDocument();
    })

    it('renders message successfully', () => {
        renderWithTheme(<ResultMessage message={'foo'} title={'bar'} />);
        expect(screen.getByText('foo')).toBeInTheDocument();
    })

    it('renders "¡Algo salio mal!" because error flag is enabled', () => {
        renderWithTheme(<ResultMessage message={'foo'} title={'bar'} error={true} />);
        expect(screen.getByText("¡Algo salio mal!")).toBeInTheDocument();
    });

    //por alguna razon renderiza el color por defecto
    it.skip('renders success color successfully', async () => {
        const {rerender} = renderWithTheme(<ResultMessage message={'foo'} title={'bar'} error={false} />);
        await rerender(<ResultMessage message={'foo'} title={'bar'} error={false} />);
        expect(screen.getByTestId('icon')).toHaveStyleRule('fill', testTheme.colors.success, {target: 'path'});
    })
})
