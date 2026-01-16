create table user(
    id varchar(50) primary key,
    username varchar(100) unique,
    email varchar(50) unique not null,
    paaword varchar(50) not null
);