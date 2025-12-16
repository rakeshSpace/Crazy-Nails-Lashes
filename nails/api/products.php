<?php
require_once 'config.php';

$method = $_SERVER['REQUEST_METHOD'];
$conn = getDBConnection();

switch ($method) {
    case 'GET':
        getProducts();
        break;
    case 'POST':
        createProduct();
        break;
    case 'PUT':
        updateProduct();
        break;
    case 'DELETE':
        deleteProduct();
        break;
    default:
        http_response_code(405);
        echo json_encode(['error' => 'Method not allowed']);
        break;
}

function getProducts() {
    global $conn;
    
    $category = $_GET['category'] ?? null;
    $featured = $_GET['featured'] ?? null;
    $limit = $_GET['limit'] ?? null;
    $search = $_GET['search'] ?? null;
    
    $sql = "SELECT * FROM products WHERE 1=1";
    $params = [];
    $types = "";
    
    if ($category) {
        $sql .= " AND category = ?";
        $params[] = $category;
        $types .= "s";
    }
    
    if ($featured !== null) {
        $sql .= " AND featured = ?";
        $params[] = $featured === 'true' ? 1 : 0;
        $types .= "i";
    }
    
    if ($search) {
        $sql .= " AND (name LIKE ? OR description LIKE ?)";
        $searchTerm = "%$search%";
        $params[] = $searchTerm;
        $params[] = $searchTerm;
        $types .= "ss";
    }
    
    $sql .= " ORDER BY created_at DESC";
    
    if ($limit) {
        $sql .= " LIMIT ?";
        $params[] = (int)$limit;
        $types .= "i";
    }
    
    $stmt = $conn->prepare($sql);
    
    if ($params) {
        $stmt->bind_param($types, ...$params);
    }
    
    $stmt->execute();
    $result = $stmt->get_result();
    $products = $result->fetch_all(MYSQLI_ASSOC);
    
    echo json_encode($products);
}

function createProduct() {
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
    
    $sql = "INSERT INTO products (name, description, price, category, badge, featured, in_stock, rating, image_url) 
            VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)";
    
    $stmt = $conn->prepare($sql);
    $stmt->bind_param(
        "ssdsssiis",
        $data['name'],
        $data['description'] ?? '',
        $data['price'],
        $data['category'],
        $data['badge'] ?? '',
        $data['featured'] ?? 0,
        $data['in_stock'] ?? 1,
        $data['rating'] ?? 0,
        $data['image_url'] ?? ''
    );
    
    if ($stmt->execute()) {
        $productId = $stmt->insert_id;
        echo json_encode([
            'success' => true,
            'message' => 'Product created successfully',
            'product_id' => $productId
        ]);
    } else {
        http_response_code(500);
        echo json_encode(['error' => 'Failed to create product']);
    }
}

function updateProduct() {
    global $conn;
    
    $id = $_GET['id'] ?? null;
    if (!$id) {
        http_response_code(400);
        echo json_encode(['error' => 'Product ID is required']);
        return;
    }
    
    $data = json_decode(file_get_contents('php://input'), true);
    
    $fields = [];
    $values = [];
    $types = "";
    
    $allowedFields = ['name', 'description', 'price', 'category', 'badge', 'featured', 'in_stock', 'rating', 'image_url'];
    
    foreach ($allowedFields as $field) {
        if (isset($data[$field])) {
            $fields[] = "$field = ?";
            $values[] = $data[$field];
            $types .= getParamType($data[$field]);
        }
    }
    
    if (empty($fields)) {
        http_response_code(400);
        echo json_encode(['error' => 'No fields to update']);
        return;
    }
    
    $values[] = $id;
    $types .= "i";
    
    $sql = "UPDATE products SET " . implode(', ', $fields) . " WHERE id = ?";
    
    $stmt = $conn->prepare($sql);
    $stmt->bind_param($types, ...$values);
    
    if ($stmt->execute()) {
        echo json_encode(['success' => true, 'message' => 'Product updated successfully']);
    } else {
        http_response_code(500);
        echo json_encode(['error' => 'Failed to update product']);
    }
}

function deleteProduct() {
    global $conn;
    
    $id = $_GET['id'] ?? null;
    if (!$id) {
        http_response_code(400);
        echo json_encode(['error' => 'Product ID is required']);
        return;
    }
    
    $sql = "DELETE FROM products WHERE id = ?";
    $stmt = $conn->prepare($sql);
    $stmt->bind_param("i", $id);
    
    if ($stmt->execute()) {
        echo json_encode(['success' => true, 'message' => 'Product deleted successfully']);
    } else {
        http_response_code(500);
        echo json_encode(['error' => 'Failed to delete product']);
    }
}

function getParamType($value) {
    if (is_int($value)) return "i";
    if (is_double($value)) return "d";
    return "s";
}
?>