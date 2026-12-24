package com.fluxum.service.bank;

import java.util.List;
import jakarta.transaction.Transactional;

import com.fluxum.exception.bank.NullOrEmptyBankListException;
import com.fluxum.model.Bank;
import com.fluxum.repository.BankRepository;
import org.springframework.stereotype.Service;

/**
 * 
 * @author Anderson Battisti
 */
@Service
public class BankService
{
    private BankRepository bankRepository;
    
    public BankService( BankRepository bankRepository )
    {
        this.bankRepository = bankRepository;
    }
    
    @Transactional
    public void addBanks( Long userId, List<Bank> banks )
    {
        if ( banks == null || banks.isEmpty() )
        {
            throw new NullOrEmptyBankListException( "The bank's list cannot be null or empty!" );
        }
        
        banks.forEach( bank -> bank.setUserId( userId ) );
        
        bankRepository.saveAll( banks );
    }
}