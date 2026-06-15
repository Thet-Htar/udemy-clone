package com.example.demo.security;

import java.util.Map;

import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.example.demo.dto.RegisterDto;

import lombok.RequiredArgsConstructor;


@RestController
@RequestMapping("/api/auth")
@RequiredArgsConstructor
public class AuthController {
	private final AuthService authService;
	
	
	record LoginRequest(String username,String password) {}
	
	@PostMapping("/register")
	public String register(@RequestBody RegisterDto dto) {
		return authService.register(dto);
	}
	
	//two return types ==> request body && content handler
	@PostMapping("/login")
	public Map<String,String> login(@RequestBody LoginRequest request){
		System.out.println("Request::::" + request);
		return authService.login(request.username, request.password);
	}
}
