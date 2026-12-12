(async function(){
  var status=document.getElementById('report-loading');
  status.textContent='正在打开群聊报告…';
  function fail(message){status.hidden=false;status.textContent=message;}
  try{
    var chunks=window.__REPORT_CHUNKS__||[];
    if(chunks.length!==window.__REPORT_CHUNK_COUNT__||Object.keys(chunks).length!==window.__REPORT_CHUNK_COUNT__||chunks.some(function(x){return !x;}))throw new Error('报告资源缺失，请完整解压并上传整个站点文件夹。');
    if(typeof DecompressionStream==='undefined')throw new Error('请使用新版 Chrome、Edge、Firefox 或 Safari 打开这份报告。');
    function decode(encoded){
      var raw=atob(encoded),bytes=new Uint8Array(raw.length);
      for(var i=0;i<raw.length;i++)bytes[i]=raw.charCodeAt(i);
      return bytes;
    }
    var stream=new Blob(chunks.map(decode)).stream().pipeThrough(new DecompressionStream('gzip'));
    window.__REPORT_CHUNKS__=null;chunks=null;
    var scripts=JSON.parse(await new Response(stream).text()),urls=window.__REPORT_MEDIA__;
    if(urls){
      if(urls.size!==window.__REPORT_MEDIA_COUNT__)throw new Error('报告资源缺失，请完整解压并上传整个站点文件夹。');
      scripts=scripts.map(function(code){return code.replace(/\.\/assets\/[a-f0-9]{24}\.[a-z0-9]+/g,function(path){return urls.get(path)||path;});});
      delete window.__REPORT_MEDIA__;delete window.__REPORT_ADD_MEDIA__;
    }
    var bootError=null;
    function onError(event){bootError=event.error||new Error(event.message);}
    window.addEventListener('error',onError);
    try{scripts.forEach(function(code){if(bootError)throw bootError;var script=document.createElement('script');script.textContent=code;document.body.appendChild(script);script.remove();});if(bootError)throw bootError;}
    finally{window.removeEventListener('error',onError);}
    status.hidden=true;
  }catch(error){fail('报告未能打开：'+error.message);}
})();