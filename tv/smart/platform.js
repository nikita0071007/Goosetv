/* Адаптеры платформ. Используются только официальные API; список приложений не выдумывается.
   Samsung: каталог и запуск через tizen.application (если прошивка даёт доступ).
   LG: Application Manager — проверка заданного набора приложений (getAppLoadStatus) и запуск (launch). */
(function(root){'use strict';
 /* ID популярных приложений на LG webOS. Неверный ID просто не покажется: getAppLoadStatus вернёт exist:false. */
 var LG_APPS=[
  {id:'youtube.leanback.v4',name:'YouTube'},
  {id:'netflix',name:'Netflix'},
  {id:'com.webos.app.browser',name:'Браузер'}
 ];
 function detect(env){
  var ua=(env.navigator&&env.navigator.userAgent)||'';
  if(env.tizen&&env.tizen.application){var api=env.tizen.application;
   return {id:'tizen',name:'Samsung / Tizen',apps:typeof api.getAppsInfo==='function'&&typeof api.launch==='function'&&typeof api.getCurrentApplication==='function'};
  }
  if(env.webOSSystem||env.PalmSystem||/Web0S|webOS/i.test(ua))return {id:'webos',name:'LG / webOS',apps:typeof env.PalmServiceBridge==='function',featured:true};
  if(/Tizen/i.test(ua))return {id:'browser',name:'Samsung Tizen · браузер',apps:false};
  if(/VIDAA/i.test(ua))return {id:'vidaa',name:'VIDAA · требуется проверка модели',apps:false};
  return {id:'browser',name:'Браузер · платформа не подтверждена',apps:false};
 }
 /* Вызов системной службы LG так же, как это делает официальная библиотека webOSTV.js. */
 function luna(env,uri,params,done,fail){
  try{var bridge=new env.PalmServiceBridge(),ended=false;
   bridge.onservicecallback=function(message){if(ended)return;ended=true;var r;try{r=JSON.parse(message);}catch(e){fail();return;}if(r&&r.returnValue!==false)done(r);else fail(r);};
   bridge.call(uri,JSON.stringify(params||{}));
  }catch(e){fail();}
 }
 function adapter(env){var info=detect(env);return {
  info:info,
  listApps:function(done,fail){
   if(!info.apps){fail('Платформа не предоставляет этой версии список установленных приложений. Откройте их штатной кнопкой Home.');return;}
   if(info.id==='webos'){
    var found=[],left=LG_APPS.length;
    LG_APPS.forEach(function(app){luna(env,'luna://com.webos.applicationManager/getAppLoadStatus',{appId:app.id},function(r){if(r.exist)found.push({id:app.id,name:app.name,icon:''});if(--left===0)done(found);},function(){if(--left===0)done(found);});});
    return;
   }
   try{var own=env.tizen.application.getCurrentApplication().appInfo.id;
    env.tizen.application.getAppsInfo(function(items){var safe=[];for(var i=0;i<items.length;i++){var a=items[i];if(a.id&&a.id!==own&&a.show!==false)safe.push({id:String(a.id),name:String(a.name||a.id),icon:typeof a.iconPath==='string'?a.iconPath:''});}done(safe);},function(){fail('Прошивка не предоставила список приложений.');});
   }catch(e){fail('Доступ к приложениям недоступен на этой прошивке.');}
  },
  launch:function(id,done,fail){
   if(!info.apps||!id){fail('Запуск недоступен.');return;}
   if(info.id==='webos'){luna(env,'luna://com.webos.applicationManager/launch',{id:id},function(){done();},function(){fail('Не удалось запустить приложение.');});return;}
   try{env.tizen.application.launch(id,done,function(){fail('Не удалось запустить приложение.');});}catch(e){fail('Запуск запрещён прошивкой.');}
  },
  exit:function(){if(info.id==='tizen'){try{env.tizen.application.getCurrentApplication().exit();return true;}catch(e){}}return false;}
 };}
 root.GoosePlatform={detect:detect,create:adapter,LG_APPS:LG_APPS};
 if(typeof module!=='undefined'&&module.exports)module.exports=root.GoosePlatform;
}(typeof window!=='undefined'?window:global));
