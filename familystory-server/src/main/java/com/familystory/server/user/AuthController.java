package com.familystory.server.user;

import com.familystory.server.security.JwtService;
import com.familystory.server.user.model.UserAccount;
import com.familystory.server.user.repo.UserAccountRepository;
import jakarta.validation.Valid;
import org.springframework.http.ResponseEntity;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/auth")
public class AuthController {
	private final UserAccountRepository users;
	private final JwtService jwt;
	private final PasswordEncoder encoder = new BCryptPasswordEncoder();

	public AuthController(UserAccountRepository users, JwtService jwt) {
		this.users = users;
		this.jwt = jwt;
	}

	@PostMapping("/register")
	public ResponseEntity<?> register(@Valid @RequestBody AuthDtos.RegisterRequest req) {
		if (users.existsByEmail(req.email)) {
			return ResponseEntity.badRequest().body("이미 가입된 이메일입니다.");
		}
		UserAccount u = new UserAccount();
		u.setEmail(req.email);
		u.setPasswordHash(encoder.encode(req.password));
		users.save(u);
		String token = jwt.generateToken(u.getEmail());
		return ResponseEntity.ok(new AuthDtos.AuthResponse(token));
	}

	@PostMapping("/login")
	public ResponseEntity<?> login(@Valid @RequestBody AuthDtos.LoginRequest req) {
		UserAccount u = users.findByEmail(req.email).orElse(null);
		if (u == null || !encoder.matches(req.password, u.getPasswordHash())) {
			return ResponseEntity.status(401).body("이메일 또는 비밀번호가 올바르지 않습니다.");
		}
		String token = jwt.generateToken(u.getEmail());
		return ResponseEntity.ok(new AuthDtos.AuthResponse(token));
	}
}





