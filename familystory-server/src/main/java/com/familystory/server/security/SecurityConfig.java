package com.familystory.server.security;

import jakarta.servlet.FilterChain;
import jakarta.servlet.ServletException;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.http.HttpMethod;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.config.http.SessionCreationPolicy;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.core.userdetails.User;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.web.SecurityFilterChain;
import org.springframework.security.web.authentication.UsernamePasswordAuthenticationFilter;
import org.springframework.web.filter.OncePerRequestFilter;

import java.io.IOException;
import java.util.List;

@Configuration
public class SecurityConfig {
	private final JwtService jwtService;

	public SecurityConfig(JwtService jwtService) {
		this.jwtService = jwtService;
	}

	@Bean
	public SecurityFilterChain filterChain(HttpSecurity http) throws Exception {
		http.csrf(csrf -> csrf.disable());
		http.sessionManagement(sm -> sm.sessionCreationPolicy(SessionCreationPolicy.STATELESS));
		http.authorizeHttpRequests(auth -> auth
				.requestMatchers("/api/auth/**").permitAll()
				.requestMatchers(HttpMethod.POST, "/api/chat").permitAll()
				.requestMatchers(HttpMethod.POST, "/api/chat/context").permitAll()
				.requestMatchers(HttpMethod.GET, "/api/chat/stream").permitAll()
				.requestMatchers(HttpMethod.POST, "/api/conversations/append").authenticated()
				.requestMatchers(HttpMethod.POST, "/api/conversations").authenticated()
				.requestMatchers(HttpMethod.GET, "/api/conversations/**").authenticated()
				.anyRequest().authenticated()
		);
		http.addFilterBefore(new JwtAuthFilter(jwtService), UsernamePasswordAuthenticationFilter.class);
		return http.build();
	}

	static class JwtAuthFilter extends OncePerRequestFilter {
		private final JwtService jwtService;
		JwtAuthFilter(JwtService jwtService) { this.jwtService = jwtService; }
		@Override
		protected void doFilterInternal(HttpServletRequest request, HttpServletResponse response, FilterChain filterChain) throws ServletException, IOException {
			String auth = request.getHeader("Authorization");
			if (auth != null && auth.startsWith("Bearer ")) {
				String token = auth.substring(7);
				String subject = jwtService.validateAndGetSubject(token);
				if (subject != null && SecurityContextHolder.getContext().getAuthentication() == null) {
					UserDetails principal = User.withUsername(subject).password("").authorities(List.of()).build();
					UsernamePasswordAuthenticationToken authentication = new UsernamePasswordAuthenticationToken(principal, null, principal.getAuthorities());
					SecurityContextHolder.getContext().setAuthentication(authentication);
				}
			}
			filterChain.doFilter(request, response);
		}
	}
}
