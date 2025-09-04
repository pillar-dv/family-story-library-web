package com.familystory.server;

import org.junit.jupiter.api.Test;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.test.context.TestPropertySource;

@SpringBootTest
@TestPropertySource(properties = "security.jwt.secret=V91lPWBlY79ad4yS3+yWNqG+USBDiN/giVqxXnQQMao=")
class SanityBootTest {

    @Test
    void contextLoads() {
    }

}
