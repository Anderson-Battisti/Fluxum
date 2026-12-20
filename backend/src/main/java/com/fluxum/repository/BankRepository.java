package com.fluxum.repository;

import com.fluxum.model.Bank;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

/**
 * 
 * @author Anderson Battisti
 */
@Repository
public interface BankRepository
    extends
        JpaRepository<Bank, Integer>
{
}
