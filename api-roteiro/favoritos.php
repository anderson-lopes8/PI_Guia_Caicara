<?php
header("Content-Type: application/json; charset=UTF-8");
require_once "conexao.php";

$metodo = $_SERVER["REQUEST_METHOD"];

// 1. LISTAR FAVORITOS (GET)
if ($metodo === "GET") {
    $usuarioId = $_GET["usuario_id"] ?? $_GET["usuarios_id"] ?? null;

    if (!$usuarioId || !is_numeric($usuarioId)) {
        http_response_code(400);
        echo json_encode(["erro" => "ID de usuário inválido."]);
        exit;
    }

    try {
        $stmt = $pdo->prepare("SELECT atracao_id FROM favoritos WHERE usuario_id = :usuario_id");
        $stmt->execute([":usuario_id" => (int)$usuarioId]);
        $ids = $stmt->fetchAll(PDO::FETCH_COLUMN);

        echo json_encode(array_values(array_map("strval", $ids ?: [])));
    } catch (Throwable $e) {
        http_response_code(500);
        echo json_encode(["erro" => "Erro ao buscar favoritos: " . $e->getMessage()]);
    }
    exit;
}

// 2. ADICIONAR, REMOVER OU ALTERNAR FAVORITO (POST)
if ($metodo === "POST") {
    $dados = json_decode(file_get_contents("php://input"), true);
    if (!is_array($dados)) {
        $dados = [];
    }

    $usuarioId = $dados["usuario_id"] ?? null;
    $atracaoId = trim((string)($dados["atracao_id"] ?? ""));
    $acao = $dados["acao"] ?? "toggle";

    if (!$usuarioId || !is_numeric($usuarioId)) {
        http_response_code(400);
        echo json_encode(["erro" => "ID de usuário inválido."]);
        exit;
    }

    if ($atracaoId === "") {
        http_response_code(400);
        echo json_encode(["erro" => "ID da atração inválido."]);
        exit;
    }

    try {
        $usuarioId = (int)$usuarioId;

        // Verifica se já está favoritado
        $stmtCheck = $pdo->prepare("SELECT id FROM favoritos WHERE usuario_id = :usuario_id AND atracao_id = :atracao_id");
        $stmtCheck->execute([
            ":usuario_id" => $usuarioId,
            ":atracao_id" => $atracaoId
        ]);
        $existe = $stmtCheck->fetch();

        if ($acao === "adicionar") {
            if (!$existe) {
                $stmt = $pdo->prepare("INSERT INTO favoritos (usuario_id, atracao_id) VALUES (:usuario_id, :atracao_id)");
                $stmt->execute([":usuario_id" => $usuarioId, ":atracao_id" => $atracaoId]);
            }
            echo json_encode(["sucesso" => true, "favoritado" => true]);
            exit;
        }

        if ($acao === "remover") {
            $stmt = $pdo->prepare("DELETE FROM favoritos WHERE usuario_id = :usuario_id AND atracao_id = :atracao_id");
            $stmt->execute([":usuario_id" => $usuarioId, ":atracao_id" => $atracaoId]);
            echo json_encode(["sucesso" => true, "favoritado" => false]);
            exit;
        }

        // Padrão: toggle (alternar)
        if ($existe) {
            $stmt = $pdo->prepare("DELETE FROM favoritos WHERE usuario_id = :usuario_id AND atracao_id = :atracao_id");
            $stmt->execute([":usuario_id" => $usuarioId, ":atracao_id" => $atracaoId]);
            echo json_encode(["sucesso" => true, "favoritado" => false]);
        } else {
            $stmt = $pdo->prepare("INSERT INTO favoritos (usuario_id, atracao_id) VALUES (:usuario_id, :atracao_id)");
            $stmt->execute([":usuario_id" => $usuarioId, ":atracao_id" => $atracaoId]);
            echo json_encode(["sucesso" => true, "favoritado" => true]);
        }
    } catch (Throwable $e) {
        http_response_code(500);
        echo json_encode(["erro" => "Erro ao salvar favorito: " . $e->getMessage()]);
    }
    exit;
}

http_response_code(405);
echo json_encode(["erro" => "Método não permitido."]);
