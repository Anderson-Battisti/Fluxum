package com.fluxum.controller;

import java.util.List;

import com.fluxum.exception.bank.NullOrEmptyBankListException;
import com.fluxum.model.Bank;
import com.fluxum.service.bank.BankService;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping( "/bank" )
public class BankController
{
    private final BankService bankService;
    
    public BankController( BankService bankService ) { this.bankService = bankService; }
    
    @PostMapping( "/add-banks" )
    public ResponseEntity<?> addBanks( Authentication authentication, @RequestBody List<Bank> banks )
    {
        try
        {
            Long userId = Long.valueOf( authentication.getName() );
            
            bankService.addBanks( userId, banks );
            
            return ResponseEntity.noContent().build();
        }
        
        catch ( NullOrEmptyBankListException nullOrEmptyBankListException )
        {
            return ResponseEntity.status( HttpStatus.BAD_REQUEST ).build();
        }
    }    
}
