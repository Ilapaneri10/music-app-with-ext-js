package com.musicapp.config;

import org.springframework.context.annotation.ComponentScan;
import org.springframework.context.annotation.Configuration;

@Configuration
@ComponentScan(basePackages = {"com.musicapp.service", "com.musicapp.repository", "com.musicapp.config"})
public class ServiceConfig {

}
