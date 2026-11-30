import styles from './styles.module.css';
import {Button} from "../../../../common/Button";
import {ButtonVariants} from "../../../../common/Button/ButtonVariants";

interface WizardButtonsComponentProps
{
    className?: string;
    onPerformPreviousCallback?: () => void;
    onPerformNextCallback?: () => void;
}

export function WizardButtonsComponent( { className = "", onPerformPreviousCallback, onPerformNextCallback }: WizardButtonsComponentProps )
{
    return(
        <div className={ `${styles.buttons_container} ${className}` }>
            { onPerformPreviousCallback && <Button label={ "Voltar" } variant={ ButtonVariants.QUARTENARY } width={ "80px" } onClickButton={ onPerformPreviousCallback } /> }
            { onPerformNextCallback && <Button label={ "Avançar" } variant={ ButtonVariants.PRIMARY } width={ "80px" } onClickButton={ onPerformNextCallback } /> /* margin left auto !!!!!!!!!!*/ }
        </div>
    );
}