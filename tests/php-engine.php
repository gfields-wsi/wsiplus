<?php
require __DIR__.'/../server/engine.php';require __DIR__.'/../server/report.php';
use function WsiAudit\{normalizeUrl,publicIp,absolute,robotsAllowed,pageEvidence,assess,candidates,generateReport};
function check($yes,$label){if(!$yes)throw new Exception($label);echo 'PASS '.$label."\n";}
check(normalizeUrl('EXAMPLE.com/Case?ID=Ab')==='https://example.com/Case?ID=Ab','case-sensitive path preserved');
foreach(['https://127.0.0.1/','file:///etc/passwd','http://example.com:8080','http://name.local','https://user:pass@example.com']as$u){$rejected=false;try{normalizeUrl($u);}catch(Throwable $e){$rejected=true;}check($rejected,'reject '.$u);}
foreach(['127.0.0.1','10.0.0.1','169.254.169.254','::1','::ffff:127.0.0.1','fc00::1']as$ip)check(!publicIp($ip),'restricted IP '.$ip);
check(absolute('https://example.com/a/b','../Case')==='https://example.com/Case','relative links resolved');
$r="User-agent: *\nDisallow: /private\nAllow: /private/public\nUser-agent: WSISEOAudit\nDisallow: /blocked*\nAllow: /blocked-ok$\n";
check(!robotsAllowed($r,'https://example.com/blocked/test'),'specific crawler exclusion');check(robotsAllowed($r,'https://example.com/blocked-ok'),'longer allow rule');check(robotsAllowed($r,'https://example.com/private'),'specific group takes precedence');
$html='<html><head><title>Useful title</title><meta name="description" content="Unique description"><link rel="canonical" href="/Case"><script type="application/ld+json">{"@type":"WebPage"}</script></head><body><h1>Useful heading</h1><p>'.str_repeat('Readable public content. ',10).'</p><img alt=""><a href="/about">About</a><a href="/products/a">Product</a></body></html>';
$response=['url'=>'https://example.com/','status'=>200,'headers'=>['content-type'=>'text/html'],'body'=>$html,'checkedAt'=>gmdate('c'),'redirects'=>[]];$p=pageEvidence($response);[$f,$pass]=assess([$p]);check(count($f)===0,'healthy fixture has no invented problems');check($p['missingAlt']===0&&$p['emptyAlt']===1,'empty decorative alt not an error');
$broken=$response;$broken['body']=str_replace(['<title>Useful title</title>','<h1>Useful heading</h1>','{"@type":"WebPage"}','alt=""'],['','','{bad',''],$html);$p2=pageEvidence($broken);[$f2,$pass2]=assess([$p2]);check(count($f2)===4,'missing title, heading, alt and invalid JSON evidence');
$j=['site'=>'example.com','requestedUrl'=>'https://example.com/','startedAt'=>gmdate('c'),'pages'=>[$p],'findings'=>$f,'passes'=>$pass,'limitations'=>['Performance service unavailable.']];generateReport($j,'/private/tmp/wsiplus-healthy.pdf');check(str_starts_with(file_get_contents('/private/tmp/wsiplus-healthy.pdf'),'%PDF-'),'real PDF generated despite unavailable optional measurement');
$j['site']='other.example';$j['requestedUrl']='https://other.example/';$j['pages']=[$p2];$j['findings']=$f2;$j['passes']=$pass2;generateReport($j,'/private/tmp/wsiplus-findings.pdf');

$pdfBytes=file_get_contents('/private/tmp/wsiplus-findings.pdf');check(str_contains($pdfBytes,'GoogleSans-Regular')&&str_contains($pdfBytes,'GoogleSans-Bold')&&!str_contains($pdfBytes,'DejaVuSans'),'Google Sans regular and bold embedded without font fallback');

check(str_contains(WsiAudit\retrievalFailure(CURLE_SSL_CACERT),'certificate'),'TLS failures name certificate verification');
check(str_contains(WsiAudit\retrievalFailure(CURLE_OPERATION_TIMEDOUT),'too long'),'timeouts are distinguished');
check(str_contains(WsiAudit\retrievalFailure(CURLE_WRITE_ERROR,true),'size limit'),'response size failures are distinguished');
