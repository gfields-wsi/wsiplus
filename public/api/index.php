<?php
declare(strict_types=1);
// Application code and secrets are installed outside the public document root.
$private = getenv('WSI_AUDIT_PRIVATE') ?: dirname($_SERVER['DOCUMENT_ROOT']) . '/wsi-plus-private';
if (!is_file($private . '/service.php')) {
    http_response_code(503); header('Content-Type: application/json'); header('Cache-Control: no-store');
    echo json_encode(['error'=>'The audit service is not configured yet.']); exit;
}
require $private . '/service.php';
