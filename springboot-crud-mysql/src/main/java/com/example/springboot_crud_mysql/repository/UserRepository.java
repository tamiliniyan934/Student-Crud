package com.example.springboot_crud_mysql.repository;

import com.example.springboot_crud_mysql.entity.User;


import org.springframework.data.jpa.repository.JpaRepository;
import com.example.springboot_crud_mysql.entity.User;

public interface UserRepository extends JpaRepository<User, Long> {
}