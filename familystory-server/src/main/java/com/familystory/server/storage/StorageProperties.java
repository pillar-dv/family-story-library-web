package com.familystory.server.storage;

import org.springframework.boot.context.properties.ConfigurationProperties;

@ConfigurationProperties(prefix = "storage")
public class StorageProperties {
	private String provider = "local"; // local | supabase
	private String localDir = "uploads";
	private String publicBaseUrl = "http://localhost:8080/files";
	private String supabaseUrl;
	private String supabaseBucket;
	private String supabaseServiceKey;

	public String getProvider() { return provider; }
	public void setProvider(String provider) { this.provider = provider; }
	public String getLocalDir() { return localDir; }
	public void setLocalDir(String localDir) { this.localDir = localDir; }
	public String getPublicBaseUrl() { return publicBaseUrl; }
	public void setPublicBaseUrl(String publicBaseUrl) { this.publicBaseUrl = publicBaseUrl; }
	public String getSupabaseUrl() { return supabaseUrl; }
	public void setSupabaseUrl(String supabaseUrl) { this.supabaseUrl = supabaseUrl; }
	public String getSupabaseBucket() { return supabaseBucket; }
	public void setSupabaseBucket(String supabaseBucket) { this.supabaseBucket = supabaseBucket; }
	public String getSupabaseServiceKey() { return supabaseServiceKey; }
	public void setSupabaseServiceKey(String supabaseServiceKey) { this.supabaseServiceKey = supabaseServiceKey; }
}
