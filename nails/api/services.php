<?php
require_once 'config.php';

$method = $_SERVER['REQUEST_METHOD'];
$conn = getDBConnection();

switch ($method) {
    case 'GET':
        getServices();
        break;
    case 'POST':
        createService();
        break;
    default:
        http_response_code(405);
        echo json_encode(['error' => 'Method not allowed']);
        break;
}

function getServices() {
    global $conn;
    
    $category = $_GET['category'] ?? null;
    $limit = $_GET['limit'] ?? null;
    
    $sql = "SELECT * FROM services WHERE is_active = 1";
    
    if ($category) {
        $sql .= " AND category = ?";
        $stmt = $conn->prepare($sql);
        $stmt->bind_param("s", $category);
    } else {
        $stmt = $conn->prepare($sql);
    }
    
    $stmt->execute();
    $result = $stmt->get_result();
    $services = $result->fetch_all(MYSQLI_ASSOC);
    
    // Group by category for easier frontend processing
    $grouped = [];
    foreach ($services as $service) {
        $grouped[$service['category']][] = $service;
    }
    
    echo json_encode($grouped);
}

function createService() {
    global $conn;
    
    $data = json_decode(file_get_contents('php://input'), true);
    
    $required = ['name', 'price', 'category'];
    foreach ($required as $field) {
        if (empty($data[$field])) {
            http_response_code(400);
            echo json_encode(['error' => "Field '$field' is required"]);
            return;
        }
    }
    
    $sql = "INSERT INTO services (category, name, description, price, duration, image_url) 
            VALUES (?, ?, ?, ?, ?, ?)";
    
    $stmt = $conn->prepare($sql);
    $stmt->bind_param(
        "sssdss",
        $data['category'],
        $data['name'],
        $data['description'] ?? '',
        $data['price'],
        $data['duration'] ?? '',
        $data['image_url'] ?? ''
    );
    
    if ($stmt->execute()) {
        $serviceId = $stmt->insert_id;
        echo json_encode([
            'success' => true,
            'message' => 'Service created successfully',
            'service_id' => $serviceId
        ]);
    } else {
        http_response_code(500);
        echo json_encode(['error' => 'Failed to create service']);
    }
}
?>