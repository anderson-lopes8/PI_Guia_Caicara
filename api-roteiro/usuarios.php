<?php
header("Content-Type: application/json; charset=UTF-8");
header("Access-Control-Allow-Methods: GET, POST, PUT, DELETE, OPTIONS");

// Sua conexão com o banco roteiro_caicara
 $pdo = new PDO("mysql:host=localhost;dbname=roteiro_caicara;charset=utf8", "root", "");

if ($_SERVER['REQUEST_METHOD'] === 'DELETE') {
    // Pega o 'id' enviado no link (?id=3) ou no JSON
    $dadosJson = json_decode(file_get_contents("php://input"), true);
    $id = $_GET['id'] ?? $dadosJson['id'] ?? null;

    if (!$id) {
        http_response_code(400);
        echo json_encode(["sucesso" => false, "mensagem" => "ID do usuário não informado."]);
        exit;
    }

    $stmt = $pdo->prepare("DELETE FROM usuarios WHERE id = :id");
    $stmt->execute([':id' => $id]);

    if ($stmt->rowCount() > 0) {
        echo json_encode(["sucesso" => true, "mensagem" => "Usuário deletado com sucesso."]);
    } else {
        http_response_code(404);
        echo json_encode(["sucesso" => false, "mensagem" => "Usuário não encontrado."]);
    }
}
?>
