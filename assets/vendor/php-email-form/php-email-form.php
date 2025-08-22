<?php

class PHP_Email_Form {
  public $to = '';
  public $from_name = '';
  public $from_email = '';
  public $subject = '';
  public $smtp = null;
  public $ajax = false;
  private $messages = [];

  public function add_message($content, $label = '', $length = 0) {
    $this->messages[] = [
      'label' => $label,
      'content' => $content,
      'length' => $length
    ];
  }

  public function send() {
    $email_text = "";

    foreach ($this->messages as $message) {
      $label = $message['label'];
      $content = $message['content'];
      $length = $message['length'];

      $email_text .= "$label: " . nl2br(stripslashes($content)) . "\n";
    }

    $headers = "From: {$this->from_name} <{$this->from_email}>\r\n";
    $headers .= "Reply-To: {$this->from_email}\r\n";
    $headers .= "Content-Type: text/plain; charset=UTF-8\r\n";

    return mail($this->to, $this->subject, $email_text, $headers) ? 'OK' : 'Failed to send email.';
  }
}
?>
