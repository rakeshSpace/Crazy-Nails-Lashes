<?php
require_once 'config.php';

$method = $_SERVER['REQUEST_METHOD'];
$conn = getDBConnection();

if ($method === 'POST') {
    createContactMessage();
} else {
    http_response_code(405);
    echo json_encode(['error' => 'Method not allowed']);
}

function createContactMessage() {
    global $conn;
    
    $data = json_decode(file_get_contents('php://input'), true);
    
    // If form data is sent via POST
    if (empty($data) && !empty($_POST)) {
        $data = $_POST;
    }
    
    $required = ['name', 'email', 'subject', 'message'];
    foreach ($required as $field) {
        if (empty($data[$field])) {
            http_response_code(400);
            echo json_encode(['error' => "Field '$field' is required"]);
            return;
        }
    }
    
    $sql = "INSERT INTO contact_messages (name, email, subject, message) 
            VALUES (?, ?, ?, ?)";
    
    $stmt = $conn->prepare($sql);
    $stmt->bind_param(
        "ssss",
        $data['name'],
        $data['email'],
        $data['subject'],
        $data['message']
    );
    
    if ($stmt->execute()) {
        $messageId = $stmt->insert_id;
        
        // Send confirmation email
        sendContactConfirmation($data, $messageId);
        
        // Send notification to admin
        sendAdminNotification($data);
        
        echo json_encode([
            'success' => true,
            'message' => 'Message sent successfully',
            'message_id' => $messageId
        ]);
    } else {
        http_response_code(500);
        echo json_encode(['error' => 'Failed to send message']);
    }
}

function sendContactConfirmation($data, $messageId) {
    $to = $data['email'];
    $subject = "Thank you for contacting Crazy Nails & Lashes";
    
    $message = "
    <html>
    <head>
        <title>Message Received</title>
    </head>
    <body>
        <h2>Message Received</h2>
        <p>Dear {$data['name']},</p>
        <p>Thank you for contacting Crazy Nails & Lashes. We have received your message and will get back to you within 24 hours.</p>
        <p><strong>Reference ID:</strong> #$messageId</p>
        <p>If you need immediate assistance, please call us at 8264304266.</p>
        <p>Best regards,<br>Crazy Nails & Lashes Team</p>
    </body>
    </html>
    ";
    
    $headers = "MIME-Version: 1.0" . "\r\n";
    $headers .= "Content-type:text/html;charset=UTF-8" . "\r\n";
    $headers .= "From: Crazy Nails & Lashes <info@crazynailsandlashes.com>" . "\r\n";
    
    // mail($to, $subject, $message, $headers);
}

function sendAdminNotification($data) {
    $to = "info@crazynailsandlashes.com";
    $subject = "New Contact Message from Website";
    
    $message = "
    <html>
    <head>
        <title>New Contact Message</title>
    </head>
    <body>
        <h2>New Contact Message</h2>
        <p><strong>From:</strong> {$data['name']}</p>
        <p><strong>Email:</strong> {$data['email']}</p>
        <p><strong>Subject:</strong> {$data['subject']}</p>
        <p><strong>Message:</strong></p>
        <p>{$data['message']}</p>
    </body>
    </html>
    ";
    
    $headers = "MIME-Version: 1.0" . "\r\n";
    $headers .= "Content-type:text/html;charset=UTF-8" . "\r\n";
    $headers .= "From: Website Contact Form <noreply@crazynailsandlashes.com>" . "\r\n";
    
    // mail($to, $subject, $message, $headers);
}
?>