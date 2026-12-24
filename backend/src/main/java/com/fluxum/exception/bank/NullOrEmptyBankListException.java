package com.fluxum.exception.bank;

/**
 * 
 * @author Anderson Battisti
 */
public class NullOrEmptyBankListException 
    extends 
        RuntimeException
{
    public NullOrEmptyBankListException( String message )
    {
        super( message );
    }
}
