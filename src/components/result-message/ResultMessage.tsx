import {faCheckCircle, faTimesCircle} from "@fortawesome/free-regular-svg-icons";
import {ConsusTheme} from '../../styles/theme.interface';
import {fontAwesomeToIcon} from '../icon/icon.utils';
import {FormFrame} from '../form-frame/FormFrame';
import {Text} from '../text/Text';
import { Button } from "../button/Button";


/** @jsxImportSource @emotion/react */
const styles = (theme: ConsusTheme) => ({
    display: 'grid',
    gridTemplateColumns: '1fr',
    gridGap: theme.spacing.sm,
    '.title, .message, .button-container': {
        textAlign: 'center',
        button: {
            margin: '0 auto'
        }
    },
});

export interface ResultMessageProps {
    message: string,
    title: string,
    error?: boolean,
    errorMessage?: string,
    buttonText?: string,
    onButtonClick?: () => void,
    className?: string,
}

export const ResultMessage = ({
                                  message,
                                  title,
                                  error = false,
                                  errorMessage = '¡Algo salio mal!',
                                  buttonText = '',
                                  onButtonClick,
                                  className = ""
                              }: ResultMessageProps) => {
    title = !error ? title : errorMessage

    return (<FormFrame icon={fontAwesomeToIcon(error ? faTimesCircle : faCheckCircle)}
                       color={error ? 'error.normal' : 'success.dark'}
                       className={className}>
        { /** @ts-ignore **/}
        <div css={styles}>
            <Text size={'lg'} weight={'semiBold'} className={'title'}>{title}</Text>
            <Text className={'message'} size={'sm'}>
                {message}
            </Text>
            {
                !!onButtonClick && <div className={'button-container'}>
                    <Button onClick={onButtonClick}>{buttonText}</Button>
                </div>
            }
        </div>
    </FormFrame>)
};
