package com.fluxum.model;

import java.time.LocalDateTime;
import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;


/**
 * 
 * @author Anderson Battisti
 */
@Entity
@Table( name = "banks" )
public class Bank
{
    public Bank() {}
    public Bank( Long userId, String bankName, Long balanceInCents )
    {
        this.userId = userId;
        this.bankName = bankName;
        this.balanceInCents = balanceInCents;
    }

    @Id
    @GeneratedValue( strategy = GenerationType.IDENTITY )
    private Long id;
    
    @Column( nullable = false )
    private Long userId;
    
    @NotBlank
    @Size( max = 100 )
    @Column
    private String bankName;
    
    @Column( nullable = false )
    private Long balanceInCents = 0L;
    
    @Column( insertable = false, updatable = false )
    private LocalDateTime createdAt;
    
    @Column( insertable = false, updatable = false )
    private LocalDateTime updatedAt;
    
    public void setUserId( Long userId )
    {
        this.userId = userId;
    }
}