<?php
ini_set("display_errors", "0");
header("Content-Type: application/json; charset=UTF-8");
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: GET, POST, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type");

if ($_SERVER["REQUEST_METHOD"] === "OPTIONS") {
    http_response_code(200);
    exit;
}

require_once "conexao.php";
$metodo = $_SERVER["REQUEST_METHOD"];

try {
    // LISTAR AVALIAÇÕES DE UMA ATRAÇÃO
    if ($metodo === "GET") {
        $atracaoId = trim($_GET["atracao_id"] ?? "");
        $usuarioLogadoId = (int)($_GET["usuario_id"] ?? 0);

        if ($atracaoId === "") {
            http_response_code(400);
            echo json_encode(["erro" => "ID da atração não informado."]);
            exit;
        }

        $stmt = $pdo->prepare(
            "SELECT a.id, a.usuario_id, a.nota, a.comentario, a.uteis, a.criado_em, u.nome AS autor_nome,
                    EXISTS(
                        SELECT 1 FROM avaliacao_uteis au 
                        WHERE au.avaliacao_id = a.id AND au.usuario_id = :usuario_logado_id
                    ) AS usuario_marcou_util
             FROM avaliacoes a
             INNER JOIN usuarios u ON u.id = a.usuario_id
             WHERE a.atracao_id = :atracao_id
             ORDER BY a.id DESC"
        );
        $stmt->execute([
            ":atracao_id" => $atracaoId,
            ":usuario_logado_id" => $usuarioLogadoId,
        ]);
        $lista = $stmt->fetchAll(PDO::FETCH_ASSOC);

        echo json_encode($lista);
        exit;
    }

    // CRIAR, EDITAR, EXCLUIR OU ALTERNAR "ÚTIL" (1 POR USUÁRIO)
    if ($metodo === "POST") {
        $dados = json_decode(file_get_contents("php://input"), true) ?? [];
        $acao = $dados["acao"] ?? "criar";

        if ($acao === "editar") {
            $avaliacaoId = (int)($dados["avaliacao_id"] ?? 0);
            $usuarioId = (int)($dados["usuario_id"] ?? 0);
            $nota = (int)($dados["nota"] ?? 0);
            $comentario = trim($dados["comentario"] ?? "");

            if ($avaliacaoId <= 0 || $usuarioId <= 0 || $nota < 1 || $nota > 5 || $comentario === "") {
                http_response_code(400);
                echo json_encode(["erro" => "Informe uma nota válida e o comentário."]);
                exit;
            }

            $upd = $pdo->prepare(
                "UPDATE avaliacoes 
                 SET nota = :nota, comentario = :comentario 
                 WHERE id = :id AND usuario_id = :usuario_id"
            );
            $upd->execute([
                ":nota" => $nota,
                ":comentario" => $comentario,
                ":id" => $avaliacaoId,
                ":usuario_id" => $usuarioId,
            ]);

            echo json_encode(["sucesso" => true, "mensagem" => "Avaliação atualizada!"]);
            exit;
        }

        if ($acao === "excluir") {
            $avaliacaoId = (int)($dados["avaliacao_id"] ?? 0);
            $usuarioId = (int)($dados["usuario_id"] ?? 0);

            if ($avaliacaoId <= 0 || $usuarioId <= 0) {
                http_response_code(400);
                echo json_encode(["erro" => "Dados inválidos para exclusão."]);
                exit;
            }

            $del = $pdo->prepare("DELETE FROM avaliacoes WHERE id = :id AND usuario_id = :usuario_id");
            $del->execute([
                ":id" => $avaliacaoId,
                ":usuario_id" => $usuarioId,
            ]);

            echo json_encode(["sucesso" => true]);
            exit;
        }

        if ($acao === "util") {
            $avaliacaoId = (int)($dados["avaliacao_id"] ?? 0);
            $usuarioId = (int)($dados["usuario_id"] ?? 0);

            if ($avaliacaoId <= 0 || $usuarioId <= 0) {
                http_response_code(400);
                echo json_encode(["erro" => "Faça login para marcar como útil."]);
                exit;
            }

            // Verifica se este usuário já marcou esta avaliação
            $check = $pdo->prepare(
                "SELECT id FROM avaliacao_uteis WHERE avaliacao_id = :avaliacao_id AND usuario_id = :usuario_id"
            );
            $check->execute([
                ":avaliacao_id" => $avaliacaoId,
                ":usuario_id" => $usuarioId,
            ]);
            $jaMarcou = $check->fetch(PDO::FETCH_ASSOC);

            if ($jaMarcou) {
                // Remove o voto
                $del = $pdo->prepare("DELETE FROM avaliacao_uteis WHERE id = :id");
                $del->execute([":id" => $jaMarcou["id"]]);

                $upd = $pdo->prepare("UPDATE avaliacoes SET uteis = GREATEST(uteis - 1, 0) WHERE id = :id");
                $upd->execute([":id" => $avaliacaoId]);
                $marcado = false;
            } else {
                // Adiciona o voto único
                $ins = $pdo->prepare(
                    "INSERT INTO avaliacao_uteis (avaliacao_id, usuario_id) VALUES (:avaliacao_id, :usuario_id)"
                );
                $ins->execute([
                    ":avaliacao_id" => $avaliacaoId,
                    ":usuario_id" => $usuarioId,
                ]);

                $upd = $pdo->prepare("UPDATE avaliacoes SET uteis = uteis + 1 WHERE id = :id");
                $upd->execute([":id" => $avaliacaoId]);
                $marcado = true;
            }

            echo json_encode(["sucesso" => true, "marcado" => $marcado]);
            exit;
        }

        $usuarioId = (int)($dados["usuario_id"] ?? 0);
        $atracaoId = trim($dados["atracao_id"] ?? "");
        $nota = (int)($dados["nota"] ?? 0);
        $comentario = trim($dados["comentario"] ?? "");

        if ($usuarioId <= 0 || $atracaoId === "" || $nota < 1 || $nota > 5 || $comentario === "") {
            http_response_code(400);
            echo json_encode(["erro" => "Selecione uma nota de 1 a 5 e escreva um comentário."]);
            exit;
        }

        $ins = $pdo->prepare(
            "INSERT INTO avaliacoes (usuario_id, atracao_id, nota, comentario)
             VALUES (:usuario_id, :atracao_id, :nota, :comentario)"
        );
        $ins->execute([
            ":usuario_id" => $usuarioId,
            ":atracao_id" => $atracaoId,
            ":nota" => $nota,
            ":comentario" => $comentario,
        ]);

        echo json_encode(["sucesso" => true, "mensagem" => "Avaliação publicada!"]);
        exit;
    }
} catch (Throwable $e) {
    http_response_code(500);
    echo json_encode(["erro" => "Erro no servidor: " . $e->getMessage()]);
}
