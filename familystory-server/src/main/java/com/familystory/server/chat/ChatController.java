package com.familystory.server.chat;

import com.familystory.server.chat.dto.ChatRequest;
import com.familystory.server.chat.dto.ChatResponse;
import jakarta.validation.Valid;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import reactor.core.publisher.Flux;

import java.time.Duration;

@RestController
@RequestMapping("/api/chat")
public class ChatController {
	private final ChatService chatService;

	public ChatController(ChatService chatService) {
		this.chatService = chatService;
	}

	@PostMapping
	public ResponseEntity<ChatResponse> chat(@Valid @RequestBody ChatRequest request) {
		String reply = chatService.generateReply(request.getMessage());
		return ResponseEntity.ok(new ChatResponse(reply));
	}

	@PostMapping("/context")
	public Flux<String> chatWithContext(@Valid @RequestBody ChatRequest request) {
		return chatService.generateReplyWithContext(request.getConversationId(), request.getMessage())
				.flatMapMany(text -> Flux.just(text));
	}

	@GetMapping(value = "/stream", produces = MediaType.TEXT_EVENT_STREAM_VALUE)
	public Flux<String> stream(@RequestParam("q") String message, @RequestParam(value = "conversationId", required = false) Long conversationId) {
		return chatService.generateReplyWithContext(conversationId, message)
				.flatMapMany(text -> Flux.fromArray(text.split(" ")))
				.map(token -> "data: " + token + "\n\n")
				.delayElements(Duration.ofMillis(60));
	}
}
