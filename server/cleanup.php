<?php
// Run with PHP CLI from cPanel Cron Jobs once every 10 minutes.
if(PHP_SAPI!=='cli'){http_response_code(404);exit;}
$cfg=require __DIR__.'/config.php';
foreach(glob($cfg['storage'].'/*.json')?:[]as$f){$h=@fopen($f,'r+');if(!$h||!flock($h,LOCK_EX|LOCK_NB)){if($h)fclose($h);continue;}$j=json_decode(stream_get_contents($h),true);if($j&&($j['expiresAt']??0)<time()){@unlink(substr($f,0,-5).'.pdf');@unlink($f);}flock($h,LOCK_UN);fclose($h);}
