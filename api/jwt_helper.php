<?php
require_once __DIR__ . '/../vendor/autoload.php';
use Firebase\JWT\JWT;
use Firebase\JWT\Key;

class JWTHelper {
    private static $secret_key = "YOUR_SECRET_KEY_CHANGE_THIS_IN_PRODUCTION"; // Change this!
    private static $algorithm = 'HS256';

    public static function generateToken($payload) {
        $payload['iat'] = time();
        $payload['exp'] = time() + (60 * 60 * 24); // Token valid for 24 hours
        return JWT::encode($payload, self::$secret_key, self::$algorithm);
    }

    public static function validateToken() {
        $headers = apache_request_headers();
        $authHeader = $headers['Authorization'] ?? '';
        
        if (!$authHeader) {
            // Fallback for some servers where 'Authorization' might be in different case or missing
            // Try $_SERVER['HTTP_AUTHORIZATION']
             $authHeader = $_SERVER['HTTP_AUTHORIZATION'] ?? '';
        }

        if (preg_match('/Bearer\s(\S+)/', $authHeader, $matches)) {
            $jwt = $matches[1];
            try {
                $decoded = JWT::decode($jwt, new Key(self::$secret_key, self::$algorithm));
                return (array) $decoded;
            } catch (Exception $e) {
                return null;
            }
        }
        return null;
    }
}
?>
