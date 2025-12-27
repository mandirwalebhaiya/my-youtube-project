package com.example.demo_chat.controller;

import org.springframework.messaging.handler.annotation.MessageMapping;
import org.springframework.messaging.handler.annotation.Payload;
import org.springframework.messaging.handler.annotation.SendTo;
import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.GetMapping;

import com.example.demo_chat.dto.ChatMessage;


@Controller
public class ChatController {
    
    @GetMapping("/")
    public String home() {
        return "chat";
    }

    @MessageMapping("/send")
    @SendTo("/topic/messages")
    public ChatMessage handleMessage(@Payload ChatMessage message) {
        // Process the incoming chat message
        return message;
    }

        
}
