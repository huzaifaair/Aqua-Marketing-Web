<?php
use PHPMailer\PHPMailer\PHPMailer;
use PHPMailer\PHPMailer\Exception;

require 'PHPMailer/PHPMailer.php';
require 'PHPMailer/SMTP.php';
require 'PHPMailer/Exception.php';

$mail = new PHPMailer(true);

try {
    // Server settings
    $mail->isSMTP();
    $mail->Host = 'smtp.gmail.com';
    $mail->SMTPAuth = true;
    
    // Your Gmail account
    $mail->Username = 'newstart1629@gmail.com';
    $mail->Password = 'haaw ssuk ejen bwit'; // App password
    $mail->SMTPSecure = 'tls';
    $mail->Port = 587;

    // Recipients
    $mail->setFrom('newstart1629@gmail.com', 'Aqua Marketing');
    $mail->addAddress('newstart1629@gmail.com'); // where you want to receive emails

    // Content
    $mail->isHTML(true);
    $mail->Subject = 'New Newsletter Subscription';
    $mail->Body    = 'Email: ' . $_POST['email'];

    $mail->send();
    echo 'OK';
} catch (Exception $e) {
    echo "Message could not be sent. Mailer Error: {$mail->ErrorInfo}";
}
?>
