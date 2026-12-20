create table banks
(
	id               bigint auto_increment primary key,
	user_id          bigint not null,
	bank_name        varchar(100) not null,
	balance_in_cents bigint not null default 0,
	created_at       datetime not null default current_timestamp,
	updated_at       datetime not null default current_timestamp on update current_timestamp,
	
	constraint fk_banks_user foreign key (user_id) references users (id) on delete cascade
);