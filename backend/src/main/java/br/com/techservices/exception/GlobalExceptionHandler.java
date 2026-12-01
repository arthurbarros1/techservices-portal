package br.com.techservices.exception;

import jakarta.servlet.http.HttpServletRequest;
import jakarta.validation.ConstraintViolationException;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.http.converter.HttpMessageNotReadableException;
import org.springframework.validation.FieldError;
import org.springframework.web.HttpRequestMethodNotSupportedException;
import org.springframework.web.bind.MethodArgumentNotValidException;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.RestControllerAdvice;
import org.springframework.web.method.annotation.HandlerMethodValidationException;
import org.springframework.web.servlet.resource.NoResourceFoundException;

import java.time.OffsetDateTime;
import java.util.Comparator;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;

/**
 * Padroniza as respostas de erro da API no formato:
 * { "timestamp", "status", "erro", "mensagem", "campos" }
 * O backend Node.js (/backend-node) devolve exatamente as mesmas mensagens.
 */
@RestControllerAdvice
public class GlobalExceptionHandler {

    public static final String MSG_DADOS_INVALIDOS = "Dados inválidos. Verifique os campos informados.";
    public static final String MSG_CORPO_INVALIDO = "Corpo da requisição ausente ou em formato inválido.";

    private static final Logger log = LoggerFactory.getLogger(GlobalExceptionHandler.class);

    /**
     * Quando um campo viola mais de uma regra (ex.: nome "" fere @NotBlank e @Size),
     * a mensagem exibida segue esta prioridade — a mesma ordem de checagem do backend Node.
     * Sem isso, o Bean Validation escolheria uma delas de forma imprevisível.
     */
    private static final List<String> PRIORIDADE = List.of(
            "NotBlank", "NotNull", "Pattern", "Email", "DecimalMin", "Min", "Max", "Digits", "Size");

    public record ErroResponse(OffsetDateTime timestamp, int status, String erro, String mensagem,
                               Map<String, String> campos) {
    }

    @ExceptionHandler(ApiException.class)
    public ResponseEntity<ErroResponse> tratarApi(ApiException ex) {
        return montar(ex.getStatus(), ex.getMessage(), null);
    }

    @ExceptionHandler(MethodArgumentNotValidException.class)
    public ResponseEntity<ErroResponse> tratarValidacao(MethodArgumentNotValidException ex) {
        Map<String, String> campos = new LinkedHashMap<>();
        ex.getBindingResult().getFieldErrors().stream()
                .sorted(Comparator.comparingInt(GlobalExceptionHandler::prioridade))
                .forEach(e -> campos.putIfAbsent(e.getField(), e.getDefaultMessage()));
        return montar(HttpStatus.BAD_REQUEST, MSG_DADOS_INVALIDOS, campos);
    }

    @ExceptionHandler({HandlerMethodValidationException.class, ConstraintViolationException.class})
    public ResponseEntity<ErroResponse> tratarValidacaoMetodo(Exception ex) {
        return montar(HttpStatus.BAD_REQUEST, MSG_DADOS_INVALIDOS, null);
    }

    @ExceptionHandler(HttpMessageNotReadableException.class)
    public ResponseEntity<ErroResponse> tratarJsonInvalido(HttpMessageNotReadableException ex) {
        return montar(HttpStatus.BAD_REQUEST, MSG_CORPO_INVALIDO, null);
    }

    @ExceptionHandler(NoResourceFoundException.class)
    public ResponseEntity<ErroResponse> tratarRotaInexistente(HttpServletRequest req) {
        return montar(HttpStatus.NOT_FOUND,
                "Rota não encontrada: " + req.getMethod() + " " + req.getRequestURI(), null);
    }

    @ExceptionHandler(HttpRequestMethodNotSupportedException.class)
    public ResponseEntity<ErroResponse> tratarMetodoNaoSuportado(HttpServletRequest req) {
        return montar(HttpStatus.METHOD_NOT_ALLOWED,
                "Método " + req.getMethod() + " não suportado em " + req.getRequestURI() + ".", null);
    }

    /** Qualquer erro inesperado: 500 no mesmo formato (sem expor detalhes internos). */
    @ExceptionHandler(Exception.class)
    public ResponseEntity<ErroResponse> tratarInesperado(Exception ex) {
        log.error("Erro inesperado", ex);
        return montar(HttpStatus.INTERNAL_SERVER_ERROR, "Erro interno no servidor.", null);
    }

    private static int prioridade(FieldError erro) {
        int i = PRIORIDADE.indexOf(erro.getCode());
        return i < 0 ? PRIORIDADE.size() : i;
    }

    private ResponseEntity<ErroResponse> montar(HttpStatus status, String mensagem, Map<String, String> campos) {
        ErroResponse corpo = new ErroResponse(OffsetDateTime.now(), status.value(),
                status.getReasonPhrase(), mensagem, campos);
        return ResponseEntity.status(status).body(corpo);
    }
}
