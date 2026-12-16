/*
 * Google アナリティクス 4。既存のLPと同じプロパティを使い、集計ではホスト名で分ける。
 * 本番のドメインでだけ読み込み、手元やプレビューURLのアクセスは数えない。
 *
 * 自分のアクセスは、そのブラウザで一度 ?count=off を開くと、GA4とVercelの両方で数えなくなる（?count=on で戻す）。
 * クリックは、相談予約＝booking_click、メール＝email_click、その他のリンク＝link_click。
 */
export const GA_ID = "G-9WJR2K09KG";

export const GA_SNIPPET = `(function(){
try{
var q=new URLSearchParams(location.search).get('count'),k='tnl-nocount';
if(q==='off')localStorage.setItem(k,'1');
if(q==='on')localStorage.removeItem(k);
if(q==='off'||q==='on')document.addEventListener('DOMContentLoaded',function(){
var d=document.createElement('p');d.setAttribute('role','status');
d.textContent=q==='off'?'このブラウザは、集計から除外しました。':'このブラウザを、集計に戻しました。';
d.style.cssText='position:fixed;left:16px;right:16px;bottom:16px;z-index:100;padding:12px 16px;background:#17140f;color:#fff;text-align:center;font-size:14px';
document.body.appendChild(d);});
if(localStorage.getItem(k)){
window.va=window.va||function(){(window.vaq=window.vaq||[]).push(arguments)};
window.va('beforeSend',function(){return null;});
return;}
}catch(e){}
if(!/(^|\\.)technoir-labs\\.net$/.test(location.hostname))return;
window.dataLayer=window.dataLayer||[];
function gtag(){dataLayer.push(arguments);}
gtag('js',new Date());
gtag('config','${GA_ID}');
var s=document.createElement('script');s.async=true;
s.src='https://www.googletagmanager.com/gtag/js?id=${GA_ID}';
document.head.appendChild(s);
document.addEventListener('click',function(e){
var a=e.target&&e.target.closest&&e.target.closest('a[href]');
if(!a)return;
var u=a.href;
var n=u.indexOf('https://calendly.com/')===0?'booking_click':u.indexOf('mailto:')===0?'email_click':'link_click';
var m=n==='email_click';
gtag('event',n,{link_url:m?'mailto:':u,link_text:m?'':(a.textContent||'').trim().slice(0,100),page_path:location.pathname});
},true);
})();`;
