<?php
declare(strict_types=1);
namespace WsiAudit;
require_once __DIR__.'/engine.php';require_once __DIR__.'/report.php';
header('Cache-Control: private, no-store, max-age=0');header('X-Content-Type-Options: nosniff');header('Referrer-Policy: no-referrer');header('X-Robots-Tag: noindex, nofollow');
$configFile=__DIR__.'/config.php';
function respond(array $data,int $status=200): never {http_response_code($status);header('Content-Type: application/json; charset=utf-8');echo json_encode($data,JSON_INVALID_UTF8_SUBSTITUTE|JSON_UNESCAPED_SLASHES);exit;}
if(!is_file($configFile))respond(['error'=>'The audit service needs configuration.'],503);
$cfg=require $configFile;
if(strlen($cfg['secret']??'')<64||str_contains($cfg['secret'],'REPLACE'))respond(['error'=>'The audit service needs a private secret.'],503);
$root=$cfg['storage'];if(!is_dir($root))mkdir($root,0700,true);
$action=$_GET['action']??'';
function terminal(array $j):bool{return in_array($j['status'],['complete','partial','failed','stopped'],true);}
function editJob(string $id,callable $fn): array {global $root;$file=$root.'/'.$id.'.json';$h=fopen($file,'c+');if(!$h)throw new \RuntimeException('Job storage is unavailable.');flock($h,LOCK_EX);$raw=stream_get_contents($h);$j=$raw?json_decode($raw,true):null;$j=$fn($j);rewind($h);ftruncate($h,0);fwrite($h,json_encode($j,JSON_INVALID_UTF8_SUBSTITUTE));fflush($h);flock($h,LOCK_UN);fclose($h);chmod($file,0600);return $j;}
function cleanup():void {global $root;foreach(glob($root.'/*.json')?:[]as$file){$h=@fopen($file,'r+');if(!$h||!flock($h,LOCK_EX|LOCK_NB)){if($h)fclose($h);continue;}$j=json_decode(stream_get_contents($h),true);if($j&&($j['expiresAt']??0)<time()){@unlink(substr($file,0,-5).'.pdf');@unlink($file);}flock($h,LOCK_UN);fclose($h);}}
function view(array $j):array {return array_intersect_key($j,array_flip(['id','requestedUrl','site','startedAt','status','stage','pagesChecked','limitations','error','summary','expiresAt','busy']));}
function failMessage(\Throwable $e):string {return $e instanceof \RuntimeException?$e->getMessage():'The audit could not finish. Please try again.';}
function step(array $j):array {global $cfg,$root;
    if(time()-$j['started']>=150)throw new \RuntimeException('The audit exceeded its time limit. Please try again.');
    if(time()-$j['started']>=120&&$j['stage']<3){if(!$j['pages'])throw new \RuntimeException('The requested page could not be assessed in time.');$j['limitations'][]='The collection time limit was reached; remaining checks were skipped.';$j['stage']=3;}
    if($j['stage']===0){
        $p=parse_url($j['requestedUrl']);$origin=$p['scheme'].'://'.$p['host'];
        $robots=fetchPublic($origin.'/robots.txt',8,524288,$j['requestedUrl']);
        if($robots['status']===401||$robots['status']===403)throw new \RuntimeException('The website does not permit this crawler to retrieve pages.');
        if($robots['status']>=500||$robots['status']===429)throw new \RuntimeException('The website crawl rules are temporarily unavailable. Please try again later.');
        $j['robots']=$robots['status']===200?$robots['body']:'';
        if(!robotsAllowed($j['robots'],$j['requestedUrl']))throw new \RuntimeException('The website robots.txt rules do not permit this page to be audited.');
        $response=fetchPublic($j['requestedUrl'],12,2097152,$j['requestedUrl']);
        if(!robotsAllowed($j['robots'],$response['url']))throw new \RuntimeException('The final page is restricted by robots.txt.');
        $page=pageEvidence($response);$j['pages'][]=$page;$j['candidates']=candidates($page);$j['site']=parse_url($page['url'],PHP_URL_HOST);$j['stage']=1;
        if($page['sourceLimited'])$j['limitations'][]='The requested page provided little HTML-source text; rendered content was not evaluated.';
        if($robots['status']!==200)$j['limitations'][]='robots.txt returned HTTP '.$robots['status'].'. No crawl restrictions were supplied.';
    }elseif($j['stage']===1){
        if($j['candidates']){$url=array_shift($j['candidates']);try{if(!robotsAllowed($j['robots'],$url))throw new \RuntimeException('Disallowed by robots.txt.');$r=fetchPublic($url,8,2097152,$j['requestedUrl']);if(!robotsAllowed($j['robots'],$r['url']))throw new \RuntimeException('Final URL disallowed by robots.txt.');$page=pageEvidence($r);if(!in_array($page['url'],array_column($j['pages'],'url'),true))$j['pages'][]=$page;}catch(\Throwable $e){$j['limitations'][]=$url.': '.failMessage($e);}}
        if(!$j['candidates'])$j['stage']=2;
    }elseif($j['stage']===2){
        if(empty($j['sitemapChecked'])){$j['sitemapChecked']=true;if(preg_match('/^\s*sitemap:\s*(\S+)/im',$j['robots'],$m))try{$url=normalizeUrl($m[1]);if(!sameSite($url,$j['requestedUrl']))throw new \RuntimeException('Sitemap is hosted outside the sampled website.');if(!robotsAllowed($j['robots'],$url))throw new \RuntimeException('Sitemap is restricted by crawl rules.');$r=fetchPublic($url,8,1048576,$j['requestedUrl']);$xml=simplexml_load_string($r['body'],'SimpleXMLElement',LIBXML_NONET|LIBXML_NOERROR|LIBXML_NOWARNING);if($r['status']!==200||!$xml)throw new \RuntimeException('Sitemap could not be parsed.');$j['sitemap']=$r['url'];$j['limitations'][]='A declared sitemap was retrieved; its full URL inventory was not crawled.';}catch(\Throwable $e){$j['limitations'][]='Sitemap: '.failMessage($e);}else $j['limitations'][]='No sitemap was declared in robots.txt.';}
        else{
            if(!empty($cfg['google_key']))try{
                $url='https://www.googleapis.com/pagespeedonline/v5/runPagespeed?'.http_build_query(['url'=>$j['pages'][0]['url'],'strategy'=>'mobile','category'=>'performance','key'=>$cfg['google_key']]);
                $r=fetchPublic($url,20,4194304);$data=json_decode($r['body'],true);$lh=$data['lighthouseResult']??null;if($r['status']!==200||!isset($lh['categories']['performance']['score'])||isset($lh['runtimeError']))throw new \RuntimeException('PageSpeed Insights was unavailable.');
                $metrics=[];foreach(['largest-contentful-paint','cumulative-layout-shift','total-blocking-time']as$k)if(isset($lh['audits'][$k]['displayValue']))$metrics[$lh['audits'][$k]['title']]=$lh['audits'][$k]['displayValue'];
                $j['performance']=['score'=>round($lh['categories']['performance']['score']*100),'metrics'=>$metrics,'checkedAt'=>$lh['fetchTime']??$r['checkedAt']];
            }catch(\Throwable $e){$j['limitations'][]='Mobile performance measurement was unavailable or exceeded its time limit.';}
            else $j['limitations'][]='PageSpeed Insights was not configured. No performance measurement was made.';
            $j['stage']=3;
        }
    }elseif($j['stage']===3){[$j['findings'],$j['passes']]=assess($j['pages']);$j['summary']=reportSummary($j);$j['stage']=4;}
    else{generateReport($j,$root.'/'.$j['id'].'.pdf');$j['status']=$j['limitations']?'partial':'complete';$j['expiresAt']=time()+3600;$j['stage']=5;}
    $j['pagesChecked']=count($j['pages']);return $j;
}
try{
    cleanup();
    if($action==='health'){
        if(!hash_equals($cfg['admin_key'],$_SERVER['HTTP_X_AUDIT_ADMIN']??''))respond(['error'=>'Not authorized.'],403);
        $extensions=[];foreach(['curl','dom','mbstring','simplexml','gd']as$ext)$extensions[$ext]=extension_loaded($ext);
        respond(['php'=>PHP_VERSION,'extensions'=>$extensions,'storageWritable'=>is_writable($root),'pdfLibrary'=>is_file(__DIR__.'/vendor/dompdf/autoload.inc.php'),'googleConfigured'=>!empty($cfg['google_key']),'maxExecutionTime'=>ini_get('max_execution_time')]);
    }
    if($action==='report'){
        $id=$_GET['id']??'';if(!preg_match('/^[a-f0-9]{32}$/',$id))respond(['error'=>'Report not found.'],404);
        $file=$root.'/'.$id.'.json';$j=is_file($file)?json_decode(file_get_contents($file),true):null;
        if(!$j||!hash_equals($j['tokenHash'],hash('sha256',$_GET['token']??'')))respond(['error'=>'Report not found or expired.'],404);
        if($j['expiresAt']<time())respond(['error'=>'This report link has expired.'],410);
        if(!in_array($j['status'],['complete','partial'],true)||!is_file($root.'/'.$id.'.pdf'))respond(['error'=>'The report is not ready.'],409);
        header('Content-Type: application/pdf');header('Content-Security-Policy: sandbox');header('Content-Disposition: '.(isset($_GET['download'])?'attachment':'inline').'; filename="WSI-SEO-Audit-'.preg_replace('/[^a-z0-9.-]/i','-',$j['site']).'.pdf"');readfile($root.'/'.$id.'.pdf');exit;
    }
    if($_SERVER['REQUEST_METHOD']!=='POST')respond(['error'=>'Use POST for audit requests.'],405);
    $origin=$_SERVER['HTTP_ORIGIN']??'';$expected=(!empty($_SERVER['HTTPS'])&&$_SERVER['HTTPS']!=='off'?'https':'http').'://'.($_SERVER['HTTP_HOST']??'');if($origin!==''&&$origin!==$expected)respond(['error'=>'Origin not permitted.'],403);
    if((int)($_SERVER['CONTENT_LENGTH']??0)>8192)respond(['error'=>'Request is too large.'],413);
    $body=json_decode(file_get_contents('php://input',false,null,0,8193),true);if(!is_array($body))respond(['error'=>'Invalid request.'],400);
    $owner=$_SERVER['HTTP_X_AUDIT_SESSION']??'';if(!preg_match('/^[a-f0-9]{64}$/',$owner))respond(['error'=>'A fresh audit session is required.'],400);
    if($action==='create'){
        $url=normalizeUrl((string)($body['url']??''));$clientId=$body['clientId']??'';if(!preg_match('/^[a-z0-9-]{8,80}$/i',$clientId))respond(['error'=>'Invalid request identifier.'],400);
        $id=substr(hash_hmac('sha256',$owner.':'.$clientId,$cfg['secret']),0,32);$token=hash_hmac('sha256',$owner.':'.$id,$cfg['secret']);$ownerHash=hash('sha256',$owner);$ipHash=hash_hmac('sha256',$_SERVER['REMOTE_ADDR']??'', $cfg['secret']);
        $guard=fopen($root.'/create.lock','c');flock($guard,LOCK_EX);
        $existing=$root.'/'.$id.'.json';if(is_file($existing)){$j=json_decode(file_get_contents($existing),true);if($j['requestedUrl']!==$url)respond(['error'=>'Request identifier already used for another website.'],409);}
        else{$active=0;$recent=0;$own=0;foreach(glob($root.'/*.json')?:[]as$f){$x=json_decode(file_get_contents($f),true);if(!$x)continue;if(!terminal($x)&&($x['leaseUntil']??0)>time()){$active++;if($x['ownerHash']===$ownerHash)$own++;}if(($x['ipHash']??'')===$ipHash&&$x['started']>time()-3600)$recent++;}if($active>=($cfg['max_active']??3)||$own>=2||$recent>=($cfg['max_per_ip_hour']??30))respond(['error'=>'The audit service is busy. Please try again shortly.'],429);
        $j=['id'=>$id,'ownerHash'=>$ownerHash,'ipHash'=>$ipHash,'tokenHash'=>hash('sha256',$token),'requestedUrl'=>$url,'site'=>parse_url($url,PHP_URL_HOST),'started'=>time(),'startedAt'=>gmdate('c'),'status'=>'running','stage'=>0,'pages'=>[],'pagesChecked'=>0,'findings'=>[],'passes'=>[],'limitations'=>[],'leaseUntil'=>time()+45,'expiresAt'=>time()+3600,'busy'=>false,'revision'=>0];editJob($id,fn($old)=>$j);}
        flock($guard,LOCK_UN);fclose($guard);respond(['job'=>view($j),'token'=>$token]);
    }
    $id=$body['id']??'';if(!preg_match('/^[a-f0-9]{32}$/',$id)||!is_file($root.'/'.$id.'.json'))respond(['error'=>'Audit not found or expired.'],404);
    $lease=null;$j=editJob($id,function($j)use($owner,$action,&$lease){if(!$j||!hash_equals($j['ownerHash'],hash('sha256',$owner)))throw new \RuntimeException('Audit not found.');
        if(!terminal($j)&&time()>$j['leaseUntil']){$j['status']='stopped';$j['busy']=false;$j['revision']++;}
        if($action==='cancel'&&!terminal($j)){$j['status']='stopped';$j['busy']=false;$j['revision']++;}
        elseif($action==='advance'&&!terminal($j)){
            if(!$j['busy']||time()>($j['workUntil']??0)){$j['busy']=true;$j['workUntil']=time()+35;$j['leaseUntil']=time()+45;$j['revision']++;$lease=$j['revision'];}
        }elseif($action!=='status'&&$action!=='cancel'&&$action!=='advance')throw new \RuntimeException('Unknown audit action.');return $j;});
    if($lease!==null){try{$result=step($j);}catch(\Throwable $e){$result=$j;$result['status']='failed';$result['error']=failMessage($e);}
        $j=editJob($id,function($current)use($result,$lease){if($current['revision']!==$lease||terminal($current))return $current;$result['busy']=false;$result['leaseUntil']=time()+45;return $result;});
        if($j['status']==='stopped')@unlink($root.'/'.$id.'.pdf');
    }respond(['job'=>view($j)]);
}catch(\Throwable $e){respond(['error'=>failMessage($e)],400);}
