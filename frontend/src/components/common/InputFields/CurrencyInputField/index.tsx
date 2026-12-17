import styles from '../styles.module.css';
import {useTranslation} from "react-i18next";
import {useState} from "react";

interface CurrencyInputFieldProps
{
    floatingLabel?: string
    animatedField?: boolean
    onValueChangeCallback: ( cents: number ) => void
    codeISO: string;
    valueInCents: number;
    positiveValueParam?: boolean;
}

export function CurrencyInputField( { floatingLabel, animatedField, onValueChangeCallback, codeISO, valueInCents, positiveValueParam = true }: CurrencyInputFieldProps )
{
    const [ positiveValue, setPositiveValue ] = useState<boolean>( positiveValueParam );
    
    const { i18n } = useTranslation( "onboarding" );
    
    const MAX_NUMBER_IN_CENTS: number = 99999999999;
    
    const handleChange = ( event: React.ChangeEvent<HTMLInputElement> ) =>
    {
        const nativeEvent = event.nativeEvent as InputEvent;
        
        if ( nativeEvent.data === "-" )
        {
            setPositiveValue( !positiveValue );
        }
        
        else if ( nativeEvent.data === "+" )
        {
            setPositiveValue( true );
        }
            
        const rawValueInCents: string = event.target.value.replace( /\D/g, "" );
        
        const convertedValueInCents: number = Math.min( Number( rawValueInCents ), MAX_NUMBER_IN_CENTS ); 

        onValueChangeCallback( positiveValue ? convertedValueInCents : -convertedValueInCents );
    }
    
    function getFormatedValue(): string
    {
        const formatter = new Intl.NumberFormat( i18n.language, { style: "currency", currency: codeISO } );
        
        const formattedValue = formatter.format( valueInCents / 100 );
        
        if ( positiveValue )
        {
            return formattedValue.replaceAll( "-", "" );
        }
        
        else
        {
            return ( !formattedValue.includes( "-" ) ? "-" : "" ) + formattedValue;
        }
    }
    
    return (
        <div className={ `${ styles.div } ${ animatedField ? styles.animated_field : '' }` } >
            
            <input value={ getFormatedValue() } inputMode={ "numeric" } className={ styles.input } type={ "text" } onChange={ handleChange } />
            
            { floatingLabel && <label className={ styles.floating_label } >{ floatingLabel }</label> }
        
        </div>
    )
}