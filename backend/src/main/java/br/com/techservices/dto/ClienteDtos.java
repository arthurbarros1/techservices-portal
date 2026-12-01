package br.com.techservices.dto;

import br.com.techservices.model.Cliente;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Pattern;
import jakarta.validation.constraints.Size;

import java.time.LocalDate;

/** DTOs do cadastro de clientes. A senha nunca é devolvida nas respostas. */
public final class ClienteDtos {

    private ClienteDtos() {
    }

    /** Mesma regra de e-mail do frontend e do backend Node (exige domínio com ponto). */
    public static final String REGEX_EMAIL = "^\\s*[^\\s@]+@[^\\s@]+\\.[^\\s@]+\\s*$";

    public record ClienteRequest(
            @NotBlank(message = "Informe o nome.")
            @Size(max = 120, message = "O nome deve ter no máximo 120 caracteres.") String nome,
            @NotBlank(message = "Informe o login.")
            @Pattern(regexp = REGEX_EMAIL, message = "Login deve ser um e-mail válido.")
            @Size(max = 120, message = "O login deve ter no máximo 120 caracteres.") String login,
            @NotBlank(message = "Informe a senha.") String senha,
            @Size(max = 14, message = "O CPF deve ter no máximo 14 caracteres.") String cpf,
            LocalDate dataNascimento,
            @Size(max = 20, message = "O telefone deve ter no máximo 20 caracteres.") String telefone,
            @Size(max = 20, message = "O estado civil deve ter no máximo 20 caracteres.") String estadoCivil,
            @Size(max = 30, message = "A escolaridade deve ter no máximo 30 caracteres.") String escolaridade) {
    }

    public record ClienteResponse(Long id, String nome, String login) {
        public static ClienteResponse de(Cliente c) {
            return new ClienteResponse(c.getId(), c.getNome(), c.getLogin());
        }
    }
}
