package com.familystory.server.conversation;

import com.familystory.server.conversation.dto.SaveConversationRequest;
import jakarta.validation.Valid;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.net.URI;

@RestController
@RequestMapping("/api/conversations")
public class ConversationController {
	private final ConversationService conversationService;

	public ConversationController(ConversationService conversationService) {
		this.conversationService = conversationService;
	}

	@PostMapping
	public ResponseEntity<?> saveConversation(@Valid @RequestBody SaveConversationRequest request) {
		Long id = conversationService.saveConversation(request);
		return ResponseEntity.created(URI.create("/api/conversations/" + id)).body(id);
	}
}
