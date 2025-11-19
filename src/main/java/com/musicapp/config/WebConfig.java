package com.musicapp.config;

import org.springframework.context.annotation.ComponentScan;
import org.springframework.context.annotation.Configuration;
import org.springframework.web.servlet.config.annotation.DefaultServletHandlerConfigurer;
import org.springframework.web.servlet.config.annotation.EnableWebMvc;
import org.springframework.web.servlet.config.annotation.ResourceHandlerRegistry;
import org.springframework.web.servlet.config.annotation.WebMvcConfigurer;

@Configuration
@EnableWebMvc
@ComponentScan(basePackages = "com.musicapp.controller")
public class WebConfig implements WebMvcConfigurer {

    @Override
    public void addResourceHandlers(ResourceHandlerRegistry registry) {
        // This configuration tells Spring to serve static resources and sets the correct MIME types.
        
        // Serve files from the /css/ directory
        registry.addResourceHandler("/css/**")
                .addResourceLocations("/css/");

        // Serve files from the /js/ directory
        registry.addResourceHandler("/js/**")
                .addResourceLocations("/js/");

        // Serve files from the /resources/ directory
        registry.addResourceHandler("/resources/**")
                .addResourceLocations("/resources/");
    }

    @Override
    public void configureDefaultServletHandling(DefaultServletHandlerConfigurer configurer) {
        // This tells the DispatcherServlet to forward requests for static resources 
        // to the servlet container's default servlet. This is a reliable fallback.
        configurer.enable();
    }
}
