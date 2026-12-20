package com.fluxum.service.bank;

import com.fluxum.repository.BankRepository;

/**
 * 
 * @author Anderson Battisti
 */
public class BankService
{
    private BankRepository bankRepository;
    
    public BankService( BankRepository bankRepository )
    {
        this.bankRepository = bankRepository;
    }
}
