<?php
/**
 * Domain checker using WHOIS (fallback solution)
 * Works without HRD API
 */

header('Content-Type: application/json; charset=utf-8');
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: POST, GET, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type');

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit;
}

// Get domain
$domain = '';
$input = file_get_contents('php://input');
$data = json_decode($input, true);
if (isset($data['domain'])) {
    $domain = $data['domain'];
}
if (empty($domain) && isset($_POST['domain'])) {
    $domain = $_POST['domain'];
}
if (empty($domain) && isset($_GET['domain'])) {
    $domain = $_GET['domain'];
}

if (empty($domain)) {
    http_response_code(400);
    echo json_encode([
        'error' => 'Domain is required',
        'message' => 'Por favor proporcione un nombre de dominio'
    ], JSON_UNESCAPED_UNICODE);
    exit;
}

// Clean domain name
$domain = strtolower(trim($domain));
$domain = preg_replace('/^https?:\/\//', '', $domain);
$domain = preg_replace('/^www\./', '', $domain);
$domain = preg_replace('/\/.*$/', '', $domain);

// Extract TLD (handle multi-part TLDs like .co.uk)
$parts = explode('.', $domain);
if (count($parts) < 2) {
    http_response_code(400);
    echo json_encode([
        'error' => 'Invalid domain',
        'message' => 'Nombre de dominio inválido'
    ], JSON_UNESCAPED_UNICODE);
    exit;
}

// Check for multi-part TLDs like .co.uk, .com.pl
if (count($parts) >= 3) {
    $possibleTld = $parts[count($parts) - 2] . '.' . $parts[count($parts) - 1];
    $multiPartTlds = ['co.uk', 'com.pl', 'org.uk', 'net.uk', 'ac.uk'];
    if (in_array($possibleTld, $multiPartTlds)) {
        $tld = $possibleTld;
    } else {
        $tld = end($parts);
    }
} else {
    $tld = end($parts);
}

// WHOIS servers for popular TLDs
$whoisServers = [
    'pl' => 'whois.dns.pl',
    'com' => 'whois.verisign-grs.com',
    'net' => 'whois.verisign-grs.com',
    'org' => 'whois.pir.org',
    'eu' => 'whois.eu',
    'de' => 'whois.denic.de',
    'uk' => 'whois.nic.uk',
    'co.uk' => 'whois.nic.uk',
    'info' => 'whois.afilias.net',
    'biz' => 'whois.biz',
];

$whoisServer = $whoisServers[$tld] ?? 'whois.iana.org';

// Query WHOIS
$fp = @fsockopen($whoisServer, 43, $errno, $errstr, 10);

if (!$fp) {
    http_response_code(500);
    echo json_encode([
        'error' => 'WHOIS Error',
        'message' => 'No se puede conectar al servidor WHOIS',
        'debug' => [
            'server' => $whoisServer,
            'error' => $errstr
        ]
    ], JSON_UNESCAPED_UNICODE);
    exit;
}

fputs($fp, $domain . "\r\n");

$response = '';
while (!feof($fp)) {
    $response .= fgets($fp, 128);
}
fclose($fp);

// Analyze response
$responseLower = strtolower($response);

// For .pl domains - specific patterns
if ($tld === 'pl') {
    if (strpos($responseLower, 'no information available about domain name') !== false ||
        strpos($responseLower, 'no data found') !== false ||
        strpos($responseLower, 'nie znaleziono') !== false) {
        $status = 'available';
        $message = 'Dominio disponible';
    } elseif (strpos($responseLower, 'option created:') !== false ||
              strpos($responseLower, 'created:') !== false ||
              strpos($responseLower, 'nameservers:') !== false) {
        $status = 'taken';
        $message = 'Dominio ocupado';
    } else {
        $status = 'unknown';
        $message = 'No se puede determinar el estado del dominio';
    }
} else {
    // Generic patterns for other TLDs
    $available = false;
    
    // Check for "not found" indicators
    $notFoundPatterns = [
        'no match',
        'not found',
        'no entries found',
        'no data found',
        'status: free',
        'status: available',
        'not registered',
        'no such domain',
        'nie znaleziono',
        'available for registration',
    ];
    
    foreach ($notFoundPatterns as $pattern) {
        if (strpos($responseLower, $pattern) !== false) {
            $available = true;
            break;
        }
    }
    
    // Check for "registered" indicators
    $registeredPatterns = [
        'domain name:',
        'registrar:',
        'creation date:',
        'created:',
        'registered:',
        'status: registered',
        'status: active',
        'nameservers:',
        'name server:',
    ];
    
    $registered = false;
    foreach ($registeredPatterns as $pattern) {
        if (strpos($responseLower, $pattern) !== false) {
            $registered = true;
            break;
        }
    }
    
    // Determine final status
    if ($available && !$registered) {
        $status = 'available';
        $message = 'Dominio disponible';
    } elseif ($registered) {
        $status = 'taken';
        $message = 'Dominio ocupado';
    } else {
        $status = 'unknown';
        $message = 'No se puede determinar el estado del dominio';
    }
}

http_response_code(200);
echo json_encode([
    'domain' => $domain,
    'status' => $status,
    'available' => ($status === 'available'),
    'message' => $message,
    'method' => 'whois',
    'server' => $whoisServer
], JSON_UNESCAPED_UNICODE);
