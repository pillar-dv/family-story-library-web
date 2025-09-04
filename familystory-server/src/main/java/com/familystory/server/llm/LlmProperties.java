package com.familystory.server.llm;

import org.springframework.boot.context.properties.ConfigurationProperties;

@ConfigurationProperties(prefix = "llm")
public class LlmProperties {
	private LlmProvider provider = LlmProvider.NONE;
	private String openaiApiKey;
	private String claudeApiKey;

	public LlmProvider getProvider() { return provider; }
	public void setProvider(LlmProvider provider) { this.provider = provider; }
	public String getOpenaiApiKey() { return openaiApiKey; }
	public void setOpenaiApiKey(String openaiApiKey) { this.openaiApiKey = openaiApiKey; }
	public String getClaudeApiKey() { return claudeApiKey; }
	public void setClaudeApiKey(String claudeApiKey) { this.claudeApiKey = claudeApiKey; }
}





