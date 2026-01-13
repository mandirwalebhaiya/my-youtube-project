package com.example.demo_chat.controller;

import java.util.Set;

import org.apache.catalina.User;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.messaging.handler.annotation.MessageMapping;
import org.springframework.messaging.handler.annotation.Payload;
import org.springframework.messaging.handler.annotation.SendTo;
import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.GetMapping;

import com.example.demo_chat.dto.ChatMessage;
import com.example.demo_chat.registry.UserStorage;


@Controller
public class ChatController {
    
    @Autowired
    UserStorage userStorage;

    @GetMapping("/")
    public String home() {
        return "chat";
    }

    @MessageMapping("/send")
    @SendTo("/topic/messages")
    public ChatMessage handleMessage(@Payload ChatMessage message) {
        // Process the incoming chat message
         System.out.println("handler-------"+message);
        return message;
    }

    @MessageMapping("/addUser")
    @SendTo("/topic/users")
    public Set<String> addUser(@Payload ChatMessage message) {
        // Process the incoming user addition message
        userStorage.addUser(message.getSender());
        return userStorage.getUsers();
    }

    @MessageMapping("/leave")
    @SendTo("/topic/users")
    public Set<String> userLeft(@Payload ChatMessage message) {
        // Process the incoming user leaving message      
        userStorage.removeUser(message.getSender());
        return userStorage.getUsers();
    }



}
