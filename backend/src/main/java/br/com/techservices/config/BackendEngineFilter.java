package br.com.techservices.config;

import jakarta.servlet.FilterChain;
import jakarta.servlet.ServletException;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import org.springframework.core.Ordered;
import org.springframework.core.annotation.Order;
import org.springframework.stereotype.Component;
import org.springframework.web.filter.OncePerRequestFilter;

import java.io.IOException;

/**
 * Identifica o backend em todas as respostas (sucesso, erro e preflight CORS),
 * para que fique visível na aba Network do navegador qual API atendeu a chamada.
 * O backend Node.js envia o mesmo header com o valor "Node-Express".
 */
@Component
@Order(Ordered.HIGHEST_PRECEDENCE)
public class BackendEngineFilter extends OncePerRequestFilter {

    public static final String HEADER = "X-Backend-Engine";
    public static final String VALOR = "Spring-Boot";

    @Override
    protected void doFilterInternal(HttpServletRequest request, HttpServletResponse response, FilterChain chain)
            throws ServletException, IOException {
        response.setHeader(HEADER, VALOR);
        chain.doFilter(request, response);
    }
}
