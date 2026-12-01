package br.com.techservices.controller;

import br.com.techservices.dto.SolicitacaoDtos.SolicitacaoRequest;
import br.com.techservices.dto.SolicitacaoDtos.SolicitacaoResponse;
import br.com.techservices.exception.ApiException;
import br.com.techservices.exception.GlobalExceptionHandler;
import br.com.techservices.service.SolicitacaoService;
import jakarta.validation.Validator;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping("/api/solicitacoes")
public class SolicitacaoController {

    private final SolicitacaoService solicitacaoService;
    private final Validator validator;

    public SolicitacaoController(SolicitacaoService solicitacaoService, Validator validator) {
        this.solicitacaoService = solicitacaoService;
        this.validator = validator;
    }

    /** GET /api/solicitacoes/{login} → solicitações do cliente em ordem cronológica. */
    @GetMapping("/{login}")
    public List<SolicitacaoResponse> listar(@PathVariable String login) {
        return solicitacaoService.listarPorLogin(login);
    }

    /**
     * PUT /api/solicitacoes/{login} → substitui a lista completa do cliente.
     * Uma lista vazia remove todas as solicitações.
     */
    @PutMapping("/{login}")
    public List<SolicitacaoResponse> atualizar(@PathVariable String login,
                                               @RequestBody List<SolicitacaoRequest> itens) {
        validarItens(itens);
        return solicitacaoService.substituirLista(login, itens);
    }

    /**
     * Validação explícita de cada item da lista (Bean Validation não valida elementos
     * de uma lista no corpo sem método-validação via AOP, que gerava 500).
     * Item nulo → 400 "corpo inválido"; item com regra violada → 400 "dados inválidos".
     */
    private void validarItens(List<SolicitacaoRequest> itens) {
        for (SolicitacaoRequest item : itens) {
            if (item == null) {
                throw ApiException.requisicaoInvalida(GlobalExceptionHandler.MSG_CORPO_INVALIDO);
            }
            if (!validator.validate(item).isEmpty()) {
                throw ApiException.requisicaoInvalida(GlobalExceptionHandler.MSG_DADOS_INVALIDOS);
            }
        }
    }
}
