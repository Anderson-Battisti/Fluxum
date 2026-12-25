import styles from './styles.module.css';
import {Button} from "../../../../common/Button";
import {ButtonVariants} from "../../../../common/Button/ButtonVariants";
import {useTranslation} from "react-i18next";

interface WizardButtonsComponentProps
{
    className?: string;
    onPerformPreviousCallback?: () => void;
    onPerformNextCallback?: () => void;
}

export function WizardButtonsComponent( { className = "", onPerformPreviousCallback, onPerformNextCallback }: WizardButtonsComponentProps )
{
    const { t } = useTranslation( "onboarding" );
    
    return(
        <div className={ `${styles.buttons_container} ${className} ${ onPerformPreviousCallback ? styles.both_buttons : styles.only_next_button }` }>
            { onPerformPreviousCallback && <Button label={ t( "back" ) } variant={ ButtonVariants.QUARTENARY } width={ "80px" } onClickButton={ onPerformPreviousCallback } /> }
            { onPerformNextCallback && <Button label={ t( "next" ) } variant={ ButtonVariants.PRIMARY } width={ "80px" } onClickButton={ onPerformNextCallback } /> }
        </div>
    );
}