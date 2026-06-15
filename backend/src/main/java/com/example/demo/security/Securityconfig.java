package com.example.demo.security;

import java.util.List;

import org.jspecify.annotations.Nullable;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.config.Customizer;
import org.springframework.security.config.annotation.authentication.configuration.AuthenticationConfiguration;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.config.http.SessionCreationPolicy;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.security.web.SecurityFilterChain;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.cors.CorsConfiguration;
import org.springframework.web.cors.CorsConfigurationSource;

import jakarta.servlet.http.HttpServletRequest;

@Configuration
public class Securityconfig {

	@Autowired
	private UserDetailsService userDetailsService;

	@Bean
	public SecurityFilterChain securityFilterChain(HttpSecurity http) throws Exception {

		http.httpBasic(Customizer.withDefaults());
		// stateless means we won't use browser
		http.sessionManagement(c -> c.sessionCreationPolicy(SessionCreationPolicy.STATELESS));
		/*
		 * csrf.disable() → prevents CSRF token validation from blocking POST
		 * requests.(403 error) GET requests are usually not blocked by CSRF because
		 * they are supposed to only retrieve data: if we don't use csrf.disabled ,we
		 * can't use any postmapping it generates a token and we can't log in
		 */
		http.csrf(c -> c.disable());
		http.authorizeHttpRequests(c -> {
			c.requestMatchers("/api/auth/**").permitAll();
			//c.requestMatchers("/api/courses/**").permitAll();
			c.anyRequest().authenticated();
		});
		// enable cors handling in spring security
		http.cors(c -> {
			CorsConfigurationSource source = new CorsConfigurationSource() {

				@Override
				public @Nullable CorsConfiguration getCorsConfiguration(HttpServletRequest request) {
					CorsConfiguration config = new CorsConfiguration();
					// i.e. allow any website (React,Postman,etc.)
					config.setAllowedOriginPatterns(List.of("*"));
					// i.e. allow all request headers (Authorization,content-type)
					config.setAllowedHeaders(List.of("*"));
					// i.e allow get,post,put,delete,options
					config.setAllowedMethods(List.of("*"));
					// i.e front-end is allowed to read all response headers
					config.setExposedHeaders(List.of("*"));
					// i.e allow cookies/authentication info
					config.setAllowCredentials(true);
					// i.e allow this request
					return config;
					/*
					 * *****BUT IN PRODUCTION *****
					 * config.setAllowedOrigins(List.of("http://localhost:5173"));
					 * config.setAllowedMethods(List.of("GET","POST","PUT","DELETE","OPTIONS"));
					 * config.setAllowedHeaders(List.of("Authorization","Content-Type"));
					 */
				}
			};
			c.configurationSource(source);
		});
		return http.build();
	}

	@Bean
	public AuthenticationManager authenticationManager(AuthenticationConfiguration config) throws Exception {
		return config.getAuthenticationManager();
	}

	@Bean
	public PasswordEncoder passwordEncoder() {
		return new BCryptPasswordEncoder();
	}

}
