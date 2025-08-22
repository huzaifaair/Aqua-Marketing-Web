<?php
use PHPMailer\PHPMailer\PHPMailer;
use PHPMailer\PHPMailer\Exception;

// Load PHPMailer classes
require 'PHPMailer/PHPMailer.php';
require 'PHPMailer/SMTP.php';
require 'PHPMailer/Exception.php';

$mail = new PHPMailer(true);

try {
    // SMTP Configuration
    $mail->isSMTP();
    $mail->Host       = 'smtp.gmail.com';
    $mail->SMTPAuth   = true;
    $mail->Username   = 'newstart1629@gmail.com'; // 🔁 Your Gmail
    $mail->Password   = 'haaw ssuk ejen bwit';    // 🔁 App password (not Gmail pass!)
    $mail->SMTPSecure = 'tls';
    $mail->Port       = 587;

    // Email Setup
    $mail->setFrom($_POST['email'], $_POST['fullName']);
    $mail->addAddress('newstart1629@gmail.com'); // 🔁 Where to receive applications

    // Attachment
    if (isset($_FILES['resume']) && $_FILES['resume']['error'] == 0) {
        $mail->addAttachment($_FILES['resume']['tmp_name'], $_FILES['resume']['name']);
    }

    // Content
    $mail->isHTML(true);
    $mail->Subject = 'New Hiring Application - ' . $_POST['service'];
    $mail->Body    = "
        <h3>New Applicant Details:</h3>
        <p><strong>Full Name:</strong> {$_POST['fullName']}</p>
        <p><strong>Email:</strong> {$_POST['email']}</p>
        <p><strong>Phone:</strong> {$_POST['phone']}</p>
        <p><strong>Service:</strong> {$_POST['service']}</p>
        <p><strong>Message:</strong><br>{$_POST['message']}</p>
    ";

    $mail->send();
    echo 'OK';

} catch (Exception $e) {
    echo "Error: ❌ Message could not be sent. Mailer Error: {$mail->ErrorInfo}";
}
?>
