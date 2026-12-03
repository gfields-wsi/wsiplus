<?php
declare(strict_types=1);
namespace WsiAudit;
const STAGES=['Checking website access','Reviewing pages','Running additional checks','Preparing findings','Generating report'];
function normalizeUrl(string $input): string {
    $input=trim($input); if(strlen($input)>2048)throw new \RuntimeException('The website address is too long.'); if (!preg_match('~^https?://~i',$input)) $input='https://'.$input;
    $p=parse_url($input);
    if (!$p || !isset($p['host']) || !in_array(strtolower($p['scheme']??''),['http','https'],true) || isset($p['user']) || isset($p['pass'])) throw new \RuntimeException('A public HTTP or HTTPS website is required.');
    $host=strtolower(rtrim($p['host'],'.'));
    if (filter_var($host,FILTER_VALIDATE_IP) || !filter_var($host,FILTER_VALIDATE_DOMAIN,FILTER_FLAG_HOSTNAME) || !str_contains($host,'.') || preg_match('/\.(localhost|local|internal|test|invalid)$/i',$host)) throw new \RuntimeException('This website address is not supported.');
    $port=$p['port']??null;if($port!==null && $port!==($p['scheme']==='https'?443:80))throw new \RuntimeException('Only standard website ports are supported.');
    $path=$p['path']??'/'; if(preg_match('/[\x00-\x20\\\\]/',$input))throw new \RuntimeException('Invalid website address.');
    return strtolower($p['scheme']).'://'.$host.($path?:'/').(isset($p['query'])?'?'.$p['query']:'');
}
function publicIp(string $ip): bool {
    if(filter_var($ip,FILTER_VALIDATE_IP,FILTER_FLAG_NO_PRIV_RANGE|FILTER_FLAG_NO_RES_RANGE)===false)return false;
    if(str_contains($ip,':')){$packed=inet_pton($ip);return $packed!==false&&(ord($packed[0])&0xe0)===0x20;}
    $n=ip2long($ip);foreach([['100.64.0.0',10],['192.0.0.0',24],['198.18.0.0',15]]as[$base,$bits])if(($n&(-1<<(32-$bits)))===(ip2long($base)&(-1<<(32-$bits))))return false;
    return true;
}
function addresses(string $host): array {
    $records=dns_get_record($host,DNS_A|DNS_AAAA);$ips=[];
    foreach($records?:[] as $r){$ip=$r['ip']??$r['ipv6']??null;if($ip){if(!publicIp($ip))throw new \RuntimeException('The website resolves to a restricted address.');$ips[]=$ip;}}
    if(!$ips)throw new \RuntimeException('The website could not be located.');return array_values(array_unique($ips));
}
function sameSite(string $a,string $b): bool {return preg_replace('/^www\./','',strtolower(parse_url($a,PHP_URL_HOST)??''))===preg_replace('/^www\./','',strtolower(parse_url($b,PHP_URL_HOST)??''));}
function absolute(string $base,string $ref): ?string {
    $ref=trim(html_entity_decode($ref,ENT_QUOTES|ENT_HTML5,'UTF-8'));if($ref===''||preg_match('/^(#|mailto:|tel:|javascript:|data:)/i',$ref))return null;
    if(str_starts_with($ref,'//'))$ref=parse_url($base,PHP_URL_SCHEME).':'.$ref;
    elseif(!preg_match('~^[a-z][a-z0-9+.-]*:~i',$ref)){
        $p=parse_url($base);$origin=$p['scheme'].'://'.$p['host'];
        if($ref[0]==='?')$ref=$origin.($p['path']??'/').$ref;
        elseif($ref[0]==='/')$ref=$origin.$ref;
        else $ref=$origin.preg_replace('~/[^/]*$~','/',$p['path']??'/').$ref;
    }
    try{$url=normalizeUrl($ref);$p=parse_url($url);$parts=[];foreach(explode('/',$p['path'])as$v){if($v==='..')array_pop($parts);elseif($v!=='.')$parts[]=$v;}return $p['scheme'].'://'.$p['host'].implode('/',$parts).(isset($p['query'])?'?'.$p['query']:'');}catch(\Throwable $e){return null;}
}
function retrievalFailure(int $code,bool $oversized=false): string {
    if($oversized)return 'The webpage exceeds the supported size limit.';
    return match($code){
        CURLE_SSL_CACERT=>'The website HTTPS certificate could not be verified. Its certificate chain may be incomplete or invalid.',
        CURLE_OPERATION_TIMEDOUT=>'The website took too long to respond. Please try again.',
        CURLE_COULDNT_CONNECT=>'A connection to the website could not be established.',
        CURLE_SSL_CONNECT_ERROR=>'A secure connection to the website could not be established.',
        default=>'The website could not be retrieved. Please try again.',
    };
}
function fetchPublic(string $url,int $timeout=10,int $limit=2097152,?string $scope=null): array {
    $url=normalizeUrl($url);$history=[];$deadline=microtime(true)+$timeout;
    for($hop=0;$hop<6;$hop++){
        if($scope&&!sameSite($scope,$url))throw new \RuntimeException('A redirect left the requested website.');
        $p=parse_url($url);$ips=addresses($p['host']);$port=$p['scheme']==='https'?443:80;$ip=$ips[0];$pin=str_contains($ip,':')?'['.$ip.']':$ip;
        $ch=curl_init($url);$body='';$headers=[];$oversized=false;$remaining=(int)ceil(($deadline-microtime(true))*1000);if($remaining<=0)throw new \RuntimeException('The website took too long to respond.');
        curl_setopt_array($ch,[CURLOPT_PROXY=>'',CURLOPT_FOLLOWLOCATION=>false,CURLOPT_PROTOCOLS=>CURLPROTO_HTTP|CURLPROTO_HTTPS,CURLOPT_CONNECTTIMEOUT_MS=>min(4000,$remaining),CURLOPT_TIMEOUT_MS=>$remaining,CURLOPT_CAINFO=>__DIR__.'/assets/certs/ca-bundle.pem',CURLOPT_SSL_VERIFYPEER=>true,CURLOPT_SSL_VERIFYHOST=>2,CURLOPT_USERAGENT=>'WSISEOAudit/1.0 (+https://wsiventures.com/plus/)',CURLOPT_RESOLVE=>[$p['host'].':'.$port.':'.$pin],CURLOPT_ENCODING=>'',CURLOPT_HEADERFUNCTION=>function($ch,$line)use(&$headers){$pos=strpos($line,':');if($pos!==false)$headers[strtolower(trim(substr($line,0,$pos)))]=trim(substr($line,$pos+1));return strlen($line);},CURLOPT_WRITEFUNCTION=>function($ch,$chunk)use(&$body,$limit,&$oversized){if(strlen($body)+strlen($chunk)>$limit){$oversized=true;return 0;}$body.=$chunk;return strlen($chunk);}]);
        $ok=curl_exec($ch);$status=(int)curl_getinfo($ch,CURLINFO_RESPONSE_CODE);$errorCode=curl_errno($ch);curl_close($ch);
        if($ok===false)throw new \RuntimeException(retrievalFailure($errorCode,$oversized));
        $history[]=['url'=>$url,'status'=>$status];
        if(in_array($status,[301,302,303,307,308],true)&&isset($headers['location'])){$next=absolute($url,$headers['location']);if(!$next)throw new \RuntimeException('The website returned an invalid redirect.');$url=$next;continue;}
        return ['url'=>$url,'status'=>$status,'headers'=>$headers,'body'=>$body,'redirects'=>$history,'checkedAt'=>gmdate('c')];
    }throw new \RuntimeException('The website has too many redirects.');
}
function robotsAllowed(string $text,string $url): bool {
    $groups=[];$agents=[];$rules=[];$seenRule=false;
    foreach(explode("\n",$text) as $line){$line=trim(explode('#',$line,2)[0]);if(!str_contains($line,':'))continue;[$k,$v]=array_map('trim',explode(':',$line,2));$k=strtolower($k);
        if($k==='user-agent'){if($seenRule){$groups[]=[$agents,$rules];$agents=[];$rules=[];$seenRule=false;}$agents[]=strtolower($v);}
        elseif(in_array($k,['allow','disallow'],true)&&$agents){$rules[]=[$k,$v];$seenRule=true;}}
    $groups[]=[$agents,$rules];$best=-1;$active=[];
    foreach($groups as[$as,$rs])foreach($as as$a){$score=$a==='*'?0:(str_contains('wsiseoaudit',strtolower($a))?strlen($a):-1);if($score>$best){$best=$score;$active=$rs;}elseif($score===$best&&$score>=0)$active=array_merge($active,$rs);}
    $p=parse_url($url);$path=($p['path']??'/').(isset($p['query'])?'?'.$p['query']:'');$length=-1;$allowed=true;
    foreach($active as[$kind,$pattern]){if($pattern==='')continue;$end=str_ends_with($pattern,'$');$literal=$end?substr($pattern,0,-1):$pattern;$rx='~^'.str_replace('\*','.*',preg_quote($literal,'~')).($end?'$':'').'~';if(preg_match($rx,$path)){$n=strlen(str_replace('*','',$literal));if($n>$length||($n===$length&&$kind==='allow')){$length=$n;$allowed=$kind==='allow';}}}return $allowed;
}
function pageEvidence(array $response): array {
    if($response['status']<200||$response['status']>=300)throw new \RuntimeException('The page returned HTTP '.$response['status'].'.');
    $type=strtolower($response['headers']['content-type']??'');if(!str_contains($type,'html'))throw new \RuntimeException('The requested page is not an HTML webpage.');
    $doc=new \DOMDocument();$old=libxml_use_internal_errors(true);$doc->loadHTML('<?xml encoding="UTF-8">'.$response['body'],LIBXML_NONET|LIBXML_NOERROR|LIBXML_NOWARNING);libxml_clear_errors();libxml_use_internal_errors($old);$x=new \DOMXPath($doc);
    $values=function(string $q)use($x){$a=[];foreach($x->query($q)as$n){$a[]=mb_substr(trim(preg_replace('/\s+/u',' ',$n->nodeValue)??''),0,2048);if(count($a)>=200)break;}return $a;};
    $links=[];foreach($values('//a[@href]/@href')as$ref){$u=absolute($response['url'],$ref);if($u&&sameSite($response['url'],$u))$links[$u]=true;if(count($links)>=200)break;}
    $images=$x->query('//img');$missing=0;$empty=0;foreach($images as$img){if(!$img->hasAttribute('alt'))$missing++;elseif(trim($img->getAttribute('alt'))==='')$empty++;}
    $schemas=[];$schemaErrors=0;foreach($x->query('//script[translate(@type,"ABCDEFGHIJKLMNOPQRSTUVWXYZ","abcdefghijklmnopqrstuvwxyz")="application/ld+json"]')as$node){$json=$node->nodeValue;json_decode($json,true);if(json_last_error()!==JSON_ERROR_NONE)$schemaErrors++;else$schemas[]=json_decode($json,true);}
    $body=$doc->getElementsByTagName('body')->item(0);$visible=clone $doc;$vx=new \DOMXPath($visible);foreach($vx->query('//script|//style|//noscript')as$n)$n->parentNode->removeChild($n);$text=trim(preg_replace('/\s+/u',' ',$visible->textContent)??'');
    return ['url'=>$response['url'],'status'=>$response['status'],'checkedAt'=>$response['checkedAt'],'redirects'=>$response['redirects'],'title'=>$values('//title'),'descriptions'=>$values('//meta[translate(@name,"ABCDEFGHIJKLMNOPQRSTUVWXYZ","abcdefghijklmnopqrstuvwxyz")="description"]/@content'),'h1'=>$values('//h1'),'canonical'=>$values('//link[contains(concat(" ",translate(@rel,"ABCDEFGHIJKLMNOPQRSTUVWXYZ","abcdefghijklmnopqrstuvwxyz")," ")," canonical ")]/@href'),'robots'=>array_merge($values('//meta[translate(@name,"ABCDEFGHIJKLMNOPQRSTUVWXYZ","abcdefghijklmnopqrstuvwxyz")="robots"]/@content'),isset($response['headers']['x-robots-tag'])?[$response['headers']['x-robots-tag']]:[]),'images'=>count($images),'missingAlt'=>$missing,'emptyAlt'=>$empty,'links'=>array_keys($links),'schemaCount'=>count($schemas),'schemaErrors'=>$schemaErrors,'sourceTextLength'=>mb_strlen($text),'sourceLimited'=>mb_strlen($text)<80];
}
function assess(array $pages): array {
    $findings=[];$passes=[];$add=function($page,$name,$evidence,$action,$priority='Medium')use(&$findings){$findings[]=['url'=>$page['url'],'check'=>$name,'evidence'=>$evidence,'recommendation'=>$action,'priority'=>$priority,'checkedAt'=>$page['checkedAt']];};
    foreach($pages as$p){if($p['sourceLimited']){$add($p,'Limited HTML-source content','Only '.$p['sourceTextLength'].' text characters were available in the HTML source.','Review the rendered page manually. This audit does not execute website JavaScript.','Review');continue;}
        foreach(['title'=>'Page title','descriptions'=>'Meta description','h1'=>'Main heading']as$key=>$label){$v=array_filter($p[$key],fn($s)=>trim($s)!=='');if(!$v)$add($p,$label.' missing','No non-empty '.$label.' was found in the HTML source.','Add a descriptive '.$label.' appropriate to this page.',$key==='title'?'High':'Medium');else$passes[]=['url'=>$p['url'],'check'=>$label,'evidence'=>mb_substr(implode(' | ',$v),0,500)];}
        if($p['missingAlt'])$add($p,'Images missing alternative attributes',$p['missingAlt'].' of '.$p['images'].' images have no alt attribute.','Add meaningful alt text to informative images and empty alt attributes to decorative images.');
        if($p['robots']&&preg_match('/\bnoindex\b/i',implode(' ',$p['robots'])))$add($p,'Indexing directive to review',implode('; ',$p['robots']),'Confirm that excluding this page from search indexing is intentional.','Review');
        if($p['schemaErrors'])$add($p,'JSON-LD parsing errors',(string)$p['schemaErrors'].' structured-data blocks could not be parsed as JSON.','Correct the JSON syntax, then validate the markup with the appropriate structured-data test.');
        elseif($p['schemaCount'])$passes[]=['url'=>$p['url'],'check'=>'JSON-LD syntax','evidence'=>$p['schemaCount'].' blocks parsed. This does not establish rich-result eligibility.'];
        if($p['canonical']){$canonical=absolute($p['url'],$p['canonical'][0]);if(!$canonical)$add($p,'Canonical URL could not be resolved',$p['canonical'][0],'Review the canonical tag.','Review');else$passes[]=['url'=>$p['url'],'check'=>'Canonical declared','evidence'=>$canonical];}
        $passes[]=['url'=>$p['url'],'check'=>'Page response','evidence'=>'HTTP '.$p['status'].'; '.count($p['links']).' same-site links observed.'];
    }
    foreach(['title'=>'title','descriptions'=>'meta description']as$key=>$label){$seen=[];foreach($pages as$p){$v=trim($p[$key][0]??'');if($v!=='')$seen[mb_strtolower($v)][]=$p;}foreach($seen as$group)if(count($group)>1)foreach($group as$p)$add($p,'Repeated '.$label,'The same '.$label.' appeared on '.count($group).' sampled pages.','Review whether each page would benefit from a distinct, accurate '.$label.'.','Review');}
    usort($findings,fn($a,$b)=>(['High'=>0,'Medium'=>1,'Review'=>2][$a['priority']]<=>['High'=>0,'Medium'=>1,'Review'=>2][$b['priority']]));return [$findings,$passes];
}
function candidates(array $page): array {
    $links=array_filter($page['links'],fn($u)=>$u!==$page['url']&&!parse_url($u,PHP_URL_QUERY)&&!preg_match('~/(?:cart|checkout|account|login|logout|search|wp-admin)(?:/|$)|\.(?:pdf|jpg|png|gif|zip|xml|css|js)$~i',parse_url($u,PHP_URL_PATH)??''));
    sort($links,SORT_STRING);$groups=[];foreach($links as$u){$path=trim(parse_url($u,PHP_URL_PATH)??'','/');$key=explode('/',$path)[0];$groups[$key][]=$u;}$out=[];while(count($out)<4&&$groups){foreach($groups as$k=>&$g){$out[]=array_shift($g);if(!$g)unset($groups[$k]);if(count($out)===4)break;}unset($g);}return $out;
}
function reportSummary(array $job): string {return 'I reviewed '.count($job['pages']).' page'.(count($job['pages'])===1?'':'s').' on '.$job['site'].'. '.($job['findings']?count($job['findings']).' finding'.(count($job['findings'])===1?' deserves':'s deserve').' attention. First: '.$job['findings'][0]['check'].'.':'The supported checks did not detect problems.').($job['limitations']?' The report explains the limits of this review.':'');}
