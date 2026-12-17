package com.snaplink.service;

import com.snaplink.dto.request.LoginRequest;
import com.snaplink.entity.User;
import com.snaplink.exception.ResourceConflictException;
import com.snaplink.security.UserDetailsImplementation;
import com.snaplink.repository.UserRepository;
import com.snaplink.dto.response.JwtAuthenticationResponse;
import com.snaplink.security.jwt.JwtUtils;
import lombok.RequiredArgsConstructor;
import org.springframework.dao.DataIntegrityViolationException;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import java.sql.SQLException;

@Service
@RequiredArgsConstructor
public class UserService {
    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;
    private final AuthenticationManager authenticationManager;
    private final JwtUtils jwtUtils;

    public User register(User user) {
        if(userRepository.existsByUsername(user.getUsername()))
            throw new ResourceConflictException("Username already exists");

        if(userRepository.existsByEmail(user.getEmail()))
            throw new ResourceConflictException("Email already exists");

        user.setPassword(passwordEncoder.encode(user.getPassword()));

        try {
            return userRepository.save(user);
        }catch (DataIntegrityViolationException exception){
            Throwable ex = exception.getMostSpecificCause();
            if(ex instanceof SQLException && ((SQLException) ex).getErrorCode() == 1062)
                throw  new ResourceConflictException("Username or email already exists");

            throw exception;
        }
    }

    public JwtAuthenticationResponse loginUser(LoginRequest loginRequest) {
        Authentication authentication = authenticationManager.authenticate(
                new UsernamePasswordAuthenticationToken(loginRequest.getUsername(), loginRequest.getPassword())
        );
        UserDetailsImplementation userDetails = (UserDetailsImplementation) authentication.getPrincipal();

        String jwtToken = jwtUtils.generateJwt(userDetails);
        return new JwtAuthenticationResponse(jwtToken);
    }
}

