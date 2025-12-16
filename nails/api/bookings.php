<?php
require_once 'config.php';

$method = $_SERVER['REQUEST_METHOD'];
$conn = getDBConnection();

switch ($method) {
    case 'GET':
        getBookings();
        break;
    case 'POST':
        createBooking();
        break;
    default:
        http_response_code(405);
        echo json_encode(['error' => 'Method not allowed']);
        break;
}

function getBookings() {
    global $conn;
    
    // For admin use - requires authentication
    $date = $_GET['date'] ?? null;
    $status = $_GET['status'] ?? null;
    
    $sql = "SELECT b.*, s.name as service_name, s.price as service_price 
            FROM bookings b 
            LEFT JOIN services s ON b.service_id = s.id 
            WHERE 1=1";
    
    $params = [];
    $types = "";
    
    if ($date) {
        $sql .= " AND b.booking_date = ?";
        $params[] = $date;
        $types .= "s";
    }
    
    if ($status) {
        $sql .= " AND b.status = ?";
        $params[] = $status;
        $types .= "s";
    }
    
    $sql .= " ORDER BY b.booking_date DESC, b.booking_time DESC";
    
    $stmt = $conn->prepare($sql);
    
    if ($params) {
        $stmt->bind_param($types, ...$params);
    }
    
    $stmt->execute();
    $result = $stmt->get_result();
    $bookings = $result->fetch_all(MYSQLI_ASSOC);
    
    echo json_encode($bookings);
}

function createBooking() {
    global $conn;
    
    $data = json_decode(file_get_contents('php://input'), true);
    
    $required = ['name', 'email', 'phone', 'service_id', 'booking_date', 'booking_time'];
    foreach ($required as $field) {
        if (empty($data[$field])) {
            http_response_code(400);
            echo json_encode(['error' => "Field '$field' is required"]);
            return;
        }
    }
    
    // Check if slot is available
    $checkSql = "SELECT COUNT(*) as count FROM bookings 
                 WHERE booking_date = ? 
                 AND booking_time = ? 
                 AND status IN ('pending', 'confirmed')";
    
    $stmt = $conn->prepare($checkSql);
    $stmt->bind_param("ss", $data['booking_date'], $data['booking_time']);
    $stmt->execute();
    $result = $stmt->get_result();
    $row = $result->fetch_assoc();
    
    if ($row['count'] > 0) {
        http_response_code(409);
        echo json_encode(['error' => 'This time slot is already booked']);
        return;
    }
    
    // Create booking
    $sql = "INSERT INTO bookings (name, email, phone, service_id, booking_date, booking_time, message) 
            VALUES (?, ?, ?, ?, ?, ?, ?)";
    
    $stmt = $conn->prepare($sql);
    $stmt->bind_param(
        "sssisss",
        $data['name'],
        $data['email'],
        $data['phone'],
        $data['service_id'],
        $data['booking_date'],
        $data['booking_time'],
        $data['message'] ?? ''
    );
    
    if ($stmt->execute()) {
        $bookingId = $stmt->insert_id;
        
        // Get service details for confirmation email
        $serviceSql = "SELECT * FROM services WHERE id = ?";
        $serviceStmt = $conn->prepare($serviceSql);
        $serviceStmt->bind_param("i", $data['service_id']);
        $serviceStmt->execute();
        $service = $serviceStmt->get_result()->fetch_assoc();
        
        // Send confirmation email (you would implement this)
        sendConfirmationEmail($data, $service, $bookingId);
        
        // Send WhatsApp notification (you would implement this)
        sendWhatsAppNotification($data, $service);
        
        echo json_encode([
            'success' => true,
            'message' => 'Booking created successfully',
            'booking_id' => $bookingId,
            'booking' => [
                'id' => $bookingId,
                'name' => $data['name'],
                'service' => $service['name'],
                'date' => $data['booking_date'],
                'time' => $data['booking_time']
            ]
        ]);
    } else {
        http_response_code(500);
        echo json_encode(['error' => 'Failed to create booking']);
    }
}

function sendConfirmationEmail($booking, $service, $bookingId) {
    // Implement email sending using PHPMailer or similar
    $to = $booking['email'];
    $subject = "Booking Confirmation - Crazy Nails & Lashes";
    
    $message = "
    <html>
    <head>
        <title>Booking Confirmation</title>
    </head>
    <body>
        <h2>Booking Confirmation</h2>
        <p>Thank you for booking with Crazy Nails & Lashes!</p>
        <h3>Booking Details:</h3>
        <ul>
            <li><strong>Booking ID:</strong> #$bookingId</li>
            <li><strong>Service:</strong> {$service['name']}</li>
            <li><strong>Date:</strong> {$booking['booking_date']}</li>
            <li><strong>Time:</strong> {$booking['booking_time']}</li>
            <li><strong>Amount:</strong> ₹{$service['price']}</li>
        </ul>
        <p>Please arrive 10 minutes before your appointment time.</p>
        <p>Contact us if you need to reschedule: 8264304266</p>
    </body>
    </html>
    ";
    
    // Headers for HTML email
    $headers = "MIME-Version: 1.0" . "\r\n";
    $headers .= "Content-type:text/html;charset=UTF-8" . "\r\n";
    $headers .= "From: Crazy Nails & Lashes <bookings@crazynailsandlashes.com>" . "\r\n";
    
    // Uncomment to send email
    // mail($to, $subject, $message, $headers);
}

function sendWhatsAppNotification($booking, $service) {
    // Implement WhatsApp API integration (Twilio, etc.)
    $message = "New Booking:\nName: {$booking['name']}\nService: {$service['name']}\nDate: {$booking['booking_date']}\nTime: {$booking['booking_time']}\nPhone: {$booking['phone']}";
    
    // Send to salon WhatsApp number
    // file_get_contents("https://api.whatsapp.com/send?phone=918264304266&text=" . urlencode($message));
}
?>