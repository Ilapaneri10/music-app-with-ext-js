package com.musicapp.config;

import org.springframework.web.filter.DelegatingFilterProxy;
import org.springframework.web.servlet.support.AbstractAnnotationConfigDispatcherServletInitializer;

import jakarta.servlet.Filter;

public class WebAppInitializer extends AbstractAnnotationConfigDispatcherServletInitializer {

    @Override
    protected Class<?>[] getRootConfigClasses() {
        // Configuration for backend components like services, repositories, and security
        return new Class<?>[] { ServiceConfig.class, JpaConfig.class, SecurityConfig.class };
    }

    @Override
    protected Class<?>[] getServletConfigClasses() {
        // Configuration for web components like controllers
        return new Class<?>[] { WebConfig.class };
    }

    @Override
    protected String[] getServletMappings() {
        // Map the DispatcherServlet to all requests
        return new String[] { "/" };
    }

    @Override
    protected Filter[] getServletFilters() {
        // Register the Spring Security filter chain with the servlet container.
        DelegatingFilterProxy securityFilterChain = new DelegatingFilterProxy("springSecurityFilterChain");
        return new Filter[] { securityFilterChain };
    }
}
