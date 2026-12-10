var Xf=Object.defineProperty;var Yf=(i,t,e)=>t in i?Xf(i,t,{enumerable:!0,configurable:!0,writable:!0,value:e}):i[t]=e;var F=(i,t,e)=>Yf(i,typeof t!="symbol"?t+"":t,e);(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const o of r.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&n(o)}).observe(document,{childList:!0,subtree:!0});function e(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(s){if(s.ep)return;s.ep=!0;const r=e(s);fetch(s.href,r)}})();var we,fd,bi,uc,Oo,pd,So,md,ml,dc,ea=Symbol.for("pv"),zo={},ko=[],qf=/^m(i|n|o|s|text|space)$/,gl=Array.isArray,gd=ko.slice,Qi=Object.assign;function qi(i){i&&i.parentNode&&i.remove()}function bo(i,t,e,n,s){var r={type:i,props:t,key:e,ref:n,__k:null,__:null,__b:0,__e:null,__c:null,constructor:ea,__v:s||++fd,__i:-1,__u:0};return!s&&we.vnode&&we.vnode(r),r}function Ei(i){return i.children}function Eo(i,t){this.props=i,this.context=t,this.__g=0}function Ri(i,t){if(t==null)return i.__&&Ri(i.__,i.__i+1);for(var e;t<i.__k.length;t++)if((e=i.__k[t])&&e.__e)return e.__e;return typeof i.type!="function"||i.props.__P?null:Ri(i)}function $f(i){var t,e=i.__v,n=e.__e,s=[],r=[],o=i.__P;o&&((t=Qi({constructor:ea},e)).__v=e.__v+1,we.vnode&&we.vnode(t),_l(o,t,e,i.__n,o.namespaceURI,32&e.__u?[n]:null,s,n||Ri(e),32&e.__u,r),t.__v=e.__v,t.__.__k[t.__i]=t,wd(s,t,r),e.__=e.__e=null,t.__e!=n&&_d(t))}function _d(i){if((i=i.__)&&i.__c&&!i.props.__P)return i.__e=null,i.__k.some(function(t){return t&&(i.__e=t.__e)}),_d(i)}function Ql(i){(8&i.__g||(i.__g|=8,bi.push(i),Oo++))&&uc==we.debounceRendering||((uc=we.debounceRendering)||queueMicrotask)(vd)}function vd(){try{for(var i,t=1;bi.length;)bi.length>t&&bi.sort(pd),i=bi.shift(),t=bi.length,8&i.__g&&$f(i)}finally{(Oo=bi.length)&&(uc||queueMicrotask)(vd)}}function xd(i,t,e,n,s,r,o,a,c,l,h){var f,u,d,g,_,p,m=n.__k||ko,x=t.length;for(c=Zf(e,t,m,c,x),f=0;f<x;f++)(d=e.__k[f])!=null&&(u=~d.__i&&m[d.__i]||zo,d.__i=f,p=_l(i,d,u,s,r,o,a,c,l,h),g=d.__e,(u.ref!=d.ref||8&u.__u)&&(u.ref&&vl(u.ref,null,d,u),d.ref&&h.push(d.ref,d.__c||g,d)),_=_||g,4&d.__u?(c=Md(d,c,i,!u.__v),u.__e&&(u.__e=null)):typeof d.type=="function"&&p!==void 0?c=p:g&&(c=g.nextSibling),d.__u&=-21);return e.__e=_,c}function Zf(i,t,e,n,s){var r,o,a,c,l,h,f,u,d,g=e.length,_=g,p=0,m=0,x=i.__k=Array(s);for(r=0;r<s;r++)(o=t[r])!=null&&typeof o!="boolean"&&typeof o!="function"?(typeof o!="object"||o.constructor===String?o=x[r]=bo(null,o):gl(o)?o=x[r]=bo(Ei,{children:o}):o.constructor===ea&&o.__b?o=x[r]=bo(o.type,o.props,o.key,o.ref,o.__v):x[r]=o,c=r+p,o.__=i,o.__b=i.__b+1,a=null,~(l=o.__i=jf(o,e,c,_))&&(_--,(a=e[l])&&(a.__u|=2)),a&&a.__v?(o.__u|=16,l==c-1?p--:l==c+1?p++:l!=c&&(l>c?p--:p++,m=1)):(~l||(s>g?p--:s<g&&p++),typeof o.type!="function"&&(o.__u|=4))):x[r]=null;if(m){for(h=[],f=[],r=0;r<s;r++)if((o=x[r])&&16&o.__u){for(p=0,u=h.length;p<u;)h[d=p+u>>1]<o.__i?p=d+1:u=d;h[p]=o.__i,f[r]=p+1}for(p=h.length;r--;)f[r]&&(f[r]==p?p--:x[r].__u|=4)}if(_)for(r=0;r<g;r++)!(a=e[r])||2&a.__u||(a.__e==n&&(n=Ri(a)),xl(a,a));return n}function Md(i,t,e,n){var s,r,o,a;if(typeof i.type=="function"){if(i.props.__P)return t;if(s=i.__k)for(r=0;r<s.length;r++)s[r]&&(s[r].__=i,t=Md(s[r],t,e,!1));return t}for(t&&!t.parentNode&&(t=Ri(i))&&!t.parentNode&&(t=null),o=i.__e,a=t;a&&a.nodeType==8;)a=a.nextSibling;for(o!=a&&(!n&&e.moveBefore&&o.parentNode?e.moveBefore(o,t):e.insertBefore(o,t||null)),t=o;(t=t&&t.nextSibling)&&t.nodeType==8&&!t.data.startsWith("$s"););return t}function jf(i,t,e,n){var s,r=i.key,o=i.type,a=t[e],c=a&&!(2&a.__u);if(a===null&&r==null||c&&r==a.key&&o==a.type)return e;if(n>(c?1:0)){for(s=e-1;s>=0;s--)if((a=t[s])&&!(2&a.__u)&&r==a.key&&o==a.type)return s;for(s=e+1;s<t.length;s++)if((a=t[s])&&!(2&a.__u)&&r==a.key&&o==a.type)return s}return-1}function th(i,t,e){e==null&&(e=""),t[0]=="-"?i.setProperty(t,e):i[t]=e}function kr(i,t,e,n,s){var r,o;if(t=="style")if(typeof e=="string")i.style.cssText=e;else{if(typeof n=="string"&&(i.style.cssText=n=""),n)for(t in n)e&&t in e||th(i.style,t);if(e)for(t in e)n&&e[t]==n[t]||th(i.style,t,e[t])}else if(t[0]=="o"&&t[1]=="n")typeof e!="function"&&(e=null),typeof n!="function"&&(n=null),(i.__e||(i.__e={}))[t]=e,e&&n||(o=dc[t]||(dc[t]=Kf(t)),(i.__a||(i.__a={}))[t]=ml,r=t!=(t=t.replace(md,"$1")),(t=t.slice(2))[0]<"a"&&(t=t.toLowerCase()),e?i.addEventListener(t,o,r):i.removeEventListener(t,o,r));else{if(s=="http://www.w3.org/2000/svg")t=t.replace(/xlink(H|:h)/,"h").replace(/sName$/,"s");else if(t!="width"&&t!="height"&&t!="href"&&t!="list"&&t!="form"&&t!="tabIndex"&&t!="download"&&t!="rowSpan"&&t!="colSpan"&&t!="role"&&t!="popover"&&t in i)try{return void(i[t]=e??"")}catch{}if(typeof e=="function")return;e==null||e===!1&&t[4]!="-"?i.removeAttribute(t):i.setAttribute(t,t=="popover"&&e==1?"":e)}}function Kf(i){return function(t){var e=this.__e;if(e){if(e=e[i],t[So]==null)t[So]=ml++;else if(t[So]<this.__a[i])return;return e(we.event?we.event(t):t)}}}function _l(i,t,e,n,s,r,o,a,c,l){var h,f,u,d,g,_,p,m,x,y,v,M,S,E,T,w,b,C,L=t.type;if(t.constructor!==ea)return null;128&e.__u&&(c=32&e.__u,h=e.__c.__z)&&(t.__u|=c,f=r=[],h.nodeType==8?a=To(h,r):r.push(h),a=r[0]||a),(h=we.__b)&&h(t);t:if(typeof L=="function"){u=o.length;try{if(m=t.props,x=(h=L.prototype)&&h.render,y=(h=L.contextType)&&n[h.__c],v=h?y?y.props.value:h.__:n,(d=e.__c)?(t.__c=d,2&d.__g&&(d.__g|=1)):(x?t.__c=d=new L(m,v):(t.__c=d=new Eo(m,v),d.constructor=L,d.render=Qf),y&&y.sub(d),d.state||(d.state={}),d.__n=n,d.__g|=8,d.__h=[],d.__k=[]),x&&(d.__s||(d.__s=d.state),L.getDerivedStateFromProps&&(d.__s==d.state&&(d.__s=Qi({},d.__s)),Qi(d.__s,L.getDerivedStateFromProps(m,d.__s)))),g=d.props,_=d.state,d.__v=t,e.__c){if(m!==g&&x&&!L.getDerivedStateFromProps&&d.componentWillReceiveProps&&d.componentWillReceiveProps(m,v),t.__v==e.__v&&!(8&d.__g)||!(4&d.__g)&&d.shouldComponentUpdate&&d.shouldComponentUpdate(m,d.__s,v)===!1){t.__v!=e.__v&&(d.props=m,d.state=d.__s,d.__g&=-9),t.__e=e.__e,t.__k=e.__k,t.__k.some(function(D){D&&(D.__=t)}),ko.push.apply(d.__h,d.__k),d.__k=[],d.__h.length&&o.push(d),a=Ri(e);break t}d.componentWillUpdate&&d.componentWillUpdate(m,d.__s,v),x&&d.componentDidUpdate&&d.__h.push(function(){d.componentDidUpdate(g,_,p)})}else x&&!L.getDerivedStateFromProps&&d.componentWillMount&&d.componentWillMount(),x&&d.componentDidMount&&d.__h.push(d.componentDidMount);d.context=v,d.props=m,d.__P=i,d.__g&=-5,M=we.__r,S=x?25:0;do d.__g&=-9,M&&M(t),h=d.render(d.props,d.state=d.__s,d.context);while(8&d.__g&&++S<25);x&&(ko.push.apply(d.__h,d.__k),d.__k=[]),d.state=d.__s,d.getChildContext&&(n=Qi({},n,d.getChildContext())),x&&e.__c&&d.getSnapshotBeforeUpdate&&(p=d.getSnapshotBeforeUpdate(g,_)),E=h&&h.type===Ei&&h.key==null?h.props.children:h,m.__P&&(h=a,s=(i=m.__P).namespaceURI,c=r=null,e.props&&e.props.__P!=i&&(e.__k.some(function(D){D&&xl(D,D)}),e.__k=null),a=e.__k?Ri(e,0):null),a=xd(i,gl(E)?E:[E],t,e,n,s,r,o,a,c,l),m.__P&&(t.__e=null,a=h),t.__u&=-161,f&&f.some(qi),d.__h.length&&o.push(d),1&d.__g&&(d.__g&=-4)}catch(D){if(o.length=u,t.__v=null,c||r)if(D&&D.then){if(t.__u|=128|c,r){for(~(b=r.indexOf(a||void 0))||(b=r.length);(C=r[b-1])&&C.nodeType==8;)b--;for(;b<r.length;b++)if(C=r[b])if(r[b]=null,T){if(C==w)break}else{if(C.nodeType!=8)break;C.data.startsWith("$s")&&(w=To(T=C))}}if(!T){for(;a&&a.nodeType==8&&a.nextSibling;)a=a.nextSibling;T=a}(h=To(T=t.__c.__z||(t.__c.__z=T)))?(t.__e=T,a=h):t.__e=a,a=a&&a.nextSibling}else r&&r.some(qi);else t.__e=e.__e;t.__k||(t.__k=e.__k||[]),D&&D.then||yd(t),we.__e(D,t,e)}}else a=t.__e=Jf(e.__e,t,e,n,s,r,o,c,l,i);return(h=we.diffed)&&h(t),a}function To(i,t){if(i&&i.nodeType==8&&i.data.startsWith("$s"))for(var e=1;i=i.nextSibling;){if(i.nodeType==8){if(i.data.startsWith("$s"))e++;else if(i.data.startsWith("/$s")&&!--e)return i}t&&t.push(i)}}function yd(i){i&&(i.__c&&(i.__c.__g|=4),i.__k&&i.__k.some(yd))}function wd(i,t,e){for(var n=0;n<e.length;)vl(e[n++],e[n++],e[n++]);we.__c&&we.__c(t,i),i.some(function(s){try{i=s.__h,s.__h=[],i.some(function(r){r.call(s)})}catch(r){we.__e(r,s.__v)}})}function Jf(i,t,e,n,s,r,o,a,c,l){var h,f,u,d,g,_,p,m,x=e.props||zo,y=t.props,v=t.type;if(v=="svg"?s="http://www.w3.org/2000/svg":v=="math"?s="http://www.w3.org/1998/Math/MathML":s||(s="http://www.w3.org/1999/xhtml"),r){for(h=0;h<r.length;h++)if((g=r[h])&&(v?g.localName==v:g.nodeType==3)){i=g,r[h]=null;break}}if(!i){if(m=l.ownerDocument||document,!v)return m.createTextNode(y);i=m.createElementNS(s,v,y.is?y:l),a&&(we.__m&&we.__m(t,r),a=!1),r=null}if(v){if(l=v=="template"&&i.content||i,r=v=="textarea"&&y.defaultValue!=null?null:r&&gd.call(l.childNodes),!a&&r)for(x={},h=0;h<i.attributes.length;h++)x[(g=i.attributes[h]).name]=g.value;for(h in x)g=x[h],h=="dangerouslySetInnerHTML"?u=g:h=="children"||h in y||h=="value"&&"defaultValue"in y||h=="checked"&&"defaultChecked"in y||kr(i,h,null,g,s);for(h in y)g=y[h],h=="children"?d=g:h=="dangerouslySetInnerHTML"?f=g:h=="value"?_=g:h=="checked"?p=g:a&&typeof g!="function"||x[h]===g||kr(i,h,g,x[h],s);f?(a||u&&(f.__html==u.__html||f.__html==i.innerHTML)||(i.innerHTML=f.__html),t.__k=[]):(u&&(i.textContent=""),(v=="foreignObject"||s=="http://www.w3.org/1998/Math/MathML"&&qf.test(v))&&(s="http://www.w3.org/1999/xhtml"),xd(l,gl(d)?d:[d],t,e,n,s,r,o,r?r[0]:e.__k&&Ri(e,0),a,c),r&&r.some(qi)),a&&v!="textarea"||(h="value",v=="progress"&&_==null?i.removeAttribute(h):_==null||_===i[h]&&(v!="progress"||_)||kr(i,h,_,x[h],s),h="checked",p!=null&&p!=i[h]&&kr(i,h,p,x[h],s))}else x===y||a&&i.data==y||(i.data=y);return i}function vl(i,t,e,n){try{typeof i=="function"?t?t.__x=i(t)||1:n&&(n=n.__c||n.__e)&&(t=n.__x)&&(n.__x=null,typeof t=="function"?t():i(null)):i.current=t}catch(s){we.__e(s,e)}}function xl(i,t,e){var n,s,r,o;if(we.unmount&&we.unmount(i),!(n=i.ref)||n.current&&n.current!=i.__e||vl(n,null,t,i),n=i.__c){if(n.componentWillUnmount)try{n.componentWillUnmount()}catch(a){we.__e(a,t)}n.__P=n.__n=null}if(n=i.__k)for(o=0;o<n.length;o++)n[o]&&xl(n[o],t,typeof i.type!="function"||e&&!i.props.__P);!e&&(n=i.__c)&&(n=n.__z)&&(s=To(n,r=[]))&&(n==i.__e&&r.some(qi),qi(s),qi(n)),e||qi(i.__e),i.__e=i.__c=i.__=null}function Qf(i,t,e){return this.constructor(i,e)}function t0(i,t){var e,n,s,r;we.__&&we.__(i,t),t.nodeType==9&&(t=t.documentElement),n=(e=i&&32&i.__u)?null:t.__k,t.__k=bo(Ei,{children:[i]}),s=[],r=[],_l(t,t.__k,n||zo,zo,t.namespaceURI,n?null:t.firstChild?gd.call(t.childNodes):null,s,n?n.__e:t.firstChild,e,r),wd(s,t.__k,r),t.__k.props.children=null}we={__e:function(i,t,e,n){for(var s,r,o;t=t.__;)if((s=t.__c)&&!(1&s.__g)){s.__g|=4;try{if((o=(r=s.constructor)&&r.getDerivedStateFromError)&&s.setState(r.getDerivedStateFromError(i)),s.componentDidCatch&&(s.componentDidCatch(i,n||{}),o=1),o&&8&s.__g)return void(s.__g|=2)}catch(a){i=a}}throw Oo=0,i}},fd=0,Eo.prototype.setState=function(i,t){var e=this.__s;e&&e!=this.state||(e=this.__s=Qi({},this.state)),typeof i=="function"&&(i=i(Qi({},e),this.props)),i&&(Qi(e,i),this.__v&&(t&&this.__k.push(t),Ql(this)))},Eo.prototype.forceUpdate=function(i){this.__v&&(this.__g|=4,i&&this.__h.push(i),Ql(this))},Eo.prototype.render=Ei,bi=[],Oo=0,pd=function(i,t){return i.__v.__b-t.__v.__b},So=Symbol(),md=/(PointerCapture)$|Capture$/i,ml=0,dc={};var e0=Symbol.for("pv"),n0=0;function Z(i,t,e,n,s,r){t||(t={});var o,a,c=t;if("ref"in c&&typeof i!="function")for(a in c={},t)a=="ref"?o=t[a]:c[a]=t[a];var l={type:i,props:c,key:e,ref:o,__k:null,__:null,__b:0,__e:null,__c:null,constructor:e0,__v:--n0,__i:-1,__u:0};return we.vnode&&we.vnode(l),l}const Ho={critChip:{id:"critChip",displayName:"Crit Chip",kind:"chance",value:.1},critCore:{id:"critCore",displayName:"Crit Core",kind:"boost",value:.1}};function i0(i){let t=i>>>0;return()=>{t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function s0(i,t){const e=i0(t),n=i.width,s=i.height,r=Math.max(1,(n-2)*(s-2)),o=Math.ceil(r*.07),a=Math.ceil(r*.11),c=Math.ceil(r*.07),l=i.waypoints[0],h=i.waypoints[1]??l,f=i.waypoints[i.waypoints.length-1],u=[];let d=0,g=0,_=0;for(let p=1;p<s-1;p++)for(let m=1;m<n-1;m++){const x=p*n+m,y=e(),v=m+.5+(e()-.5)*.2,M=p+.5+(e()-.5)*.2;if(i.tiles[x]===0&&!(x===l||x===h||x===f))if(y<.09&&d<o){d++;const S=.65+e()*.65,E=[];for(let T=0;T<2;T++)E.push({dx:(e()-.5)*.5,dz:(e()-.5)*.5,s:.25+e()*.2});u.push({idx:x,kind:"rock",ox:v,oz:M,rot:e()*Math.PI*2,scale:S,pebbles:E})}else if(y<.22&&g<a){g++;const S=e(),E=S<.5?"pine":S<.8?"oak":"birch";u.push({idx:x,kind:E,ox:v,oz:M,rot:e()*Math.PI*2,scale:.8+e()*.4,pebbles:[]})}else y<.31&&_<c&&(_++,u.push({idx:x,kind:"bush",ox:v,oz:M,rot:e()*Math.PI*2,scale:.9+e()*.5,pebbles:[]}))}return u}function Ur(i){return i.routes??{short:i.waypoints,mid:i.waypoints,long:i.waypoints}}const Be={cannon:{id:"cannon",displayName:"Cannon",cost:50,range:2.5,cooldown:1.2,targeting:"first",payload:{type:"projectile",damage:12,speed:24,radius:.8},critChance:.03,critBoost:1.1,meshRecipe:"cannon",color:[.35,.55,.8],upgradeTiers:[{cost:75,rangeMultiplier:1.15,cooldownMultiplier:.9,damageMultiplier:1.4},{cost:150,rangeMultiplier:1.2,cooldownMultiplier:.85,damageMultiplier:1.6}]},sniper:{id:"sniper",displayName:"Sniper",cost:90,range:4.5,cooldown:2.2,targeting:"strongest",payload:{type:"projectile",damage:40,radius:0,speed:40},critChance:.03,critBoost:1.1,meshRecipe:"sniper",color:[.75,.3,.4],upgradeTiers:[{cost:120,rangeMultiplier:1.2,cooldownMultiplier:.92,damageMultiplier:1.5},{cost:260,rangeMultiplier:1.25,cooldownMultiplier:.9,damageMultiplier:1.8}]},splash:{id:"splash",displayName:"Bomber",cost:80,range:2.8,cooldown:1.8,targeting:"closest",payload:{type:"aoe",damage:8,radius:1.6,speed:18},critChance:.03,critBoost:1.1,meshRecipe:"bomber",color:[.8,.7,.3],upgradeTiers:[{cost:100,rangeMultiplier:1.1,cooldownMultiplier:.9,damageMultiplier:1.3},{cost:200,rangeMultiplier:1.15,cooldownMultiplier:.88,damageMultiplier:1.6}]},frost:{id:"frost",displayName:"Frost",cost:70,range:2.2,cooldown:1,targeting:"closest",payload:{type:"projectile",damage:3,speed:28,status:{type:"slow",factor:.5,duration:1.5}},critChance:.03,critBoost:1.1,meshRecipe:"frost",color:[.4,.75,.85],upgradeTiers:[{cost:90,rangeMultiplier:1.1,cooldownMultiplier:.85,damageMultiplier:1.2},{cost:180,rangeMultiplier:1.15,cooldownMultiplier:.8,damageMultiplier:1.4}]}},Go={grunt:{id:"grunt",displayName:"Grunt",reward:5,health:20,speed:2.2,damage:1,critChance:.05,critBoost:2,chanceShort:.25,chanceMid:.5,chanceLong:.25,chanceGoldMulti:.05,chanceElite:.03,immuneChance:0,probItemShield:0,probItemDmgBoost:.02,probItemAtkSpeed:.02,probItemGoldMulti:.03,meleeDamage:6,meleeCooldown:1,meshRecipe:"grunt",color:[.75,.35,.35]},runner:{id:"runner",displayName:"Runner",reward:7,health:12,speed:4.2,damage:1,critChance:.1,critBoost:2,chanceShort:.05,chanceMid:.1,chanceLong:.85,chanceGoldMulti:.1,chanceElite:.05,immuneChance:.25,probItemShield:.02,probItemDmgBoost:.05,probItemAtkSpeed:.05,probItemGoldMulti:.08,meleeDamage:4,meleeCooldown:1,meshRecipe:"runner",color:[.85,.6,.25]},tank:{id:"tank",displayName:"Tank",reward:18,health:90,speed:1.4,damage:3,statusResistance:.5,critChance:0,critBoost:2,chanceShort:.05,chanceMid:.7,chanceLong:.25,chanceGoldMulti:.15,chanceElite:.1,immuneChance:.5,probItemShield:.1,probItemDmgBoost:.1,probItemAtkSpeed:.05,probItemGoldMulti:.15,meleeDamage:12,meleeCooldown:1,meshRecipe:"tank",color:[.45,.6,.4]},boss:{id:"boss",displayName:"Boss",reward:60,health:600,speed:1.2,damage:10,critChance:.25,critBoost:2.5,chanceShort:.03,chanceMid:.91,chanceLong:.06,chanceGoldMulti:1,chanceElite:.5,immuneChance:.75,probItemShield:.5,probItemDmgBoost:.5,probItemAtkSpeed:.25,probItemGoldMulti:1,meleeDamage:25,meleeCooldown:1,meshRecipe:"boss",color:[.6,.25,.7]}},Ke={guard:{id:"guard",displayName:"Guard Post",cost:60,meshRecipe:"guardPost",color:[.23,.51,.96],npcDefId:"guardNpc",garrisonSizes:[1,1,2],needsAdjacentPath:!0,maxEngaged:[1,1,2],upgradeTiers:[{cost:55,healthMultiplier:1.4,damageMultiplier:1.35},{cost:110,healthMultiplier:1.8,damageMultiplier:1.7}]},outpost:{id:"outpost",displayName:"Outpost",cost:110,meshRecipe:"outpost",color:[.85,.25,.22],npcDefId:"raiderNpc",garrisonSizes:[2,2,3],needsAdjacentPath:!1,upgradeTiers:[{cost:90,healthMultiplier:1.45,damageMultiplier:1.4},{cost:180,healthMultiplier:1.9,damageMultiplier:1.75}]}},Vs={guardNpc:{id:"guardNpc",displayName:"Guard",health:80,damage:4,attackCooldown:1,attackRange:.6,critChance:.03,critBoost:1.1,mode:"blocker",meshRecipe:"guardNpc",color:[.23,.51,.96]},raiderNpc:{id:"raiderNpc",displayName:"Raider",health:45,damage:7,attackCooldown:.8,attackRange:.9,critChance:.03,critBoost:1.1,mode:"attacker",leashRange:2.2,moveSpeed:2.8,meshRecipe:"raiderNpc",color:[.94,.27,.27]}},r0=[Ke.guard,Ke.outpost],Er=20,eh=20;function ha(i,t){return t.map(([e,n])=>n*i+e)}const ua={short:[[2,0],[8,0],[8,9],[8,15],[5,15],[5,18],[0,18]],mid:[[2,0],[2,6],[14,6],[14,18],[0,18]],long:[[2,0],[8,0],[8,9],[17,9],[17,15],[5,15],[5,18],[0,18]]},da={short:ha(Er,ua.short),mid:ha(Er,ua.mid),long:ha(Er,ua.long)};function o0(i,t,e){const n=new Array(i*t).fill(0);for(const s of[e.short,e.mid,e.long]){for(let r=0;r<s.length-1;r++){let o=s[r]%i,a=Math.floor(s[r]/i);const c=s[r+1]%i,l=Math.floor(s[r+1]/i),h=Math.sign(c-o),f=Math.sign(l-a);for(;o!==c||a!==l;)n[a*i+o]=1,o+=h,a+=f}n[s[s.length-1]]=1}return n}const Ws={"plain-01":{id:"plain-01",displayName:"Open Fields",width:Er,height:eh,tiles:o0(Er,eh,da),waypoints:da.mid,routes:da,startWave:{groups:[{defId:"grunt",count:8,spacing:.8},{defId:"runner",count:4,spacing:.5}]}}},Ti=Object.freeze({PHYSICAL:0,BURN:1,ICE:2});function a0(i){let t=i>>>0;return()=>{t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function Sd(i){const t=i.width,e=i.height,n=a0(1337),s=i.waypoints[0],r=i.waypoints[i.waypoints.length-1],o=s%t,a=Math.floor(s/t),c=r%t,l=Math.floor(r/t),h=(_,p)=>{if(_<2||_>t-3||p===a&&_===o||p===l&&_===c)return!0;const m=p*t+_;if(i.tiles[m]===1){const x=p>0&&i.tiles[(p-1)*t+_]===1,y=p<e-1&&i.tiles[(p+1)*t+_]===1;if(x||y)return!0}return!1},f=Math.floor(t/2);let u=f;if(h(u,0))for(let _=1;_<t;_++){if(!h(u+_,0)){u+=_;break}if(!h(u-_,0)){u-=_;break}}const d=[];let g=n()<.5?-1:1;for(let _=0;_<e&&(d.push([u,_]),_!==e-1);_++)if(!(n()<.4)){for(const p of[g,-g]){const m=u+p;if(!(Math.abs(m-f)>1)&&!(h(m,_+1)||h(u,_+1))){d.push([u,_+1]),u=m,g=p;break}}n()<.35&&(g=-g)}return d}const bd=2654435769;function c0(i=bd,t){let e=(t??i)>>>0;const n=()=>{e=e+1831565813>>>0;let s=e;return s=Math.imul(s^s>>>15,s|1),s^=s+Math.imul(s^s>>>7,s|61),((s^s>>>14)>>>0)/4294967296};return{get state(){return e},next:n,int:s=>Math.floor(n()*s),range:(s,r)=>s+n()*(r-s)}}function nh(i,t={}){const e=Ws[i];if(!e)throw new Error(`Unknown map: ${i}`);const n=t.seed??bd,s=Sd(e),r=e.tiles.slice(),o=[];for(const[f,u]of s){const d=u*e.width+f;o.push(d),e.tiles[d]!==1&&(r[d]=2)}const a=s0({...e,tiles:r},n);for(const f of a)r[f.idx]=2;const c={...e,tiles:r,scatter:a,river:o},l=new Float32Array(c.width*c.height),h=new Float32Array(c.width*c.height);for(let f=0;f<c.height;f++)for(let u=0;u<c.width;u++){const d=f*c.width+u;l[d]=u+.5,h[d]=f+.5}return{map:c,width:c.width+1,height:c.height+1,tileCenterX:l,tileCenterY:h,gold:t.gold??200,critItems:{},deathEvents:[],lives:t.lives??20,waveIndex:0,waveGroups:[],waveActive:!1,betweenWaves:!0,seed:n,rng:c0(n,t.rngState),nextId:1,onEnemyReachesEnd:()=>{},onGoldChange:()=>{},onCritItemsChange:()=>{},onLivesChange:()=>{},onWaveCleared:()=>{}}}function ih(i){if(i.waveActive)return;i.waveIndex++;const t=i.waveIndex,e=i.map.startWave,n=1+(t-1)*.18,s=1+(t-1)*.04,r=e.groups.map(o=>({defId:o.defId,count:Math.round(o.count*n),spacing:Math.max(.25,o.spacing/s),spawned:0,timer:0,route:o.route}));if(t>=4&&t%4===0&&r.push({defId:"runner",count:Math.round(5+t*.8),spacing:Math.max(.25,.5/s),spawned:0,timer:-.8,route:void 0}),t>=2){const o=t>=5&&t%5===0;r.push({defId:"tank",count:Math.floor(t*(o?.8:.5)),spacing:Math.max(.9,2.2/s),spawned:0,timer:-1.5,route:void 0})}if(t>=6){const o=1+Math.floor((t-6)/4);r.push({defId:"boss",count:o,spacing:Math.max(2,5/s),spawned:0,timer:-3.5,route:void 0})}i.waveGroups=r,i.waveActive=!0,i.betweenWaves=!1}function l0(i){const t=i.waveIndex,e=t>5?3*Math.pow(t-5,1.3):0;return Math.round(30+t*12+e)}class h0{constructor(t,e){F(this,"world");F(this,"id");this.world=t,this.id=e}add(t,e){return this.world.addComponent(t,this.id,e),this}get(t){return this.world.getComponent(t,this.id)}has(t){return this.world.hasComponent(t,this.id)}delete(t){return t===void 0?this.world.removeEntity(this.id):this.world.deleteComponent(t,this.id),this}}class u0{constructor(){F(this,"nextCompId",0);F(this,"nextEntityId",1);F(this,"generation",0);F(this,"entities",new Map);F(this,"componentMap",new Map);F(this,"systems",[])}defineComponent(t,e){const n=e??(()=>null),s={id:this.nextCompId++,factory:n,store:new Map};return Object.defineProperty(s,"name",{value:t,enumerable:!1}),this.componentMap.set(s.id,s),s}createEntity(){const t=this.nextEntityId++,e=new h0(this,t);return this.entities.set(t,e),e}getEntity(t){return this.entities.get(t)}removeEntity(t){if(this.entities.delete(t))for(const e of this.componentMap.values())e.store.delete(t)}query(...t){return this.match(t)}defineSystem(t,e={}){this.systems.push({fn:t,with:e.with?[...e.with]:[],without:e.without?[...e.without]:[]})}step(t,e){const n={dt:t,world:this,ctx:e};for(const s of this.systems){const r=this.match(s.with);if(r.length>0&&s.without.length>0){let o=0;for(const a of r)this.hasAny(a.id,s.without)||(r[o++]=a);r.length=o}s.fn(r,n)}}clear(){this.entities.clear(),this.nextEntityId=1,this.generation++;for(const t of this.componentMap.values())t.store.clear()}addComponent(t,e,n){if(!this.entities.has(e))return;const s=this.componentMap.get(t.id);s.store.set(e,n===void 0?s.factory():n)}getComponent(t,e){return this.componentMap.get(t.id).store.get(e)}hasComponent(t,e){return this.componentMap.get(t.id).store.has(e)}deleteComponent(t,e){this.componentMap.get(t.id).store.delete(e)}hasAny(t,e){for(let n=0;n<e.length;n++)if(e[n].store.has(t))return!0;return!1}match(t){const e=t.length;if(e===0)return[];let n=t[0];for(let o=1;o<e;o++)t[o].store.size<n.store.size&&(n=t[o]);const s=n.store;if(s.size===0)return[];const r=[];for(const o of s.keys()){let a=!0;for(let c=0;c<e;c++){const l=t[c];if(l!==n&&!l.store.has(o)){a=!1;break}}if(a){const c=this.entities.get(o);c&&r.push(c)}}return r}}function d0(){return new u0}function Li(i,t){var s;const e=Ke[i];if(!e)throw new Error(`Unknown building def: ${i}`);const n=t>0?e.upgradeTiers[t-1]:null;return{healthMultiplier:(n==null?void 0:n.healthMultiplier)??1,damageMultiplier:(n==null?void 0:n.damageMultiplier)??1,garrisonSize:e.garrisonSizes[t],maxEngaged:((s=e.maxEngaged)==null?void 0:s[t])??1}}function Xs(i,t){const e=Ke[i];if(!e)throw new Error(`Unknown building def: ${i}`);const n=Vs[e.npcDefId];if(!n)throw new Error(`Unknown npc def: ${e.npcDefId}`);const s=Li(i,t);return{health:n.health*s.healthMultiplier,damage:n.damage*s.damageMultiplier,attackCooldown:n.attackCooldown,attackRange:n.attackRange,leashRange:n.leashRange??0,moveSpeed:n.moveSpeed??0}}function sh(i,t,e){const n=Be[i];return{chance:Math.min(1,n.critChance+t),boost:n.critBoost+e}}function Ed(i,t){var a;const e=Be[i];let n=e.range,s=e.cooldown,r=e.payload.damage;for(let c=0;c<t;c++){const l=(a=e.upgradeTiers)==null?void 0:a[c];if(!l)break;n*=l.rangeMultiplier,s*=l.cooldownMultiplier,r*=l.damageMultiplier}const o=e.payload;return{range:n,cooldown:s,damage:r,kind:o.type,projectileSpeed:o.speed??0,splashRadius:o.radius??0,status:o.status?o.status.type==="burn"?{kind:"burn",factor:0,damagePerSecond:o.status.damagePerSecond,duration:o.status.duration}:{kind:"slow",factor:o.status.factor,damagePerSecond:0,duration:o.status.duration}:void 0}}function f0(i){return{Position:i.defineComponent("Position"),Velocity:i.defineComponent("Velocity"),Health:i.defineComponent("Health"),Enemy:i.defineComponent("Enemy"),Status:i.defineComponent("Status"),Tower:i.defineComponent("Tower"),Projectile:i.defineComponent("Projectile"),Movable:i.defineComponent("Movable"),Dead:i.defineComponent("Dead"),SpawnPoint:i.defineComponent("SpawnPoint"),Building:i.defineComponent("Building"),Npc:i.defineComponent("Npc")}}function p0(i,t){const{Position:e,Velocity:n,Tower:s,Health:r,Status:o,Dead:a}=t;i.defineSystem((c,{dt:l})=>{for(const h of c){const f=h.get(e),u=h.get(n);f.x+=u.dx*l,f.y+=u.dy*l}},{with:[e,n]}),i.defineSystem((c,{dt:l})=>{for(const h of c){const f=h.get(s);f.cooldownTimer>0&&(f.cooldownTimer=Math.max(0,f.cooldownTimer-l)),f.recoil>0&&(f.recoil=Math.max(0,f.recoil-l*6))}},{with:[s]}),i.defineSystem((c,{dt:l})=>{for(const h of c){const f=h.get(o);f.remaining-=l,f.kind==="burn"&&f.damagePerSecond>0&&(h.get(r).current-=f.damagePerSecond*l),f.remaining<=0&&h.delete(o)}},{with:[o,r],without:[a]})}function m0(){return new Map}function Ml(i,t,e,n){const s=[[e,n-1],[e+1,n],[e,n+1],[e-1,n]];for(const[r,o]of s){if(r<0||o<0||r>=i.width||o>=i.height)continue;const a=o*i.width+r;if(i.tiles[a]===1&&!t.has(a))return a}return null}function Td(i,t,e,n,s){const r=n[e]-t.x,o=s[e]-t.y,a=Math.hypot(r,o)||1,c=r/a,l=o/a,h=Math.floor(t.x+c*.55),f=Math.floor(t.y+l*.55),d=h>=0&&h<i.width&&f>=0&&f<i.height?f*i.width+h:-1,g=Math.floor(t.x),_=Math.floor(t.y),p=g>=0&&g<i.width&&_>=0&&_<i.height?_*i.width+g:-1;return d>=0?d:p}function Ad(i,t,e){const{Npc:n,Dead:s}=e,r=i.get(e.Building),o=Li(r.defId,r.tier).maxEngaged;let a=null,c=1/0;for(const l of r.npcIds){const h=t.getEntity(l);if(!h||h.has(s))continue;const f=h.get(n).engaged;f<o&&f<c&&(a=h,c=f)}return a}function Cd(i,t,e){for(const[n,s]of e){const r=i.getEntity(s);(!r||!r.has(t.Building)||r.has(t.Dead)||r.get(t.Building).blockerTileIdx!==n)&&e.delete(n)}}function fc(i){return i?i.kind==="burn"?Ti.BURN:Ti.ICE:Ti.PHYSICAL}function Vo(i,t,e,n,s,r){const{Health:o,Enemy:a,Status:c,Dead:l,Position:h}=i;if(!t||!t.has(o)||t.has(l))return;const f=t.get(o),u=f.current>0;if(f.current-=e,t.has(a)){const p=t.get(a);if(p.hitSeq++,p.hitCrit=s?1:0,p.hitElement=fc(n),u&&f.current<=0&&r&&t.has(h)){const m=t.get(h);r.deathEvents.push({x:m.x,z:m.y,defId:p.defId,damage:e,element:p.hitElement,crit:s})}}if(!n)return;const d=t.has(a)?t.get(a).statusResistance:0,g=Math.max(0,n.factor*(1-d)),_=n.kind==="burn"?n.damagePerSecond:0;if(t.has(c)){const p=t.get(c);if(p.remaining>0&&p.kind===n.kind){p.factor=Math.max(p.factor,g),p.damagePerSecond=Math.max(p.damagePerSecond,_),p.remaining=Math.max(p.remaining,n.duration);return}}t.add(c,{kind:n.kind,factor:g,damagePerSecond:_,remaining:n.duration})}function g0(i,t){const{Position:e,Velocity:n,Tower:s,Projectile:r,Enemy:o,Movable:a,Dead:c}=t;i.defineSystem((l,{ctx:h})=>{for(const f of l){const u=f.get(s);if(u.cooldownTimer>0||u.targetId==null)continue;const d=i.getEntity(u.targetId);if(!d||!d.has(o)||d.has(c)){u.targetId=null;continue}const g=f.get(e),_=d.get(e);let p=_.x-g.x,m=_.y-g.y;const x=Math.hypot(p,m)||1;if(p/=x,m/=x,u.recoil=1,u.kind==="beam"){const S=sh(u.defId,u.critBonusChance,u.critBonusBoost),E=S.chance>0&&h.rng.next()<S.chance;Vo(t,d,E?u.damage*S.boost:u.damage,u.status,E,h),u.cooldownTimer=u.cooldown;continue}const y=sh(u.defId,u.critBonusChance,u.critBonusBoost),v=y.chance>0&&h.rng.next()<y.chance,M=i.createEntity();M.add(e,{x:g.x,y:g.y}),M.add(n,{dx:p*u.projectileSpeed,dy:m*u.projectileSpeed}),M.add(r,{targetId:u.targetId,targetX:_.x,targetY:_.y,speed:u.projectileSpeed,damage:v?u.damage*y.boost:u.damage,radius:u.splashRadius,kind:u.kind,crit:v,visual:u.defId==="cannon"?"shell":u.defId==="splash"?"bomb":u.defId==="sniper"?"bullet":u.defId==="frost"?"frost":u.kind==="aoe"?"bomb":"shell",tracer:u.defId==="sniper"||u.defId==="frost",status:u.status}),M.add(a,null),u.cooldownTimer=u.cooldown}},{with:[s,a]})}const fa=["first","strongest","closest","last"];function _0(i,t){const{Tower:e}=i.comps,n=t.get(e),s=fa.indexOf(n.targeting??"first");return n.targeting=fa[(s+1)%fa.length],n.targetId=null,n.targeting}function yl(i,t,e,n){if(e<0||n<0||e>=t.map.width||n>=t.map.height)return!1;const s=n*t.map.width+e;return t.map.tiles[s]!==0?!1:na(i,e,n)==null}function na(i,t,e){const{Tower:n,Movable:s,Position:r}=i.comps;for(const o of i.world.query(n,s)){const a=o.get(r);if(Math.floor(a.x)===t&&Math.floor(a.y)===e)return o}return null}function v0(i,t,e,n,s){const{Tower:r,Movable:o,Position:a}=i.comps,c=Be[s];if(!c)return{ok:!1,reason:"unknown-tower"};if(t.gold<c.cost)return{ok:!1,reason:"not-enough-gold"};if(!yl(i,t,e,n))return{ok:!1,reason:"invalid-tile"};if(na(i,e,n))return{ok:!1,reason:"occupied"};const l=Ed(s,0),h=i.world.createEntity();return h.add(a,{x:e+.5,y:n+.5}),h.add(r,{defId:c.id,tier:0,targeting:s==="sniper"?"strongest":"first",cooldownTimer:0,targetId:null,recoil:0,range:l.range,cooldown:l.cooldown,damage:l.damage,kind:l.kind,projectileSpeed:l.projectileSpeed,splashRadius:l.splashRadius,status:l.status,critBonusChance:0,critBonusBoost:0}),h.add(o,null),t.gold-=c.cost,t.onGoldChange(t.gold),{ok:!0,entity:h}}function x0(i,t,e){var l;const{Tower:n}=i.comps,s=e.get(n),r=Be[s.defId],o=s.tier,a=(l=r.upgradeTiers)==null?void 0:l[o];if(!a)return{ok:!1,reason:"max-tier"};if(t.gold<a.cost)return{ok:!1,reason:"not-enough-gold"};s.tier=o+1;const c=Ed(s.defId,s.tier);return s.range=c.range,s.cooldown=c.cooldown,s.damage=c.damage,s.kind=c.kind,s.projectileSpeed=c.projectileSpeed,s.splashRadius=c.splashRadius,s.status=c.status,t.gold-=a.cost,t.onGoldChange(t.gold),{ok:!0}}function M0(i,t){const{Tower:e}=i.comps,n=t.get(e),s=Be[n.defId];return{chance:Math.max(0,1-(s.critChance+n.critBonusChance)),boost:Math.max(0,1-n.critBonusBoost)}}function y0(i,t,e,n){const{Tower:s}=i.comps,r=Ho[n];if(!r)return{ok:!1,reason:"unknown-item"};if(!e||!e.has(s))return{ok:!1,reason:"unknown-tower"};if((t.critItems[n]??0)<=0)return{ok:!1,reason:"no-items"};const o=e.get(s),a=Be[o.defId],c=1e-9;if(r.kind==="chance"){const l=1-a.critChance;if(o.critBonusChance>=l-c)return{ok:!1,reason:"capped"};o.critBonusChance=o.critBonusChance+r.value>=l-c?l:o.critBonusChance+r.value}else{if(o.critBonusBoost>=1-c)return{ok:!1,reason:"capped"};o.critBonusBoost=o.critBonusBoost+r.value>=1-c?1:o.critBonusBoost+r.value}return t.critItems[n]--,t.onCritItemsChange(t.critItems),{ok:!0}}function w0(i,t,e){var c,l;const{Tower:n}=i.comps;if(!e||!e.has(n))return{ok:!1,reason:"unknown-tower"};const s=e.get(n),r=Be[s.defId];let o=r.cost;for(let h=0;h<s.tier;h++)o+=((l=(c=r.upgradeTiers)==null?void 0:c[h])==null?void 0:l.cost)??0;const a=t.betweenWaves?1:.7;return o=Math.floor(o*a),t.gold+=o,t.onGoldChange(t.gold),e.delete(),{ok:!0}}function pc(i,t,e,n,s){if(e<0||n<0||e>=t.map.width||n>=t.map.height)return!1;Cd(i.world,i.comps,i.blockers);const r=n*t.map.width+e;if(t.map.tiles[r]!==0||na(i,e,n)||Rd(i,e,n))return!1;const o=Ke[s];return!(!o||o.needsAdjacentPath&&Ml(t.map,i.blockers,e,n)==null)}function Rd(i,t,e){const{Building:n,Position:s}=i.comps;for(const r of i.world.query(n,s)){const o=r.get(s);if(Math.floor(o.x)===t&&Math.floor(o.y)===e)return r}return null}const rh=[[-.22,.22],[.22,.22],[0,-.24]];function Pd(i,t,e,n,s,r,o){const a=Ke[n.defId];if(!a||!a.needsAdjacentPath){const v=rh[r%rh.length];return{x:s.x+v[0],y:s.y+v[1]}}if(n.blockerTileIdx==null)return null;let c=t.tileCenterX[n.blockerTileIdx],l=t.tileCenterY[n.blockerTileIdx];if(Li(n.defId,n.tier).garrisonSize<2)return{x:c,y:l};const f=c-s.x,u=l-s.y,d=Math.hypot(f,u)||1,g=f/d,_=u/d,p=r%2===0?-1:1;let m=(g-_)*.16*p,x=(_+g)*.16*p;return((v,M)=>{for(const S of n.npcIds){if(S===o)continue;const E=i.getEntity(S);if(!E||E.has(e.Dead))continue;const T=E.get(e.Position);if(Math.abs(T.x-(c+v))<.15&&Math.abs(T.y-(l+M))<.15)return!0}return!1})(m,x)&&(m=-m,x=-x),c+=m,l+=x,{x:c,y:l}}function wl(i,t,e,n){const{Position:s,Health:r,Npc:o,Building:a,Dead:c}=e,l=n.get(a),h=Ke[l.defId],f=Vs[h.npcDefId];if(!h||!f)return!1;const u=n.get(s),d=Xs(l.defId,l.tier),g=l.npcIds.length,_=Pd(i,t,e,l,u,g),p=_?_.x:u.x,m=_?_.y:u.y,x=i.createEntity();return x.add(s,{x:p,y:m}),x.add(r,{current:d.health,max:d.health}),x.add(o,{defId:f.id,buildingId:n.id,mode:f.mode,attackTimer:0,targetId:null,homeX:p,homeY:m,facingX:h.needsAdjacentPath?1:p-u.x,facingY:h.needsAdjacentPath?0:m-u.y,engaged:0}),x.has(c)?!1:(l.npcIds.push(x.id),!0)}function S0(i,t,e,n,s){const{Building:r,Position:o}=i.comps,a=Ke[s];if(!a)return{ok:!1,reason:"unknown-building"};if(t.gold<a.cost)return{ok:!1,reason:"not-enough-gold"};if(!pc(i,t,e,n,s))return{ok:!1,reason:"invalid-tile"};const c=i.world.createEntity();c.add(o,{x:e+.5,y:n+.5});let l=null;if(a.needsAdjacentPath){if(l=Ml(t.map,i.blockers,e,n),l==null)return{ok:!1,reason:"no-adjacent-path"};i.blockers.set(l,c.id)}c.add(r,{defId:a.id,tier:0,npcIds:[],blockerTileIdx:l,totalInvested:a.cost});const h=Li(a.id,0).garrisonSize;for(let f=0;f<h&&wl(i.world,t,i.comps,c);f++);return t.gold-=a.cost,t.onGoldChange(t.gold),{ok:!0,entity:c}}function b0(i,t,e){const{Building:n,Health:s}=i.comps,r=e.get(n),o=Ke[r.defId];if(!o)return{ok:!1,reason:"unknown-building"};const a=o.upgradeTiers[r.tier];if(!a)return{ok:!1,reason:"max-tier"};if(t.gold<a.cost)return{ok:!1,reason:"not-enough-gold"};t.gold-=a.cost,r.tier++,r.totalInvested+=a.cost,t.onGoldChange(t.gold);const c=Xs(r.defId,r.tier),l=e.get(i.comps.Position);r.npcIds.forEach((f,u)=>{const d=i.world.getEntity(f);if(!d||d.has(i.comps.Dead))return;const g=d.get(s);g.max=c.health,g.current=c.health;const _=Pd(i.world,t,i.comps,r,l,u,f);if(_){const p=d.get(i.comps.Position);p.x=_.x,p.y=_.y;const m=d.get(i.comps.Npc);m.homeX=_.x,m.homeY=_.y}});const h=Li(r.defId,r.tier).garrisonSize;for(;r.npcIds.length<h&&wl(i.world,t,i.comps,e););return{ok:!0}}function E0(i,t,e){const{Building:n}=i.comps;if(!e||!e.has(n))return{ok:!1,reason:"unknown-building"};const s=e.get(n);for(const o of s.npcIds){const a=i.world.getEntity(o);a&&a.delete()}s.blockerTileIdx!=null&&i.blockers.delete(s.blockerTileIdx);const r=t.betweenWaves?1:.7;return t.gold+=Math.floor(s.totalInvested*r),t.onGoldChange(t.gold),e.delete(),{ok:!0}}function T0(i,t,e){const{Building:n,Dead:s}=t;let r=!1,o=i.generation;i.defineSystem((a,{ctx:c})=>{i.generation!==o&&(o=i.generation,Cd(i,t,e),r=!1);const l=c.waveActive&&!r;r=c.waveActive;for(const h of a){const f=h.get(n);if(f.npcIds=f.npcIds.filter(d=>{const g=i.getEntity(d);return g!=null&&!g.has(s)}),!l)continue;const u=Li(f.defId,f.tier).garrisonSize;for(;f.npcIds.length<u&&wl(i,c,t,h););}},{with:[n]})}function A0(i,t){const{Npc:e,Health:n,Position:s,Enemy:r,Dead:o,Building:a}=t;i.defineSystem((c,{dt:l,ctx:h})=>{for(const f of c){const u=f.get(e);if(f.has(o))continue;u.attackTimer>0&&(u.attackTimer=Math.max(0,u.attackTimer-l));const d=i.getEntity(u.buildingId);if(!d||d.has(o))continue;const g=d.get(a),_=Xs(g.defId,g.tier),p=f.get(s);if(u.mode==="blocker"){const m=g.blockerTileIdx,x=m!=null?h.tileCenterX[m]:p.x,y=m!=null?h.tileCenterY[m]:p.y;let v=null,M=0,S=!1;for(const E of i.query(r,s)){if(E.has(o))continue;const T=E.get(r),w=E.get(s),b=Math.hypot(w.x-x,w.y-y);if(T.engagedNpcId===f.id){v=E,M=b,S=!0;break}v==null&&b<=1.2&&(v=E,M=b)}if(v!=null){const E=v.get(s),T=E.x-p.x,w=E.y-p.y,b=Math.hypot(T,w)||1;if(u.facingX=T/b,u.facingY=w/b,u.targetId=v.id,(S?M<=1.35:M<=_.attackRange)&&u.attackTimer<=0){const L=Vs[u.defId],D=L.critChance>0&&h.rng.next()<L.critChance;Vo(t,v,D?_.damage*L.critBoost:_.damage,null,D,h),u.attackTimer=_.attackCooldown}}else u.targetId=null}else{const m=Math.hypot(p.x-u.homeX,p.y-u.homeY);let x=null,y=0;for(const v of i.query(r,s)){if(v.has(o))continue;const M=v.get(s);if(Math.hypot(M.x-u.homeX,M.y-u.homeY)>_.leashRange)continue;const E=Math.hypot(M.x-p.x,M.y-p.y);(x==null||E<y)&&(x=v,y=E)}if(x!=null){const v=x.get(s),M=v.x-p.x,S=v.y-p.y,E=Math.hypot(M,S)||1;if(u.facingX=M/E,u.facingY=S/E,u.targetId=x.id,y<=_.attackRange){if(u.attackTimer<=0){const T=Vs[u.defId],w=T.critChance>0&&h.rng.next()<T.critChance;Vo(t,x,w?_.damage*T.critBoost:_.damage,null,w,h),u.attackTimer=_.attackCooldown}}else p.x+=M/E*_.moveSpeed*l,p.y+=S/E*_.moveSpeed*l}else if(u.targetId=null,m>.02){const v=(u.homeX-p.x)/m,M=(u.homeY-p.y)/m;u.facingX=v,u.facingY=M,p.x+=v*_.moveSpeed*l,p.y+=M*_.moveSpeed*l}}}},{with:[e,n],without:[o]})}function C0(i,t,e){const{Npc:n,Position:s,Enemy:r,Dead:o}=t;i.defineSystem((a,{dt:c,ctx:l})=>{const h=Ur(l.map);for(const f of i.query(n))f.has(o)||(f.get(n).engaged=0);for(const f of a){if(f.has(o))continue;const u=f.get(r);if(u.engagedNpcId==null)continue;const d=i.getEntity(u.engagedNpcId);d&&!d.has(o)&&d.get(n).engaged++}for(const f of a){if(f.has(o))continue;const u=f.get(r);if(u.engagedNpcId!=null)continue;const d=f.get(s),g=h[u.route]??h.mid,_=g.length-1,p=g[Math.min(u.waypointIndex,_)],m=Td(l.map,d,p,l.tileCenterX,l.tileCenterY);if(m<0)continue;const x=e.get(m);if(x==null)continue;const y=i.getEntity(x);if(!y||y.has(o))continue;const v=Ad(y,i,t);v!=null&&(u.engagedNpcId=v.id,u.meleeTimer=0,v.get(n).engaged++)}for(const f of a){if(f.has(o))continue;const u=f.get(r);if(u.engagedNpcId==null)continue;const d=i.getEntity(u.engagedNpcId),g=f.get(s);if(!d||d.has(o)){u.engagedNpcId=null;continue}const _=d.get(s);if(Math.hypot(g.x-_.x,g.y-_.y)>1.35){u.engagedNpcId=null;continue}const p=Go[u.defId];u.meleeTimer-=c,u.meleeTimer<=0&&(u.meleeTimer=p.meleeCooldown,Vo(t,d,p.meleeDamage,null,!1,l))}},{with:[r,s],without:[o]})}function R0(i,t,e){const{Position:n,Velocity:s,Enemy:r,Movable:o,Status:a,Dead:c}=t;i.defineSystem((l,{dt:h,ctx:f})=>{const u=Ur(f.map);for(const d of l){const g=d.get(n),_=d.get(s),p=d.get(r),m=u[p.route]??u.mid,x=m.length-1;if(p.engagedNpcId!=null){const M=i.getEntity(p.engagedNpcId);if(M!=null&&!M.has(c)){_.dx=0,_.dy=0;continue}p.engagedNpcId=null}else{const M=m[Math.min(p.waypointIndex,x)],S=Td(f.map,g,M,f.tileCenterX,f.tileCenterY);if(S>=0){const E=e.get(S);if(E!=null){const T=i.getEntity(E);if((T!=null&&!T.has(c)?Ad(T,i,t):null)!=null){_.dx=0,_.dy=0;continue}}}}let y=p.speed;if(d.has(a)){const M=d.get(a);M.kind==="slow"&&M.remaining>0&&(y*=Math.max(.1,1-M.factor))}let v=y*h;for(;v>0&&p.waypointIndex<=x;){const M=m[p.waypointIndex],S=f.tileCenterX[M],E=f.tileCenterY[M],T=S-g.x,w=E-g.y,b=Math.hypot(T,w);if(b<=Math.max(.06,v)){if(g.x=S,g.y=E,v-=b,p.waypointIndex++,p.waypointIndex>x){_.dx=0,_.dy=0,f.lives=Math.max(0,f.lives-p.damage),f.onLivesChange(f.lives),f.onEnemyReachesEnd(),d.add(c,null);break}}else{_.dx=T/b*y,_.dy=w/b*y;break}}}},{with:[n,s,r,o],without:[c]})}class P0{constructor(t=4){F(this,"cellSize");F(this,"cellW");F(this,"cellH");F(this,"map",new Map);F(this,"_px",new Float32Array(0));F(this,"_py",new Float32Array(0));this.cellSize=t,this.cellW=0,this.cellH=0}resize(t,e){const n=Math.max(1,Math.ceil(t/this.cellSize)),s=Math.max(1,Math.ceil(e/this.cellSize));n!==this.cellW||s!==this.cellH?(this.cellW=n,this.cellH=s,this.map.clear()):this.clear()}key(t,e){return e*this.cellW+t}clampCell(t,e){return t=Math.max(0,Math.min(this.cellW-1,t)),e=Math.max(0,Math.min(this.cellH-1,e)),{cx:t,cy:e}}insert(t,e,n){const{cx:s,cy:r}=this.clampCell(Math.floor(e/this.cellSize),Math.floor(n/this.cellSize));let o=this.map.get(this.key(s,r));o||(o=new Set,this.map.set(this.key(s,r),o)),o.add(t)}clear(){for(const t of this.map.values())t.clear()}query(t,e,n,s){s.length=0;const r=Math.max(0,Math.floor((t-n)/this.cellSize)),o=Math.min(this.cellW-1,Math.floor((t+n)/this.cellSize)),a=Math.max(0,Math.floor((e-n)/this.cellSize)),c=Math.min(this.cellH-1,Math.floor((e+n)/this.cellSize)),l=n*n;for(let f=a;f<=c;f++)for(let u=r;u<=o;u++){const d=this.map.get(this.key(u,f));if(d)for(const g of d)s.push(g)}let h=s.length;for(let f=0;f<h;f++){const u=this._px[s[f]]-t,d=this._py[s[f]]-e;u*u+d*d>l&&(s[f]=s[--h],f--)}s.length=h}setPositions(t,e){this._px=t,this._py=e}}function I0(i,t){const{Position:e,Tower:n,Health:s,Enemy:r,Dead:o}=t,a=new P0(4);let c=new Float32Array(4096),l=new Float32Array(4096);const h=[];function f(u){if(u<c.length)return;let d=c.length*2;for(;d<=u;)d*=2;const g=new Float32Array(d),_=new Float32Array(d);g.set(c),_.set(l),c=g,l=_}i.defineSystem((u,{ctx:d})=>{a.resize(d.width,d.height);for(const g of i.query(e,r)){if(g.has(o))continue;const _=g.get(e);f(g.id),c[g.id]=_.x,l[g.id]=_.y,a.insert(g.id,_.x,_.y)}a.setPositions(c,l)},{}),i.defineSystem((u,{ctx:d})=>{const g=Ur(d.map);a.setPositions(c,l);for(const _ of u){const p=_.get(n),m=_.get(e),x=p.range*p.range;if(p.targetId!=null){const M=i.getEntity(p.targetId);if(M&&M.has(r)&&M.has(e)&&!M.has(o)){const S=M.get(e),E=S.x-m.x,T=S.y-m.y;if(E*E+T*T<=x)continue}}h.length=0,a.query(m.x,m.y,p.range,h);let y=null,v=1/0;for(let M=0;M<h.length;M++){const S=i.getEntity(h[M]);if(!S||!S.has(r)||S.has(o))continue;const E=S.get(r),T=S.get(e),w=T.x-m.x,b=T.y-m.y,C=w*w+b*b;if(C>x)continue;let L;switch(p.targeting){case"closest":L=C;break;case"strongest":L=-S.get(s).current;break;case"last":{const D=g[E.route]??g.mid,k=D[Math.min(E.waypointIndex,D.length-1)],q=Math.hypot(d.tileCenterX[k]-T.x,d.tileCenterY[k]-T.y);L=E.waypointIndex-q*.01;break}case"first":default:{const D=g[E.route]??g.mid,k=D[Math.min(E.waypointIndex,D.length-1)],q=Math.hypot(d.tileCenterX[k]-T.x,d.tileCenterY[k]-T.y);L=-E.waypointIndex+q*.01;break}}L<v&&(v=L,y=S.id)}p.targetId=y}},{with:[e,n]})}function L0(i,t){const{Position:e,Velocity:n,Projectile:s,Enemy:r,Health:o,Status:a,Movable:c,Dead:l}=t;function h(g,_,p,m,x){if(!_.has(r)||!_.has(e))return;const y=_.get(e);g.deathEvents.push({x:y.x,z:y.y,defId:_.get(r).defId,damage:p,element:fc(m),crit:x})}i.defineSystem((g,{dt:_,ctx:p})=>{for(const m of g){const x=m.get(s),y=m.get(e),v=x.targetId!=null?i.getEntity(x.targetId):null;if(v&&v.has(r)&&v.has(e)&&!v.has(l)){const b=v.get(e);x.targetX=b.x,x.targetY=b.y}if(x.targetX==null||x.targetY==null){m.delete();continue}const M=x.targetX-y.x,S=x.targetY-y.y,E=Math.hypot(M,S),T=Math.max(.4,x.speed*_);if(E<=T){f(x,{x:x.targetX,y:x.targetY},p),m.delete();continue}const w=m.get(n);w.dx=M/E*x.speed,w.dy=S/E*x.speed}},{with:[e,n,s,c]});function f(g,_,p){if(g.kind==="aoe"&&g.radius>0){const m=g.radius*g.radius;for(const x of i.query(r,o,c)){if(x.has(l))continue;const y=x.get(e),v=y.x-_.x,M=y.y-_.y;if(v*v+M*M<=m){const S=x.get(o),E=S.current>0;S.current-=g.damage,u(x,g.status,g.crit),E&&S.current<=0&&h(p,x,g.damage,g.status,g.crit),d(x,g.status)}}}else{const m=g.targetId!=null?i.getEntity(g.targetId):null;if(m&&m.has(o)&&!m.has(l)){const x=m.get(o),y=x.current>0;x.current-=g.damage,u(m,g.status,g.crit),y&&x.current<=0&&h(p,m,g.damage,g.status,g.crit),d(m,g.status)}}}function u(g,_,p){if(!g.has(r))return;const m=g.get(r);m.hitSeq++,m.hitCrit=p?1:0,m.hitElement=fc(_)}function d(g,_){if(!_)return;const p=g.has(r)?g.get(r).statusResistance:0,m=Math.max(0,_.factor*(1-p)),x=_.kind==="burn"?_.damagePerSecond:0;if(g.has(a)){const y=g.get(a);if(y.remaining>0&&y.kind===_.kind){y.factor=Math.max(y.factor,m),y.damagePerSecond=Math.max(y.damagePerSecond,x),y.remaining=Math.max(y.remaining,_.duration);return}}g.add(a,{kind:_.kind,factor:m,damagePerSecond:x,remaining:_.duration})}}function D0(i,t){const{Position:e,Velocity:n,Enemy:s,Health:r,Movable:o,Dead:a}=t;i.defineSystem((u,{dt:d,ctx:g})=>{if(g.waveActive){let _=!0;for(const p of g.waveGroups)if(p.spawned<p.count){for(p.timer+=d;p.timer>=p.spacing&&p.spawned<p.count;)p.timer-=p.spacing,h(g,p.defId,p.route),p.spawned++;p.spawned<p.count&&(_=!1)}_&&c()===0&&f(g)}},{});function c(){let u=0;for(const d of i.query(s,o))d.has(a)||u++;return u}function l(u,d){const g=d.chanceShort+d.chanceMid+d.chanceLong;if(g<=0)return"mid";let _=u.rng.next()*g;return(_-=d.chanceShort)<0?"short":(_-=d.chanceMid)<0?"mid":"long"}function h(u,d,g){const _=Go[d];if(!_)return;const p=Math.max(1,u.waveIndex),m=1+(p-1)*.16+Math.pow(Math.max(0,p-6),1.6)*.12,x=1+Math.min(.45,(p-1)*.018),y=Math.max(1,Math.round(_.reward*(1+(p-1)*.04)/(1+(p-1)*.02))),v=g??l(u,_),S=Ur(u.map)[v][0],E=i.createEntity();E.add(e,{x:u.tileCenterX[S],y:u.tileCenterY[S]}),E.add(n,{dx:0,dy:0}),E.add(r,{current:Math.round(_.health*m),max:Math.round(_.health*m)}),E.add(s,{defId:_.id,route:v,waypointIndex:0,reward:y,damage:_.damage,statusResistance:Math.min(.85,(_.statusResistance??0)+Math.max(0,p-8)*.015),speed:_.speed*x*.5,engagedNpcId:null,meleeTimer:0,hitSeq:0,hitElement:Ti.PHYSICAL,hitCrit:0}),E.add(o,null)}function f(u){u.waveActive=!1,u.betweenWaves=!0,u.waveGroups=[],u.onWaveCleared()}}function U0(i,t){const{Health:e,Enemy:n,Dead:s}=t;i.defineSystem((r,{ctx:o})=>{let a=!1;for(const c of r)c.get(e).current<=0&&(c.has(n)&&(o.gold+=c.get(n).reward,a=!0),c.add(s,null));a&&o.onGoldChange(o.gold)},{with:[e],without:[s]}),i.defineSystem(r=>{for(const o of r)o.delete()},{with:[s]})}function N0(i,t,e){T0(i,t,e),A0(i,t),C0(i,t,e),R0(i,t,e),I0(i,t),g0(i,t),L0(i,t),D0(i,t),U0(i,t)}function F0(){const i=d0(),t=f0(i);p0(i,t);const e=m0();return N0(i,t,e),{world:i,comps:t,blockers:e}}const pa=1/60,oh=8;let mc=null,Ao=null,Us=0,Co=0,Id=1,Sl=!1,Tr=0,gc=()=>{};function ah(i,t,e){Dd(),mc=i,Ao=t,gc=e,Us=0,Sl=!0,Co=performance.now(),Tr=requestAnimationFrame(Ld)}function Ld(i){if(!Sl||!mc||!Ao)return;if(Tr=requestAnimationFrame(Ld),Ao.lives<=0){Co=i,Us=0,gc();return}const t=Math.min(.25,Math.max(0,(i-Co)/1e3));Us+=t*Id,Co=i;let e=0;for(;Us>=pa&&e<oh;)mc.world.step(pa,Ao),Us-=pa,e++;e===oh&&(Us=0),gc()}function B0(i){Id=i}function Dd(){Sl=!1,Tr&&(cancelAnimationFrame(Tr),Tr=0)}/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const bl="170",O0=0,ch=1,z0=2,Ud=1,Nd=2,ii=3,Pi=0,un=1,nn=2,ci=0,zs=1,Je=2,Wo=3,lh=4,k0=5,Wi=100,H0=101,G0=102,V0=103,W0=104,X0=200,Y0=201,q0=202,$0=203,_c=204,vc=205,Z0=206,j0=207,K0=208,J0=209,Q0=210,tp=211,ep=212,np=213,ip=214,xc=0,Mc=1,yc=2,Ys=3,wc=4,Sc=5,bc=6,Ec=7,Fd=0,sp=1,rp=2,Ai=0,Bd=1,Od=2,zd=3,El=4,op=5,kd=6,Hd=7,Gd=300,qs=301,$s=302,Tc=303,Ac=304,ia=306,Rr=1e3,$i=1001,Cc=1002,Tn=1003,ap=1004,Hr=1005,Ln=1006,ma=1007,Zi=1008,fi=1009,Vd=1010,Wd=1011,Pr=1012,Tl=1013,ns=1014,Yn=1015,li=1016,Al=1017,Cl=1018,Zs=1020,Xd=35902,Yd=1021,qd=1022,Hn=1023,$d=1024,Zd=1025,ks=1026,js=1027,Rl=1028,Pl=1029,jd=1030,Il=1031,Ll=1033,Ro=33776,Po=33777,Io=33778,Lo=33779,Rc=35840,Pc=35841,Ic=35842,Lc=35843,Dc=36196,Uc=37492,Nc=37496,Fc=37808,Bc=37809,Oc=37810,zc=37811,kc=37812,Hc=37813,Gc=37814,Vc=37815,Wc=37816,Xc=37817,Yc=37818,qc=37819,$c=37820,Zc=37821,Do=36492,jc=36494,Kc=36495,Kd=36283,Jc=36284,Qc=36285,tl=36286,cp=3200,lp=3201,Jd=0,hp=1,si="",xn="srgb",er="srgb-linear",sa="linear",ve="srgb",us=7680,hh=519,up=512,dp=513,fp=514,Qd=515,pp=516,mp=517,gp=518,_p=519,uh=35044,sn=35048,dh="300 es",oi=2e3,Xo=2001;class nr{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;const n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;const s=this._listeners[t];if(s!==void 0){const r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;const n=this._listeners[t.type];if(n!==void 0){t.target=this;const s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}}const cn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],ga=Math.PI/180,el=180/Math.PI;function Nr(){const i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(cn[i&255]+cn[i>>8&255]+cn[i>>16&255]+cn[i>>24&255]+"-"+cn[t&255]+cn[t>>8&255]+"-"+cn[t>>16&15|64]+cn[t>>24&255]+"-"+cn[e&63|128]+cn[e>>8&255]+"-"+cn[e>>16&255]+cn[e>>24&255]+cn[n&255]+cn[n>>8&255]+cn[n>>16&255]+cn[n>>24&255]).toLowerCase()}function en(i,t,e){return Math.max(t,Math.min(e,i))}function vp(i,t){return(i%t+t)%t}function _a(i,t,e){return(1-e)*i+e*t}function hr(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function vn(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}class Yt{constructor(t=0,e=0){Yt.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(en(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class ne{constructor(t,e,n,s,r,o,a,c,l){ne.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l)}set(t,e,n,s,r,o,a,c,l){const h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=c,h[6]=n,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],h=n[4],f=n[7],u=n[2],d=n[5],g=n[8],_=s[0],p=s[3],m=s[6],x=s[1],y=s[4],v=s[7],M=s[2],S=s[5],E=s[8];return r[0]=o*_+a*x+c*M,r[3]=o*p+a*y+c*S,r[6]=o*m+a*v+c*E,r[1]=l*_+h*x+f*M,r[4]=l*p+h*y+f*S,r[7]=l*m+h*v+f*E,r[2]=u*_+d*x+g*M,r[5]=u*p+d*y+g*S,r[8]=u*m+d*v+g*E,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8];return e*o*h-e*a*l-n*r*h+n*a*c+s*r*l-s*o*c}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],f=h*o-a*l,u=a*c-h*r,d=l*r-o*c,g=e*f+n*u+s*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/g;return t[0]=f*_,t[1]=(s*l-h*n)*_,t[2]=(a*n-s*o)*_,t[3]=u*_,t[4]=(h*e-s*c)*_,t[5]=(s*r-a*e)*_,t[6]=d*_,t[7]=(n*c-l*e)*_,t[8]=(o*e-n*r)*_,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){const c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+t,-s*l,s*c,-s*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(va.makeScale(t,e)),this}rotate(t){return this.premultiply(va.makeRotation(-t)),this}translate(t,e){return this.premultiply(va.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const va=new ne;function tf(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Yo(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function xp(){const i=Yo("canvas");return i.style.display="block",i}const fh={};function yr(i){i in fh||(fh[i]=!0,console.warn(i))}function Mp(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function yp(i){const t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function wp(i){const t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const ce={enabled:!0,workingColorSpace:er,spaces:{},convert:function(i,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===ve&&(i.r=hi(i.r),i.g=hi(i.g),i.b=hi(i.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(i.applyMatrix3(this.spaces[t].toXYZ),i.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===ve&&(i.r=Hs(i.r),i.g=Hs(i.g),i.b=Hs(i.b))),i},fromWorkingColorSpace:function(i,t){return this.convert(i,this.workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===si?sa:this.spaces[i].transfer},getLuminanceCoefficients:function(i,t=this.workingColorSpace){return i.fromArray(this.spaces[t].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,t,e){return i.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function hi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Hs(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}const ph=[.64,.33,.3,.6,.15,.06],mh=[.2126,.7152,.0722],gh=[.3127,.329],_h=new ne().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),vh=new ne().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);ce.define({[er]:{primaries:ph,whitePoint:gh,transfer:sa,toXYZ:_h,fromXYZ:vh,luminanceCoefficients:mh,workingColorSpaceConfig:{unpackColorSpace:xn},outputColorSpaceConfig:{drawingBufferColorSpace:xn}},[xn]:{primaries:ph,whitePoint:gh,transfer:ve,toXYZ:_h,fromXYZ:vh,luminanceCoefficients:mh,outputColorSpaceConfig:{drawingBufferColorSpace:xn}}});let ds;class Sp{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{ds===void 0&&(ds=Yo("canvas")),ds.width=t.width,ds.height=t.height;const n=ds.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=ds}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=Yo("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=hi(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(hi(e[n]/255)*255):e[n]=hi(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let bp=0;class ef{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:bp++}),this.uuid=Nr(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(xa(s[o].image)):r.push(xa(s[o]))}else r=xa(s);n.url=r}return e||(t.images[this.uuid]=n),n}}function xa(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Sp.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Ep=0;class dn extends nr{constructor(t=dn.DEFAULT_IMAGE,e=dn.DEFAULT_MAPPING,n=$i,s=$i,r=Ln,o=Zi,a=Hn,c=fi,l=dn.DEFAULT_ANISOTROPY,h=si){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Ep++}),this.uuid=Nr(),this.name="",this.source=new ef(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new Yt(0,0),this.repeat=new Yt(1,1),this.center=new Yt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ne,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Gd)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Rr:t.x=t.x-Math.floor(t.x);break;case $i:t.x=t.x<0?0:1;break;case Cc:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Rr:t.y=t.y-Math.floor(t.y);break;case $i:t.y=t.y<0?0:1;break;case Cc:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}dn.DEFAULT_IMAGE=null;dn.DEFAULT_MAPPING=Gd;dn.DEFAULT_ANISOTROPY=1;class xe{constructor(t=0,e=0,n=0,s=1){xe.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r;const c=t.elements,l=c[0],h=c[4],f=c[8],u=c[1],d=c[5],g=c[9],_=c[2],p=c[6],m=c[10];if(Math.abs(h-u)<.01&&Math.abs(f-_)<.01&&Math.abs(g-p)<.01){if(Math.abs(h+u)<.1&&Math.abs(f+_)<.1&&Math.abs(g+p)<.1&&Math.abs(l+d+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const y=(l+1)/2,v=(d+1)/2,M=(m+1)/2,S=(h+u)/4,E=(f+_)/4,T=(g+p)/4;return y>v&&y>M?y<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(y),s=S/n,r=E/n):v>M?v<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),n=S/s,r=T/s):M<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(M),n=E/r,s=T/r),this.set(n,s,r,e),this}let x=Math.sqrt((p-g)*(p-g)+(f-_)*(f-_)+(u-h)*(u-h));return Math.abs(x)<.001&&(x=1),this.x=(p-g)/x,this.y=(f-_)/x,this.z=(u-h)/x,this.w=Math.acos((l+d+m-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Tp extends nr{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new xe(0,0,t,e),this.scissorTest=!1,this.viewport=new xe(0,0,t,e);const s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ln,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const r=new dn(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];const o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,s=t.textures.length;n<s;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;const e=Object.assign({},t.texture.image);return this.texture.source=new ef(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Gn extends Tp{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class nf extends dn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Tn,this.minFilter=Tn,this.wrapR=$i,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class Ap extends dn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Tn,this.minFilter=Tn,this.wrapR=$i,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class En{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let c=n[s+0],l=n[s+1],h=n[s+2],f=n[s+3];const u=r[o+0],d=r[o+1],g=r[o+2],_=r[o+3];if(a===0){t[e+0]=c,t[e+1]=l,t[e+2]=h,t[e+3]=f;return}if(a===1){t[e+0]=u,t[e+1]=d,t[e+2]=g,t[e+3]=_;return}if(f!==_||c!==u||l!==d||h!==g){let p=1-a;const m=c*u+l*d+h*g+f*_,x=m>=0?1:-1,y=1-m*m;if(y>Number.EPSILON){const M=Math.sqrt(y),S=Math.atan2(M,m*x);p=Math.sin(p*S)/M,a=Math.sin(a*S)/M}const v=a*x;if(c=c*p+u*v,l=l*p+d*v,h=h*p+g*v,f=f*p+_*v,p===1-a){const M=1/Math.sqrt(c*c+l*l+h*h+f*f);c*=M,l*=M,h*=M,f*=M}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=f}static multiplyQuaternionsFlat(t,e,n,s,r,o){const a=n[s],c=n[s+1],l=n[s+2],h=n[s+3],f=r[o],u=r[o+1],d=r[o+2],g=r[o+3];return t[e]=a*g+h*f+c*d-l*u,t[e+1]=c*g+h*u+l*f-a*d,t[e+2]=l*g+h*d+a*u-c*f,t[e+3]=h*g-a*f-c*u-l*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(s/2),f=a(r/2),u=c(n/2),d=c(s/2),g=c(r/2);switch(o){case"XYZ":this._x=u*h*f+l*d*g,this._y=l*d*f-u*h*g,this._z=l*h*g+u*d*f,this._w=l*h*f-u*d*g;break;case"YXZ":this._x=u*h*f+l*d*g,this._y=l*d*f-u*h*g,this._z=l*h*g-u*d*f,this._w=l*h*f+u*d*g;break;case"ZXY":this._x=u*h*f-l*d*g,this._y=l*d*f+u*h*g,this._z=l*h*g+u*d*f,this._w=l*h*f-u*d*g;break;case"ZYX":this._x=u*h*f-l*d*g,this._y=l*d*f+u*h*g,this._z=l*h*g-u*d*f,this._w=l*h*f+u*d*g;break;case"YZX":this._x=u*h*f+l*d*g,this._y=l*d*f+u*h*g,this._z=l*h*g-u*d*f,this._w=l*h*f-u*d*g;break;case"XZY":this._x=u*h*f-l*d*g,this._y=l*d*f-u*h*g,this._z=l*h*g+u*d*f,this._w=l*h*f+u*d*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],c=e[9],l=e[2],h=e[6],f=e[10],u=n+a+f;if(u>0){const d=.5/Math.sqrt(u+1);this._w=.25/d,this._x=(h-c)*d,this._y=(r-l)*d,this._z=(o-s)*d}else if(n>a&&n>f){const d=2*Math.sqrt(1+n-a-f);this._w=(h-c)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+l)/d}else if(a>f){const d=2*Math.sqrt(1+a-n-f);this._w=(r-l)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(c+h)/d}else{const d=2*Math.sqrt(1+f-n-a);this._w=(o-s)/d,this._x=(r+l)/d,this._y=(c+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(en(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,c=e._y,l=e._z,h=e._w;return this._x=n*h+o*a+s*l-r*c,this._y=s*h+o*c+r*a-n*l,this._z=r*h+o*l+n*c-s*a,this._w=o*h-n*a-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,s=this._y,r=this._z,o=this._w;let a=o*t._w+n*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;const c=1-a*a;if(c<=Number.EPSILON){const d=1-e;return this._w=d*o+e*this._w,this._x=d*n+e*this._x,this._y=d*s+e*this._y,this._z=d*r+e*this._z,this.normalize(),this}const l=Math.sqrt(c),h=Math.atan2(l,a),f=Math.sin((1-e)*h)/l,u=Math.sin(e*h)/l;return this._w=o*f+this._w*u,this._x=n*f+this._x*u,this._y=s*f+this._y*u,this._z=r*f+this._z*u,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class I{constructor(t=0,e=0,n=0){I.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(xh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(xh.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){const e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*s-a*n),h=2*(a*e-r*s),f=2*(r*n-o*e);return this.x=e+c*l+o*f-a*h,this.y=n+c*h+a*l-r*f,this.z=s+c*f+r*h-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Ma.copy(this).projectOnVector(t),this.sub(Ma)}reflect(t){return this.sub(Ma.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(en(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Ma=new I,xh=new En;class cs{constructor(t=new I(1/0,1/0,1/0),e=new I(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Bn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Bn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=Bn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Bn):Bn.fromBufferAttribute(r,o),Bn.applyMatrix4(t.matrixWorld),this.expandByPoint(Bn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Gr.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Gr.copy(n.boundingBox)),Gr.applyMatrix4(t.matrixWorld),this.union(Gr)}const s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Bn),Bn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(ur),Vr.subVectors(this.max,ur),fs.subVectors(t.a,ur),ps.subVectors(t.b,ur),ms.subVectors(t.c,ur),vi.subVectors(ps,fs),xi.subVectors(ms,ps),Ui.subVectors(fs,ms);let e=[0,-vi.z,vi.y,0,-xi.z,xi.y,0,-Ui.z,Ui.y,vi.z,0,-vi.x,xi.z,0,-xi.x,Ui.z,0,-Ui.x,-vi.y,vi.x,0,-xi.y,xi.x,0,-Ui.y,Ui.x,0];return!ya(e,fs,ps,ms,Vr)||(e=[1,0,0,0,1,0,0,0,1],!ya(e,fs,ps,ms,Vr))?!1:(Wr.crossVectors(vi,xi),e=[Wr.x,Wr.y,Wr.z],ya(e,fs,ps,ms,Vr))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Bn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Bn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Kn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Kn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Kn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Kn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Kn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Kn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Kn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Kn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Kn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const Kn=[new I,new I,new I,new I,new I,new I,new I,new I],Bn=new I,Gr=new cs,fs=new I,ps=new I,ms=new I,vi=new I,xi=new I,Ui=new I,ur=new I,Vr=new I,Wr=new I,Ni=new I;function ya(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Ni.fromArray(i,r);const a=s.x*Math.abs(Ni.x)+s.y*Math.abs(Ni.y)+s.z*Math.abs(Ni.z),c=t.dot(Ni),l=e.dot(Ni),h=n.dot(Ni);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}const Cp=new cs,dr=new I,wa=new I;class ir{constructor(t=new I,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):Cp.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;dr.subVectors(t,this.center);const e=dr.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(dr,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(wa.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(dr.copy(t.center).add(wa)),this.expandByPoint(dr.copy(t.center).sub(wa))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Jn=new I,Sa=new I,Xr=new I,Mi=new I,ba=new I,Yr=new I,Ea=new I;class sf{constructor(t=new I,e=new I(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Jn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=Jn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Jn.copy(this.origin).addScaledVector(this.direction,e),Jn.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Sa.copy(t).add(e).multiplyScalar(.5),Xr.copy(e).sub(t).normalize(),Mi.copy(this.origin).sub(Sa);const r=t.distanceTo(e)*.5,o=-this.direction.dot(Xr),a=Mi.dot(this.direction),c=-Mi.dot(Xr),l=Mi.lengthSq(),h=Math.abs(1-o*o);let f,u,d,g;if(h>0)if(f=o*c-a,u=o*a-c,g=r*h,f>=0)if(u>=-g)if(u<=g){const _=1/h;f*=_,u*=_,d=f*(f+o*u+2*a)+u*(o*f+u+2*c)+l}else u=r,f=Math.max(0,-(o*u+a)),d=-f*f+u*(u+2*c)+l;else u=-r,f=Math.max(0,-(o*u+a)),d=-f*f+u*(u+2*c)+l;else u<=-g?(f=Math.max(0,-(-o*r+a)),u=f>0?-r:Math.min(Math.max(-r,-c),r),d=-f*f+u*(u+2*c)+l):u<=g?(f=0,u=Math.min(Math.max(-r,-c),r),d=u*(u+2*c)+l):(f=Math.max(0,-(o*r+a)),u=f>0?r:Math.min(Math.max(-r,-c),r),d=-f*f+u*(u+2*c)+l);else u=o>0?-r:r,f=Math.max(0,-(o*u+a)),d=-f*f+u*(u+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(Sa).addScaledVector(Xr,u),d}intersectSphere(t,e){Jn.subVectors(t.center,this.origin);const n=Jn.dot(this.direction),s=Jn.dot(Jn)-n*n,r=t.radius*t.radius;if(s>r)return null;const o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,c;const l=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,u=this.origin;return l>=0?(n=(t.min.x-u.x)*l,s=(t.max.x-u.x)*l):(n=(t.max.x-u.x)*l,s=(t.min.x-u.x)*l),h>=0?(r=(t.min.y-u.y)*h,o=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,o=(t.min.y-u.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),f>=0?(a=(t.min.z-u.z)*f,c=(t.max.z-u.z)*f):(a=(t.max.z-u.z)*f,c=(t.min.z-u.z)*f),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Jn)!==null}intersectTriangle(t,e,n,s,r){ba.subVectors(e,t),Yr.subVectors(n,t),Ea.crossVectors(ba,Yr);let o=this.direction.dot(Ea),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Mi.subVectors(this.origin,t);const c=a*this.direction.dot(Yr.crossVectors(Mi,Yr));if(c<0)return null;const l=a*this.direction.dot(ba.cross(Mi));if(l<0||c+l>o)return null;const h=-a*Mi.dot(Ea);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class oe{constructor(t,e,n,s,r,o,a,c,l,h,f,u,d,g,_,p){oe.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l,h,f,u,d,g,_,p)}set(t,e,n,s,r,o,a,c,l,h,f,u,d,g,_,p){const m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=s,m[1]=r,m[5]=o,m[9]=a,m[13]=c,m[2]=l,m[6]=h,m[10]=f,m[14]=u,m[3]=d,m[7]=g,m[11]=_,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new oe().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,s=1/gs.setFromMatrixColumn(t,0).length(),r=1/gs.setFromMatrixColumn(t,1).length(),o=1/gs.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){const u=o*h,d=o*f,g=a*h,_=a*f;e[0]=c*h,e[4]=-c*f,e[8]=l,e[1]=d+g*l,e[5]=u-_*l,e[9]=-a*c,e[2]=_-u*l,e[6]=g+d*l,e[10]=o*c}else if(t.order==="YXZ"){const u=c*h,d=c*f,g=l*h,_=l*f;e[0]=u+_*a,e[4]=g*a-d,e[8]=o*l,e[1]=o*f,e[5]=o*h,e[9]=-a,e[2]=d*a-g,e[6]=_+u*a,e[10]=o*c}else if(t.order==="ZXY"){const u=c*h,d=c*f,g=l*h,_=l*f;e[0]=u-_*a,e[4]=-o*f,e[8]=g+d*a,e[1]=d+g*a,e[5]=o*h,e[9]=_-u*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){const u=o*h,d=o*f,g=a*h,_=a*f;e[0]=c*h,e[4]=g*l-d,e[8]=u*l+_,e[1]=c*f,e[5]=_*l+u,e[9]=d*l-g,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){const u=o*c,d=o*l,g=a*c,_=a*l;e[0]=c*h,e[4]=_-u*f,e[8]=g*f+d,e[1]=f,e[5]=o*h,e[9]=-a*h,e[2]=-l*h,e[6]=d*f+g,e[10]=u-_*f}else if(t.order==="XZY"){const u=o*c,d=o*l,g=a*c,_=a*l;e[0]=c*h,e[4]=-f,e[8]=l*h,e[1]=u*f+_,e[5]=o*h,e[9]=d*f-g,e[2]=g*f-d,e[6]=a*h,e[10]=_*f+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Rp,t,Pp)}lookAt(t,e,n){const s=this.elements;return yn.subVectors(t,e),yn.lengthSq()===0&&(yn.z=1),yn.normalize(),yi.crossVectors(n,yn),yi.lengthSq()===0&&(Math.abs(n.z)===1?yn.x+=1e-4:yn.z+=1e-4,yn.normalize(),yi.crossVectors(n,yn)),yi.normalize(),qr.crossVectors(yn,yi),s[0]=yi.x,s[4]=qr.x,s[8]=yn.x,s[1]=yi.y,s[5]=qr.y,s[9]=yn.y,s[2]=yi.z,s[6]=qr.z,s[10]=yn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],h=n[1],f=n[5],u=n[9],d=n[13],g=n[2],_=n[6],p=n[10],m=n[14],x=n[3],y=n[7],v=n[11],M=n[15],S=s[0],E=s[4],T=s[8],w=s[12],b=s[1],C=s[5],L=s[9],D=s[13],k=s[2],q=s[6],z=s[10],B=s[14],O=s[3],J=s[7],N=s[11],it=s[15];return r[0]=o*S+a*b+c*k+l*O,r[4]=o*E+a*C+c*q+l*J,r[8]=o*T+a*L+c*z+l*N,r[12]=o*w+a*D+c*B+l*it,r[1]=h*S+f*b+u*k+d*O,r[5]=h*E+f*C+u*q+d*J,r[9]=h*T+f*L+u*z+d*N,r[13]=h*w+f*D+u*B+d*it,r[2]=g*S+_*b+p*k+m*O,r[6]=g*E+_*C+p*q+m*J,r[10]=g*T+_*L+p*z+m*N,r[14]=g*w+_*D+p*B+m*it,r[3]=x*S+y*b+v*k+M*O,r[7]=x*E+y*C+v*q+M*J,r[11]=x*T+y*L+v*z+M*N,r[15]=x*w+y*D+v*B+M*it,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],c=t[9],l=t[13],h=t[2],f=t[6],u=t[10],d=t[14],g=t[3],_=t[7],p=t[11],m=t[15];return g*(+r*c*f-s*l*f-r*a*u+n*l*u+s*a*d-n*c*d)+_*(+e*c*d-e*l*u+r*o*u-s*o*d+s*l*h-r*c*h)+p*(+e*l*f-e*a*d-r*o*f+n*o*d+r*a*h-n*l*h)+m*(-s*a*h-e*c*f+e*a*u+s*o*f-n*o*u+n*c*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],f=t[9],u=t[10],d=t[11],g=t[12],_=t[13],p=t[14],m=t[15],x=f*p*l-_*u*l+_*c*d-a*p*d-f*c*m+a*u*m,y=g*u*l-h*p*l-g*c*d+o*p*d+h*c*m-o*u*m,v=h*_*l-g*f*l+g*a*d-o*_*d-h*a*m+o*f*m,M=g*f*c-h*_*c-g*a*u+o*_*u+h*a*p-o*f*p,S=e*x+n*y+s*v+r*M;if(S===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const E=1/S;return t[0]=x*E,t[1]=(_*u*r-f*p*r-_*s*d+n*p*d+f*s*m-n*u*m)*E,t[2]=(a*p*r-_*c*r+_*s*l-n*p*l-a*s*m+n*c*m)*E,t[3]=(f*c*r-a*u*r-f*s*l+n*u*l+a*s*d-n*c*d)*E,t[4]=y*E,t[5]=(h*p*r-g*u*r+g*s*d-e*p*d-h*s*m+e*u*m)*E,t[6]=(g*c*r-o*p*r-g*s*l+e*p*l+o*s*m-e*c*m)*E,t[7]=(o*u*r-h*c*r+h*s*l-e*u*l-o*s*d+e*c*d)*E,t[8]=v*E,t[9]=(g*f*r-h*_*r-g*n*d+e*_*d+h*n*m-e*f*m)*E,t[10]=(o*_*r-g*a*r+g*n*l-e*_*l-o*n*m+e*a*m)*E,t[11]=(h*a*r-o*f*r-h*n*l+e*f*l+o*n*d-e*a*d)*E,t[12]=M*E,t[13]=(h*_*s-g*f*s+g*n*u-e*_*u-h*n*p+e*f*p)*E,t[14]=(g*a*s-o*_*s-g*n*c+e*_*c+o*n*p-e*a*p)*E,t[15]=(o*f*s-h*a*s+h*n*c-e*f*c-o*n*u+e*a*u)*E,this}scale(t){const e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,c=t.z,l=r*o,h=r*a;return this.set(l*o+n,l*a-s*c,l*c+s*a,0,l*a+s*c,h*a+n,h*c-s*o,0,l*c-s*a,h*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){const s=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,l=r+r,h=o+o,f=a+a,u=r*l,d=r*h,g=r*f,_=o*h,p=o*f,m=a*f,x=c*l,y=c*h,v=c*f,M=n.x,S=n.y,E=n.z;return s[0]=(1-(_+m))*M,s[1]=(d+v)*M,s[2]=(g-y)*M,s[3]=0,s[4]=(d-v)*S,s[5]=(1-(u+m))*S,s[6]=(p+x)*S,s[7]=0,s[8]=(g+y)*E,s[9]=(p-x)*E,s[10]=(1-(u+_))*E,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){const s=this.elements;let r=gs.set(s[0],s[1],s[2]).length();const o=gs.set(s[4],s[5],s[6]).length(),a=gs.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],On.copy(this);const l=1/r,h=1/o,f=1/a;return On.elements[0]*=l,On.elements[1]*=l,On.elements[2]*=l,On.elements[4]*=h,On.elements[5]*=h,On.elements[6]*=h,On.elements[8]*=f,On.elements[9]*=f,On.elements[10]*=f,e.setFromRotationMatrix(On),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,s,r,o,a=oi){const c=this.elements,l=2*r/(e-t),h=2*r/(n-s),f=(e+t)/(e-t),u=(n+s)/(n-s);let d,g;if(a===oi)d=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===Xo)d=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=h,c[9]=u,c[13]=0,c[2]=0,c[6]=0,c[10]=d,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=oi){const c=this.elements,l=1/(e-t),h=1/(n-s),f=1/(o-r),u=(e+t)*l,d=(n+s)*h;let g,_;if(a===oi)g=(o+r)*f,_=-2*f;else if(a===Xo)g=r*f,_=-1*f;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-u,c[1]=0,c[5]=2*h,c[9]=0,c[13]=-d,c[2]=0,c[6]=0,c[10]=_,c[14]=-g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const gs=new I,On=new oe,Rp=new I(0,0,0),Pp=new I(1,1,1),yi=new I,qr=new I,yn=new I,Mh=new oe,yh=new En;class Cn{constructor(t=0,e=0,n=0,s=Cn.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const s=t.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],h=s[9],f=s[2],u=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(en(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(u,l),this._z=0);break;case"YXZ":this._x=Math.asin(-en(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(en(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-en(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(en(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-en(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Mh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Mh,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return yh.setFromEuler(this),this.setFromQuaternion(yh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Cn.DEFAULT_ORDER="XYZ";class rf{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let Ip=0;const wh=new I,_s=new En,Qn=new oe,$r=new I,fr=new I,Lp=new I,Dp=new En,Sh=new I(1,0,0),bh=new I(0,1,0),Eh=new I(0,0,1),Th={type:"added"},Up={type:"removed"},vs={type:"childadded",child:null},Ta={type:"childremoved",child:null};class Xe extends nr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Ip++}),this.uuid=Nr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Xe.DEFAULT_UP.clone();const t=new I,e=new Cn,n=new En,s=new I(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new oe},normalMatrix:{value:new ne}}),this.matrix=new oe,this.matrixWorld=new oe,this.matrixAutoUpdate=Xe.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Xe.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new rf,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return _s.setFromAxisAngle(t,e),this.quaternion.multiply(_s),this}rotateOnWorldAxis(t,e){return _s.setFromAxisAngle(t,e),this.quaternion.premultiply(_s),this}rotateX(t){return this.rotateOnAxis(Sh,t)}rotateY(t){return this.rotateOnAxis(bh,t)}rotateZ(t){return this.rotateOnAxis(Eh,t)}translateOnAxis(t,e){return wh.copy(t).applyQuaternion(this.quaternion),this.position.add(wh.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Sh,t)}translateY(t){return this.translateOnAxis(bh,t)}translateZ(t){return this.translateOnAxis(Eh,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Qn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?$r.copy(t):$r.set(t,e,n);const s=this.parent;this.updateWorldMatrix(!0,!1),fr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Qn.lookAt(fr,$r,this.up):Qn.lookAt($r,fr,this.up),this.quaternion.setFromRotationMatrix(Qn),s&&(Qn.extractRotation(s.matrixWorld),_s.setFromRotationMatrix(Qn),this.quaternion.premultiply(_s.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Th),vs.child=t,this.dispatchEvent(vs),vs.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Up),Ta.child=t,this.dispatchEvent(Ta),Ta.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Qn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Qn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Qn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Th),vs.child=t,this.dispatchEvent(vs),vs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){const o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(fr,t,Lp),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(fr,Dp,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){const f=c[l];r(t.shapes,f)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(t.materials,this.material[c]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){const c=this.animations[a];s.animations.push(r(t.animations,c))}}if(e){const a=o(t.geometries),c=o(t.materials),l=o(t.textures),h=o(t.images),f=o(t.shapes),u=o(t.skeletons),d=o(t.animations),g=o(t.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),f.length>0&&(n.shapes=f),u.length>0&&(n.skeletons=u),d.length>0&&(n.animations=d),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){const c=[];for(const l in a){const h=a[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const s=t.children[n];this.add(s.clone())}return this}}Xe.DEFAULT_UP=new I(0,1,0);Xe.DEFAULT_MATRIX_AUTO_UPDATE=!0;Xe.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const zn=new I,ti=new I,Aa=new I,ei=new I,xs=new I,Ms=new I,Ah=new I,Ca=new I,Ra=new I,Pa=new I,Ia=new xe,La=new xe,Da=new xe;class kn{constructor(t=new I,e=new I,n=new I){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),zn.subVectors(t,e),s.cross(zn);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){zn.subVectors(s,e),ti.subVectors(n,e),Aa.subVectors(t,e);const o=zn.dot(zn),a=zn.dot(ti),c=zn.dot(Aa),l=ti.dot(ti),h=ti.dot(Aa),f=o*l-a*a;if(f===0)return r.set(0,0,0),null;const u=1/f,d=(l*c-a*h)*u,g=(o*h-a*c)*u;return r.set(1-d-g,g,d)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,ei)===null?!1:ei.x>=0&&ei.y>=0&&ei.x+ei.y<=1}static getInterpolation(t,e,n,s,r,o,a,c){return this.getBarycoord(t,e,n,s,ei)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,ei.x),c.addScaledVector(o,ei.y),c.addScaledVector(a,ei.z),c)}static getInterpolatedAttribute(t,e,n,s,r,o){return Ia.setScalar(0),La.setScalar(0),Da.setScalar(0),Ia.fromBufferAttribute(t,e),La.fromBufferAttribute(t,n),Da.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Ia,r.x),o.addScaledVector(La,r.y),o.addScaledVector(Da,r.z),o}static isFrontFacing(t,e,n,s){return zn.subVectors(n,e),ti.subVectors(t,e),zn.cross(ti).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return zn.subVectors(this.c,this.b),ti.subVectors(this.a,this.b),zn.cross(ti).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return kn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return kn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return kn.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return kn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return kn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,s=this.b,r=this.c;let o,a;xs.subVectors(s,n),Ms.subVectors(r,n),Ca.subVectors(t,n);const c=xs.dot(Ca),l=Ms.dot(Ca);if(c<=0&&l<=0)return e.copy(n);Ra.subVectors(t,s);const h=xs.dot(Ra),f=Ms.dot(Ra);if(h>=0&&f<=h)return e.copy(s);const u=c*f-h*l;if(u<=0&&c>=0&&h<=0)return o=c/(c-h),e.copy(n).addScaledVector(xs,o);Pa.subVectors(t,r);const d=xs.dot(Pa),g=Ms.dot(Pa);if(g>=0&&d<=g)return e.copy(r);const _=d*l-c*g;if(_<=0&&l>=0&&g<=0)return a=l/(l-g),e.copy(n).addScaledVector(Ms,a);const p=h*g-d*f;if(p<=0&&f-h>=0&&d-g>=0)return Ah.subVectors(r,s),a=(f-h)/(f-h+(d-g)),e.copy(s).addScaledVector(Ah,a);const m=1/(p+_+u);return o=_*m,a=u*m,e.copy(n).addScaledVector(xs,o).addScaledVector(Ms,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const of={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},wi={h:0,s:0,l:0},Zr={h:0,s:0,l:0};function Ua(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}class H{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=xn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ce.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=ce.workingColorSpace){return this.r=t,this.g=e,this.b=n,ce.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=ce.workingColorSpace){if(t=vp(t,1),e=en(e,0,1),n=en(n,0,1),e===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=Ua(o,r,t+1/3),this.g=Ua(o,r,t),this.b=Ua(o,r,t-1/3)}return ce.toWorkingColorSpace(this,s),this}setStyle(t,e=xn){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=xn){const n=of[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=hi(t.r),this.g=hi(t.g),this.b=hi(t.b),this}copyLinearToSRGB(t){return this.r=Hs(t.r),this.g=Hs(t.g),this.b=Hs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=xn){return ce.fromWorkingColorSpace(ln.copy(this),t),Math.round(en(ln.r*255,0,255))*65536+Math.round(en(ln.g*255,0,255))*256+Math.round(en(ln.b*255,0,255))}getHexString(t=xn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ce.workingColorSpace){ce.fromWorkingColorSpace(ln.copy(this),e);const n=ln.r,s=ln.g,r=ln.b,o=Math.max(n,s,r),a=Math.min(n,s,r);let c,l;const h=(a+o)/2;if(a===o)c=0,l=0;else{const f=o-a;switch(l=h<=.5?f/(o+a):f/(2-o-a),o){case n:c=(s-r)/f+(s<r?6:0);break;case s:c=(r-n)/f+2;break;case r:c=(n-s)/f+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=ce.workingColorSpace){return ce.fromWorkingColorSpace(ln.copy(this),e),t.r=ln.r,t.g=ln.g,t.b=ln.b,t}getStyle(t=xn){ce.fromWorkingColorSpace(ln.copy(this),t);const e=ln.r,n=ln.g,s=ln.b;return t!==xn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(wi),this.setHSL(wi.h+t,wi.s+e,wi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(wi),t.getHSL(Zr);const n=_a(wi.h,Zr.h,e),s=_a(wi.s,Zr.s,e),r=_a(wi.l,Zr.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const ln=new H;H.NAMES=of;let Np=0;class sr extends nr{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Np++}),this.uuid=Nr(),this.name="",this.blending=zs,this.side=Pi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=_c,this.blendDst=vc,this.blendEquation=Wi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new H(0,0,0),this.blendAlpha=0,this.depthFunc=Ys,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=hh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=us,this.stencilZFail=us,this.stencilZPass=us,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==zs&&(n.blending=this.blending),this.side!==Pi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==_c&&(n.blendSrc=this.blendSrc),this.blendDst!==vc&&(n.blendDst=this.blendDst),this.blendEquation!==Wi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Ys&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==hh&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==us&&(n.stencilFail=this.stencilFail),this.stencilZFail!==us&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==us&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const o=[];for(const a in r){const c=r[a];delete c.metadata,o.push(c)}return o}if(e){const r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class Re extends sr{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new H(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Cn,this.combine=Fd,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const ze=new I,jr=new Yt;class Le{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=uh,this.updateRanges=[],this.gpuType=Yn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)jr.fromBufferAttribute(this,e),jr.applyMatrix3(t),this.setXY(e,jr.x,jr.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)ze.fromBufferAttribute(this,e),ze.applyMatrix3(t),this.setXYZ(e,ze.x,ze.y,ze.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)ze.fromBufferAttribute(this,e),ze.applyMatrix4(t),this.setXYZ(e,ze.x,ze.y,ze.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)ze.fromBufferAttribute(this,e),ze.applyNormalMatrix(t),this.setXYZ(e,ze.x,ze.y,ze.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)ze.fromBufferAttribute(this,e),ze.transformDirection(t),this.setXYZ(e,ze.x,ze.y,ze.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=hr(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=vn(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=hr(e,this.array)),e}setX(t,e){return this.normalized&&(e=vn(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=hr(e,this.array)),e}setY(t,e){return this.normalized&&(e=vn(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=hr(e,this.array)),e}setZ(t,e){return this.normalized&&(e=vn(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=hr(e,this.array)),e}setW(t,e){return this.normalized&&(e=vn(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=vn(e,this.array),n=vn(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=vn(e,this.array),n=vn(n,this.array),s=vn(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=vn(e,this.array),n=vn(n,this.array),s=vn(s,this.array),r=vn(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==uh&&(t.usage=this.usage),t}}class af extends Le{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class cf extends Le{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class ie extends Le{constructor(t,e,n){super(new Float32Array(t),e,n)}}let Fp=0;const Pn=new oe,Na=new Xe,ys=new I,wn=new cs,pr=new cs,Ze=new I;class Pe extends nr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Fp++}),this.uuid=Nr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(tf(t)?cf:af)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new ne().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Pn.makeRotationFromQuaternion(t),this.applyMatrix4(Pn),this}rotateX(t){return Pn.makeRotationX(t),this.applyMatrix4(Pn),this}rotateY(t){return Pn.makeRotationY(t),this.applyMatrix4(Pn),this}rotateZ(t){return Pn.makeRotationZ(t),this.applyMatrix4(Pn),this}translate(t,e,n){return Pn.makeTranslation(t,e,n),this.applyMatrix4(Pn),this}scale(t,e,n){return Pn.makeScale(t,e,n),this.applyMatrix4(Pn),this}lookAt(t){return Na.lookAt(t),Na.updateMatrix(),this.applyMatrix4(Na.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ys).negate(),this.translate(ys.x,ys.y,ys.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let s=0,r=t.length;s<r;s++){const o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new ie(n,3))}else{for(let n=0,s=e.count;n<s;n++){const r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new cs);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new I(-1/0,-1/0,-1/0),new I(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){const r=e[n];wn.setFromBufferAttribute(r),this.morphTargetsRelative?(Ze.addVectors(this.boundingBox.min,wn.min),this.boundingBox.expandByPoint(Ze),Ze.addVectors(this.boundingBox.max,wn.max),this.boundingBox.expandByPoint(Ze)):(this.boundingBox.expandByPoint(wn.min),this.boundingBox.expandByPoint(wn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ir);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new I,1/0);return}if(t){const n=this.boundingSphere.center;if(wn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){const a=e[r];pr.setFromBufferAttribute(a),this.morphTargetsRelative?(Ze.addVectors(wn.min,pr.min),wn.expandByPoint(Ze),Ze.addVectors(wn.max,pr.max),wn.expandByPoint(Ze)):(wn.expandByPoint(pr.min),wn.expandByPoint(pr.max))}wn.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)Ze.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Ze));if(e)for(let r=0,o=e.length;r<o;r++){const a=e[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)Ze.fromBufferAttribute(a,l),c&&(ys.fromBufferAttribute(t,l),Ze.add(ys)),s=Math.max(s,n.distanceToSquared(Ze))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Le(new Float32Array(4*n.count),4));const o=this.getAttribute("tangent"),a=[],c=[];for(let T=0;T<n.count;T++)a[T]=new I,c[T]=new I;const l=new I,h=new I,f=new I,u=new Yt,d=new Yt,g=new Yt,_=new I,p=new I;function m(T,w,b){l.fromBufferAttribute(n,T),h.fromBufferAttribute(n,w),f.fromBufferAttribute(n,b),u.fromBufferAttribute(r,T),d.fromBufferAttribute(r,w),g.fromBufferAttribute(r,b),h.sub(l),f.sub(l),d.sub(u),g.sub(u);const C=1/(d.x*g.y-g.x*d.y);isFinite(C)&&(_.copy(h).multiplyScalar(g.y).addScaledVector(f,-d.y).multiplyScalar(C),p.copy(f).multiplyScalar(d.x).addScaledVector(h,-g.x).multiplyScalar(C),a[T].add(_),a[w].add(_),a[b].add(_),c[T].add(p),c[w].add(p),c[b].add(p))}let x=this.groups;x.length===0&&(x=[{start:0,count:t.count}]);for(let T=0,w=x.length;T<w;++T){const b=x[T],C=b.start,L=b.count;for(let D=C,k=C+L;D<k;D+=3)m(t.getX(D+0),t.getX(D+1),t.getX(D+2))}const y=new I,v=new I,M=new I,S=new I;function E(T){M.fromBufferAttribute(s,T),S.copy(M);const w=a[T];y.copy(w),y.sub(M.multiplyScalar(M.dot(w))).normalize(),v.crossVectors(S,w);const C=v.dot(c[T])<0?-1:1;o.setXYZW(T,y.x,y.y,y.z,C)}for(let T=0,w=x.length;T<w;++T){const b=x[T],C=b.start,L=b.count;for(let D=C,k=C+L;D<k;D+=3)E(t.getX(D+0)),E(t.getX(D+1)),E(t.getX(D+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Le(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,d=n.count;u<d;u++)n.setXYZ(u,0,0,0);const s=new I,r=new I,o=new I,a=new I,c=new I,l=new I,h=new I,f=new I;if(t)for(let u=0,d=t.count;u<d;u+=3){const g=t.getX(u+0),_=t.getX(u+1),p=t.getX(u+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,_),o.fromBufferAttribute(e,p),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),a.fromBufferAttribute(n,g),c.fromBufferAttribute(n,_),l.fromBufferAttribute(n,p),a.add(h),c.add(h),l.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(_,c.x,c.y,c.z),n.setXYZ(p,l.x,l.y,l.z)}else for(let u=0,d=e.count;u<d;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),o.fromBufferAttribute(e,u+2),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Ze.fromBufferAttribute(t,e),Ze.normalize(),t.setXYZ(e,Ze.x,Ze.y,Ze.z)}toNonIndexed(){function t(a,c){const l=a.array,h=a.itemSize,f=a.normalized,u=new l.constructor(c.length*h);let d=0,g=0;for(let _=0,p=c.length;_<p;_++){a.isInterleavedBufferAttribute?d=c[_]*a.data.stride+a.offset:d=c[_]*h;for(let m=0;m<h;m++)u[g++]=l[d++]}return new Le(u,h,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new Pe,n=this.index.array,s=this.attributes;for(const a in s){const c=s[a],l=t(c,n);e.setAttribute(a,l)}const r=this.morphAttributes;for(const a in r){const c=[],l=r[a];for(let h=0,f=l.length;h<f;h++){const u=l[h],d=t(u,n);c.push(d)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,c=o.length;a<c;a++){const l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const c in n){const l=n[c];t.data.attributes[c]=l.toJSON(t.data)}const s={};let r=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],h=[];for(let f=0,u=l.length;f<u;f++){const d=l[f];h.push(d.toJSON(t.data))}h.length>0&&(s[c]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone(e));const s=t.attributes;for(const l in s){const h=s[l];this.setAttribute(l,h.clone(e))}const r=t.morphAttributes;for(const l in r){const h=[],f=r[l];for(let u=0,d=f.length;u<d;u++)h.push(f[u].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;const o=t.groups;for(let l=0,h=o.length;l<h;l++){const f=o[l];this.addGroup(f.start,f.count,f.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Ch=new oe,Fi=new sf,Kr=new ir,Rh=new I,Jr=new I,Qr=new I,to=new I,Fa=new I,eo=new I,Ph=new I,no=new I;class Lt extends Xe{constructor(t=new Pe,e=new Re){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){const n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);const a=this.morphTargetInfluences;if(r&&a){eo.set(0,0,0);for(let c=0,l=r.length;c<l;c++){const h=a[c],f=r[c];h!==0&&(Fa.fromBufferAttribute(f,t),o?eo.addScaledVector(Fa,h):eo.addScaledVector(Fa.sub(e),h))}e.add(eo)}return e}raycast(t,e){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Kr.copy(n.boundingSphere),Kr.applyMatrix4(r),Fi.copy(t.ray).recast(t.near),!(Kr.containsPoint(Fi.origin)===!1&&(Fi.intersectSphere(Kr,Rh)===null||Fi.origin.distanceToSquared(Rh)>(t.far-t.near)**2))&&(Ch.copy(r).invert(),Fi.copy(t.ray).applyMatrix4(Ch),!(n.boundingBox!==null&&Fi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Fi)))}_computeIntersections(t,e,n){let s;const r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,u=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,_=u.length;g<_;g++){const p=u[g],m=o[p.materialIndex],x=Math.max(p.start,d.start),y=Math.min(a.count,Math.min(p.start+p.count,d.start+d.count));for(let v=x,M=y;v<M;v+=3){const S=a.getX(v),E=a.getX(v+1),T=a.getX(v+2);s=io(this,m,t,n,l,h,f,S,E,T),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{const g=Math.max(0,d.start),_=Math.min(a.count,d.start+d.count);for(let p=g,m=_;p<m;p+=3){const x=a.getX(p),y=a.getX(p+1),v=a.getX(p+2);s=io(this,o,t,n,l,h,f,x,y,v),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,_=u.length;g<_;g++){const p=u[g],m=o[p.materialIndex],x=Math.max(p.start,d.start),y=Math.min(c.count,Math.min(p.start+p.count,d.start+d.count));for(let v=x,M=y;v<M;v+=3){const S=v,E=v+1,T=v+2;s=io(this,m,t,n,l,h,f,S,E,T),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{const g=Math.max(0,d.start),_=Math.min(c.count,d.start+d.count);for(let p=g,m=_;p<m;p+=3){const x=p,y=p+1,v=p+2;s=io(this,o,t,n,l,h,f,x,y,v),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}}}function Bp(i,t,e,n,s,r,o,a){let c;if(t.side===un?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,t.side===Pi,a),c===null)return null;no.copy(a),no.applyMatrix4(i.matrixWorld);const l=e.ray.origin.distanceTo(no);return l<e.near||l>e.far?null:{distance:l,point:no.clone(),object:i}}function io(i,t,e,n,s,r,o,a,c,l){i.getVertexPosition(a,Jr),i.getVertexPosition(c,Qr),i.getVertexPosition(l,to);const h=Bp(i,t,e,n,Jr,Qr,to,Ph);if(h){const f=new I;kn.getBarycoord(Ph,Jr,Qr,to,f),s&&(h.uv=kn.getInterpolatedAttribute(s,a,c,l,f,new Yt)),r&&(h.uv1=kn.getInterpolatedAttribute(r,a,c,l,f,new Yt)),o&&(h.normal=kn.getInterpolatedAttribute(o,a,c,l,f,new I),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const u={a,b:c,c:l,normal:new I,materialIndex:0};kn.getNormal(Jr,Qr,to,u.normal),h.face=u,h.barycoord=f}return h}class Kt extends Pe{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};const a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);const c=[],l=[],h=[],f=[];let u=0,d=0;g("z","y","x",-1,-1,n,e,t,o,r,0),g("z","y","x",1,-1,n,e,-t,o,r,1),g("x","z","y",1,1,t,n,e,s,o,2),g("x","z","y",1,-1,t,n,-e,s,o,3),g("x","y","z",1,-1,t,e,n,s,r,4),g("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new ie(l,3)),this.setAttribute("normal",new ie(h,3)),this.setAttribute("uv",new ie(f,2));function g(_,p,m,x,y,v,M,S,E,T,w){const b=v/E,C=M/T,L=v/2,D=M/2,k=S/2,q=E+1,z=T+1;let B=0,O=0;const J=new I;for(let N=0;N<z;N++){const it=N*C-D;for(let ct=0;ct<q;ct++){const ht=ct*b-L;J[_]=ht*x,J[p]=it*y,J[m]=k,l.push(J.x,J.y,J.z),J[_]=0,J[p]=0,J[m]=S>0?1:-1,h.push(J.x,J.y,J.z),f.push(ct/E),f.push(1-N/T),B+=1}}for(let N=0;N<T;N++)for(let it=0;it<E;it++){const ct=u+it+q*N,ht=u+it+q*(N+1),G=u+(it+1)+q*(N+1),nt=u+(it+1)+q*N;c.push(ct,ht,nt),c.push(ht,G,nt),O+=6}a.addGroup(d,O,w),d+=O,u+=B}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Kt(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function Ks(i){const t={};for(const e in i){t[e]={};for(const n in i[e]){const s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function fn(i){const t={};for(let e=0;e<i.length;e++){const n=Ks(i[e]);for(const s in n)t[s]=n[s]}return t}function Op(i){const t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function lf(i){const t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ce.workingColorSpace}const Ir={clone:Ks,merge:fn};var zp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,kp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Qe extends sr{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=zp,this.fragmentShader=kp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ks(t.uniforms),this.uniformsGroups=Op(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class hf extends Xe{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new oe,this.projectionMatrix=new oe,this.projectionMatrixInverse=new oe,this.coordinateSystem=oi}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Si=new I,Ih=new Yt,Lh=new Yt;class bn extends hf{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=el*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(ga*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return el*2*Math.atan(Math.tan(ga*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Si.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Si.x,Si.y).multiplyScalar(-t/Si.z),Si.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Si.x,Si.y).multiplyScalar(-t/Si.z)}getViewSize(t,e){return this.getViewBounds(t,Ih,Lh),e.subVectors(Lh,Ih)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(ga*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s;const o=this.view;if(this.view!==null&&this.view.enabled){const c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,e-=o.offsetY*n/l,s*=o.width/c,n*=o.height/l}const a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const ws=-90,Ss=1;class Hp extends Xe{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new bn(ws,Ss,t,e);s.layers=this.layers,this.add(s);const r=new bn(ws,Ss,t,e);r.layers=this.layers,this.add(r);const o=new bn(ws,Ss,t,e);o.layers=this.layers,this.add(o);const a=new bn(ws,Ss,t,e);a.layers=this.layers,this.add(a);const c=new bn(ws,Ss,t,e);c.layers=this.layers,this.add(c);const l=new bn(ws,Ss,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,c]=e;for(const l of e)this.remove(l);if(t===oi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===Xo)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,o,a,c,l,h]=this.children,f=t.getRenderTarget(),u=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,o),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,c),t.setRenderTarget(n,4,s),t.render(e,l),n.texture.generateMipmaps=_,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(f,u,d),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class uf extends dn{constructor(t,e,n,s,r,o,a,c,l,h){t=t!==void 0?t:[],e=e!==void 0?e:qs,super(t,e,n,s,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class Gp extends Gn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new uf(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:Ln}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new Kt(5,5,5),r=new Qe({name:"CubemapFromEquirect",uniforms:Ks(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:un,blending:ci});r.uniforms.tEquirect.value=e;const o=new Lt(s,r),a=e.minFilter;return e.minFilter===Zi&&(e.minFilter=Ln),new Hp(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,n,s){const r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}}const Ba=new I,Vp=new I,Wp=new ne;class Gi{constructor(t=new I(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const s=Ba.subVectors(n,e).cross(Vp.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(Ba),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||Wp.getNormalMatrix(t),s=this.coplanarPoint(Ba).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Bi=new ir,so=new I;class Dl{constructor(t=new Gi,e=new Gi,n=new Gi,s=new Gi,r=new Gi,o=new Gi){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=oi){const n=this.planes,s=t.elements,r=s[0],o=s[1],a=s[2],c=s[3],l=s[4],h=s[5],f=s[6],u=s[7],d=s[8],g=s[9],_=s[10],p=s[11],m=s[12],x=s[13],y=s[14],v=s[15];if(n[0].setComponents(c-r,u-l,p-d,v-m).normalize(),n[1].setComponents(c+r,u+l,p+d,v+m).normalize(),n[2].setComponents(c+o,u+h,p+g,v+x).normalize(),n[3].setComponents(c-o,u-h,p-g,v-x).normalize(),n[4].setComponents(c-a,u-f,p-_,v-y).normalize(),e===oi)n[5].setComponents(c+a,u+f,p+_,v+y).normalize();else if(e===Xo)n[5].setComponents(a,f,_,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Bi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Bi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Bi)}intersectsSprite(t){return Bi.center.set(0,0,0),Bi.radius=.7071067811865476,Bi.applyMatrix4(t.matrixWorld),this.intersectsSphere(Bi)}intersectsSphere(t){const e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const s=e[n];if(so.x=s.normal.x>0?t.max.x:t.min.x,so.y=s.normal.y>0?t.max.y:t.min.y,so.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(so)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function df(){let i=null,t=!1,e=null,n=null;function s(r,o){e(r,o),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Xp(i){const t=new WeakMap;function e(a,c){const l=a.array,h=a.usage,f=l.byteLength,u=i.createBuffer();i.bindBuffer(c,u),i.bufferData(c,l,h),a.onUploadCallback();let d;if(l instanceof Float32Array)d=i.FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)d=i.SHORT;else if(l instanceof Uint32Array)d=i.UNSIGNED_INT;else if(l instanceof Int32Array)d=i.INT;else if(l instanceof Int8Array)d=i.BYTE;else if(l instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:u,type:d,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:f}}function n(a,c,l){const h=c.array,f=c.updateRanges;if(i.bindBuffer(l,a),f.length===0)i.bufferSubData(l,0,h);else{f.sort((d,g)=>d.start-g.start);let u=0;for(let d=1;d<f.length;d++){const g=f[u],_=f[d];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++u,f[u]=_)}f.length=u+1;for(let d=0,g=f.length;d<g;d++){const _=f[d];i.bufferSubData(l,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);const c=t.get(a);c&&(i.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}class gn extends Pe{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};const r=t/2,o=e/2,a=Math.floor(n),c=Math.floor(s),l=a+1,h=c+1,f=t/a,u=e/c,d=[],g=[],_=[],p=[];for(let m=0;m<h;m++){const x=m*u-o;for(let y=0;y<l;y++){const v=y*f-r;g.push(v,-x,0),_.push(0,0,1),p.push(y/a),p.push(1-m/c)}}for(let m=0;m<c;m++)for(let x=0;x<a;x++){const y=x+l*m,v=x+l*(m+1),M=x+1+l*(m+1),S=x+1+l*m;d.push(y,v,S),d.push(v,M,S)}this.setIndex(d),this.setAttribute("position",new ie(g,3)),this.setAttribute("normal",new ie(_,3)),this.setAttribute("uv",new ie(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new gn(t.width,t.height,t.widthSegments,t.heightSegments)}}var Yp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,qp=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,$p=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Zp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,jp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Kp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Jp=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,Qp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,tm=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,em=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,nm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,im=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,sm=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,rm=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,om=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,am=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,cm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,lm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,hm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,um=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,dm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,fm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,pm=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,mm=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,gm=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,_m=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,vm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,xm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Mm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,ym=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,wm="gl_FragColor = linearToOutputTexel( gl_FragColor );",Sm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,bm=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,Em=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Tm=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,Am=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Cm=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Rm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Pm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Im=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Lm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Dm=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,Um=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Nm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Fm=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Bm=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,Om=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,zm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,km=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Hm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Gm=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Vm=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,Wm=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Xm=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Ym=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,qm=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,$m=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Zm=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,jm=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Km=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Jm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Qm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,tg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,eg=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,ng=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,ig=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,sg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,rg=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,og=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ag=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,cg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,lg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,hg=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,ug=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,dg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,fg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,pg=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,mg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,gg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,_g=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,vg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,xg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Mg=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,yg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,wg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Sg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,bg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Eg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Tg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Ag=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,Cg=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,Rg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,Pg=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,Ig=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Lg=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,Dg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Ug=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,Ng=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Fg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Bg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Og=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,zg=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,kg=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
		
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
		
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		
		#else
		
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,Hg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Gg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Vg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,Wg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Xg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Yg=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,qg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,$g=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Zg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,jg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Kg=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,Jg=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,Qg=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,t_=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,e_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,n_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,i_=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,s_=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,r_=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,o_=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,a_=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,c_=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,l_=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,h_=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,u_=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,d_=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,f_=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,p_=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,m_=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,g_=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,__=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,v_=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,x_=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,M_=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,y_=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,w_=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,S_=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,b_=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,re={alphahash_fragment:Yp,alphahash_pars_fragment:qp,alphamap_fragment:$p,alphamap_pars_fragment:Zp,alphatest_fragment:jp,alphatest_pars_fragment:Kp,aomap_fragment:Jp,aomap_pars_fragment:Qp,batching_pars_vertex:tm,batching_vertex:em,begin_vertex:nm,beginnormal_vertex:im,bsdfs:sm,iridescence_fragment:rm,bumpmap_pars_fragment:om,clipping_planes_fragment:am,clipping_planes_pars_fragment:cm,clipping_planes_pars_vertex:lm,clipping_planes_vertex:hm,color_fragment:um,color_pars_fragment:dm,color_pars_vertex:fm,color_vertex:pm,common:mm,cube_uv_reflection_fragment:gm,defaultnormal_vertex:_m,displacementmap_pars_vertex:vm,displacementmap_vertex:xm,emissivemap_fragment:Mm,emissivemap_pars_fragment:ym,colorspace_fragment:wm,colorspace_pars_fragment:Sm,envmap_fragment:bm,envmap_common_pars_fragment:Em,envmap_pars_fragment:Tm,envmap_pars_vertex:Am,envmap_physical_pars_fragment:Om,envmap_vertex:Cm,fog_vertex:Rm,fog_pars_vertex:Pm,fog_fragment:Im,fog_pars_fragment:Lm,gradientmap_pars_fragment:Dm,lightmap_pars_fragment:Um,lights_lambert_fragment:Nm,lights_lambert_pars_fragment:Fm,lights_pars_begin:Bm,lights_toon_fragment:zm,lights_toon_pars_fragment:km,lights_phong_fragment:Hm,lights_phong_pars_fragment:Gm,lights_physical_fragment:Vm,lights_physical_pars_fragment:Wm,lights_fragment_begin:Xm,lights_fragment_maps:Ym,lights_fragment_end:qm,logdepthbuf_fragment:$m,logdepthbuf_pars_fragment:Zm,logdepthbuf_pars_vertex:jm,logdepthbuf_vertex:Km,map_fragment:Jm,map_pars_fragment:Qm,map_particle_fragment:tg,map_particle_pars_fragment:eg,metalnessmap_fragment:ng,metalnessmap_pars_fragment:ig,morphinstance_vertex:sg,morphcolor_vertex:rg,morphnormal_vertex:og,morphtarget_pars_vertex:ag,morphtarget_vertex:cg,normal_fragment_begin:lg,normal_fragment_maps:hg,normal_pars_fragment:ug,normal_pars_vertex:dg,normal_vertex:fg,normalmap_pars_fragment:pg,clearcoat_normal_fragment_begin:mg,clearcoat_normal_fragment_maps:gg,clearcoat_pars_fragment:_g,iridescence_pars_fragment:vg,opaque_fragment:xg,packing:Mg,premultiplied_alpha_fragment:yg,project_vertex:wg,dithering_fragment:Sg,dithering_pars_fragment:bg,roughnessmap_fragment:Eg,roughnessmap_pars_fragment:Tg,shadowmap_pars_fragment:Ag,shadowmap_pars_vertex:Cg,shadowmap_vertex:Rg,shadowmask_pars_fragment:Pg,skinbase_vertex:Ig,skinning_pars_vertex:Lg,skinning_vertex:Dg,skinnormal_vertex:Ug,specularmap_fragment:Ng,specularmap_pars_fragment:Fg,tonemapping_fragment:Bg,tonemapping_pars_fragment:Og,transmission_fragment:zg,transmission_pars_fragment:kg,uv_pars_fragment:Hg,uv_pars_vertex:Gg,uv_vertex:Vg,worldpos_vertex:Wg,background_vert:Xg,background_frag:Yg,backgroundCube_vert:qg,backgroundCube_frag:$g,cube_vert:Zg,cube_frag:jg,depth_vert:Kg,depth_frag:Jg,distanceRGBA_vert:Qg,distanceRGBA_frag:t_,equirect_vert:e_,equirect_frag:n_,linedashed_vert:i_,linedashed_frag:s_,meshbasic_vert:r_,meshbasic_frag:o_,meshlambert_vert:a_,meshlambert_frag:c_,meshmatcap_vert:l_,meshmatcap_frag:h_,meshnormal_vert:u_,meshnormal_frag:d_,meshphong_vert:f_,meshphong_frag:p_,meshphysical_vert:m_,meshphysical_frag:g_,meshtoon_vert:__,meshtoon_frag:v_,points_vert:x_,points_frag:M_,shadow_vert:y_,shadow_frag:w_,sprite_vert:S_,sprite_frag:b_},bt={common:{diffuse:{value:new H(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ne},alphaMap:{value:null},alphaMapTransform:{value:new ne},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ne}},envmap:{envMap:{value:null},envMapRotation:{value:new ne},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ne}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ne}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ne},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ne},normalScale:{value:new Yt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ne},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ne}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ne}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ne}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new H(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new H(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ne},alphaTest:{value:0},uvTransform:{value:new ne}},sprite:{diffuse:{value:new H(16777215)},opacity:{value:1},center:{value:new Yt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ne},alphaMap:{value:null},alphaMapTransform:{value:new ne},alphaTest:{value:0}}},Xn={basic:{uniforms:fn([bt.common,bt.specularmap,bt.envmap,bt.aomap,bt.lightmap,bt.fog]),vertexShader:re.meshbasic_vert,fragmentShader:re.meshbasic_frag},lambert:{uniforms:fn([bt.common,bt.specularmap,bt.envmap,bt.aomap,bt.lightmap,bt.emissivemap,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.fog,bt.lights,{emissive:{value:new H(0)}}]),vertexShader:re.meshlambert_vert,fragmentShader:re.meshlambert_frag},phong:{uniforms:fn([bt.common,bt.specularmap,bt.envmap,bt.aomap,bt.lightmap,bt.emissivemap,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.fog,bt.lights,{emissive:{value:new H(0)},specular:{value:new H(1118481)},shininess:{value:30}}]),vertexShader:re.meshphong_vert,fragmentShader:re.meshphong_frag},standard:{uniforms:fn([bt.common,bt.envmap,bt.aomap,bt.lightmap,bt.emissivemap,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.roughnessmap,bt.metalnessmap,bt.fog,bt.lights,{emissive:{value:new H(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:re.meshphysical_vert,fragmentShader:re.meshphysical_frag},toon:{uniforms:fn([bt.common,bt.aomap,bt.lightmap,bt.emissivemap,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.gradientmap,bt.fog,bt.lights,{emissive:{value:new H(0)}}]),vertexShader:re.meshtoon_vert,fragmentShader:re.meshtoon_frag},matcap:{uniforms:fn([bt.common,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.fog,{matcap:{value:null}}]),vertexShader:re.meshmatcap_vert,fragmentShader:re.meshmatcap_frag},points:{uniforms:fn([bt.points,bt.fog]),vertexShader:re.points_vert,fragmentShader:re.points_frag},dashed:{uniforms:fn([bt.common,bt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:re.linedashed_vert,fragmentShader:re.linedashed_frag},depth:{uniforms:fn([bt.common,bt.displacementmap]),vertexShader:re.depth_vert,fragmentShader:re.depth_frag},normal:{uniforms:fn([bt.common,bt.bumpmap,bt.normalmap,bt.displacementmap,{opacity:{value:1}}]),vertexShader:re.meshnormal_vert,fragmentShader:re.meshnormal_frag},sprite:{uniforms:fn([bt.sprite,bt.fog]),vertexShader:re.sprite_vert,fragmentShader:re.sprite_frag},background:{uniforms:{uvTransform:{value:new ne},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:re.background_vert,fragmentShader:re.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ne}},vertexShader:re.backgroundCube_vert,fragmentShader:re.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:re.cube_vert,fragmentShader:re.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:re.equirect_vert,fragmentShader:re.equirect_frag},distanceRGBA:{uniforms:fn([bt.common,bt.displacementmap,{referencePosition:{value:new I},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:re.distanceRGBA_vert,fragmentShader:re.distanceRGBA_frag},shadow:{uniforms:fn([bt.lights,bt.fog,{color:{value:new H(0)},opacity:{value:1}}]),vertexShader:re.shadow_vert,fragmentShader:re.shadow_frag}};Xn.physical={uniforms:fn([Xn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ne},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ne},clearcoatNormalScale:{value:new Yt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ne},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ne},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ne},sheen:{value:0},sheenColor:{value:new H(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ne},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ne},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ne},transmissionSamplerSize:{value:new Yt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ne},attenuationDistance:{value:0},attenuationColor:{value:new H(0)},specularColor:{value:new H(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ne},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ne},anisotropyVector:{value:new Yt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ne}}]),vertexShader:re.meshphysical_vert,fragmentShader:re.meshphysical_frag};const ro={r:0,b:0,g:0},Oi=new Cn,E_=new oe;function T_(i,t,e,n,s,r,o){const a=new H(0);let c=r===!0?0:1,l,h,f=null,u=0,d=null;function g(x){let y=x.isScene===!0?x.background:null;return y&&y.isTexture&&(y=(x.backgroundBlurriness>0?e:t).get(y)),y}function _(x){let y=!1;const v=g(x);v===null?m(a,c):v&&v.isColor&&(m(v,1),y=!0);const M=i.xr.getEnvironmentBlendMode();M==="additive"?n.buffers.color.setClear(0,0,0,1,o):M==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||y)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function p(x,y){const v=g(y);v&&(v.isCubeTexture||v.mapping===ia)?(h===void 0&&(h=new Lt(new Kt(1,1,1),new Qe({name:"BackgroundCubeMaterial",uniforms:Ks(Xn.backgroundCube.uniforms),vertexShader:Xn.backgroundCube.vertexShader,fragmentShader:Xn.backgroundCube.fragmentShader,side:un,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(M,S,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Oi.copy(y.backgroundRotation),Oi.x*=-1,Oi.y*=-1,Oi.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(Oi.y*=-1,Oi.z*=-1),h.material.uniforms.envMap.value=v,h.material.uniforms.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(E_.makeRotationFromEuler(Oi)),h.material.toneMapped=ce.getTransfer(v.colorSpace)!==ve,(f!==v||u!==v.version||d!==i.toneMapping)&&(h.material.needsUpdate=!0,f=v,u=v.version,d=i.toneMapping),h.layers.enableAll(),x.unshift(h,h.geometry,h.material,0,0,null)):v&&v.isTexture&&(l===void 0&&(l=new Lt(new gn(2,2),new Qe({name:"BackgroundMaterial",uniforms:Ks(Xn.background.uniforms),vertexShader:Xn.background.vertexShader,fragmentShader:Xn.background.fragmentShader,side:Pi,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=v,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.toneMapped=ce.getTransfer(v.colorSpace)!==ve,v.matrixAutoUpdate===!0&&v.updateMatrix(),l.material.uniforms.uvTransform.value.copy(v.matrix),(f!==v||u!==v.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,f=v,u=v.version,d=i.toneMapping),l.layers.enableAll(),x.unshift(l,l.geometry,l.material,0,0,null))}function m(x,y){x.getRGB(ro,lf(i)),n.buffers.color.setClear(ro.r,ro.g,ro.b,y,o)}return{getClearColor:function(){return a},setClearColor:function(x,y=1){a.set(x),c=y,m(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(x){c=x,m(a,c)},render:_,addToRenderList:p}}function A_(i,t){const e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null);let r=s,o=!1;function a(b,C,L,D,k){let q=!1;const z=f(D,L,C);r!==z&&(r=z,l(r.object)),q=d(b,D,L,k),q&&g(b,D,L,k),k!==null&&t.update(k,i.ELEMENT_ARRAY_BUFFER),(q||o)&&(o=!1,v(b,C,L,D),k!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(k).buffer))}function c(){return i.createVertexArray()}function l(b){return i.bindVertexArray(b)}function h(b){return i.deleteVertexArray(b)}function f(b,C,L){const D=L.wireframe===!0;let k=n[b.id];k===void 0&&(k={},n[b.id]=k);let q=k[C.id];q===void 0&&(q={},k[C.id]=q);let z=q[D];return z===void 0&&(z=u(c()),q[D]=z),z}function u(b){const C=[],L=[],D=[];for(let k=0;k<e;k++)C[k]=0,L[k]=0,D[k]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:L,attributeDivisors:D,object:b,attributes:{},index:null}}function d(b,C,L,D){const k=r.attributes,q=C.attributes;let z=0;const B=L.getAttributes();for(const O in B)if(B[O].location>=0){const N=k[O];let it=q[O];if(it===void 0&&(O==="instanceMatrix"&&b.instanceMatrix&&(it=b.instanceMatrix),O==="instanceColor"&&b.instanceColor&&(it=b.instanceColor)),N===void 0||N.attribute!==it||it&&N.data!==it.data)return!0;z++}return r.attributesNum!==z||r.index!==D}function g(b,C,L,D){const k={},q=C.attributes;let z=0;const B=L.getAttributes();for(const O in B)if(B[O].location>=0){let N=q[O];N===void 0&&(O==="instanceMatrix"&&b.instanceMatrix&&(N=b.instanceMatrix),O==="instanceColor"&&b.instanceColor&&(N=b.instanceColor));const it={};it.attribute=N,N&&N.data&&(it.data=N.data),k[O]=it,z++}r.attributes=k,r.attributesNum=z,r.index=D}function _(){const b=r.newAttributes;for(let C=0,L=b.length;C<L;C++)b[C]=0}function p(b){m(b,0)}function m(b,C){const L=r.newAttributes,D=r.enabledAttributes,k=r.attributeDivisors;L[b]=1,D[b]===0&&(i.enableVertexAttribArray(b),D[b]=1),k[b]!==C&&(i.vertexAttribDivisor(b,C),k[b]=C)}function x(){const b=r.newAttributes,C=r.enabledAttributes;for(let L=0,D=C.length;L<D;L++)C[L]!==b[L]&&(i.disableVertexAttribArray(L),C[L]=0)}function y(b,C,L,D,k,q,z){z===!0?i.vertexAttribIPointer(b,C,L,k,q):i.vertexAttribPointer(b,C,L,D,k,q)}function v(b,C,L,D){_();const k=D.attributes,q=L.getAttributes(),z=C.defaultAttributeValues;for(const B in q){const O=q[B];if(O.location>=0){let J=k[B];if(J===void 0&&(B==="instanceMatrix"&&b.instanceMatrix&&(J=b.instanceMatrix),B==="instanceColor"&&b.instanceColor&&(J=b.instanceColor)),J!==void 0){const N=J.normalized,it=J.itemSize,ct=t.get(J);if(ct===void 0)continue;const ht=ct.buffer,G=ct.type,nt=ct.bytesPerElement,mt=G===i.INT||G===i.UNSIGNED_INT||J.gpuType===Tl;if(J.isInterleavedBufferAttribute){const dt=J.data,ut=dt.stride,Mt=J.offset;if(dt.isInstancedInterleavedBuffer){for(let K=0;K<O.locationSize;K++)m(O.location+K,dt.meshPerAttribute);b.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=dt.meshPerAttribute*dt.count)}else for(let K=0;K<O.locationSize;K++)p(O.location+K);i.bindBuffer(i.ARRAY_BUFFER,ht);for(let K=0;K<O.locationSize;K++)y(O.location+K,it/O.locationSize,G,N,ut*nt,(Mt+it/O.locationSize*K)*nt,mt)}else{if(J.isInstancedBufferAttribute){for(let dt=0;dt<O.locationSize;dt++)m(O.location+dt,J.meshPerAttribute);b.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=J.meshPerAttribute*J.count)}else for(let dt=0;dt<O.locationSize;dt++)p(O.location+dt);i.bindBuffer(i.ARRAY_BUFFER,ht);for(let dt=0;dt<O.locationSize;dt++)y(O.location+dt,it/O.locationSize,G,N,it*nt,it/O.locationSize*dt*nt,mt)}}else if(z!==void 0){const N=z[B];if(N!==void 0)switch(N.length){case 2:i.vertexAttrib2fv(O.location,N);break;case 3:i.vertexAttrib3fv(O.location,N);break;case 4:i.vertexAttrib4fv(O.location,N);break;default:i.vertexAttrib1fv(O.location,N)}}}}x()}function M(){T();for(const b in n){const C=n[b];for(const L in C){const D=C[L];for(const k in D)h(D[k].object),delete D[k];delete C[L]}delete n[b]}}function S(b){if(n[b.id]===void 0)return;const C=n[b.id];for(const L in C){const D=C[L];for(const k in D)h(D[k].object),delete D[k];delete C[L]}delete n[b.id]}function E(b){for(const C in n){const L=n[C];if(L[b.id]===void 0)continue;const D=L[b.id];for(const k in D)h(D[k].object),delete D[k];delete L[b.id]}}function T(){w(),o=!0,r!==s&&(r=s,l(r.object))}function w(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:T,resetDefaultState:w,dispose:M,releaseStatesOfGeometry:S,releaseStatesOfProgram:E,initAttributes:_,enableAttribute:p,disableUnusedAttributes:x}}function C_(i,t,e){let n;function s(l){n=l}function r(l,h){i.drawArrays(n,l,h),e.update(h,n,1)}function o(l,h,f){f!==0&&(i.drawArraysInstanced(n,l,h,f),e.update(h,n,f))}function a(l,h,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,f);let d=0;for(let g=0;g<f;g++)d+=h[g];e.update(d,n,1)}function c(l,h,f,u){if(f===0)return;const d=t.get("WEBGL_multi_draw");if(d===null)for(let g=0;g<l.length;g++)o(l[g],h[g],u[g]);else{d.multiDrawArraysInstancedWEBGL(n,l,0,h,0,u,0,f);let g=0;for(let _=0;_<f;_++)g+=h[_]*u[_];e.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function R_(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const E=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(E.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(E){return!(E!==Hn&&n.convert(E)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(E){const T=E===li&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(E!==fi&&n.convert(E)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&E!==Yn&&!T)}function c(E){if(E==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";E="mediump"}return E==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp";const h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);const f=e.logarithmicDepthBuffer===!0,u=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),x=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),y=i.getParameter(i.MAX_VARYING_VECTORS),v=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),M=g>0,S=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:f,reverseDepthBuffer:u,maxTextures:d,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:x,maxVaryings:y,maxFragmentUniforms:v,vertexTextures:M,maxSamples:S}}function P_(i){const t=this;let e=null,n=0,s=!1,r=!1;const o=new Gi,a=new ne,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){const d=f.length!==0||u||n!==0||s;return s=u,n=f.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,u){e=h(f,u,0)},this.setState=function(f,u,d){const g=f.clippingPlanes,_=f.clipIntersection,p=f.clipShadows,m=i.get(f);if(!s||g===null||g.length===0||r&&!p)r?h(null):l();else{const x=r?0:n,y=x*4;let v=m.clippingState||null;c.value=v,v=h(g,u,y,d);for(let M=0;M!==y;++M)v[M]=e[M];m.clippingState=v,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=x}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(f,u,d,g){const _=f!==null?f.length:0;let p=null;if(_!==0){if(p=c.value,g!==!0||p===null){const m=d+_*4,x=u.matrixWorldInverse;a.getNormalMatrix(x),(p===null||p.length<m)&&(p=new Float32Array(m));for(let y=0,v=d;y!==_;++y,v+=4)o.copy(f[y]).applyMatrix4(x,a),o.normal.toArray(p,v),p[v+3]=o.constant}c.value=p,c.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,p}}function I_(i){let t=new WeakMap;function e(o,a){return a===Tc?o.mapping=qs:a===Ac&&(o.mapping=$s),o}function n(o){if(o&&o.isTexture){const a=o.mapping;if(a===Tc||a===Ac)if(t.has(o)){const c=t.get(o).texture;return e(c,o.mapping)}else{const c=o.image;if(c&&c.height>0){const l=new Gp(c.height);return l.fromEquirectangularTexture(i,o),t.set(o,l),o.addEventListener("dispose",s),e(l.texture,o.mapping)}else return null}}return o}function s(o){const a=o.target;a.removeEventListener("dispose",s);const c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}class Ul extends hf{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-t,o=n+t,a=s+e,c=s-e;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}const Ns=4,Dh=[.125,.215,.35,.446,.526,.582],Xi=20,Oa=new Ul,Uh=new H;let za=null,ka=0,Ha=0,Ga=!1;const Vi=(1+Math.sqrt(5))/2,bs=1/Vi,Nh=[new I(-Vi,bs,0),new I(Vi,bs,0),new I(-bs,0,Vi),new I(bs,0,Vi),new I(0,Vi,-bs),new I(0,Vi,bs),new I(-1,1,-1),new I(1,1,-1),new I(-1,1,1),new I(1,1,1)];class nl{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){za=this._renderer.getRenderTarget(),ka=this._renderer.getActiveCubeFace(),Ha=this._renderer.getActiveMipmapLevel(),Ga=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Oh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Bh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(za,ka,Ha),this._renderer.xr.enabled=Ga,t.scissorTest=!1,oo(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===qs||t.mapping===$s?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),za=this._renderer.getRenderTarget(),ka=this._renderer.getActiveCubeFace(),Ha=this._renderer.getActiveMipmapLevel(),Ga=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Ln,minFilter:Ln,generateMipmaps:!1,type:li,format:Hn,colorSpace:er,depthBuffer:!1},s=Fh(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Fh(t,e,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=L_(r)),this._blurMaterial=D_(r,t,e)}return s}_compileMaterial(t){const e=new Lt(this._lodPlanes[0],t);this._renderer.compile(e,Oa)}_sceneToCubeUV(t,e,n,s){const a=new bn(90,1,e,n),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],h=this._renderer,f=h.autoClear,u=h.toneMapping;h.getClearColor(Uh),h.toneMapping=Ai,h.autoClear=!1;const d=new Re({name:"PMREM.Background",side:un,depthWrite:!1,depthTest:!1}),g=new Lt(new Kt,d);let _=!1;const p=t.background;p?p.isColor&&(d.color.copy(p),t.background=null,_=!0):(d.color.copy(Uh),_=!0);for(let m=0;m<6;m++){const x=m%3;x===0?(a.up.set(0,c[m],0),a.lookAt(l[m],0,0)):x===1?(a.up.set(0,0,c[m]),a.lookAt(0,l[m],0)):(a.up.set(0,c[m],0),a.lookAt(0,0,l[m]));const y=this._cubeSize;oo(s,x*y,m>2?y:0,y,y),h.setRenderTarget(s),_&&h.render(g,a),h.render(t,a)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=u,h.autoClear=f,t.background=p}_textureToCubeUV(t,e){const n=this._renderer,s=t.mapping===qs||t.mapping===$s;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Oh()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Bh());const r=s?this._cubemapMaterial:this._equirectMaterial,o=new Lt(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;const c=this._cubeSize;oo(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(o,Oa)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const s=this._lodPlanes.length;for(let r=1;r<s;r++){const o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Nh[(s-r-1)%Nh.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,s,r){const o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,s,"latitudinal",r),this._halfBlur(o,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,o,a){const c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,f=new Lt(this._lodPlanes[s],l),u=l.uniforms,d=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*Xi-1),_=r/g,p=isFinite(r)?1+Math.floor(h*_):Xi;p>Xi&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${Xi}`);const m=[];let x=0;for(let E=0;E<Xi;++E){const T=E/_,w=Math.exp(-T*T/2);m.push(w),E===0?x+=w:E<p&&(x+=2*w)}for(let E=0;E<m.length;E++)m[E]=m[E]/x;u.envMap.value=t.texture,u.samples.value=p,u.weights.value=m,u.latitudinal.value=o==="latitudinal",a&&(u.poleAxis.value=a);const{_lodMax:y}=this;u.dTheta.value=g,u.mipInt.value=y-n;const v=this._sizeLods[s],M=3*v*(s>y-Ns?s-y+Ns:0),S=4*(this._cubeSize-v);oo(e,M,S,3*v,2*v),c.setRenderTarget(e),c.render(f,Oa)}}function L_(i){const t=[],e=[],n=[];let s=i;const r=i-Ns+1+Dh.length;for(let o=0;o<r;o++){const a=Math.pow(2,s);e.push(a);let c=1/a;o>i-Ns?c=Dh[o-i+Ns-1]:o===0&&(c=0),n.push(c);const l=1/(a-2),h=-l,f=1+l,u=[h,h,f,h,f,f,h,h,f,f,h,f],d=6,g=6,_=3,p=2,m=1,x=new Float32Array(_*g*d),y=new Float32Array(p*g*d),v=new Float32Array(m*g*d);for(let S=0;S<d;S++){const E=S%3*2/3-1,T=S>2?0:-1,w=[E,T,0,E+2/3,T,0,E+2/3,T+1,0,E,T,0,E+2/3,T+1,0,E,T+1,0];x.set(w,_*g*S),y.set(u,p*g*S);const b=[S,S,S,S,S,S];v.set(b,m*g*S)}const M=new Pe;M.setAttribute("position",new Le(x,_)),M.setAttribute("uv",new Le(y,p)),M.setAttribute("faceIndex",new Le(v,m)),t.push(M),s>Ns&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Fh(i,t,e){const n=new Gn(i,t,e);return n.texture.mapping=ia,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function oo(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function D_(i,t,e){const n=new Float32Array(Xi),s=new I(0,1,0);return new Qe({name:"SphericalGaussianBlur",defines:{n:Xi,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Nl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:ci,depthTest:!1,depthWrite:!1})}function Bh(){return new Qe({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Nl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:ci,depthTest:!1,depthWrite:!1})}function Oh(){return new Qe({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Nl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ci,depthTest:!1,depthWrite:!1})}function Nl(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function U_(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){const c=a.mapping,l=c===Tc||c===Ac,h=c===qs||c===$s;if(l||h){let f=t.get(a);const u=f!==void 0?f.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==u)return e===null&&(e=new nl(i)),f=l?e.fromEquirectangular(a,f):e.fromCubemap(a,f),f.texture.pmremVersion=a.pmremVersion,t.set(a,f),f.texture;if(f!==void 0)return f.texture;{const d=a.image;return l&&d&&d.height>0||h&&d&&s(d)?(e===null&&(e=new nl(i)),f=l?e.fromEquirectangular(a):e.fromCubemap(a),f.texture.pmremVersion=a.pmremVersion,t.set(a,f),a.addEventListener("dispose",r),f.texture):null}}}return a}function s(a){let c=0;const l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function r(a){const c=a.target;c.removeEventListener("dispose",r);const l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function N_(i){const t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const s=e(n);return s===null&&yr("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function F_(i,t,e,n){const s={},r=new WeakMap;function o(f){const u=f.target;u.index!==null&&t.remove(u.index);for(const g in u.attributes)t.remove(u.attributes[g]);for(const g in u.morphAttributes){const _=u.morphAttributes[g];for(let p=0,m=_.length;p<m;p++)t.remove(_[p])}u.removeEventListener("dispose",o),delete s[u.id];const d=r.get(u);d&&(t.remove(d),r.delete(u)),n.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,e.memory.geometries--}function a(f,u){return s[u.id]===!0||(u.addEventListener("dispose",o),s[u.id]=!0,e.memory.geometries++),u}function c(f){const u=f.attributes;for(const g in u)t.update(u[g],i.ARRAY_BUFFER);const d=f.morphAttributes;for(const g in d){const _=d[g];for(let p=0,m=_.length;p<m;p++)t.update(_[p],i.ARRAY_BUFFER)}}function l(f){const u=[],d=f.index,g=f.attributes.position;let _=0;if(d!==null){const x=d.array;_=d.version;for(let y=0,v=x.length;y<v;y+=3){const M=x[y+0],S=x[y+1],E=x[y+2];u.push(M,S,S,E,E,M)}}else if(g!==void 0){const x=g.array;_=g.version;for(let y=0,v=x.length/3-1;y<v;y+=3){const M=y+0,S=y+1,E=y+2;u.push(M,S,S,E,E,M)}}else return;const p=new(tf(u)?cf:af)(u,1);p.version=_;const m=r.get(f);m&&t.remove(m),r.set(f,p)}function h(f){const u=r.get(f);if(u){const d=f.index;d!==null&&u.version<d.version&&l(f)}else l(f);return r.get(f)}return{get:a,update:c,getWireframeAttribute:h}}function B_(i,t,e){let n;function s(u){n=u}let r,o;function a(u){r=u.type,o=u.bytesPerElement}function c(u,d){i.drawElements(n,d,r,u*o),e.update(d,n,1)}function l(u,d,g){g!==0&&(i.drawElementsInstanced(n,d,r,u*o,g),e.update(d,n,g))}function h(u,d,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,u,0,g);let p=0;for(let m=0;m<g;m++)p+=d[m];e.update(p,n,1)}function f(u,d,g,_){if(g===0)return;const p=t.get("WEBGL_multi_draw");if(p===null)for(let m=0;m<u.length;m++)l(u[m]/o,d[m],_[m]);else{p.multiDrawElementsInstancedWEBGL(n,d,0,r,u,0,_,0,g);let m=0;for(let x=0;x<g;x++)m+=d[x]*_[x];e.update(m,n,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=f}function O_(i){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function z_(i,t,e){const n=new WeakMap,s=new xe;function r(o,a,c){const l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=h!==void 0?h.length:0;let u=n.get(a);if(u===void 0||u.count!==f){let b=function(){T.dispose(),n.delete(a),a.removeEventListener("dispose",b)};var d=b;u!==void 0&&u.texture.dispose();const g=a.morphAttributes.position!==void 0,_=a.morphAttributes.normal!==void 0,p=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],x=a.morphAttributes.normal||[],y=a.morphAttributes.color||[];let v=0;g===!0&&(v=1),_===!0&&(v=2),p===!0&&(v=3);let M=a.attributes.position.count*v,S=1;M>t.maxTextureSize&&(S=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize);const E=new Float32Array(M*S*4*f),T=new nf(E,M,S,f);T.type=Yn,T.needsUpdate=!0;const w=v*4;for(let C=0;C<f;C++){const L=m[C],D=x[C],k=y[C],q=M*S*4*C;for(let z=0;z<L.count;z++){const B=z*w;g===!0&&(s.fromBufferAttribute(L,z),E[q+B+0]=s.x,E[q+B+1]=s.y,E[q+B+2]=s.z,E[q+B+3]=0),_===!0&&(s.fromBufferAttribute(D,z),E[q+B+4]=s.x,E[q+B+5]=s.y,E[q+B+6]=s.z,E[q+B+7]=0),p===!0&&(s.fromBufferAttribute(k,z),E[q+B+8]=s.x,E[q+B+9]=s.y,E[q+B+10]=s.z,E[q+B+11]=k.itemSize===4?s.w:1)}}u={count:f,texture:T,size:new Yt(M,S)},n.set(a,u),a.addEventListener("dispose",b)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let g=0;for(let p=0;p<l.length;p++)g+=l[p];const _=a.morphTargetsRelative?1:1-g;c.getUniforms().setValue(i,"morphTargetBaseInfluence",_),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",u.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function k_(i,t,e,n){let s=new WeakMap;function r(c){const l=n.render.frame,h=c.geometry,f=t.get(c,h);if(s.get(f)!==l&&(t.update(f),s.set(f,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){const u=c.skeleton;s.get(u)!==l&&(u.update(),s.set(u,l))}return f}function o(){s=new WeakMap}function a(c){const l=c.target;l.removeEventListener("dispose",a),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:o}}class ff extends dn{constructor(t,e,n,s,r,o,a,c,l,h=ks){if(h!==ks&&h!==js)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===ks&&(n=ns),n===void 0&&h===js&&(n=Zs),super(null,s,r,o,a,c,h,n,l),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:Tn,this.minFilter=c!==void 0?c:Tn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}const pf=new dn,zh=new ff(1,1),mf=new nf,gf=new Ap,_f=new uf,kh=[],Hh=[],Gh=new Float32Array(16),Vh=new Float32Array(9),Wh=new Float32Array(4);function rr(i,t,e){const n=i[0];if(n<=0||n>0)return i;const s=t*e;let r=kh[s];if(r===void 0&&(r=new Float32Array(s),kh[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function qe(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function $e(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function ra(i,t){let e=Hh[t];e===void 0&&(e=new Int32Array(t),Hh[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function H_(i,t){const e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function G_(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(qe(e,t))return;i.uniform2fv(this.addr,t),$e(e,t)}}function V_(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(qe(e,t))return;i.uniform3fv(this.addr,t),$e(e,t)}}function W_(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(qe(e,t))return;i.uniform4fv(this.addr,t),$e(e,t)}}function X_(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(qe(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),$e(e,t)}else{if(qe(e,n))return;Wh.set(n),i.uniformMatrix2fv(this.addr,!1,Wh),$e(e,n)}}function Y_(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(qe(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),$e(e,t)}else{if(qe(e,n))return;Vh.set(n),i.uniformMatrix3fv(this.addr,!1,Vh),$e(e,n)}}function q_(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(qe(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),$e(e,t)}else{if(qe(e,n))return;Gh.set(n),i.uniformMatrix4fv(this.addr,!1,Gh),$e(e,n)}}function $_(i,t){const e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Z_(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(qe(e,t))return;i.uniform2iv(this.addr,t),$e(e,t)}}function j_(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(qe(e,t))return;i.uniform3iv(this.addr,t),$e(e,t)}}function K_(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(qe(e,t))return;i.uniform4iv(this.addr,t),$e(e,t)}}function J_(i,t){const e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Q_(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(qe(e,t))return;i.uniform2uiv(this.addr,t),$e(e,t)}}function t1(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(qe(e,t))return;i.uniform3uiv(this.addr,t),$e(e,t)}}function e1(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(qe(e,t))return;i.uniform4uiv(this.addr,t),$e(e,t)}}function n1(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(zh.compareFunction=Qd,r=zh):r=pf,e.setTexture2D(t||r,s)}function i1(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||gf,s)}function s1(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||_f,s)}function r1(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||mf,s)}function o1(i){switch(i){case 5126:return H_;case 35664:return G_;case 35665:return V_;case 35666:return W_;case 35674:return X_;case 35675:return Y_;case 35676:return q_;case 5124:case 35670:return $_;case 35667:case 35671:return Z_;case 35668:case 35672:return j_;case 35669:case 35673:return K_;case 5125:return J_;case 36294:return Q_;case 36295:return t1;case 36296:return e1;case 35678:case 36198:case 36298:case 36306:case 35682:return n1;case 35679:case 36299:case 36307:return i1;case 35680:case 36300:case 36308:case 36293:return s1;case 36289:case 36303:case 36311:case 36292:return r1}}function a1(i,t){i.uniform1fv(this.addr,t)}function c1(i,t){const e=rr(t,this.size,2);i.uniform2fv(this.addr,e)}function l1(i,t){const e=rr(t,this.size,3);i.uniform3fv(this.addr,e)}function h1(i,t){const e=rr(t,this.size,4);i.uniform4fv(this.addr,e)}function u1(i,t){const e=rr(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function d1(i,t){const e=rr(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function f1(i,t){const e=rr(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function p1(i,t){i.uniform1iv(this.addr,t)}function m1(i,t){i.uniform2iv(this.addr,t)}function g1(i,t){i.uniform3iv(this.addr,t)}function _1(i,t){i.uniform4iv(this.addr,t)}function v1(i,t){i.uniform1uiv(this.addr,t)}function x1(i,t){i.uniform2uiv(this.addr,t)}function M1(i,t){i.uniform3uiv(this.addr,t)}function y1(i,t){i.uniform4uiv(this.addr,t)}function w1(i,t,e){const n=this.cache,s=t.length,r=ra(e,s);qe(n,r)||(i.uniform1iv(this.addr,r),$e(n,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||pf,r[o])}function S1(i,t,e){const n=this.cache,s=t.length,r=ra(e,s);qe(n,r)||(i.uniform1iv(this.addr,r),$e(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||gf,r[o])}function b1(i,t,e){const n=this.cache,s=t.length,r=ra(e,s);qe(n,r)||(i.uniform1iv(this.addr,r),$e(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||_f,r[o])}function E1(i,t,e){const n=this.cache,s=t.length,r=ra(e,s);qe(n,r)||(i.uniform1iv(this.addr,r),$e(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||mf,r[o])}function T1(i){switch(i){case 5126:return a1;case 35664:return c1;case 35665:return l1;case 35666:return h1;case 35674:return u1;case 35675:return d1;case 35676:return f1;case 5124:case 35670:return p1;case 35667:case 35671:return m1;case 35668:case 35672:return g1;case 35669:case 35673:return _1;case 5125:return v1;case 36294:return x1;case 36295:return M1;case 36296:return y1;case 35678:case 36198:case 36298:case 36306:case 35682:return w1;case 35679:case 36299:case 36307:return S1;case 35680:case 36300:case 36308:case 36293:return b1;case 36289:case 36303:case 36311:case 36292:return E1}}class A1{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=o1(e.type)}}class C1{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=T1(e.type)}}class R1{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const s=this.seq;for(let r=0,o=s.length;r!==o;++r){const a=s[r];a.setValue(t,e[a.id],n)}}}const Va=/(\w+)(\])?(\[|\.)?/g;function Xh(i,t){i.seq.push(t),i.map[t.id]=t}function P1(i,t,e){const n=i.name,s=n.length;for(Va.lastIndex=0;;){const r=Va.exec(n),o=Va.lastIndex;let a=r[1];const c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){Xh(e,l===void 0?new A1(a,i,t):new C1(a,i,t));break}else{let f=e.map[a];f===void 0&&(f=new R1(a),Xh(e,f)),e=f}}}class Uo{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){const r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);P1(r,o,this)}}setValue(t,e,n,s){const r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){const s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){const a=e[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,e){const n=[];for(let s=0,r=t.length;s!==r;++s){const o=t[s];o.id in e&&n.push(o)}return n}}function Yh(i,t,e){const n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}const I1=37297;let L1=0;function D1(i,t){const e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){const a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}const qh=new ne;function U1(i){ce._getMatrix(qh,ce.workingColorSpace,i);const t=`mat3( ${qh.elements.map(e=>e.toFixed(4))} )`;switch(ce.getTransfer(i)){case sa:return[t,"LinearTransferOETF"];case ve:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function $h(i,t,e){const n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";const r=/ERROR: 0:(\d+)/.exec(s);if(r){const o=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+D1(i.getShaderSource(t),o)}else return s}function N1(i,t){const e=U1(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function F1(i,t){let e;switch(t){case Bd:e="Linear";break;case Od:e="Reinhard";break;case zd:e="Cineon";break;case El:e="ACESFilmic";break;case kd:e="AgX";break;case Hd:e="Neutral";break;case op:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const ao=new I;function B1(){ce.getLuminanceCoefficients(ao);const i=ao.x.toFixed(4),t=ao.y.toFixed(4),e=ao.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function O1(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(wr).join(`
`)}function z1(i){const t=[];for(const e in i){const n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function k1(i,t){const e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const r=i.getActiveAttrib(t,s),o=r.name;let a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function wr(i){return i!==""}function Zh(i,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function jh(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const H1=/^[ \t]*#include +<([\w\d./]+)>/gm;function il(i){return i.replace(H1,V1)}const G1=new Map;function V1(i,t){let e=re[t];if(e===void 0){const n=G1.get(t);if(n!==void 0)e=re[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return il(e)}const W1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Kh(i){return i.replace(W1,X1)}function X1(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Jh(i){let t=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function Y1(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Ud?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===Nd?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===ii&&(t="SHADOWMAP_TYPE_VSM"),t}function q1(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case qs:case $s:t="ENVMAP_TYPE_CUBE";break;case ia:t="ENVMAP_TYPE_CUBE_UV";break}return t}function $1(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case $s:t="ENVMAP_MODE_REFRACTION";break}return t}function Z1(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Fd:t="ENVMAP_BLENDING_MULTIPLY";break;case sp:t="ENVMAP_BLENDING_MIX";break;case rp:t="ENVMAP_BLENDING_ADD";break}return t}function j1(i){const t=i.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),7*16)),texelHeight:n,maxMip:e}}function K1(i,t,e,n){const s=i.getContext(),r=e.defines;let o=e.vertexShader,a=e.fragmentShader;const c=Y1(e),l=q1(e),h=$1(e),f=Z1(e),u=j1(e),d=O1(e),g=z1(r),_=s.createProgram();let p,m,x=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(wr).join(`
`),p.length>0&&(p+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(wr).join(`
`),m.length>0&&(m+=`
`)):(p=[Jh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(wr).join(`
`),m=[Jh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+f:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Ai?"#define TONE_MAPPING":"",e.toneMapping!==Ai?re.tonemapping_pars_fragment:"",e.toneMapping!==Ai?F1("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",re.colorspace_pars_fragment,N1("linearToOutputTexel",e.outputColorSpace),B1(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(wr).join(`
`)),o=il(o),o=Zh(o,e),o=jh(o,e),a=il(a),a=Zh(a,e),a=jh(a,e),o=Kh(o),a=Kh(a),e.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,p=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,m=["#define varying in",e.glslVersion===dh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===dh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);const y=x+p+o,v=x+m+a,M=Yh(s,s.VERTEX_SHADER,y),S=Yh(s,s.FRAGMENT_SHADER,v);s.attachShader(_,M),s.attachShader(_,S),e.index0AttributeName!==void 0?s.bindAttribLocation(_,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function E(C){if(i.debug.checkShaderErrors){const L=s.getProgramInfoLog(_).trim(),D=s.getShaderInfoLog(M).trim(),k=s.getShaderInfoLog(S).trim();let q=!0,z=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(q=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,_,M,S);else{const B=$h(s,M,"vertex"),O=$h(s,S,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+L+`
`+B+`
`+O)}else L!==""?console.warn("THREE.WebGLProgram: Program Info Log:",L):(D===""||k==="")&&(z=!1);z&&(C.diagnostics={runnable:q,programLog:L,vertexShader:{log:D,prefix:p},fragmentShader:{log:k,prefix:m}})}s.deleteShader(M),s.deleteShader(S),T=new Uo(s,_),w=k1(s,_)}let T;this.getUniforms=function(){return T===void 0&&E(this),T};let w;this.getAttributes=function(){return w===void 0&&E(this),w};let b=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return b===!1&&(b=s.getProgramParameter(_,I1)),b},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=L1++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=M,this.fragmentShader=S,this}let J1=0;class Q1{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new tv(t),e.set(t,n)),n}}class tv{constructor(t){this.id=J1++,this.code=t,this.usedTimes=0}}function ev(i,t,e,n,s,r,o){const a=new rf,c=new Q1,l=new Set,h=[],f=s.logarithmicDepthBuffer,u=s.vertexTextures;let d=s.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(w){return l.add(w),w===0?"uv":`uv${w}`}function p(w,b,C,L,D){const k=L.fog,q=D.geometry,z=w.isMeshStandardMaterial?L.environment:null,B=(w.isMeshStandardMaterial?e:t).get(w.envMap||z),O=B&&B.mapping===ia?B.image.height:null,J=g[w.type];w.precision!==null&&(d=s.getMaxPrecision(w.precision),d!==w.precision&&console.warn("THREE.WebGLProgram.getParameters:",w.precision,"not supported, using",d,"instead."));const N=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,it=N!==void 0?N.length:0;let ct=0;q.morphAttributes.position!==void 0&&(ct=1),q.morphAttributes.normal!==void 0&&(ct=2),q.morphAttributes.color!==void 0&&(ct=3);let ht,G,nt,mt;if(J){const ge=Xn[J];ht=ge.vertexShader,G=ge.fragmentShader}else ht=w.vertexShader,G=w.fragmentShader,c.update(w),nt=c.getVertexShaderID(w),mt=c.getFragmentShaderID(w);const dt=i.getRenderTarget(),ut=i.state.buffers.depth.getReversed(),Mt=D.isInstancedMesh===!0,K=D.isBatchedMesh===!0,rt=!!w.map,lt=!!w.matcap,St=!!B,U=!!w.aoMap,Ft=!!w.lightMap,Et=!!w.bumpMap,Pt=!!w.normalMap,wt=!!w.displacementMap,Vt=!!w.emissiveMap,yt=!!w.metalnessMap,P=!!w.roughnessMap,A=w.anisotropy>0,$=w.clearcoat>0,at=w.dispersion>0,ft=w.iridescence>0,ot=w.sheen>0,Bt=w.transmission>0,At=A&&!!w.anisotropyMap,Dt=$&&!!w.clearcoatMap,he=$&&!!w.clearcoatNormalMap,_t=$&&!!w.clearcoatRoughnessMap,Ut=ft&&!!w.iridescenceMap,qt=ft&&!!w.iridescenceThicknessMap,jt=ot&&!!w.sheenColorMap,Nt=ot&&!!w.sheenRoughnessMap,ae=!!w.specularMap,se=!!w.specularColorMap,Se=!!w.specularIntensityMap,V=Bt&&!!w.transmissionMap,Tt=Bt&&!!w.thicknessMap,st=!!w.gradientMap,pt=!!w.alphaMap,It=w.alphaTest>0,Ct=!!w.alphaHash,te=!!w.extensions;let Ie=Ai;w.toneMapped&&(dt===null||dt.isXRRenderTarget===!0)&&(Ie=i.toneMapping);const an={shaderID:J,shaderType:w.type,shaderName:w.name,vertexShader:ht,fragmentShader:G,defines:w.defines,customVertexShaderID:nt,customFragmentShaderID:mt,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:d,batching:K,batchingColor:K&&D._colorsTexture!==null,instancing:Mt,instancingColor:Mt&&D.instanceColor!==null,instancingMorph:Mt&&D.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:dt===null?i.outputColorSpace:dt.isXRRenderTarget===!0?dt.texture.colorSpace:er,alphaToCoverage:!!w.alphaToCoverage,map:rt,matcap:lt,envMap:St,envMapMode:St&&B.mapping,envMapCubeUVHeight:O,aoMap:U,lightMap:Ft,bumpMap:Et,normalMap:Pt,displacementMap:u&&wt,emissiveMap:Vt,normalMapObjectSpace:Pt&&w.normalMapType===hp,normalMapTangentSpace:Pt&&w.normalMapType===Jd,metalnessMap:yt,roughnessMap:P,anisotropy:A,anisotropyMap:At,clearcoat:$,clearcoatMap:Dt,clearcoatNormalMap:he,clearcoatRoughnessMap:_t,dispersion:at,iridescence:ft,iridescenceMap:Ut,iridescenceThicknessMap:qt,sheen:ot,sheenColorMap:jt,sheenRoughnessMap:Nt,specularMap:ae,specularColorMap:se,specularIntensityMap:Se,transmission:Bt,transmissionMap:V,thicknessMap:Tt,gradientMap:st,opaque:w.transparent===!1&&w.blending===zs&&w.alphaToCoverage===!1,alphaMap:pt,alphaTest:It,alphaHash:Ct,combine:w.combine,mapUv:rt&&_(w.map.channel),aoMapUv:U&&_(w.aoMap.channel),lightMapUv:Ft&&_(w.lightMap.channel),bumpMapUv:Et&&_(w.bumpMap.channel),normalMapUv:Pt&&_(w.normalMap.channel),displacementMapUv:wt&&_(w.displacementMap.channel),emissiveMapUv:Vt&&_(w.emissiveMap.channel),metalnessMapUv:yt&&_(w.metalnessMap.channel),roughnessMapUv:P&&_(w.roughnessMap.channel),anisotropyMapUv:At&&_(w.anisotropyMap.channel),clearcoatMapUv:Dt&&_(w.clearcoatMap.channel),clearcoatNormalMapUv:he&&_(w.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:_t&&_(w.clearcoatRoughnessMap.channel),iridescenceMapUv:Ut&&_(w.iridescenceMap.channel),iridescenceThicknessMapUv:qt&&_(w.iridescenceThicknessMap.channel),sheenColorMapUv:jt&&_(w.sheenColorMap.channel),sheenRoughnessMapUv:Nt&&_(w.sheenRoughnessMap.channel),specularMapUv:ae&&_(w.specularMap.channel),specularColorMapUv:se&&_(w.specularColorMap.channel),specularIntensityMapUv:Se&&_(w.specularIntensityMap.channel),transmissionMapUv:V&&_(w.transmissionMap.channel),thicknessMapUv:Tt&&_(w.thicknessMap.channel),alphaMapUv:pt&&_(w.alphaMap.channel),vertexTangents:!!q.attributes.tangent&&(Pt||A),vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!q.attributes.uv&&(rt||pt),fog:!!k,useFog:w.fog===!0,fogExp2:!!k&&k.isFogExp2,flatShading:w.flatShading===!0,sizeAttenuation:w.sizeAttenuation===!0,logarithmicDepthBuffer:f,reverseDepthBuffer:ut,skinning:D.isSkinnedMesh===!0,morphTargets:q.morphAttributes.position!==void 0,morphNormals:q.morphAttributes.normal!==void 0,morphColors:q.morphAttributes.color!==void 0,morphTargetsCount:it,morphTextureStride:ct,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:w.dithering,shadowMapEnabled:i.shadowMap.enabled&&C.length>0,shadowMapType:i.shadowMap.type,toneMapping:Ie,decodeVideoTexture:rt&&w.map.isVideoTexture===!0&&ce.getTransfer(w.map.colorSpace)===ve,decodeVideoTextureEmissive:Vt&&w.emissiveMap.isVideoTexture===!0&&ce.getTransfer(w.emissiveMap.colorSpace)===ve,premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===nn,flipSided:w.side===un,useDepthPacking:w.depthPacking>=0,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionClipCullDistance:te&&w.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(te&&w.extensions.multiDraw===!0||K)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:w.customProgramCacheKey()};return an.vertexUv1s=l.has(1),an.vertexUv2s=l.has(2),an.vertexUv3s=l.has(3),l.clear(),an}function m(w){const b=[];if(w.shaderID?b.push(w.shaderID):(b.push(w.customVertexShaderID),b.push(w.customFragmentShaderID)),w.defines!==void 0)for(const C in w.defines)b.push(C),b.push(w.defines[C]);return w.isRawShaderMaterial===!1&&(x(b,w),y(b,w),b.push(i.outputColorSpace)),b.push(w.customProgramCacheKey),b.join()}function x(w,b){w.push(b.precision),w.push(b.outputColorSpace),w.push(b.envMapMode),w.push(b.envMapCubeUVHeight),w.push(b.mapUv),w.push(b.alphaMapUv),w.push(b.lightMapUv),w.push(b.aoMapUv),w.push(b.bumpMapUv),w.push(b.normalMapUv),w.push(b.displacementMapUv),w.push(b.emissiveMapUv),w.push(b.metalnessMapUv),w.push(b.roughnessMapUv),w.push(b.anisotropyMapUv),w.push(b.clearcoatMapUv),w.push(b.clearcoatNormalMapUv),w.push(b.clearcoatRoughnessMapUv),w.push(b.iridescenceMapUv),w.push(b.iridescenceThicknessMapUv),w.push(b.sheenColorMapUv),w.push(b.sheenRoughnessMapUv),w.push(b.specularMapUv),w.push(b.specularColorMapUv),w.push(b.specularIntensityMapUv),w.push(b.transmissionMapUv),w.push(b.thicknessMapUv),w.push(b.combine),w.push(b.fogExp2),w.push(b.sizeAttenuation),w.push(b.morphTargetsCount),w.push(b.morphAttributeCount),w.push(b.numDirLights),w.push(b.numPointLights),w.push(b.numSpotLights),w.push(b.numSpotLightMaps),w.push(b.numHemiLights),w.push(b.numRectAreaLights),w.push(b.numDirLightShadows),w.push(b.numPointLightShadows),w.push(b.numSpotLightShadows),w.push(b.numSpotLightShadowsWithMaps),w.push(b.numLightProbes),w.push(b.shadowMapType),w.push(b.toneMapping),w.push(b.numClippingPlanes),w.push(b.numClipIntersection),w.push(b.depthPacking)}function y(w,b){a.disableAll(),b.supportsVertexTextures&&a.enable(0),b.instancing&&a.enable(1),b.instancingColor&&a.enable(2),b.instancingMorph&&a.enable(3),b.matcap&&a.enable(4),b.envMap&&a.enable(5),b.normalMapObjectSpace&&a.enable(6),b.normalMapTangentSpace&&a.enable(7),b.clearcoat&&a.enable(8),b.iridescence&&a.enable(9),b.alphaTest&&a.enable(10),b.vertexColors&&a.enable(11),b.vertexAlphas&&a.enable(12),b.vertexUv1s&&a.enable(13),b.vertexUv2s&&a.enable(14),b.vertexUv3s&&a.enable(15),b.vertexTangents&&a.enable(16),b.anisotropy&&a.enable(17),b.alphaHash&&a.enable(18),b.batching&&a.enable(19),b.dispersion&&a.enable(20),b.batchingColor&&a.enable(21),w.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reverseDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),w.push(a.mask)}function v(w){const b=g[w.type];let C;if(b){const L=Xn[b];C=Ir.clone(L.uniforms)}else C=w.uniforms;return C}function M(w,b){let C;for(let L=0,D=h.length;L<D;L++){const k=h[L];if(k.cacheKey===b){C=k,++C.usedTimes;break}}return C===void 0&&(C=new K1(i,b,w,r),h.push(C)),C}function S(w){if(--w.usedTimes===0){const b=h.indexOf(w);h[b]=h[h.length-1],h.pop(),w.destroy()}}function E(w){c.remove(w)}function T(){c.dispose()}return{getParameters:p,getProgramCacheKey:m,getUniforms:v,acquireProgram:M,releaseProgram:S,releaseShaderCache:E,programs:h,dispose:T}}function nv(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,c){i.get(o)[a]=c}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function iv(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function Qh(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function tu(){const i=[];let t=0;const e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(f,u,d,g,_,p){let m=i[t];return m===void 0?(m={id:f.id,object:f,geometry:u,material:d,groupOrder:g,renderOrder:f.renderOrder,z:_,group:p},i[t]=m):(m.id=f.id,m.object=f,m.geometry=u,m.material=d,m.groupOrder=g,m.renderOrder=f.renderOrder,m.z=_,m.group=p),t++,m}function a(f,u,d,g,_,p){const m=o(f,u,d,g,_,p);d.transmission>0?n.push(m):d.transparent===!0?s.push(m):e.push(m)}function c(f,u,d,g,_,p){const m=o(f,u,d,g,_,p);d.transmission>0?n.unshift(m):d.transparent===!0?s.unshift(m):e.unshift(m)}function l(f,u){e.length>1&&e.sort(f||iv),n.length>1&&n.sort(u||Qh),s.length>1&&s.sort(u||Qh)}function h(){for(let f=t,u=i.length;f<u;f++){const d=i[f];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:c,finish:h,sort:l}}function sv(){let i=new WeakMap;function t(n,s){const r=i.get(n);let o;return r===void 0?(o=new tu,i.set(n,[o])):s>=r.length?(o=new tu,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function rv(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new I,color:new H};break;case"SpotLight":e={position:new I,direction:new I,color:new H,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new I,color:new H,distance:0,decay:0};break;case"HemisphereLight":e={direction:new I,skyColor:new H,groundColor:new H};break;case"RectAreaLight":e={color:new H,position:new I,halfWidth:new I,halfHeight:new I};break}return i[t.id]=e,e}}}function ov(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Yt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Yt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Yt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}let av=0;function cv(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function lv(i){const t=new rv,e=ov(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new I);const s=new I,r=new oe,o=new oe;function a(l){let h=0,f=0,u=0;for(let w=0;w<9;w++)n.probe[w].set(0,0,0);let d=0,g=0,_=0,p=0,m=0,x=0,y=0,v=0,M=0,S=0,E=0;l.sort(cv);for(let w=0,b=l.length;w<b;w++){const C=l[w],L=C.color,D=C.intensity,k=C.distance,q=C.shadow&&C.shadow.map?C.shadow.map.texture:null;if(C.isAmbientLight)h+=L.r*D,f+=L.g*D,u+=L.b*D;else if(C.isLightProbe){for(let z=0;z<9;z++)n.probe[z].addScaledVector(C.sh.coefficients[z],D);E++}else if(C.isDirectionalLight){const z=t.get(C);if(z.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){const B=C.shadow,O=e.get(C);O.shadowIntensity=B.intensity,O.shadowBias=B.bias,O.shadowNormalBias=B.normalBias,O.shadowRadius=B.radius,O.shadowMapSize=B.mapSize,n.directionalShadow[d]=O,n.directionalShadowMap[d]=q,n.directionalShadowMatrix[d]=C.shadow.matrix,x++}n.directional[d]=z,d++}else if(C.isSpotLight){const z=t.get(C);z.position.setFromMatrixPosition(C.matrixWorld),z.color.copy(L).multiplyScalar(D),z.distance=k,z.coneCos=Math.cos(C.angle),z.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),z.decay=C.decay,n.spot[_]=z;const B=C.shadow;if(C.map&&(n.spotLightMap[M]=C.map,M++,B.updateMatrices(C),C.castShadow&&S++),n.spotLightMatrix[_]=B.matrix,C.castShadow){const O=e.get(C);O.shadowIntensity=B.intensity,O.shadowBias=B.bias,O.shadowNormalBias=B.normalBias,O.shadowRadius=B.radius,O.shadowMapSize=B.mapSize,n.spotShadow[_]=O,n.spotShadowMap[_]=q,v++}_++}else if(C.isRectAreaLight){const z=t.get(C);z.color.copy(L).multiplyScalar(D),z.halfWidth.set(C.width*.5,0,0),z.halfHeight.set(0,C.height*.5,0),n.rectArea[p]=z,p++}else if(C.isPointLight){const z=t.get(C);if(z.color.copy(C.color).multiplyScalar(C.intensity),z.distance=C.distance,z.decay=C.decay,C.castShadow){const B=C.shadow,O=e.get(C);O.shadowIntensity=B.intensity,O.shadowBias=B.bias,O.shadowNormalBias=B.normalBias,O.shadowRadius=B.radius,O.shadowMapSize=B.mapSize,O.shadowCameraNear=B.camera.near,O.shadowCameraFar=B.camera.far,n.pointShadow[g]=O,n.pointShadowMap[g]=q,n.pointShadowMatrix[g]=C.shadow.matrix,y++}n.point[g]=z,g++}else if(C.isHemisphereLight){const z=t.get(C);z.skyColor.copy(C.color).multiplyScalar(D),z.groundColor.copy(C.groundColor).multiplyScalar(D),n.hemi[m]=z,m++}}p>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=bt.LTC_FLOAT_1,n.rectAreaLTC2=bt.LTC_FLOAT_2):(n.rectAreaLTC1=bt.LTC_HALF_1,n.rectAreaLTC2=bt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=f,n.ambient[2]=u;const T=n.hash;(T.directionalLength!==d||T.pointLength!==g||T.spotLength!==_||T.rectAreaLength!==p||T.hemiLength!==m||T.numDirectionalShadows!==x||T.numPointShadows!==y||T.numSpotShadows!==v||T.numSpotMaps!==M||T.numLightProbes!==E)&&(n.directional.length=d,n.spot.length=_,n.rectArea.length=p,n.point.length=g,n.hemi.length=m,n.directionalShadow.length=x,n.directionalShadowMap.length=x,n.pointShadow.length=y,n.pointShadowMap.length=y,n.spotShadow.length=v,n.spotShadowMap.length=v,n.directionalShadowMatrix.length=x,n.pointShadowMatrix.length=y,n.spotLightMatrix.length=v+M-S,n.spotLightMap.length=M,n.numSpotLightShadowsWithMaps=S,n.numLightProbes=E,T.directionalLength=d,T.pointLength=g,T.spotLength=_,T.rectAreaLength=p,T.hemiLength=m,T.numDirectionalShadows=x,T.numPointShadows=y,T.numSpotShadows=v,T.numSpotMaps=M,T.numLightProbes=E,n.version=av++)}function c(l,h){let f=0,u=0,d=0,g=0,_=0;const p=h.matrixWorldInverse;for(let m=0,x=l.length;m<x;m++){const y=l[m];if(y.isDirectionalLight){const v=n.directional[f];v.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(p),f++}else if(y.isSpotLight){const v=n.spot[d];v.position.setFromMatrixPosition(y.matrixWorld),v.position.applyMatrix4(p),v.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(p),d++}else if(y.isRectAreaLight){const v=n.rectArea[g];v.position.setFromMatrixPosition(y.matrixWorld),v.position.applyMatrix4(p),o.identity(),r.copy(y.matrixWorld),r.premultiply(p),o.extractRotation(r),v.halfWidth.set(y.width*.5,0,0),v.halfHeight.set(0,y.height*.5,0),v.halfWidth.applyMatrix4(o),v.halfHeight.applyMatrix4(o),g++}else if(y.isPointLight){const v=n.point[u];v.position.setFromMatrixPosition(y.matrixWorld),v.position.applyMatrix4(p),u++}else if(y.isHemisphereLight){const v=n.hemi[_];v.direction.setFromMatrixPosition(y.matrixWorld),v.direction.transformDirection(p),_++}}}return{setup:a,setupView:c,state:n}}function eu(i){const t=new lv(i),e=[],n=[];function s(h){l.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function o(h){n.push(h)}function a(){t.setup(e)}function c(h){t.setupView(e,h)}const l={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function hv(i){let t=new WeakMap;function e(s,r=0){const o=t.get(s);let a;return o===void 0?(a=new eu(i),t.set(s,[a])):r>=o.length?(a=new eu(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}class uv extends sr{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=cp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class dv extends sr{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const fv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,pv=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function mv(i,t,e){let n=new Dl;const s=new Yt,r=new Yt,o=new xe,a=new uv({depthPacking:lp}),c=new dv,l={},h=e.maxTextureSize,f={[Pi]:un,[un]:Pi,[nn]:nn},u=new Qe({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Yt},radius:{value:4}},vertexShader:fv,fragmentShader:pv}),d=u.clone();d.defines.HORIZONTAL_PASS=1;const g=new Pe;g.setAttribute("position",new Le(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new Lt(g,u),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ud;let m=this.type;this.render=function(S,E,T){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||S.length===0)return;const w=i.getRenderTarget(),b=i.getActiveCubeFace(),C=i.getActiveMipmapLevel(),L=i.state;L.setBlending(ci),L.buffers.color.setClear(1,1,1,1),L.buffers.depth.setTest(!0),L.setScissorTest(!1);const D=m!==ii&&this.type===ii,k=m===ii&&this.type!==ii;for(let q=0,z=S.length;q<z;q++){const B=S[q],O=B.shadow;if(O===void 0){console.warn("THREE.WebGLShadowMap:",B,"has no shadow.");continue}if(O.autoUpdate===!1&&O.needsUpdate===!1)continue;s.copy(O.mapSize);const J=O.getFrameExtents();if(s.multiply(J),r.copy(O.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/J.x),s.x=r.x*J.x,O.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/J.y),s.y=r.y*J.y,O.mapSize.y=r.y)),O.map===null||D===!0||k===!0){const it=this.type!==ii?{minFilter:Tn,magFilter:Tn}:{};O.map!==null&&O.map.dispose(),O.map=new Gn(s.x,s.y,it),O.map.texture.name=B.name+".shadowMap",O.camera.updateProjectionMatrix()}i.setRenderTarget(O.map),i.clear();const N=O.getViewportCount();for(let it=0;it<N;it++){const ct=O.getViewport(it);o.set(r.x*ct.x,r.y*ct.y,r.x*ct.z,r.y*ct.w),L.viewport(o),O.updateMatrices(B,it),n=O.getFrustum(),v(E,T,O.camera,B,this.type)}O.isPointLightShadow!==!0&&this.type===ii&&x(O,T),O.needsUpdate=!1}m=this.type,p.needsUpdate=!1,i.setRenderTarget(w,b,C)};function x(S,E){const T=t.update(_);u.defines.VSM_SAMPLES!==S.blurSamples&&(u.defines.VSM_SAMPLES=S.blurSamples,d.defines.VSM_SAMPLES=S.blurSamples,u.needsUpdate=!0,d.needsUpdate=!0),S.mapPass===null&&(S.mapPass=new Gn(s.x,s.y)),u.uniforms.shadow_pass.value=S.map.texture,u.uniforms.resolution.value=S.mapSize,u.uniforms.radius.value=S.radius,i.setRenderTarget(S.mapPass),i.clear(),i.renderBufferDirect(E,null,T,u,_,null),d.uniforms.shadow_pass.value=S.mapPass.texture,d.uniforms.resolution.value=S.mapSize,d.uniforms.radius.value=S.radius,i.setRenderTarget(S.map),i.clear(),i.renderBufferDirect(E,null,T,d,_,null)}function y(S,E,T,w){let b=null;const C=T.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(C!==void 0)b=C;else if(b=T.isPointLight===!0?c:a,i.localClippingEnabled&&E.clipShadows===!0&&Array.isArray(E.clippingPlanes)&&E.clippingPlanes.length!==0||E.displacementMap&&E.displacementScale!==0||E.alphaMap&&E.alphaTest>0||E.map&&E.alphaTest>0){const L=b.uuid,D=E.uuid;let k=l[L];k===void 0&&(k={},l[L]=k);let q=k[D];q===void 0&&(q=b.clone(),k[D]=q,E.addEventListener("dispose",M)),b=q}if(b.visible=E.visible,b.wireframe=E.wireframe,w===ii?b.side=E.shadowSide!==null?E.shadowSide:E.side:b.side=E.shadowSide!==null?E.shadowSide:f[E.side],b.alphaMap=E.alphaMap,b.alphaTest=E.alphaTest,b.map=E.map,b.clipShadows=E.clipShadows,b.clippingPlanes=E.clippingPlanes,b.clipIntersection=E.clipIntersection,b.displacementMap=E.displacementMap,b.displacementScale=E.displacementScale,b.displacementBias=E.displacementBias,b.wireframeLinewidth=E.wireframeLinewidth,b.linewidth=E.linewidth,T.isPointLight===!0&&b.isMeshDistanceMaterial===!0){const L=i.properties.get(b);L.light=T}return b}function v(S,E,T,w,b){if(S.visible===!1)return;if(S.layers.test(E.layers)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&b===ii)&&(!S.frustumCulled||n.intersectsObject(S))){S.modelViewMatrix.multiplyMatrices(T.matrixWorldInverse,S.matrixWorld);const D=t.update(S),k=S.material;if(Array.isArray(k)){const q=D.groups;for(let z=0,B=q.length;z<B;z++){const O=q[z],J=k[O.materialIndex];if(J&&J.visible){const N=y(S,J,w,b);S.onBeforeShadow(i,S,E,T,D,N,O),i.renderBufferDirect(T,null,D,N,S,O),S.onAfterShadow(i,S,E,T,D,N,O)}}}else if(k.visible){const q=y(S,k,w,b);S.onBeforeShadow(i,S,E,T,D,q,null),i.renderBufferDirect(T,null,D,q,S,null),S.onAfterShadow(i,S,E,T,D,q,null)}}const L=S.children;for(let D=0,k=L.length;D<k;D++)v(L[D],E,T,w,b)}function M(S){S.target.removeEventListener("dispose",M);for(const T in l){const w=l[T],b=S.target.uuid;b in w&&(w[b].dispose(),delete w[b])}}}const gv={[xc]:Mc,[yc]:bc,[wc]:Ec,[Ys]:Sc,[Mc]:xc,[bc]:yc,[Ec]:wc,[Sc]:Ys};function _v(i,t){function e(){let V=!1;const Tt=new xe;let st=null;const pt=new xe(0,0,0,0);return{setMask:function(It){st!==It&&!V&&(i.colorMask(It,It,It,It),st=It)},setLocked:function(It){V=It},setClear:function(It,Ct,te,Ie,an){an===!0&&(It*=Ie,Ct*=Ie,te*=Ie),Tt.set(It,Ct,te,Ie),pt.equals(Tt)===!1&&(i.clearColor(It,Ct,te,Ie),pt.copy(Tt))},reset:function(){V=!1,st=null,pt.set(-1,0,0,0)}}}function n(){let V=!1,Tt=!1,st=null,pt=null,It=null;return{setReversed:function(Ct){if(Tt!==Ct){const te=t.get("EXT_clip_control");Tt?te.clipControlEXT(te.LOWER_LEFT_EXT,te.ZERO_TO_ONE_EXT):te.clipControlEXT(te.LOWER_LEFT_EXT,te.NEGATIVE_ONE_TO_ONE_EXT);const Ie=It;It=null,this.setClear(Ie)}Tt=Ct},getReversed:function(){return Tt},setTest:function(Ct){Ct?dt(i.DEPTH_TEST):ut(i.DEPTH_TEST)},setMask:function(Ct){st!==Ct&&!V&&(i.depthMask(Ct),st=Ct)},setFunc:function(Ct){if(Tt&&(Ct=gv[Ct]),pt!==Ct){switch(Ct){case xc:i.depthFunc(i.NEVER);break;case Mc:i.depthFunc(i.ALWAYS);break;case yc:i.depthFunc(i.LESS);break;case Ys:i.depthFunc(i.LEQUAL);break;case wc:i.depthFunc(i.EQUAL);break;case Sc:i.depthFunc(i.GEQUAL);break;case bc:i.depthFunc(i.GREATER);break;case Ec:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}pt=Ct}},setLocked:function(Ct){V=Ct},setClear:function(Ct){It!==Ct&&(Tt&&(Ct=1-Ct),i.clearDepth(Ct),It=Ct)},reset:function(){V=!1,st=null,pt=null,It=null,Tt=!1}}}function s(){let V=!1,Tt=null,st=null,pt=null,It=null,Ct=null,te=null,Ie=null,an=null;return{setTest:function(ge){V||(ge?dt(i.STENCIL_TEST):ut(i.STENCIL_TEST))},setMask:function(ge){Tt!==ge&&!V&&(i.stencilMask(ge),Tt=ge)},setFunc:function(ge,Nn,Zn){(st!==ge||pt!==Nn||It!==Zn)&&(i.stencilFunc(ge,Nn,Zn),st=ge,pt=Nn,It=Zn)},setOp:function(ge,Nn,Zn){(Ct!==ge||te!==Nn||Ie!==Zn)&&(i.stencilOp(ge,Nn,Zn),Ct=ge,te=Nn,Ie=Zn)},setLocked:function(ge){V=ge},setClear:function(ge){an!==ge&&(i.clearStencil(ge),an=ge)},reset:function(){V=!1,Tt=null,st=null,pt=null,It=null,Ct=null,te=null,Ie=null,an=null}}}const r=new e,o=new n,a=new s,c=new WeakMap,l=new WeakMap;let h={},f={},u=new WeakMap,d=[],g=null,_=!1,p=null,m=null,x=null,y=null,v=null,M=null,S=null,E=new H(0,0,0),T=0,w=!1,b=null,C=null,L=null,D=null,k=null;const q=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let z=!1,B=0;const O=i.getParameter(i.VERSION);O.indexOf("WebGL")!==-1?(B=parseFloat(/^WebGL (\d)/.exec(O)[1]),z=B>=1):O.indexOf("OpenGL ES")!==-1&&(B=parseFloat(/^OpenGL ES (\d)/.exec(O)[1]),z=B>=2);let J=null,N={};const it=i.getParameter(i.SCISSOR_BOX),ct=i.getParameter(i.VIEWPORT),ht=new xe().fromArray(it),G=new xe().fromArray(ct);function nt(V,Tt,st,pt){const It=new Uint8Array(4),Ct=i.createTexture();i.bindTexture(V,Ct),i.texParameteri(V,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(V,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let te=0;te<st;te++)V===i.TEXTURE_3D||V===i.TEXTURE_2D_ARRAY?i.texImage3D(Tt,0,i.RGBA,1,1,pt,0,i.RGBA,i.UNSIGNED_BYTE,It):i.texImage2D(Tt+te,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,It);return Ct}const mt={};mt[i.TEXTURE_2D]=nt(i.TEXTURE_2D,i.TEXTURE_2D,1),mt[i.TEXTURE_CUBE_MAP]=nt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),mt[i.TEXTURE_2D_ARRAY]=nt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),mt[i.TEXTURE_3D]=nt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),dt(i.DEPTH_TEST),o.setFunc(Ys),Et(!1),Pt(ch),dt(i.CULL_FACE),U(ci);function dt(V){h[V]!==!0&&(i.enable(V),h[V]=!0)}function ut(V){h[V]!==!1&&(i.disable(V),h[V]=!1)}function Mt(V,Tt){return f[V]!==Tt?(i.bindFramebuffer(V,Tt),f[V]=Tt,V===i.DRAW_FRAMEBUFFER&&(f[i.FRAMEBUFFER]=Tt),V===i.FRAMEBUFFER&&(f[i.DRAW_FRAMEBUFFER]=Tt),!0):!1}function K(V,Tt){let st=d,pt=!1;if(V){st=u.get(Tt),st===void 0&&(st=[],u.set(Tt,st));const It=V.textures;if(st.length!==It.length||st[0]!==i.COLOR_ATTACHMENT0){for(let Ct=0,te=It.length;Ct<te;Ct++)st[Ct]=i.COLOR_ATTACHMENT0+Ct;st.length=It.length,pt=!0}}else st[0]!==i.BACK&&(st[0]=i.BACK,pt=!0);pt&&i.drawBuffers(st)}function rt(V){return g!==V?(i.useProgram(V),g=V,!0):!1}const lt={[Wi]:i.FUNC_ADD,[H0]:i.FUNC_SUBTRACT,[G0]:i.FUNC_REVERSE_SUBTRACT};lt[V0]=i.MIN,lt[W0]=i.MAX;const St={[X0]:i.ZERO,[Y0]:i.ONE,[q0]:i.SRC_COLOR,[_c]:i.SRC_ALPHA,[Q0]:i.SRC_ALPHA_SATURATE,[K0]:i.DST_COLOR,[Z0]:i.DST_ALPHA,[$0]:i.ONE_MINUS_SRC_COLOR,[vc]:i.ONE_MINUS_SRC_ALPHA,[J0]:i.ONE_MINUS_DST_COLOR,[j0]:i.ONE_MINUS_DST_ALPHA,[tp]:i.CONSTANT_COLOR,[ep]:i.ONE_MINUS_CONSTANT_COLOR,[np]:i.CONSTANT_ALPHA,[ip]:i.ONE_MINUS_CONSTANT_ALPHA};function U(V,Tt,st,pt,It,Ct,te,Ie,an,ge){if(V===ci){_===!0&&(ut(i.BLEND),_=!1);return}if(_===!1&&(dt(i.BLEND),_=!0),V!==k0){if(V!==p||ge!==w){if((m!==Wi||v!==Wi)&&(i.blendEquation(i.FUNC_ADD),m=Wi,v=Wi),ge)switch(V){case zs:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Je:i.blendFunc(i.ONE,i.ONE);break;case Wo:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case lh:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",V);break}else switch(V){case zs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Je:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case Wo:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case lh:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",V);break}x=null,y=null,M=null,S=null,E.set(0,0,0),T=0,p=V,w=ge}return}It=It||Tt,Ct=Ct||st,te=te||pt,(Tt!==m||It!==v)&&(i.blendEquationSeparate(lt[Tt],lt[It]),m=Tt,v=It),(st!==x||pt!==y||Ct!==M||te!==S)&&(i.blendFuncSeparate(St[st],St[pt],St[Ct],St[te]),x=st,y=pt,M=Ct,S=te),(Ie.equals(E)===!1||an!==T)&&(i.blendColor(Ie.r,Ie.g,Ie.b,an),E.copy(Ie),T=an),p=V,w=!1}function Ft(V,Tt){V.side===nn?ut(i.CULL_FACE):dt(i.CULL_FACE);let st=V.side===un;Tt&&(st=!st),Et(st),V.blending===zs&&V.transparent===!1?U(ci):U(V.blending,V.blendEquation,V.blendSrc,V.blendDst,V.blendEquationAlpha,V.blendSrcAlpha,V.blendDstAlpha,V.blendColor,V.blendAlpha,V.premultipliedAlpha),o.setFunc(V.depthFunc),o.setTest(V.depthTest),o.setMask(V.depthWrite),r.setMask(V.colorWrite);const pt=V.stencilWrite;a.setTest(pt),pt&&(a.setMask(V.stencilWriteMask),a.setFunc(V.stencilFunc,V.stencilRef,V.stencilFuncMask),a.setOp(V.stencilFail,V.stencilZFail,V.stencilZPass)),Vt(V.polygonOffset,V.polygonOffsetFactor,V.polygonOffsetUnits),V.alphaToCoverage===!0?dt(i.SAMPLE_ALPHA_TO_COVERAGE):ut(i.SAMPLE_ALPHA_TO_COVERAGE)}function Et(V){b!==V&&(V?i.frontFace(i.CW):i.frontFace(i.CCW),b=V)}function Pt(V){V!==O0?(dt(i.CULL_FACE),V!==C&&(V===ch?i.cullFace(i.BACK):V===z0?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):ut(i.CULL_FACE),C=V}function wt(V){V!==L&&(z&&i.lineWidth(V),L=V)}function Vt(V,Tt,st){V?(dt(i.POLYGON_OFFSET_FILL),(D!==Tt||k!==st)&&(i.polygonOffset(Tt,st),D=Tt,k=st)):ut(i.POLYGON_OFFSET_FILL)}function yt(V){V?dt(i.SCISSOR_TEST):ut(i.SCISSOR_TEST)}function P(V){V===void 0&&(V=i.TEXTURE0+q-1),J!==V&&(i.activeTexture(V),J=V)}function A(V,Tt,st){st===void 0&&(J===null?st=i.TEXTURE0+q-1:st=J);let pt=N[st];pt===void 0&&(pt={type:void 0,texture:void 0},N[st]=pt),(pt.type!==V||pt.texture!==Tt)&&(J!==st&&(i.activeTexture(st),J=st),i.bindTexture(V,Tt||mt[V]),pt.type=V,pt.texture=Tt)}function $(){const V=N[J];V!==void 0&&V.type!==void 0&&(i.bindTexture(V.type,null),V.type=void 0,V.texture=void 0)}function at(){try{i.compressedTexImage2D.apply(i,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function ft(){try{i.compressedTexImage3D.apply(i,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function ot(){try{i.texSubImage2D.apply(i,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Bt(){try{i.texSubImage3D.apply(i,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function At(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Dt(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function he(){try{i.texStorage2D.apply(i,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function _t(){try{i.texStorage3D.apply(i,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Ut(){try{i.texImage2D.apply(i,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function qt(){try{i.texImage3D.apply(i,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function jt(V){ht.equals(V)===!1&&(i.scissor(V.x,V.y,V.z,V.w),ht.copy(V))}function Nt(V){G.equals(V)===!1&&(i.viewport(V.x,V.y,V.z,V.w),G.copy(V))}function ae(V,Tt){let st=l.get(Tt);st===void 0&&(st=new WeakMap,l.set(Tt,st));let pt=st.get(V);pt===void 0&&(pt=i.getUniformBlockIndex(Tt,V.name),st.set(V,pt))}function se(V,Tt){const pt=l.get(Tt).get(V);c.get(Tt)!==pt&&(i.uniformBlockBinding(Tt,pt,V.__bindingPointIndex),c.set(Tt,pt))}function Se(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},J=null,N={},f={},u=new WeakMap,d=[],g=null,_=!1,p=null,m=null,x=null,y=null,v=null,M=null,S=null,E=new H(0,0,0),T=0,w=!1,b=null,C=null,L=null,D=null,k=null,ht.set(0,0,i.canvas.width,i.canvas.height),G.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:dt,disable:ut,bindFramebuffer:Mt,drawBuffers:K,useProgram:rt,setBlending:U,setMaterial:Ft,setFlipSided:Et,setCullFace:Pt,setLineWidth:wt,setPolygonOffset:Vt,setScissorTest:yt,activeTexture:P,bindTexture:A,unbindTexture:$,compressedTexImage2D:at,compressedTexImage3D:ft,texImage2D:Ut,texImage3D:qt,updateUBOMapping:ae,uniformBlockBinding:se,texStorage2D:he,texStorage3D:_t,texSubImage2D:ot,texSubImage3D:Bt,compressedTexSubImage2D:At,compressedTexSubImage3D:Dt,scissor:jt,viewport:Nt,reset:Se}}function nu(i,t,e,n){const s=vv(n);switch(e){case Yd:return i*t;case $d:return i*t;case Zd:return i*t*2;case Rl:return i*t/s.components*s.byteLength;case Pl:return i*t/s.components*s.byteLength;case jd:return i*t*2/s.components*s.byteLength;case Il:return i*t*2/s.components*s.byteLength;case qd:return i*t*3/s.components*s.byteLength;case Hn:return i*t*4/s.components*s.byteLength;case Ll:return i*t*4/s.components*s.byteLength;case Ro:case Po:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Io:case Lo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Pc:case Lc:return Math.max(i,16)*Math.max(t,8)/4;case Rc:case Ic:return Math.max(i,8)*Math.max(t,8)/2;case Dc:case Uc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Nc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Fc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Bc:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Oc:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case zc:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case kc:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Hc:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Gc:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Vc:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Wc:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Xc:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Yc:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case qc:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case $c:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Zc:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Do:case jc:case Kc:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Kd:case Jc:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Qc:case tl:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function vv(i){switch(i){case fi:case Vd:return{byteLength:1,components:1};case Pr:case Wd:case li:return{byteLength:2,components:1};case Al:case Cl:return{byteLength:2,components:4};case ns:case Tl:case Yn:return{byteLength:4,components:1};case Xd:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function xv(i,t,e,n,s,r,o){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Yt,h=new WeakMap;let f;const u=new WeakMap;let d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(P,A){return d?new OffscreenCanvas(P,A):Yo("canvas")}function _(P,A,$){let at=1;const ft=yt(P);if((ft.width>$||ft.height>$)&&(at=$/Math.max(ft.width,ft.height)),at<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){const ot=Math.floor(at*ft.width),Bt=Math.floor(at*ft.height);f===void 0&&(f=g(ot,Bt));const At=A?g(ot,Bt):f;return At.width=ot,At.height=Bt,At.getContext("2d").drawImage(P,0,0,ot,Bt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ft.width+"x"+ft.height+") to ("+ot+"x"+Bt+")."),At}else return"data"in P&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ft.width+"x"+ft.height+")."),P;return P}function p(P){return P.generateMipmaps}function m(P){i.generateMipmap(P)}function x(P){return P.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?i.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function y(P,A,$,at,ft=!1){if(P!==null){if(i[P]!==void 0)return i[P];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let ot=A;if(A===i.RED&&($===i.FLOAT&&(ot=i.R32F),$===i.HALF_FLOAT&&(ot=i.R16F),$===i.UNSIGNED_BYTE&&(ot=i.R8)),A===i.RED_INTEGER&&($===i.UNSIGNED_BYTE&&(ot=i.R8UI),$===i.UNSIGNED_SHORT&&(ot=i.R16UI),$===i.UNSIGNED_INT&&(ot=i.R32UI),$===i.BYTE&&(ot=i.R8I),$===i.SHORT&&(ot=i.R16I),$===i.INT&&(ot=i.R32I)),A===i.RG&&($===i.FLOAT&&(ot=i.RG32F),$===i.HALF_FLOAT&&(ot=i.RG16F),$===i.UNSIGNED_BYTE&&(ot=i.RG8)),A===i.RG_INTEGER&&($===i.UNSIGNED_BYTE&&(ot=i.RG8UI),$===i.UNSIGNED_SHORT&&(ot=i.RG16UI),$===i.UNSIGNED_INT&&(ot=i.RG32UI),$===i.BYTE&&(ot=i.RG8I),$===i.SHORT&&(ot=i.RG16I),$===i.INT&&(ot=i.RG32I)),A===i.RGB_INTEGER&&($===i.UNSIGNED_BYTE&&(ot=i.RGB8UI),$===i.UNSIGNED_SHORT&&(ot=i.RGB16UI),$===i.UNSIGNED_INT&&(ot=i.RGB32UI),$===i.BYTE&&(ot=i.RGB8I),$===i.SHORT&&(ot=i.RGB16I),$===i.INT&&(ot=i.RGB32I)),A===i.RGBA_INTEGER&&($===i.UNSIGNED_BYTE&&(ot=i.RGBA8UI),$===i.UNSIGNED_SHORT&&(ot=i.RGBA16UI),$===i.UNSIGNED_INT&&(ot=i.RGBA32UI),$===i.BYTE&&(ot=i.RGBA8I),$===i.SHORT&&(ot=i.RGBA16I),$===i.INT&&(ot=i.RGBA32I)),A===i.RGB&&$===i.UNSIGNED_INT_5_9_9_9_REV&&(ot=i.RGB9_E5),A===i.RGBA){const Bt=ft?sa:ce.getTransfer(at);$===i.FLOAT&&(ot=i.RGBA32F),$===i.HALF_FLOAT&&(ot=i.RGBA16F),$===i.UNSIGNED_BYTE&&(ot=Bt===ve?i.SRGB8_ALPHA8:i.RGBA8),$===i.UNSIGNED_SHORT_4_4_4_4&&(ot=i.RGBA4),$===i.UNSIGNED_SHORT_5_5_5_1&&(ot=i.RGB5_A1)}return(ot===i.R16F||ot===i.R32F||ot===i.RG16F||ot===i.RG32F||ot===i.RGBA16F||ot===i.RGBA32F)&&t.get("EXT_color_buffer_float"),ot}function v(P,A){let $;return P?A===null||A===ns||A===Zs?$=i.DEPTH24_STENCIL8:A===Yn?$=i.DEPTH32F_STENCIL8:A===Pr&&($=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===ns||A===Zs?$=i.DEPTH_COMPONENT24:A===Yn?$=i.DEPTH_COMPONENT32F:A===Pr&&($=i.DEPTH_COMPONENT16),$}function M(P,A){return p(P)===!0||P.isFramebufferTexture&&P.minFilter!==Tn&&P.minFilter!==Ln?Math.log2(Math.max(A.width,A.height))+1:P.mipmaps!==void 0&&P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?A.mipmaps.length:1}function S(P){const A=P.target;A.removeEventListener("dispose",S),T(A),A.isVideoTexture&&h.delete(A)}function E(P){const A=P.target;A.removeEventListener("dispose",E),b(A)}function T(P){const A=n.get(P);if(A.__webglInit===void 0)return;const $=P.source,at=u.get($);if(at){const ft=at[A.__cacheKey];ft.usedTimes--,ft.usedTimes===0&&w(P),Object.keys(at).length===0&&u.delete($)}n.remove(P)}function w(P){const A=n.get(P);i.deleteTexture(A.__webglTexture);const $=P.source,at=u.get($);delete at[A.__cacheKey],o.memory.textures--}function b(P){const A=n.get(P);if(P.depthTexture&&(P.depthTexture.dispose(),n.remove(P.depthTexture)),P.isWebGLCubeRenderTarget)for(let at=0;at<6;at++){if(Array.isArray(A.__webglFramebuffer[at]))for(let ft=0;ft<A.__webglFramebuffer[at].length;ft++)i.deleteFramebuffer(A.__webglFramebuffer[at][ft]);else i.deleteFramebuffer(A.__webglFramebuffer[at]);A.__webglDepthbuffer&&i.deleteRenderbuffer(A.__webglDepthbuffer[at])}else{if(Array.isArray(A.__webglFramebuffer))for(let at=0;at<A.__webglFramebuffer.length;at++)i.deleteFramebuffer(A.__webglFramebuffer[at]);else i.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&i.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&i.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let at=0;at<A.__webglColorRenderbuffer.length;at++)A.__webglColorRenderbuffer[at]&&i.deleteRenderbuffer(A.__webglColorRenderbuffer[at]);A.__webglDepthRenderbuffer&&i.deleteRenderbuffer(A.__webglDepthRenderbuffer)}const $=P.textures;for(let at=0,ft=$.length;at<ft;at++){const ot=n.get($[at]);ot.__webglTexture&&(i.deleteTexture(ot.__webglTexture),o.memory.textures--),n.remove($[at])}n.remove(P)}let C=0;function L(){C=0}function D(){const P=C;return P>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+P+" texture units while this GPU supports only "+s.maxTextures),C+=1,P}function k(P){const A=[];return A.push(P.wrapS),A.push(P.wrapT),A.push(P.wrapR||0),A.push(P.magFilter),A.push(P.minFilter),A.push(P.anisotropy),A.push(P.internalFormat),A.push(P.format),A.push(P.type),A.push(P.generateMipmaps),A.push(P.premultiplyAlpha),A.push(P.flipY),A.push(P.unpackAlignment),A.push(P.colorSpace),A.join()}function q(P,A){const $=n.get(P);if(P.isVideoTexture&&wt(P),P.isRenderTargetTexture===!1&&P.version>0&&$.__version!==P.version){const at=P.image;if(at===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(at.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{G($,P,A);return}}e.bindTexture(i.TEXTURE_2D,$.__webglTexture,i.TEXTURE0+A)}function z(P,A){const $=n.get(P);if(P.version>0&&$.__version!==P.version){G($,P,A);return}e.bindTexture(i.TEXTURE_2D_ARRAY,$.__webglTexture,i.TEXTURE0+A)}function B(P,A){const $=n.get(P);if(P.version>0&&$.__version!==P.version){G($,P,A);return}e.bindTexture(i.TEXTURE_3D,$.__webglTexture,i.TEXTURE0+A)}function O(P,A){const $=n.get(P);if(P.version>0&&$.__version!==P.version){nt($,P,A);return}e.bindTexture(i.TEXTURE_CUBE_MAP,$.__webglTexture,i.TEXTURE0+A)}const J={[Rr]:i.REPEAT,[$i]:i.CLAMP_TO_EDGE,[Cc]:i.MIRRORED_REPEAT},N={[Tn]:i.NEAREST,[ap]:i.NEAREST_MIPMAP_NEAREST,[Hr]:i.NEAREST_MIPMAP_LINEAR,[Ln]:i.LINEAR,[ma]:i.LINEAR_MIPMAP_NEAREST,[Zi]:i.LINEAR_MIPMAP_LINEAR},it={[up]:i.NEVER,[_p]:i.ALWAYS,[dp]:i.LESS,[Qd]:i.LEQUAL,[fp]:i.EQUAL,[gp]:i.GEQUAL,[pp]:i.GREATER,[mp]:i.NOTEQUAL};function ct(P,A){if(A.type===Yn&&t.has("OES_texture_float_linear")===!1&&(A.magFilter===Ln||A.magFilter===ma||A.magFilter===Hr||A.magFilter===Zi||A.minFilter===Ln||A.minFilter===ma||A.minFilter===Hr||A.minFilter===Zi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(P,i.TEXTURE_WRAP_S,J[A.wrapS]),i.texParameteri(P,i.TEXTURE_WRAP_T,J[A.wrapT]),(P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY)&&i.texParameteri(P,i.TEXTURE_WRAP_R,J[A.wrapR]),i.texParameteri(P,i.TEXTURE_MAG_FILTER,N[A.magFilter]),i.texParameteri(P,i.TEXTURE_MIN_FILTER,N[A.minFilter]),A.compareFunction&&(i.texParameteri(P,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(P,i.TEXTURE_COMPARE_FUNC,it[A.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===Tn||A.minFilter!==Hr&&A.minFilter!==Zi||A.type===Yn&&t.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||n.get(A).__currentAnisotropy){const $=t.get("EXT_texture_filter_anisotropic");i.texParameterf(P,$.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,s.getMaxAnisotropy())),n.get(A).__currentAnisotropy=A.anisotropy}}}function ht(P,A){let $=!1;P.__webglInit===void 0&&(P.__webglInit=!0,A.addEventListener("dispose",S));const at=A.source;let ft=u.get(at);ft===void 0&&(ft={},u.set(at,ft));const ot=k(A);if(ot!==P.__cacheKey){ft[ot]===void 0&&(ft[ot]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,$=!0),ft[ot].usedTimes++;const Bt=ft[P.__cacheKey];Bt!==void 0&&(ft[P.__cacheKey].usedTimes--,Bt.usedTimes===0&&w(A)),P.__cacheKey=ot,P.__webglTexture=ft[ot].texture}return $}function G(P,A,$){let at=i.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(at=i.TEXTURE_2D_ARRAY),A.isData3DTexture&&(at=i.TEXTURE_3D);const ft=ht(P,A),ot=A.source;e.bindTexture(at,P.__webglTexture,i.TEXTURE0+$);const Bt=n.get(ot);if(ot.version!==Bt.__version||ft===!0){e.activeTexture(i.TEXTURE0+$);const At=ce.getPrimaries(ce.workingColorSpace),Dt=A.colorSpace===si?null:ce.getPrimaries(A.colorSpace),he=A.colorSpace===si||At===Dt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,A.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,A.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,he);let _t=_(A.image,!1,s.maxTextureSize);_t=Vt(A,_t);const Ut=r.convert(A.format,A.colorSpace),qt=r.convert(A.type);let jt=y(A.internalFormat,Ut,qt,A.colorSpace,A.isVideoTexture);ct(at,A);let Nt;const ae=A.mipmaps,se=A.isVideoTexture!==!0,Se=Bt.__version===void 0||ft===!0,V=ot.dataReady,Tt=M(A,_t);if(A.isDepthTexture)jt=v(A.format===js,A.type),Se&&(se?e.texStorage2D(i.TEXTURE_2D,1,jt,_t.width,_t.height):e.texImage2D(i.TEXTURE_2D,0,jt,_t.width,_t.height,0,Ut,qt,null));else if(A.isDataTexture)if(ae.length>0){se&&Se&&e.texStorage2D(i.TEXTURE_2D,Tt,jt,ae[0].width,ae[0].height);for(let st=0,pt=ae.length;st<pt;st++)Nt=ae[st],se?V&&e.texSubImage2D(i.TEXTURE_2D,st,0,0,Nt.width,Nt.height,Ut,qt,Nt.data):e.texImage2D(i.TEXTURE_2D,st,jt,Nt.width,Nt.height,0,Ut,qt,Nt.data);A.generateMipmaps=!1}else se?(Se&&e.texStorage2D(i.TEXTURE_2D,Tt,jt,_t.width,_t.height),V&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,_t.width,_t.height,Ut,qt,_t.data)):e.texImage2D(i.TEXTURE_2D,0,jt,_t.width,_t.height,0,Ut,qt,_t.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){se&&Se&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Tt,jt,ae[0].width,ae[0].height,_t.depth);for(let st=0,pt=ae.length;st<pt;st++)if(Nt=ae[st],A.format!==Hn)if(Ut!==null)if(se){if(V)if(A.layerUpdates.size>0){const It=nu(Nt.width,Nt.height,A.format,A.type);for(const Ct of A.layerUpdates){const te=Nt.data.subarray(Ct*It/Nt.data.BYTES_PER_ELEMENT,(Ct+1)*It/Nt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,st,0,0,Ct,Nt.width,Nt.height,1,Ut,te)}A.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,st,0,0,0,Nt.width,Nt.height,_t.depth,Ut,Nt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,st,jt,Nt.width,Nt.height,_t.depth,0,Nt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else se?V&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,st,0,0,0,Nt.width,Nt.height,_t.depth,Ut,qt,Nt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,st,jt,Nt.width,Nt.height,_t.depth,0,Ut,qt,Nt.data)}else{se&&Se&&e.texStorage2D(i.TEXTURE_2D,Tt,jt,ae[0].width,ae[0].height);for(let st=0,pt=ae.length;st<pt;st++)Nt=ae[st],A.format!==Hn?Ut!==null?se?V&&e.compressedTexSubImage2D(i.TEXTURE_2D,st,0,0,Nt.width,Nt.height,Ut,Nt.data):e.compressedTexImage2D(i.TEXTURE_2D,st,jt,Nt.width,Nt.height,0,Nt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):se?V&&e.texSubImage2D(i.TEXTURE_2D,st,0,0,Nt.width,Nt.height,Ut,qt,Nt.data):e.texImage2D(i.TEXTURE_2D,st,jt,Nt.width,Nt.height,0,Ut,qt,Nt.data)}else if(A.isDataArrayTexture)if(se){if(Se&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Tt,jt,_t.width,_t.height,_t.depth),V)if(A.layerUpdates.size>0){const st=nu(_t.width,_t.height,A.format,A.type);for(const pt of A.layerUpdates){const It=_t.data.subarray(pt*st/_t.data.BYTES_PER_ELEMENT,(pt+1)*st/_t.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,pt,_t.width,_t.height,1,Ut,qt,It)}A.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,_t.width,_t.height,_t.depth,Ut,qt,_t.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,jt,_t.width,_t.height,_t.depth,0,Ut,qt,_t.data);else if(A.isData3DTexture)se?(Se&&e.texStorage3D(i.TEXTURE_3D,Tt,jt,_t.width,_t.height,_t.depth),V&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,_t.width,_t.height,_t.depth,Ut,qt,_t.data)):e.texImage3D(i.TEXTURE_3D,0,jt,_t.width,_t.height,_t.depth,0,Ut,qt,_t.data);else if(A.isFramebufferTexture){if(Se)if(se)e.texStorage2D(i.TEXTURE_2D,Tt,jt,_t.width,_t.height);else{let st=_t.width,pt=_t.height;for(let It=0;It<Tt;It++)e.texImage2D(i.TEXTURE_2D,It,jt,st,pt,0,Ut,qt,null),st>>=1,pt>>=1}}else if(ae.length>0){if(se&&Se){const st=yt(ae[0]);e.texStorage2D(i.TEXTURE_2D,Tt,jt,st.width,st.height)}for(let st=0,pt=ae.length;st<pt;st++)Nt=ae[st],se?V&&e.texSubImage2D(i.TEXTURE_2D,st,0,0,Ut,qt,Nt):e.texImage2D(i.TEXTURE_2D,st,jt,Ut,qt,Nt);A.generateMipmaps=!1}else if(se){if(Se){const st=yt(_t);e.texStorage2D(i.TEXTURE_2D,Tt,jt,st.width,st.height)}V&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Ut,qt,_t)}else e.texImage2D(i.TEXTURE_2D,0,jt,Ut,qt,_t);p(A)&&m(at),Bt.__version=ot.version,A.onUpdate&&A.onUpdate(A)}P.__version=A.version}function nt(P,A,$){if(A.image.length!==6)return;const at=ht(P,A),ft=A.source;e.bindTexture(i.TEXTURE_CUBE_MAP,P.__webglTexture,i.TEXTURE0+$);const ot=n.get(ft);if(ft.version!==ot.__version||at===!0){e.activeTexture(i.TEXTURE0+$);const Bt=ce.getPrimaries(ce.workingColorSpace),At=A.colorSpace===si?null:ce.getPrimaries(A.colorSpace),Dt=A.colorSpace===si||Bt===At?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,A.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,A.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Dt);const he=A.isCompressedTexture||A.image[0].isCompressedTexture,_t=A.image[0]&&A.image[0].isDataTexture,Ut=[];for(let pt=0;pt<6;pt++)!he&&!_t?Ut[pt]=_(A.image[pt],!0,s.maxCubemapSize):Ut[pt]=_t?A.image[pt].image:A.image[pt],Ut[pt]=Vt(A,Ut[pt]);const qt=Ut[0],jt=r.convert(A.format,A.colorSpace),Nt=r.convert(A.type),ae=y(A.internalFormat,jt,Nt,A.colorSpace),se=A.isVideoTexture!==!0,Se=ot.__version===void 0||at===!0,V=ft.dataReady;let Tt=M(A,qt);ct(i.TEXTURE_CUBE_MAP,A);let st;if(he){se&&Se&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Tt,ae,qt.width,qt.height);for(let pt=0;pt<6;pt++){st=Ut[pt].mipmaps;for(let It=0;It<st.length;It++){const Ct=st[It];A.format!==Hn?jt!==null?se?V&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pt,It,0,0,Ct.width,Ct.height,jt,Ct.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pt,It,ae,Ct.width,Ct.height,0,Ct.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):se?V&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pt,It,0,0,Ct.width,Ct.height,jt,Nt,Ct.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pt,It,ae,Ct.width,Ct.height,0,jt,Nt,Ct.data)}}}else{if(st=A.mipmaps,se&&Se){st.length>0&&Tt++;const pt=yt(Ut[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Tt,ae,pt.width,pt.height)}for(let pt=0;pt<6;pt++)if(_t){se?V&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pt,0,0,0,Ut[pt].width,Ut[pt].height,jt,Nt,Ut[pt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pt,0,ae,Ut[pt].width,Ut[pt].height,0,jt,Nt,Ut[pt].data);for(let It=0;It<st.length;It++){const te=st[It].image[pt].image;se?V&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pt,It+1,0,0,te.width,te.height,jt,Nt,te.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pt,It+1,ae,te.width,te.height,0,jt,Nt,te.data)}}else{se?V&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pt,0,0,0,jt,Nt,Ut[pt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pt,0,ae,jt,Nt,Ut[pt]);for(let It=0;It<st.length;It++){const Ct=st[It];se?V&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pt,It+1,0,0,jt,Nt,Ct.image[pt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pt,It+1,ae,jt,Nt,Ct.image[pt])}}}p(A)&&m(i.TEXTURE_CUBE_MAP),ot.__version=ft.version,A.onUpdate&&A.onUpdate(A)}P.__version=A.version}function mt(P,A,$,at,ft,ot){const Bt=r.convert($.format,$.colorSpace),At=r.convert($.type),Dt=y($.internalFormat,Bt,At,$.colorSpace),he=n.get(A),_t=n.get($);if(_t.__renderTarget=A,!he.__hasExternalTextures){const Ut=Math.max(1,A.width>>ot),qt=Math.max(1,A.height>>ot);ft===i.TEXTURE_3D||ft===i.TEXTURE_2D_ARRAY?e.texImage3D(ft,ot,Dt,Ut,qt,A.depth,0,Bt,At,null):e.texImage2D(ft,ot,Dt,Ut,qt,0,Bt,At,null)}e.bindFramebuffer(i.FRAMEBUFFER,P),Pt(A)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,at,ft,_t.__webglTexture,0,Et(A)):(ft===i.TEXTURE_2D||ft>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ft<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,at,ft,_t.__webglTexture,ot),e.bindFramebuffer(i.FRAMEBUFFER,null)}function dt(P,A,$){if(i.bindRenderbuffer(i.RENDERBUFFER,P),A.depthBuffer){const at=A.depthTexture,ft=at&&at.isDepthTexture?at.type:null,ot=v(A.stencilBuffer,ft),Bt=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,At=Et(A);Pt(A)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,At,ot,A.width,A.height):$?i.renderbufferStorageMultisample(i.RENDERBUFFER,At,ot,A.width,A.height):i.renderbufferStorage(i.RENDERBUFFER,ot,A.width,A.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Bt,i.RENDERBUFFER,P)}else{const at=A.textures;for(let ft=0;ft<at.length;ft++){const ot=at[ft],Bt=r.convert(ot.format,ot.colorSpace),At=r.convert(ot.type),Dt=y(ot.internalFormat,Bt,At,ot.colorSpace),he=Et(A);$&&Pt(A)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,he,Dt,A.width,A.height):Pt(A)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,he,Dt,A.width,A.height):i.renderbufferStorage(i.RENDERBUFFER,Dt,A.width,A.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function ut(P,A){if(A&&A.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,P),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const at=n.get(A.depthTexture);at.__renderTarget=A,(!at.__webglTexture||A.depthTexture.image.width!==A.width||A.depthTexture.image.height!==A.height)&&(A.depthTexture.image.width=A.width,A.depthTexture.image.height=A.height,A.depthTexture.needsUpdate=!0),q(A.depthTexture,0);const ft=at.__webglTexture,ot=Et(A);if(A.depthTexture.format===ks)Pt(A)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ft,0,ot):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ft,0);else if(A.depthTexture.format===js)Pt(A)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ft,0,ot):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ft,0);else throw new Error("Unknown depthTexture format")}function Mt(P){const A=n.get(P),$=P.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==P.depthTexture){const at=P.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),at){const ft=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,at.removeEventListener("dispose",ft)};at.addEventListener("dispose",ft),A.__depthDisposeCallback=ft}A.__boundDepthTexture=at}if(P.depthTexture&&!A.__autoAllocateDepthBuffer){if($)throw new Error("target.depthTexture not supported in Cube render targets");ut(A.__webglFramebuffer,P)}else if($){A.__webglDepthbuffer=[];for(let at=0;at<6;at++)if(e.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer[at]),A.__webglDepthbuffer[at]===void 0)A.__webglDepthbuffer[at]=i.createRenderbuffer(),dt(A.__webglDepthbuffer[at],P,!1);else{const ft=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ot=A.__webglDepthbuffer[at];i.bindRenderbuffer(i.RENDERBUFFER,ot),i.framebufferRenderbuffer(i.FRAMEBUFFER,ft,i.RENDERBUFFER,ot)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=i.createRenderbuffer(),dt(A.__webglDepthbuffer,P,!1);else{const at=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ft=A.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ft),i.framebufferRenderbuffer(i.FRAMEBUFFER,at,i.RENDERBUFFER,ft)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function K(P,A,$){const at=n.get(P);A!==void 0&&mt(at.__webglFramebuffer,P,P.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),$!==void 0&&Mt(P)}function rt(P){const A=P.texture,$=n.get(P),at=n.get(A);P.addEventListener("dispose",E);const ft=P.textures,ot=P.isWebGLCubeRenderTarget===!0,Bt=ft.length>1;if(Bt||(at.__webglTexture===void 0&&(at.__webglTexture=i.createTexture()),at.__version=A.version,o.memory.textures++),ot){$.__webglFramebuffer=[];for(let At=0;At<6;At++)if(A.mipmaps&&A.mipmaps.length>0){$.__webglFramebuffer[At]=[];for(let Dt=0;Dt<A.mipmaps.length;Dt++)$.__webglFramebuffer[At][Dt]=i.createFramebuffer()}else $.__webglFramebuffer[At]=i.createFramebuffer()}else{if(A.mipmaps&&A.mipmaps.length>0){$.__webglFramebuffer=[];for(let At=0;At<A.mipmaps.length;At++)$.__webglFramebuffer[At]=i.createFramebuffer()}else $.__webglFramebuffer=i.createFramebuffer();if(Bt)for(let At=0,Dt=ft.length;At<Dt;At++){const he=n.get(ft[At]);he.__webglTexture===void 0&&(he.__webglTexture=i.createTexture(),o.memory.textures++)}if(P.samples>0&&Pt(P)===!1){$.__webglMultisampledFramebuffer=i.createFramebuffer(),$.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,$.__webglMultisampledFramebuffer);for(let At=0;At<ft.length;At++){const Dt=ft[At];$.__webglColorRenderbuffer[At]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,$.__webglColorRenderbuffer[At]);const he=r.convert(Dt.format,Dt.colorSpace),_t=r.convert(Dt.type),Ut=y(Dt.internalFormat,he,_t,Dt.colorSpace,P.isXRRenderTarget===!0),qt=Et(P);i.renderbufferStorageMultisample(i.RENDERBUFFER,qt,Ut,P.width,P.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+At,i.RENDERBUFFER,$.__webglColorRenderbuffer[At])}i.bindRenderbuffer(i.RENDERBUFFER,null),P.depthBuffer&&($.__webglDepthRenderbuffer=i.createRenderbuffer(),dt($.__webglDepthRenderbuffer,P,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ot){e.bindTexture(i.TEXTURE_CUBE_MAP,at.__webglTexture),ct(i.TEXTURE_CUBE_MAP,A);for(let At=0;At<6;At++)if(A.mipmaps&&A.mipmaps.length>0)for(let Dt=0;Dt<A.mipmaps.length;Dt++)mt($.__webglFramebuffer[At][Dt],P,A,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+At,Dt);else mt($.__webglFramebuffer[At],P,A,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+At,0);p(A)&&m(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Bt){for(let At=0,Dt=ft.length;At<Dt;At++){const he=ft[At],_t=n.get(he);e.bindTexture(i.TEXTURE_2D,_t.__webglTexture),ct(i.TEXTURE_2D,he),mt($.__webglFramebuffer,P,he,i.COLOR_ATTACHMENT0+At,i.TEXTURE_2D,0),p(he)&&m(i.TEXTURE_2D)}e.unbindTexture()}else{let At=i.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(At=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(At,at.__webglTexture),ct(At,A),A.mipmaps&&A.mipmaps.length>0)for(let Dt=0;Dt<A.mipmaps.length;Dt++)mt($.__webglFramebuffer[Dt],P,A,i.COLOR_ATTACHMENT0,At,Dt);else mt($.__webglFramebuffer,P,A,i.COLOR_ATTACHMENT0,At,0);p(A)&&m(At),e.unbindTexture()}P.depthBuffer&&Mt(P)}function lt(P){const A=P.textures;for(let $=0,at=A.length;$<at;$++){const ft=A[$];if(p(ft)){const ot=x(P),Bt=n.get(ft).__webglTexture;e.bindTexture(ot,Bt),m(ot),e.unbindTexture()}}}const St=[],U=[];function Ft(P){if(P.samples>0){if(Pt(P)===!1){const A=P.textures,$=P.width,at=P.height;let ft=i.COLOR_BUFFER_BIT;const ot=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Bt=n.get(P),At=A.length>1;if(At)for(let Dt=0;Dt<A.length;Dt++)e.bindFramebuffer(i.FRAMEBUFFER,Bt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Dt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Bt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Dt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Bt.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Bt.__webglFramebuffer);for(let Dt=0;Dt<A.length;Dt++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(ft|=i.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(ft|=i.STENCIL_BUFFER_BIT)),At){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Bt.__webglColorRenderbuffer[Dt]);const he=n.get(A[Dt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,he,0)}i.blitFramebuffer(0,0,$,at,0,0,$,at,ft,i.NEAREST),c===!0&&(St.length=0,U.length=0,St.push(i.COLOR_ATTACHMENT0+Dt),P.depthBuffer&&P.resolveDepthBuffer===!1&&(St.push(ot),U.push(ot),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,U)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,St))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),At)for(let Dt=0;Dt<A.length;Dt++){e.bindFramebuffer(i.FRAMEBUFFER,Bt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Dt,i.RENDERBUFFER,Bt.__webglColorRenderbuffer[Dt]);const he=n.get(A[Dt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Bt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Dt,i.TEXTURE_2D,he,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Bt.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.resolveDepthBuffer===!1&&c){const A=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[A])}}}function Et(P){return Math.min(s.maxSamples,P.samples)}function Pt(P){const A=n.get(P);return P.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function wt(P){const A=o.render.frame;h.get(P)!==A&&(h.set(P,A),P.update())}function Vt(P,A){const $=P.colorSpace,at=P.format,ft=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||$!==er&&$!==si&&(ce.getTransfer($)===ve?(at!==Hn||ft!==fi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",$)),A}function yt(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(l.width=P.naturalWidth||P.width,l.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(l.width=P.displayWidth,l.height=P.displayHeight):(l.width=P.width,l.height=P.height),l}this.allocateTextureUnit=D,this.resetTextureUnits=L,this.setTexture2D=q,this.setTexture2DArray=z,this.setTexture3D=B,this.setTextureCube=O,this.rebindTextures=K,this.setupRenderTarget=rt,this.updateRenderTargetMipmap=lt,this.updateMultisampleRenderTarget=Ft,this.setupDepthRenderbuffer=Mt,this.setupFrameBufferTexture=mt,this.useMultisampledRTT=Pt}function Mv(i,t){function e(n,s=si){let r;const o=ce.getTransfer(s);if(n===fi)return i.UNSIGNED_BYTE;if(n===Al)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Cl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Xd)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Vd)return i.BYTE;if(n===Wd)return i.SHORT;if(n===Pr)return i.UNSIGNED_SHORT;if(n===Tl)return i.INT;if(n===ns)return i.UNSIGNED_INT;if(n===Yn)return i.FLOAT;if(n===li)return i.HALF_FLOAT;if(n===Yd)return i.ALPHA;if(n===qd)return i.RGB;if(n===Hn)return i.RGBA;if(n===$d)return i.LUMINANCE;if(n===Zd)return i.LUMINANCE_ALPHA;if(n===ks)return i.DEPTH_COMPONENT;if(n===js)return i.DEPTH_STENCIL;if(n===Rl)return i.RED;if(n===Pl)return i.RED_INTEGER;if(n===jd)return i.RG;if(n===Il)return i.RG_INTEGER;if(n===Ll)return i.RGBA_INTEGER;if(n===Ro||n===Po||n===Io||n===Lo)if(o===ve)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Ro)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Po)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Io)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Lo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Ro)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Po)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Io)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Lo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Rc||n===Pc||n===Ic||n===Lc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Rc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Pc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ic)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Lc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Dc||n===Uc||n===Nc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Dc||n===Uc)return o===ve?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Nc)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Fc||n===Bc||n===Oc||n===zc||n===kc||n===Hc||n===Gc||n===Vc||n===Wc||n===Xc||n===Yc||n===qc||n===$c||n===Zc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Fc)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Bc)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Oc)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===zc)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===kc)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Hc)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Gc)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Vc)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Wc)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Xc)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Yc)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===qc)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===$c)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Zc)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Do||n===jc||n===Kc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Do)return o===ve?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===jc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Kc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Kd||n===Jc||n===Qc||n===tl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Do)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Jc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Qc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===tl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Zs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}class yv extends bn{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}}class We extends Xe{constructor(){super(),this.isGroup=!0,this.type="Group"}}const wv={type:"move"};class Wa{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new We,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new We,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new I,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new I),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new We,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new I,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new I),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null;const a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(const _ of t.hand.values()){const p=e.getJointPose(_,n),m=this._getHandJoint(l,_);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=p.radius),m.visible=p!==null}const h=l.joints["index-finger-tip"],f=l.joints["thumb-tip"],u=h.position.distanceTo(f.position),d=.02,g=.005;l.inputState.pinching&&u>d+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&u<=d-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(wv)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new We;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}const Sv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,bv=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`;class Ev{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){const s=new dn,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new Qe({vertexShader:Sv,fragmentShader:bv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Lt(new gn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Tv extends nr{constructor(t,e){super();const n=this;let s=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,f=null,u=null,d=null,g=null;const _=new Ev,p=e.getContextAttributes();let m=null,x=null;const y=[],v=[],M=new Yt;let S=null;const E=new bn;E.viewport=new xe;const T=new bn;T.viewport=new xe;const w=[E,T],b=new yv;let C=null,L=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(G){let nt=y[G];return nt===void 0&&(nt=new Wa,y[G]=nt),nt.getTargetRaySpace()},this.getControllerGrip=function(G){let nt=y[G];return nt===void 0&&(nt=new Wa,y[G]=nt),nt.getGripSpace()},this.getHand=function(G){let nt=y[G];return nt===void 0&&(nt=new Wa,y[G]=nt),nt.getHandSpace()};function D(G){const nt=v.indexOf(G.inputSource);if(nt===-1)return;const mt=y[nt];mt!==void 0&&(mt.update(G.inputSource,G.frame,l||o),mt.dispatchEvent({type:G.type,data:G.inputSource}))}function k(){s.removeEventListener("select",D),s.removeEventListener("selectstart",D),s.removeEventListener("selectend",D),s.removeEventListener("squeeze",D),s.removeEventListener("squeezestart",D),s.removeEventListener("squeezeend",D),s.removeEventListener("end",k),s.removeEventListener("inputsourceschange",q);for(let G=0;G<y.length;G++){const nt=v[G];nt!==null&&(v[G]=null,y[G].disconnect(nt))}C=null,L=null,_.reset(),t.setRenderTarget(m),d=null,u=null,f=null,s=null,x=null,ht.stop(),n.isPresenting=!1,t.setPixelRatio(S),t.setSize(M.width,M.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(G){r=G,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(G){a=G,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(G){l=G},this.getBaseLayer=function(){return u!==null?u:d},this.getBinding=function(){return f},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(G){if(s=G,s!==null){if(m=t.getRenderTarget(),s.addEventListener("select",D),s.addEventListener("selectstart",D),s.addEventListener("selectend",D),s.addEventListener("squeeze",D),s.addEventListener("squeezestart",D),s.addEventListener("squeezeend",D),s.addEventListener("end",k),s.addEventListener("inputsourceschange",q),p.xrCompatible!==!0&&await e.makeXRCompatible(),S=t.getPixelRatio(),t.getSize(M),s.renderState.layers===void 0){const nt={antialias:p.antialias,alpha:!0,depth:p.depth,stencil:p.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,nt),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),x=new Gn(d.framebufferWidth,d.framebufferHeight,{format:Hn,type:fi,colorSpace:t.outputColorSpace,stencilBuffer:p.stencil})}else{let nt=null,mt=null,dt=null;p.depth&&(dt=p.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,nt=p.stencil?js:ks,mt=p.stencil?Zs:ns);const ut={colorFormat:e.RGBA8,depthFormat:dt,scaleFactor:r};f=new XRWebGLBinding(s,e),u=f.createProjectionLayer(ut),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),x=new Gn(u.textureWidth,u.textureHeight,{format:Hn,type:fi,depthTexture:new ff(u.textureWidth,u.textureHeight,mt,void 0,void 0,void 0,void 0,void 0,void 0,nt),stencilBuffer:p.stencil,colorSpace:t.outputColorSpace,samples:p.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),ht.setContext(s),ht.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function q(G){for(let nt=0;nt<G.removed.length;nt++){const mt=G.removed[nt],dt=v.indexOf(mt);dt>=0&&(v[dt]=null,y[dt].disconnect(mt))}for(let nt=0;nt<G.added.length;nt++){const mt=G.added[nt];let dt=v.indexOf(mt);if(dt===-1){for(let Mt=0;Mt<y.length;Mt++)if(Mt>=v.length){v.push(mt),dt=Mt;break}else if(v[Mt]===null){v[Mt]=mt,dt=Mt;break}if(dt===-1)break}const ut=y[dt];ut&&ut.connect(mt)}}const z=new I,B=new I;function O(G,nt,mt){z.setFromMatrixPosition(nt.matrixWorld),B.setFromMatrixPosition(mt.matrixWorld);const dt=z.distanceTo(B),ut=nt.projectionMatrix.elements,Mt=mt.projectionMatrix.elements,K=ut[14]/(ut[10]-1),rt=ut[14]/(ut[10]+1),lt=(ut[9]+1)/ut[5],St=(ut[9]-1)/ut[5],U=(ut[8]-1)/ut[0],Ft=(Mt[8]+1)/Mt[0],Et=K*U,Pt=K*Ft,wt=dt/(-U+Ft),Vt=wt*-U;if(nt.matrixWorld.decompose(G.position,G.quaternion,G.scale),G.translateX(Vt),G.translateZ(wt),G.matrixWorld.compose(G.position,G.quaternion,G.scale),G.matrixWorldInverse.copy(G.matrixWorld).invert(),ut[10]===-1)G.projectionMatrix.copy(nt.projectionMatrix),G.projectionMatrixInverse.copy(nt.projectionMatrixInverse);else{const yt=K+wt,P=rt+wt,A=Et-Vt,$=Pt+(dt-Vt),at=lt*rt/P*yt,ft=St*rt/P*yt;G.projectionMatrix.makePerspective(A,$,at,ft,yt,P),G.projectionMatrixInverse.copy(G.projectionMatrix).invert()}}function J(G,nt){nt===null?G.matrixWorld.copy(G.matrix):G.matrixWorld.multiplyMatrices(nt.matrixWorld,G.matrix),G.matrixWorldInverse.copy(G.matrixWorld).invert()}this.updateCamera=function(G){if(s===null)return;let nt=G.near,mt=G.far;_.texture!==null&&(_.depthNear>0&&(nt=_.depthNear),_.depthFar>0&&(mt=_.depthFar)),b.near=T.near=E.near=nt,b.far=T.far=E.far=mt,(C!==b.near||L!==b.far)&&(s.updateRenderState({depthNear:b.near,depthFar:b.far}),C=b.near,L=b.far),E.layers.mask=G.layers.mask|2,T.layers.mask=G.layers.mask|4,b.layers.mask=E.layers.mask|T.layers.mask;const dt=G.parent,ut=b.cameras;J(b,dt);for(let Mt=0;Mt<ut.length;Mt++)J(ut[Mt],dt);ut.length===2?O(b,E,T):b.projectionMatrix.copy(E.projectionMatrix),N(G,b,dt)};function N(G,nt,mt){mt===null?G.matrix.copy(nt.matrixWorld):(G.matrix.copy(mt.matrixWorld),G.matrix.invert(),G.matrix.multiply(nt.matrixWorld)),G.matrix.decompose(G.position,G.quaternion,G.scale),G.updateMatrixWorld(!0),G.projectionMatrix.copy(nt.projectionMatrix),G.projectionMatrixInverse.copy(nt.projectionMatrixInverse),G.isPerspectiveCamera&&(G.fov=el*2*Math.atan(1/G.projectionMatrix.elements[5]),G.zoom=1)}this.getCamera=function(){return b},this.getFoveation=function(){if(!(u===null&&d===null))return c},this.setFoveation=function(G){c=G,u!==null&&(u.fixedFoveation=G),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=G)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(b)};let it=null;function ct(G,nt){if(h=nt.getViewerPose(l||o),g=nt,h!==null){const mt=h.views;d!==null&&(t.setRenderTargetFramebuffer(x,d.framebuffer),t.setRenderTarget(x));let dt=!1;mt.length!==b.cameras.length&&(b.cameras.length=0,dt=!0);for(let Mt=0;Mt<mt.length;Mt++){const K=mt[Mt];let rt=null;if(d!==null)rt=d.getViewport(K);else{const St=f.getViewSubImage(u,K);rt=St.viewport,Mt===0&&(t.setRenderTargetTextures(x,St.colorTexture,u.ignoreDepthValues?void 0:St.depthStencilTexture),t.setRenderTarget(x))}let lt=w[Mt];lt===void 0&&(lt=new bn,lt.layers.enable(Mt),lt.viewport=new xe,w[Mt]=lt),lt.matrix.fromArray(K.transform.matrix),lt.matrix.decompose(lt.position,lt.quaternion,lt.scale),lt.projectionMatrix.fromArray(K.projectionMatrix),lt.projectionMatrixInverse.copy(lt.projectionMatrix).invert(),lt.viewport.set(rt.x,rt.y,rt.width,rt.height),Mt===0&&(b.matrix.copy(lt.matrix),b.matrix.decompose(b.position,b.quaternion,b.scale)),dt===!0&&b.cameras.push(lt)}const ut=s.enabledFeatures;if(ut&&ut.includes("depth-sensing")){const Mt=f.getDepthInformation(mt[0]);Mt&&Mt.isValid&&Mt.texture&&_.init(t,Mt,s.renderState)}}for(let mt=0;mt<y.length;mt++){const dt=v[mt],ut=y[mt];dt!==null&&ut!==void 0&&ut.update(dt,nt,l||o)}it&&it(G,nt),nt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:nt}),g=null}const ht=new df;ht.setAnimationLoop(ct),this.setAnimationLoop=function(G){it=G},this.dispose=function(){}}}const zi=new Cn,Av=new oe;function Cv(i,t){function e(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function n(p,m){m.color.getRGB(p.fogColor.value,lf(i)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function s(p,m,x,y,v){m.isMeshBasicMaterial||m.isMeshLambertMaterial?r(p,m):m.isMeshToonMaterial?(r(p,m),f(p,m)):m.isMeshPhongMaterial?(r(p,m),h(p,m)):m.isMeshStandardMaterial?(r(p,m),u(p,m),m.isMeshPhysicalMaterial&&d(p,m,v)):m.isMeshMatcapMaterial?(r(p,m),g(p,m)):m.isMeshDepthMaterial?r(p,m):m.isMeshDistanceMaterial?(r(p,m),_(p,m)):m.isMeshNormalMaterial?r(p,m):m.isLineBasicMaterial?(o(p,m),m.isLineDashedMaterial&&a(p,m)):m.isPointsMaterial?c(p,m,x,y):m.isSpriteMaterial?l(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,e(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===un&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,e(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===un&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,e(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,e(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);const x=t.get(m),y=x.envMap,v=x.envMapRotation;y&&(p.envMap.value=y,zi.copy(v),zi.x*=-1,zi.y*=-1,zi.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(zi.y*=-1,zi.z*=-1),p.envMapRotation.value.setFromMatrix4(Av.makeRotationFromEuler(zi)),p.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap&&(p.lightMap.value=m.lightMap,p.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,p.lightMapTransform)),m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,p.aoMapTransform))}function o(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform))}function a(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function c(p,m,x,y){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*x,p.scale.value=y*.5,m.map&&(p.map.value=m.map,e(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function l(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function h(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function f(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function u(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,p.roughnessMapTransform)),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function d(p,m,x){p.ior.value=m.ior,m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===un&&p.clearcoatNormalScale.value.negate())),m.dispersion>0&&(p.dispersion.value=m.dispersion),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=x.texture,p.transmissionSamplerSize.value.set(x.width,x.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,m){m.matcap&&(p.matcap.value=m.matcap)}function _(p,m){const x=t.get(m).light;p.referencePosition.value.setFromMatrixPosition(x.matrixWorld),p.nearDistance.value=x.shadow.camera.near,p.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Rv(i,t,e,n){let s={},r={},o=[];const a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(x,y){const v=y.program;n.uniformBlockBinding(x,v)}function l(x,y){let v=s[x.id];v===void 0&&(g(x),v=h(x),s[x.id]=v,x.addEventListener("dispose",p));const M=y.program;n.updateUBOMapping(x,M);const S=t.render.frame;r[x.id]!==S&&(u(x),r[x.id]=S)}function h(x){const y=f();x.__bindingPointIndex=y;const v=i.createBuffer(),M=x.__size,S=x.usage;return i.bindBuffer(i.UNIFORM_BUFFER,v),i.bufferData(i.UNIFORM_BUFFER,M,S),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,y,v),v}function f(){for(let x=0;x<a;x++)if(o.indexOf(x)===-1)return o.push(x),x;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(x){const y=s[x.id],v=x.uniforms,M=x.__cache;i.bindBuffer(i.UNIFORM_BUFFER,y);for(let S=0,E=v.length;S<E;S++){const T=Array.isArray(v[S])?v[S]:[v[S]];for(let w=0,b=T.length;w<b;w++){const C=T[w];if(d(C,S,w,M)===!0){const L=C.__offset,D=Array.isArray(C.value)?C.value:[C.value];let k=0;for(let q=0;q<D.length;q++){const z=D[q],B=_(z);typeof z=="number"||typeof z=="boolean"?(C.__data[0]=z,i.bufferSubData(i.UNIFORM_BUFFER,L+k,C.__data)):z.isMatrix3?(C.__data[0]=z.elements[0],C.__data[1]=z.elements[1],C.__data[2]=z.elements[2],C.__data[3]=0,C.__data[4]=z.elements[3],C.__data[5]=z.elements[4],C.__data[6]=z.elements[5],C.__data[7]=0,C.__data[8]=z.elements[6],C.__data[9]=z.elements[7],C.__data[10]=z.elements[8],C.__data[11]=0):(z.toArray(C.__data,k),k+=B.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,L,C.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(x,y,v,M){const S=x.value,E=y+"_"+v;if(M[E]===void 0)return typeof S=="number"||typeof S=="boolean"?M[E]=S:M[E]=S.clone(),!0;{const T=M[E];if(typeof S=="number"||typeof S=="boolean"){if(T!==S)return M[E]=S,!0}else if(T.equals(S)===!1)return T.copy(S),!0}return!1}function g(x){const y=x.uniforms;let v=0;const M=16;for(let E=0,T=y.length;E<T;E++){const w=Array.isArray(y[E])?y[E]:[y[E]];for(let b=0,C=w.length;b<C;b++){const L=w[b],D=Array.isArray(L.value)?L.value:[L.value];for(let k=0,q=D.length;k<q;k++){const z=D[k],B=_(z),O=v%M,J=O%B.boundary,N=O+J;v+=J,N!==0&&M-N<B.storage&&(v+=M-N),L.__data=new Float32Array(B.storage/Float32Array.BYTES_PER_ELEMENT),L.__offset=v,v+=B.storage}}}const S=v%M;return S>0&&(v+=M-S),x.__size=v,x.__cache={},this}function _(x){const y={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(y.boundary=4,y.storage=4):x.isVector2?(y.boundary=8,y.storage=8):x.isVector3||x.isColor?(y.boundary=16,y.storage=12):x.isVector4?(y.boundary=16,y.storage=16):x.isMatrix3?(y.boundary=48,y.storage=48):x.isMatrix4?(y.boundary=64,y.storage=64):x.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",x),y}function p(x){const y=x.target;y.removeEventListener("dispose",p);const v=o.indexOf(y.__bindingPointIndex);o.splice(v,1),i.deleteBuffer(s[y.id]),delete s[y.id],delete r[y.id]}function m(){for(const x in s)i.deleteBuffer(s[x]);o=[],s={},r={}}return{bind:c,update:l,dispose:m}}class Pv{constructor(t={}){const{canvas:e=xp(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reverseDepthBuffer:u=!1}=t;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=o;const g=new Uint32Array(4),_=new Int32Array(4);let p=null,m=null;const x=[],y=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=xn,this.toneMapping=Ai,this.toneMappingExposure=1;const v=this;let M=!1,S=0,E=0,T=null,w=-1,b=null;const C=new xe,L=new xe;let D=null;const k=new H(0);let q=0,z=e.width,B=e.height,O=1,J=null,N=null;const it=new xe(0,0,z,B),ct=new xe(0,0,z,B);let ht=!1;const G=new Dl;let nt=!1,mt=!1;const dt=new oe,ut=new oe,Mt=new I,K=new xe,rt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let lt=!1;function St(){return T===null?O:1}let U=n;function Ft(R,X){return e.getContext(R,X)}try{const R={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${bl}`),e.addEventListener("webglcontextlost",pt,!1),e.addEventListener("webglcontextrestored",It,!1),e.addEventListener("webglcontextcreationerror",Ct,!1),U===null){const X="webgl2";if(U=Ft(X,R),U===null)throw Ft(X)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(R){throw console.error("THREE.WebGLRenderer: "+R.message),R}let Et,Pt,wt,Vt,yt,P,A,$,at,ft,ot,Bt,At,Dt,he,_t,Ut,qt,jt,Nt,ae,se,Se,V;function Tt(){Et=new N_(U),Et.init(),se=new Mv(U,Et),Pt=new R_(U,Et,t,se),wt=new _v(U,Et),Pt.reverseDepthBuffer&&u&&wt.buffers.depth.setReversed(!0),Vt=new O_(U),yt=new nv,P=new xv(U,Et,wt,yt,Pt,se,Vt),A=new I_(v),$=new U_(v),at=new Xp(U),Se=new A_(U,at),ft=new F_(U,at,Vt,Se),ot=new k_(U,ft,at,Vt),jt=new z_(U,Pt,P),_t=new P_(yt),Bt=new ev(v,A,$,Et,Pt,Se,_t),At=new Cv(v,yt),Dt=new sv,he=new hv(Et),qt=new T_(v,A,$,wt,ot,d,c),Ut=new mv(v,ot,Pt),V=new Rv(U,Vt,Pt,wt),Nt=new C_(U,Et,Vt),ae=new B_(U,Et,Vt),Vt.programs=Bt.programs,v.capabilities=Pt,v.extensions=Et,v.properties=yt,v.renderLists=Dt,v.shadowMap=Ut,v.state=wt,v.info=Vt}Tt();const st=new Tv(v,U);this.xr=st,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){const R=Et.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){const R=Et.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return O},this.setPixelRatio=function(R){R!==void 0&&(O=R,this.setSize(z,B,!1))},this.getSize=function(R){return R.set(z,B)},this.setSize=function(R,X,Q=!0){if(st.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}z=R,B=X,e.width=Math.floor(R*O),e.height=Math.floor(X*O),Q===!0&&(e.style.width=R+"px",e.style.height=X+"px"),this.setViewport(0,0,R,X)},this.getDrawingBufferSize=function(R){return R.set(z*O,B*O).floor()},this.setDrawingBufferSize=function(R,X,Q){z=R,B=X,O=Q,e.width=Math.floor(R*Q),e.height=Math.floor(X*Q),this.setViewport(0,0,R,X)},this.getCurrentViewport=function(R){return R.copy(C)},this.getViewport=function(R){return R.copy(it)},this.setViewport=function(R,X,Q,tt){R.isVector4?it.set(R.x,R.y,R.z,R.w):it.set(R,X,Q,tt),wt.viewport(C.copy(it).multiplyScalar(O).round())},this.getScissor=function(R){return R.copy(ct)},this.setScissor=function(R,X,Q,tt){R.isVector4?ct.set(R.x,R.y,R.z,R.w):ct.set(R,X,Q,tt),wt.scissor(L.copy(ct).multiplyScalar(O).round())},this.getScissorTest=function(){return ht},this.setScissorTest=function(R){wt.setScissorTest(ht=R)},this.setOpaqueSort=function(R){J=R},this.setTransparentSort=function(R){N=R},this.getClearColor=function(R){return R.copy(qt.getClearColor())},this.setClearColor=function(){qt.setClearColor.apply(qt,arguments)},this.getClearAlpha=function(){return qt.getClearAlpha()},this.setClearAlpha=function(){qt.setClearAlpha.apply(qt,arguments)},this.clear=function(R=!0,X=!0,Q=!0){let tt=0;if(R){let Y=!1;if(T!==null){const xt=T.texture.format;Y=xt===Ll||xt===Il||xt===Pl}if(Y){const xt=T.texture.type,Rt=xt===fi||xt===ns||xt===Pr||xt===Zs||xt===Al||xt===Cl,Ot=qt.getClearColor(),zt=qt.getClearAlpha(),Jt=Ot.r,ee=Ot.g,kt=Ot.b;Rt?(g[0]=Jt,g[1]=ee,g[2]=kt,g[3]=zt,U.clearBufferuiv(U.COLOR,0,g)):(_[0]=Jt,_[1]=ee,_[2]=kt,_[3]=zt,U.clearBufferiv(U.COLOR,0,_))}else tt|=U.COLOR_BUFFER_BIT}X&&(tt|=U.DEPTH_BUFFER_BIT),Q&&(tt|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),U.clear(tt)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",pt,!1),e.removeEventListener("webglcontextrestored",It,!1),e.removeEventListener("webglcontextcreationerror",Ct,!1),Dt.dispose(),he.dispose(),yt.dispose(),A.dispose(),$.dispose(),ot.dispose(),Se.dispose(),V.dispose(),Bt.dispose(),st.dispose(),st.removeEventListener("sessionstart",Xl),st.removeEventListener("sessionend",Yl),Di.stop()};function pt(R){R.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),M=!0}function It(){console.log("THREE.WebGLRenderer: Context Restored."),M=!1;const R=Vt.autoReset,X=Ut.enabled,Q=Ut.autoUpdate,tt=Ut.needsUpdate,Y=Ut.type;Tt(),Vt.autoReset=R,Ut.enabled=X,Ut.autoUpdate=Q,Ut.needsUpdate=tt,Ut.type=Y}function Ct(R){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function te(R){const X=R.target;X.removeEventListener("dispose",te),Ie(X)}function Ie(R){an(R),yt.remove(R)}function an(R){const X=yt.get(R).programs;X!==void 0&&(X.forEach(function(Q){Bt.releaseProgram(Q)}),R.isShaderMaterial&&Bt.releaseShaderCache(R))}this.renderBufferDirect=function(R,X,Q,tt,Y,xt){X===null&&(X=rt);const Rt=Y.isMesh&&Y.matrixWorld.determinant()<0,Ot=Gf(R,X,Q,tt,Y);wt.setMaterial(tt,Rt);let zt=Q.index,Jt=1;if(tt.wireframe===!0){if(zt=ft.getWireframeAttribute(Q),zt===void 0)return;Jt=2}const ee=Q.drawRange,kt=Q.attributes.position;let ue=ee.start*Jt,be=(ee.start+ee.count)*Jt;xt!==null&&(ue=Math.max(ue,xt.start*Jt),be=Math.min(be,(xt.start+xt.count)*Jt)),zt!==null?(ue=Math.max(ue,0),be=Math.min(be,zt.count)):kt!=null&&(ue=Math.max(ue,0),be=Math.min(be,kt.count));const Ee=be-ue;if(Ee<0||Ee===1/0)return;Se.setup(Y,tt,Ot,Q,zt);let _n,fe=Nt;if(zt!==null&&(_n=at.get(zt),fe=ae,fe.setIndex(_n)),Y.isMesh)tt.wireframe===!0?(wt.setLineWidth(tt.wireframeLinewidth*St()),fe.setMode(U.LINES)):fe.setMode(U.TRIANGLES);else if(Y.isLine){let Ht=tt.linewidth;Ht===void 0&&(Ht=1),wt.setLineWidth(Ht*St()),Y.isLineSegments?fe.setMode(U.LINES):Y.isLineLoop?fe.setMode(U.LINE_LOOP):fe.setMode(U.LINE_STRIP)}else Y.isPoints?fe.setMode(U.POINTS):Y.isSprite&&fe.setMode(U.TRIANGLES);if(Y.isBatchedMesh)if(Y._multiDrawInstances!==null)fe.renderMultiDrawInstances(Y._multiDrawStarts,Y._multiDrawCounts,Y._multiDrawCount,Y._multiDrawInstances);else if(Et.get("WEBGL_multi_draw"))fe.renderMultiDraw(Y._multiDrawStarts,Y._multiDrawCounts,Y._multiDrawCount);else{const Ht=Y._multiDrawStarts,jn=Y._multiDrawCounts,pe=Y._multiDrawCount,Fn=zt?at.get(zt).bytesPerElement:1,hs=yt.get(tt).currentProgram.getUniforms();for(let Mn=0;Mn<pe;Mn++)hs.setValue(U,"_gl_DrawID",Mn),fe.render(Ht[Mn]/Fn,jn[Mn])}else if(Y.isInstancedMesh)fe.renderInstances(ue,Ee,Y.count);else if(Q.isInstancedBufferGeometry){const Ht=Q._maxInstanceCount!==void 0?Q._maxInstanceCount:1/0,jn=Math.min(Q.instanceCount,Ht);fe.renderInstances(ue,Ee,jn)}else fe.render(ue,Ee)};function ge(R,X,Q){R.transparent===!0&&R.side===nn&&R.forceSinglePass===!1?(R.side=un,R.needsUpdate=!0,zr(R,X,Q),R.side=Pi,R.needsUpdate=!0,zr(R,X,Q),R.side=nn):zr(R,X,Q)}this.compile=function(R,X,Q=null){Q===null&&(Q=R),m=he.get(Q),m.init(X),y.push(m),Q.traverseVisible(function(Y){Y.isLight&&Y.layers.test(X.layers)&&(m.pushLight(Y),Y.castShadow&&m.pushShadow(Y))}),R!==Q&&R.traverseVisible(function(Y){Y.isLight&&Y.layers.test(X.layers)&&(m.pushLight(Y),Y.castShadow&&m.pushShadow(Y))}),m.setupLights();const tt=new Set;return R.traverse(function(Y){if(!(Y.isMesh||Y.isPoints||Y.isLine||Y.isSprite))return;const xt=Y.material;if(xt)if(Array.isArray(xt))for(let Rt=0;Rt<xt.length;Rt++){const Ot=xt[Rt];ge(Ot,Q,Y),tt.add(Ot)}else ge(xt,Q,Y),tt.add(xt)}),y.pop(),m=null,tt},this.compileAsync=function(R,X,Q=null){const tt=this.compile(R,X,Q);return new Promise(Y=>{function xt(){if(tt.forEach(function(Rt){yt.get(Rt).currentProgram.isReady()&&tt.delete(Rt)}),tt.size===0){Y(R);return}setTimeout(xt,10)}Et.get("KHR_parallel_shader_compile")!==null?xt():setTimeout(xt,10)})};let Nn=null;function Zn(R){Nn&&Nn(R)}function Xl(){Di.stop()}function Yl(){Di.start()}const Di=new df;Di.setAnimationLoop(Zn),typeof self<"u"&&Di.setContext(self),this.setAnimationLoop=function(R){Nn=R,st.setAnimationLoop(R),R===null?Di.stop():Di.start()},st.addEventListener("sessionstart",Xl),st.addEventListener("sessionend",Yl),this.render=function(R,X){if(X!==void 0&&X.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(M===!0)return;if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),X.parent===null&&X.matrixWorldAutoUpdate===!0&&X.updateMatrixWorld(),st.enabled===!0&&st.isPresenting===!0&&(st.cameraAutoUpdate===!0&&st.updateCamera(X),X=st.getCamera()),R.isScene===!0&&R.onBeforeRender(v,R,X,T),m=he.get(R,y.length),m.init(X),y.push(m),ut.multiplyMatrices(X.projectionMatrix,X.matrixWorldInverse),G.setFromProjectionMatrix(ut),mt=this.localClippingEnabled,nt=_t.init(this.clippingPlanes,mt),p=Dt.get(R,x.length),p.init(),x.push(p),st.enabled===!0&&st.isPresenting===!0){const xt=v.xr.getDepthSensingMesh();xt!==null&&la(xt,X,-1/0,v.sortObjects)}la(R,X,0,v.sortObjects),p.finish(),v.sortObjects===!0&&p.sort(J,N),lt=st.enabled===!1||st.isPresenting===!1||st.hasDepthSensing()===!1,lt&&qt.addToRenderList(p,R),this.info.render.frame++,nt===!0&&_t.beginShadows();const Q=m.state.shadowsArray;Ut.render(Q,R,X),nt===!0&&_t.endShadows(),this.info.autoReset===!0&&this.info.reset();const tt=p.opaque,Y=p.transmissive;if(m.setupLights(),X.isArrayCamera){const xt=X.cameras;if(Y.length>0)for(let Rt=0,Ot=xt.length;Rt<Ot;Rt++){const zt=xt[Rt];$l(tt,Y,R,zt)}lt&&qt.render(R);for(let Rt=0,Ot=xt.length;Rt<Ot;Rt++){const zt=xt[Rt];ql(p,R,zt,zt.viewport)}}else Y.length>0&&$l(tt,Y,R,X),lt&&qt.render(R),ql(p,R,X);T!==null&&(P.updateMultisampleRenderTarget(T),P.updateRenderTargetMipmap(T)),R.isScene===!0&&R.onAfterRender(v,R,X),Se.resetDefaultState(),w=-1,b=null,y.pop(),y.length>0?(m=y[y.length-1],nt===!0&&_t.setGlobalState(v.clippingPlanes,m.state.camera)):m=null,x.pop(),x.length>0?p=x[x.length-1]:p=null};function la(R,X,Q,tt){if(R.visible===!1)return;if(R.layers.test(X.layers)){if(R.isGroup)Q=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(X);else if(R.isLight)m.pushLight(R),R.castShadow&&m.pushShadow(R);else if(R.isSprite){if(!R.frustumCulled||G.intersectsSprite(R)){tt&&K.setFromMatrixPosition(R.matrixWorld).applyMatrix4(ut);const Rt=ot.update(R),Ot=R.material;Ot.visible&&p.push(R,Rt,Ot,Q,K.z,null)}}else if((R.isMesh||R.isLine||R.isPoints)&&(!R.frustumCulled||G.intersectsObject(R))){const Rt=ot.update(R),Ot=R.material;if(tt&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),K.copy(R.boundingSphere.center)):(Rt.boundingSphere===null&&Rt.computeBoundingSphere(),K.copy(Rt.boundingSphere.center)),K.applyMatrix4(R.matrixWorld).applyMatrix4(ut)),Array.isArray(Ot)){const zt=Rt.groups;for(let Jt=0,ee=zt.length;Jt<ee;Jt++){const kt=zt[Jt],ue=Ot[kt.materialIndex];ue&&ue.visible&&p.push(R,Rt,ue,Q,K.z,kt)}}else Ot.visible&&p.push(R,Rt,Ot,Q,K.z,null)}}const xt=R.children;for(let Rt=0,Ot=xt.length;Rt<Ot;Rt++)la(xt[Rt],X,Q,tt)}function ql(R,X,Q,tt){const Y=R.opaque,xt=R.transmissive,Rt=R.transparent;m.setupLightsView(Q),nt===!0&&_t.setGlobalState(v.clippingPlanes,Q),tt&&wt.viewport(C.copy(tt)),Y.length>0&&Or(Y,X,Q),xt.length>0&&Or(xt,X,Q),Rt.length>0&&Or(Rt,X,Q),wt.buffers.depth.setTest(!0),wt.buffers.depth.setMask(!0),wt.buffers.color.setMask(!0),wt.setPolygonOffset(!1)}function $l(R,X,Q,tt){if((Q.isScene===!0?Q.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[tt.id]===void 0&&(m.state.transmissionRenderTarget[tt.id]=new Gn(1,1,{generateMipmaps:!0,type:Et.has("EXT_color_buffer_half_float")||Et.has("EXT_color_buffer_float")?li:fi,minFilter:Zi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ce.workingColorSpace}));const xt=m.state.transmissionRenderTarget[tt.id],Rt=tt.viewport||C;xt.setSize(Rt.z,Rt.w);const Ot=v.getRenderTarget();v.setRenderTarget(xt),v.getClearColor(k),q=v.getClearAlpha(),q<1&&v.setClearColor(16777215,.5),v.clear(),lt&&qt.render(Q);const zt=v.toneMapping;v.toneMapping=Ai;const Jt=tt.viewport;if(tt.viewport!==void 0&&(tt.viewport=void 0),m.setupLightsView(tt),nt===!0&&_t.setGlobalState(v.clippingPlanes,tt),Or(R,Q,tt),P.updateMultisampleRenderTarget(xt),P.updateRenderTargetMipmap(xt),Et.has("WEBGL_multisampled_render_to_texture")===!1){let ee=!1;for(let kt=0,ue=X.length;kt<ue;kt++){const be=X[kt],Ee=be.object,_n=be.geometry,fe=be.material,Ht=be.group;if(fe.side===nn&&Ee.layers.test(tt.layers)){const jn=fe.side;fe.side=un,fe.needsUpdate=!0,Zl(Ee,Q,tt,_n,fe,Ht),fe.side=jn,fe.needsUpdate=!0,ee=!0}}ee===!0&&(P.updateMultisampleRenderTarget(xt),P.updateRenderTargetMipmap(xt))}v.setRenderTarget(Ot),v.setClearColor(k,q),Jt!==void 0&&(tt.viewport=Jt),v.toneMapping=zt}function Or(R,X,Q){const tt=X.isScene===!0?X.overrideMaterial:null;for(let Y=0,xt=R.length;Y<xt;Y++){const Rt=R[Y],Ot=Rt.object,zt=Rt.geometry,Jt=tt===null?Rt.material:tt,ee=Rt.group;Ot.layers.test(Q.layers)&&Zl(Ot,X,Q,zt,Jt,ee)}}function Zl(R,X,Q,tt,Y,xt){R.onBeforeRender(v,X,Q,tt,Y,xt),R.modelViewMatrix.multiplyMatrices(Q.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),Y.onBeforeRender(v,X,Q,tt,R,xt),Y.transparent===!0&&Y.side===nn&&Y.forceSinglePass===!1?(Y.side=un,Y.needsUpdate=!0,v.renderBufferDirect(Q,X,tt,Y,R,xt),Y.side=Pi,Y.needsUpdate=!0,v.renderBufferDirect(Q,X,tt,Y,R,xt),Y.side=nn):v.renderBufferDirect(Q,X,tt,Y,R,xt),R.onAfterRender(v,X,Q,tt,Y,xt)}function zr(R,X,Q){X.isScene!==!0&&(X=rt);const tt=yt.get(R),Y=m.state.lights,xt=m.state.shadowsArray,Rt=Y.state.version,Ot=Bt.getParameters(R,Y.state,xt,X,Q),zt=Bt.getProgramCacheKey(Ot);let Jt=tt.programs;tt.environment=R.isMeshStandardMaterial?X.environment:null,tt.fog=X.fog,tt.envMap=(R.isMeshStandardMaterial?$:A).get(R.envMap||tt.environment),tt.envMapRotation=tt.environment!==null&&R.envMap===null?X.environmentRotation:R.envMapRotation,Jt===void 0&&(R.addEventListener("dispose",te),Jt=new Map,tt.programs=Jt);let ee=Jt.get(zt);if(ee!==void 0){if(tt.currentProgram===ee&&tt.lightsStateVersion===Rt)return Kl(R,Ot),ee}else Ot.uniforms=Bt.getUniforms(R),R.onBeforeCompile(Ot,v),ee=Bt.acquireProgram(Ot,zt),Jt.set(zt,ee),tt.uniforms=Ot.uniforms;const kt=tt.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(kt.clippingPlanes=_t.uniform),Kl(R,Ot),tt.needsLights=Wf(R),tt.lightsStateVersion=Rt,tt.needsLights&&(kt.ambientLightColor.value=Y.state.ambient,kt.lightProbe.value=Y.state.probe,kt.directionalLights.value=Y.state.directional,kt.directionalLightShadows.value=Y.state.directionalShadow,kt.spotLights.value=Y.state.spot,kt.spotLightShadows.value=Y.state.spotShadow,kt.rectAreaLights.value=Y.state.rectArea,kt.ltc_1.value=Y.state.rectAreaLTC1,kt.ltc_2.value=Y.state.rectAreaLTC2,kt.pointLights.value=Y.state.point,kt.pointLightShadows.value=Y.state.pointShadow,kt.hemisphereLights.value=Y.state.hemi,kt.directionalShadowMap.value=Y.state.directionalShadowMap,kt.directionalShadowMatrix.value=Y.state.directionalShadowMatrix,kt.spotShadowMap.value=Y.state.spotShadowMap,kt.spotLightMatrix.value=Y.state.spotLightMatrix,kt.spotLightMap.value=Y.state.spotLightMap,kt.pointShadowMap.value=Y.state.pointShadowMap,kt.pointShadowMatrix.value=Y.state.pointShadowMatrix),tt.currentProgram=ee,tt.uniformsList=null,ee}function jl(R){if(R.uniformsList===null){const X=R.currentProgram.getUniforms();R.uniformsList=Uo.seqWithValue(X.seq,R.uniforms)}return R.uniformsList}function Kl(R,X){const Q=yt.get(R);Q.outputColorSpace=X.outputColorSpace,Q.batching=X.batching,Q.batchingColor=X.batchingColor,Q.instancing=X.instancing,Q.instancingColor=X.instancingColor,Q.instancingMorph=X.instancingMorph,Q.skinning=X.skinning,Q.morphTargets=X.morphTargets,Q.morphNormals=X.morphNormals,Q.morphColors=X.morphColors,Q.morphTargetsCount=X.morphTargetsCount,Q.numClippingPlanes=X.numClippingPlanes,Q.numIntersection=X.numClipIntersection,Q.vertexAlphas=X.vertexAlphas,Q.vertexTangents=X.vertexTangents,Q.toneMapping=X.toneMapping}function Gf(R,X,Q,tt,Y){X.isScene!==!0&&(X=rt),P.resetTextureUnits();const xt=X.fog,Rt=tt.isMeshStandardMaterial?X.environment:null,Ot=T===null?v.outputColorSpace:T.isXRRenderTarget===!0?T.texture.colorSpace:er,zt=(tt.isMeshStandardMaterial?$:A).get(tt.envMap||Rt),Jt=tt.vertexColors===!0&&!!Q.attributes.color&&Q.attributes.color.itemSize===4,ee=!!Q.attributes.tangent&&(!!tt.normalMap||tt.anisotropy>0),kt=!!Q.morphAttributes.position,ue=!!Q.morphAttributes.normal,be=!!Q.morphAttributes.color;let Ee=Ai;tt.toneMapped&&(T===null||T.isXRRenderTarget===!0)&&(Ee=v.toneMapping);const _n=Q.morphAttributes.position||Q.morphAttributes.normal||Q.morphAttributes.color,fe=_n!==void 0?_n.length:0,Ht=yt.get(tt),jn=m.state.lights;if(nt===!0&&(mt===!0||R!==b)){const Rn=R===b&&tt.id===w;_t.setState(tt,R,Rn)}let pe=!1;tt.version===Ht.__version?(Ht.needsLights&&Ht.lightsStateVersion!==jn.state.version||Ht.outputColorSpace!==Ot||Y.isBatchedMesh&&Ht.batching===!1||!Y.isBatchedMesh&&Ht.batching===!0||Y.isBatchedMesh&&Ht.batchingColor===!0&&Y.colorTexture===null||Y.isBatchedMesh&&Ht.batchingColor===!1&&Y.colorTexture!==null||Y.isInstancedMesh&&Ht.instancing===!1||!Y.isInstancedMesh&&Ht.instancing===!0||Y.isSkinnedMesh&&Ht.skinning===!1||!Y.isSkinnedMesh&&Ht.skinning===!0||Y.isInstancedMesh&&Ht.instancingColor===!0&&Y.instanceColor===null||Y.isInstancedMesh&&Ht.instancingColor===!1&&Y.instanceColor!==null||Y.isInstancedMesh&&Ht.instancingMorph===!0&&Y.morphTexture===null||Y.isInstancedMesh&&Ht.instancingMorph===!1&&Y.morphTexture!==null||Ht.envMap!==zt||tt.fog===!0&&Ht.fog!==xt||Ht.numClippingPlanes!==void 0&&(Ht.numClippingPlanes!==_t.numPlanes||Ht.numIntersection!==_t.numIntersection)||Ht.vertexAlphas!==Jt||Ht.vertexTangents!==ee||Ht.morphTargets!==kt||Ht.morphNormals!==ue||Ht.morphColors!==be||Ht.toneMapping!==Ee||Ht.morphTargetsCount!==fe)&&(pe=!0):(pe=!0,Ht.__version=tt.version);let Fn=Ht.currentProgram;pe===!0&&(Fn=zr(tt,X,Y));let hs=!1,Mn=!1,cr=!1;const Te=Fn.getUniforms(),Wn=Ht.uniforms;if(wt.useProgram(Fn.program)&&(hs=!0,Mn=!0,cr=!0),tt.id!==w&&(w=tt.id,Mn=!0),hs||b!==R){wt.buffers.depth.getReversed()?(dt.copy(R.projectionMatrix),yp(dt),wp(dt),Te.setValue(U,"projectionMatrix",dt)):Te.setValue(U,"projectionMatrix",R.projectionMatrix),Te.setValue(U,"viewMatrix",R.matrixWorldInverse);const gi=Te.map.cameraPosition;gi!==void 0&&gi.setValue(U,Mt.setFromMatrixPosition(R.matrixWorld)),Pt.logarithmicDepthBuffer&&Te.setValue(U,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(tt.isMeshPhongMaterial||tt.isMeshToonMaterial||tt.isMeshLambertMaterial||tt.isMeshBasicMaterial||tt.isMeshStandardMaterial||tt.isShaderMaterial)&&Te.setValue(U,"isOrthographic",R.isOrthographicCamera===!0),b!==R&&(b=R,Mn=!0,cr=!0)}if(Y.isSkinnedMesh){Te.setOptional(U,Y,"bindMatrix"),Te.setOptional(U,Y,"bindMatrixInverse");const Rn=Y.skeleton;Rn&&(Rn.boneTexture===null&&Rn.computeBoneTexture(),Te.setValue(U,"boneTexture",Rn.boneTexture,P))}Y.isBatchedMesh&&(Te.setOptional(U,Y,"batchingTexture"),Te.setValue(U,"batchingTexture",Y._matricesTexture,P),Te.setOptional(U,Y,"batchingIdTexture"),Te.setValue(U,"batchingIdTexture",Y._indirectTexture,P),Te.setOptional(U,Y,"batchingColorTexture"),Y._colorsTexture!==null&&Te.setValue(U,"batchingColorTexture",Y._colorsTexture,P));const lr=Q.morphAttributes;if((lr.position!==void 0||lr.normal!==void 0||lr.color!==void 0)&&jt.update(Y,Q,Fn),(Mn||Ht.receiveShadow!==Y.receiveShadow)&&(Ht.receiveShadow=Y.receiveShadow,Te.setValue(U,"receiveShadow",Y.receiveShadow)),tt.isMeshGouraudMaterial&&tt.envMap!==null&&(Wn.envMap.value=zt,Wn.flipEnvMap.value=zt.isCubeTexture&&zt.isRenderTargetTexture===!1?-1:1),tt.isMeshStandardMaterial&&tt.envMap===null&&X.environment!==null&&(Wn.envMapIntensity.value=X.environmentIntensity),Mn&&(Te.setValue(U,"toneMappingExposure",v.toneMappingExposure),Ht.needsLights&&Vf(Wn,cr),xt&&tt.fog===!0&&At.refreshFogUniforms(Wn,xt),At.refreshMaterialUniforms(Wn,tt,O,B,m.state.transmissionRenderTarget[R.id]),Uo.upload(U,jl(Ht),Wn,P)),tt.isShaderMaterial&&tt.uniformsNeedUpdate===!0&&(Uo.upload(U,jl(Ht),Wn,P),tt.uniformsNeedUpdate=!1),tt.isSpriteMaterial&&Te.setValue(U,"center",Y.center),Te.setValue(U,"modelViewMatrix",Y.modelViewMatrix),Te.setValue(U,"normalMatrix",Y.normalMatrix),Te.setValue(U,"modelMatrix",Y.matrixWorld),tt.isShaderMaterial||tt.isRawShaderMaterial){const Rn=tt.uniformsGroups;for(let gi=0,_i=Rn.length;gi<_i;gi++){const Jl=Rn[gi];V.update(Jl,Fn),V.bind(Jl,Fn)}}return Fn}function Vf(R,X){R.ambientLightColor.needsUpdate=X,R.lightProbe.needsUpdate=X,R.directionalLights.needsUpdate=X,R.directionalLightShadows.needsUpdate=X,R.pointLights.needsUpdate=X,R.pointLightShadows.needsUpdate=X,R.spotLights.needsUpdate=X,R.spotLightShadows.needsUpdate=X,R.rectAreaLights.needsUpdate=X,R.hemisphereLights.needsUpdate=X}function Wf(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return S},this.getActiveMipmapLevel=function(){return E},this.getRenderTarget=function(){return T},this.setRenderTargetTextures=function(R,X,Q){yt.get(R.texture).__webglTexture=X,yt.get(R.depthTexture).__webglTexture=Q;const tt=yt.get(R);tt.__hasExternalTextures=!0,tt.__autoAllocateDepthBuffer=Q===void 0,tt.__autoAllocateDepthBuffer||Et.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),tt.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(R,X){const Q=yt.get(R);Q.__webglFramebuffer=X,Q.__useDefaultFramebuffer=X===void 0},this.setRenderTarget=function(R,X=0,Q=0){T=R,S=X,E=Q;let tt=!0,Y=null,xt=!1,Rt=!1;if(R){const zt=yt.get(R);if(zt.__useDefaultFramebuffer!==void 0)wt.bindFramebuffer(U.FRAMEBUFFER,null),tt=!1;else if(zt.__webglFramebuffer===void 0)P.setupRenderTarget(R);else if(zt.__hasExternalTextures)P.rebindTextures(R,yt.get(R.texture).__webglTexture,yt.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){const kt=R.depthTexture;if(zt.__boundDepthTexture!==kt){if(kt!==null&&yt.has(kt)&&(R.width!==kt.image.width||R.height!==kt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");P.setupDepthRenderbuffer(R)}}const Jt=R.texture;(Jt.isData3DTexture||Jt.isDataArrayTexture||Jt.isCompressedArrayTexture)&&(Rt=!0);const ee=yt.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(ee[X])?Y=ee[X][Q]:Y=ee[X],xt=!0):R.samples>0&&P.useMultisampledRTT(R)===!1?Y=yt.get(R).__webglMultisampledFramebuffer:Array.isArray(ee)?Y=ee[Q]:Y=ee,C.copy(R.viewport),L.copy(R.scissor),D=R.scissorTest}else C.copy(it).multiplyScalar(O).floor(),L.copy(ct).multiplyScalar(O).floor(),D=ht;if(wt.bindFramebuffer(U.FRAMEBUFFER,Y)&&tt&&wt.drawBuffers(R,Y),wt.viewport(C),wt.scissor(L),wt.setScissorTest(D),xt){const zt=yt.get(R.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+X,zt.__webglTexture,Q)}else if(Rt){const zt=yt.get(R.texture),Jt=X||0;U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,zt.__webglTexture,Q||0,Jt)}w=-1},this.readRenderTargetPixels=function(R,X,Q,tt,Y,xt,Rt){if(!(R&&R.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ot=yt.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Rt!==void 0&&(Ot=Ot[Rt]),Ot){wt.bindFramebuffer(U.FRAMEBUFFER,Ot);try{const zt=R.texture,Jt=zt.format,ee=zt.type;if(!Pt.textureFormatReadable(Jt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Pt.textureTypeReadable(ee)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}X>=0&&X<=R.width-tt&&Q>=0&&Q<=R.height-Y&&U.readPixels(X,Q,tt,Y,se.convert(Jt),se.convert(ee),xt)}finally{const zt=T!==null?yt.get(T).__webglFramebuffer:null;wt.bindFramebuffer(U.FRAMEBUFFER,zt)}}},this.readRenderTargetPixelsAsync=async function(R,X,Q,tt,Y,xt,Rt){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ot=yt.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Rt!==void 0&&(Ot=Ot[Rt]),Ot){const zt=R.texture,Jt=zt.format,ee=zt.type;if(!Pt.textureFormatReadable(Jt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Pt.textureTypeReadable(ee))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(X>=0&&X<=R.width-tt&&Q>=0&&Q<=R.height-Y){wt.bindFramebuffer(U.FRAMEBUFFER,Ot);const kt=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,kt),U.bufferData(U.PIXEL_PACK_BUFFER,xt.byteLength,U.STREAM_READ),U.readPixels(X,Q,tt,Y,se.convert(Jt),se.convert(ee),0);const ue=T!==null?yt.get(T).__webglFramebuffer:null;wt.bindFramebuffer(U.FRAMEBUFFER,ue);const be=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await Mp(U,be,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,kt),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,xt),U.deleteBuffer(kt),U.deleteSync(be),xt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(R,X=null,Q=0){R.isTexture!==!0&&(yr("WebGLRenderer: copyFramebufferToTexture function signature has changed."),X=arguments[0]||null,R=arguments[1]);const tt=Math.pow(2,-Q),Y=Math.floor(R.image.width*tt),xt=Math.floor(R.image.height*tt),Rt=X!==null?X.x:0,Ot=X!==null?X.y:0;P.setTexture2D(R,0),U.copyTexSubImage2D(U.TEXTURE_2D,Q,0,0,Rt,Ot,Y,xt),wt.unbindTexture()},this.copyTextureToTexture=function(R,X,Q=null,tt=null,Y=0){R.isTexture!==!0&&(yr("WebGLRenderer: copyTextureToTexture function signature has changed."),tt=arguments[0]||null,R=arguments[1],X=arguments[2],Y=arguments[3]||0,Q=null);let xt,Rt,Ot,zt,Jt,ee,kt,ue,be;const Ee=R.isCompressedTexture?R.mipmaps[Y]:R.image;Q!==null?(xt=Q.max.x-Q.min.x,Rt=Q.max.y-Q.min.y,Ot=Q.isBox3?Q.max.z-Q.min.z:1,zt=Q.min.x,Jt=Q.min.y,ee=Q.isBox3?Q.min.z:0):(xt=Ee.width,Rt=Ee.height,Ot=Ee.depth||1,zt=0,Jt=0,ee=0),tt!==null?(kt=tt.x,ue=tt.y,be=tt.z):(kt=0,ue=0,be=0);const _n=se.convert(X.format),fe=se.convert(X.type);let Ht;X.isData3DTexture?(P.setTexture3D(X,0),Ht=U.TEXTURE_3D):X.isDataArrayTexture||X.isCompressedArrayTexture?(P.setTexture2DArray(X,0),Ht=U.TEXTURE_2D_ARRAY):(P.setTexture2D(X,0),Ht=U.TEXTURE_2D),U.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,X.flipY),U.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,X.premultiplyAlpha),U.pixelStorei(U.UNPACK_ALIGNMENT,X.unpackAlignment);const jn=U.getParameter(U.UNPACK_ROW_LENGTH),pe=U.getParameter(U.UNPACK_IMAGE_HEIGHT),Fn=U.getParameter(U.UNPACK_SKIP_PIXELS),hs=U.getParameter(U.UNPACK_SKIP_ROWS),Mn=U.getParameter(U.UNPACK_SKIP_IMAGES);U.pixelStorei(U.UNPACK_ROW_LENGTH,Ee.width),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,Ee.height),U.pixelStorei(U.UNPACK_SKIP_PIXELS,zt),U.pixelStorei(U.UNPACK_SKIP_ROWS,Jt),U.pixelStorei(U.UNPACK_SKIP_IMAGES,ee);const cr=R.isDataArrayTexture||R.isData3DTexture,Te=X.isDataArrayTexture||X.isData3DTexture;if(R.isRenderTargetTexture||R.isDepthTexture){const Wn=yt.get(R),lr=yt.get(X),Rn=yt.get(Wn.__renderTarget),gi=yt.get(lr.__renderTarget);wt.bindFramebuffer(U.READ_FRAMEBUFFER,Rn.__webglFramebuffer),wt.bindFramebuffer(U.DRAW_FRAMEBUFFER,gi.__webglFramebuffer);for(let _i=0;_i<Ot;_i++)cr&&U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,yt.get(R).__webglTexture,Y,ee+_i),R.isDepthTexture?(Te&&U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,yt.get(X).__webglTexture,Y,be+_i),U.blitFramebuffer(zt,Jt,xt,Rt,kt,ue,xt,Rt,U.DEPTH_BUFFER_BIT,U.NEAREST)):Te?U.copyTexSubImage3D(Ht,Y,kt,ue,be+_i,zt,Jt,xt,Rt):U.copyTexSubImage2D(Ht,Y,kt,ue,be+_i,zt,Jt,xt,Rt);wt.bindFramebuffer(U.READ_FRAMEBUFFER,null),wt.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else Te?R.isDataTexture||R.isData3DTexture?U.texSubImage3D(Ht,Y,kt,ue,be,xt,Rt,Ot,_n,fe,Ee.data):X.isCompressedArrayTexture?U.compressedTexSubImage3D(Ht,Y,kt,ue,be,xt,Rt,Ot,_n,Ee.data):U.texSubImage3D(Ht,Y,kt,ue,be,xt,Rt,Ot,_n,fe,Ee):R.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,Y,kt,ue,xt,Rt,_n,fe,Ee.data):R.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,Y,kt,ue,Ee.width,Ee.height,_n,Ee.data):U.texSubImage2D(U.TEXTURE_2D,Y,kt,ue,xt,Rt,_n,fe,Ee);U.pixelStorei(U.UNPACK_ROW_LENGTH,jn),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,pe),U.pixelStorei(U.UNPACK_SKIP_PIXELS,Fn),U.pixelStorei(U.UNPACK_SKIP_ROWS,hs),U.pixelStorei(U.UNPACK_SKIP_IMAGES,Mn),Y===0&&X.generateMipmaps&&U.generateMipmap(Ht),wt.unbindTexture()},this.copyTextureToTexture3D=function(R,X,Q=null,tt=null,Y=0){return R.isTexture!==!0&&(yr("WebGLRenderer: copyTextureToTexture3D function signature has changed."),Q=arguments[0]||null,tt=arguments[1]||null,R=arguments[2],X=arguments[3],Y=arguments[4]||0),yr('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(R,X,Q,tt,Y)},this.initRenderTarget=function(R){yt.get(R).__webglFramebuffer===void 0&&P.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?P.setTextureCube(R,0):R.isData3DTexture?P.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?P.setTexture2DArray(R,0):P.setTexture2D(R,0),wt.unbindTexture()},this.resetState=function(){S=0,E=0,T=null,wt.reset(),Se.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return oi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorspace=ce._getDrawingBufferColorSpace(t),e.unpackColorSpace=ce._getUnpackColorSpace()}}class Fl{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new H(t),this.density=e}clone(){return new Fl(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class vf extends Xe{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Cn,this.environmentIntensity=1,this.environmentRotation=new Cn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class Iv extends dn{constructor(t=null,e=1,n=1,s,r,o,a,c,l=Tn,h=Tn,f,u){super(null,o,a,c,l,h,s,r,f,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class pn extends Le{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const Es=new oe,iu=new oe,co=[],su=new cs,Lv=new oe,mr=new Lt,gr=new ir;class $n extends Lt{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new pn(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Lv)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new cs),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Es),su.copy(t.boundingBox).applyMatrix4(Es),this.boundingBox.union(su)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new ir),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Es),gr.copy(t.boundingSphere).applyMatrix4(Es),this.boundingSphere.union(gr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){const n=this.matrixWorld,s=this.count;if(mr.geometry=this.geometry,mr.material=this.material,mr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),gr.copy(this.boundingSphere),gr.applyMatrix4(n),t.ray.intersectsSphere(gr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Es),iu.multiplyMatrices(n,Es),mr.matrixWorld=iu,mr.raycast(t,co);for(let o=0,a=co.length;o<a;o++){const c=co[o];c.instanceId=r,c.object=this,e.push(c)}co.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new pn(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Iv(new Float32Array(s*this.count),s,this.count,Rl,Yn));const r=this.morphTexture.source.data.data;let o=0;for(let l=0;l<n.length;l++)o+=n[l];const a=this.geometry.morphTargetsRelative?1:1-o,c=s*t;r[c]=a,r.set(n,c+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}}class xf extends sr{static get type(){return"LineBasicMaterial"}constructor(t){super(),this.isLineBasicMaterial=!0,this.color=new H(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const qo=new I,$o=new I,ru=new oe,_r=new sf,lo=new ir,Xa=new I,ou=new I;class Dv extends Xe{constructor(t=new Pe,e=new xf){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)qo.fromBufferAttribute(e,s-1),$o.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=qo.distanceTo($o);t.setAttribute("lineDistance",new ie(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){const n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),lo.copy(n.boundingSphere),lo.applyMatrix4(s),lo.radius+=r,t.ray.intersectsSphere(lo)===!1)return;ru.copy(s).invert(),_r.copy(t.ray).applyMatrix4(ru);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,h=n.index,u=n.attributes.position;if(h!==null){const d=Math.max(0,o.start),g=Math.min(h.count,o.start+o.count);for(let _=d,p=g-1;_<p;_+=l){const m=h.getX(_),x=h.getX(_+1),y=ho(this,t,_r,c,m,x);y&&e.push(y)}if(this.isLineLoop){const _=h.getX(g-1),p=h.getX(d),m=ho(this,t,_r,c,_,p);m&&e.push(m)}}else{const d=Math.max(0,o.start),g=Math.min(u.count,o.start+o.count);for(let _=d,p=g-1;_<p;_+=l){const m=ho(this,t,_r,c,_,_+1);m&&e.push(m)}if(this.isLineLoop){const _=ho(this,t,_r,c,g-1,d);_&&e.push(_)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function ho(i,t,e,n,s,r){const o=i.geometry.attributes.position;if(qo.fromBufferAttribute(o,s),$o.fromBufferAttribute(o,r),e.distanceSqToSegment(qo,$o,Xa,ou)>n)return;Xa.applyMatrix4(i.matrixWorld);const c=t.ray.origin.distanceTo(Xa);if(!(c<t.near||c>t.far))return{distance:c,point:ou.clone().applyMatrix4(i.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:i}}const au=new I,cu=new I;class Uv extends Dv{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)au.fromBufferAttribute(e,s),cu.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+au.distanceTo(cu);t.setAttribute("lineDistance",new ie(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class oa extends dn{constructor(t,e,n,s,r,o,a,c,l){super(t,e,n,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Nv{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){const n=this.getLengths();let s=0;const r=n.length;let o;e?o=e:o=t*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=n[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===o)return s/(r-1);const h=n[s],u=n[s+1]-h,d=(o-h)/u;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);const o=this.getPoint(s),a=this.getPoint(r),c=e||(o.isVector2?new Yt:new I);return c.copy(a).sub(o).normalize(),c}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){const n=new I,s=[],r=[],o=[],a=new I,c=new oe;for(let d=0;d<=t;d++){const g=d/t;s[d]=this.getTangentAt(g,new I)}r[0]=new I,o[0]=new I;let l=Number.MAX_VALUE;const h=Math.abs(s[0].x),f=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=l&&(l=h,n.set(1,0,0)),f<=l&&(l=f,n.set(0,1,0)),u<=l&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();const g=Math.acos(en(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(c.makeRotationAxis(a,g))}o[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(en(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(d=-d);for(let g=1;g<=t;g++)r[g].applyMatrix4(c.makeRotationAxis(s[g],d*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}function Bl(){let i=0,t=0,e=0,n=0;function s(r,o,a,c){i=r,t=a,e=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,h,f){let u=(o-r)/l-(a-r)/(l+h)+(a-o)/h,d=(a-o)/h-(c-o)/(h+f)+(c-a)/f;u*=h,d*=h,s(o,a,u,d)},calc:function(r){const o=r*r,a=o*r;return i+t*r+e*o+n*a}}}const uo=new I,Ya=new Bl,qa=new Bl,$a=new Bl;class Fv extends Nv{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new I){const n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t;let a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,h;this.closed||a>0?l=s[(a-1)%r]:(uo.subVectors(s[0],s[1]).add(s[0]),l=uo);const f=s[a%r],u=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(uo.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=uo),this.curveType==="centripetal"||this.curveType==="chordal"){const d=this.curveType==="chordal"?.5:.25;let g=Math.pow(l.distanceToSquared(f),d),_=Math.pow(f.distanceToSquared(u),d),p=Math.pow(u.distanceToSquared(h),d);_<1e-4&&(_=1),g<1e-4&&(g=_),p<1e-4&&(p=_),Ya.initNonuniformCatmullRom(l.x,f.x,u.x,h.x,g,_,p),qa.initNonuniformCatmullRom(l.y,f.y,u.y,h.y,g,_,p),$a.initNonuniformCatmullRom(l.z,f.z,u.z,h.z,g,_,p)}else this.curveType==="catmullrom"&&(Ya.initCatmullRom(l.x,f.x,u.x,h.x,this.tension),qa.initCatmullRom(l.y,f.y,u.y,h.y,this.tension),$a.initCatmullRom(l.z,f.z,u.z,h.z,this.tension));return n.set(Ya.calc(c),qa.calc(c),$a.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new I().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}class pi extends Pe{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);const r=[],o=[],a=[],c=[],l=new I,h=new Yt;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let f=0,u=3;f<=e;f++,u+=3){const d=n+f/e*s;l.x=t*Math.cos(d),l.y=t*Math.sin(d),o.push(l.x,l.y,l.z),a.push(0,0,1),h.x=(o[u]/t+1)/2,h.y=(o[u+1]/t+1)/2,c.push(h.x,h.y)}for(let f=1;f<=e;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new ie(o,3)),this.setAttribute("normal",new ie(a,3)),this.setAttribute("uv",new ie(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new pi(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class me extends Pe{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};const l=this;s=Math.floor(s),r=Math.floor(r);const h=[],f=[],u=[],d=[];let g=0;const _=[],p=n/2;let m=0;x(),o===!1&&(t>0&&y(!0),e>0&&y(!1)),this.setIndex(h),this.setAttribute("position",new ie(f,3)),this.setAttribute("normal",new ie(u,3)),this.setAttribute("uv",new ie(d,2));function x(){const v=new I,M=new I;let S=0;const E=(e-t)/n;for(let T=0;T<=r;T++){const w=[],b=T/r,C=b*(e-t)+t;for(let L=0;L<=s;L++){const D=L/s,k=D*c+a,q=Math.sin(k),z=Math.cos(k);M.x=C*q,M.y=-b*n+p,M.z=C*z,f.push(M.x,M.y,M.z),v.set(q,E,z).normalize(),u.push(v.x,v.y,v.z),d.push(D,1-b),w.push(g++)}_.push(w)}for(let T=0;T<s;T++)for(let w=0;w<r;w++){const b=_[w][T],C=_[w+1][T],L=_[w+1][T+1],D=_[w][T+1];(t>0||w!==0)&&(h.push(b,C,D),S+=3),(e>0||w!==r-1)&&(h.push(C,L,D),S+=3)}l.addGroup(m,S,0),m+=S}function y(v){const M=g,S=new Yt,E=new I;let T=0;const w=v===!0?t:e,b=v===!0?1:-1;for(let L=1;L<=s;L++)f.push(0,p*b,0),u.push(0,b,0),d.push(.5,.5),g++;const C=g;for(let L=0;L<=s;L++){const k=L/s*c+a,q=Math.cos(k),z=Math.sin(k);E.x=w*z,E.y=p*b,E.z=w*q,f.push(E.x,E.y,E.z),u.push(0,b,0),S.x=q*.5+.5,S.y=z*.5*b+.5,d.push(S.x,S.y),g++}for(let L=0;L<s;L++){const D=M+L,k=C+L;v===!0?h.push(k,k+1,D):h.push(k+1,k,D),T+=3}l.addGroup(m,T,v===!0?1:2),m+=T}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new me(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class De extends me{constructor(t=1,e=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new De(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Fr extends Pe{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};const r=[],o=[];a(s),l(n),h(),this.setAttribute("position",new ie(r,3)),this.setAttribute("normal",new ie(r.slice(),3)),this.setAttribute("uv",new ie(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(x){const y=new I,v=new I,M=new I;for(let S=0;S<e.length;S+=3)d(e[S+0],y),d(e[S+1],v),d(e[S+2],M),c(y,v,M,x)}function c(x,y,v,M){const S=M+1,E=[];for(let T=0;T<=S;T++){E[T]=[];const w=x.clone().lerp(v,T/S),b=y.clone().lerp(v,T/S),C=S-T;for(let L=0;L<=C;L++)L===0&&T===S?E[T][L]=w:E[T][L]=w.clone().lerp(b,L/C)}for(let T=0;T<S;T++)for(let w=0;w<2*(S-T)-1;w++){const b=Math.floor(w/2);w%2===0?(u(E[T][b+1]),u(E[T+1][b]),u(E[T][b])):(u(E[T][b+1]),u(E[T+1][b+1]),u(E[T+1][b]))}}function l(x){const y=new I;for(let v=0;v<r.length;v+=3)y.x=r[v+0],y.y=r[v+1],y.z=r[v+2],y.normalize().multiplyScalar(x),r[v+0]=y.x,r[v+1]=y.y,r[v+2]=y.z}function h(){const x=new I;for(let y=0;y<r.length;y+=3){x.x=r[y+0],x.y=r[y+1],x.z=r[y+2];const v=p(x)/2/Math.PI+.5,M=m(x)/Math.PI+.5;o.push(v,1-M)}g(),f()}function f(){for(let x=0;x<o.length;x+=6){const y=o[x+0],v=o[x+2],M=o[x+4],S=Math.max(y,v,M),E=Math.min(y,v,M);S>.9&&E<.1&&(y<.2&&(o[x+0]+=1),v<.2&&(o[x+2]+=1),M<.2&&(o[x+4]+=1))}}function u(x){r.push(x.x,x.y,x.z)}function d(x,y){const v=x*3;y.x=t[v+0],y.y=t[v+1],y.z=t[v+2]}function g(){const x=new I,y=new I,v=new I,M=new I,S=new Yt,E=new Yt,T=new Yt;for(let w=0,b=0;w<r.length;w+=9,b+=6){x.set(r[w+0],r[w+1],r[w+2]),y.set(r[w+3],r[w+4],r[w+5]),v.set(r[w+6],r[w+7],r[w+8]),S.set(o[b+0],o[b+1]),E.set(o[b+2],o[b+3]),T.set(o[b+4],o[b+5]),M.copy(x).add(y).add(v).divideScalar(3);const C=p(M);_(S,b+0,x,C),_(E,b+2,y,C),_(T,b+4,v,C)}}function _(x,y,v,M){M<0&&x.x===1&&(o[y]=x.x-1),v.x===0&&v.z===0&&(o[y]=M/2/Math.PI+.5)}function p(x){return Math.atan2(x.z,-x.x)}function m(x){return Math.atan2(-x.y,Math.sqrt(x.x*x.x+x.z*x.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Fr(t.vertices,t.indices,t.radius,t.details)}}class ts extends Fr{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,s=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,o,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new ts(t.radius,t.detail)}}class rn extends Fr{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new rn(t.radius,t.detail)}}class An extends Fr{constructor(t=1,e=0){const n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new An(t.radius,t.detail)}}class Ol extends Pe{constructor(t=.5,e=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);const a=[],c=[],l=[],h=[];let f=t;const u=(e-t)/s,d=new I,g=new Yt;for(let _=0;_<=s;_++){for(let p=0;p<=n;p++){const m=r+p/n*o;d.x=f*Math.cos(m),d.y=f*Math.sin(m),c.push(d.x,d.y,d.z),l.push(0,0,1),g.x=(d.x/e+1)/2,g.y=(d.y/e+1)/2,h.push(g.x,g.y)}f+=u}for(let _=0;_<s;_++){const p=_*(n+1);for(let m=0;m<n;m++){const x=m+p,y=x,v=x+n+1,M=x+n+2,S=x+1;a.push(y,v,S),a.push(v,M,S)}}this.setIndex(a),this.setAttribute("position",new ie(c,3)),this.setAttribute("normal",new ie(l,3)),this.setAttribute("uv",new ie(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ol(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class mi extends Pe{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const c=Math.min(o+a,Math.PI);let l=0;const h=[],f=new I,u=new I,d=[],g=[],_=[],p=[];for(let m=0;m<=n;m++){const x=[],y=m/n;let v=0;m===0&&o===0?v=.5/e:m===n&&c===Math.PI&&(v=-.5/e);for(let M=0;M<=e;M++){const S=M/e;f.x=-t*Math.cos(s+S*r)*Math.sin(o+y*a),f.y=t*Math.cos(o+y*a),f.z=t*Math.sin(s+S*r)*Math.sin(o+y*a),g.push(f.x,f.y,f.z),u.copy(f).normalize(),_.push(u.x,u.y,u.z),p.push(S+v,1-y),x.push(l++)}h.push(x)}for(let m=0;m<n;m++)for(let x=0;x<e;x++){const y=h[m][x+1],v=h[m][x],M=h[m+1][x],S=h[m+1][x+1];(m!==0||o>0)&&d.push(y,v,S),(m!==n-1||c<Math.PI)&&d.push(v,M,S)}this.setIndex(d),this.setAttribute("position",new ie(g,3)),this.setAttribute("normal",new ie(_,3)),this.setAttribute("uv",new ie(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new mi(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class on extends Pe{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);const o=[],a=[],c=[],l=[],h=new I,f=new I,u=new I;for(let d=0;d<=n;d++)for(let g=0;g<=s;g++){const _=g/s*r,p=d/n*Math.PI*2;f.x=(t+e*Math.cos(p))*Math.cos(_),f.y=(t+e*Math.cos(p))*Math.sin(_),f.z=e*Math.sin(p),a.push(f.x,f.y,f.z),h.x=t*Math.cos(_),h.y=t*Math.sin(_),u.subVectors(f,h).normalize(),c.push(u.x,u.y,u.z),l.push(g/s),l.push(d/n)}for(let d=1;d<=n;d++)for(let g=1;g<=s;g++){const _=(s+1)*d+g-1,p=(s+1)*(d-1)+g-1,m=(s+1)*(d-1)+g,x=(s+1)*d+g;o.push(_,p,x),o.push(p,m,x)}this.setIndex(o),this.setAttribute("position",new ie(a,3)),this.setAttribute("normal",new ie(c,3)),this.setAttribute("uv",new ie(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new on(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class Bv extends Qe{static get type(){return"RawShaderMaterial"}constructor(t){super(t),this.isRawShaderMaterial=!0}}class Qt extends sr{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new H(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new H(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Jd,this.normalScale=new Yt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Cn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Mf extends Qt{static get type(){return"MeshPhysicalMaterial"}constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Yt(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return en(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new H(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new H(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new H(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}}class zl extends Xe{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new H(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class Ov extends zl{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Xe.DEFAULT_UP),this.updateMatrix(),this.groundColor=new H(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const Za=new oe,lu=new I,hu=new I;class yf{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Yt(512,512),this.map=null,this.mapPass=null,this.matrix=new oe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Dl,this._frameExtents=new Yt(1,1),this._viewportCount=1,this._viewports=[new xe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;lu.setFromMatrixPosition(t.matrixWorld),e.position.copy(lu),hu.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(hu),e.updateMatrixWorld(),Za.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Za),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Za)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const uu=new oe,vr=new I,ja=new I;class zv extends yf{constructor(){super(new bn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Yt(4,2),this._viewportCount=6,this._viewports=[new xe(2,1,1,1),new xe(0,1,1,1),new xe(3,1,1,1),new xe(1,1,1,1),new xe(3,0,1,1),new xe(1,0,1,1)],this._cubeDirections=[new I(1,0,0),new I(-1,0,0),new I(0,0,1),new I(0,0,-1),new I(0,1,0),new I(0,-1,0)],this._cubeUps=[new I(0,1,0),new I(0,1,0),new I(0,1,0),new I(0,1,0),new I(0,0,1),new I(0,0,-1)]}updateMatrices(t,e=0){const n=this.camera,s=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),vr.setFromMatrixPosition(t.matrixWorld),n.position.copy(vr),ja.copy(n.position),ja.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(ja),n.updateMatrixWorld(),s.makeTranslation(-vr.x,-vr.y,-vr.z),uu.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(uu)}}class is extends zl{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new zv}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class kv extends yf{constructor(){super(new Ul(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Hv extends zl{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Xe.DEFAULT_UP),this.updateMatrix(),this.target=new Xe,this.shadow=new kv}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class Gv extends Pe{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){const t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}}class Vv{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=du(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const e=du();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}}function du(){return performance.now()}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:bl}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=bl);const wf={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`};class or{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const Wv=new Ul(-1,1,1,-1,0,1);class Xv extends Pe{constructor(){super(),this.setAttribute("position",new ie([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new ie([0,2,0,0,2,0],2))}}const Yv=new Xv;class kl{constructor(t){this._mesh=new Lt(Yv,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,Wv)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}}class qv extends or{constructor(t,e){super(),this.textureID=e!==void 0?e:"tDiffuse",t instanceof Qe?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=Ir.clone(t.uniforms),this.material=new Qe({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this.fsQuad=new kl(this.material)}render(t,e,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this.fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}class fu extends or{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,n){const s=t.getContext(),r=t.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,o,4294967295),r.buffers.stencil.setClear(a),r.buffers.stencil.setLocked(!0),t.setRenderTarget(n),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}}class $v extends or{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}}class Zv{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){const n=t.getSize(new Yt);this._width=n.width,this._height=n.height,e=new Gn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:li}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new qv(wf),this.copyPass.material.blending=ci,this.clock=new Vv}swapBuffers(){const t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){const e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){t===void 0&&(t=this.clock.getDelta());const e=this.renderer.getRenderTarget();let n=!1;for(let s=0,r=this.passes.length;s<r;s++){const o=this.passes[s];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),o.render(this.renderer,this.writeBuffer,this.readBuffer,t,n),o.needsSwap){if(n){const a=this.renderer.getContext(),c=this.renderer.state.buffers.stencil;c.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),c.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}fu!==void 0&&(o instanceof fu?n=!0:o instanceof $v&&(n=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){const e=this.renderer.getSize(new Yt);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;const n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,s)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class jv extends or{constructor(t,e,n=null,s=null,r=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new H}render(t,e,n){const s=t.autoClear;t.autoClear=!1;let r,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(r=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),t.autoClear=s}}const Kv={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new H(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};class Js extends or{constructor(t,e,n,s){super(),this.strength=e!==void 0?e:1,this.radius=n,this.threshold=s,this.resolution=t!==void 0?new Yt(t.x,t.y):new Yt(256,256),this.clearColor=new H(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new Gn(r,o,{type:li}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let f=0;f<this.nMips;f++){const u=new Gn(r,o,{type:li});u.texture.name="UnrealBloomPass.h"+f,u.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(u);const d=new Gn(r,o,{type:li});d.texture.name="UnrealBloomPass.v"+f,d.texture.generateMipmaps=!1,this.renderTargetsVertical.push(d),r=Math.round(r/2),o=Math.round(o/2)}const a=Kv;this.highPassUniforms=Ir.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Qe({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];const c=[3,5,7,9,11];r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let f=0;f<this.nMips;f++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(c[f])),this.separableBlurMaterials[f].uniforms.invSize.value=new Yt(1/r,1/o),r=Math.round(r/2),o=Math.round(o/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;const l=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=l,this.bloomTintColors=[new I(1,1,1),new I(1,1,1),new I(1,1,1),new I(1,1,1),new I(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;const h=wf;this.copyUniforms=Ir.clone(h.uniforms),this.blendMaterial=new Qe({uniforms:this.copyUniforms,vertexShader:h.vertexShader,fragmentShader:h.fragmentShader,blending:Je,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new H,this.oldClearAlpha=1,this.basic=new Re,this.fsQuad=new kl(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(t,e){let n=Math.round(t/2),s=Math.round(e/2);this.renderTargetBright.setSize(n,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,s),this.renderTargetsVertical[r].setSize(n,s),this.separableBlurMaterials[r].uniforms.invSize.value=new Yt(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(t,e,n,s,r){t.getClearColor(this._oldClearColor),this.oldClearAlpha=t.getClearAlpha();const o=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),r&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=n.texture,t.setRenderTarget(null),t.clear(),this.fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this.fsQuad.render(t);let a=this.renderTargetBright;for(let c=0;c<this.nMips;c++)this.fsQuad.material=this.separableBlurMaterials[c],this.separableBlurMaterials[c].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[c].uniforms.direction.value=Js.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[c]),t.clear(),this.fsQuad.render(t),this.separableBlurMaterials[c].uniforms.colorTexture.value=this.renderTargetsHorizontal[c].texture,this.separableBlurMaterials[c].uniforms.direction.value=Js.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[c]),t.clear(),this.fsQuad.render(t),a=this.renderTargetsVertical[c];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this.fsQuad.render(t),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(n),this.fsQuad.render(t)),t.setClearColor(this._oldClearColor,this.oldClearAlpha),t.autoClear=o}getSeperableBlurMaterial(t){const e=[];for(let n=0;n<t;n++)e.push(.39894*Math.exp(-.5*n*n/(t*t))/t);return new Qe({defines:{KERNEL_RADIUS:t},uniforms:{colorTexture:{value:null},invSize:{value:new Yt(.5,.5)},direction:{value:new Yt(.5,.5)},gaussianCoefficients:{value:e}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`#include <common>
				varying vec2 vUv;
				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float gaussianCoefficients[KERNEL_RADIUS];

				void main() {
					float weightSum = gaussianCoefficients[0];
					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * weightSum;
					for( int i = 1; i < KERNEL_RADIUS; i ++ ) {
						float x = float(i);
						float w = gaussianCoefficients[i];
						vec2 uvOffset = direction * invSize * x;
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += (sample1 + sample2) * w;
						weightSum += 2.0 * w;
					}
					gl_FragColor = vec4(diffuseSum/weightSum, 1.0);
				}`})}getCompositeMaterial(t){return new Qe({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`varying vec2 vUv;
				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor(const in float factor) {
					float mirrorFactor = 1.2 - factor;
					return mix(factor, mirrorFactor, bloomRadius);
				}

				void main() {
					gl_FragColor = bloomStrength * ( lerpBloomFactor(bloomFactors[0]) * vec4(bloomTintColors[0], 1.0) * texture2D(blurTexture1, vUv) +
						lerpBloomFactor(bloomFactors[1]) * vec4(bloomTintColors[1], 1.0) * texture2D(blurTexture2, vUv) +
						lerpBloomFactor(bloomFactors[2]) * vec4(bloomTintColors[2], 1.0) * texture2D(blurTexture3, vUv) +
						lerpBloomFactor(bloomFactors[3]) * vec4(bloomTintColors[3], 1.0) * texture2D(blurTexture4, vUv) +
						lerpBloomFactor(bloomFactors[4]) * vec4(bloomTintColors[4], 1.0) * texture2D(blurTexture5, vUv) );
				}`})}}Js.BlurDirectionX=new Yt(1,0);Js.BlurDirectionY=new Yt(0,1);const Jv={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
		precision highp float;

		uniform mat4 modelViewMatrix;
		uniform mat4 projectionMatrix;

		attribute vec3 position;
		attribute vec2 uv;

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`
	
		precision highp float;

		uniform sampler2D tDiffuse;

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

			#ifdef LINEAR_TONE_MAPPING

				gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );

			#elif defined( REINHARD_TONE_MAPPING )

				gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );

			#elif defined( CINEON_TONE_MAPPING )

				gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );

			#elif defined( ACES_FILMIC_TONE_MAPPING )

				gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );

			#elif defined( AGX_TONE_MAPPING )

				gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );

			#elif defined( NEUTRAL_TONE_MAPPING )

				gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );

			#endif

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`};class Qv extends or{constructor(){super();const t=Jv;this.uniforms=Ir.clone(t.uniforms),this.material=new Bv({name:t.name,uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader}),this.fsQuad=new kl(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},ce.getTransfer(this._outputColorSpace)===ve&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Bd?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Od?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===zd?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===El?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===kd?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Hd&&(this.material.defines.NEUTRAL_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}function tx(i){const t=new Pv({canvas:i,antialias:!0,powerPreference:"high-performance"});return t.setPixelRatio(Math.min(window.devicePixelRatio,2)),t.shadowMap.enabled=!0,t.shadowMap.type=Nd,t.outputColorSpace=xn,t.toneMapping=El,t.toneMappingExposure=1.08,t}function ex(i,t,e){const n=i.getSize(new Yt),s=Math.max(1,n.x),r=Math.max(1,n.y),o=new Zv(i);o.setPixelRatio(i.getPixelRatio()),o.setSize(s,r);const a=new jv(t,e);o.addPass(a);const c=new Js(new Yt(Math.max(1,Math.floor(s*.5)),Math.max(1,Math.floor(r*.5))),.23,.28,.84);o.addPass(c);const l=new Qv;return o.addPass(l),{render:()=>o.render(),setSize:(h,f)=>{o.setPixelRatio(i.getPixelRatio()),o.setSize(h,f),c.resolution.set(Math.max(1,Math.floor(h*.5)),Math.max(1,Math.floor(f*.5)))},dispose:()=>o.dispose()}}class nx extends vf{constructor(){super();const t=new Kt;t.deleteAttribute("uv");const e=new Qt({side:un}),n=new Qt,s=new is(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);const r=new Lt(t,e);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);const o=new Lt(t,n);o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),this.add(o);const a=new Lt(t,n);a.position.set(-5.607,-.754,-.758),a.rotation.set(0,.994,0),a.scale.set(1.97,1.534,3.955),this.add(a);const c=new Lt(t,n);c.position.set(6.167,.857,7.803),c.rotation.set(0,.561,0),c.scale.set(3.927,6.285,3.687),this.add(c);const l=new Lt(t,n);l.position.set(-2.017,.018,6.124),l.rotation.set(0,.333,0),l.scale.set(2.002,4.566,2.064),this.add(l);const h=new Lt(t,n);h.position.set(2.291,-.756,-2.621),h.rotation.set(0,-.286,0),h.scale.set(1.546,1.552,1.496),this.add(h);const f=new Lt(t,n);f.position.set(-2.193,-.369,-5.547),f.rotation.set(0,.516,0),f.scale.set(3.875,3.487,2.986),this.add(f);const u=new Lt(t,Ts(50));u.position.set(-16.116,14.37,8.208),u.scale.set(.1,2.428,2.739),this.add(u);const d=new Lt(t,Ts(50));d.position.set(-16.109,18.021,-8.207),d.scale.set(.1,2.425,2.751),this.add(d);const g=new Lt(t,Ts(17));g.position.set(14.904,12.198,-1.832),g.scale.set(.15,4.265,6.331),this.add(g);const _=new Lt(t,Ts(43));_.position.set(-.462,8.89,14.52),_.scale.set(4.38,5.441,.088),this.add(_);const p=new Lt(t,Ts(20));p.position.set(3.235,11.486,-12.541),p.scale.set(2.5,2,.1),this.add(p);const m=new Lt(t,Ts(100));m.position.set(0,20,0),m.scale.set(1,.1,1),this.add(m)}dispose(){const t=new Set;this.traverse(e=>{e.isMesh&&(t.add(e.geometry),t.add(e.material))});for(const e of t)e.dispose()}}function Ts(i){const t=new Re;return t.color.setScalar(i),t}function ix(i,t,e=.35){const n=new nl(i),s=n.fromScene(new nx,.04).texture;return t.environment=s,t.environmentIntensity=e,n.dispose(),{texture:s}}function sx(){let i=1337;return()=>((i=i*16807%2147483647)-1)/2147483646}function Zo(i=256,t=40,e=4){const n=document.createElement("canvas");n.width=i,n.height=i;const s=n.getContext("2d"),r=sx(),o=s.createImageData(i,i);for(let c=0;c<o.data.length;c+=4){const l=128+(r()-.5)*t;o.data[c]=l,o.data[c+1]=l,o.data[c+2]=l,o.data[c+3]=255}s.putImageData(o,0,0);const a=new oa(n);return a.wrapS=Rr,a.wrapT=Rr,a.repeat.set(e,e),a.colorSpace=xn,a}function rx(i){return new Mf({color:i,roughness:.15,metalness:.1,clearcoat:1,clearcoatRoughness:.08,iridescence:.85,iridescenceIOR:1.3,envMapIntensity:1.2})}function de(i,t=!1){const e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,c=new Pe;let l=0;for(let h=0;h<i.length;++h){const f=i[h];let u=0;if(e!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const d in f.attributes){if(!n.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(f.attributes[d]),u++}if(u!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const d in f.morphAttributes){if(!s.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[d]===void 0&&(o[d]=[]),o[d].push(f.morphAttributes[d])}if(t){let d;if(e)d=f.index.count;else if(f.attributes.position!==void 0)d=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,d,h),l+=d}}if(e){let h=0;const f=[];for(let u=0;u<i.length;++u){const d=i[u].index;for(let g=0;g<d.count;++g)f.push(d.getX(g)+h);h+=i[u].attributes.position.count}c.setIndex(f)}for(const h in r){const f=pu(r[h]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,f)}for(const h in o){const f=o[h][0].length;if(f===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let u=0;u<f;++u){const d=[];for(let _=0;_<o[h].length;++_)d.push(o[h][_][u]);const g=pu(d);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(g)}}return c}function pu(i){let t,e,n,s=-1,r=0;for(let l=0;l<i.length;++l){const h=i[l];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}const o=new t(r),a=new Le(o,e,n);let c=0;for(let l=0;l<i.length;++l){const h=i[l];if(h.isInterleavedBufferAttribute){const f=c/e;for(let u=0,d=h.count;u<d;u++)for(let g=0;g<e;g++){const _=h.getComponent(u,g);a.setComponent(u+f,g,_)}}else o.set(h.array,c);c+=h.count*e}return s!==void 0&&(a.gpuType=s),a}const ss=Math.PI*2,Ka=i=>Math.min(1,Math.max(0,i));function ar(i){const t=i.width,e=i.height;return[{x:t+3.8,z:e*.3,r:2.6,kind:"gate"},{x:3.4,z:e+3.9,r:2.6,kind:"camp"},{x:t+4.8,z:-2.8,r:2.4,kind:"stones"}]}function ox(i,t,e,n=0){for(const s of i)if(Math.hypot(t-s.x,e-s.z)<s.r+n)return!0;return!1}const ax=new H(8093834),cx=new H(11186103),lx=new H(5800012),hx=new H(4160060),ux=new H(3107381),Ja=new H(5913378),mu=new H(7753774),dx=new H(11569754),fx=new H(9071170),fo=new H;function ui(i,t,e,n,s=1){fo.lerpColors(ax,cx,Ka(t/n)),fo.multiplyScalar(.9+Ye(i*4,t*4,e*4)*.2);const r=(Ka(1-t/.55)*.6+(Ye(i*3,t*4,e*3)>.8?.4:0))*s;return fo.lerp(lx,Ka(r)*.8),fo}function Ar(i,t,e,n,s,r){const o=new me(s*.86,s,n,8,3),a=o.attributes.position;if(r)for(let l=0;l<a.count;l++){const h=a.getY(l);if(h>n*.1){const f=Ye(a.getX(l),h,a.getZ(l));a.setY(l,h-f*.3*n),a.setX(l,a.getX(l)*(.9+f*.2)),a.setZ(l,a.getZ(l)*(.9+f*.2))}}o.translate(t,n/2,e),i.parts.push(vt(o,(l,h,f)=>ui(l,h,f,n),.09));const c=new Kt(s*2.5,.1,s*2.5);if(c.translate(t,.05,e),i.parts.push(vt(c,(l,h,f)=>ui(l,h,f,n),.08)),!r){const l=new Kt(s*2.4,.1,s*2.4);l.translate(t,n+.05,e),i.parts.push(vt(l,(h,f,u)=>ui(h,f,u,n+.2,.4),.08))}}function qn(i,t,e,n,s,r,o,a,c=2.2,l=1){const h=new Kt(s,r,o);h.rotateY(a),h.translate(t,e,n),i.parts.push(vt(h,(f,u,d)=>ui(f,u,d,c,l),.09))}function sl(i,t,e,n,s,r,o){for(let a=0;a<s;a++){const c=new rn(.06+o()*.07,0);c.scale(1.2,1,1),c.translate(t+(o()-.5)*r,e+(o()-.5)*r*1.6,n+(o()-.5)*r),i.parts.push(vt(c,()=>o()<.5?hx:ux,.1))}}function Hl(i,t,e,n){for(let s=0;s<e;s++){const r=t()*ss,o=Math.sqrt(t())*n,a=.18+t()*.14,c=new me(a,a,.04,6);c.rotateY(t()*ss),c.translate(Math.cos(r)*o,.02,Math.sin(r)*o),i.parts.push(vt(c,(l,h,f)=>ui(l,h+.1,f,.6,1.4),.1))}}function Gl(i,t,e,n){for(let s=0;s<e;s++){const r=t()*ss,o=Math.sqrt(t())*n,a=Qs(.3+t()*.45,t);a.translate(Math.cos(r)*o,.02,Math.sin(r)*o),i.parts.push(a)}}function px(i,t,e,n,s){const r=(s()-.5)*.25,o=new Kt(.4,.5,.1);o.translate(0,.25,0);const a=new me(.2,.2,.1,10,1,!1,0,Math.PI);a.rotateX(Math.PI/2),a.translate(0,.5,0);for(const h of[o,a])h.rotateZ(r),h.rotateY(n),h.translate(t,0,e),i.parts.push(vt(h,(f,u,d)=>ui(f,u,d,.7),.1));const c=new H(2895928);for(let h=0;h<3;h++){const f=new Kt(.2-h*.04,.02,.012);f.translate(0,.42-h*.07,.055),f.rotateZ(r),f.rotateY(n),f.translate(t,0,e),i.parts.push(vt(f,()=>c))}const l=new Kt(.02,.2,.012);l.translate(0,.32,.055),l.rotateZ(r),l.rotateY(n),l.translate(t,0,e),i.parts.push(vt(l,()=>c))}function mx(i,t,e,n,s){let r=0;for(let o=0;o<3;o++){const a=.45+s()*.4,c=new me(.2,.2,a,8);c.rotateZ(Math.PI/2),c.translate(r+a/2,.2,(s()-.5)*.12),c.rotateY(n),c.translate(t,0,e),i.parts.push(vt(c,(l,h,f)=>ui(l,h,f,.5,1.3),.09)),r+=a+.05+s()*.15}}function gx(i){const t={parts:[],extra:[]},e=5,n=3;for(const s of[-1,1]){const r=s<0?e:n;for(let o=0;o<r;o++)qn(t,s*.95+(i()-.5)*.04,.19+o*.38,(i()-.5)*.04,.52,.38,.52,(i()-.5)*.1,2.4)}for(let s=0;s<6;s++){const r=Math.PI-s*.17*Math.PI,o=new Kt(.34,.3,.52);o.rotateZ(r-Math.PI/2),o.translate(Math.cos(r)*.95,1.9+Math.sin(r)*.95,0),t.parts.push(vt(o,(a,c,l)=>ui(a,c,l,3,.5),.09))}qn(t,.3,.15,.9,.34,.3,.5,.7,1),qn(t,-.4,.15,1.1,.34,.3,.5,-.4,1),qn(t,1.3,.2,.6,.52,.38,.52,.9,1),sl(t,-.95,1.1,.2,9,.3,i),sl(t,-.7,2.4,.1,5,.5,i),Ar(t,-2.2,-.2,1.7,.22,!1),Ar(t,2.1,.1,1.1,.22,!0),Ar(t,-1.9,1.7,.6,.22,!0),mx(t,.8,-1.1,.4,i);for(let s=0;s<4;s++)px(t,-1.6+s*.75+(i()-.5)*.2,2.2+(i()-.5)*.3,(i()-.5)*.4,i);return Hl(t,i,16,2.1),Gl(t,i,7,2.3),t}function _x(i){const t={parts:[],extra:[]};for(let h=0;h<9;h++){const f=h/9*ss,u=Qs(.3,i);u.translate(Math.cos(f)*.34,.02,Math.sin(f)*.34),t.parts.push(u)}for(let h=0;h<3;h++){const f=new me(.045,.05,.5,6);f.rotateZ(Math.PI/2-.25),f.rotateY(h/3*ss+.4),f.translate(0,.07,0),t.parts.push(vt(f,()=>h%2?Ja:mu,.1))}const e=new pi(.3,10);e.rotateX(-Math.PI/2),e.translate(0,.012,0),t.parts.push(vt(e,()=>new H(1907482)));const n=new De(.62,.8,4);n.rotateY(Math.PI/4),n.scale(1,1,1.35),n.translate(-1.5,.4,-.5),t.parts.push(vt(n,(h,f)=>f>.7?fx:dx,.1));const s=new Kt(.28,.5,.02);s.translate(-1.5,.27,.12),t.parts.push(vt(s,()=>new H(1907224)));for(const h of[-1,1]){const f=new me(.012,.012,.22,4);f.translate(-1.5+h*.65,.11,.55),t.parts.push(vt(f,()=>Ja))}for(const[h,f,u]of[[.8,.5,.5],[-.3,.9,-.3]]){const d=new me(.1,.1,.55,7);d.rotateZ(Math.PI/2),d.rotateY(u),d.translate(h,.1,f),t.parts.push(vt(d,()=>mu,.1))}qn(t,1.5,.15,-.6,.34,.3,.34,.3,1,0),qn(t,1.85,.12,-.35,.26,.24,.26,-.2,1,0);const r=new me(.13,.13,.34,9);r.translate(1.45,.17,-1),t.parts.push(vt(r,(h,f)=>Math.abs(f-.17)>.12?new H(3816e3):Ja,.08));for(let h=0;h<3;h++)qn(t,.2+h*.5,.18+(h===1?.36:0),-2,.5,.36,.5,(i()-.5)*.15,1.2);Ar(t,-2.5,1.4,1.2,.2,!0),Ar(t,2.4,1,.6,.2,!0),Hl(t,i,12,2),Gl(t,i,6,2.3);const o=(h,f)=>new Re({color:h,transparent:!0,opacity:f,blending:Je,depthWrite:!1}),a=new Lt(new De(.1,.34,6),o(16743199,.85));a.position.y=.22;const c=new Lt(new De(.055,.22,5),o(16766814,.95));c.position.y=.17;const l=new is(16747066,1.4,3.4,1.6);return l.position.set(0,.45,0),t.extra.push(a,c,l),t.camp={x:0,z:0,flames:[a,c],light:l},t}function vx(i){const t={parts:[],extra:[]};for(let s=0;s<6;s++){const r=s/6*ss+.3,o=1.05+i()*.65,a=new me(.13,.22,o,4);a.rotateY(i()*ss),a.rotateZ((i()-.5)*.12),a.translate(Math.cos(r)*1.35,o/2,Math.sin(r)*1.35),t.parts.push(vt(a,(c,l,h)=>ui(c,l,h,1.7),.1)),sl(t,Math.cos(r)*1.35,.35,Math.sin(r)*1.35,2,.2,i)}qn(t,0,.13,0,.8,.26,.8,.2,1,.6),qn(t,0,.32,0,.55,.12,.55,-.1,1,.3),qn(t,2,.25,.9,.9,.2,.34,.7,1),Hl(t,i,10,1.9),Gl(t,i,5,2.2);const e=new Lt(new An(.1,0),new Qt({color:10217471,emissive:3718648,emissiveIntensity:2.2,roughness:.2}));e.scale.set(.8,1.4,.8),e.position.set(0,.62,0);const n=new is(6015231,.9,3.2,1.6);return n.position.set(0,.7,0),t.extra.push(e,n),t}function xx(i,t){const e=new We,n=[],s=[],r=i.width,o=i.height,a=(()=>{let c=1357;return()=>((c=c*16807%2147483647)-1)/2147483646})();for(const c of ar(i)){const l=c.kind==="gate"?gx(a):c.kind==="camp"?_x(a):vx(a),h=t(c.x,c.z),f=Math.atan2(r/2-c.x,o/2-c.z),u=new oe().makeRotationY(f).setPosition(c.x,h,c.z);for(const g of l.parts)g.applyMatrix4(u);const d=new Lt(de(l.parts,!1),new Qt({vertexColors:!0,roughness:.92}));d.castShadow=!0,d.receiveShadow=!0,e.add(d);for(const g of l.extra)g.position.applyMatrix4(u),g.isMesh&&(g.rotation.y+=f,g.material instanceof Qt&&s.push(g)),e.add(g);l.camp&&n.push({x:c.x,y:h,z:c.z,flames:l.camp.flames,light:l.camp.light})}return{group:e,campfires:n,runes:s}}const Ge=Math.PI*2;function Mx(i=701){let t=i;return()=>((t=t*16807%2147483647)-1)/2147483646}function Ye(i,t,e){let n=Math.imul(Math.round(i*128)|0,374761393)^Math.imul(Math.round(t*128)|0,668265263)^Math.imul(Math.round(e*128)|0,1274126177);return n=Math.imul(n^n>>>13,1274126177),n^=n>>>16,(n>>>0)/4294967295}const Dn=i=>Math.min(1,Math.max(0,i));function vt(i,t,e=0){const n=i.index?i.toNonIndexed():i.clone();n.deleteAttribute("uv"),n.computeVertexNormals();const s=n.attributes.position,r=new Float32Array(s.count*3);for(let o=0;o<s.count;o++){const a=t(s.getX(o),s.getY(o),s.getZ(o));r[o*3+0]=a.r,r[o*3+1]=a.g,r[o*3+2]=a.b}if(e>0)for(let o=0;o+2<s.count;o+=3){const a=(s.getX(o)+s.getX(o+1)+s.getX(o+2))/3,c=(s.getY(o)+s.getY(o+1)+s.getY(o+2))/3,l=(s.getZ(o)+s.getZ(o+1)+s.getZ(o+2))/3,h=1+(Ye(a,c,l)-.5)*2*e;for(let f=0;f<3;f++)r[(o+f)*3+0]*=h,r[(o+f)*3+1]*=h,r[(o+f)*3+2]*=h}return n.setAttribute("color",new Le(r,3)),n}function gu(i,t,e){const n=i.attributes.position.array;let s=-1/0;for(let r=0;r+8<n.length;r+=9){const o=n[r],a=n[r+1],c=n[r+2],l=n[r+3],h=n[r+4],f=n[r+5],u=n[r+6],d=n[r+7],g=n[r+8],_=(f-g)*(o-u)+(u-l)*(c-g);if(Math.abs(_)<1e-9)continue;const p=((f-g)*(t-u)+(u-l)*(e-g))/_,m=((g-c)*(t-u)+(o-u)*(e-g))/_,x=1-p-m;p<0||m<0||x<0||(s=Math.max(s,p*a+m*h+x*d))}return s}const yx=new H(3818584),rl=new H(6714508),wx=new H(8226972),Sf=new H(5075014),Sx=new H(5999687),bx=new H(13623541),Ex=new H(16317180);function Qa(i,t,e,n,s=5){const r=new De(i,t,e,s),o=r.attributes.position,a=n()*Ge,c=n()*Ge,l=.1+n()*.08,h=.06+n()*.05,f=n()*50;for(let d=0;d<o.count;d++){const g=o.getX(d),_=o.getY(d),p=o.getZ(d),m=Dn((_+t*.5)/t),x=Math.atan2(p,g),y=Math.sin(m*(Math.PI*.5))*t,v=1+Math.sin(m*Math.PI)*.22,M=1+l*Math.sin(x*2+a)+h*Math.sin(x*4+c),S=.95+Ye(g+f,_,p)*.1,E=v*M*S;o.setX(d,g*E),o.setZ(d,p*E),o.setY(d,y+(m>.05?(Ye(g,_+f,p)-.5)*t*.05:0))}const u=new H;return vt(r,(d,g,_)=>{const p=Dn(g/Math.max(.1,t)),m=Ye(d*.6,g*.8,_*.6);return u.lerpColors(Sx,Sf,Dn(p*1.15)),p>.42&&m>.62&&u.lerp(rl,Dn((m-.62)*2.2)*.55),u},.07)}function No(i,t,e,n,s=2.05,r=6){const o=new De(i,t,e,r),a=o.attributes.position,c=n()*Ge,l=n()*Ge,h=n()*Ge,f=.14+n()*.1,u=.08+n()*.08,d=n()*Ge,g=n()*50;for(let p=0;p<a.count;p++){const m=a.getX(p),x=a.getY(p),y=a.getZ(p),v=(x+t*.5)/t;if(v<.96){const M=Math.atan2(y,m),S=1+f*Math.sin(M*3+c)+u*Math.sin(M*5+l)+.05*Math.sin(M*8+h),E=v*5,T=1+(E-Math.floor(E)-.5)*.09,w=.93+Ye(m+g,x,y)*.14,b=S*T*w;a.setX(p,m*b),a.setZ(p,y*b),v>.04&&a.setY(p,x+(Ye(m,x+g,y)-.5)*t*.035)}}o.translate(0,t*.5,0);const _=new H;return vt(o,(p,m,x)=>{const y=Math.atan2(x,p),v=s+Math.sin(y*3+d)*.25*(t/4.5),M=Math.min(v,t*.68),S=m/t;if(m<M)_.lerpColors(yx,rl,Math.max(0,m/Math.max(.1,M)));else if(m<v)_.lerpColors(rl,wx,Dn((m-M)/Math.max(.2,t-M)));else{const E=Math.min(1,(m-v)/(.65*(t/4.5)));return _.lerpColors(bx,Ex,E),_}return S<.3&&_.lerp(Sf,(1-S/.3)*.85),_.multiplyScalar(.95+.05*Math.sin(m*11+d)),_},.09)}function Tx(i,t,e,n){const s=new De(i,t,e,1),r=s.attributes.position;for(let o=0;o<r.count;o++){const a=r.getY(o);if(a<0){const c=1+(Ye(r.getX(o),a,r.getZ(o))-.5)*2*n;r.setX(o,r.getX(o)*c),r.setZ(o,r.getZ(o)*c),r.setY(o,a+(Ye(r.getZ(o),a,r.getX(o))-.5)*t*.08)}}return s}function aa(i,t,e,n=1){const s=new rn(i,t),r=s.attributes.position;for(let o=0;o<r.count;o++){const a=r.getX(o),c=r.getY(o),l=r.getZ(o),h=1+(Ye(a,c,l)-.5)*2*e;r.setXYZ(o,a*h,c*h*n,l*h)}return s}function jo(i,t){const e=[],n=.88+t()*.25,s=new H(6044968),r=new H(4074012),o=new H,a=new me(.04*i,.075*i,.36*i,5);a.translate(0,.18*i,0),e.push(vt(a,(u,d)=>o.copy(s).lerp(r,1-Dn(d/(.36*i)))));const c=new De(.11*i,.09*i,5);c.translate(0,.045*i,0),e.push(vt(c,()=>r));const l=new H(1919537).multiplyScalar(n),h=new H(3963978).multiplyScalar(n),f=[{r:.36,h:.44,y:.4},{r:.29,h:.4,y:.62},{r:.22,h:.36,y:.83},{r:.14,h:.32,y:1.03}];for(const u of f){const d=Tx(u.r*i,u.h*i,7,.16);d.rotateY(t()*Math.PI),d.translate((t()-.5)*.03*i,u.y*i,(t()-.5)*.03*i);const g=(u.y-u.h/2)*i;e.push(vt(d,(_,p)=>o.copy(l).lerp(h,Dn((p-g)/(u.h*i))),.07))}return e}function Vl(i,t,e=1){const n=[],s=new H(5914410),r=new H(4402718),o=new H,a=.68*i,c=new me(.05*i,.105*i,a,6);c.translate(0,a*.5,0),n.push(vt(c,(g,_)=>o.copy(r).lerp(s,Dn(_/(.25*i)))));const l=new De(.135*i,.1*i,6);l.translate(0,.05*i,0),n.push(vt(l,()=>r));const h=new H().setHSL(.27+t()*.06,.45,.28+t()*.06),f=h.clone().multiplyScalar(.62),u=h.clone().multiplyScalar(1.3),d=5+Math.floor(t()*2);for(let g=0;g<d;g++){const _=g===0,p=(g-1)/Math.max(1,d-1)*Ge+t()*.45,m=(_?.31:.25+t()*.06)*i,x=aa(m,e,.14,.84),y=_?.03*i:(.16+t()*.04)*i,v=Math.cos(p)*y,M=Math.sin(p)*y,S=(_?.84:.63+t()*.12)*i;x.translate(v,S,M),n.push(vt(x,(E,T)=>o.copy(f).lerp(u,Dn((T-.42*i)/(.65*i))),.06))}return n}function ca(i,t,e=1){const n=[],s=new H(15328728),r=new H(2828840),o=new H,a=.86*i,c=new me(.03*i,.058*i,a,6);c.translate(0,a/2,0),n.push(vt(c,(u,d,g)=>{const _=d*11+g*40;return _-Math.floor(_)<.14?r:s}));const l=new H().setHSL(.19+t()*.06,.55,.42+t()*.06),h=l.clone().multiplyScalar(.7),f=l.clone().multiplyScalar(1.25);for(let u=0;u<4;u++){const d=u/4*Ge+t()*.6,g=(u===3?.18:.21+t()*.05)*i,_=aa(g,e,.16,1.08),p=u===0||u===3?.03*i:.1*i;_.translate(Math.cos(d)*p,(.65+u*.15)*i,Math.sin(d)*p),n.push(vt(_,(m,x)=>o.copy(h).lerp(f,Dn((x-.5*i)/(.65*i))),.06))}return n}function bf(i,t){const e=[],n=new H().setHSL(.28+t()*.05,.5,.26+t()*.05),s=n.clone().multiplyScalar(.65),r=n.clone().multiplyScalar(1.3),o=new H,a=3;for(let c=0;c<a;c++){const l=c/a*Ge+t(),h=aa((.13+t()*.05)*i,1,.16,.8);h.translate(Math.cos(l)*.1*i,.1*i,Math.sin(l)*.1*i),e.push(vt(h,(f,u)=>o.copy(s).lerp(r,Dn(u/(.25*i))),.06))}if(t()<.5){const c=new H(t()<.5?12597547:8141549);for(let l=0;l<5;l++){const h=new rn(.018*i,0),f=t()*Ge;h.translate(Math.cos(f)*.17*i,(.1+t()*.12)*i,Math.sin(f)*.17*i),e.push(vt(h,()=>c))}}return e}function Qs(i,t){const e=aa(.22*i,1,.22,.72);e.rotateY(t()*Math.PI*2);const n=.85+t()*.3,s=new H(8027784).multiplyScalar(n),r=new H(5666890),o=new H;return vt(e,(a,c)=>o.copy(s).lerp(r,Dn((c/(.22*i)-.1)*.9)*.6),.1)}function Ax(i,t){const e=new We,n=i.width,s=i.height,r=Mx(4242),o=ar(i),a=i.waypoints[0],c=i.waypoints[1]??a,l=a%n+.5,h=Math.floor(a/n)+.5,f=c%n+.5,u=Math.floor(c/n)+.5,d=f-l,g=u-h,_=i.waypoints[i.waypoints.length-1],p=_%n+.5,m=Math.floor(_/n)+.5;let x=l,y=h,v=0;Math.abs(d)>=Math.abs(g)?(v=d>=0?Math.PI/2:-Math.PI/2,x=l-Math.sign(d||1)*.25):(v=g>=0?0:Math.PI,y=h-Math.sign(g||1)*.25);const M=[],S=[],E=[],T=(K,rt)=>{const lt=K<0?-K:K>n?K-n:0,St=rt<0?-rt:rt>s?rt-s:0;return Math.hypot(lt,St)},w=.35,b=(K,rt,lt,St=1.32)=>T(K,rt)>=lt*St-w,C=(K,rt,lt,St=.85)=>{for(const U of o)if(Math.hypot(K-U.x,rt-U.z)<U.r+lt+St)return!0;return!1},L=(K,rt,lt=0)=>{if(Math.hypot(K-l,rt-h)<1.7+lt||Math.hypot(K-p,rt-m)<1.5+lt)return!0;if(t){for(const St of t)if(Math.hypot(K-(St+.5),rt-0)<1.5+lt)return!0}return!1},D=(K,rt,lt,St)=>{if(!b(K,rt,lt,1.24)||L(K,rt)||C(K,rt,lt*1.15,.95))return;const U=Qa(lt,St,9,r,5);U.rotateY(r()*Ge),U.translate(K,-.06,rt),M.push(U),S.push({x:K,z:rt,r:lt});const Ft=r()*Ge,Et=K+Math.cos(Ft)*lt*.45,Pt=rt+Math.sin(Ft)*lt*.45,wt=lt*.72;if(b(Et,Pt,wt,1.24)&&!L(Et,Pt)&&!C(Et,Pt,wt*1.15,.95)){const Vt=Qa(wt,St*.68,7,r,4);Vt.rotateY(r()*Ge),Vt.translate(Et,-.06,Pt),M.push(Vt)}},k=(K,rt,lt,St,U,Ft=!0)=>{if(!b(K,rt,lt,1.32)||C(K,rt,lt*1.1,.7))return;const Et=-.18,Pt=U!==null?St*U:St+10,wt=No(lt,St,9,r,Pt,7);wt.rotateY(r()*Ge),wt.translate(K,Et,rt),M.push(wt),E.push({x:K,z:rt,r:lt*1.35,height:St,snowLineY:Et+Pt}),Ft&&S.push({x:K,z:rt,r:lt});for(let Vt=0;Vt<2;Vt++){const yt=r()*Ge,P=lt*(.42+r()*.24),A=K+Math.cos(yt)*P,$=rt+Math.sin(yt)*P,at=lt*(.62+r()*.16);if(!b(A,$,at,1.32)||C(A,$,at*1.1,.7))continue;const ft=St*(.56+r()*.22),ot=U!==null?ft*(U+.06):ft+10,Bt=No(at,ft,8,r,ot,6);Bt.rotateY(r()*Ge),Bt.translate(A,Et,$),M.push(Bt),E.push({x:A,z:$,r:at*1.35,height:ft,snowLineY:Et+ot})}};for(let K=-3.8;K<=n-.6;K+=1.5){const rt=1.35+r()*.32,lt=1.35+r()*.7,St=-(rt*1.18-.25)-r()*.35;D(K+(r()-.5)*.32,St,rt,lt)}for(let K=-2.2;K<=s+1.2;K+=1.5){const rt=1.35+r()*.32,lt=1.35+r()*.7,St=-(rt*1.18-.25)-r()*.35;D(St,K+(r()-.5)*.32,rt,lt)}{const K=n+1.15,rt=-1.55,lt=1.05,St=1;if(b(K,rt,lt,1.2)&&!C(K,rt,.35,.15)){const U=Qa(lt,St,8,r,4);U.rotateY(r()*Ge),U.translate(K,-.06,rt),M.push(U),S.push({x:K,z:rt,r:lt})}}for(let K=-7.5;K<=n+1.5;K+=2.2){const rt=2.1+r()*.45,lt=3.7+r()*1.5,St=-3.5-r()*1,U=r()<.28&&lt>4.4;k(K+(r()-.5)*.45,St,rt,lt,U?.78+r()*.08:null)}for(let K=-4.8;K<=s+1.5;K+=2.2){const rt=2.1+r()*.45,lt=3.7+r()*1.5,St=-3.5-r()*1,U=r()<.28&&lt>4.4;k(St,K+(r()-.5)*.45,rt,lt,U?.78+r()*.08:null)}for(let K=-12.5;K<=n+3.5;K+=3.1){const rt=3.2+r()*.8,lt=6.8+r()*2.5,St=-7.4-r()*2.3;k(K+(r()-.5)*.65,St,rt,lt,.52,!1)}for(let K=-9;K<=s+3;K+=3.1){const rt=3.2+r()*.8,lt=6.8+r()*2.5,St=-7.4-r()*2.3;k(St,K+(r()-.5)*.65,rt,lt,.52,!1)}k(-7.8,-7.8,4.4,9.8,.48,!1),k(-11.2,-5.2,3.8,8.6,.5,!1),k(-5.2,-11.2,3.8,8.6,.5,!1);for(let rt=0;rt<7;rt++){const lt=rt/6,St=-3.4-lt*10.5-Math.sin(lt*Math.PI)*2.2,U=s-.8+lt*10.2+Math.sin(lt*Math.PI*.8)*1.5,Ft=1-lt*.62,Et=2.6*Ft+r()*.35,Pt=5.6*Ft+r()*.8,wt=lt<.45&&r()<.55?.68+lt*.2:null;k(St+(r()-.5)*.4,U+(r()-.5)*.4,Et,Pt,wt),rt%2===0&&D(St+Et*.72,U-Et*.35,1.25*Ft+.4,1.3*Ft+.4)}for(let rt=0;rt<8;rt++){const lt=rt/7,St=n-.5+lt*14.5,U=-4.8+Math.sin(lt*Math.PI*.85)*1.4+lt*1.5,Ft=1-lt*.58,Et=2.75*Ft+r()*.4,Pt=6*Ft+r()*.9,wt=lt<.5&&r()<.6?.64+lt*.22:null;if(k(St+(r()-.5)*.4,U+(r()-.5)*.4,Et,Pt,wt),rt<7){const Vt=3.1*Ft+r()*.45,yt=7.2*Ft+r()*1.1;k(St+.8,U-3.2-r()*1.1,Vt,yt,.56,!1)}rt%2===1&&U+Et*.68<=-2.2&&D(St,U+Et*.68,1.2*Ft+.45,1.25*Ft+.4)}for(const K of[-1,1]){const rt=No(1.3,2.7,7,r,10,5),lt=new I(K*1.4,-.08,-1.35).applyAxisAngle(new I(0,1,0),v),St=x+lt.x,U=y+lt.z;b(St,U,1.3,1.25)&&!C(St,U,1.3,.7)&&(rt.translate(St,lt.y,U),M.push(rt),S.push({x:St,z:U,r:1.3}))}if(M.length>0){const K=de(M,!1),rt=[],lt=(U,Ft,Et)=>{for(const Pt of E)if(Math.hypot(U-Pt.x,Ft-Pt.z)<Pt.r*1.15){const Vt=Pt.snowLineY-.28*(Pt.height/4.5)-.2;if(Et>=Vt)return!1}return!0};for(const U of S){let Ft=0;for(let Et=0;Et<26&&Ft<4;Et++){const Pt=r()*Ge,wt=U.r*(.35+r()*.72),Vt=U.x+Math.cos(Pt)*wt,yt=U.z+Math.sin(Pt)*wt;if(T(Vt,yt)<.3||L(Vt,yt,.1)||C(Vt,yt,.45,.5)||rt.some(([at,ft])=>Math.hypot(Vt-at,yt-ft)<.56))continue;const P=gu(K,Vt,yt);if(!Number.isFinite(P)||P<-.04||P>.72)continue;const A=.52+r()*.36;if(!lt(Vt,yt,P+1.05*A))continue;const $=r()<.62?Vl(A,r,1):ca(A*1.05,r,1);for(const at of $)at.translate(Vt,P-.03,yt),M.push(at);rt.push([Vt,yt]),Ft++}}for(const U of E){let Ft=0;const Et=U.height>5?4:3;for(let Pt=0;Pt<30&&Ft<Et;Pt++){const wt=r()*Ge,Vt=U.r*(.32+r()*.55),yt=U.x+Math.cos(wt)*Vt,P=U.z+Math.sin(wt)*Vt;if(T(yt,P)<.45||L(yt,P,.25)||C(yt,P,.5,.6)||rt.some(([ot,Bt])=>Math.hypot(yt-ot,P-Bt)<.62))continue;const A=gu(K,yt,P);if(!Number.isFinite(A)||A<.32||A>3.6||A<1.15&&r()<.35)continue;const $=.5+r()*.42,at=A+1.18*$;if(!lt(yt,P,at))continue;const ft=jo($,r);for(const ot of ft)ot.translate(yt,A-.04,P),M.push(ot);rt.push([yt,P]),Ft++}}const St=new Lt(de(M,!1),new Qt({vertexColors:!0,roughness:.88,metalness:.04}));St.castShadow=!0,St.receiveShadow=!0,e.add(St)}const q=new We;q.position.set(x,0,y),q.rotation.y=v;const z=new H(3621201),B=new H(6583435),O=new H(4862495),J=[],N=11,it=.58;for(let K=0;K<N;K++){const rt=K/(N-1)*Math.PI,lt=new ts(.22,0);lt.scale(1.15,.95,1.5),lt.rotateZ(rt-Math.PI/2),lt.translate(Math.cos(rt)*it,Math.sin(rt)*it+.06,-.05),J.push(vt(lt,(St,U)=>U>.45?B:z,.08))}const ct=new ts(.88,1);ct.scale(1.25,.65,.85),ct.translate(0,.98,-.35),J.push(vt(ct,()=>B,.08));const ht=new Kt(1.6,1.2,.5);ht.translate(0,.55,-1.05),J.push(vt(ht,()=>z));for(const K of[-1,1]){const rt=new Kt(.11,.62,.14);rt.translate(K*.44,.31,-.08),J.push(vt(rt,()=>O))}const G=new Kt(1.02,.11,.16);G.translate(0,.63,-.08),J.push(vt(G,()=>O));const nt=new Lt(de(J,!1),new Qt({vertexColors:!0,roughness:.9}));nt.castShadow=!0,nt.receiveShadow=!0,q.add(nt);const mt=new Lt(new Kt(.84,.62,.82),new Re({color:197896}));mt.position.set(0,.31,-.44),q.add(mt);const dt=new An(.09,0),ut=new Qt({color:16757575,emissive:16739072,emissiveIntensity:2,roughness:.25});for(const K of[-1,1]){const rt=new Lt(dt,ut);rt.position.set(K*.56,.48,.12),q.add(rt)}const Mt=new is(16746547,2.2,4,1.5);return Mt.position.set(0,.55,.35),q.add(Mt),e.add(q),e}const ol=-.11,Cx=-.4,Rx=70;function Px(i=808){let t=i;return()=>((t=t*16807%2147483647)-1)/2147483646}const al=(i,t,e)=>{const n=Math.min(1,Math.max(0,(e-i)/(t-i)));return n*n*(3-2*n)};function Ix(i){const t=[],e=new H(6583435),n=new H(9132587),s=new H(7620384),r=new H(6043158);for(const a of[-.46,.46]){const c=new Kt(.14,.08,.88);c.translate(a,.03,0),t.push(vt(c,()=>e,.06))}const o=7;for(let a=0;a<o;a++){const c=a/(o-1)-.5,l=.052+(.25-c*c)*.05,h=new Kt(.115,.026,.84);h.translate(c*.86,l,0),t.push(vt(h,()=>a%2===0?n:s,.05))}for(const a of[-.39,.39]){for(const l of[-.36,0,.36]){const h=new Kt(.055,.16,.055);h.translate(l,.12,a),t.push(vt(h,()=>r))}const c=new Kt(.86,.035,.045);c.translate(0,.19,a),t.push(vt(c,()=>r))}if(!i)for(const a of t)a.rotateY(Math.PI/2);return t}function Lx(i){const t=new Mf({vertexColors:!0,roughness:.12,metalness:.05,clearcoat:1,clearcoatRoughness:.08});return t.onBeforeCompile=e=>{e.uniforms.uTime=i,e.vertexShader=e.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vWorldPos;`).replace("#include <worldpos_vertex>",`#include <worldpos_vertex>
vWorldPos = (modelMatrix * vec4(transformed, 1.0)).xyz;`),e.fragmentShader=e.fragmentShader.replace("#include <common>",`#include <common>
uniform float uTime;
varying vec3 vWorldPos;`).replace("#include <dithering_fragment>",`
        float flow = vWorldPos.z - vWorldPos.y - uTime * 2.2;
        float ripple = sin(flow * 9.0 + sin(vWorldPos.x * 7.0 + uTime * 1.5) * 1.6);
        float foam = smoothstep(0.82, 0.98, ripple);
        gl_FragColor.rgb = mix(gl_FragColor.rgb, vec3(0.88, 0.97, 1.0), foam * 0.35);
        float glint = pow(max(0.0, sin(vWorldPos.x * 23.0 + uTime * 1.7) * sin(vWorldPos.z * 19.0 - uTime * 1.3)), 18.0);
        gl_FragColor.rgb += vec3(1.0, 0.97, 0.85) * glint * 0.45;
        #include <dithering_fragment>
        `)},t}function Dx(i,t,e,n,s){const o=Math.ceil(Rx/.5),a=[],c=[],l=[],h=new H;for(let u=0;u<=o;u++){const d=i+u*.5,g=t(d),_=.5+.8*al(i,i+8,d),p=al(i,i+2.2,d),m=.017+(ol-.017)*p,x=Math.max(0,1-Math.abs(d-(i+1.5))/1.1);for(const y of[-1,0,1])a.push(g+y*_,m,d),h.copy(y===0?n:e).lerp(s,x*.8),c.push(h.r,h.g,h.b)}for(let u=0;u<o;u++)for(let d=0;d<2;d++){const g=u*3+d,_=g+1,p=(u+1)*3+d,m=p+1;l.push(g,p,_,_,p,m)}const f=new Pe;return f.setAttribute("position",new ie(a,3)),f.setAttribute("color",new ie(c,3)),f.setIndex(l),f.computeVertexNormals(),f.toNonIndexed()}function Ux(i){const t=new We,e=i.width,n=i.height,s=Px(909),r=i.river?i.river.map(C=>[C%e,Math.floor(C/e)]):Sd(i),o=new Set(r.map(([C,L])=>L*e+C)),a=new Set,c=new Set,l=[],h=[],f=[],u=new H(957144),d=new H(5030896),g=new H(14742270),_=new H(7042696),p=new H(5078087),m=new H(8034876),x=new H(9676362),y=new H(5978658),v=new H(4099918),M=new H(16033480),E=r[r.length-1][0]+.5,T=C=>{const L=al(n+1,n+12,C);return E+Math.sin((C-n)*.17+.6)*1.6*L};for(const[C,L]of r){const D=L*e+C;L===0&&c.add(C);const k=i.tiles[D]===1;k&&a.add(D);const q=new gn(1.02,1.02,2,2);if(q.rotateX(-Math.PI/2),q.translate(C+.5,.017,L+.5),l.push(vt(q,B=>Math.abs(B-(C+.5))>.36?d:u)),L===0){for(const O of[-.45,.45]){const J=new ts(.24,0);J.scale(.9,1.3,1.2),J.translate(C+.5+O,.2,.05),h.push(vt(J,()=>_,.08))}const B=new ts(.32,0);B.scale(1.8,.65,1),B.translate(C+.5,.44,.02),h.push(vt(B,()=>_,.08))}if(!k&&s()<.3){const B=C+.5+(s()-.5)*.4,O=L+.5+(s()-.5)*.4,J=new pi(.06+s()*.04,8);if(J.rotateX(-Math.PI/2),J.translate(B,.024,O),l.push(vt(J,()=>v)),s()<.5){const N=new De(.025,.04,5);N.translate(B,.045,O),l.push(vt(N,()=>M))}}const z=[[C-1,L,C+.03,L+.5],[C+1,L,C+.97,L+.5],[C,L-1,C+.5,L+.03],[C,L+1,C+.5,L+.97]];for(const[B,O,J,N]of z){if(B<0||O<0||B>=e||O>=n||o.has(O*e+B)||k&&i.tiles[O*e+B]===1)continue;const it=B===C;for(let ct=-1;ct<=1;ct++){const ht=new ts(.085+s()*.04,0);ht.scale(1.2,.65,1.2);const G=J+(it?ct*.3+(s()-.5)*.08:(s()-.5)*.04),nt=N+(it?(s()-.5)*.04:ct*.3+(s()-.5)*.08);ht.rotateY(s()*Math.PI),ht.translate(G,.028,nt),h.push(vt(ht,()=>s()>.35?_:p,.1))}if(!k&&s()<.45){const ct=J+(it?(s()-.5)*.5:(s()-.5)*.05),ht=N+(it?(s()-.5)*.05:(s()-.5)*.5);for(let G=0;G<4;G++){const nt=.28+s()*.22,mt=new De(.012,nt,4);if(mt.rotateZ((s()-.5)*.3),mt.rotateX((s()-.5)*.3),mt.translate(ct+(s()-.5)*.08,nt/2,ht+(s()-.5)*.08),h.push(vt(mt,()=>s()<.5?m:x)),G===0){const dt=new me(.014,.014,.07,5);dt.translate(ct,nt*.85,ht),h.push(vt(dt,()=>y))}}}}if(k){const B=C>0&&i.tiles[L*e+(C-1)]===1||C<e-1&&i.tiles[L*e+(C+1)]===1,O=Ix(B);for(const J of O)J.translate(C+.5,0,L+.5),f.push(J)}}l.push(Dx(n,T,d,u,g));const w={uTime:{value:0}},b=Lx(w.uTime);if(l.length>0){const C=new Lt(de(l,!1),b);C.receiveShadow=!0,t.add(C)}if(h.length>0){const C=new Lt(de(h,!1),new Qt({vertexColors:!0,roughness:.9,side:nn}));C.castShadow=!0,C.receiveShadow=!0,t.add(C)}if(f.length>0){const C=new Lt(de(f,!1),new Qt({vertexColors:!0,roughness:.82}));C.castShadow=!0,C.receiveShadow=!0,t.add(C)}return{group:t,bridgeTiles:a,riverColsAtNorth:c,riverCells:o,exitX:E,extX:T,update:C=>{w.uTime.value=C}}}function Nx(i,t,e,n){const s=Ur(i),r=new Map;for(const u of[s.short,s.mid,s.long]){let d=0;for(let g=0;g<u.length-1;g++){const _=u[g],p=u[g+1];let m=_%t,x=Math.floor(_/t);const y=p%t,v=Math.floor(p/t),M=Math.sign(y-m),S=Math.sign(v-x),E=Math.hypot(M,S)||1,T=M/E,w=S/E;for(;m!==y||x!==v;)r.has(x*t+m)||r.set(x*t+m,{step:d,dx:T,dz:w}),m+=M,x+=S,d++;g===u.length-2&&!r.has(v*t+y)&&r.set(v*t+y,{step:d,dx:T,dz:w})}}const o=Array.from(r.keys());for(let u=0;u<o.length;u++){const d=o[u],g=r.get(d),_=d%t,p=Math.floor(d/t);for(const[m,x]of[[-1,0],[1,0],[0,-1],[0,1]]){const y=_+m,v=p+x;if(y<0||v<0||y>=t||v>=e)continue;const M=v*t+y;i.tiles[M]===1&&!r.has(M)&&(r.set(M,{...g}),o.push(M))}}const a=Math.max(1,n.length),c=new Float32Array(a),l=new Float32Array(a*2);for(let u=0;u<n.length;u++){const[d,g]=n[u],_=Math.floor(d),p=Math.floor(g),m=r.get(p*t+_);c[u]=m?m.step:0,l[u*2+0]=m?m.dx:0,l[u*2+1]=m?m.dz:1}const h={uTime:{value:0},uTelegraph:{value:1}};let f=1;return{attach(u){u.setAttribute("aPathStep",new pn(c,1)),u.setAttribute("aPathDir",new pn(l,2))},patchMaterial(u){u.onBeforeCompile=d=>{d.uniforms.uTime=h.uTime,d.uniforms.uTelegraph=h.uTelegraph,d.vertexShader=d.vertexShader.replace("#include <common>",`#include <common>
            attribute float aPathStep;
            attribute vec2 aPathDir;
            varying float vPathStep;
            varying vec2 vPathDir;
            varying vec2 vTileUV;
            varying float vTopMask;`).replace("#include <begin_vertex>",`#include <begin_vertex>
            vPathStep = aPathStep;
            vPathDir = aPathDir;
            vTileUV = position.xz / 0.97;
            vTopMask = step(0.5, normal.y);`),d.fragmentShader=d.fragmentShader.replace("#include <common>",`#include <common>
            uniform float uTime;
            uniform float uTelegraph;
            varying float vPathStep;
            varying vec2 vPathDir;
            varying vec2 vTileUV;
            varying float vTopMask;`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
            if (uTelegraph > 0.001) {
              vec2 dir = normalize(vPathDir + vec2(1e-5, 0.0));
              float along = dot(vTileUV, dir);
              float across = abs(dot(vTileUV, vec2(-dir.y, dir.x)));
              float phase = (vPathStep + along) + across * 1.15 - uTime * 2.2;
              float chevron = smoothstep(0.65, 1.0, sin(phase * 6.28318));
              float edgeMask = smoothstep(0.46, 0.26, across);
              totalEmissiveRadiance += vec3(0.45, 0.85, 1.0) * (chevron * edgeMask * vTopMask * uTelegraph * 0.95);
            }`)},u.customProgramCacheKey=()=>"path-telegraph-v2"},setActive(u){f=u?1:0},update(u,d=1/60){h.uTime.value=u;const g=1-Math.exp(-5*Math.max(0,d));h.uTelegraph.value+=(f-h.uTelegraph.value)*g}}}const Ef={deep:[.25,1,.42],bright:[.85,1,.88]},Fx={deep:[1,.2,.16],bright:[1,.8,.72]},Bx=`
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`,Ox=`
uniform float uTime;
uniform float uIntensity;
uniform vec3 uDeep;
uniform vec3 uBright;
varying vec2 vUv;

void main() {
  // CircleGeometry UVs are centered at (0.5, 0.5); work in polar space.
  vec2 c = vUv - 0.5;
  float r = length(c) * 2.0;          // 0 center .. 1 rim
  float ang = atan(c.y, c.x);

  // Outer boundary ring with a bright rim.
  float rim = smoothstep(0.86, 0.94, r) * (1.0 - smoothstep(0.96, 1.0, r));

  // Inner rune ring: dashes rotating one way.
  float inner = smoothstep(0.58, 0.64, r) * (1.0 - smoothstep(0.72, 0.78, r));
  float dashes = step(0.35, fract(ang * 3.8197 + uTime * 0.35)); // 12 spokes
  inner *= dashes;

  // Faint counter-rotating inner sigil ring.
  float sigil = smoothstep(0.3, 0.34, r) * (1.0 - smoothstep(0.4, 0.44, r));
  sigil *= step(0.5, fract(-ang * 2.5465 - uTime * 0.22)); // 8 spokes

  // Slow radial pulse sweeping outward.
  float pulse = 0.6 + 0.4 * sin(r * 12.0 - uTime * 2.2);

  float glow = (rim * 1.0 + inner * 0.8 + sigil * 0.5) * pulse;
  glow *= 1.0 - smoothstep(0.95, 1.0, r); // fade at the very edge

  vec3 col = mix(uDeep, uBright, rim * 0.6);
  float a = clamp(glow, 0.0, 1.0) * uIntensity;
  gl_FragColor = vec4(col * (0.7 + glow * 1.3), a);
}
`,zx=`
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`,kx=`
uniform float uTime;
uniform float uIntensity;
uniform float uPhase;
uniform vec3 uDeep;
uniform vec3 uBright;
varying vec2 vUv;

void main() {
  // vUv.y: 0 bottom .. 1 top. Rays are strongest at the ground and fade out
  // upward; u (around/along the plane) drives the shimmer.
  float up = vUv.y;
  float vertical = pow(1.0 - up, 1.6);            // bright at the base
  float horizontal = smoothstep(0.0, 0.25, vUv.x) * (1.0 - smoothstep(0.75, 1.0, vUv.x));

  // Upward drift: bright bands climb the ray over time.
  float climb = sin(up * 14.0 - uTime * 3.2 + uPhase) * 0.5 + 0.5;
  float bands = 0.55 + 0.45 * pow(climb, 2.0);

  // Per-ray flicker so neighbouring rays pulse out of sync.
  float flicker = 0.75 + 0.25 * sin(uTime * 2.6 + uPhase * 3.1);

  float a = vertical * horizontal * bands * flicker * uIntensity;
  vec3 col = mix(uDeep, uBright, vertical * 0.6);
  gl_FragColor = vec4(col * (0.8 + bands * 0.8), a);
}
`,tc=10,_u=1.5,Hx=.16,ec=.95;function vu(i=Ef){const t=new We,e=new H(...i.deep),n=new H(...i.bright),s={uTime:{value:0},uIntensity:{value:1},uDeep:{value:e},uBright:{value:n}},r=new Qe({uniforms:s,vertexShader:Bx,fragmentShader:Ox,transparent:!0,blending:Je,depthWrite:!1,side:nn}),o=new Lt(new pi(ec,48),r);o.rotation.x=-Math.PI/2,o.position.y=.06,o.renderOrder=10,t.add(o);const a=[],c=new gn(Hx,_u);c.translate(0,_u/2,0);for(let h=0;h<tc;h++){const f={uTime:{value:0},uIntensity:{value:1},uPhase:{value:h/tc*Math.PI*2},uDeep:{value:e},uBright:{value:n}};a.push(f);const u=new Qe({uniforms:f,vertexShader:zx,fragmentShader:kx,transparent:!0,blending:Je,depthWrite:!1,side:nn}),d=new Lt(c,u),g=h/tc*Math.PI*2;d.position.set(Math.cos(g)*(ec-.12),.05,Math.sin(g)*(ec-.12)),d.rotation.y=-g+Math.PI/2,d.renderOrder=11,t.add(d)}let l=1;return{mesh:t,update(h){s.uTime.value=h,s.uIntensity.value=l;for(const u of a)u.uTime.value=h,u.uIntensity.value=l;const f=1+.06*Math.sin(h*1.7);t.scale.set(f,1+.12*Math.sin(h*1.7+1.2),f),t.rotation.y=h*.15,t.visible=l>.01},setIntensity(h){l=Math.max(0,Math.min(1,h))}}}const Gs=Math.PI*2,Zt=(i,t)=>i+Math.random()*(t-i);class Gx{constructor(){F(this,"dirX",.8);F(this,"dirZ",.6);F(this,"time",0)}update(t){this.time=t;const e=.55+.4*Math.sin(t*.05)+.15*Math.sin(t*.13);this.dirX=Math.cos(e),this.dirZ=Math.sin(e)}strengthAt(t,e){const n=this.time,s=t*this.dirX+e*this.dirZ,r=Math.max(0,Math.sin(s*.22-n*1.25));return .5+.25*Math.sin(n*.37+s*.05)+.65*r*r}}const je=new Gx;class Fs{constructor(t,e,n,s,r=1){F(this,"mesh");F(this,"d");F(this,"n",0);F(this,"frame",0);this.cap=n,this.amp=s,this.slices=r,this.mesh=new $n(t,e,Math.max(1,n)),this.mesh.instanceMatrix.setUsage(sn),this.mesh.instanceColor=new pn(new Float32Array(Math.max(1,n)*3),3),this.mesh.count=0,this.mesh.frustumCulled=!1,this.d=new Float32Array(Math.max(1,n)*6)}get count(){return this.n}add(t,e,n,s,r,o){if(this.n>=this.cap)return;const a=this.n*6;this.d[a]=t,this.d[a+1]=e,this.d[a+2]=n,this.d[a+3]=s,this.d[a+4]=r,this.d[a+5]=Math.random()*Gs;const c=this.mesh.instanceColor.array;c[this.n*3]=o.r,c[this.n*3+1]=o.g,c[this.n*3+2]=o.b,this.n++}finalize(){this.mesh.count=this.n;for(let t=0;t<this.n;t++)this.write(t);this.mesh.instanceMatrix.needsUpdate=!0,this.mesh.instanceColor.needsUpdate=!0}update(){if(this.n===0)return;const t=this.slices,e=this.frame++%t;for(let n=e;n<this.n;n+=t)this.write(n);this.mesh.instanceMatrix.needsUpdate=!0}write(t){const e=t*6,n=this.d,s=n[e],r=n[e+1],o=n[e+2],a=n[e+3],c=n[e+4],l=n[e+5],h=je.strengthAt(s,o)*this.amp*(.85+.3*Math.sin(je.time*2.3+l)),f=je.dirX*h*c,u=je.dirZ*h*c,d=Math.cos(a)*c,g=Math.sin(a)*c,_=this.mesh.instanceMatrix.array,p=t*16;_[p]=d,_[p+1]=0,_[p+2]=-g,_[p+3]=0,_[p+4]=f,_[p+5]=c,_[p+6]=u,_[p+7]=0,_[p+8]=g,_[p+9]=0,_[p+10]=d,_[p+11]=0,_[p+12]=s,_[p+13]=r,_[p+14]=o,_[p+15]=1}dispose(){this.mesh.geometry.dispose(),this.mesh.material.dispose(),this.mesh.dispose()}}function Vx(){const i=new De(.04,.24,5);i.rotateX(Math.PI/2);const t=new H(16053751),e=new H(10133933),n=vt(i,(r,o)=>o>.01?e:t),s=new Pe;return s.setAttribute("position",new ie([0,0,-.1,-.05,0,-.23,.05,0,-.23],3)),s.setAttribute("normal",new ie([0,1,0,0,1,0,0,1,0],3)),s.setAttribute("color",new ie([.9,.9,.92,.35,.37,.42,.35,.37,.42],3)),de([n,s],!1)}function xu(i){const t=[0,0,.07],e=[i*.17,0,.05],n=[i*.31,0,-.13],s=[0,0,-.09],r=[...t,...e,...n,...t,...n,...s],o=[.95,.96,.97,.7,.72,.76,.2,.22,.27,.95,.96,.97,.2,.22,.27,.92,.93,.95],a=new Pe;return a.setAttribute("position",new ie(r,3)),a.setAttribute("normal",new ie(new Array(18).fill(0).map((c,l)=>l%3===1?1:0),3)),a.setAttribute("color",new ie(o,3)),a}class Wx{constructor(t){F(this,"meshes");F(this,"bodies");F(this,"wings");F(this,"wingsL");F(this,"flocks",[]);F(this,"center");F(this,"body",new oe);F(this,"tmp",new oe);F(this,"wingM",new oe);F(this,"q",new En);F(this,"e",new Cn);F(this,"p",new I);F(this,"sc",new I);F(this,"zero",new oe().makeScale(0,0,0));this.center=t.clone();const e=[{far:!1,n:5},{far:!1,n:6},{far:!0,n:9}];let n=0;for(const o of e)this.flocks.push({active:!1,delay:Zt(1,6),far:o.far,slot:n,n:o.n,size:1,alt:6,speed:5,dirX:1,dirZ:0,x:0,z:0,travelled:0,total:1,seed:Math.random()*100,offs:new Float32Array(o.n*3),phase:new Float32Array(o.n),hz:new Float32Array(o.n)}),n+=o.n;const s=n,r=new Qt({vertexColors:!0,side:nn,roughness:.85});this.bodies=new $n(Vx(),r,s),this.wings=new $n(xu(1),r,s),this.wingsL=new $n(xu(-1),r,s);for(const o of[this.bodies,this.wings,this.wingsL]){o.instanceMatrix.setUsage(sn),o.count=s,o.frustumCulled=!1,o.castShadow=!1,o.receiveShadow=!1;for(let a=0;a<s;a++){o.setMatrixAt(a,this.zero);const c=.78+Math.random()*.22;o.setColorAt(a,new H(c,c,c))}}this.meshes=[this.bodies,this.wings,this.wingsL]}spawn(t){const e=t.far?120:62,n=Zt(0,Gs);t.dirX=Math.cos(n),t.dirZ=Math.sin(n);const s=Zt(-(t.far?25:9),t.far?25:9);t.x=this.center.x-t.dirX*e-t.dirZ*s,t.z=this.center.z-t.dirZ*e+t.dirX*s,t.travelled=0,t.total=e*2,t.speed=t.far?Zt(7,10):Zt(4.5,6.5),t.alt=t.far?Zt(14,22):Zt(5,8.5),t.size=t.far?2.3:1,t.active=!0;for(let r=0;r<t.n;r++){const o=Math.ceil(r/2),a=r===0?0:r%2?1:-1;t.offs[r*3]=o*.9*t.size+Zt(-.2,.2),t.offs[r*3+1]=a*o*.7*t.size+Zt(-.15,.15),t.offs[r*3+2]=Zt(-.25,.25)*t.size,t.phase[r]=Zt(0,Gs),t.hz[r]=t.far?Zt(5,7):Zt(7,10)}}update(t,e){for(const n of this.flocks){if(!n.active)if(n.delay-=e,n.delay<=0)this.spawn(n);else continue;if(n.x+=n.dirX*n.speed*e,n.z+=n.dirZ*n.speed*e,n.travelled+=n.speed*e,n.travelled>n.total){n.active=!1,n.delay=n.far?Zt(8,22):Zt(5,16);for(let c=0;c<n.n;c++)this.hide(n.slot+c);continue}const s=-n.dirZ,r=n.dirX,o=Math.atan2(n.dirX,n.dirZ),a=Math.sin(t*.35+n.seed)>.72?.12:1;for(let c=0;c<n.n;c++){const l=n.offs[c*3],h=n.offs[c*3+1],f=n.offs[c*3+2];n.phase[c]+=e*Gs*n.hz[c]*(.4+.6*a);const u=Math.sin(t*1.1+n.seed+c)*.18*n.size;this.p.set(n.x-n.dirX*l+s*h,n.alt+f+u+Math.sin(n.phase[c])*.03*n.size,n.z-n.dirZ*l+r*h);const d=Math.sin(t*.7+n.seed+c*1.3)*.14,g=Math.cos(t*.9+n.seed+c)*.05-Math.sin(n.phase[c])*.03;this.e.set(g,o+Math.sin(t*.4+c)*.04,d,"YXZ"),this.q.setFromEuler(this.e),this.sc.setScalar(n.size),this.body.compose(this.p,this.q,this.sc);const _=n.slot+c;this.bodies.setMatrixAt(_,this.body);const p=Math.sin(n.phase[c])*.75*(.35+.65*a);this.wingM.multiplyMatrices(this.body,this.tmp.makeRotationZ(p)),this.wings.setMatrixAt(_,this.wingM),this.wingM.multiplyMatrices(this.body,this.tmp.makeRotationZ(-p)),this.wingsL.setMatrixAt(_,this.wingM)}}for(const n of this.meshes)n.instanceMatrix.needsUpdate=!0}hide(t){for(const e of this.meshes)e.setMatrixAt(t,this.zero)}dispose(){for(const t of this.meshes)t.geometry.dispose(),t.dispose();this.bodies.material.dispose()}}const Mu=[1,.7,.2],yu=[.6,.08,0];class Xx{constructor(t){F(this,"group",new We);F(this,"birds");F(this,"fx",null);F(this,"camps",[]);F(this,"tower",null);F(this,"ratio",1);F(this,"lastTime",-1);this.birds=new Wx(t);for(const e of this.birds.meshes)this.group.add(e)}attachFx(t){this.fx=t}addCampfire(t){this.camps.push({...t,acc:0,eacc:0})}setTower(t,e,n){this.tower={x:t,y:e,z:n,acc:0,eacc:0}}setShrineRatio(t){this.ratio=t}update(t){var s;const e=this.lastTime<0?0:Math.min(.1,Math.max(0,t-this.lastTime));this.lastTime=t,je.update(t),this.birds.update(t,e);for(const r of this.camps){const o=.85+.15*Math.sin(t*11+r.x)+.08*Math.sin(t*23+r.z);if((s=r.flames[0])==null||s.scale.set(1,o,1),r.flames[1]&&r.flames[1].scale.set(1,2-o,1),r.light.intensity=1.3+.5*o,!this.fx||e<=0)continue;const a=je.strengthAt(r.x,r.z);for(r.acc+=e*6;r.acc>=1;)r.acc-=1,this.fx.emitSmoke({x:r.x+Zt(-.04,.04),y:r.y+.35,z:r.z+Zt(-.04,.04),vx:je.dirX*a*Zt(.5,.9),vy:Zt(.55,.85),vz:je.dirZ*a*Zt(.5,.9),life:Zt(2.2,3.4),size:.22,size1:Zt(.8,1.2),c0:[.5,.5,.52],c1:[.3,.3,.33],drag:.35,gain:.55,fadeIn:.25,fadePow:1.1,rot:Zt(0,Gs),spin:Zt(-.4,.4)});for(r.eacc+=e*3;r.eacc>=1;)r.eacc-=1,this.fx.emitGlow({x:r.x+Zt(-.06,.06),y:r.y+.3,z:r.z+Zt(-.06,.06),vx:je.dirX*a*.8+Zt(-.2,.2),vy:Zt(.9,1.5),vz:je.dirZ*a*.8+Zt(-.2,.2),life:Zt(.8,1.5),size:.05,size1:.01,c0:Mu,c1:yu,drag:.3,gravity:.2,fadePow:1})}const n=this.tower;if(n&&this.fx&&e>0){const r=this.ratio,o=je.strengthAt(n.x,n.z),a=r>0;if(a)for(n.eacc+=e*(3+5*r);n.eacc>=1;)n.eacc-=1,this.fx.emitGlow({x:n.x+Zt(-.08,.08),y:n.y,z:n.z+Zt(-.08,.08),vx:je.dirX*o*Zt(.6,1.1),vy:Zt(.7,1.4),vz:je.dirZ*o*Zt(.6,1.1),life:Zt(1.5,2.6),size:.055,size1:.01,c0:Mu,c1:yu,drag:.25,gravity:.15,fadePow:1});const c=a?2+(1-r)*9:9;for(n.acc+=e*c;n.acc>=1;){n.acc-=1;const l=a?.25+(1-r)*.6:.9,h=.55-l*.25;this.fx.emitSmoke({x:n.x+Zt(-.07,.07),y:n.y+.05,z:n.z+Zt(-.07,.07),vx:je.dirX*o*Zt(.7,1.2),vy:Zt(.6,1),vz:je.dirZ*o*Zt(.7,1.2),life:a?Zt(2.2,3.2):Zt(3,4.5),size:a?.14:.2,size1:a?Zt(.5,.8):Zt(1.1,1.7),c0:[h,h,h+.02],c1:[h*.55,h*.55,h*.6],drag:.3,gain:.3+l*.55,fadeIn:.3,fadePow:1.1,rot:Zt(0,Gs),spin:Zt(-.4,.4)})}}}dispose(){this.birds.dispose()}}const nc=Math.PI*2,Yx=Math.cos(Math.PI/8),As=i=>Math.min(1,Math.max(0,i)),wu=(i,t,e)=>i+(t-i)*e,Cs=2.03,Su=2.5,qx=2.27,$x=2.64;function Zx(i){return i<=1?wu(.52,.44,(i-.2)/.8):wu(.44,.34,(i-1)/.85)}const po=i=>Zx(i)*Yx,jx=new H(8224906),bu=new H(11975362),Kx=new H(5666890),ki=new H(12896205),Eu=new H(8007463),Jx=new H(10897722),Qx=new H(5913378),mo=new H(2829619),tM=new H(460811);function eM(){const i=new We,t=new H,e=(()=>{let ht=4242;return()=>((ht=ht*16807%2147483647)-1)/2147483646})(),n=(ht,G,nt,mt)=>{t.lerpColors(jx,bu,As(G/mt)),t.multiplyScalar(.92+Ye(ht*4,G*4,nt*4)*.16);const dt=As(1-G/.6)*.75+(Ye(ht*2,G*3,nt*2)>.88?.3:0);return t.lerp(Kx,As(dt)*.75),t},s=[],r=(ht,G,nt,mt,dt=1,ut)=>{const Mt=new me(ht,G,nt,8,dt);Mt.rotateY(Math.PI/8),Mt.translate(0,mt,0),s.push(vt(Mt,ut?()=>ut:(K,rt,lt)=>n(K,rt,lt,2.1),.07))};r(.7,.72,.1,.05),r(.62,.64,.1,.15),r(.44,.52,.8,.6,8),r(.5,.5,.06,1,1,ki),r(.34,.44,.85,1.425,8),r(.52,.36,.13,1.915,2,ki),r(.55,.55,.05,2.005,1,ki);for(let ht=0;ht<16;ht++){const G=ht/16*nc,nt=new Kt(.15,.17,.09);nt.rotateY(G),nt.translate(Math.sin(G)*.5,Cs+.085,Math.cos(G)*.5),s.push(vt(nt,(mt,dt,ut)=>n(mt,dt,ut,2.6),.08))}r(.24,.26,.1,Cs+.05);const o=new me(.21,.12,.1,10);o.translate(0,Cs+.15,0),s.push(vt(o,()=>mo));const a=new on(.21,.02,5,10);a.rotateX(Math.PI/2),a.translate(0,Cs+.2,0),s.push(vt(a,()=>mo));for(let ht=0;ht<8;ht++){const G=ht/8*nc+Math.PI/8,nt=Math.sin(G)*.37,mt=Math.cos(G)*.37,dt=new me(.03,.036,.8,6);dt.translate(nt,2.43,mt),s.push(vt(dt,(Mt,K,rt)=>n(Mt,K,rt,3),.06));const ut=new Kt(.09,.05,.09);ut.rotateY(G),ut.translate(nt,Cs+.025,mt),s.push(vt(ut,()=>ki))}r(.42,.42,.06,2.84,1,ki);const c=new De(.6,.5,8,2);c.rotateY(Math.PI/8),c.translate(0,3.12,0),s.push(vt(c,(ht,G)=>t.lerpColors(Eu,Jx,As((G-2.87)/.5)),.13)),r(.6,.62,.05,2.89,1,Eu);const l=new rn(.05,0);l.translate(0,3.4,0),s.push(vt(l,()=>mo));const h=new me(.012,.014,.4,5);h.translate(0,3.58,0),s.push(vt(h,()=>mo));{const ht=po(.4),G=new Kt(.22,.36,.05);G.translate(0,.38,ht),s.push(vt(G,()=>tM));const nt=new Kt(.19,.33,.02);nt.translate(0,.37,ht-.012),s.push(vt(nt,()=>Qx,.1));for(const Mt of[-1,1]){const K=new Kt(.05,.4,.075);K.translate(Mt*.15,.4,ht+.01),s.push(vt(K,()=>ki,.06))}const mt=new Kt(.36,.07,.08);mt.translate(0,.6,ht+.01),s.push(vt(mt,()=>ki,.06));const dt=new Kt(.07,.09,.09);dt.translate(0,.65,ht+.012),s.push(vt(dt,()=>bu));const ut=new Kt(.42,.05,.17);ut.translate(0,.225,.6),s.push(vt(ut,(Mt,K,rt)=>n(Mt,K,rt,2),.08))}const f=new H(4160060),u=new H(3107381);for(let ht=0;ht<7;ht++){const G=.28+e()*.75,nt=-Math.PI/2+(e()-.5)*1.1,mt=po(G)+.02,dt=new rn(.05+e()*.05,0);dt.scale(1.2,1,.7),dt.translate(Math.sin(nt)*mt,G,Math.cos(nt)*mt),s.push(vt(dt,()=>e()<.5?f:u,.1))}for(let ht=0;ht<4;ht++){const G=e()*nc,nt=Qs(.35+e()*.3,e);nt.translate(Math.sin(G)*(.82+e()*.12),.02,Math.cos(G)*(.82+e()*.12)),s.push(nt)}const d=new Lt(de(s,!1),new Qt({vertexColors:!0,roughness:.9,metalness:.02}));d.castShadow=!0,d.receiveShadow=!0,i.add(d);const g=new H(1,.6,.2),_=new Re({color:g.clone()});{const ht=[],G=[[90,.85],[-90,.85],[45,1.3],[-45,1.3],[135,1.3],[-135,1.3],[180,.95]];for(const[nt,mt]of G){const dt=nt*Math.PI/180,ut=new Kt(.06,.15,.03);ut.rotateY(dt);const Mt=po(mt)+.012;ut.translate(Math.sin(dt)*Mt,mt,Math.cos(dt)*Mt),ht.push(ut);const K=new Kt(.075,.025,.035);K.rotateY(dt),K.translate(Math.sin(dt)*(Mt+.001),mt+.085,Math.cos(dt)*(Mt+.001)),ht.push(K)}i.add(new Lt(de(ht,!1),_))}const p=(ht,G)=>new Re({color:ht,transparent:!0,opacity:G,blending:Je,depthWrite:!1}),m=Cs+.2,x=new Lt(new De(.1,.38,7),p(16743199,.85));x.position.y=m+.19;const y=new Lt(new De(.055,.25,6),p(16766814,.95));y.position.y=m+.125;const v=new Lt(new pi(.16,12),p(16742943,.9));v.rotation.x=-Math.PI/2,v.position.y=m+.012,i.add(x,y,v);const M=new Lt(new An(.13,0),new Qt({color:16638023,emissive:16096779,emissiveIntensity:1.4,roughness:.25,metalness:.1}));M.scale.set(.85,1.4,.85),M.position.y=Su,M.castShadow=!1,i.add(M);const S=new is(16754240,1.8,5.5,1.5);S.position.set(0,2.45,0),i.add(S);const E=new We;E.position.set(0,3.7,0);const T=.4,w=new gn(T,.16,8,1);w.translate(T/2,0,0);const b=new Lt(w,new Qt({color:12131356,side:nn,roughness:.8}));E.add(b),i.add(E);const C=w.attributes.position,L=Float32Array.from({length:C.count},(ht,G)=>C.getX(G)),D=14,k=[[45,.35,0,.22,.012],[-45,.45,-.05,.26,.012],[0,.75,.12,.3,.013],[90,.55,0,.3,.013],[-90,.9,.06,.34,.013],[135,.5,-.05,.34,.013],[-135,.7,.05,.38,.014],[45,.95,.08,.4,.014],[0,1.15,-.1,.42,.014],[-45,1.2,0,.5,.017],[90,1.1,-.08,.55,.017],[45,1.4,.05,.6,.018],[-90,.3,0,.9,.021],[0,1,.1,.8,.022]],q=new Re({vertexColors:!0}),z=new Re({vertexColors:!0}),B=9,O=(ht,G,nt)=>{const mt=new H(.035,.04,.055),dt=nt?new H(1.7,.55,.12):new H(.09,.1,.13),ut=[],Mt=(Ft,Et,Pt,wt,Vt,yt)=>{const P=Math.hypot(Pt-Ft,wt-Et),A=Math.atan2(wt-Et,Pt-Ft),$=new Kt(Vt,P*1.06,yt?.016:.012);$.rotateZ(A-Math.PI/2),$.translate((Ft+Pt)/2,(Et+wt)/2,yt?.003:0),ut.push(vt($,()=>yt?dt:mt))},K=[[0,0]];let rt=0,lt=0,St=Math.PI/2+(e()-.5)*.5;const U=6;for(let Ft=0;Ft<U;Ft++)St=Math.min(Math.PI/2+.9,Math.max(Math.PI/2-.9,St+(e()-.5)*1.1)),rt+=Math.cos(St)*(ht/U),lt+=Math.sin(St)*(ht/U),K.push([rt,lt]);for(let Ft=0;Ft<U;Ft++)Mt(K[Ft][0],K[Ft][1],K[Ft+1][0],K[Ft+1][1],G,!1),Mt(K[Ft][0],K[Ft][1],K[Ft+1][0],K[Ft+1][1],G*.42,!0);for(const Ft of[2,4]){const[Et,Pt]=K[Ft],wt=e()<.5?-1:1,Vt=Math.PI/2+wt*(.7+e()*.5),yt=ht*.28;Mt(Et,Pt,Et+Math.cos(Vt)*yt,Pt+Math.sin(Vt)*yt,G*.7,!1),Mt(Et,Pt,Et+Math.cos(Vt)*yt,Pt+Math.sin(Vt)*yt,G*.3,!0)}for(let Ft=0;Ft<2;Ft++){const[Et,Pt]=K[1+Math.floor(e()*U)],wt=new Kt(G*1.6,G*1.3,.014);wt.rotateZ(e()*3),wt.translate(Et+(e()-.5)*G*3,Pt,.001),ut.push(vt(wt,()=>mt))}return de(ut,!1)},J=[],N=new oe,it=.11;return k.forEach(([ht,G,nt,mt,dt],ut)=>{const Mt=ht*Math.PI/180,K=ut>=B,rt=new Lt(O(mt,dt,K),K?z:q),lt=new I(Math.sin(Mt),0,Math.cos(Mt)),St=new I(Math.cos(Mt),0,-Math.sin(Mt)),U=new I(0,1,0),Ft=lt.clone().multiplyScalar(Math.cos(it)).addScaledVector(U,Math.sin(it)),Et=U.clone().multiplyScalar(Math.cos(it)).addScaledVector(lt,-Math.sin(it));N.makeBasis(St,Et,Ft),rt.quaternion.setFromRotationMatrix(N),rt.position.copy(lt).multiplyScalar(po(G)+.008).addScaledVector(U,G).addScaledVector(St,nt),rt.visible=!1,i.add(rt),J.push(rt)}),{group:i,crystal:M,light:S,flames:[x,y,v],cracks:J,crystalHomeY:Su,crystalBrokenY:qx,topY:$x,setState:(ht,G)=>{const nt=1-As(ht);for(let K=0;K<D;K++){const rt=As((nt*D-K)/1.4);J[K].visible=nt*D>K,J[K].scale.setScalar(Math.max(.06,rt))}const mt=ht>0,dt=.9+.1*Math.sin(G*9)+.05*Math.sin(G*21);_.color.copy(g).multiplyScalar(mt?(.35+.9*ht)*dt:.02),z.color.setScalar(mt?(.35+.9*nt)*dt:.05),E.rotation.y=Math.atan2(-je.dirZ,je.dirX);const ut=je.strengthAt(i.position.x,i.position.z),Mt=.02+.04*ut;for(let K=0;K<C.count;K++){const rt=L[K];C.setZ(K,Math.sin(rt*12-G*(7+3*ut))*Mt*(rt/T))}C.needsUpdate=!0}}}const Tf=12178406,nM=6002128,Fo=new I(8,18,8),ji=Math.PI*2;function go(i,t,e){let n=Math.imul(i,374761393)^Math.imul(t,668265263)^Math.imul(e,1442695041);return n=Math.imul(n^n>>>13,1274126177),n^=n>>>16,(n>>>0)/4294967295}function iM(i,t,e=0){const n=Math.floor(i),s=Math.floor(t),r=i-n,o=t-s,a=r*r*(3-2*r),c=o*o*(3-2*o),l=go(n,s,e),h=go(n+1,s,e),f=go(n,s+1,e),u=go(n+1,s+1,e);return l+(h-l)*a+(f-l)*c+(l-h-f+u)*a*c}function ai(i,t,e=0,n=4){let s=.5,r=1,o=0,a=0;for(let c=0;c<n;c++)o+=iM(i*r,t*r,e+c*17)*s,a+=s,s*=.5,r*=2.03;return o/a}const Fe=(i,t,e)=>{const n=Math.min(1,Math.max(0,(e-i)/(t-i)));return n*n*(3-2*n)},sM=new H(4027456),rM=new H(5937736),oM=new H(8830812),aM=new H(10729570),cM=new H(4951893);function Wl(i,t,e){const n=ai(i*.35,t*.35,1,3),s=ai(i*1.3+9,t*1.3,2,2),r=ai(i*.12,t*.12,3,2),o=ai(i*.7-5,t*.7+3,4,2);return e.copy(rM),e.lerp(sM,Fe(.38,.7,n)*.85),e.lerp(oM,Fe(.52,.8,s)*.55),e.lerp(aM,Fe(.6,.8,r)*.5),e.lerp(cM,Fe(.62,.82,o)*.4),e}function Tu(i,t){return ai(i*.04,t*.04,11,3)}function lM(i,t){const e=i.width,n=i.height,s=e/2,r=n/2;return(o,a)=>{const c=o<0?-o:o>e?o-e:0,l=a<0?-a:a>n?a-n:0,h=Math.hypot(c,l);let f=-.02+Math.min(h,.6)/.6*.02;const u=Fe(3,42,h),d=(ai(o*.045,a*.045,5,4)-.35)*2,g=Math.abs(ai(o*.03+50,a*.03,6,3)*2-1),_=1-Fe(68,92,Math.hypot(o-s,a-r));if(f+=u*u*(Math.max(0,d)*8+g*5)*_,f+=(ai(o*.5,a*.5,7,2)-.5)*.08*Fe(.5,3,h),a>n-.3){const p=Math.abs(o-t.extX(a)),m=Fe(n-.3,n+1.2,a),x=1-Fe(1.4,3+Math.max(f,0)*1.2,p);f+=(Cx-f)*x*m}return f}}function hM(i){const t=new We;t.position.copy(i);const e=300,n=new mi(e,32,20),s=n.attributes.position,r=new Float32Array(s.count*3),o=new H(Tf),a=new H(nM),c=Fo.clone().normalize(),l=new H,h=new I;for(let _=0;_<s.count;_++){h.set(s.getX(_),s.getY(_),s.getZ(_)).normalize();const p=Math.pow(Math.max(0,h.y),.55);l.copy(o).lerp(a,p);const m=Math.max(0,h.dot(c)),x=Math.pow(m,28)*.9+Math.pow(m,6)*.22;l.r+=x*1,l.g+=x*.88,l.b+=x*.62,r[_*3]=l.r,r[_*3+1]=l.g,r[_*3+2]=l.b}n.setAttribute("color",new Le(r,3));const f=new Lt(n,new Re({vertexColors:!0,side:un,fog:!1,depthWrite:!1}));f.renderOrder=-10,f.frustumCulled=!1,t.add(f);const u=c.clone().multiplyScalar(e*.88),d=new Lt(new pi(11,28),new Re({color:16774870,fog:!1,depthWrite:!1}));d.position.copy(u),d.lookAt(0,0,0),d.renderOrder=-9,t.add(d);const g=new Lt(new pi(34,28),new Re({color:16770728,transparent:!0,opacity:.16,blending:Je,fog:!1,depthWrite:!1}));return g.position.copy(u).multiplyScalar(.999),g.lookAt(0,0,0),g.renderOrder=-9,t.add(g),t}function uM(i){const t=(()=>{let c=31337;return()=>((c=c*16807%2147483647)-1)/2147483646})(),e=[],n=new H,s=new H(16777215),r=new H(11846876);for(let c=0;c<10;c++){const l=t()*ji,h=(58+t()*50)*.67*.67,f=Math.cos(l)*h,u=Math.sin(l)*h,d=12+t()*11,g=5+Math.floor(t()*4),_=3+t()*3;for(let p=0;p<g;p++){const m=2.2+t()*2.6,x=new rn(m,1);x.scale(1.5,.6,1),x.translate(f+(p-g/2)*_*.5+(t()-.5)*2,d+t()*1.2,u+(t()-.5)*_),e.push(vt(x,(y,v)=>n.copy(r).lerp(s,Math.min(1,Math.max(0,(v-(d-1))/3))),.04))}}const o=new Lt(de(e,!1),new Qt({vertexColors:!0,roughness:1,flatShading:!0,emissive:8623277,emissiveIntensity:.45}));o.castShadow=!1,o.receiveShadow=!1;const a=new We;return a.position.copy(i),a.add(o),a}const dM=new H(3104310),Au=new H(7041664),fM=new H(15857145),pM=new H(8022602),mM=new H(11049072),gM=new H(9144954);function _M(i,t){const e=new We,n=i.width,s=i.height,r=new I(n/2,0,s/2),o=lM(i,t),a=ar(i),c=(g,_)=>{const p=g<0?-g:g>n?g-n:0,m=_<0?-_:_>s?_-s:0;return Math.hypot(p,m)},l=(()=>{let g=20260;return()=>((g=g*16807%2147483647)-1)/2147483646})();{const m=new Float32Array(43923),x=w=>Math.sign(w)*Math.pow(Math.abs(w),1.8)*(190/2);for(let w=0;w<=120;w++)for(let b=0;b<=120;b++){const C=r.x+x(b/120*2-1),L=r.z+x(w/120*2-1),D=(w*121+b)*3;m[D]=C,m[D+1]=o(C,L),m[D+2]=L}const y=[];for(let w=0;w<120;w++)for(let b=0;b<120;b++){const C=w*121+b,L=C+1,D=C+121,k=D+1;y.push(C,D,L,L,D,k)}const v=new Pe;v.setAttribute("position",new Le(m,3)),v.setIndex(y),v.computeVertexNormals();const M=v.attributes.normal,S=new Float32Array(121*121*3),E=new H;for(let w=0;w<121*121;w++){const b=m[w*3],C=m[w*3+1],L=m[w*3+2],D=c(b,L),k=Fe(6,40,D);Wl(b,L,E),E.lerp(dM,Fe(.45,.62,Tu(b,L))*k*.8);const q=1-M.getY(w);E.lerp(Au,Fe(.16,.36,q)*Math.max(k,.35)),E.lerp(Au,Fe(7,12,C)),E.lerp(fM,Fe(15,20,C));for(const z of a){const B=Math.hypot(b-z.x,L-z.z);B<z.r&&E.lerp(gM,(1-Fe(z.r*.45,z.r,B))*.55)}C<-.04?E.lerp(pM,Fe(-.04,-.2,C)):L>s-.5&&C<.05&&E.lerp(mM,.35),S[w*3]=E.r,S[w*3+1]=E.g,S[w*3+2]=E.b}v.setAttribute("color",new Le(S,3));const T=new Lt(v,new Qt({vertexColors:!0,roughness:.95,metalness:0}));T.receiveShadow=!0,e.add(T)}const h=[];{const g=[];for(let m=0;m<38;m++){const x=m/38*ji+(l()-.5)*.12,y=56+l()*34,v=r.x+Math.cos(x)*y,M=r.z+Math.sin(x)*y,S=Math.min(1,Math.max(0,.5-(Math.cos(x)+Math.sin(x))*.35)),E=8+l()*8,T=(14+l()*18)*(.5+.5*S),w=No(E,T,9,l,T*.6,7);w.rotateY(l()*ji),w.translate(v,o(v,M)-1.5,M),g.push(w),h.push({x:v,z:M,r:E})}const p=new Lt(de(g,!1),new Qt({vertexColors:!0,roughness:.9}));e.add(p)}const f=[];{const g=E=>de(E,!1),_=[g(jo(1,l)),g(jo(1.25,l)),g(Vl(1,l,0)),g(ca(1,l,0))],p=new Qt({vertexColors:!0,roughness:.88}),m=_.map(E=>new Fs(E,p,400,.03,1)),x=new Set,y=1.5,v=500,M=new H;let S=0;for(let E=0;E<6e3&&S<v;E++){const T=-70+l()*(n+140),w=-70+l()*(s+140),b=c(T,w),C=T<0||w<0;if(b<(C?15:3.4)||ox(a,T,w,1)||w>s-1&&Math.abs(T-t.extX(w))<4.2||h.some(ct=>Math.hypot(T-ct.x,w-ct.z)<ct.r*1.15))continue;const L=Tu(T,w),D=1-Fe(2.4,30,b)*.55;if(l()>Fe(.4,.62,L)*D)continue;const k=o(T,w);if(k<-.02||k>4.2||Math.max(Math.abs(o(T+1,w)-k),Math.abs(o(T-1,w)-k),Math.abs(o(T,w+1)-k),Math.abs(o(T,w-1)-k))>.45)continue;const z=Math.floor(T/y)*100003+Math.floor(w/y);if(x.has(z))continue;x.add(z);const B=Fe(1.5,4.2,k),O=l(),J=B>.55?O<.8?1:0:O<.38?0:O<.5?1:O<.82?2:3,N=.85+l()*.7+Fe(10,60,b)*.4,it=.88+l()*.22;M.setRGB(it,it*(.97+l()*.06),it),m[J].add(T,k-.04,w,l()*ji,N,M),S++}for(const E of m)E.finalize(),E.mesh.castShadow=!1,E.mesh.receiveShadow=!1,e.add(E.mesh),f.push(E)}{const g=[],_=new H(7371402),p=new H(5666890),m=new H(8034876);for(let x=s+1.2;x<s+26;x+=.9+l()*.6)for(const y of[-1,1]){const v=.5+.8*Fe(s,s+8,x),M=t.extX(x)+y*(v+.15+l()*.7),S=o(M,x);if(l()<.6){const E=new rn(.1+l()*.14,0);E.scale(1.2,.7,1.1),E.rotateY(l()*ji),E.translate(M,Math.max(S,ol-.03)+.03,x),g.push(vt(E,()=>l()>.4?_:p,.1))}else for(let E=0;E<4;E++){const T=.3+l()*.25,w=new De(.014,T,4);w.translate(M+(l()-.5)*.1,Math.max(S,ol)+T/2-.02,x+(l()-.5)*.1),g.push(vt(w,()=>m))}}if(g.length){const x=new Lt(de(g,!1),new Qt({vertexColors:!0,roughness:.9,side:nn}));x.castShadow=!1,e.add(x)}}const u=hM(r),d=uM(r);return e.add(u,d),{group:e,heightAt:o,update:(g,_)=>{d.rotation.y=g*.006;for(const p of f)p.update()}}}function vM(){const i=[],t=[],e=[],s=(o,a,c,l)=>{i.push(o,a,c),t.push(0,1,0),e.push(l,l,l)};for(let o=0;o<5;o++){const a=o/5*ji+o*.7,c=Math.cos(a),l=Math.sin(a),h=.015+o%2*.012,f=Math.cos(a*2.1)*h,u=Math.sin(a*2.1)*h,d=.1+o%3*.04,g=.02,_=.035,p=(S,E,T)=>{const w=E*E*_*6;s(f+S*c+w*l,E,u-S*l+w*c,T)},m=[-g,0,.5],x=[g,0,.5],y=[-g*.6,d*.55,.8],v=[g*.6,d*.55,.8],M=[0,d,1];for(const S of[[m,x,y],[x,v,y],[y,v,M]])for(const E of S)p(E[0],E[1],E[2])}const r=new Pe;return r.setAttribute("position",new ie(i,3)),r.setAttribute("normal",new ie(t,3)),r.setAttribute("color",new ie(e,3)),r}function xM(i,t,e){const n=new We,s=ar(i),r=i.width,o=i.height,a=(()=>{let v=7777;return()=>((v=v*16807%2147483647)-1)/2147483646})(),c=(v,M)=>M>o-1.2&&Math.abs(v-e.extX(M))<2.2,l=[];for(let v=0;v<o;v++)for(let M=0;M<r;M++){const S=i.tiles[v*r+M];if(S===0){const E=6+Math.floor(a()*4);for(let T=0;T<E;T++)l.push([M+.08+a()*.84,v+.08+a()*.84])}else if(S===1){const E=[[-1,0,.02,.5],[1,0,.98,.5],[0,-1,.5,.02],[0,1,.5,.98]];for(const[T,w,b,C]of E){const L=M+T,D=v+w;if(!(L<0||D<0||L>=r||D>=o)&&i.tiles[D*r+L]===0)for(let k=0;k<2;k++)l.push([M+b+(T===0?(a()-.5)*.8:0),v+C+(w===0?(a()-.5)*.8:0)])}}}for(let v=0;v<2600;v++){const M=-9+a()*(r+18),S=-9+a()*(o+18);if(M>=0&&M<=r&&S>=0&&S<=o)continue;const E=M<0?-M:M>r?M-r:0,T=S<0?-S:S>o?S-o:0,w=Math.hypot(E,T);(M<0||S<0)&&w<6.5||c(M,S)||s.some(b=>Math.hypot(M-b.x,S-b.z)<b.r*.6)||a()>1-w/12&&l.push([M,S])}const f=Math.min(4200,l.length),u=new Fs(vM(),new Qt({vertexColors:!0,roughness:1,side:nn}),Math.max(1,f),.3,3),d=new H;for(let v=0;v<f;v++){const[M,S]=l[v];Wl(M,S,d).multiplyScalar(1.1+a()*.35),u.add(M,t(M,S)-.005,S,a()*ji,.8+a()*.7,d)}u.finalize(),u.mesh.castShadow=!1,u.mesh.receiveShadow=!0,n.add(u.mesh);const g=[16315626,16767050,15757466,10976230,16751164].map(v=>new H(v)),_=new H(5212732),p=[],m=(v,M)=>{const S=g[Math.floor(a()*g.length)],E=3+Math.floor(a()*4);for(let T=0;T<E;T++){const w=v+(a()-.5)*.5,b=M+(a()-.5)*.5,C=t(w,b),L=.06+a()*.05,D=new Kt(.008,L,.008);D.translate(w,C+L/2,b),p.push(vt(D,()=>_));const k=new rn(.026+a()*.01,0);k.scale(1,.55,1),k.translate(w,C+L+.008,b),p.push(vt(k,()=>S,.08))}};let x=0;for(let v=0;v<400&&x<42;v++){const M=Math.floor(a()*r),S=Math.floor(a()*o);i.tiles[S*r+M]===0&&(m(M+.15+a()*.7,S+.15+a()*.7),x++)}let y=0;for(let v=0;v<400&&y<30;v++){const M=a()<.5,S=M?r+.8+a()*8:a()*r,E=M?a()*(o+8):o+.8+a()*8;c(S,E)||(m(S,E),y++)}if(p.length){const v=new Lt(de(p,!1),new Qt({vertexColors:!0,roughness:.8}));v.castShadow=!1,n.add(v)}return{group:n,update:()=>u.update()}}function Cu(i,t,e=42){const n=Math.sin(i*12.9898+t*78.233+e)*43758.5453;return n-Math.floor(n)}const Ru=(i,t,e)=>{const n=Math.min(1,Math.max(0,(e-i)/(t-i)));return n*n*(3-2*n)},MM=new H(10126424),yM=new H(4155963);function wM(i,t,e){const n=i.width,s=i.height,r=4,o=new gn(n,s,n*r,s*r),a=o.attributes.position,c=new Float32Array(a.count*3),l=new H,h=(_,p)=>{if(_<0||p<0||_>=n||p>=s)return!1;const m=p*n+_;return i.tiles[m]===1&&!e.has(m)},f=(_,p)=>_>=0&&p>=0&&_<n&&p<s&&t.riverCells.has(p*n+_),u=(_,p,m,x)=>{const y=Math.max(m-_,0,_-(m+1)),v=Math.max(x-p,0,p-(x+1));return Math.hypot(y,v)};for(let _=0;_<a.count;_++){const p=a.getX(_)+n/2,m=s/2-a.getY(_),x=Math.min(n-1,Math.max(0,Math.floor(p))),y=Math.min(s-1,Math.max(0,Math.floor(m)));Wl(p,m,l),l.multiplyScalar(x+y&1?.97:1.03);let v=9,M=9;for(let E=-1;E<=1;E++)for(let T=-1;T<=1;T++){const w=x+T,b=y+E;h(w,b)&&(v=Math.min(v,u(p,m,w,b))),f(w,b)&&(M=Math.min(M,u(p,m,w,b)))}const S=ai(p*3,m*3,21,2);l.lerp(MM,(1-Ru(0,.5,v-(S-.5)*.3))*.5),l.lerp(yM,(1-Ru(0,.55,M))*.45),c[_*3]=l.r,c[_*3+1]=l.g,c[_*3+2]=l.b}o.setAttribute("color",new Le(c,3));const d=new Qt({color:16777215,vertexColors:!0,roughness:.88,metalness:.02,roughnessMap:Zo(256,35,6),bumpMap:Zo(256,35,6),bumpScale:.015}),g=new Lt(o,d);return g.rotation.x=-Math.PI/2,g.position.set(n/2,.005,s/2),g.receiveShadow=!0,g}function SM(i,t,e){const n=i.width,s=i.height,r=(()=>{let f=4711;return()=>((f=f*16807%2147483647)-1)/2147483646})(),o=[9078137,10196100,7828588,11050890,7303288].map(f=>new H(f)),a=new H(5929546),c=[],l=(f,u,d,g,_)=>{const p=new rn(g,0);p.scale(1.25,.6,1.1),p.rotateY(r()*Math.PI*2),p.translate(f,u,d);const m=_?a:o[Math.floor(r()*o.length)];c.push(vt(p,()=>m,.1))};for(let f=0;f<s;f++)for(let u=0;u<n;u++){const d=f*n+u;if(i.tiles[d]!==1||t.has(d))continue;for(let _=0;_<5;_++)l(u+.1+r()*.8,.048,f+.1+r()*.8,.025+r()*.03,!1);const g=[[-1,0],[1,0],[0,-1],[0,1]];for(const[_,p]of g){const m=u+_,x=f+p;if(m<0||x<0||m>=n||x>=s)continue;const y=x*n+m;if(!(i.tiles[y]===1||e.has(y)))for(let v=0;v<3;v++){const M=-.38+r()*.76,S=.5+(r()-.5)*.05,E=u+.5+(_!==0?_*S:M),T=f+.5+(p!==0?p*S:M);l(E,.04,T,.05+r()*.05,r()<.2)}}}if(!c.length)return null;const h=new Lt(de(c,!1),new Qt({vertexColors:!0,roughness:.92}));return h.castShadow=!0,h.receiveShadow=!0,h}function bM(i,t){const e=i.width,n=i.height,s=[],r=new H(8017462),o=new H(6965806),a=new Set,c=(()=>{let g=91;return()=>((g=g*16807%2147483647)-1)/2147483646})(),l=(g,_)=>{const p=_*e+g;return i.tiles[p]===1||t.riverCells.has(p)},h=(g,_)=>{const p=`${g.toFixed(2)},${_.toFixed(2)}`;if(a.has(p))return;a.add(p);const m=new Kt(.06,.3+c()*.04,.06);m.rotateY(c()*.6),m.translate(g,.15,_),s.push(vt(m,()=>c()<.5?r:o,.08))},f=(g,_,p,m)=>{const x=Math.hypot(p-g,m-_),y=Math.abs(p-g)>Math.abs(m-_);for(const v of[.12,.24]){const M=y?new Kt(x,.028,.03):new Kt(.03,.028,x);M.translate((g+p)/2,v,(_+m)/2),s.push(vt(M,()=>o,.08))}},u=.07;for(let g=0;g<e*2;g++){const _=g*.5,p=_+.5;l(Math.min(e-1,Math.floor(_+.25)),n-1)||(h(_,n+u),h(p,n+u),f(_,n+u,p,n+u))}for(let g=0;g<n*2;g++){const _=g*.5,p=_+.5;l(e-1,Math.min(n-1,Math.floor(_+.25)))||(h(e+u,_),h(e+u,p),f(e+u,_,e+u,p))}if(!s.length)return null;const d=new Lt(de(s,!1),new Qt({vertexColors:!0,roughness:.9}));return d.castShadow=!0,d.receiveShadow=!0,d}function EM(i,t,e=Math.PI*.72){const s=ar(t).filter(u=>u.x>t.width);if(s.length===0)return;const r=s.reduce((u,d)=>d.z>u.z?d:u),o=Math.cos(e),a=Math.sin(e),c=r.r+2.2,l=(u,d)=>{const g=u-r.x,_=d-r.z;return[r.x+g*o+_*a,r.z-g*a+_*o]},h=new Set(i.runes);for(const u of i.campfires){for(const d of u.flames)h.add(d);h.add(u.light)}i.group.updateMatrixWorld(!0);const f=new I;i.group.traverse(u=>{if(h.has(u)||!(u instanceof Lt)||!u.geometry)return;if(u.getWorldPosition(f),f.lengthSq()>.5){if(Math.hypot(f.x-r.x,f.z-r.z)<=c){const[m,x]=l(u.position.x,u.position.z);u.position.set(m,u.position.y,x),u.rotation.y+=e}return}const d=u.geometry.clone(),g=d.attributes.position,_=d.attributes.normal;if(!g)return;let p=!1;for(let m=0;m+2<g.count;m+=3){const x=(g.getX(m)+g.getX(m+1)+g.getX(m+2))/3,y=(g.getZ(m)+g.getZ(m+1)+g.getZ(m+2))/3;if(!(Math.hypot(x-r.x,y-r.z)>c)){p=!0;for(let v=0;v<3;v++){const M=m+v,[S,E]=l(g.getX(M),g.getZ(M));if(g.setX(M,S),g.setZ(M,E),_){const T=_.getX(M),w=_.getZ(M);_.setX(M,T*o+w*a),_.setZ(M,-T*a+w*o)}}}}p&&(g.needsUpdate=!0,_&&(_.needsUpdate=!0),d.computeBoundingSphere(),u.geometry=d)})}function TM(i,t,e){const n=new We,s=i.width,r=i.height,o=(()=>{let z=5150;return()=>((z=z*16807%2147483647)-1)/2147483646})(),c=ar(i).filter(z=>z.x>s).reduce((z,B)=>!z||B.z>z.z?B:z,null),l=e.extX(r+2.2),h=new I(l+1.5,0,r+2.1),f=new I((l+s)*.52,0,r+3.35),u=new I(s+1.55,0,r+1.55),d=c?new I(c.x-1.35,0,c.z+1.35):new I(s+2.2,0,r*.62),g=new Fv([h,f,u,d]),_=[],p=[9143931,10196359,7763310,10722443].map(z=>new H(z)),m=new H(5667400),x=new H(6045222),y=new H(5791339),v=26;for(let z=0;z<=v;z++){const B=z/v,O=g.getPoint(B),J=g.getTangent(B),N=-J.z,it=J.x,ct=(o()-.5)*.42,ht=O.x+N*ct,G=O.z+it*ct,nt=t(ht,G),mt=new rn(.24+o()*.09,0);mt.scale(1.35,.24,1.05),mt.rotateY(Math.atan2(J.x,J.z)+(o()-.5)*.45),mt.translate(ht,nt+.025,G);const dt=p[Math.floor(o()*p.length)];if(_.push(vt(mt,(ut,Mt)=>Mt<nt+.028&&o()<.35?m:dt,.09)),o()<.65){const ut=o()<.5?-1:1,Mt=O.x+N*ut*(.42+o()*.25),K=O.z+it*ut*(.42+o()*.25),rt=t(Mt,K),lt=new rn(.06+o()*.05,0);lt.scale(1.2,.6,1.1),lt.translate(Mt,rt+.03,K),_.push(vt(lt,()=>o()<.3?m:p[2],.1))}}{const z=h.x-.35,B=h.z-.45,O=t(z,B),J=new Kt(.08,.72,.08);J.translate(z,O+.36,B),_.push(vt(J,()=>x,.08));const N=new Kt(.28,.06,.06);N.translate(z+.11,O+.68,B),_.push(vt(N,()=>x,.08));const it=new De(.11,.1,4);it.translate(z+.21,O+.61,B),_.push(vt(it,()=>y,.08));const ct=new Lt(new An(.065,0),new Qt({color:16765565,emissive:16747556,emissiveIntensity:1.9,roughness:.2}));ct.position.set(z+.21,O+.51,B),n.add(ct);const ht=new is(16750899,1.3,4.5,1.6);ht.position.set(z+.21,O+.55,B),n.add(ht)}const M=f.x+.35,S=f.z-.45,E=t(M,S),T=new me(.72,.84,.11,8);T.translate(M,E+.055,S),_.push(vt(T,(z,B)=>B<E+.07?m:p[0],.12));const w=new me(.42,.52,.14,8);w.translate(M,E+.17,S),_.push(vt(w,()=>p[1],.1));const b=new Qt({color:8246268,emissive:959977,emissiveIntensity:2.1,roughness:.2});for(let z=0;z<4;z++){const B=z/4*Math.PI*2+.45,O=1.05+z%2*.12,J=M+Math.cos(B)*O,N=S+Math.sin(B)*O,it=t(J,N),ct=.52+z%2*.18,ht=new me(.08,.13,ct,5);ht.rotateZ((o()-.5)*.18),ht.rotateX((o()-.5)*.18),ht.rotateY(B),ht.translate(J,it+ct*.48,N),_.push(vt(ht,(nt,mt)=>mt<it+.14?m:y,.12));const G=new Lt(new An(.055,0),b);G.scale.set(.8,1.6,.8),G.position.set(J-Math.cos(B)*.09,it+ct*.58,N-Math.sin(B)*.09),n.add(G)}const C=new Lt(new An(.17,0),new Qt({color:12248829,emissive:3718648,emissiveIntensity:2.2,roughness:.15,metalness:.1}));C.scale.set(.85,1.55,.85),C.position.set(M,E+.62,S),n.add(C);const L=new is(3718648,1.6,5.2,1.5);L.position.set(M,E+.68,S),n.add(L);const D=new Qt({vertexColors:!0,roughness:.88}),k=[[-1.45,.55,"rock"],[1.35,-.65,"bush"],[-.95,-1.25,"bush"],[1.65,.85,"birch"]];for(const[z,B,O]of k){const J=M+z,N=S+B,it=t(J,N);if(O==="rock"){const ct=Qs(.75,o);ct.translate(J,it+.06,N),_.push(ct)}else if(O==="bush")for(const ct of bf(1.05,o))ct.translate(J,it,N),_.push(ct);else for(const ct of ca(.95,o,1))ct.translate(J,it,N),_.push(ct)}const q=new Lt(de(_,!1),D);return q.castShadow=!0,q.receiveShadow=!0,n.add(q),{group:n,crystal:C}}function Pu(i,t=new H(4947271),e=new H(14073492)){const n=new We,s=i.width,r=i.height,o=Ux(i),a=_M(i,o);n.add(a.group);const c=wM(i,o,o.bridgeTiles);n.add(c);const l=[];for(let B=0;B<=s;B++)l.push(B,.012,0,B,.012,r);for(let B=0;B<=r;B++)l.push(0,.012,B,s,.012,B);const h=new Pe;h.setAttribute("position",new ie(l,3)),n.add(new Uv(h,new xf({color:14482663,transparent:!0,opacity:.1}))),n.add(o.group);const f=[];for(let B=0;B<r;B++)for(let O=0;O<s;O++){const J=B*s+O;i.tiles[J]===1&&!o.bridgeTiles.has(J)&&f.push([O+.5,B+.5])}const u=new Kt(.97,.05,.97),d=new Qt({color:16777215,roughness:.92,bumpMap:Zo(128,28,3),bumpScale:.02}),g=Nx(i,s,r,f);g.attach(u),g.patchMaterial(d);const _=new $n(u,d,Math.max(1,f.length));_.receiveShadow=!0;const p=new Xe,m=new H;f.forEach(([B,O],J)=>{p.position.set(B,.022,O),p.rotation.set(0,(Cu(B,O,5)-.5)*.04,0),p.updateMatrix(),_.setMatrixAt(J,p.matrix);const N=.88+Cu(B,O,11)*.22;m.copy(e).multiplyScalar(N),_.setColorAt(J,m)}),_.instanceMatrix.needsUpdate=!0,_.instanceColor&&(_.instanceColor.needsUpdate=!0),n.add(_);const x=SM(i,o.bridgeTiles,o.riverCells);x&&n.add(x),n.add(Ax(i,o.riverColsAtNorth));const y=i.waypoints[i.waypoints.length-1],v=y%s+.5,M=Math.floor(y/s)+.5,S=eM();S.group.position.set(v,0,M);const E=vu(Ef);E.mesh.position.set(v,.02,M),n.add(E.mesh);const T=vu(Fx);{const B=i.waypoints[0]%s+.5,O=Math.floor(i.waypoints[0]/s)+.5;T.mesh.position.set(B,.02,O)}n.add(T.mesh);{const B=y%s,O=Math.floor(y/s);let J=Math.PI/2;for(const[N,it]of[[1,0],[0,1],[0,-1],[-1,0]]){const ct=B+N,ht=O+it;if(!(ct<0||ht<0||ct>=s||ht>=r)&&i.tiles[ht*s+ct]===1){J=Math.atan2(N,it);break}}S.group.rotation.y=J}n.add(S.group);const w=[];{const B=i.scatter??[],O=[],J=(()=>{let ut=99;return()=>((ut=ut*16807%2147483647)-1)/2147483646})(),N=ut=>de(ut,!1),it=new Qt({vertexColors:!0,roughness:.85}),ct=Math.max(24,B.length+1),ht=new Fs(N(jo(1,J)),it,ct,.03,1),G=new Fs(N(Vl(1,J,1)),it,ct,.03,1),nt=new Fs(N(ca(1,J,1)),it,ct,.035,1),mt=new Fs(N(bf(1,J)),it,ct,.06,1),dt=new H(1,1,1);for(const ut of B)if(ut.kind==="rock"){const Mt=Qs(ut.scale,J);Mt.rotateY(ut.rot),Mt.translate(ut.ox,.1*ut.scale,ut.oz),O.push(Mt);for(const K of ut.pebbles){const rt=Qs(K.s,J);rt.translate(ut.ox+K.dx,.02,ut.oz+K.dz),O.push(rt)}}else ut.kind==="bush"?mt.add(ut.ox,0,ut.oz,ut.rot,ut.scale,dt):(ut.kind==="pine"?ht:ut.kind==="oak"?G:nt).add(ut.ox,0,ut.oz,ut.rot,ut.scale,dt);if(O.length>0){const ut=new Lt(de(O,!1),new Qt({vertexColors:!0,roughness:.92}));ut.castShadow=!0,ut.receiveShadow=!0,n.add(ut)}for(const ut of[ht,G,nt,mt])ut.finalize(),ut.mesh.castShadow=!0,ut.mesh.receiveShadow=!0,n.add(ut.mesh),w.push(ut)}const b=xx(i,a.heightAt);EM(b,i,Math.PI*.72),n.add(b.group);const C=TM(i,a.heightAt,o);n.add(C.group);const L=C.crystal.position.y,D=bM(i,o);D&&n.add(D);const k=xM(i,a.heightAt,o);n.add(k.group);const q=new Xx(new I(s/2,0,r/2));n.add(q.group);for(const B of b.campfires)q.addCampfire(B);q.setTower(v,S.topY,M);let z=1;return{root:n,floor:c,path:_,base:S.crystal,shrine:{group:S.group,crystal:S.crystal,light:S.light,flames:S.flames,cracks:S.cracks,crystalHomeY:S.crystalHomeY,crystalBrokenY:S.crystalBrokenY,topY:S.topY},setShrineState:B=>{z=B,q.setShrineRatio(B),E.setIntensity(B)},setTelegraphActive:B=>g.setActive(B),attachFx:B=>q.attachFx(B),update:(B,O=24,J)=>{q.update(B),g.update(B,J),o.update(B),a.update(B),k.update();for(const N of w)N.update();for(const N of b.runes)N.rotation.y=B*1.2;C.crystal.rotation.y=B*1.35,C.crystal.position.y=L+Math.sin(B*2.4)*.05,S.setState(z,B),E.update(B),T.update(B)}}}function AM(i=8,t=6){const e=new We;e.add(new Ov(13625087,6126154,.85));const n=new Hv(16773590,1.8);n.position.set(i+Fo.x,Fo.y,t+Fo.z),n.target.position.set(i,0,t),n.castShadow=!0,n.shadow.mapSize.set(2048,2048);const s=15;return n.shadow.camera.left=-s,n.shadow.camera.right=s,n.shadow.camera.top=s,n.shadow.camera.bottom=-s,n.shadow.camera.near=1,n.shadow.camera.far=60,n.shadow.bias=-4e-4,n.shadow.normalBias=.02,e.add(n),e.add(n.target),e}function CM(i){return new Fl(i,.016)}class RM{constructor(t){F(this,"camera",new bn(40,1,.1,600));F(this,"target",new I(8,0,6));F(this,"distance",24);F(this,"pitch",.7);F(this,"yaw",Math.PI/4);F(this,"last",{x:0,y:0});F(this,"pointers",new Map);F(this,"lastPinch",0);F(this,"invertPan",!0);F(this,"onTap");F(this,"onHover");F(this,"onPointerDown",t=>{this.pointers.set(t.pointerId,{x:t.clientX,y:t.clientY}),this.last={x:t.clientX,y:t.clientY}});F(this,"onPointerMove",t=>{var s;if((s=this.onHover)==null||s.call(this,t),!this.pointers.has(t.pointerId)||this.pointers.size!==1)return;const e=t.clientX-this.last.x,n=t.clientY-this.last.y;this.pan(e,n),this.last={x:t.clientX,y:t.clientY}});F(this,"onPointerUp",t=>{var n;const e=this.pointers.get(t.pointerId);if(this.pointers.delete(t.pointerId),e&&Math.hypot(t.clientX-e.x,t.clientY-e.y)<8&&this.pointers.size===0&&((n=this.onTap)==null||n.call(this,t)),this.pointers.size===1){const s=this.pointers.values().next().value;this.last={x:s.x,y:s.y}}});F(this,"onWheel",t=>{t.preventDefault(),this.distance=Math.max(8,Math.min(55,this.distance*(1+t.deltaY*.001))),this.update()});F(this,"onTouchStart",t=>{if(t.preventDefault(),t.touches.length===2){const[e,n]=[t.touches[0],t.touches[1]];this.lastPinch=Math.hypot(e.clientX-n.clientX,e.clientY-n.clientY),this.last={x:(e.clientX+n.clientX)/2,y:(e.clientY+n.clientY)/2}}});F(this,"onTouchMove",t=>{if(t.preventDefault(),t.touches.length===2){const[e,n]=[t.touches[0],t.touches[1]],s=Math.hypot(e.clientX-n.clientX,e.clientY-n.clientY),r={x:(e.clientX+n.clientX)/2,y:(e.clientY+n.clientY)/2};this.lastPinch>0&&s>0&&(this.distance=Math.max(8,Math.min(55,this.distance*(this.lastPinch/s))),this.update()),this.lastPinch=s,this.pan(r.x-this.last.x,r.y-this.last.y),this.last=r}});F(this,"onTouchEnd",t=>{t.touches.length<2&&(this.lastPinch=0)});this.domElement=t,this.update(),this.bind()}setControls(t){this.invertPan=t}focus(t,e){this.target.set(t,0,e),this.update()}bind(){this.domElement.addEventListener("pointerdown",this.onPointerDown),this.domElement.addEventListener("pointermove",this.onPointerMove),window.addEventListener("pointerup",this.onPointerUp),window.addEventListener("pointercancel",this.onPointerUp),this.domElement.addEventListener("wheel",this.onWheel,{passive:!1}),this.domElement.addEventListener("touchstart",this.onTouchStart,{passive:!1}),this.domElement.addEventListener("touchmove",this.onTouchMove,{passive:!1}),this.domElement.addEventListener("touchend",this.onTouchEnd)}pan(t,e){const n=this.distance*.0016,s=new I(Math.cos(this.yaw),0,Math.sin(this.yaw)).normalize(),r=new I(-s.z,0,s.x),o=this.invertPan?1:-1;this.target.addScaledVector(r,-t*n*o),this.target.addScaledVector(s,e*n*o),this.update()}resize(t,e){t<=0||e<=0||(this.camera.aspect=t/e,this.camera.updateProjectionMatrix())}update(){const t=Math.cos(this.pitch);this.camera.position.set(this.target.x+Math.cos(this.yaw)*t*this.distance,Math.sin(this.pitch)*this.distance,this.target.z+Math.sin(this.yaw)*t*this.distance),this.camera.lookAt(this.target)}pickGrid(t,e){const n=this.domElement.getBoundingClientRect();if(n.width<=0||n.height<=0)return null;const s=(t-n.left)/n.width*2-1,r=-((e-n.top)/n.height)*2+1,o=new I(s,r,.5).unproject(this.camera).sub(this.camera.position).normalize();if(Math.abs(o.y)<1e-4)return null;const a=-this.camera.position.y/o.y;return a<0?null:{x:this.camera.position.x+o.x*a,y:this.camera.position.z+o.z*a}}}const _e=Math.PI*2,gt=(i,t)=>i+Math.random()*(t-i),_o=(i,t)=>[i[0]*t,i[1]*t,i[2]*t],PM=(i,t,e)=>[i[0]+(t[0]-i[0])*e,i[1]+(t[1]-i[1])*e,i[2]+(t[2]-i[2])*e],Iu=[1,1,1],vo=[1,.95,.75],IM=[1,.78,.32],LM=[.75,.14,.02],Lu=[1,.7,.2],Du=[.6,.08,0],ic=[1,.9,.55],Uu=[.9,.3,.05],xr=[.8,.97,1],Rs=[.15,.45,.95],DM=[.35,.65,.85],Nu=[.8,.68,.5],UM=[.55,.55,.6],NM=[.3,.3,.34],FM=[.75,.75,.78];function Af(i){let t=i>>>0;return()=>{t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}const Ko=i=>{const t=Math.round(Math.min(1,Math.max(0,i))*255);return`rgb(${t},${t},${t})`};function Br(i,t,e){const n=document.createElement("canvas");n.width=n.height=i;const s=n.getContext("2d");s.fillStyle="#000",s.fillRect(0,0,i,i),e(s,i);const r=new oa(n);return r.colorSpace=si,r.anisotropy=t,r.needsUpdate=!0,r}function Ci(i,t,e,n,s){const r=i.createRadialGradient(t,e,0,t,e,n);for(const[o,a]of s)r.addColorStop(o,Ko(a));i.fillStyle=r,i.fillRect(t-n,e-n,n*2,n*2)}const mn={};function Cf(){return mn.glow??(mn.glow=Br(128,1,(i,t)=>Ci(i,t/2,t/2,t/2,[[0,1],[.12,.8],[.3,.38],[.55,.12],[.8,.03],[1,0]])))}function BM(){return mn.ring??(mn.ring=Br(256,4,(i,t)=>Ci(i,t/2,t/2,t/2,[[0,.12],[.45,.04],[.68,.3],[.84,.92],[.89,1],[.94,.4],[1,0]])))}function OM(){return mn.frost??(mn.frost=Br(256,4,(i,t)=>{Ci(i,t/2,t/2,t/2,[[0,.5],[.4,.15],[1,0]]),i.save(),i.translate(t/2,t/2),i.globalCompositeOperation="lighter",i.lineCap="round",i.shadowColor="#fff",i.shadowBlur=t*.03;const e=t*.44;for(let n=0;n<6;n++){i.save(),i.rotate(n*Math.PI/3),i.strokeStyle=Ko(.95),i.lineWidth=t*.014,i.beginPath(),i.moveTo(0,0),i.lineTo(0,-e),i.stroke();for(const[s,r]of[[.38,.26],[.62,.18],[.8,.1]]){const o=-e*s;i.lineWidth=t*.009,i.beginPath(),i.moveTo(0,o),i.lineTo(r*e*.75,o-r*e*.55),i.moveTo(0,o),i.lineTo(-r*e*.75,o-r*e*.55),i.stroke()}i.restore()}i.strokeStyle=Ko(.4),i.lineWidth=t*.008,i.beginPath(),i.arc(0,0,e*.96,0,_e),i.stroke(),i.restore()}))}function zM(){return mn.puff??(mn.puff=Br(128,1,(i,t)=>{const e=Af(7);i.globalCompositeOperation="lighter";for(let n=0;n<16;n++){const s=e()*_e,r=e()*.2*t,o=(.14+e()*.12)*t;Ci(i,t/2+Math.cos(s)*r,t/2+Math.sin(s)*r,o,[[0,.28],[.5,.14],[1,0]])}i.globalCompositeOperation="multiply",Ci(i,t/2,t/2,t/2,[[0,1],[.7,.85],[1,0]])}))}function kM(){return mn.decal??(mn.decal=Br(256,4,(i,t)=>{const e=Af(11);i.globalCompositeOperation="lighter";for(let n=0;n<12;n++){const s=e()*_e,r=e()*.22*t,o=(.08+e()*.1)*t;Ci(i,t/2+Math.cos(s)*r,t/2+Math.sin(s)*r,o,[[0,.5],[.6,.25],[1,0]])}Ci(i,t/2,t/2,t*.3,[[0,.9],[.5,.4],[1,0]]),i.strokeStyle=Ko(.7),i.lineCap="round";for(let n=0;n<10;n++){let s=n/10*_e+(e()-.5)*.4,r=t/2,o=t/2;i.lineWidth=1.2+e()*1.2,i.beginPath(),i.moveTo(r,o);const a=4,c=(.28+e()*.18)*t;for(let l=0;l<a;l++)s+=(e()-.5)*.7,r+=Math.cos(s)*c/a,o+=Math.sin(s)*c/a,i.lineTo(r,o);i.stroke()}i.globalCompositeOperation="multiply",Ci(i,t/2,t/2,t/2,[[0,1],[.8,1],[1,0]])}))}function Rf(i,t,e,n,s){let r=1;return i>s&&n!==0&&(r=Math.pow(Math.max(0,(1-i)/(1-s)),n)),e>0&&t<e&&(r*=t/e),r}function Pf(i,t,e,n,s,r){const o=new Re({map:t,transparent:!0,depthWrite:!1,blending:e,fog:!1});r&&(o.polygonOffset=!0,o.polygonOffsetFactor=-2,o.polygonOffsetUnits=-2);const a=new $n(i,o,n);return a.instanceMatrix.setUsage(sn),a.instanceColor=new pn(new Float32Array(n*3),3),a.instanceColor.setUsage(sn),a.count=0,a.frustumCulled=!1,a.castShadow=!1,a.receiveShadow=!1,a.renderOrder=s,a}const Ps=25;class Fu{constructor(t,e,n,s){F(this,"mesh");F(this,"d");F(this,"n",0);this.cap=t,this.mesh=Pf(new gn(1,1),e,n,t,s,!1),this.d=new Float32Array(t*Ps)}emit(t){if(this.n>=this.cap)return;const e=this.d,n=this.n++*Ps,s=t.c1??t.c0;e[n+0]=t.x,e[n+1]=t.y,e[n+2]=t.z,e[n+3]=t.vx??0,e[n+4]=t.vy??0,e[n+5]=t.vz??0,e[n+6]=0,e[n+7]=Math.max(.001,t.life),e[n+8]=t.size,e[n+9]=t.size1??t.size,e[n+10]=t.c0[0],e[n+11]=t.c0[1],e[n+12]=t.c0[2],e[n+13]=s[0],e[n+14]=s[1],e[n+15]=s[2],e[n+16]=t.drag??0,e[n+17]=t.gravity??0,e[n+18]=t.stretch??0,e[n+19]=t.rot??0,e[n+20]=t.spin??0,e[n+21]=t.gain??1,e[n+22]=t.fadeIn??0,e[n+23]=t.fadePow??2,e[n+24]=Math.min(.99,t.hold??0)}update(t,e){const n=e[0],s=e[1],r=e[2],o=e[4],a=e[5],c=e[6],l=e[8],h=e[9],f=e[10],u=this.d,d=this.mesh.instanceMatrix.array,g=this.mesh.instanceColor.array;let _=0;for(;_<this.n;){const p=_*Ps,m=u[p+6]+t,x=u[p+7];if(m>=x){const ct=--this.n;_!==ct&&u.copyWithin(p,ct*Ps,ct*Ps+Ps);continue}u[p+6]=m;let y=u[p+3],v=u[p+4],M=u[p+5];const S=u[p+16];if(S>0){const ct=Math.exp(-S*t);y*=ct,v*=ct,M*=ct}const E=u[p+17];v+=E*t;let T=u[p+0]+y*t,w=u[p+1]+v*t,b=u[p+2]+M*t;E<0&&w<.03&&(w=.03,v=-v*.3,y*=.6,M*=.6),u[p+0]=T,u[p+1]=w,u[p+2]=b,u[p+3]=y,u[p+4]=v,u[p+5]=M;const C=m/x,L=1-(1-C)*(1-C),D=u[p+8]+(u[p+9]-u[p+8])*L;let k,q,z=D,B=D;const O=u[p+18];let J=!1;if(O>0){const ct=y*n+v*s+M*r,ht=y*o+v*a+M*c,G=Math.hypot(ct,ht);G>.05&&(k=ct/G,q=ht/G,z=D*(1+O*G),B=D*.5,J=!0)}if(!J){const ct=u[p+19]+u[p+20]*m;k=Math.cos(ct),q=Math.sin(ct)}const N=_*16;d[N]=(n*k+o*q)*z,d[N+1]=(s*k+a*q)*z,d[N+2]=(r*k+c*q)*z,d[N+3]=0,d[N+4]=(-n*q+o*k)*B,d[N+5]=(-s*q+a*k)*B,d[N+6]=(-r*q+c*k)*B,d[N+7]=0,d[N+8]=l,d[N+9]=h,d[N+10]=f,d[N+11]=0,d[N+12]=T,d[N+13]=w,d[N+14]=b,d[N+15]=1;const it=Rf(C,m,u[p+22],u[p+23],u[p+24])*u[p+21];g[_*3]=(u[p+10]+(u[p+13]-u[p+10])*C)*it,g[_*3+1]=(u[p+11]+(u[p+14]-u[p+11])*C)*it,g[_*3+2]=(u[p+12]+(u[p+15]-u[p+12])*C)*it,_++}this.mesh.count=this.n,this.mesh.instanceMatrix.needsUpdate=!0,this.mesh.instanceColor.needsUpdate=!0}clear(){this.n=0,this.mesh.count=0}dispose(){this.mesh.geometry.dispose(),this.mesh.material.dispose(),this.mesh.dispose()}}const Is=20;class sc{constructor(t,e,n,s){F(this,"mesh");F(this,"d");F(this,"n",0);this.cap=t;const r=new gn(2,2);r.rotateX(-Math.PI/2),this.mesh=Pf(r,e,n,t,s,!0),this.d=new Float32Array(t*Is)}emit(t){if(this.n>=this.cap)return;const e=this.d,n=this.n++*Is,s=t.c1??t.c0;e[n+0]=t.x,e[n+1]=t.y??.08,e[n+2]=t.z,e[n+3]=0,e[n+4]=Math.max(.001,t.life),e[n+5]=t.size,e[n+6]=t.size1??t.size,e[n+7]=t.c0[0],e[n+8]=t.c0[1],e[n+9]=t.c0[2],e[n+10]=s[0],e[n+11]=s[1],e[n+12]=s[2],e[n+13]=t.rot??0,e[n+14]=t.spin??0,e[n+15]=t.gain??1,e[n+16]=t.fadeIn??0,e[n+17]=t.fadePow??1.5,e[n+18]=Math.min(.99,t.hold??0)}update(t){const e=this.d,n=this.mesh.instanceMatrix.array,s=this.mesh.instanceColor.array;let r=0;for(;r<this.n;){const o=r*Is,a=e[o+3]+t,c=e[o+4];if(a>=c){const m=--this.n;r!==m&&e.copyWithin(o,m*Is,m*Is+Is);continue}e[o+3]=a;const l=a/c,h=1-(1-l)*(1-l),f=e[o+5]+(e[o+6]-e[o+5])*h,u=e[o+13]+e[o+14]*a,d=Math.cos(u)*f,g=Math.sin(u)*f,_=r*16;n[_]=d,n[_+1]=0,n[_+2]=-g,n[_+3]=0,n[_+4]=0,n[_+5]=1,n[_+6]=0,n[_+7]=0,n[_+8]=g,n[_+9]=0,n[_+10]=d,n[_+11]=0,n[_+12]=e[o+0],n[_+13]=e[o+1],n[_+14]=e[o+2],n[_+15]=1;const p=Rf(l,a,e[o+16],e[o+17],e[o+18])*e[o+15];s[r*3]=(e[o+7]+(e[o+10]-e[o+7])*l)*p,s[r*3+1]=(e[o+8]+(e[o+11]-e[o+8])*l)*p,s[r*3+2]=(e[o+9]+(e[o+12]-e[o+9])*l)*p,r++}this.mesh.count=this.n,this.mesh.instanceMatrix.needsUpdate=!0,this.mesh.instanceColor.needsUpdate=!0}clear(){this.n=0,this.mesh.count=0}dispose(){this.mesh.geometry.dispose(),this.mesh.material.dispose(),this.mesh.dispose()}}const HM={bomb:.5,bullet:.45,frost:.55},GM={bomb:.1,bullet:.08,frost:.1};class VM{constructor(){F(this,"meshes");F(this,"glow");F(this,"smoke");F(this,"rings");F(this,"frost");F(this,"decals");F(this,"trails",new Map);F(this,"lastDt",1/60);this.decals=new sc(48,kM(),Wo,1),this.smoke=new Fu(512,zM(),Wo,2),this.rings=new sc(64,BM(),Je,3),this.frost=new sc(32,OM(),Je,3),this.glow=new Fu(2048,Cf(),Je,4),this.meshes=[this.decals.mesh,this.smoke.mesh,this.rings.mesh,this.frost.mesh,this.glow.mesh]}emitGlow(t){this.glow.emit(t)}emitSmoke(t){this.smoke.emit(t)}update(t,e){this.lastDt=Math.max(.001,t),e.updateMatrixWorld();const n=e.matrixWorld.elements;this.glow.update(t,n),this.smoke.update(t,n),this.rings.update(t),this.frost.update(t),this.decals.update(t)}burst(t,e,n,s,r,o,a,c,l=10,h=1){for(let f=0;f<l;f++){const u=gt(0,_e),d=gt(.4,1),g=s*gt(.5,1);this.glow.emit({x:t,y:e,z:n,vx:Math.cos(u)*g,vy:d*g,vz:Math.sin(u)*g,life:r*gt(.6,1),size:.16*h*gt(.75,1.25),size1:.03*h,c0:[o,a,c],c1:[o*.3,a*.3,c*.3],drag:1.2,gravity:-6,stretch:.5,fadePow:1.5})}}spawn(t,e,n,s,r,o,a,c,l,h,f=1){this.glow.emit({x:t,y:e,z:n,vx:s,vy:r,vz:o,life:a,size:.16*f,size1:.03*f,c0:[c,l,h],c1:[c*.6,l*.5,h*.4],fadePow:1})}ring(t,e,n,s,r,o,a,c){this.rings.emit({x:t,y:e,z:n,life:r,size:s*.15,size1:s,c0:[o,a,c],fadePow:1.5,fadeIn:.02})}projectile(t,e,n,s){const r=HM[t]??.45,o=this.glow,a=this.lastDt*1.6;switch(t){case"bomb":o.emit({x:n,y:r+.1,z:s,life:a,size:.34,c0:[1,.55,.15],gain:.8,fadePow:0});break;case"frost":o.emit({x:n,y:r,z:s,life:a,size:.5,c0:[.5,.85,1],gain:.7,fadePow:0});break;case"bullet":o.emit({x:n,y:r,z:s,life:a,size:.42,c0:[1,.35,.12],gain:1,fadePow:0}),o.emit({x:n,y:r,z:s,life:a,size:.22,c0:vo,gain:1.1,fadePow:0});break}let c=this.trails.get(e);if(!c){c={x:n,y:r,z:s,acc:0},this.trails.set(e,c);return}const l=n-c.x,h=s-c.z,f=Math.hypot(l,h),u=GM[t]??.16;if(f>1e-4){let d=u-c.acc,g=0;for(;d<=f&&g<8;){const _=d/f;this.trailPuff(t,c.x+l*_,r,c.z+h*_),d+=u,g++}c.acc=(c.acc+f)%u}c.x=n,c.z=s}trailPuff(t,e,n,s){switch(t){case"bomb":this.glow.emit({x:e,y:n+gt(-.02,.06),z:s,vx:gt(-.3,.3),vy:gt(.2,.7),vz:gt(-.3,.3),life:gt(.25,.45),size:.12,size1:.02,c0:Lu,c1:Du,gravity:-2,drag:1}),Math.random()<.5&&this.smoke.emit({x:e,y:n,z:s,vy:.4,life:.5,size:.12,size1:.36,c0:[.3,.3,.33],gain:.6,fadePow:1,rot:gt(0,_e),spin:gt(-1,1)});break;case"frost":this.glow.emit({x:e,y:n,z:s,vx:gt(-.25,.25),vy:gt(0,.3),vz:gt(-.25,.25),life:gt(.35,.55),size:.08,size1:.01,c0:[.9,1,1],c1:Rs,drag:1});break;case"bullet":this.glow.emit({x:e,y:n,z:s,life:.16,size:.24,size1:.04,c0:[1,.28,.08],c1:[.85,.08,.02],gain:.95,fadePow:1.2}),this.glow.emit({x:e,y:n,z:s,life:.12,size:.11,size1:.02,c0:vo,c1:ic,gain:1,fadePow:1.3});break;default:this.smoke.emit({x:e,y:n,z:s,life:.35,size:.1,size1:.28,c0:[.3,.3,.32],gain:.5,fadePow:1,rot:gt(0,_e)})}}syncProjectiles(t){for(const e of this.trails.keys())t.has(e)||this.trails.delete(e)}impact(t,e,n,s=0){switch(t){case"bomb":return this.explosion(e,n,Math.max(1,s));case"frost":return this.frostNova(e,n);case"bullet":return this.bulletHit(e,n);default:return this.cannonHit(e,n,s>0?s:.8)}}explosion(t,e,n){const s=this.glow;s.emit({x:t,y:.45,z:e,life:.16,size:n*1.4,size1:n*2.3,c0:vo,c1:[1,.55,.15],fadePow:1.6}),s.emit({x:t,y:.4,z:e,life:.1,size:n*.8,size1:n*1.2,c0:Iu,fadePow:1});for(let r=0;r<9;r++){const o=gt(0,_e),a=gt(0,n*.3),c=gt(.4,1.6);s.emit({x:t+Math.cos(o)*a,y:gt(.2,.45),z:e+Math.sin(o)*a,vx:Math.cos(o)*c,vy:gt(.8,2.2),vz:Math.sin(o)*c,life:gt(.45,.8),size:gt(.35,.5),size1:gt(.8,1.2)*n*.6,c0:IM,c1:LM,drag:2.6,gravity:1.4,rot:gt(0,_e),spin:gt(-2,2),gain:.85,fadePow:1.5})}for(let r=0;r<16;r++){const o=gt(0,_e),a=gt(3,6.5);s.emit({x:t,y:.4,z:e,vx:Math.cos(o)*a,vy:gt(1.5,4.5),vz:Math.sin(o)*a,life:gt(.5,.95),size:.12,size1:.04,c0:Lu,c1:Du,drag:1,gravity:-7,stretch:.7,fadePow:1.3})}for(let r=0;r<6;r++){const o=gt(0,_e),a=gt(0,n*.4),c=gt(.2,.7);this.smoke.emit({x:t+Math.cos(o)*a,y:.3,z:e+Math.sin(o)*a,vx:Math.cos(o)*c,vy:gt(.5,1.1),vz:Math.sin(o)*c,life:gt(1,1.6),size:.5,size1:gt(1.1,1.7)*n*.8,c0:UM,c1:NM,drag:1.4,gain:.75,fadeIn:.15,fadePow:1.2,rot:gt(0,_e),spin:gt(-.8,.8)})}this.ring(t,.09,e,n*.95,.42,1,.62,.25),this.ring(t,.1,e,n*.55,.26,1,.9,.6),this.decals.emit({x:t,y:.04,z:e,life:4.5,size:n*.85,size1:n*.95,c0:FM,rot:gt(0,_e),fadeIn:.04,fadePow:1,hold:.45})}frostNova(t,e,n=1.2){const s=this.glow;s.emit({x:t,y:.45,z:e,life:.16,size:n*1.1,size1:n*1.5,c0:xr,c1:[.3,.7,1],fadePow:1.6});for(let r=0;r<14;r++){const o=gt(0,_e),a=gt(2.5,4.5);s.emit({x:t,y:.4,z:e,vx:Math.cos(o)*a,vy:gt(.6,2.5),vz:Math.sin(o)*a,life:gt(.45,.8),size:.12,size1:.04,c0:xr,c1:Rs,drag:1.3,gravity:-4,stretch:.7,fadePow:1.3})}for(let r=0;r<10;r++){const o=gt(0,_e),a=gt(0,n*.9);s.emit({x:t+Math.cos(o)*a,y:gt(.1,.4),z:e+Math.sin(o)*a,vx:gt(-.1,.1),vy:gt(.2,.6),vz:gt(-.1,.1),life:gt(.7,1.2),size:.1,size1:.02,c0:[.9,1,1],c1:Rs,drag:.5,fadeIn:.05,fadePow:1})}for(let r=0;r<5;r++){const o=gt(0,_e),a=gt(0,n*.5);s.emit({x:t+Math.cos(o)*a,y:.25,z:e+Math.sin(o)*a,vy:.3,life:.8,size:.5,size1:1.1,c0:DM,gain:.35,drag:1.5,rot:gt(0,_e),spin:gt(-.5,.5),fadeIn:.05})}this.frost.emit({x:t,y:.07,z:e,life:1.3,size:.35,size1:n*1.7,c0:xr,c1:Rs,rot:gt(0,_e),spin:.5,fadeIn:.03,fadePow:1.4,hold:.15}),this.ring(t,.09,e,n,.38,.5,.9,1),this.ring(t,.1,e,n*.45,.2,.8,.97,1)}frostAura(t,e,n){if(Math.random()<n*7){const s=gt(0,_e),r=gt(.08,.36);this.glow.emit({x:t+Math.cos(s)*r,y:gt(.12,.55),z:e+Math.sin(s)*r,vx:gt(-.08,.08),vy:gt(.25,.55),vz:gt(-.08,.08),life:gt(.45,.75),size:.11,size1:.02,c0:xr,c1:Rs,gain:.85,fadeIn:.06,fadePow:1.2})}Math.random()<n*2.2&&this.frost.emit({x:t,y:.06,z:e,life:.55,size:.42,size1:.56,c0:xr,c1:Rs,rot:gt(0,_e),spin:.4,gain:.55,fadeIn:.05,fadePow:1.3})}bulletHit(t,e){const n=this.glow;n.emit({x:t,y:.45,z:e,life:.09,size:.5,size1:.85,c0:[1,.97,.8],c1:[1,.7,.3],fadePow:1.5});for(let s=0;s<7;s++){const r=gt(0,_e),o=gt(3,6.5);n.emit({x:t,y:.45,z:e,vx:Math.cos(r)*o,vy:gt(.5,3),vz:Math.sin(r)*o,life:gt(.14,.28),size:.1,size1:.03,c0:ic,c1:Uu,drag:1,gravity:-7,stretch:.8,fadePow:1})}this.ring(t,.09,e,.38,.16,1,.85,.5),this.smoke.emit({x:t,y:.4,z:e,vy:.5,life:.45,size:.15,size1:.38,c0:[.35,.35,.38],gain:.6,fadePow:1,rot:gt(0,_e)})}cannonHit(t,e,n){const s=this.glow;s.emit({x:t,y:.35,z:e,life:.12,size:n*1.1,size1:n*1.5,c0:[1,.85,.55],c1:[1,.55,.2],fadePow:1.5});for(let r=0;r<6;r++){const o=gt(0,_e),a=gt(.8,1.8);s.emit({x:t,y:.2,z:e,vx:Math.cos(o)*a,vy:gt(.2,.6),vz:Math.sin(o)*a,life:gt(.45,.7),size:.3,size1:.7,c0:Nu,c1:_o(Nu,.5),drag:2.5,gain:.35,fadePow:1.2,rot:gt(0,_e),spin:gt(-1,1)})}for(let r=0;r<8;r++){const o=gt(0,_e),a=gt(2.5,5);s.emit({x:t,y:.3,z:e,vx:Math.cos(o)*a,vy:gt(1,3.5),vz:Math.sin(o)*a,life:gt(.22,.4),size:.1,size1:.03,c0:ic,c1:Uu,drag:1,gravity:-9,stretch:.7,fadePow:1})}this.ring(t,.08,e,n*1.05,.28,.95,.8,.55),this.decals.emit({x:t,y:.04,z:e,life:3,size:n*.7,size1:n*.75,c0:[.6,.6,.62],rot:gt(0,_e),fadeIn:.03,fadePow:1,hold:.4})}enemyDeath(t,e,n,s,r,o=1){const a=[Math.min(1,n*1.4+.15),Math.min(1,s*1.4+.15),Math.min(1,r*1.4+.15)],c=this.glow;c.emit({x:t,y:.35*o,z:e,life:.12,size:.8*o,size1:1.3*o,c0:PM(Iu,a,.4),c1:a,fadePow:1.5});const l=Math.round(10+6*(o-1));for(let h=0;h<l;h++){const f=gt(0,_e),u=gt(1.6,3.4)*Math.sqrt(o);c.emit({x:t,y:.3*o,z:e,vx:Math.cos(f)*u,vy:gt(.8,3)*Math.sqrt(o),vz:Math.sin(f)*u,life:gt(.35,.6),size:gt(.14,.2)*o,size1:.02,c0:a,c1:_o(a,.25),drag:1.4,gravity:-7,stretch:.5,fadePow:1.3})}for(let h=0;h<6;h++){const f=gt(0,_e),u=gt(3,5.5);c.emit({x:t,y:.35*o,z:e,vx:Math.cos(f)*u,vy:gt(1,3),vz:Math.sin(f)*u,life:gt(.2,.35),size:.1,size1:.03,c0:vo,c1:a,drag:1,gravity:-7,stretch:.8})}c.emit({x:t,y:.4*o,z:e,vy:1,life:.5,size:.4*o,size1:.9*o,c0:_o(a,.8),c1:_o(a,.2),gain:.5,drag:2,fadePow:1.5}),this.ring(t,.08,e,.55*o,.3,a[0]*.9,a[1]*.9,a[2]*.9);for(let h=0;h<2;h++)this.smoke.emit({x:t,y:.3,z:e,vy:gt(.4,.8),life:.7,size:.3*o,size1:.7*o,c0:[.35,.35,.4],gain:.5,drag:1,fadeIn:.05,fadePow:1,rot:gt(0,_e)})}clear(){this.glow.clear(),this.smoke.clear(),this.rings.clear(),this.frost.clear(),this.decals.clear(),this.trails.clear()}dispose(){this.glow.dispose(),this.smoke.dispose(),this.rings.dispose(),this.frost.dispose(),this.decals.dispose()}}class WM{constructor(t,e,n,s){F(this,"tileMesh");F(this,"rangeRing");F(this,"hoverCol",-1);F(this,"hoverRow",-1);F(this,"hoverValid",!0);F(this,"buildTarget",null);F(this,"blockerPreview");this.scene=t,this.camera=e,this.sim=n,this.ctxProvider=s,this.tileMesh=new Lt(new Kt(.95,.06,.95),new Qt({color:16777215,transparent:!0,opacity:.6,emissive:16777215,emissiveIntensity:.35})),this.tileMesh.position.y=.03,this.scene.add(this.tileMesh),this.rangeRing=new Lt(new gn(2,2),new Re({map:this.makeRangeRingTexture(),color:8246268,transparent:!0,opacity:.85,blending:Je,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2})),this.rangeRing.rotation.x=-Math.PI/2,this.scene.add(this.rangeRing),this.blockerPreview=new Lt(new Ol(.16,.3,20),new Re({color:3900150,transparent:!0,opacity:.9,blending:Je,depthWrite:!1,side:nn,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2})),this.blockerPreview.rotation.x=-Math.PI/2,this.blockerPreview.position.y=.06,this.blockerPreview.visible=!1,this.scene.add(this.blockerPreview)}makeRangeRingTexture(){const e=document.createElement("canvas");e.width=e.height=256;const n=e.getContext("2d"),s=n.createRadialGradient(256/2,256/2,0,256/2,256/2,256/2);s.addColorStop(0,"rgba(255,255,255,0.03)"),s.addColorStop(.78,"rgba(255,255,255,0.08)"),s.addColorStop(.92,"rgba(255,255,255,0.35)"),s.addColorStop(.965,"rgba(255,255,255,0.95)"),s.addColorStop(.99,"rgba(255,255,255,0.4)"),s.addColorStop(1,"rgba(255,255,255,0.0)"),n.fillStyle=s,n.fillRect(0,0,256,256);const r=new oa(e);return r.needsUpdate=!0,r}updateHover(t,e){const n=this.camera.pickGrid(t,e);if(!n){this.hoverCol=this.hoverRow=-1,this.hoverValid=!0;return}const s=Math.floor(n.x),r=Math.floor(n.y);this.hoverCol=s,this.hoverRow=r,this.buildTarget&&this.buildTarget.kind==="building"?this.hoverValid=pc(this.sim,this.ctxProvider(),s,r,this.buildTarget.defId):this.hoverValid=yl(this.sim,this.ctxProvider(),s,r)}clearHover(){this.hoverCol=this.hoverRow=-1}setBuildTarget(t){this.buildTarget=t,t||(this.blockerPreview.visible=!1)}clearBuildMode(){this.buildTarget=null,this.blockerPreview.visible=!1}update(t){var a;if(this.hoverCol>=0){this.tileMesh.visible=!0,this.tileMesh.position.set(this.hoverCol+.5,.03,this.hoverRow+.5);const c=this.hoverValid?new H(4513126):new H(14500915),l=this.tileMesh.material;l.color.copy(c),l.emissive.copy(c)}else this.tileMesh.visible=!1;let e=!1,n=0,s=0,r=0;if(t?(e=!t.noRing,n=t.col+.5,s=t.row+.5,r=t.range):this.buildTarget&&this.buildTarget.kind==="tower"&&this.hoverCol>=0&&(e=!0,n=this.hoverCol+.5,s=this.hoverRow+.5,r=Be[this.buildTarget.defId].range),this.rangeRing.visible=e,e){this.rangeRing.position.set(n,.05,s);const c=Math.max(.5,r);this.rangeRing.scale.set(c,c,c)}let o=!1;if(this.buildTarget&&this.buildTarget.kind==="building"&&((a=Ke[this.buildTarget.defId])!=null&&a.needsAdjacentPath)){const c=t?t.col:this.hoverCol,l=t?t.row:this.hoverRow;if(c>=0){const h=this.ctxProvider(),u=pc(this.sim,h,c,l,this.buildTarget.defId)?Ml(h.map,this.sim.blockers,c,l):null;if(u!=null){const d=h.map.width;this.blockerPreview.position.set(u%d+.5,.06,Math.floor(u/d)+.5),o=!0}}}this.blockerPreview.visible=o}}class XM{constructor(t,e,n,s){F(this,"selected",null);F(this,"tierBadges",new Map);F(this,"tmpVec",new I);this.camera=t,this.canvas=e,this.fx=n,this.sim=s}setSelected(t,e,n,s=!1){this.selected={col:t,row:e,range:n,noRing:s}}clearSelected(){this.selected=null}getSelected(){return this.selected}updateFloatPanel(){const t=document.getElementById("floatpanel");if(!t||!this.selected)return;const{col:e,row:n}=this.selected;this.tmpVec.set(e+.5,1.15,n+.5).project(this.camera.camera);const s=this.canvas.clientWidth||window.innerWidth,r=this.canvas.clientHeight||window.innerHeight,o=(this.tmpVec.x*.5+.5)*s,a=(-this.tmpVec.y*.5+.5)*r,c=(t.offsetWidth||230)*.5+10,l=Math.max(c,Math.min(s-c,o)),h=a<(t.offsetHeight||190)+56;t.classList.toggle("flipped",h);const f=h?"18px":"-100%";t.style.transform=`translate(${l.toFixed(1)}px, ${a.toFixed(1)}px) translate(-50%, ${f})`}updateTierBadges(){const t=document.getElementById("hud");if(!t)return;const e=this.canvas.clientWidth||window.innerWidth,n=this.canvas.clientHeight||window.innerHeight,s=new Set,{Tower:r,Position:o}=this.sim.comps;for(const a of this.sim.world.query(r,o)){const c=a.get(r);if(c.tier<=0)continue;s.add(a.id);let l=this.tierBadges.get(a.id);l||(l=document.createElement("div"),l.className="tower-lvl-badge",t.appendChild(l),this.tierBadges.set(a.id,l));const h=`Lv ${c.tier+1}`;l.textContent!==h&&(l.textContent=h);const f=a.get(o);this.tmpVec.set(f.x,1.48,f.z??f.y).project(this.camera.camera);const u=(this.tmpVec.x*.5+.5)*e,d=(-this.tmpVec.y*.5+.5)*n;l.style.transform=`translate3d(${u.toFixed(1)}px, ${d.toFixed(1)}px, 0) translate(-50%, -100%)`}for(const[a,c]of this.tierBadges)s.has(a)||(c.remove(),this.tierBadges.delete(a))}spawnLevelPop(t,e){this.fx.burst(t+.5,.7,e+.5,2.8,.7,1,.85,.35);const n=document.getElementById("hud");if(!n)return;const s=document.createElement("div");s.className="tierpop",s.textContent="+1",this.tmpVec.set(t+.5,1.1,e+.5).project(this.camera.camera);const r=this.canvas.clientWidth||window.innerWidth,o=this.canvas.clientHeight||window.innerHeight;s.style.setProperty("--tx",`${((this.tmpVec.x*.5+.5)*r).toFixed(1)}px`),s.style.setProperty("--ty",`${((-this.tmpVec.y*.5+.5)*o).toFixed(1)}px`),n.appendChild(s),setTimeout(()=>s.remove(),1050)}}class Sn{constructor(t,e,n){F(this,"mesh");F(this,"indexById",new Map);F(this,"freeList",[]);this.geometry=t,this.maxInstances=n,this.mesh=new $n(t,e,n),this.mesh.instanceMatrix.setUsage(sn),this.mesh.count=0,this.mesh.frustumCulled=!1,this.mesh.castShadow=!0,this.mesh.receiveShadow=!0}get instanceCount(){return this.mesh.count}upsert(t,e,n,s=1){let r=this.indexById.get(t);if(r===void 0){if(r=this.freeList.length?this.freeList.pop():this.mesh.count,r>=this.maxInstances)throw new Error("InstancedManager overflow");this.indexById.set(t,r),this.mesh.count=Math.max(this.mesh.count,r+1)}const o=this.mesh.instanceMatrix.array,a=r*16;return o[a+0]=s,o[a+1]=0,o[a+2]=0,o[a+3]=0,o[a+4]=0,o[a+5]=s,o[a+6]=0,o[a+7]=0,o[a+8]=0,o[a+9]=0,o[a+10]=s,o[a+11]=0,o[a+12]=e.x,o[a+13]=e.y,o[a+14]=e.z??0,o[a+15]=1,this.mesh.instanceMatrix.needsUpdate=!0,this.mesh.setColorAt(r,n),this.mesh.instanceColor&&(this.mesh.instanceColor.needsUpdate=!0),r}place(t,e,n,s){let r=this.indexById.get(t);if(r===void 0){if(r=this.freeList.length?this.freeList.pop():this.mesh.count,r>=this.maxInstances)throw new Error("InstancedManager overflow");this.indexById.set(t,r),this.mesh.count=Math.max(this.mesh.count,r+1)}const o=this.mesh.instanceMatrix.array,a=r*16,c=n.elements;for(let l=0;l<16;l++)o[a+l]=c[l];return this.mesh.instanceMatrix.needsUpdate=!0,this.mesh.setColorAt(r,s),this.mesh.instanceColor&&(this.mesh.instanceColor.needsUpdate=!0),r}remove(t){const e=this.indexById.get(t);if(e===void 0)return;this.indexById.delete(t),this.freeList.push(e);const n=this.mesh.instanceMatrix.array,s=e*16;n[s+0]=0,n[s+1]=0,n[s+2]=0,n[s+4]=0,n[s+5]=0,n[s+6]=0,n[s+8]=0,n[s+9]=0,n[s+10]=0,this.mesh.instanceMatrix.needsUpdate=!0}syncActive(t){for(const e of this.indexById.keys())t.has(e)||this.remove(e)}clear(){this.indexById.clear(),this.freeList=[],this.mesh.count=0,this.mesh.instanceMatrix.needsUpdate=!0}dispose(){this.geometry.dispose(),this.mesh.material.dispose(),this.mesh.dispose()}}function YM(i=.35){return new rn(i,0)}function qM(i=.5){return new me(.012,.03,i,5)}function xo(i,t){const e=i.toNonIndexed(),n=e.attributes.position.count,s=new Float32Array(n*3),r=new H(t);for(let o=0;o<n;o++)s[o*3+0]=r.r,s[o*3+1]=r.g,s[o*3+2]=r.b;return e.setAttribute("color",new Le(s,3)),e}function $M(){const i=new mi(.13,10,8),t=new on(.128,.018,5,12);t.rotateX(Math.PI/2);const e=new me(.018,.026,.09,5);e.translate(0,.16,0);const n=new mi(.032,6,4);return n.translate(0,.215,0),de([xo(i,2829877),xo(t,4867128),xo(e,9080728),xo(n,16754240)],!1)}function ZM(i=.6,t=5){let e=777;const n=()=>((e=e*16807%2147483647)-1)/2147483646,s=[];for(let u=0;u<=t;u++){const d=u/t,g=u===0||u===t?0:(n()-.5)*.14,_=u===0||u===t?0:(n()-.5)*.14;s.push(new I(g,-i/2+d*i,_))}const r=new I(0,1,0),o=[],a=new I,c=new I,l=new En,h=new I(1,1,1),f=new oe;for(let u=0;u<t;u++){c.subVectors(s[u+1],s[u]);const d=c.length();c.normalize();const g=u===t-1?.012:.02,_=new me(g,g*1.2,d,4);l.setFromUnitVectors(r,c),a.addVectors(s[u],s[u+1]).multiplyScalar(.5),f.compose(a,l,h),_.applyMatrix4(f),o.push(_)}return de(o,!1)}const le=Math.PI,hn=le*2,Bo=i=>Math.min(1,Math.max(0,i)),Bu=new Map,rs=i=>{let t=Bu.get(i);return t||(t=new H(i),Bu.set(i,t)),t};function W(i,t,e=.08){const n=typeof t=="number"?(s=>()=>s)(rs(t)):t;return vt(i,n,e)}function Vn(i,t,e=1.8){const n=rs(t).clone().multiplyScalar(e);return vt(i,()=>n,0)}const jM=rs(5800012);function Oe(i,t=.7,e=8357263,n=12107206){const s=rs(e),r=rs(n),o=new H;return(a,c,l)=>{o.lerpColors(s,r,Bo(c/i)),o.multiplyScalar(.92+Ye(a*5,c*5,l*5)*.16);const h=(Bo(1-c/.2)*.55+(Ye(a*3,c*4,l*3)>.9?.25:0))*t;return o.lerp(jM,Bo(h)*.7),o}}function rc(i,t,e,n){const s=rs(e),r=rs(n),o=new H;return(a,c)=>o.lerpColors(s,r,Bo((c-i)/(t-i)))}const j=(i,t=0,e=0,n=0)=>(i.translate(t,e,n),i),Gt=(i,t,e,n=8,s=1)=>new me(i,t,e,n,s),Xt=(i,t,e)=>new Kt(i,t,e),ke=(i,t=8,e=6)=>new mi(i,t,e),tn=(i,t,e=5)=>new De(i,t,e),Ki=(i,t=1,e=1,n=1)=>{const s=new An(i);return s.scale(t,e,n),s};function Mr(i,t,e,n=0,s=0,r=0,o=0,a=0,c=6){const l=new me(i*.8,i,t,c);l.translate(0,t/2,0);const h=new De(i*.8,e,c);h.translate(0,t+e/2,0);const f=de([l,h],!1);return f.rotateZ(n),f.rotateY(s),f.translate(r,o,a),f}const In=(i,t,e=14)=>{const n=new on(i,t,5,e);return n.rotateX(le/2),n};function Sr(i,t,e,n=0,s=8){const r=Gt(t,i,e,s);return r.rotateX(le/2-n),r}const KM=i=>[0,Math.sin(i),Math.cos(i)];function tr(i,t,e,n){const s=KM(e);return j(i,t[0]+s[0]*n,t[1]+s[1]*n,t[2]+s[2]*n)}const es=(i,t,e,n,s,r,o)=>tr(Sr(i,t,e,n,s),r,n,o),If=(i,t,e,n,s,r=12)=>{const o=new on(i,t,5,r);return o.rotateX(-e),tr(o,n,e,s)},Lf=(i,t,e,n)=>{const s=new pi(i,10);return s.rotateX(-t),tr(s,e,t,n)},et={iron:3817290,ironLt:5988976,ironDk:2303533,wood:7031342,wood2:9069112,bronze:11564090,bronzeLt:13142346,brass:14263882,blue:3895254,red:12071482,redDk:8134439,sandLo:11770472,sandHi:14271374,sandBag:13482378,hoop:4867128,ice:13627135,iceMid:8308978,iceDeep:3901142,snow:15989247,gold:16764766,goldLo:13210158,plat:15330805,platDim:11186880,core:16771504},ls=()=>({base:[],turret:[],barrel:[],lit:[]}),Df=i=>i.length?de(i,!1):null;function JM(){const i=ls(),t=.06,e=[0,.76,0];i.base.push(W(j(Gt(.52,.54,.08,8),0,.04),Oe(.7,1),.1)),i.base.push(W(j(Gt(.47,.5,.08,8),0,.12),Oe(.7,1),.1)),i.base.push(W(j(Gt(.4,.46,.34,8,5),0,.33),Oe(.6,.8),.11)),i.base.push(W(j(Gt(.47,.41,.07,8),0,.535),12107206,.08)),i.base.push(W(j(Gt(.44,.44,.04,8),0,.585),7041145,.06));for(let r=0;r<8;r++){const o=r/8*hn+le/8,a=Xt(.15,.12,.09);a.rotateY(o),a.translate(Math.sin(o)*.435,.665,Math.cos(o)*.435),i.base.push(W(a,Oe(.9,.2),.1))}i.base.push(W(j(Xt(.15,.17,.05),0,.27,.408),460811,0));for(const r of[-1,1])i.base.push(W(j(Xt(.04,.19,.06),r*.095,.27,.41),12107206,.06));i.base.push(W(j(Xt(.22,.04,.06),0,.375,.41),12107206,.06));for(const[r,o]of[[-.36,-.28],[-.25,-.28],[-.305,-.37]])i.base.push(W(j(ke(.055),r,.055,o),et.iron,.08));i.base.push(W(j(ke(.055),-.305,.13,-.31),et.iron,.08)),i.base.push(W(j(Gt(.06,.06,.14,8),.3,.07,-.36),et.wood,.1));for(const r of[.04,.1])i.base.push(W(j(Gt(.064,.064,.02,8),.3,r,-.36),et.iron,.05));i.turret.push(W(j(Gt(.3,.32,.04,10),0,.625),et.iron,.06));for(const r of[-1,1]){i.turret.push(W(j(Xt(.06,.16,.52),r*.13,.725,-.02),et.wood,.1));const o=Gt(.1,.1,.045,8);o.rotateZ(le/2),i.turret.push(W(j(o,r*.25,.69,-.08),et.wood2,.1)),i.turret.push(W(j(ke(.03),r*.275,.69,-.08),et.iron,.05)),i.turret.push(W(j(ke(.03),r*.17,.76,.05),et.brass,.05));for(const[a,c]of[[.74,-.18],[.7,.1]])i.turret.push(W(j(ke(.015,6,4),r*.165,a,c),et.brass,0))}i.turret.push(W(j(Xt(.32,.05,.06),0,.7,-.2),et.wood2,.1));const n=Gt(.022,.022,.52,6);n.rotateZ(le/2),i.turret.push(W(j(n,0,.69,-.08),et.iron,.05));const s=Xt(.04,.04,.3);s.rotateX(.5),i.turret.push(W(j(s,0,.68,-.34),et.wood,.1)),i.turret.push(W(j(Gt(.01,.01,.4,4),-.2,.9,-.2),et.wood,0)),i.turret.push(W(j(Xt(.18,.11,.01),-.11,1,-.2),et.blue,.1)),i.turret.push(W(j(Xt(.18,.025,.012),-.11,.958,-.2),15791359,0)),i.barrel.push(W(es(.125,.082,.66,t,10,e,.2),et.bronze,.07)),i.barrel.push(W(tr(ke(.135,10,8),e,t,-.1),9263660,.07)),i.barrel.push(W(es(.04,.04,.1,t,6,e,-.2),et.bronze,.07)),i.barrel.push(W(tr(ke(.055,8,6),e,t,-.29),et.bronze,.07));for(const[r,o]of[[-.02,.143],[.17,.123],[.33,.108]])i.barrel.push(W(If(o,.02,t,e,r),et.brass,.05));i.barrel.push(W(es(.092,.115,.1,t,10,e,.54),et.bronzeLt,.06)),i.barrel.push(W(Lf(.07,t,e,.592),1382172,0));for(const r of[-1,1])i.lit.push(Vn(j(ke(.03,6,4),r*.13,.82,-.2),4891647,1.8));return i}function QM(){const i=ls(),t=[0,.98,0];i.base.push(W(j(Gt(.36,.4,.08,6),0,.04),Oe(.7,1),.1)),i.base.push(W(j(Gt(.3,.34,.08,6),0,.12),Oe(.7,1),.1));for(let a=0;a<3;a++){const c=a/3*hn+le/6,l=Xt(.05,.3,.14);l.rotateX(.3),l.rotateY(le/2-c),l.translate(Math.cos(c)*.2,.31,Math.sin(c)*.2),i.base.push(W(l,Oe(.6,.5),.1))}i.base.push(W(j(Gt(.15,.21,.58,6,4),0,.45),Oe(.8,.6),.11)),i.base.push(W(j(Gt(.225,.225,.035,6),0,.22),4936028,.06)),i.base.push(W(j(Gt(.165,.165,.035,6),0,.68),4936028,.06));for(let a=0;a<3;a++){const c=le/6+a*(le*2/3),l=Xt(.05,.12,.02);l.rotateY(c),l.translate(Math.sin(c)*.158,.45,Math.cos(c)*.158),i.base.push(W(l,et.redDk,.05))}i.base.push(W(j(Gt(.27,.2,.06,6),0,.75),Oe(.9,.2),.08));for(let a=0;a<6;a++){const c=a/6*hn;i.base.push(W(j(tn(.03,.17,4),Math.sin(c)*.23,.865,Math.cos(c)*.23),Oe(1,.1,10133674,13620186),.08))}i.turret.push(W(j(Gt(.06,.08,.14,6),0,.85),et.iron,.06));for(const a of[-1,1])i.turret.push(W(j(Xt(.03,.2,.07),a*.14,.93,0),et.ironLt,.06));const e=new on(.18,.02,5,16);e.rotateY(le/2),i.turret.push(W(j(e,0,.98,0),et.brass,.06));for(let a=0;a<6;a++){const c=a/6*hn,l=tn(.018,.1,4);l.rotateX(c),l.translate(0,.98+Math.cos(c)*.22,Math.sin(c)*.22),i.turret.push(W(l,et.brass,.06))}const n=Gt(.095,.105,.1,8);n.rotateX(le/2),i.turret.push(W(j(n,0,.98,-.1),et.ironDk,.06));const s=Gt(.085,.095,.1,8);s.rotateX(le/2),i.turret.push(W(j(s,0,.98,.1),et.bronze,.06)),i.turret.push(W(j(Xt(.05,.055,.2),0,1.12,.03),et.iron,.06));for(const a of[-1,1]){const c=Xt(.02,.12,.22);c.rotateZ(-a*.3),i.turret.push(W(j(c,a*.13,.98,-.1),et.red,.08))}i.turret.push(W(j(ke(.07),0,.98,-.2),et.iron,.06));const r=tn(.012,.26,4);r.rotateX(-.35),i.turret.push(W(j(r,0,1.12,-.17),4870496,0)),i.barrel.push(W(es(.042,.03,.9,0,8,t,.58),5264991,.05)),i.barrel.push(W(es(.058,.058,.1,0,8,t,.99),et.ironDk,.06));for(const a of[.3,.5,.7])i.barrel.push(W(j(new on(.046,.009,4,10),0,.98,a),et.brass,.05));i.barrel.push(W(j(Xt(.15,.012,.07),0,.98,.99),et.ironDk,0)),i.barrel.push(W(j(Xt(.012,.15,.07),0,.98,.99),et.ironDk,0)),i.lit.push(Vn(j(new rn(.08,1),0,.98,0),16726597,2));const o=Gt(.02,.02,.02,8);return o.rotateX(le/2),i.lit.push(Vn(j(o,0,1.12,.14),7327999,1.8)),i}function ty(){const i=ls(),t=.8,e=[0,.88,-.02],n=Oe(.7,.4,et.sandLo,et.sandHi);i.base.push(W(j(Gt(.55,.57,.08,12),0,.04),n,.06)),i.base.push(W(j(Gt(.5,.54,.08,12),0,.12),n,.06)),i.base.push(W(j(Gt(.44,.5,.3,12,6),0,.31),Oe(.6,.3,et.sandLo,et.sandHi),.07));for(const r of[.24,.38])i.base.push(W(j(Gt(.488,.488,.018,12),0,r),et.hoop,.04));i.base.push(W(j(Gt(.5,.45,.07,12),0,.5),14931110,.05)),i.base.push(W(j(Gt(.45,.45,.04,12),0,.555),8022600,.05));for(let r=0;r<12;r++){const o=r/12*hn+le/12,a=Xt(.14,.13,.08);a.rotateY(o),a.translate(Math.sin(o)*.465,.64,Math.cos(o)*.465),i.base.push(W(a,Oe(.8,.1,et.sandLo,14931110),.07))}i.base.push(W(j(Xt(.17,.2,.05),0,.25,.47),460811,0));for(const r of[-1,1])i.base.push(W(j(Xt(.045,.22,.07),r*.105,.25,.475),14931110,.05));i.base.push(W(j(Xt(.26,.045,.07),0,.365,.475),14931110,.05)),i.base.push(W(j(Xt(.36,.06,.14),0,.03,.62),n,.06)),i.base.push(W(j(Xt(.3,.06,.12),0,.09,.56),n,.06)),i.base.push(W(j(Gt(.008,.008,.3,4),-.34,.8,.3),et.wood,0)),i.base.push(W(j(Xt(.012,.1,.16),-.34,.9,.23),et.red,.08)),i.turret.push(W(j(Gt(.26,.3,.05,12),0,.625),et.iron,.06));for(const r of[-1,1]){const o=Xt(.05,.28,.05);o.rotateZ(r*.25),i.turret.push(W(j(o,r*.16,.78,0),et.wood,.1)),i.turret.push(W(j(Xt(.05,.05,.14),r*.2,.9,-.02),et.wood2,.1))}i.turret.push(W(j(Xt(.4,.05,.07),0,.88,-.02),et.iron,.06));for(const[r,o,a]of[[-.12,.73,-.3],[.06,.73,-.32],[-.03,.835,-.27]])i.turret.push(W(j(ke(.08,8,6),r,o,a),et.ironDk,.08)),i.turret.push(W(j(In(.082,.01,10),r,o,a),et.brass,.05)),i.turret.push(W(j(tn(.012,.06,4),r,o+.095,a),et.wood2,0));const s=Gt(.012,.012,.55,4);s.rotateX(le/2-.4),i.turret.push(W(j(s,.22,.74,-.1),et.wood,.06)),i.barrel.push(W(es(.19,.13,.46,t,10,e,.18),et.hoop,.07)),i.barrel.push(W(tr(ke(.17,10,8),e,t,-.05),3617066,.07));for(const[r,o]of[[0,.2],[.2,.17],[.36,.15]])i.barrel.push(W(If(o+.006,.02,t,e,r,12),et.brass,.05));i.barrel.push(W(es(.135,.17,.1,t,10,e,.46),6969914,.06)),i.barrel.push(W(Lf(.12,t,e,.515),1382172,0));for(const[r,o,a]of[[-.12,.73,-.3],[.06,.73,-.32],[-.03,.835,-.27]])i.lit.push(Vn(j(ke(.022,6,4),r,o+.13,a),16747050,2.2));for(const r of[-1,1])i.lit.push(Vn(j(ke(.03,6,4),r*.2,.96,-.02),16757575,1.8));return i}function ey(){const i=ls();i.base.push(W(j(Gt(.44,.48,.08,6),0,.04),Oe(.6,.2,8226966,11450822),.1)),i.base.push(W(j(Gt(.38,.44,.1,6),0,.13),Oe(.6,.1,9213861,12766424),.1)),i.base.push(W(j(Gt(.36,.37,.04,6),0,.2),et.snow,.05));for(let n=0;n<6;n++){const s=n/6*hn+.25,r=ke(.09,6,4);r.scale(1.3,.6,1),r.translate(Math.sin(s)*.3,.225,Math.cos(s)*.3),i.base.push(W(r,et.snow,.05))}for(let n=0;n<12;n++){const s=n/12*hn,r=tn(.026,.1+Ye(n,1,2)*.08,4);r.rotateX(le),r.translate(Math.sin(s)*.405,.1,Math.cos(s)*.405),i.base.push(W(r,rc(0,.2,et.iceMid,et.snow),.08))}for(let n=0;n<6;n++){const s=n/6*hn;i.base.push(W(Mr(.035,.07+Ye(n,5,1)*.06,.09,.25,s+le,Math.sin(s)*.33,.22,Math.cos(s)*.33),rc(.2,.45,et.iceDeep,et.ice),.12))}i.base.push(W(j(Gt(.12,.17,.16,6),0,.28),Oe(.5,0,6121592,8885156),.1)),i.base.push(W(j(Gt(.175,.175,.025,6),0,.25),et.iceDeep,.05));const t=rc(.3,1.2,et.iceDeep,et.ice);i.turret.push(W(Mr(.13,.5,.3,0,.3,0,.4,0),t,.12));for(const n of[-1,1])i.turret.push(W(Mr(.085,.3,.2,-n*.38,.5*n,n*.14,.36,.03*n),t,.12));for(let n=0;n<4;n++){const s=n/4*hn+.5;i.turret.push(W(Mr(.06,.16+n%2*.08,.14,.55,s,Math.sin(s)*.12,.34,Math.cos(s)*.12),t,.12))}i.turret.push(W(Mr(.07,.22,.16,.2,2.2,.03,.42,-.1),t,.12)),i.lit.push(Vn(j(Ki(.045,1,1.9,1),0,1.19),10479871,2));const e=new on(.27,.014,5,24);e.rotateX(le/2-.3),i.lit.push(Vn(j(e,0,.78),8378623,1.6));for(let n=0;n<3;n++){const s=n/3*hn;i.lit.push(Vn(j(Ki(.05,1,1.7,1),Math.sin(s)*.36,.78+(n-1)*.07,Math.cos(s)*.36),12579583,1.8))}return i}function ny(){const i=ls();i.base.push(W(j(Gt(.5,.54,.07,8),0,.035),Oe(.6,.9),.1)),i.base.push(W(j(Gt(.44,.5,.09,8),0,.115),Oe(.6,.7),.1)),i.base.push(W(j(Gt(.4,.42,.05,8),0,.185),13616294,.06));for(let e=0;e<9;e++){const n=le*.25+e/8*le*1.5,s=Math.sin(n)*.36,r=Math.cos(n)*.36,o=.5+Ye(e,2,7)*.1;i.base.push(W(j(Gt(.045,.055,o,5),s,.21+o/2,r),et.wood,.12)),i.base.push(W(j(tn(.045,.09,5),s,.21+o+.045,r),et.wood2,.08))}for(const e of[.34,.52]){const n=new on(.36,.02,4,14,le*1.5);n.rotateX(le/2),n.rotateY(le*.75),i.base.push(W(j(n,0,e,0),et.wood2,.1))}for(const e of[-1,1])for(const[n,s,r]of[[0,0,0],[e*.11,0,.05],[e*.05,.09,-.02]]){const o=ke(.07,6,5);o.scale(1.3,.75,1),i.base.push(W(j(o,e*.3+n,.25+s,.3+r),et.sandBag,.09))}i.base.push(W(j(Xt(.05,.3,.05),-.2,.36,.12),et.wood,.08));const t=Gt(.14,.14,.035,10);t.rotateX(le/2),i.base.push(W(j(t,-.2,.42,.16),et.blue,.1)),i.base.push(W(j(ke(.045,6,5),-.2,.42,.185),et.ironLt,.05));for(const e of[-.03,.03]){const n=Gt(.012,.012,.62,4);n.rotateX(.12),i.base.push(W(j(n,.22,.5,.1+e),et.wood2,.06)),i.base.push(W(j(tn(.025,.08,4),.22,.82,.075+e),et.ironLt,.05))}return i.base.push(W(j(Gt(.012,.012,.62,4),.05,.72,-.3),et.wood,0)),i.base.push(W(j(Xt(.2,.14,.012),.16,.86,-.3),et.blue,.1)),i.base.push(W(j(Xt(.2,.028,.014),.16,.8,-.3),15791359,0)),i.base.push(W(j(tn(.03,.07,4),.05,1.06,-.3),et.ironLt,0)),i.base.push(W(j(Gt(.014,.018,.44,4),-.3,.42,.28),et.wood,0)),i.base.push(W(j(Xt(.07,.09,.07),-.3,.68,.28),et.ironDk,.05)),i.lit.push(Vn(j(ke(.045,6,5),-.3,.66,.28),16757575,2)),i}function iy(){const i=ls(),t=Oe(.7,.4,et.sandLo,et.sandHi);i.base.push(W(j(Gt(.52,.56,.08,10),0,.04),t,.06)),i.base.push(W(j(Gt(.46,.52,.26,10,4),0,.21),Oe(.6,.3,et.sandLo,et.sandHi),.07));for(const s of[.16,.3])i.base.push(W(j(Gt(.505,.505,.016,10),0,s),et.hoop,.04));i.base.push(W(j(Gt(.5,.46,.06,10),0,.37),14931110,.05)),i.base.push(W(j(Gt(.46,.46,.035,10),0,.415),8022600,.05));for(let s=0;s<10;s++){const r=s/10*hn+le/10,o=Xt(.13,.12,.075);o.rotateY(r),o.translate(Math.sin(r)*.42,.49,Math.cos(r)*.42),i.base.push(W(o,Oe(.8,.1,et.sandLo,14931110),.07))}i.base.push(W(j(Xt(.16,.19,.05),0,.2,.45),460811,0));for(const s of[-1,1])i.base.push(W(j(Xt(.04,.21,.06),s*.1,.2,.455),14931110,.05));i.base.push(W(j(Xt(.24,.04,.06),0,.31,.455),14931110,.05));for(const[s,r]of[[-.62,-.1],[-.34,-.1],[-.62,.22],[-.34,.22]])i.base.push(W(j(Gt(.02,.025,.42,4),s,.21,r),et.wood,.08));const e=Xt(.42,.035,.48);e.rotateX(-.18),i.base.push(W(j(e,-.48,.46,.06),et.wood2,.1));for(let s=0;s<5;s++){const r=s/5*hn,o=Gt(.025,.025,.16,4);o.rotateZ(le/2),o.rotateY(r),i.base.push(W(j(o,-.48+Math.cos(r)*.07,.035,.06+Math.sin(r)*.07),et.wood,.1))}i.lit.push(Vn(j(ke(.07,6,5),-.48,.07,.06),16734751,2.4)),i.lit.push(Vn(j(Ki(.045,1,1.6,1),-.48,.14,.06),16757575,1.8)),i.base.push(W(j(Gt(.01,.01,.42,4),.3,.62,.24),et.wood,0)),i.base.push(W(j(Xt(.18,.12,.012),.4,.72,.24),et.red,.1)),i.base.push(W(j(Xt(.18,.024,.014),.4,.67,.24),1709072,0)),i.base.push(W(j(Xt(.05,.26,.05),.52,.13,-.18),et.wood,.08));for(const s of[-.05,.02]){const r=Gt(.011,.011,.56,4);r.rotateX(-.2),i.base.push(W(j(r,.55,.3,-.18+s),et.wood2,.06)),i.base.push(W(j(tn(.022,.07,4),.55,.58,-.235+s),et.ironLt,.05))}const n=Xt(.2,.13,.14);return i.base.push(W(j(n,.42,.065,.3),et.wood,.1)),i.base.push(W(j(Xt(.21,.03,.15),.42,.14,.3),et.wood2,.08)),i.base.push(W(j(Xt(.03,.05,.02),.42,.1,.375),et.brass,0)),i}const Ou=new Map;function sy(i){let t=Ou.get(i);return t||(t=i==="cannon"?JM():i==="sniper"?QM():i==="bomber"?ty():i==="frost"?ey():i==="guardPost"?ny():i==="outpost"?iy():ls(),!t.base.length&&!t.turret.length&&t.base.push(W(j(Xt(.65,.65,.65),0,.325),16777215,0)),Ou.set(i,t)),t}function oc(i,t){return Df(sy(i)[t])}const ry={cannon:{lift:.06,recoilBack:.14,spin:!1},sniper:{lift:0,recoilBack:.1,spin:!1},bomber:{lift:.8,recoilBack:.12,spin:!1},frost:{lift:0,recoilBack:0,spin:!0}};function zu(i,t,e,n,s,r,o){for(let a=0;a<t;a++){const c=a/t*hn+.3;i.push(W(j(tn(s,r,4),Math.cos(c)*e,n,Math.sin(c)*e),o,.06))}}function ku(i,t){if(t<=0)return null;const e=[];switch(i){case"cannon":if(t===1){e.push(W(j(In(.32,.03,20),0,.65),et.gold,.08));for(const n of[-1,1]){const s=Xt(.08,.13,.22);s.rotateZ(-n*.3),e.push(W(j(s,n*.19,.78,-.02),et.goldLo,.1)),e.push(W(j(ke(.042),n*.2,.76,.05),et.gold,.05))}e.push(W(j(Xt(.2,.012,.012),-.11,1.04,-.2),et.gold,0))}else{for(const n of[-1,1]){const s=Sr(.055,.04,.46,.05,6);s.translate(n*.22,.83,.28),e.push(W(s,et.plat,.05)),e.push(W(j(ke(.06,6,5),n*.22,.83,.05),et.platDim,.05))}zu(e,3,.1,.96,.03,.16,et.plat),e.push(W(j(tn(.04,.22,4),0,1.04,0),et.core,0)),e.push(W(j(In(.33,.03,20),0,.65),et.plat,.06))}break;case"sniper":if(t===1){e.push(W(j(Gt(.27,.27,.03,6),0,.735),et.gold,.06));for(const s of[-1,1]){const r=tn(.013,.32,4);r.rotateZ(-s*.16),e.push(W(j(r,s*.08,1.24,-.12),et.goldLo,0))}const n=Sr(.062,.062,.04,0,8);e.push(W(j(n,0,.98,.9),et.gold,0))}else{for(const s of[-1,1]){const r=Sr(.028,.022,.55,0,6);r.translate(s*.1,1.03,.5),e.push(W(r,et.plat,.04))}const n=new on(.26,.016,5,24);n.rotateX(le/2-.35),e.push(W(j(n,0,1.12,0),et.plat,0)),e.push(W(j(tn(.035,.2,4),0,1.3,0),et.core,0)),e.push(W(j(Gt(.28,.28,.03,6),0,.735),et.plat,.06))}break;case"bomber":if(t===1){e.push(W(j(In(.47,.035,22),0,.605),et.gold,.08));for(const n of[-1,1]){const s=Xt(.14,.12,.2);s.rotateY(n*.3),e.push(W(j(s,n*.34,.71,-.05),et.goldLo,.1));const r=Xt(.155,.03,.215);r.rotateY(n*.3),e.push(W(j(r,n*.34,.785,-.05),et.gold,0))}}else{for(const n of[-1,1]){const s=Sr(.095,.075,.34,.8,8);s.translate(n*.22,.88,.1),e.push(W(s,et.plat,.05))}zu(e,4,.12,1,.028,.16,et.plat),e.push(W(j(tn(.036,.22,4),0,1.04,-.1),et.core,0)),e.push(W(j(In(.48,.035,22),0,.605),et.plat,.06))}break;case"frost":if(t===1){for(let n=0;n<3;n++){const s=n/3*hn+.5;e.push(W(j(Ki(.055,1,1.7,1),Math.cos(s)*.34,.98,Math.sin(s)*.34),et.gold,0))}e.push(W(j(In(.31,.026,14),0,.2),et.goldLo,.08))}else{e.push(W(j(Ki(.09,1,1.9,1),0,1.42),et.core,0));const n=new on(.15,.016,5,18);n.rotateX(le/2+.4),e.push(W(j(n,0,1.3),et.plat,0)),e.push(W(j(In(.31,.028,14),0,.2),et.platDim,.08));for(let s=0;s<4;s++){const r=s/4*hn;e.push(W(j(Ki(.045,1,1.8,1),Math.cos(r)*.26,1.02,Math.sin(r)*.26),et.plat,0))}}break;case"guardPost":if(t===1){e.push(W(j(In(.42,.03,18),0,.21),et.gold,.08));for(let n=0;n<9;n++){const s=le*.25+n/8*le*1.5;e.push(W(j(tn(.032,.07,4),Math.sin(s)*.36,.75,Math.cos(s)*.36),et.goldLo,0))}e.push(W(j(Xt(.2,.02,.014),.16,.93,-.3),et.gold,0))}else{e.push(W(j(In(.42,.032,18),0,.21),et.plat,.06));for(let n=0;n<5;n++){const s=le*.3+n/4*le*1.4;e.push(W(j(tn(.03,.14,4),Math.sin(s)*.36,.78,Math.cos(s)*.36),et.plat,0))}for(const n of[-1,1])e.push(W(j(Gt(.008,.008,.3,4),n*.14,.86,.05),et.plat,0)),e.push(W(j(Xt(.12,.08,.01),n*.2,.94,.05),n>0?et.plat:et.blue,.08));e.push(W(j(In(.2,.014,12),0,.235),et.core,0))}break;case"outpost":if(t===1){e.push(W(j(In(.46,.032,20),0,.44),et.gold,.08));for(const n of[-1,1])e.push(W(j(Xt(.13,.09,.012),n*.36,.62,.3),et.goldLo,.08));e.push(W(j(Xt(.21,.026,.15),.42,.155,.3),et.gold,0))}else{for(let n=0;n<4;n++){const s=n/4*hn+le/4;e.push(W(j(tn(.03,.15,4),Math.sin(s)*.42,.6,Math.cos(s)*.42),et.plat,0))}e.push(W(j(Xt(.18,.12,.012),.4,.72,.24),et.plat,.08)),e.push(W(j(In(.46,.034,20),0,.44),et.plat,.06)),e.push(W(j(Ki(.05,1,1.6,1),-.48,.2,.06),et.core,0))}break;default:return null}return Df(e)}const oy={cannon:[0,.8,.62],sniper:[0,.98,1.07],bomber:[0,1.24,.33],frost:[0,.78,0]},ay=new oe,Hu=new En,Gu=new Cn,Vu=new I,ac=new I;function Me(i,t=[0,0,0],e=1,n=[0,0,0]){return Gu.set(n[0],n[1],n[2]),Hu.setFromEuler(Gu),typeof e=="number"?ac.set(e,e,e):ac.set(e[0],e[1],e[2]),Vu.set(t[0],t[1],t[2]),i.applyMatrix4(ay.compose(Vu,Hu,ac)),i}function ye(i,t){const e=i.index?i.toNonIndexed():i;e.getAttribute("uv")&&e.deleteAttribute("uv");const n=e.getAttribute("position"),s=n.count,r=new Float32Array(s*3),o=new Float32Array(s*4);for(let a=0;a<s;a++){r[a*3]=t.color.r,r[a*3+1]=t.color.g,r[a*3+2]=t.color.b;let c=0;if(typeof t.sway=="number")c=t.sway;else if(t.sway){const l=(n.getY(a)-t.sway[0])/(t.sway[1]-t.sway[0]);c=Math.min(1,Math.max(0,l))}o[a*4]=t.swing??0,o[a*4+1]=c,o[a*4+2]=t.glow??0,o[a*4+3]=t.orbit??0}return e.setAttribute("color",new Le(r,3)),e.setAttribute("aRig",new Le(o,4)),e}const Un=(i,t=10,e=8)=>new mi(i,t,e),os=(i,t,e=5)=>new De(i,t,e),cy=(i,t,e,n=6)=>new me(i,t,e,n),Ii=i=>new H(i),di=(i,t)=>i.clone().multiplyScalar(t),Lr=(i,t,e)=>i.clone().lerp(t,e),Jo=Ii(15260864),Dr=Ii(16777215),ly=Ii(1315354),hy=Ii(7041144);function uy(i,t,e,n,s,r,o,a=0,c=0){for(const l of[-1,1])i.push(ye(Me(Un(s,8,6),[l*t,e,n],[1,1,.8]),{color:r,sway:c,glow:a*.3})),i.push(ye(Me(Un(s*.55,6,5),[l*t*1.05,e,n+s*.62]),{color:o,sway:c,glow:a}))}function dy(i){const t=[],e=[.1,.65];t.push(ye(Me(Un(.3,10,8),[0,.32,0],[1,.95,1]),{color:i,sway:e})),t.push(ye(Me(Un(.2,8,6),[0,.25,.15],[1,1,.55]),{color:Lr(i,Dr,.4),sway:e}));for(const n of[-1,1])t.push(ye(Me(Un(.09,6,5),[n*.14,.06,.05],[1,.6,1.4]),{color:di(i,.55),swing:n})),t.push(ye(Me(os(.05,.17),[n*.16,.64,-.02],1,[0,0,-n*.4]),{color:Jo,sway:e}));return uy(t,.1,.43,.23,.075,Dr,ly,.2,e),t.push(ye(Me(new Kt(.3,.035,.05),[0,.52,.25],1,[.35,0,0]),{color:di(i,.5),sway:e})),de(t,!1)}function fy(i){const t=[],e=[.1,.5];t.push(ye(Me(Un(.2,10,8),[0,.27,0],[.85,.8,1.5]),{color:i,sway:e})),t.push(ye(Me(new on(.19,.022,5,12),[0,.27,.04],[.88,.84,1]),{color:di(i,.5),sway:e})),t.push(ye(Me(os(.07,.34),[0,.27,-.4],1,[-Math.PI/2,0,0]),{color:di(i,.75),sway:3}));for(const s of[-.08,.08])t.push(ye(Me(os(.045,.16,4),[0,.45,s],1,[-.5,0,0]),{color:Lr(i,Dr,.35),sway:e}));for(const s of[-1,1])t.push(ye(Me(Un(.06,6,5),[s*.08,.34,.33],[1,.55,.8]),{color:Ii(16726830),glow:1,sway:e}));const n=[[-1,.15,1],[1,.15,-1],[-1,-.14,-1],[1,-.14,1]];for(const[s,r,o]of n)t.push(ye(Me(Un(.055,6,5),[s*.12,.07,r],[1,1.5,1]),{color:di(i,.55),swing:o}));return de(t,!1)}function py(i){const t=[],e=[.2,.8];t.push(ye(Me(Un(.36,10,7),[0,.3,0],[1.1,.65,1.15]),{color:di(i,.9),sway:e}));const n=new mi(.4,10,6,0,Math.PI*2,0,Math.PI/2);t.push(ye(Me(n,[0,.33,-.02],[1.05,.9,1.1]),{color:di(i,.55),sway:e})),t.push(ye(Me(new on(.4,.04,5,16),[0,.33,-.02],[1.05,1.1,1],[Math.PI/2,0,0]),{color:hy,sway:e}));const s=[[0,.7,.02],[-.19,.6,-.1],[.19,.6,-.1],[-.2,.56,.16],[.2,.56,.16]];for(const o of s)t.push(ye(Me(os(.06,.2,5),o),{color:Jo,sway:e}));t.push(ye(Me(Un(.17,8,6),[0,.28,.4],[1,.9,1]),{color:Lr(i,Dr,.2),sway:e}));for(const o of[-1,1])t.push(ye(Me(Un(.04,5,4),[o*.08,.34,.54]),{color:Ii(16762938),glow:1,sway:e})),t.push(ye(Me(os(.03,.14,4),[o*.07,.2,.55],1,[Math.PI/2,0,o*.3]),{color:Jo,sway:e}));return[-.22,0,.22].forEach((o,a)=>{for(const c of[-1,1]){const l=(a%2===0?1:-1)*c;t.push(ye(Me(cy(.055,.07,.16),[c*.31,.09,o]),{color:di(i,.4),swing:l}))}}),de(t,!1)}const Uf=[{n:3,radius:.8,y:.75,orbit:1,off:0},{n:3,radius:.65,y:1.3,orbit:-1.4,off:.6}];function my(i){const t=[],e=Lr(i,Ii(16743423),.6),n=[.3,1.6];t.push(ye(Me(new An(.46,0),[0,.95,0],[1,1.45,1]),{color:i,sway:n,glow:.12})),t.push(ye(Me(new rn(.2,0),[0,1.62,.02]),{color:Lr(i,Dr,.15),sway:n})),t.push(ye(Me(new An(.1,0),[0,1.02,.28],[1,1.3,.8]),{color:e,glow:1.2,sway:n}));for(const s of[-1,1])t.push(ye(Me(Un(.045,6,5),[s*.08,1.64,.2]),{color:Ii(16769354),glow:1.3,sway:n}));for(let s=0;s<5;s++){const r=s/5*Math.PI*2+.3,o=Math.cos(r)*.16,a=Math.sin(r)*.16;t.push(ye(Me(os(.045,.22,4),[o,1.8,a],1,[a*2.2,0,-o*2.2]),{color:Jo,glow:.25,sway:n}))}for(const s of[-1,1])t.push(ye(Me(os(.1,.46,5),[s*.55,1.2,0],1,[0,0,-s*(Math.PI/2-.55)]),{color:di(i,.7),sway:n}));for(const s of Uf)for(let r=0;r<s.n;r++){const o=r/s.n*Math.PI*2+s.off;t.push(ye(Me(new An(.1,0),[Math.cos(o)*s.radius,s.y,Math.sin(o)*s.radius],[.6,1.5,.6]),{color:e,glow:.8,orbit:s.orbit}))}return de(t,!1)}const Qo={grunt:{build:dy,height:.72,anim:[.04,.08,.05,0],stride:6,idle:1.5,glow:1,y:0},runner:{build:fy,height:.52,anim:[.03,.1,.04,0],stride:4.5,idle:1.5,glow:1,y:0},tank:{build:py,height:.8,anim:[.025,.06,.02,0],stride:6,idle:1,glow:1,y:0},boss:{build:my,height:2.05,anim:[.12,0,.03,1],stride:0,idle:2,glow:1.2,y:.12,cap:24,shards:Uf}};Qo.blob=Qo.grunt;const gy=`
attribute vec4 aRig;
attribute float aPhase;
uniform vec4 uAnim;
varying float vGlow;
varying float vPh;
mat2 orbitRot(float w, float ph) {
  float a = w * ph * 0.45;
  float c = cos(a), s = sin(a);
  return mat2(c, -s, s, c);
}
`,_y=`
#include <beginnormal_vertex>
if (aRig.w != 0.0) objectNormal.xz = orbitRot(aRig.w, aPhase) * objectNormal.xz;
`,vy=`
vec3 transformed = vec3( position );
float ph = aPhase;
float sw = abs(aRig.x);
float bobWave = mix(abs(sin(ph)), 0.5 + 0.5 * sin(ph), uAnim.w);
transformed.y += bobWave * uAnim.x * (1.0 - sw);
// limb stepping: swing fore/aft, lift on the forward stroke
float lp = ph + (aRig.x < 0.0 ? 3.14159265 : 0.0);
transformed.z += sin(lp) * sw * uAnim.y;
transformed.y += max(0.0, cos(lp)) * sw * uAnim.y * 0.7;
// jelly squash + waddle on the upper body
float sq = sin(ph * 2.0) * uAnim.z;
float sy = clamp(aRig.y, 0.0, 1.0);
transformed.y *= 1.0 + sq * sy;
transformed.xz *= 1.0 - sq * 0.5 * sy;
transformed.x += sin(ph) * uAnim.z * aRig.y * 0.6;
if (aRig.w != 0.0) transformed.xz = orbitRot(aRig.w, ph) * transformed.xz;
vGlow = aRig.z;
vPh = ph;
`,xy=`
varying float vGlow;
varying float vPh;
uniform float uGlow;
`,My=`
#include <emissivemap_fragment>
totalEmissiveRadiance += diffuseColor.rgb * vGlow * uGlow * (0.8 + 0.25 * sin(vPh * 1.7));
`;function yy(i){const t=new Qt({vertexColors:!0,roughness:.55,metalness:.05}),e={value:new xe(...i.anim)},n={value:i.glow};return t.onBeforeCompile=s=>{s.uniforms.uAnim=e,s.uniforms.uGlow=n,s.vertexShader=s.vertexShader.replace("#include <common>",`#include <common>
`+gy).replace("#include <beginnormal_vertex>",_y).replace("#include <begin_vertex>",vy),s.fragmentShader=s.fragmentShader.replace("#include <common>",`#include <common>
`+xy).replace("#include <emissivemap_fragment>",My)},t.customProgramCacheKey=()=>"enemyfleet-v1",t}class wy{constructor(t,e,n,s){F(this,"mesh");F(this,"recipe");F(this,"indexById",new Map);F(this,"freeList",[]);F(this,"phaseAttr");F(this,"lastX");F(this,"lastZ");F(this,"yaw");F(this,"speed");F(this,"hasYaw");F(this,"capacity");F(this,"glowMesh");F(this,"glowPer",0);F(this,"glowColor",new H);this.defId=t;const r=n.cap??s;this.capacity=r,this.recipe=n;const o=n.build(new H(e.color[0],e.color[1],e.color[2]));this.phaseAttr=new pn(new Float32Array(r),1),this.phaseAttr.setUsage(sn),o.setAttribute("aPhase",this.phaseAttr);const a=yy(n);this.mesh=new $n(o,a,r),this.mesh.instanceMatrix.setUsage(sn);const c=new Float32Array(r*3).fill(1);if(this.mesh.instanceColor=new pn(c,3),this.mesh.instanceColor.setUsage(sn),this.mesh.count=0,this.mesh.frustumCulled=!1,this.mesh.castShadow=!0,this.mesh.receiveShadow=!1,this.lastX=new Float32Array(r),this.lastZ=new Float32Array(r),this.yaw=new Float32Array(r),this.speed=new Float32Array(r),this.hasYaw=new Uint8Array(r),n.shards){let l=0;for(const g of n.shards)l+=g.n;this.glowPer=l+1,this.glowColor.setRGB(e.color[0],e.color[1],e.color[2]).lerp(new H(16743423),.6);const h=new gn(2,2);h.rotateX(-Math.PI/2);const f=new Re({map:Cf(),transparent:!0,depthWrite:!1,blending:Je,fog:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),u=r*this.glowPer,d=new $n(h,f,u);d.instanceMatrix.setUsage(sn),d.instanceColor=new pn(new Float32Array(u*3),3),d.instanceColor.setUsage(sn),d.count=0,d.frustumCulled=!1,d.castShadow=!1,d.receiveShadow=!1,d.renderOrder=3,this.glowMesh=d}}writeGlow(t,e,n,s,r){const o=this.glowMesh,a=this.recipe.shards;if(!o||!a)return;const c=this.glowPer,l=o.instanceMatrix.array,h=o.instanceColor.array,f=Math.cos(s),u=Math.sin(s),d=this.glowColor;let g=0;const _=(m,x,y,v)=>{const M=t*c+g++,S=M*16;l[S]=y,l[S+1]=0,l[S+2]=0,l[S+3]=0,l[S+4]=0,l[S+5]=1,l[S+6]=0,l[S+7]=0,l[S+8]=0,l[S+9]=0,l[S+10]=y,l[S+11]=0,l[S+12]=m,l[S+13]=.05,l[S+14]=x,l[S+15]=1,h[M*3]=d.r*v,h[M*3+1]=d.g*v,h[M*3+2]=d.b*v},p=.85+.15*Math.sin(r*1.3);_(e,n,1.15*p,.55);for(const m of a){const x=m.orbit*r*.45,y=Math.cos(x),v=Math.sin(x),M=1-Math.min(1,Math.max(0,(m.y-.75)/.8))*.45;for(let S=0;S<m.n;S++){const E=S/m.n*Math.PI*2+m.off,T=Math.cos(E)*m.radius,w=Math.sin(E)*m.radius,b=y*T+v*w,C=-v*T+y*w,L=e+f*b+u*C,D=n-u*b+f*C,k=.85+.15*Math.sin(r*2.1+g*1.7);_(L,D,.42*M*k,.95*M)}}o.count=Math.max(o.count,(t+1)*c),o.instanceMatrix.needsUpdate=!0,o.instanceColor.needsUpdate=!0}get ids(){return this.indexById.keys()}has(t){return this.indexById.has(t)}upsert(t,e,n,s,r,o,a){let c=this.indexById.get(t);if(c===void 0){if(c=this.freeList.length?this.freeList.pop():this.mesh.count,c>=this.capacity)return!1;this.indexById.set(t,c),this.mesh.count=Math.max(this.mesh.count,c+1),this.lastX[c]=e,this.lastZ[c]=n,this.yaw[c]=0,this.hasYaw[c]=0,this.speed[c]=1,this.phaseAttr.array[c]=t*.6180339887%1*Math.PI*2}const l=e-this.lastX[c],h=n-this.lastZ[c];this.lastX[c]=e,this.lastZ[c]=n;const f=Math.sqrt(l*l+h*h);if(f>1e-5&&s>1e-4){const S=Math.atan2(l,h);if(!this.hasYaw[c])this.yaw[c]=S,this.hasYaw[c]=1;else{let E=S-this.yaw[c];E=Math.atan2(Math.sin(E),Math.cos(E)),this.yaw[c]+=E*Math.min(1,s*12)}}if(s>1e-4){const S=Math.min(1.5,f/s/Math.max(.01,r));this.speed[c]+=(S-this.speed[c])*Math.min(1,s*8)}const u=this.recipe,d=this.speed[c];this.phaseAttr.array[c]+=f*u.stride+s*u.idle*(.4+.6*Math.min(1,d)),this.phaseAttr.needsUpdate=!0;const g=this.yaw[c],_=Math.cos(g),p=Math.sin(g),m=1+.12*a,x=1-.18*a,y=this.mesh.instanceMatrix.array,v=c*16;y[v]=_*m,y[v+1]=0,y[v+2]=-p*m,y[v+3]=0,y[v+4]=0,y[v+5]=x,y[v+6]=0,y[v+7]=0,y[v+8]=p*m,y[v+9]=0,y[v+10]=_*m,y[v+11]=0,y[v+12]=e,y[v+13]=u.y,y[v+14]=n,y[v+15]=1,this.mesh.instanceMatrix.needsUpdate=!0,this.glowMesh&&this.writeGlow(c,e,n,g,this.phaseAttr.array[c]);const M=this.mesh.instanceColor.array;return M[c*3]=o.r,M[c*3+1]=o.g,M[c*3+2]=o.b,this.mesh.instanceColor.needsUpdate=!0,!0}remove(t){const e=this.indexById.get(t);if(e===void 0)return;this.indexById.delete(t),this.freeList.push(e);const n=this.mesh.instanceMatrix.array,s=e*16;if(n[s]=0,n[s+1]=0,n[s+2]=0,n[s+4]=0,n[s+5]=0,n[s+6]=0,n[s+8]=0,n[s+9]=0,n[s+10]=0,this.mesh.instanceMatrix.needsUpdate=!0,this.glowMesh){const r=this.glowMesh,o=r.instanceMatrix.array;for(let a=0;a<this.glowPer;a++){const c=(e*this.glowPer+a)*16;o[c]=0,o[c+5]=0,o[c+10]=0}r.instanceMatrix.needsUpdate=!0}}clear(){this.indexById.clear(),this.freeList.length=0,this.mesh.count=0,this.mesh.instanceMatrix.needsUpdate=!0,this.glowMesh&&(this.glowMesh.count=0)}dispose(){this.mesh.geometry.dispose(),this.mesh.material.dispose(),this.mesh.dispose(),this.glowMesh&&(this.glowMesh.geometry.dispose(),this.glowMesh.material.dispose(),this.glowMesh.dispose())}}class Sy{constructor(t,e=1024){F(this,"meshes",[]);F(this,"batches",new Map);F(this,"idToBatch",new Map);F(this,"dt",0);for(const n of Object.values(t)){const s=Qo[n.meshRecipe]??Qo.grunt,r=new wy(n.id,n,s,e);this.batches.set(n.id,r),this.meshes.push(r.mesh),r.glowMesh&&this.meshes.push(r.glowMesh)}}update(t){this.dt=t}setShadows(t){for(const e of this.batches.values())e.mesh.castShadow=t}hpBarY(t){const e=this.batches.get(t);return(e?e.recipe.height+e.recipe.y:.7)+.12}upsert(t,e,n,s,r,o=0){const a=this.batches.get(e.id);a&&a.upsert(t,n,s,this.dt,e.speed,r,o)&&this.idToBatch.set(t,a)}syncActive(t){for(const[e,n]of this.idToBatch)t.has(e)||(n.remove(e),this.idToBatch.delete(e))}clear(){for(const t of this.batches.values())t.clear();this.idToBatch.clear()}dispose(){for(const t of this.batches.values())t.dispose();this.batches.clear(),this.idToBatch.clear(),this.meshes.length=0}}const by=new oe,Wu=new En,Xu=new Cn,Yu=new I,cc=new I;function Ae(i,t=[0,0,0],e=1,n=[0,0,0]){return Xu.set(n[0],n[1],n[2]),Wu.setFromEuler(Xu),typeof e=="number"?cc.set(e,e,e):cc.set(e[0],e[1],e[2]),Yu.set(t[0],t[1],t[2]),i.applyMatrix4(by.compose(Yu,Wu,cc)),i}function Ce(i,t,e=0){const n=i.index?i.toNonIndexed():i;n.getAttribute("uv")&&n.deleteAttribute("uv");const r=n.getAttribute("position").count,o=new Float32Array(r*3),a=new Float32Array(r);for(let c=0;c<r;c++)o[c*3]=t.r,o[c*3+1]=t.g,o[c*3+2]=t.b,a[c]=e;return n.setAttribute("color",new Le(o,3)),n.setAttribute("aGlow",new Le(a,1)),n}const br=(i,t=8,e=6)=>new mi(i,t,e),ri=(i,t,e,n=6)=>new me(i,t,e,n),Ji=(i,t,e)=>new Kt(i,t,e),Nf=(i,t,e=5)=>new De(i,t,e),as=i=>new H(i),Bs=(i,t)=>i.clone().multiplyScalar(t),Ey=as(14262374),Os=as(7041144),Ff=as(3817290),lc=as(6046503);function Ty(i){const t=[],e=Bs(i,.95);for(const s of[-1,1])t.push(Ce(Ae(Ji(.09,.07,.14),[s*.07,.035,.02]),lc)),t.push(Ce(Ae(ri(.045,.05,.16),[s*.07,.14,0]),Bs(i,.5)));t.push(Ce(Ae(ri(.13,.16,.3,7),[0,.36,0]),e)),t.push(Ce(Ae(ri(.165,.165,.045,7),[0,.24,0]),lc)),t.push(Ce(Ae(Ji(.07,.24,.02),[0,.36,.15]),Bs(i,.6)));for(const s of[-1,1])t.push(Ce(Ae(br(.07,6,5),[s*.16,.5,0],[1.2,.8,1]),Os));t.push(Ce(Ae(br(.095,8,6),[0,.6,0]),Ey)),t.push(Ce(Ae(br(.105,8,6),[0,.63,0],[1,.75,1]),Os)),t.push(Ce(Ae(Ji(.11,.025,.03),[0,.6,.085]),as(8308991),1.4));const n=ri(.16,.16,.03,10);return n.rotateX(Math.PI/2),t.push(Ce(Ae(n,[-.19,.38,.1]),Bs(i,.75))),t.push(Ce(Ae(br(.045,6,5),[-.19,.38,.125]),Os)),t.push(Ce(Ae(new on(.16,.016,4,12),[-.19,.38,.1]),Ff)),t.push(Ce(Ae(ri(.013,.013,.72,4),[.19,.42,.04],1,[.12,0,0]),lc)),t.push(Ce(Ae(Nf(.03,.1,4),[.19,.8,.085]),Os)),de(t,!1)}function Ay(i){const t=[],e=Bs(i,.4);for(const n of[-1,1])t.push(Ce(Ae(Ji(.08,.06,.13),[n*.06,.03,.02]),Ff)),t.push(Ce(Ae(ri(.04,.045,.18),[n*.06,.14,0]),e));t.push(Ce(Ae(ri(.1,.13,.32,7),[0,.38,0],[.9,1,.75]),e)),t.push(Ce(Ae(ri(.125,.13,.035,7),[0,.3,0]),Bs(i,.65))),t.push(Ce(Ae(new on(.095,.032,5,10),[0,.55,0],[1,.7,1],[Math.PI/2,0,0]),i)),t.push(Ce(Ae(Ji(.05,.14,.02),[.05,.47,-.09],1,[.25,0,.1]),i)),t.push(Ce(Ae(br(.085,8,6),[0,.64,0]),as(2762032))),t.push(Ce(Ae(Ji(.1,.02,.025),[0,.645,.075]),as(16726830),1.5));for(const n of[-1,1]){t.push(Ce(Ae(ri(.03,.035,.16),[n*.15,.42,.03],1,[.3,0,-n*.5]),e));const s=Ji(.02,.24,.008);t.push(Ce(Ae(s,[n*.21,.42,.14],1,[-.9,0,-n*.35]),Os)),t.push(Ce(Ae(Nf(.018,.05,4),[n*.235,.5,.185],1,[-.9,0,-n*.35]),Os))}return de(t,!1)}const qu={guardNpc:{build:Ty,height:.82,bob:.02,swing:.16,idle:2.2,glow:1.1},raiderNpc:{build:Ay,height:.76,bob:.025,swing:.2,idle:2.6,glow:1.1}},Cy=`
attribute vec4 aState;
attribute float aGlow;
uniform float uBob;
uniform float uSwing;
varying float vGlow;
`,Ry=`
vec3 transformed = vec3( position );
float ph = aState.x;
float swing = aState.y;
float die = aState.z;
float spawn = aState.w;
// idle breathing bob (upper body only)
float ramp = clamp(position.y * 1.6, 0.0, 1.0);
transformed.y += sin(ph) * uBob * ramp;
// attack lunge: one-shot forward thrust
float s = sin(swing * 3.14159265);
transformed.z += s * uSwing;
transformed.y -= s * 0.03;
// death: fall backward around the feet + sink into the ground
float ang = die * 1.45;
float ca = cos(ang), sa = sin(ang);
float py = transformed.y, pz = transformed.z;
transformed.y = py * ca + pz * sa;
transformed.z = -py * sa + pz * ca;
transformed.y -= die * 0.18;
// spawn / revive: scale in from the feet
transformed *= spawn;
vGlow = aGlow;
`,Py=`
varying float vGlow;
uniform float uGlow;
`,Iy=`
#include <emissivemap_fragment>
totalEmissiveRadiance += diffuseColor.rgb * vGlow * uGlow;
`;function Ly(i){const t=new Qt({vertexColors:!0,roughness:.55,metalness:.08}),e={value:i.bob},n={value:i.swing},s={value:i.glow};return t.onBeforeCompile=r=>{r.uniforms.uBob=e,r.uniforms.uSwing=n,r.uniforms.uGlow=s,r.vertexShader=r.vertexShader.replace("#include <common>",`#include <common>
`+Cy).replace("#include <begin_vertex>",Ry),r.fragmentShader=r.fragmentShader.replace("#include <common>",`#include <common>
`+Py).replace("#include <emissivemap_fragment>",Iy)},t.customProgramCacheKey=()=>"allyfleet-v1",t}const Dy=.45,Uy=.2,Ny=.3;class Fy{constructor(t,e,n,s){F(this,"mesh");F(this,"recipe");F(this,"indexById",new Map);F(this,"freeList",[]);F(this,"stateAttr");F(this,"phase");F(this,"swing");F(this,"die");F(this,"spawn");F(this,"dyingById",new Map);F(this,"dyingSlots",[]);F(this,"yaw");F(this,"lastX");F(this,"lastZ");F(this,"capacity");this.recipe=n,this.capacity=s;const r=n.build(new H(e.color[0],e.color[1],e.color[2]));this.stateAttr=new pn(new Float32Array(s*4),4),this.stateAttr.setUsage(sn),r.setAttribute("aState",this.stateAttr);const o=Ly(n);this.mesh=new $n(r,o,s),this.mesh.instanceMatrix.setUsage(sn),this.mesh.instanceColor=new pn(new Float32Array(s*3).fill(1),3),this.mesh.instanceColor.setUsage(sn),this.mesh.count=0,this.mesh.frustumCulled=!1,this.mesh.castShadow=!0,this.mesh.receiveShadow=!1,this.phase=new Float32Array(s),this.swing=new Float32Array(s),this.die=new Float32Array(s),this.spawn=new Float32Array(s),this.yaw=new Float32Array(s),this.lastX=new Float32Array(s),this.lastZ=new Float32Array(s)}hpBarY(){return this.recipe.height+.1}writeMatrix(t,e,n){const s=this.yaw[t],r=Math.cos(s),o=Math.sin(s),a=this.mesh.instanceMatrix.array,c=t*16;a[c]=r,a[c+1]=0,a[c+2]=-o,a[c+3]=0,a[c+4]=0,a[c+5]=1,a[c+6]=0,a[c+7]=0,a[c+8]=o,a[c+9]=0,a[c+10]=r,a[c+11]=0,a[c+12]=e,a[c+13]=0,a[c+14]=n,a[c+15]=1,this.mesh.instanceMatrix.needsUpdate=!0}writeState(t){const e=this.stateAttr.array;e[t*4]=this.phase[t],e[t*4+1]=this.swing[t],e[t*4+2]=this.die[t],e[t*4+3]=this.spawn[t],this.stateAttr.needsUpdate=!0}writeColor(t,e,n,s){const r=this.mesh.instanceColor.array;r[t*3]=e,r[t*3+1]=n,r[t*3+2]=s,this.mesh.instanceColor.needsUpdate=!0}upsert(t,e,n,s,r,o,a){let c=this.indexById.get(t);if(c===void 0){const d=this.dyingById.get(t);if(d!==void 0)c=d,this.dyingById.delete(t),this.dyingSlots=this.dyingSlots.filter(g=>g!==c),this.die[c]=0;else{if(c=this.freeList.length?this.freeList.pop():this.mesh.count,c>=this.capacity)return;this.indexById.set(t,c),this.mesh.count=Math.max(this.mesh.count,c+1),this.phase[c]=t*.6180339887%1*Math.PI*2}this.spawn[c]=.001,this.yaw[c]=Math.atan2(s,r),this.lastX[c]=e,this.lastZ[c]=n}const l=this.lastX[c]+(e-this.lastX[c])*Math.min(1,o*14),h=this.lastZ[c]+(n-this.lastZ[c])*Math.min(1,o*14);this.lastX[c]=e,this.lastZ[c]=n;let u=Math.atan2(s,r)-this.yaw[c];u=Math.atan2(Math.sin(u),Math.cos(u)),this.yaw[c]+=u*Math.min(1,o*10),this.phase[c]+=o*this.recipe.idle,this.swing[c]=Math.max(0,this.swing[c]-o/Ny),this.spawn[c]=Math.min(1,this.spawn[c]+o/Uy),this.writeMatrix(c,l,h),this.writeState(c),this.writeColor(c,a.r,a.g,a.b)}attack(t){const e=this.indexById.get(t);e!==void 0&&(this.swing[e]=1,this.writeState(e))}markDead(t){const e=this.indexById.get(t);e!==void 0&&(this.indexById.delete(t),this.dyingById.set(t,e),this.dyingSlots.push(e),this.die[e]=.001,this.writeState(e))}update(t){for(let e=this.dyingSlots.length-1;e>=0;e--){const n=this.dyingSlots[e];this.die[n]=Math.min(1,this.die[n]+t/Dy),this.writeState(n);const s=.5-this.die[n]*.25;if(this.writeColor(n,s,s,s*1.05),this.die[n]>=1){this.dyingSlots.splice(e,1);for(const[a,c]of this.dyingById)c===n&&this.dyingById.delete(a);const r=this.mesh.instanceMatrix.array,o=n*16;r[o]=0,r[o+1]=0,r[o+2]=0,r[o+4]=0,r[o+5]=0,r[o+6]=0,r[o+8]=0,r[o+9]=0,r[o+10]=0,this.mesh.instanceMatrix.needsUpdate=!0,this.freeList.push(n)}}}syncActive(t){for(const[e,n]of this.indexById)if(!t.has(e)){this.indexById.delete(e),this.freeList.push(n);const s=this.mesh.instanceMatrix.array,r=n*16;s[r]=0,s[r+1]=0,s[r+2]=0,s[r+4]=0,s[r+5]=0,s[r+6]=0,s[r+8]=0,s[r+9]=0,s[r+10]=0,this.mesh.instanceMatrix.needsUpdate=!0}}clear(){this.indexById.clear(),this.dyingById.clear(),this.dyingSlots.length=0,this.freeList.length=0,this.mesh.count=0,this.mesh.instanceMatrix.needsUpdate=!0}}class By{constructor(t,e=64){F(this,"meshes",[]);F(this,"batches",new Map);F(this,"idToBatch",new Map);for(const n of Object.values(t)){const s=qu[n.meshRecipe]??qu.guardNpc,r=new Fy(n.id,n,s,e);this.batches.set(n.id,r),this.meshes.push(r.mesh)}}hpBarY(t){const e=this.batches.get(t);return e?e.hpBarY():.8}upsert(t,e,n,s,r,o,a,c){const l=this.batches.get(e);l&&(l.upsert(t,n,s,r,o,a,c),this.idToBatch.set(t,l))}attack(t){const e=this.idToBatch.get(t);e==null||e.attack(t)}markDead(t){const e=this.idToBatch.get(t);e&&(e.markDead(t),this.idToBatch.delete(t))}update(t){for(const e of this.batches.values())e.update(t)}syncActive(t){for(const[e,n]of this.idToBatch)t.has(e)||n.syncActive(t);for(const[e]of this.idToBatch)t.has(e)||this.idToBatch.delete(e)}clear(){for(const t of this.batches.values())t.clear();this.idToBatch.clear()}}const ni=Math.PI*2,Wt=(i,t)=>i+Math.random()*(t-i),$u=[1,.95,.75],Zu=[1,.78,.32],ju=[.75,.14,.02],Oy=[1,.7,.2],zy=[.6,.08,0],ky=[1,.9,.55],Hy=[.9,.3,.05],Ku=[.8,.97,1],Ju=[.15,.45,.95],Gy=[.35,.65,.85],Qu=[.55,.55,.6],td=[.3,.3,.34],Vy=[.8,.68,.5],Wy=[1,.85,.9],ed=[1,.2,.3],Xy=[1,.82,.3],Yy=[.9,.95,1];function Ls(i,t,e,n){const s=i+Wt(-n,n),r=t+Wt(-n,n)*.7,o=e+Wt(-n,n),a=Math.hypot(s,r,o)||1;return[s/a,r/a,o/a]}class qy{constructor(t){this.fx=t}fire(t){switch(t.recipe){case"cannon":return this.cannon(t);case"sniper":return this.sniper(t);case"bomber":return this.bomber(t);case"frost":return this.frost(t)}}accent(t,e){if(t.tier<=0)return;const n=t.tier===1?Xy:Yy;for(let s=0;s<e*t.tier;s++){const r=Ls(t.dx,t.dy,t.dz,.45),o=Wt(4,8);this.fx.emitGlow({x:t.mx,y:t.my,z:t.mz,vx:r[0]*o,vy:r[1]*o,vz:r[2]*o,life:Wt(.2,.4),size:.1,size1:.03,c0:n,c1:$y(n,.35),drag:.9,gravity:-6,stretch:.7,fadePow:1})}}cannon(t){const e=this.fx,n=1+t.tier*.15;e.emitGlow({x:t.mx,y:t.my,z:t.mz,life:.1,size:.5*n,size1:.95*n,c0:$u,c1:[1,.5,.12],fadePow:1.6});for(let s=0;s<6;s++){const r=Ls(t.dx,t.dy,t.dz,.35),o=Wt(2.5,5.5);e.emitGlow({x:t.mx+t.dx*.05,y:t.my,z:t.mz+t.dz*.05,vx:r[0]*o,vy:r[1]*o,vz:r[2]*o,life:Wt(.14,.26),size:.2*n,size1:.5*n,c0:Zu,c1:ju,drag:3,fadePow:1.4,rot:Wt(0,ni),spin:Wt(-3,3)})}for(let s=0;s<10;s++){const r=Ls(t.dx,t.dy,t.dz,.3),o=Wt(5,9);e.emitGlow({x:t.mx,y:t.my,z:t.mz,vx:r[0]*o,vy:r[1]*o,vz:r[2]*o,life:Wt(.18,.34),size:.1,size1:.03,c0:ky,c1:Hy,drag:.8,gravity:-7,stretch:.7,fadePow:1})}for(let s=0;s<5;s++){const r=Wt(1.2,2.6);e.emitSmoke({x:t.mx,y:t.my,z:t.mz,vx:t.dx*r+Wt(-.2,.2),vy:t.dy*r+Wt(.2,.5),vz:t.dz*r+Wt(-.2,.2),life:Wt(.9,1.4),size:.16*n,size1:Wt(.5,.8)*n,c0:Qu,c1:td,drag:1.4,gain:.6,fadeIn:.05,fadePow:1.2,rot:Wt(0,ni),spin:Wt(-1,1)})}e.ring(t.mx+t.dx*.2,.09,t.mz+t.dz*.2,.5*n,.22,.95,.8,.55),this.accent(t,3)}sniper(t){const e=this.fx,n=1+t.tier*.15;for(let s=0;s<9;s++){const r=.2+s*.38,o=t.mx+t.dx*r,a=t.my+t.dy*r,c=t.mz+t.dz*r,l=1-s*.07;e.emitGlow({x:o,y:a,z:c,life:.07+s*.004,size:.22*n*l,c0:[1,.3,.38],gain:1,fadePow:1}),e.emitGlow({x:o,y:a,z:c,life:.055,size:.1*n*l,c0:[1,.92,.92],gain:1,fadePow:1})}e.emitGlow({x:t.mx,y:t.my,z:t.mz,life:.12,size:.4*n,size1:.85*n,c0:Wy,c1:ed,fadePow:1.5});for(let s=0;s<5;s++){const r=Wt(1.5,3);e.emitGlow({x:t.mx-t.dx*.5,y:t.my+.05,z:t.mz-t.dz*.5,vx:-t.dx*r+Wt(-.6,.6),vy:Wt(.8,2),vz:-t.dz*r+Wt(-.6,.6),life:Wt(.2,.4),size:.08,size1:.02,c0:[1,.6,.65],c1:ed,drag:1,gravity:-6,stretch:.6,fadePow:1})}e.emitSmoke({x:t.mx,y:t.my,z:t.mz,vx:t.dx*.8,vy:.4,vz:t.dz*.8,life:.7,size:.1,size1:.3,c0:[.5,.5,.55],gain:.35,drag:1.2,fadePow:1,rot:Wt(0,ni)}),e.ring(t.mx+t.dx*.3,.09,t.mz+t.dz*.3,.32*n,.16,1,.3,.4),this.accent(t,2)}bomber(t){const e=this.fx,n=1+t.tier*.15;e.emitGlow({x:t.mx,y:t.my,z:t.mz,life:.14,size:.8*n,size1:1.5*n,c0:$u,c1:[1,.5,.12],fadePow:1.6});for(let s=0;s<8;s++){const r=Ls(t.dx,t.dy,t.dz,.3),o=Wt(2.5,5);e.emitGlow({x:t.mx,y:t.my,z:t.mz,vx:r[0]*o,vy:r[1]*o,vz:r[2]*o,life:Wt(.22,.4),size:.25*n,size1:.75*n,c0:Zu,c1:ju,drag:2.2,fadePow:1.4,rot:Wt(0,ni),spin:Wt(-2,2)})}for(let s=0;s<7;s++){const r=Wt(1.2,2.6);e.emitSmoke({x:t.mx,y:t.my,z:t.mz,vx:t.dx*r+Wt(-.2,.2),vy:t.dy*r+.5,vz:t.dz*r+Wt(-.2,.2),life:Wt(1.3,2),size:.25*n,size1:Wt(.8,1.1)*n,c0:Qu,c1:td,drag:1.1,gain:.7,fadeIn:.06,fadePow:1.2,rot:Wt(0,ni),spin:Wt(-.8,.8)})}for(let s=0;s<12;s++){const r=Ls(t.dx,t.dy,t.dz,.5),o=Wt(3,7);e.emitGlow({x:t.mx,y:t.my,z:t.mz,vx:r[0]*o,vy:r[1]*o,vz:r[2]*o,life:Wt(.5,.9),size:.11,size1:.03,c0:Oy,c1:zy,drag:.7,gravity:-6,stretch:.6,fadePow:1.2})}for(let s=0;s<8;s++){const r=s/8*ni+Wt(-.2,.2),o=Wt(.9,1.6);e.emitGlow({x:t.bx+Math.cos(r)*.45,y:.12,z:t.bz+Math.sin(r)*.45,vx:Math.cos(r)*o,vy:.2,vz:Math.sin(r)*o,life:Wt(.5,.8),size:.3,size1:.75,c0:Vy,c1:[.4,.34,.25],drag:2.4,gain:.35,fadePow:1.2,rot:Wt(0,ni),spin:Wt(-1,1)})}e.ring(t.bx,.09,t.bz,.95*n,.3,1,.7,.3),this.accent(t,3)}frost(t){const e=this.fx,n=1+t.tier*.15;e.emitGlow({x:t.mx,y:t.my,z:t.mz,life:.13,size:.45*n,size1:.95*n,c0:Ku,c1:[.3,.7,1],fadePow:1.6});for(let s=0;s<9;s++){const r=Ls(t.dx,t.dy,t.dz,.5),o=Wt(5,8);e.emitGlow({x:t.mx,y:t.my,z:t.mz,vx:r[0]*o,vy:r[1]*o,vz:r[2]*o,life:Wt(.25,.4),size:.12,size1:.04,c0:Ku,c1:Ju,drag:1.2,gravity:-2,stretch:.7,fadePow:1.2})}for(let s=0;s<8;s++){const r=Wt(0,ni);e.emitGlow({x:t.mx+Math.cos(r)*Wt(.05,.25),y:t.my+Wt(-.15,.2),z:t.mz+Math.sin(r)*Wt(.05,.25),vx:Math.cos(r)*.4,vy:Wt(.2,.6),vz:Math.sin(r)*.4,life:Wt(.8,1.2),size:.08,size1:.01,c0:[.9,1,1],c1:Ju,drag:.6,fadeIn:.04,fadePow:1})}for(let s=0;s<3;s++)e.emitGlow({x:t.mx+Wt(-.1,.1),y:t.my-.1,z:t.mz+Wt(-.1,.1),vy:.3,life:.6,size:.4,size1:.9,c0:Gy,gain:.3,drag:1.5,rot:Wt(0,ni),spin:Wt(-.5,.5),fadeIn:.04});e.ring(t.bx,.09,t.bz,.7*n,.3,.5,.9,1),this.accent(t,2)}}function $y(i,t){return[i[0]*t,i[1]*t,i[2]*t]}function Zy(i,t){const{world:e}=i,{Position:n,Enemy:s,Projectile:r,Tower:o,Movable:a,Dead:c,Status:l,Health:h,Velocity:f,Building:u,Npc:d}=i.comps,g=[];for(const v of e.query(s,a,n)){if(v.has(c))continue;const M=v.get(n),S=v.get(h),E=v.has(l)?v.get(l):null;g.push({id:v.id,defId:v.get(s).defId,x:M.x,z:M.z??M.y,hp:S.current,hpMax:S.max,status:E?{kind:E.kind,factor:E.factor,damagePerSecond:E.damagePerSecond}:null,hitSeq:v.get(s).hitSeq,hitElement:v.get(s).hitElement,hitCrit:v.get(s).hitCrit})}const _=[];for(const v of e.query(r,a,n)){const M=v.get(n),S=v.get(f),E=v.get(r);_.push({id:v.id,x:M.x,z:M.z??M.y,dx:S.dx,dy:S.dy,visual:E.visual,radius:E.radius})}const p=[];for(const v of e.query(o,n)){const M=v.get(o),S=v.get(n);let E=null,T=null;if(M.targetId!=null){const w=e.getEntity(M.targetId);if(w&&w.has(n)&&!w.has(c)){const b=w.get(n);E=b.x,T=b.z??b.y}}p.push({id:v.id,defId:M.defId,x:S.x,z:S.z??S.y,tier:M.tier,recoil:M.recoil,targetX:E,targetZ:T})}const m=[],x=[];for(const v of e.query(u,n)){if(v.has(c))continue;const M=v.get(u),S=v.get(n);let E=null,T=null,w=0,b=1;if(M.blockerTileIdx!=null){E=t.tileCenterX[M.blockerTileIdx],T=t.tileCenterY[M.blockerTileIdx];const q=E-S.x,z=T-S.y,B=Math.hypot(q,z);B>1e-4&&(w=q/B,b=z/B)}else{const q=Math.floor(S.x),z=Math.floor(S.y),B=[[q,z-1],[q+1,z],[q,z+1],[q-1,z]];for(const[O,J]of B){if(O<0||J<0||O>=t.map.width||J>=t.map.height||t.map.tiles[J*t.map.width+O]!==1)continue;const N=t.tileCenterX[J*t.map.width+O]-S.x,it=t.tileCenterY[J*t.map.width+O]-S.y,ct=Math.hypot(N,it);ct>1e-4&&(w=N/ct,b=it/ct);break}}const C=Xs(M.defId,M.tier);let L=0,D=!1;const k=M.npcIds.length;for(let q=0;q<k;q++){const z=e.getEntity(M.npcIds[q]);if(!z||z.has(c)||!z.has(d))continue;const B=z.get(d),O=z.get(n),J=z.get(h);L++,B.engaged>0&&(D=!0),x.push({id:z.id,defId:B.defId,x:O.x,z:O.z??O.y,hp:J.current,hpMax:J.max,facingX:B.facingX,facingZ:B.facingY,attacking:B.attackTimer>C.attackCooldown-.15,slotIndex:q,slotCount:k,blockerX:E,blockerZ:T})}m.push({id:v.id,defId:M.defId,x:S.x,z:S.y??S.z,tier:M.tier,blockerX:E,blockerZ:T,facingX:w,facingZ:b,npcAlive:L,npcMax:Li(M.defId,M.tier).garrisonSize,engagedAny:D})}const y=t.deathEvents.splice(0,t.deathEvents.length);return{generation:e.generation,enemies:g,projectiles:_,towers:p,buildings:m,npcs:x,deaths:y}}const Ne=Object.freeze({NORMAL:0,CRIT:1,FIRE:2,POISON:3,FROST:4}),nd={[Ne.NORMAL]:{color:new H(16777215),scale:.45,duration:.75,floatHeight:1.4,exclamation:!1},[Ne.CRIT]:{color:new H(16758531),scale:.72,duration:.95,floatHeight:1.9,exclamation:!0},[Ne.FIRE]:{color:new H(16722448),scale:.5,duration:.8,floatHeight:1.5,exclamation:!1},[Ne.POISON]:{color:new H(7397376),scale:.42,duration:.85,floatHeight:1.2,exclamation:!1},[Ne.FROST]:{color:new H(7328511),scale:.5,duration:.8,floatHeight:1.5,exclamation:!1}},cl=["0","1","2","3","4","5","6","7","8","9","!","-"],Hi=cl.length,Ds=64,jy=10;class Ky{constructor(t,e=600){F(this,"maxDigits");F(this,"cursor",0);F(this,"elapsedTime",0);F(this,"_digitScratch",new Uint8Array(Hi));F(this,"origins");F(this,"metas");F(this,"styles");F(this,"floats");F(this,"attrOrigin");F(this,"attrMeta");F(this,"attrStyle");F(this,"attrFloat");F(this,"geometry");F(this,"material");F(this,"atlasTexture");F(this,"mesh");F(this,"scene");this.scene=t,this.maxDigits=e,this.origins=new Float32Array(e*3),this.metas=new Float32Array(e*4),this.styles=new Float32Array(e*4),this.floats=new Float32Array(e),this.atlasTexture=this._createFontAtlas();const n=new gn(1,1);this.geometry=new Gv,this.geometry.index=n.index,this.geometry.setAttribute("position",n.attributes.position),this.geometry.setAttribute("uv",n.attributes.uv),this.geometry.instanceCount=e,n.dispose(),this.attrOrigin=new pn(this.origins,3),this.attrMeta=new pn(this.metas,4),this.attrStyle=new pn(this.styles,4),this.attrFloat=new pn(this.floats,1),this.attrOrigin.setUsage(sn),this.attrMeta.setUsage(sn),this.attrStyle.setUsage(sn),this.attrFloat.setUsage(sn),this.geometry.setAttribute("aOrigin",this.attrOrigin),this.geometry.setAttribute("aMeta",this.attrMeta),this.geometry.setAttribute("aStyle",this.attrStyle),this.geometry.setAttribute("aFloat",this.attrFloat),this.material=new Qe({uniforms:{uTime:{value:0},uAtlas:{value:this.atlasTexture}},vertexShader:`
        attribute vec3 aOrigin;
        attribute vec4 aMeta;
        attribute vec4 aStyle;
        attribute float aFloat;

        uniform float uTime;

        varying vec2 vUv;
        varying float vGlyphIndex;
        varying vec3 vColor;
        varying float vAlpha;

        void main() {
          float age = uTime - aMeta.x;
          float duration = aMeta.y;

          // Inaktive oder abgelaufene Ziffern außerhalb des Clip-Spaces verwerfen.
          if (duration <= 0.0 || age < 0.0 || age >= duration) {
            gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
            return;
          }

          float t = age / duration;

          // Pop-In Scale mit leichtem Overshoot, dann Ease-Out auf 1.0.
          float popIn = mix(0.4, 1.25, smoothstep(0.0, 0.14, t));
          float settle = mix(popIn, 1.0, smoothstep(0.14, 0.32, t));
          float currentScale = aStyle.a * settle;

          // Sanfte Aufwärtsbewegung (Ease-Out).
          float yOffset = (1.0 - pow(1.0 - t, 3.0)) * aFloat;

          // View-Space Billboarding: richtet jede Ziffer zur Kamera aus.
          // (Konstante Bildschirmgröße bei starkem Zoom, falls je nötig:
          //  currentScale *= -mvCenter.z * 0.08;)
          vec4 mvCenter = modelViewMatrix * vec4(aOrigin, 1.0);
          mvCenter.y += yOffset;
          mvCenter.xy += vec2(position.x + aMeta.w * 0.58, position.y) * currentScale;

          gl_Position = projectionMatrix * mvCenter;

          vUv = uv;
          vGlyphIndex = aMeta.z;
          vColor = aStyle.rgb;
          vAlpha = 1.0 - smoothstep(0.55, 1.0, t);
        }
      `,fragmentShader:`
        uniform sampler2D uAtlas;

        varying vec2 vUv;
        varying float vGlyphIndex;
        varying vec3 vColor;
        varying float vAlpha;

        void main() {
          // Inset PRO Glyphenzelle (nicht über den ganzen Atlas), sonst
          // clippst du bei LinearFilter die Außenkanten von "0" und "-".
          float cellWidth = 1.0 / ${Hi.toFixed(1)};
          float halfTexel = 0.5 / ${(Hi*Ds).toFixed(1)};
          float u = vGlyphIndex * cellWidth + clamp(vUv.x * cellWidth, halfTexel, cellWidth - halfTexel);
          vec4 tex = texture2D(uAtlas, vec2(u, vUv.y));

          if (tex.a < 0.05 || vAlpha <= 0.01) discard;

          // Weiße Füllung wird eingefärbt, schwarze Outline bleibt schwarz.
          gl_FragColor = vec4(vColor * tex.rgb, tex.a * vAlpha);
        }
      `,transparent:!0,depthWrite:!1,depthTest:!1}),this.mesh=new Lt(this.geometry,this.material),this.mesh.frustumCulled=!1,this.mesh.renderOrder=999,this.mesh.castShadow=!1,this.mesh.receiveShadow=!1,t.add(this.mesh)}spawn(t,e,n,s,r=Ne.NORMAL){if(!(s>0))return;const o=nd[r]??nd[Ne.NORMAL],a=Math.max(1,Math.round(s)),c=this._decomposeNumber(a,o.exclamation),l=t+(Math.random()-.5)*.55,h=n+(Math.random()-.5)*.55,f=(c-1)*.5;for(let u=0;u<c;u++){const d=this.cursor;this.cursor=(this.cursor+1)%this.maxDigits;const g=d*3,_=d*4;this.origins[g]=l,this.origins[g+1]=e,this.origins[g+2]=h,this.metas[_]=this.elapsedTime,this.metas[_+1]=o.duration,this.metas[_+2]=this._digitScratch[u],this.metas[_+3]=u-f,this.styles[_]=o.color.r,this.styles[_+1]=o.color.g,this.styles[_+2]=o.color.b,this.styles[_+3]=o.scale,this.floats[d]=o.floatHeight}this.attrOrigin.needsUpdate=!0,this.attrMeta.needsUpdate=!0,this.attrStyle.needsUpdate=!0,this.attrFloat.needsUpdate=!0}update(t){this.elapsedTime+=Math.min(t,.1),this.material.uniforms.uTime.value=this.elapsedTime}reset(){this.metas.fill(0),this.cursor=0,this.attrMeta.needsUpdate=!0}dispose(){this.scene.remove(this.mesh),this.geometry.dispose(),this.material.dispose(),this.atlasTexture.dispose()}_decomposeNumber(t,e){let n=0,s=Math.abs(t);do this._digitScratch[n++]=s%10,s=s/10|0;while(s>0&&n<jy);t<0&&n<Hi&&(this._digitScratch[n++]=11);for(let r=0,o=n-1;r<o;r++,o--){const a=this._digitScratch[r];this._digitScratch[r]=this._digitScratch[o],this._digitScratch[o]=a}return e&&n<Hi&&(this._digitScratch[n++]=10),n}_createFontAtlas(){const t=document.createElement("canvas");t.width=Ds*Hi,t.height=Ds;const e=t.getContext("2d");e.font="900 46px system-ui, -apple-system, sans-serif",e.textAlign="center",e.textBaseline="middle",e.lineJoin="round";for(let s=0;s<Hi;s++){const r=s*Ds+Ds*.5,o=Ds*.52;e.lineWidth=7,e.strokeStyle="#000000",e.strokeText(cl[s],r,o),e.fillStyle="#ffffff",e.fillText(cl[s],r,o)}const n=new oa(t);return n.minFilter=Ln,n.magFilter=Ln,n.generateMipmaps=!1,n}}const Yi=class Yi{constructor(t,e,n,s,r){F(this,"fleet");F(this,"allyFleet");F(this,"buildings",new Map);F(this,"blockerDecals");F(this,"activeDecalIds",new Set);F(this,"activeBuildingIds",new Map);F(this,"activeNpcIds",new Set);F(this,"barIds",new Set);F(this,"hpBg");F(this,"hpFg");F(this,"projectiles");F(this,"bombs");F(this,"tracers");F(this,"frostBolts");F(this,"towers",new Map);F(this,"sharedTowerMaterial");F(this,"buildingBaseMats",new Map);F(this,"waveTime",{value:0});F(this,"frostMaterial");F(this,"tierGoldMaterial");F(this,"tierRadiantMaterial");F(this,"glowMaterial");F(this,"towerMetalMaterial");F(this,"towerLitMaterial");F(this,"tmpQuatId",new En);F(this,"tmpColor",new H);F(this,"tmpMat4",new oe);F(this,"tmpQuat",new En);F(this,"tmpScale",new I);F(this,"tmpVec",new I);F(this,"tmpVec2",new I);F(this,"tmpVec3",new I);F(this,"UP_Y",new I(0,1,0));F(this,"hpStops",[[1,new H(3858015)],[.6,new H(16436245)],[.3,new H(16486972)],[0,new H(15680580)]]);F(this,"WHITE",new H(1,1,1));F(this,"EMPTY_IDS",new Set);F(this,"towerYaw",new Map);F(this,"towerHoldYaw",new Map);F(this,"towerIdleT",new Map);F(this,"prevRecoil",new Map);F(this,"shotFx");F(this,"activeTowerEnts",new Set);F(this,"activeEnemyIds",new Set);F(this,"activeProjIds",new Set);F(this,"activeTowerIds",new Map);F(this,"prevEnemyMeta",new Map);F(this,"prevEnemyHealth",new Map);F(this,"prevEnemyHitSeq",new Map);F(this,"popups");F(this,"dotAcc",new Map);F(this,"prevProjMeta",new Map);F(this,"enemyFlash",new Map);F(this,"prevNpcAttacking",new Map);F(this,"prevNpcHealth",new Map);F(this,"prevNpcMeta",new Map);F(this,"npcFlash",new Map);F(this,"npcSeen",new Set);F(this,"simTime",0);F(this,"lastGeneration",-1);this.camera=e,this.particles=n,this.sim=s,this.getCtx=r,this.fleet=new Sy(Go,1024),this.allyFleet=new By(Vs,64),this.shotFx=new qy(this.particles);const o=new gn(1,1);o.translate(.5,0,0),this.hpFg=new Sn(o,new Re({color:16777215}),2048),this.hpBg=new Sn(new gn(1,1),new Re({color:725024,transparent:!0,opacity:.85}),2048);for(const h of[this.hpFg,this.hpBg])h.mesh.castShadow=!1,h.mesh.receiveShadow=!1;this.projectiles=new Sn(YM(.09),new Qt({color:4869719,metalness:.85,roughness:.35}),1024),this.bombs=new Sn($M(),new Qt({vertexColors:!0,roughness:.5,metalness:.4}),1024),this.tracers=new Sn(qM(.65),new Qt({emissive:16731418,emissiveIntensity:2.2,color:16769202,blending:Je,transparent:!0,depthWrite:!1}),512),this.tracers.mesh.frustumCulled=!1,this.tracers.mesh.castShadow=!1,this.frostBolts=new Sn(ZM(.6),new Re({color:16777215,transparent:!0,opacity:.95,blending:Je,depthWrite:!1}),512),this.frostBolts.mesh.frustumCulled=!1,this.frostBolts.mesh.castShadow=!1,this.sharedTowerMaterial=new Qt({vertexColors:!0,roughness:.6,metalness:.18,flatShading:!0,envMapIntensity:1.1,bumpMap:Zo(128,22,2),bumpScale:.008}),this.frostMaterial=rx(10147071),this.frostMaterial.vertexColors=!0,this.frostMaterial.flatShading=!0,this.tierGoldMaterial=new Qt({vertexColors:!0,metalness:.85,roughness:.32,flatShading:!0,envMapIntensity:1.4}),this.tierRadiantMaterial=new Qt({vertexColors:!0,metalness:.65,roughness:.28,flatShading:!0,envMapIntensity:1.2,emissive:16734751,emissiveIntensity:.45}),this.towerMetalMaterial=new Qt({vertexColors:!0,roughness:.38,metalness:.55,flatShading:!0,envMapIntensity:1.3}),this.towerLitMaterial=new Re({vertexColors:!0});for(const h of["cannon","sniper","bomber","frost"]){for(const f of["base","turret","barrel","lit"]){const u=oc(h,f);if(!u)continue;const d=f==="turret"?h:`${h}|${f}`,g=f==="lit"?this.towerLitMaterial:f==="barrel"?this.towerMetalMaterial:f==="turret"&&h==="frost"?this.frostMaterial:this.sharedTowerMaterial,_=new Sn(u,g,256);f==="lit"&&(_.mesh.castShadow=!1,_.mesh.receiveShadow=!1),this.towers.set(d,_)}for(let f=1;f<=2;f++){const u=ku(h,f);u&&this.towers.set(`${h}|${f}`,new Sn(u,f===1?this.tierGoldMaterial:this.tierRadiantMaterial,256))}}this.glowMaterial=new Re({color:16777215,transparent:!0,opacity:.85,blending:Je,depthWrite:!1}),this.towers.set("glow",new Sn(new rn(.085,1),this.glowMaterial,256));const a=this.towers.get("glow");a.mesh.castShadow=!1,a.mesh.receiveShadow=!1;for(const h of Object.values(Ke)){const f=h.meshRecipe,u=h.id==="guard"?new I(.16,.86,-.3):new I(.4,.72,.24),d=this.sharedTowerMaterial.clone();d.onBeforeCompile=p=>{p.uniforms.uTime=this.waveTime,p.uniforms.uBanner={value:u},p.vertexShader=p.vertexShader.replace("#include <common>",`#include <common>
uniform float uTime;
uniform vec3 uBanner;`).replace("#include <begin_vertex>",`#include <begin_vertex>
            float bw = 1.0 - smoothstep(0.05, 0.3, distance(transformed, uBanner));
            float bph = uTime * 2.6 + transformed.y * 7.0 + instanceMatrix[3][0] * 1.7 + instanceMatrix[3][2] * 2.3;
            transformed.x += sin(bph) * 0.028 * bw;
            transformed.z += cos(bph * 0.83) * 0.02 * bw;`)},d.customProgramCacheKey=()=>`tdg-building-wave-${f}`,this.buildingBaseMats.set(f,d);const g=oc(f,"base");g&&this.buildings.set(`${f}|base`,new Sn(g,d,64));const _=oc(f,"lit");if(_){const p=new Sn(_,this.towerLitMaterial,64);p.mesh.castShadow=!1,p.mesh.receiveShadow=!1,this.buildings.set(`${f}|lit`,p)}for(let p=1;p<=2;p++){const m=ku(f,p);m&&this.buildings.set(`${f}|${p}`,new Sn(m,p===1?this.tierGoldMaterial:this.tierRadiantMaterial,64))}}const c=new on(.26,.028,4,18).toNonIndexed();c.rotateX(Math.PI/2);const l=new An(.09);l.scale(1,.25,1),this.blockerDecals=new Sn(de([c,l],!1),new Re({color:16777215,transparent:!0,opacity:.9,blending:Je,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),64),this.blockerDecals.mesh.castShadow=!1,this.blockerDecals.mesh.receiveShadow=!1,this.blockerDecals.mesh.renderOrder=2,t.add(...this.fleet.meshes,...this.allyFleet.meshes,this.hpBg.mesh,this.hpFg.mesh,this.projectiles.mesh,this.bombs.mesh,this.tracers.mesh,this.frostBolts.mesh,this.blockerDecals.mesh,...[...this.towers.values()].map(h=>h.mesh),...[...this.buildings.values()].map(h=>h.mesh)),this.popups=new Ky(t,600)}hpColor(t){const e=this.hpStops;for(let n=0;n<e.length-1;n++){const s=e[n][0],r=e[n+1][0];if(t<=s&&t>=r){const o=s===r?0:(s-t)/(s-r);return this.tmpColor.copy(e[n][1]).lerp(e[n+1][1],o)}}return this.tmpColor.set(15680580)}turnToward(t,e,n){let s=e-t;return s=Math.atan2(Math.sin(s),Math.cos(s)),t+Math.max(-n,Math.min(n,s))}enemyColor(t,e){const n=new H(1,1,1);if(t.status){const r=t.status;if(r.kind==="slow")n.lerp(new H(.45,.85,1),Math.min(1,r.factor*.8));else if(r.kind==="burn"){const o=.5+.5*Math.sin(this.simTime*12+t.id);n.lerp(new H(1,.45,.15),.55*o)}}const s=this.enemyFlash.get(t.id)??0;return s>0&&n.lerp(new H(2,2,2),Math.min(1,s/.07)),n}renderBolt(t,e,n,s,r,o,a,c,l=!1){const h=this.tmpVec.set(s.dx,0,s.dy),f=h.length(),u=new I(n.x,r,n.z);let d=this.tmpQuat.identity(),g=.35;if(f>1e-4){h.normalize();const m=new I().crossVectors(this.UP_Y,h);m.lengthSq()>1e-6&&(m.normalize(),d=new En().setFromAxisAngle(m,Math.acos(Math.max(-1,Math.min(1,this.UP_Y.dot(h)))))),g=Math.min(1,Math.max(.3,f*.06))}let _=1,p=1;if(l){const m=Math.sin(this.simTime*41+e*3.7)*.5+.5;_=.75+m*.5,p=.7+m*.6}this.tmpScale.set(_,g,_),this.tmpMat4.compose(u,d,this.tmpScale),t.place(e,u,this.tmpMat4,this.tmpColor.setRGB(o*p,a*p,c*p))}resetBookkeeping(){this.prevEnemyMeta.clear(),this.prevEnemyHealth.clear(),this.prevEnemyHitSeq.clear(),this.prevProjMeta.clear(),this.enemyFlash.clear(),this.towerYaw.clear(),this.towerHoldYaw.clear(),this.towerIdleT.clear(),this.prevRecoil.clear(),this.activeTowerEnts.clear(),this.prevNpcAttacking.clear(),this.prevNpcHealth.clear(),this.prevNpcMeta.clear(),this.npcFlash.clear(),this.npcSeen.clear(),this.activeNpcIds.clear(),this.activeDecalIds.clear(),this.dotAcc.clear(),this.popups.reset();for(const t of this.activeBuildingIds.values())t.clear();this.allyFleet.clear()}update(t,e){this.simTime=e,this.popups.update(t);const n=Zy(this.sim,this.getCtx());n.generation!==this.lastGeneration&&(this.lastGeneration=n.generation,this.resetBookkeeping());for(const[s,r]of this.enemyFlash){const o=r-t;o<=0?this.enemyFlash.delete(s):this.enemyFlash.set(s,o)}this.syncEnemies(n,t);for(const s of n.deaths){const r=s.crit?Ne.CRIT:s.element===Ti.BURN?Ne.FIRE:s.element===Ti.ICE?Ne.FROST:Ne.NORMAL;this.popups.spawn(s.x,this.fleet.hpBarY(s.defId)+.35,s.z,s.damage,r)}this.flushDotPopups(),this.syncProjectiles(n),this.syncTowers(n,t),this.waveTime.value=this.simTime,this.syncBuildings(n),this.syncNpcs(n,t),this.barIds.clear();for(const s of this.activeEnemyIds)this.barIds.add(s);for(const s of this.activeNpcIds)this.barIds.add(s);this.hpBg.syncActive(this.barIds),this.hpFg.syncActive(this.barIds)}syncEnemies(t,e){var o,a;const n=this.camera.camera.quaternion,s=this.tmpVec2.set(1,0,0).applyQuaternion(n),r=this.tmpVec3.set(0,0,-1).applyQuaternion(n);this.fleet.update(e),this.activeEnemyIds.clear();for(const c of t.enemies){this.activeEnemyIds.add(c.id);const l=Go[c.defId],h=c.hp,f=this.prevEnemyHealth.get(c.id);if(f!==void 0&&h<f){this.enemyFlash.set(c.id,.07);const d=f-h,g=this.prevEnemyHitSeq.get(c.id)??0;if(c.hitSeq!==g){const _=c.hitCrit===1?Ne.CRIT:c.hitElement===Ti.BURN?Ne.FIRE:c.hitElement===Ti.ICE?Ne.FROST:Ne.NORMAL;this.popups.spawn(c.x,this.fleet.hpBarY(c.defId)+.35,c.z,d,_)}else if(((o=c.status)==null?void 0:o.kind)==="burn"&&c.status.damagePerSecond>0){const _=this.dotAcc.get(c.id);_?_.amount+=d:this.dotAcc.set(c.id,{amount:d,since:this.simTime})}}this.prevEnemyHitSeq.set(c.id,c.hitSeq),this.prevEnemyMeta.set(c.id,{x:c.x,z:c.z,r:l.color[0],g:l.color[1],b:l.color[2],defId:c.defId}),this.prevEnemyHealth.set(c.id,h),this.fleet.upsert(c.id,l,c.x,c.z,this.enemyColor(c,l),(this.enemyFlash.get(c.id)??0)/.07);const u=Math.max(0,Math.min(1,h/Math.max(1,c.hpMax)));this.tmpVec.set(c.x,this.fleet.hpBarY(l.id),c.z).addScaledVector(r,.015),this.tmpScale.set(.64,.15,1),this.tmpMat4.compose(this.tmpVec,n,this.tmpScale),this.hpBg.place(c.id,this.tmpVec,this.tmpMat4,this.WHITE),this.tmpVec.addScaledVector(r,-.015).addScaledVector(s,-.25),this.tmpScale.set(Math.max(1e-4,.5*u),.07,1),this.tmpMat4.compose(this.tmpVec,n,this.tmpScale),this.hpFg.place(c.id,this.tmpVec,this.tmpMat4,this.hpColor(u)),((a=c.status)==null?void 0:a.kind)==="slow"&&this.particles.frostAura(c.x,c.z,e)}this.fleet.syncActive(this.activeEnemyIds);for(const[c,l]of this.prevEnemyMeta)if(!this.activeEnemyIds.has(c)){this.particles.enemyDeath(l.x,l.z,l.r,l.g,l.b);const h=this.dotAcc.get(c);if(h){const f=Math.round(h.amount);f>=1&&this.popups.spawn(l.x,this.fleet.hpBarY(l.defId)+.35,l.z,f,Ne.FIRE),this.dotAcc.delete(c)}this.prevEnemyMeta.delete(c),this.prevEnemyHealth.delete(c),this.prevEnemyHitSeq.delete(c),this.enemyFlash.delete(c)}}debugSpawnPopups(t=150){const e=[Ne.NORMAL,Ne.CRIT,Ne.FIRE,Ne.FROST],n=[...this.prevEnemyMeta.values()],s=this.getCtx().map.width/2,r=this.getCtx().map.height/2;for(let o=0;o<t;o++){const a=n.length>0?n[Math.random()*n.length|0]:null,c=a?a.x:s,l=a?a.z:r,h=a?this.fleet.hpBarY(a.defId)+.35:1.5,f=5+Math.floor(Math.random()*995);this.popups.spawn(c,h,l,f,e[Math.random()*e.length|0])}}flushDotPopups(){for(const[t,e]of this.dotAcc){if(this.simTime-e.since<.3)continue;const n=Math.floor(e.amount);if(n>=1){const s=this.prevEnemyMeta.get(t);s&&this.popups.spawn(s.x,this.fleet.hpBarY(s.defId)+.35,s.z,n,Ne.FIRE),e.amount-=n,e.since=this.simTime}else this.dotAcc.delete(t)}}syncProjectiles(t){this.activeProjIds.clear();for(const e of t.projectiles){this.activeProjIds.add(e.id);const n=e.z;switch(this.prevProjMeta.set(e.id,{x:e.x,z:n,visual:e.visual,radius:e.radius}),e.visual){case"bomb":{const s=this.simTime*6+e.id;this.tmpQuat.setFromAxisAngle(this.UP_Y,s);const r=new En().setFromAxisAngle(new I(0,0,1),Math.sin(s*.7)*.9);this.tmpQuat.premultiply(r),this.tmpScale.set(1,1,1),this.tmpVec.set(e.x,.5,n),this.tmpMat4.compose(this.tmpVec,this.tmpQuat,this.tmpScale),this.bombs.place(e.id,this.tmpVec,this.tmpMat4,this.WHITE);break}case"bullet":this.renderBolt(this.tracers,e.id,{x:e.x,z:n},{dx:e.dx,dy:e.dy},.55,1.8,.38,.14);break;case"frost":this.renderBolt(this.frostBolts,e.id,{x:e.x,z:n},{dx:e.dx,dy:e.dy},.55,.55,.85,1,!0);break;default:this.projectiles.upsert(e.id,{x:e.x,y:.45,z:n},this.WHITE);break}this.particles.projectile(e.visual,e.id,e.x,n)}this.projectiles.syncActive(this.activeProjIds),this.bombs.syncActive(this.activeProjIds),this.tracers.syncActive(this.activeProjIds),this.frostBolts.syncActive(this.activeProjIds),this.particles.syncProjectiles(this.activeProjIds);for(const[e,n]of this.prevProjMeta)this.activeProjIds.has(e)||(this.particles.impact(n.visual,n.x,n.z,n.radius),this.prevProjMeta.delete(e))}syncTowers(t,e){for(const n of this.activeTowerIds.values())n.clear();this.activeTowerEnts.clear();for(const n of t.towers){const r=Be[n.defId].meshRecipe,o=this.towers.get(r);if(!o)continue;const a=ry[r],c=T=>{let w=this.activeTowerIds.get(T);w||(w=new Set,this.activeTowerIds.set(T,w)),w.add(n.id)};c(r);const l=n.x,h=n.z,f=1+n.tier*.06,u=1+n.tier*.1;this.activeTowerEnts.add(n.id);let d,g=0;if(a!=null&&a.spin)d=this.simTime*.55+n.id%9*.7,g=.03+Math.sin(this.simTime*1.7+n.id%7)*.035+n.recoil*.04;else{let T=this.towerYaw.get(n.id);if(n.targetX!=null){const w=Math.atan2(n.targetX-l,n.targetZ-h);T===void 0&&(T=w),T=this.turnToward(T,w,Yi.TURN_RATE*e),this.towerHoldYaw.set(n.id,T),this.towerIdleT.set(n.id,0)}else{const w=(this.towerIdleT.get(n.id)??0)+e;this.towerIdleT.set(n.id,w);const b=this.towerHoldYaw.get(n.id)??0,C=Math.min(1,Math.max(0,(w-Yi.IDLE_HOLD)/.8)),L=b+Math.sin(this.simTime*1.25+n.id%10*.73)*.13*C;T=T===void 0?L:this.turnToward(T,L,Yi.TURN_RATE*e),this.towerHoldYaw.set(n.id,b)}d=T}this.towerYaw.set(n.id,d),this.tmpQuat.setFromAxisAngle(this.UP_Y,d),this.tmpQuatId.identity(),this.tmpVec.set(l,.02,h),this.tmpScale.set(f,f,f),this.tmpMat4.compose(this.tmpVec,this.tmpQuatId,this.tmpScale),this.tmpColor.setRGB(u,u,u);const _=this.towers.get(`${r}|base`);_&&(_.place(n.id,{x:l,y:.02,z:h},this.tmpMat4,this.tmpColor),c(`${r}|base`));const p=n.recoil*.03*f,m=l-Math.sin(d)*p,x=h-Math.cos(d)*p,y=.02+g;if(this.tmpVec.set(m,y,x),this.tmpMat4.compose(this.tmpVec,this.tmpQuat,this.tmpScale),o.place(n.id,{x:m,y,z:x},this.tmpMat4,this.tmpColor),n.tier>0){const T=`${r}|${n.tier}`,w=this.towers.get(T);w&&(w.place(n.id,{x:m,y,z:x},this.tmpMat4,this.WHITE),c(T))}const v=this.towers.get(`${r}|lit`);if(v){const T=(.8+.2*Math.sin(this.simTime*3.1+n.id%7))*(1+n.recoil*.9);this.tmpColor.setRGB(T,T,T),v.place(n.id,{x:m,y,z:x},this.tmpMat4,this.tmpColor),c(`${r}|lit`)}const M=this.towers.get(`${r}|barrel`);if(M&&a){const T=n.recoil*a.recoilBack*f;this.tmpVec2.set(0,-Math.sin(a.lift)*T,-Math.cos(a.lift)*T).applyQuaternion(this.tmpQuat),this.tmpVec.set(m+this.tmpVec2.x,y+this.tmpVec2.y,x+this.tmpVec2.z),this.tmpMat4.compose(this.tmpVec,this.tmpQuat,this.tmpScale),this.tmpColor.setRGB(u,u,u),M.place(n.id,{x:m,y,z:x},this.tmpMat4,this.tmpColor),c(`${r}|barrel`)}const S=oy[r],E=this.prevRecoil.get(n.id)??0;if(this.prevRecoil.set(n.id,n.recoil),S&&n.recoil>E+.25){const T=(a==null?void 0:a.lift)??0;let w=Math.sin(d)*Math.cos(T),b=Math.sin(T),C=Math.cos(d)*Math.cos(T);if(a!=null&&a.spin&&n.targetX!=null){const L=n.targetX-l,D=n.targetZ-h,k=Math.hypot(L,D)||1;w=L/k*.98,b=.15,C=D/k*.98}this.tmpVec3.set(S[0],S[1],S[2]).applyQuaternion(this.tmpQuat).multiplyScalar(f),this.shotFx.fire({recipe:r,tier:n.tier,mx:m+this.tmpVec3.x,my:y+this.tmpVec3.y,mz:x+this.tmpVec3.z,dx:w,dy:b,dz:C,bx:l,bz:h})}}for(const[n,s]of this.towers)s.syncActive(this.activeTowerIds.get(n)??this.EMPTY_IDS);for(const n of[...this.towerYaw.keys()])this.activeTowerEnts.has(n)||(this.towerYaw.delete(n),this.towerHoldYaw.delete(n),this.towerIdleT.delete(n),this.prevRecoil.delete(n))}syncBuildings(t){for(const e of this.activeBuildingIds.values())e.clear();this.activeDecalIds.clear();for(const e of t.buildings){const n=Ke[e.defId],s=n.meshRecipe,r=1+e.tier*.06,o=1+e.tier*.1,a=f=>{let u=this.activeBuildingIds.get(f);u||(u=new Set,this.activeBuildingIds.set(f,u)),u.add(e.id)},c=Math.round(Math.atan2(e.facingX,e.facingZ)/(Math.PI/2))*(Math.PI/2);this.tmpQuat.setFromAxisAngle(this.UP_Y,c),this.tmpVec.set(e.x,.02,e.z),this.tmpScale.set(r,r,r),this.tmpMat4.compose(this.tmpVec,this.tmpQuat,this.tmpScale),this.tmpColor.setRGB(o,o,o);const l=this.buildings.get(`${s}|base`);if(l&&(l.place(e.id,{x:e.x,y:.02,z:e.z},this.tmpMat4,this.tmpColor),a(`${s}|base`)),e.tier>0){const f=this.buildings.get(`${s}|${e.tier}`);f&&(f.place(e.id,{x:e.x,y:.02,z:e.z},this.tmpMat4,this.WHITE),a(`${s}|${e.tier}`))}const h=this.buildings.get(`${s}|lit`);if(h){const f=this.simTime,u=.06*Math.sin(f*12.7+e.id*3.1)*Math.sin(f*7.9+e.id),d=Math.max(.55,.82+.12*Math.sin(f*3.1+e.id%7)+u);this.tmpColor.setRGB(d,d,d),h.place(e.id,{x:e.x,y:.02,z:e.z},this.tmpMat4,this.tmpColor),a(`${s}|lit`)}if(e.blockerX!=null&&e.blockerZ!=null){const u=e.engagedAny?1.4+.5*Math.sin(this.simTime*9+e.id):.55+.1*Math.sin(this.simTime*2+e.id);this.tmpQuat.identity(),this.tmpVec.set(e.blockerX,.05,e.blockerZ),this.tmpScale.set(1,1,1),this.tmpMat4.compose(this.tmpVec,this.tmpQuat,this.tmpScale),this.tmpColor.setRGB(Math.min(2,n.color[0]*u),Math.min(2,n.color[1]*u),Math.min(2,n.color[2]*u)),this.blockerDecals.place(e.id,{x:e.blockerX,y:.05,z:e.blockerZ},this.tmpMat4,this.tmpColor),this.activeDecalIds.add(e.id)}}for(const[e,n]of this.buildings)n.syncActive(this.activeBuildingIds.get(e)??this.EMPTY_IDS);this.blockerDecals.syncActive(this.activeDecalIds)}syncNpcs(t,e){this.allyFleet.update(e),this.activeNpcIds.clear();const n=this.camera.camera.quaternion,s=this.tmpVec2.set(1,0,0).applyQuaternion(n),r=this.tmpVec3.set(0,0,-1).applyQuaternion(n);for(const[o,a]of this.npcFlash){const c=a-e;c<=0?this.npcFlash.delete(o):this.npcFlash.set(o,c)}for(const o of t.npcs){this.activeNpcIds.add(o.id);const a=Vs[o.defId],c=this.prevNpcAttacking.get(o.id)??!1;o.attacking&&!c&&this.allyFleet.attack(o.id),this.prevNpcAttacking.set(o.id,o.attacking);const l=this.prevNpcHealth.get(o.id);l!==void 0&&o.hp<l&&this.npcFlash.set(o.id,.07),this.prevNpcHealth.set(o.id,o.hp),this.prevNpcMeta.set(o.id,{x:o.x,z:o.z,r:a.color[0],g:a.color[1],b:a.color[2]});const h=this.npcFlash.get(o.id)??0,f=this.tmpColor.setRGB(1,1,1);h>0&&f.lerp(this.WHITE,Math.min(1,h/.07)*.8),this.allyFleet.upsert(o.id,o.defId,o.x,o.z,o.facingX,o.facingZ,e,f);const u=Math.max(0,Math.min(1,o.hp/Math.max(1,o.hpMax))),d=this.hpColor(u),g=a.color[0],_=a.color[1],p=a.color[2],m=this.allyFleet.hpBarY(o.defId);this.tmpVec.set(o.x,m,o.z).addScaledVector(r,.015),this.tmpScale.set(.5,.12,1),this.tmpMat4.compose(this.tmpVec,n,this.tmpScale),this.hpBg.place(o.id,this.tmpVec,this.tmpMat4,this.tmpColor.setRGB(g*.4,_*.4,p*.4)),this.tmpVec.addScaledVector(r,-.015).addScaledVector(s,-.2),this.tmpScale.set(Math.max(1e-4,.4*u),.06,1),this.tmpMat4.compose(this.tmpVec,n,this.tmpScale),this.hpFg.place(o.id,this.tmpVec,this.tmpMat4,this.tmpColor.setRGB(g,_,p).lerp(d,.25))}this.allyFleet.syncActive(this.activeNpcIds);for(const[o,a]of this.prevNpcMeta)this.activeNpcIds.has(o)||(this.allyFleet.markDead(o),this.particles.enemyDeath(a.x,a.z,a.r*.7,a.g*.7,a.b*.7,.6),this.prevNpcMeta.delete(o),this.prevNpcHealth.delete(o),this.prevNpcAttacking.delete(o),this.npcFlash.delete(o));for(const o of this.activeNpcIds)if(!this.npcSeen.has(o)){const a=t.npcs.find(c=>c.id===o);a&&(this.particles.burst(a.x,.4,a.z,1.6,.5,1.6,1.2,.45,10,.8),this.particles.ring(a.x,.06,a.z,.7,.45,1.4,1.1,.5))}this.npcSeen.clear();for(const o of this.activeNpcIds)this.npcSeen.add(o)}};F(Yi,"IDLE_HOLD",2.5),F(Yi,"TURN_RATE",9);let ll=Yi;class Jy{constructor(t){F(this,"scene");F(this,"sim");F(this,"ctx");F(this,"renderer");F(this,"pipeline");F(this,"threeScene");F(this,"camera");F(this,"particles");F(this,"mapId","");F(this,"bg",new H(Tf));F(this,"simTime",0);F(this,"lastFrame",0);F(this,"maxLives",20);F(this,"prevLives",20);F(this,"flameOut",!1);F(this,"placement");F(this,"selection");F(this,"entitySync");this.canvas=t,this.camera=new RM(this.canvas)}async start(t,e,n){this.sim=e,this.ctx=n,this.mapId=Ws[t]?t:n.map.id,this.renderer=tx(this.canvas),this.threeScene=new vf,this.threeScene.background=this.bg,this.threeScene.fog=CM(this.bg);const s=this.ctx.map;this.threeScene.add(AM(s.width/2,s.height/2)),ix(this.renderer,this.threeScene,.35),this.pipeline=ex(this.renderer,this.threeScene,this.camera.camera),this.scene=Pu(s),this.threeScene.add(this.scene.root),this.camera.focus(s.width/2,s.height/2),this.maxLives=Math.max(1,this.ctx.lives),this.prevLives=this.maxLives,this.flameOut=!1,this.particles=new VM,this.scene.attachFx(this.particles),this.threeScene.add(...this.particles.meshes),this.entitySync=new ll(this.threeScene,this.camera,this.particles,this.sim,()=>this.ctx),this.placement=new WM(this.threeScene,this.camera,this.sim,()=>this.ctx),this.selection=new XM(this.camera,this.canvas,this.particles,this.sim),this.bindResize()}setContext(t){this.ctx=t}getMapId(){return this.mapId}loadMap(t,e){this.ctx=e;const n=e.map;this.mapId=n.id,this.scene&&(this.threeScene.remove(this.scene.root),this.scene.root.traverse(s=>{const r=s;r.geometry&&r.geometry.dispose();const o=r.material;Array.isArray(o)?o.forEach(a=>a.dispose()):o&&o.dispose()})),this.scene=Pu(n),this.threeScene.add(this.scene.root),this.scene.attachFx(this.particles),this.camera.focus(n.width/2,n.height/2),this.maxLives=Math.max(1,e.lives),this.prevLives=this.maxLives,this.flameOut=!1}setHover(t,e){this.placement.updateHover(t,e)}clearHover(){this.placement.clearHover()}setPlacement(t){this.placement.setBuildTarget(t)}clearPlacement(){this.placement.clearBuildMode()}setSelectedTile(t,e,n,s=!1){this.selection.setSelected(t,e,n,s)}clearSelected(){this.selection.clearSelected()}spawnLevelPop(t,e){this.selection.spawnLevelPop(t,e)}debugSpawnPopups(){this.entitySync.debugSpawnPopups(150)}bindResize(){const t=()=>{var s;const e=this.canvas.clientWidth||window.innerWidth,n=this.canvas.clientHeight||window.innerHeight;e<=0||n<=0||(this.camera.resize(e,n),this.renderer.setSize(e,n,!1),(s=this.pipeline)==null||s.setSize(e,n))};t(),new ResizeObserver(t).observe(this.canvas),window.addEventListener("resize",t)}renderFrame(){var h,f,u,d;const t=performance.now();this.lastFrame===0&&(this.lastFrame=t);const e=Math.min(.05,(t-this.lastFrame)/1e3);this.lastFrame=t,this.simTime+=e,this.entitySync.update(e,this.simTime),this.particles.update(e,this.camera.camera),this.placement.update(this.selection.getSelected()),this.selection.updateFloatPanel();const n=this.ctx,s=Math.max(0,Math.min(1,n.lives/this.maxLives)),r=this.scene.shrine,o=(h=this.scene.base.parent)==null?void 0:h.position;n.lives<this.prevLives&&o&&this.particles.burst(o.x,.5,o.z,2.5,.4,.35,.33,.38,8),this.prevLives=n.lives;const a=s>0,c=.85+.15*Math.sin(this.simTime*13)+.06*Math.sin(this.simTime*29);for(const g of r.flames)g.visible=a;if(a){const g=.35+.65*s;r.flames[0].scale.set(g,g*c,g),r.flames[1].scale.set(g,g*(2-c),g)}r.light.intensity=a?(1.6+.5*c)*(.25+.75*s):0;const l=r.crystal.material;if(l.emissiveIntensity=a?.25+1.15*s:0,this.scene.setShrineState(s),a?(this.flameOut=!1,r.crystal.rotation.z=0,r.crystal.position.y=r.crystalHomeY):this.flameOut||(this.flameOut=!0,r.crystal.rotation.z=.5,r.crystal.position.y=r.crystalBrokenY,o&&this.particles.burst(o.x,r.topY,o.z,4,.8,.6,.62,.7,24)),this.scene.base.rotation.y=this.simTime*1.4,a&&(this.scene.base.position.y=r.crystalHomeY+Math.sin(this.simTime*3)*.04),a&&Math.random()<e*4){const g=(f=this.scene.base.parent)==null?void 0:f.position;if(g){const _=Math.random()*Math.PI*2,p=.06+Math.random()*.14;this.particles.spawn(g.x+Math.cos(_)*p,r.topY-.3,g.z+Math.sin(_)*p,0,.65,0,.7,1,.85,.3)}}this.scene.setTelegraphActive(this.ctx.betweenWaves),(d=(u=this.scene).update)==null||d.call(u,this.simTime,void 0,e),this.selection.updateTierBadges(),this.pipeline.render()}}const id=i=>{let t;const e=new Set,n=(l,h)=>{const f=typeof l=="function"?l(t):l;if(!Object.is(f,t)){const u=t;t=h??(typeof f!="object"||f===null)?f:Object.assign({},t,f),e.forEach(d=>d(t,u))}},s=()=>t,a={setState:n,getState:s,getInitialState:()=>c,subscribe:l=>(e.add(l),()=>e.delete(l))},c=t=i(n,s,a);return a},Qy=i=>i?id(i):id;function Bf(){let i=new URLSearchParams(window.location.search).get("seed");if((i==null||i==="")&&(i=window.location.hash.replace(/^#\/?/,"")),!i)return{value:"default",source:"default"};if(/^\d+$/.test(i))return{value:i,source:"url",seed:Number(i)>>>0};let t=2166136261;for(let e=0;e<i.length;e++)t^=i.charCodeAt(e),t=Math.imul(t,16777619);return{value:i,source:"url",seed:t>>>0}}let Mo=null;const tw={onStartWave:()=>{},onSelectWorld:()=>{},onStartGame:()=>{},onSelectBuildTower:()=>{},onSelectBuildBuilding:()=>{},onConfirmBuild:()=>{},onCloseFloat:()=>{},onSpeed:()=>{},onUpgrade:()=>{},onSell:()=>{},onUpgradeBuilding:()=>{},onSellBuilding:()=>{},onCycleTarget:()=>{},onUpgradeHover:()=>{},onRestart:()=>{},onControls:()=>{},onUseCritItem:()=>{}};function ew(){if(typeof window>"u")return!0;try{return window.localStorage.getItem("tdg_controls_inverted")!=="0"}catch{return!0}}const $t=Qy((i,t)=>({menuOpen:!0,selectedWorldId:Object.keys(Ws)[0],seedInfo:typeof window<"u"?Bf():{value:"default",source:"default"},savedRun:null,controlsInverted:ew(),gold:200,critItems:{},lives:20,waveIndex:0,betweenWaves:!0,gameOver:!1,speed:1,buildMenu:null,selected:null,selectedBuilding:null,message:"",handlers:tw,bindHandlers:e=>i({handlers:e}),setStats:(e,n,s,r,o)=>i({gold:e,lives:n,waveIndex:s,betweenWaves:r,gameOver:o}),setCritItems:e=>i({critItems:{...e}}),setSpeed:e=>{i({speed:e}),t().handlers.onSpeed(e)},setControls:e=>{i({controlsInverted:e});try{window.localStorage.setItem("tdg_controls_inverted",e?"1":"0")}catch{}t().handlers.onControls(e)},setBuildMenu:e=>i({buildMenu:e}),setSelected:e=>i({selected:e}),setSelectedBuilding:e=>i({selectedBuilding:e}),setMessage:e=>{Mo&&clearTimeout(Mo),i({message:e}),e&&(Mo=setTimeout(()=>{Mo=null,i({message:""})},1600))},startWave:()=>t().handlers.onStartWave(),selectWorld:e=>{Ws[e]&&(i({selectedWorldId:e}),t().handlers.onSelectWorld(e))},startGame:()=>{i({menuOpen:!1}),t().handlers.onStartGame()},selectBuildTower:e=>t().handlers.onSelectBuildTower(e),selectBuildBuilding:e=>t().handlers.onSelectBuildBuilding(e),confirmBuild:()=>t().handlers.onConfirmBuild(),closeFloat:()=>t().handlers.onCloseFloat(),useCritItem:e=>t().handlers.onUseCritItem(e),upgrade:()=>t().handlers.onUpgrade(),sell:()=>t().handlers.onSell(),cycleTarget:()=>t().handlers.onCycleTarget(),upgradeBuilding:()=>t().handlers.onUpgradeBuilding(),sellBuilding:()=>t().handlers.onSellBuilding(),restart:()=>t().handlers.onRestart()}));var ta,Ve,hc,sd,hl=Object.is,ul=0,Of=[],dl=[],He=we,rd=He.__b,od=He.__r,ad=He.diffed,cd=He.__c,ld=He.unmount,hd=He.__;function zf(i,t){He.__h&&He.__h(Ve,i,ul||t),ul=0;var e=Ve.__H||(Ve.__H={__:[],__h:[]});return i>=e.__.length&&e.__.push({}),e.__[i]}function kf(i){return ul=1,nw(Hf,i)}function nw(i,t,e){var n=zf(ta++,2);if(n.t=i,!n.__c&&(n.__=[Hf(void 0,t),function(r){var o=(n.__N||n.__)[0],a=n.t(o,r);hl(o,a)||(n.__N=[a,n.__[1]],n.__c.setState({}))}],n.__c=Ve,!Ve.__f)){Ve.__f=!0;var s=Ve.shouldComponentUpdate;Ve.shouldComponentUpdate=function(r,o,a){var c=this.__H;if(!c)return!0;var l=!1,h=this.props!=r;if(c.__.some(function(u){u.__N&&(l=!0,hl(u.__[0],u.__N[0])||(h=!0))}),s){var f=s.call(this,r,o,a);return l?f||h:f}return!l||h}}return n.__}function fl(i,t){var e=zf(ta++,3);!He.__s&&rw(e.__H,t)&&(e.__P=!0,e.__=i,e.u=t,Ve.__H.__h.push(e))}function iw(){var i;do{for(;i=dl.shift();)try{Cr(i)}catch(e){He.__e(e,{__:(i=i.__P)&&i.__v})}for(;i=Of.shift();){var t=i.__H;if(i.__P&&t)try{t.__h.some(Cr),t.__h.some(pl),t.__h=[]}catch(e){t.__h=[],He.__e(e,i.__v)}}}while(dl.length)}He.__b=function(i){Ve=null,rd&&rd(i)},He.__=function(i,t){i&&t.__k&&t.__k.__m&&(i.__m=t.__k.__m),hd&&hd(i,t)},He.__r=function(i){od&&od(i),ta=0;var t=(Ve=i.__c).__H;t&&(hc==Ve?Ve.__h=[]:(t.__h.some(Cr),t.__h.some(pl),ta=0),t.__h=[],t.__.some(function(e){e.__N&&(e.__=e.__N),e.u=e.__N=void 0})),hc=Ve},He.diffed=function(i){ad&&ad(i);var t=i.__c;t&&t.__H&&(t.__H.__h.length&&dd(Of.push(t)),t.__H.__.some(function(e){e.u&&(e.__H=e.u)})),hc=Ve=null},He.__c=function(i,t){t.some(function(e){try{e.__h.some(Cr),e.__h=e.__h.filter(function(n){return!n.__||pl(n)})}catch(n){e.__h=[function(){throw n}]}}),cd&&cd(i,t)},He.unmount=function(i){ld&&ld(i);var t,e,n=i.__c;n&&n.__H&&(n.__H.__.some(function(s){try{if(s.__P&&s.__c){if(e===void 0){for(e=i.__;e&&(!e.__c||!e.__c.__P);)e=e.__;e=e&&e.__c}s.__P=e,dd(dl.push(s))}else Cr(s)}catch(r){t=r}}),n.__H=void 0,t&&He.__e(t,n.__v))};var ud=typeof requestAnimationFrame=="function";function sw(i){var t,e=function(){clearTimeout(n),ud&&cancelAnimationFrame(t),setTimeout(i)},n=setTimeout(e,35);ud&&(t=requestAnimationFrame(e))}function dd(i){i!=1&&sd==He.requestAnimationFrame||((sd=He.requestAnimationFrame)||sw)(iw)}function Cr(i){var t=Ve,e=i.__c;typeof e=="function"&&(i.__c=void 0,e()),Ve=t}function pl(i){var t=Ve;i.__c=i.__(),Ve=t}function rw(i,t){return!i||i.length!=t.length||t.some(function(e,n){return!hl(e,i[n])})}function Hf(i,t){return typeof t=="function"?t(i):t}function ow(i,t){if(Object.is(i,t))return!0;if(typeof i!="object"||i===null||typeof t!="object"||t===null)return!1;const e=Object.keys(i),n=Object.keys(t);if(e.length!==n.length)return!1;for(let s=0;s<e.length;s++){const r=e[s];if(!Object.is(i[r],t[r]))return!1}return!0}function Ue(i){const[t,e]=kf(()=>i($t.getState()));return fl(()=>$t.subscribe(()=>{const s=i($t.getState());e(r=>ow(r,s)?r:s)}),[]),t}function yo(i){return`rgb(${Math.round(i[0]*255)}, ${Math.round(i[1]*255)}, ${Math.round(i[2]*255)})`}function aw(){var B,O,J;const[i,t]=kf(!1),e=Ue(N=>({gold:N.gold,lives:N.lives,waveIndex:N.waveIndex,betweenWaves:N.betweenWaves,gameOver:N.gameOver})),n=Ue(N=>({speed:N.speed,buildMenu:N.buildMenu,selected:N.selected,selectedBuilding:N.selectedBuilding,message:N.message})),s=Ue(N=>N.startWave),r=Ue(N=>N.selectBuildTower),o=Ue(N=>N.selectBuildBuilding),a=Ue(N=>N.confirmBuild),c=Ue(N=>N.closeFloat),l=Ue(N=>N.setSpeed),h=Ue(N=>N.upgrade),f=Ue(N=>N.sell),u=Ue(N=>N.upgradeBuilding),d=Ue(N=>N.sellBuilding),g=Ue(N=>N.cycleTarget),_=Ue(N=>N.handlers.onUpgradeHover),p=Ue(N=>N.restart),m=Ue(N=>N.critItems),x=Ue(N=>N.useCritItem),y=Ue(N=>({menuOpen:N.menuOpen,selectedWorldId:N.selectedWorldId,seedInfo:N.seedInfo,savedRun:N.savedRun,controlsInverted:N.controlsInverted})),v=Ue(N=>N.selectWorld),M=Ue(N=>N.setControls),S=Ue(N=>N.startGame),E=Object.values(Ws),T=n.selected,w=n.selectedBuilding,b=n.buildMenu,C=!!(T||w||b),L=e.betweenWaves&&!e.gameOver,D=Object.values(Be),k=r0,q=b?b.target.kind==="tower"?Be[b.target.defId]:Ke[b.target.defId]:null,z=q?e.gold>=q.cost:!1;return fl(()=>{const N=it=>{if(it.target instanceof HTMLInputElement||it.target instanceof HTMLTextAreaElement)return;const ct=$t.getState();if(!ct.menuOpen)if(it.key>="1"&&it.key<="9"&&ct.buildMenu){const ht=Number(it.key)-1;ht<D.length?(it.preventDefault(),r(D[ht].id)):ht>=D.length&&ht<D.length+k.length&&(it.preventDefault(),o(k[ht-D.length].id))}else it.key==="Enter"&&ct.buildMenu?(it.preventDefault(),a()):it.key===" "||it.code==="Space"?ct.betweenWaves&&!ct.gameOver&&(it.preventDefault(),s()):(it.key==="t"||it.key==="T")&&ct.selected?(it.preventDefault(),g()):it.key==="Escape"&&(ct.buildMenu||ct.selected||ct.selectedBuilding)&&(it.preventDefault(),c())};return window.addEventListener("keydown",N),()=>window.removeEventListener("keydown",N)},[]),fl(()=>{if(!i)return;const N=it=>{it.key==="Escape"&&(it.preventDefault(),t(!1))};return window.addEventListener("keydown",N),()=>window.removeEventListener("keydown",N)},[i]),Z(Ei,{children:[Z("div",{className:`hud-shell ${y.menuOpen?"hidden":""}`,children:[Z("div",{className:"hud-top",children:[Z("div",{id:"stats",className:"glass-pill",children:[Z("div",{className:"stat-item stat-gold",title:"Gold",children:[Z("svg",{className:"stat-icon",viewBox:"0 0 24 24",fill:"currentColor",children:[Z("circle",{cx:"12",cy:"12",r:"9",opacity:"0.25"}),Z("circle",{cx:"12",cy:"12",r:"7",fill:"none",stroke:"currentColor",strokeWidth:"2.2"}),Z("path",{d:"M12 8v8M9.5 10.5c0-1 1.1-1.5 2.5-1.5s2.5.5 2.5 1.5-1.1 1.5-2.5 1.5-2.5.5-2.5 1.5 1.1 1.5 2.5 1.5 2.5-.5 2.5-1.5",fill:"none",stroke:"currentColor",strokeWidth:"1.6",strokeLinecap:"round"})]}),Z("span",{children:e.gold})]}),Z("div",{className:"stat-divider"}),Z("div",{className:`stat-item stat-lives ${e.lives<=5?"low":""}`,title:"Lives",children:[Z("svg",{className:"stat-icon",viewBox:"0 0 24 24",fill:"currentColor",children:Z("path",{d:"M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"})}),Z("span",{children:e.lives})]}),Z("div",{className:"stat-divider"}),Z("div",{className:"stat-item stat-wave",title:"Wave",children:[Z("svg",{className:"stat-icon",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2.2",strokeLinecap:"round",strokeLinejoin:"round",children:Z("path",{d:"M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"})}),Z("span",{children:["Wave ",e.waveIndex]})]})]}),Z("div",{id:"speedcontrols",className:"glass-pill","aria-label":"Simulation speed",children:[1,2,3].map(N=>Z("button",{type:"button",className:`speed-btn ${N===n.speed?"selected":""}`,onClick:()=>l(N),children:[N,"x"]},N))})]}),Z("div",{id:"status",children:n.message}),Z("div",{className:"hud-bottom",children:Z("button",{id:"nextwave",type:"button",className:L?"":"hidden",onClick:()=>s(),children:[Z("svg",{width:"16",height:"16",viewBox:"0 0 24 24",fill:"currentColor",children:Z("path",{d:"M8 5v14l11-7z"})}),Z("span",{children:e.waveIndex===0?"Start Wave 1":`Next Wave (${e.waveIndex+1})`})]})})]}),Z("div",{id:"floatpanel",className:C?"":"hidden",children:[T&&Z(Ei,{children:[Z("div",{className:"fp-card",children:[Z("div",{className:"fp-header",children:[Z("span",{className:"fp-title",children:((B=Be[T.defId])==null?void 0:B.displayName)??T.defId}),Z("div",{className:"fp-header-right",children:[Z("span",{className:"fp-tier",children:T.nextCost!=null?`LV ${T.tier+1}`:"MAX"}),Z("button",{type:"button",className:"fp-close","aria-label":"Close",onClick:()=>c(),children:"✕"})]})]}),T.nextCost!=null?Z("div",{className:"fp-stats-grid",children:[Z("span",{className:"fp-stat-label",children:"Range"}),Z("span",{className:"fp-stat-cur",children:T.range.toFixed(1)}),Z("span",{className:"fp-stat-arrow",children:"→"}),Z("span",{className:"fp-stat-next",children:T.nextRange.toFixed(1)}),Z("span",{className:"fp-stat-label",children:"Damage"}),Z("span",{className:"fp-stat-cur",children:Math.round(T.damage)}),Z("span",{className:"fp-stat-arrow",children:"→"}),Z("span",{className:"fp-stat-next",children:Math.round(T.nextDamage)}),Z("span",{className:"fp-stat-label",children:"Crit"}),Z("span",{className:"fp-stat-cur",children:[Math.round(T.critChance*100),"% · ×",T.critBoost.toFixed(1)]}),Z("span",{className:"fp-stat-arrow",children:"→"}),Z("span",{className:"fp-stat-next",children:[Math.round(T.critChance*100),"% · ×",T.critBoost.toFixed(1)]})]}):Z("div",{className:"fp-stats-grid is-max",children:[Z("span",{className:"fp-stat-label",children:"Range"}),Z("span",{className:"fp-stat-cur",children:T.range.toFixed(1)}),Z("span",{className:"fp-stat-label",children:"Damage"}),Z("span",{className:"fp-stat-cur",children:Math.round(T.damage)}),Z("span",{className:"fp-stat-label",children:"Crit"}),Z("span",{className:"fp-stat-cur",children:[Math.round(T.critChance*100),"% · ×",T.critBoost.toFixed(1)]})]}),Object.values(Ho).some(N=>(m[N.id]??0)>0)?Z("div",{className:"fp-buttons",children:Object.values(Ho).map(N=>{const it=m[N.id]??0;if(it<=0)return null;const ct=N.kind==="chance"?T.critCapChance<=0:T.critCapBoost<=0;return Z("button",{type:"button",className:"fp-target",disabled:ct,onClick:()=>x(N.id),children:ct?`${N.displayName} (maxed)`:`Use ${N.displayName} ×${it}`},N.id)})}):null,Z("button",{type:"button",className:"fp-target",onClick:()=>g(),children:["Target: ",Z("strong",{children:T.targeting})]}),Z("div",{className:"fp-buttons",children:[T.nextCost!=null?Z("button",{type:"button",className:`upgrade ${e.gold>=T.nextCost?"can":"cant"}`,onMouseEnter:()=>_(!0),onMouseLeave:()=>_(!1),onClick:()=>h(),children:["Upgrade (",T.nextCost,"g)"]}):Z("button",{type:"button",className:"max",disabled:!0,children:"Max Tier"}),Z("button",{type:"button",className:"sell",onClick:()=>f(),children:["Sell (+",T.refund,"g)"]})]})]}),Z("div",{className:"fp-arrow"})]}),!T&&!w&&b&&q&&Z(Ei,{children:[Z("div",{className:"fp-card",children:[Z("div",{className:"fp-header",children:[Z("span",{className:"fp-title",children:"Build Tower"}),Z("button",{type:"button",className:"fp-close","aria-label":"Close",onClick:()=>c(),children:"✕"})]}),Z("div",{className:"fp-build-grid",children:D.map((N,it)=>{const ct=e.gold>=N.cost,ht=b.target.kind==="tower"&&b.target.defId===N.id;return Z("button",{type:"button",className:`fp-tower-opt ${ht?"selected":""} ${ct?"":"unaffordable"}`,onClick:()=>r(N.id),children:[Z("span",{className:"hotkey-badge",children:it+1}),Z("span",{className:"fp-opt-top",children:[Z("span",{className:"tower-swatch",style:{color:yo(N.color),backgroundColor:yo(N.color)}}),Z("span",{children:N.displayName})]}),Z("span",{className:"fp-opt-cost",children:[N.cost,"g"]})]},N.id)})}),Z("div",{className:"fp-section-label",children:"Buildings"}),Z("div",{className:"fp-build-grid",children:k.map((N,it)=>{const ct=e.gold>=N.cost,ht=b.target.kind==="building"&&b.target.defId===N.id;return Z("button",{type:"button",className:`fp-tower-opt ${ht?"selected":""} ${ct?"":"unaffordable"}`,onClick:()=>o(N.id),children:[Z("span",{className:"hotkey-badge",children:D.length+it+1}),Z("span",{className:"fp-opt-top",children:[Z("span",{className:"tower-swatch",style:{color:yo(N.color),backgroundColor:yo(N.color)}}),Z("span",{children:N.displayName})]}),Z("span",{className:"fp-opt-cost",children:[N.cost,"g"]})]},N.id)})}),Z("div",{className:"fp-buttons",children:Z("button",{type:"button",className:`confirm-build ${z?"can":"cant"}`,disabled:!z,onClick:()=>a(),children:z?`Build ${q.displayName} (${q.cost}g)`:`Need ${q.cost}g`})})]}),Z("div",{className:"fp-arrow"})]}),w&&!T&&!b&&Z(Ei,{children:[Z("div",{className:"fp-card",children:[Z("div",{className:"fp-header",children:[Z("span",{className:"fp-title",children:((O=Ke[w.defId])==null?void 0:O.displayName)??w.defId}),Z("div",{className:"fp-header-right",children:[Z("span",{className:"fp-tier",children:w.nextCost!=null?`LV ${w.tier+1}`:"MAX"}),Z("button",{type:"button",className:"fp-close","aria-label":"Close",onClick:()=>c(),children:"✕"})]})]}),Z("div",{className:"fp-stats-grid",children:[Z("span",{className:"fp-stat-label",children:"Garrison"}),Z("span",{className:"fp-stat-cur",children:[w.npcAlive," / ",w.npcMax]})]}),Z("div",{className:"fp-buttons",children:[w.nextCost!=null?Z("button",{type:"button",className:`upgrade ${e.gold>=w.nextCost?"can":"cant"}`,onClick:()=>u(),children:["Upgrade (",w.nextCost,"g)"]}):Z("button",{type:"button",className:"max",disabled:!0,children:"Max Tier"}),Z("button",{type:"button",className:"sell",onClick:()=>d(),children:["Sell (+",w.refund,"g)"]})]})]}),Z("div",{className:"fp-arrow"})]})]}),y.menuOpen&&Z("div",{id:"mainmenu-overlay",children:Z("div",{className:"menu-card",role:"dialog","aria-modal":"true","aria-label":"Main Menu",children:[Z("div",{className:"menu-header",children:Z("div",{children:[Z("div",{className:"menu-title",children:"TDG — Tower Defense"}),Z("div",{className:"menu-subtitle",children:"Main Menu"})]})}),Z("div",{className:"menu-body",children:[Z("div",{className:"menu-section",children:[Z("span",{className:"menu-label",children:"Saved Run"}),Z("div",{className:"menu-save-box",children:[Z("span",{children:y.savedRun?`Wave ${y.savedRun.waveIndex} · ${y.savedRun.gold}g · ${((J=Ws[y.savedRun.mapId])==null?void 0:J.displayName)??y.savedRun.mapId}`:"No saved game"}),y.savedRun&&Z("button",{type:"button",disabled:!0,children:"Continue"})]})]}),Z("div",{className:"menu-section",children:[Z("label",{className:"menu-label",htmlFor:"menu-world",children:"Select World"}),Z("select",{id:"menu-world",className:"menu-select",value:y.selectedWorldId,onChange:N=>v(N.target.value),children:E.map(N=>Z("option",{value:N.id,children:N.displayName},N.id))})]}),Z("div",{className:"menu-section",children:[Z("span",{className:"menu-label",children:"Controls"}),Z("div",{className:"menu-controls-row",children:[Z("button",{type:"button",className:`speed-btn ${y.controlsInverted?"":"selected"}`,onClick:()=>M(!1),children:"Default"}),Z("button",{type:"button",className:`speed-btn ${y.controlsInverted?"selected":""}`,onClick:()=>M(!0),children:"Inverted"})]})]}),Z("div",{className:"menu-section",children:[Z("span",{className:"menu-label",children:"Current Seed"}),Z("div",{className:"menu-seed-box",children:[Z("span",{className:"menu-seed-value",children:y.seedInfo.value}),Z("span",{className:`menu-seed-badge ${y.seedInfo.source==="default"?"is-default":""}`,children:y.seedInfo.source==="url"?"URL (?seed=)":"Default"})]})]}),Z("button",{id:"menu-start",type:"button",onClick:()=>S(),children:"Start Game"})]}),Z("div",{className:"menu-footer",children:Z("button",{type:"button",className:"menu-privacy-btn",onClick:()=>t(!0),children:"Privacy Policy"})})]})}),i&&Z("div",{id:"privacy-overlay",onClick:()=>t(!1),children:Z("div",{className:"privacy-card",role:"dialog","aria-modal":"true","aria-label":"Privacy Policy",onClick:N=>N.stopPropagation(),children:[Z("div",{className:"privacy-header",children:[Z("span",{className:"privacy-title",children:"Privacy Policy"}),Z("button",{type:"button",className:"fp-close","aria-label":"Close",onClick:()=>t(!1),children:"✕"})]}),Z("div",{className:"privacy-body",children:[Z("h3",{children:"1. General Information & Controller"}),Z("p",{children:"Protecting your personal data is a top priority for us. This browser game is a purely private hobby project with no commercial intent. The operator does not actively collect any personal data such as names or email addresses."}),Z("p",{children:["Responsible for this website: Chrizz",Z("br",{}),"Email: ",Z("a",{href:"mailto:trsatoshi@gmail.com",children:"trsatoshi@gmail.com"})]}),Z("h3",{children:"2. Hosting (Vercel)"}),Z("p",{children:"This website is hosted via the service provider Vercel Inc. (440 N Barranca Ave #4133, Covina, CA 91723, USA)."}),Z("p",{children:"When you access this game, Vercel's web server automatically collects technically necessary connection data (server log files), including your IP address, the time of access, and information about your browser and operating system. This processing is technically required to deliver the game to you safely and reliably (legal basis: Art. 6(1)(f) GDPR – legitimate interest in the secure provision of the website)."}),Z("p",{children:["Vercel also processes data in the USA and is certified under the EU-US Data Privacy Framework, ensuring an adequate level of data protection. Further information can be found in the"," ",Z("a",{href:"https://vercel.com/legal/privacy-policy",target:"_blank",rel:"noopener noreferrer",children:"Vercel Privacy Policy"}),"."]}),Z("h3",{children:"3. Web Analytics (Vercel Web Analytics)"}),Z("p",{children:"To understand how often the game is accessed and on which devices it is played, this website uses Vercel Web Analytics (provided by Vercel Inc.)."}),Z("p",{children:["Vercel Web Analytics does not use cookies and does not store persistent identifiers on your device. Instead, an anonymous hash is generated from the technical data of your request (such as IP address and browser information), which is automatically discarded after 24 hours. As a result, visitors cannot be recognized or tracked across multiple days or across different websites. Only aggregated, anonymous statistics are collected (e.g., page views, approximate location at the country level, device type, and browser). This processing is based on our legitimate interest in the statistical analysis and improvement of this hobby project (Art. 6(1)(f) GDPR). More details can be found in the"," ",Z("a",{href:"https://vercel.com/legal/privacy-policy#web-analytics",target:"_blank",rel:"noopener noreferrer",children:"Vercel Analytics Privacy Documentation"}),"."]}),Z("h3",{children:"4. Local Storage"}),Z("p",{children:"If game progress or settings are saved, this happens exclusively locally in your own browser (Local Storage). This data never leaves your device and cannot be viewed by us."}),Z("h3",{children:"5. Your Rights"}),Z("p",{children:["In principle, you have the right to access, rectification, erasure, restriction of processing, data portability, withdrawal of consent, and objection. If you believe that the processing of your data violates data protection law, you can lodge a complaint with the Austrian Data Protection Authority (Österreichische Datenschutzbehörde, Barichgasse 40–42, 1030 Vienna,"," ",Z("a",{href:"mailto:dsb@dsb.gv.at",children:"dsb@dsb.gv.at"}),")."]})]})]})}),e.gameOver&&Z("div",{id:"gameover",children:Z("div",{className:"gameover-card",children:[Z("div",{className:"gameover-title",children:"Defeat"}),Z("div",{className:"gameover-sub",children:["Your shrine fell on Wave ",e.waveIndex]}),Z("button",{id:"restart",type:"button",onClick:()=>p(),children:"Play Again"})]})})]})}async function cw(){const i=document.createElement("canvas");document.getElementById("app").appendChild(i);const t=F0(),e=t.comps.Tower,n=Bf();let s=nh($t.getState().selectedWorldId,{gold:200,lives:20,seed:n.seed});const r=new Jy(i);await r.start(s.map.id,t,s);let o=null,a=null,c=null,l=null,h=null,f="cannon";function u(){const M=Be[f];if(M&&s.gold>=M.cost)return M.id;const S=Object.values(Be).find(E=>s.gold>=E.cost);return S?S.id:"cannon"}function d(){o=null,a=null,c=null,l=null,h=null,r.clearPlacement(),r.clearSelected(),r.clearHover(),$t.getState().setSelected(null),$t.getState().setSelectedBuilding(null),$t.getState().setBuildMenu(null)}function g(M){Dd(),t.world.clear(),s=nh(M,{gold:200,lives:20,seed:n.seed}),s.map.id!==r.getMapId()?r.loadMap(s.map.id,s):r.setContext(s),x(s),f="cannon",d(),$t.getState().setMessage(""),$t.getState().setStats(s.gold,s.lives,s.waveIndex,s.betweenWaves,!1),ah(t,s,()=>r.renderFrame())}const _={onStartWave:()=>{s.betweenWaves&&(ih(s),p(),m())},onSelectBuildTower:M=>{!h||!Be[M]||(f=M,h={...h,target:{kind:"tower",defId:M}},$t.getState().setBuildMenu(h),r.setPlacement(h.target),r.setSelectedTile(h.col,h.row,Be[M].range))},onSelectBuildBuilding:M=>{if(!h||!Ke[M])return;h={...h,target:{kind:"building",defId:M}},$t.getState().setBuildMenu(h),r.setPlacement(h.target);const S=Xs(M,0).leashRange;r.setSelectedTile(h.col,h.row,S,S<=0)},onConfirmBuild:()=>{if(!h)return;const{col:M,row:S,target:E}=h,T=E.kind==="tower"?v0(t,s,M,S,E.defId):S0(t,s,M,S,E.defId);if(!T.ok){$t.getState().setMessage(wo(T.reason));return}E.kind==="tower"&&(f=E.defId);const w=E.kind==="tower"?Be[E.defId].displayName:Ke[E.defId].displayName;d(),$t.getState().setMessage(`${w} built.`)},onCloseFloat:()=>{d(),$t.getState().setMessage("")},onSpeed:M=>B0(M),onControls:M=>{r.camera.setControls(M)},onSelectWorld:M=>g(M),onStartGame:()=>g($t.getState().selectedWorldId),onRestart:y,onUpgrade:()=>{if(o){const M=x0(t,s,o);if(!M.ok)$t.getState().setMessage(wo(M.reason));else{p();const S=o.get(e);a&&r.spawnLevelPop(a.col,a.row),$t.getState().setMessage(`Upgraded to Lv ${S.tier+1}!`)}}},onSell:()=>{o&&(w0(t,s,o),d(),$t.getState().setMessage("Tower sold."))},onUpgradeBuilding:()=>{if(c){const M=b0(t,s,c);if(!M.ok)$t.getState().setMessage(wo(M.reason));else{m();const S=c.get(t.comps.Building);l&&r.spawnLevelPop(l.col,l.row),$t.getState().setMessage(`Upgraded to Lv ${S.tier+1}!`)}}},onSellBuilding:()=>{c&&(E0(t,s,c),d(),$t.getState().setMessage("Building sold."))},onCycleTarget:()=>{o&&(_0(t,o),p())},onUseCritItem:M=>{if(!o)return;const S=y0(t,s,o,M);if(!S.ok){$t.getState().setMessage(wo(S.reason));return}p();const E=Be[o.get(e).defId];$t.getState().setMessage(`${Ho[M].displayName} applied to ${E.displayName}.`)},onUpgradeHover:M=>{var S;if(a&&o){const E=o.get(e),T=(S=$t.getState().selected)==null?void 0:S.nextRange;r.setSelectedTile(a.col,a.row,M&&T!=null?T:E.range)}}};function p(){var q,z,B;if(!o||!o.has(e))return;const M=o.get(e),S=Be[M.defId],E=(q=S.upgradeTiers)==null?void 0:q[M.tier],T=E?E.cost:null,w=E?M.range*E.rangeMultiplier:null,b=E?M.damage*E.damageMultiplier:null;let C=S.cost;for(let O=0;O<M.tier;O++)C+=((B=(z=S.upgradeTiers)==null?void 0:z[O])==null?void 0:B.cost)??0;const L=Math.floor(C*(s.betweenWaves?1:.7)),D={chance:Math.min(1,S.critChance+M.critBonusChance),boost:S.critBoost+M.critBonusBoost},k=M0(t,o);$t.getState().setSelected({defId:M.defId,tier:M.tier,targeting:M.targeting??"first",range:M.range,damage:M.damage,nextCost:T,nextRange:w,nextDamage:b,refund:L,critChance:D.chance,critBoost:D.boost,critCapChance:k.chance,critCapBoost:k.boost}),a&&r.setSelectedTile(a.col,a.row,M.range)}function m(){if(!c||!c.has(t.comps.Building))return;const M=c.get(t.comps.Building),S=Ke[M.defId];if(!S)return;let E=0;for(const b of M.npcIds){const C=t.world.getEntity(b);C&&!C.has(t.comps.Dead)&&E++}const T=S.upgradeTiers[M.tier],w=Math.floor(M.totalInvested*(s.betweenWaves?1:.7));if($t.getState().setSelectedBuilding({defId:M.defId,tier:M.tier,npcAlive:E,npcMax:Li(M.defId,M.tier).garrisonSize,nextCost:T?T.cost:null,refund:w}),l){const b=Xs(M.defId,M.tier).leashRange;r.setSelectedTile(l.col,l.row,b,b<=0)}}$t.getState().bindHandlers(_),r.camera.setControls($t.getState().controlsInverted),t0(Z(aw,{}),document.getElementById("hud")),n.source==="url"&&$t.getState().setMessage(`Seed: ${n.value}`),r.camera.onHover=M=>{h||r.setHover(M.clientX,M.clientY)};function x(M){M.onWaveCleared=()=>{const S=l0(M);M.gold+=S,M.onGoldChange(M.gold),p(),$t.getState().setMessage(`Wave ${M.waveIndex} cleared! +${S}g bonus.`)},M.onCritItemsChange=S=>$t.getState().setCritItems(S),$t.getState().setCritItems(M.critItems)}x(s),r.camera.onTap=M=>{var L;const S=r.camera.pickGrid(M.clientX,M.clientY);if(!S){d();return}const E=Math.floor(S.x),T=Math.floor(S.y),w=na(t,E,T);if(w){h=null,$t.getState().setBuildMenu(null),r.clearPlacement(),r.clearHover(),c=null,l=null,$t.getState().setSelectedBuilding(null),o=w,a={col:E,row:T};const D=w.get(e);p(),$t.getState().setMessage(`${((L=Be[D.defId])==null?void 0:L.displayName)??D.defId} (Lv ${D.tier+1}) selected.`);return}const b=Rd(t,E,T);if(b){h=null,$t.getState().setBuildMenu(null),r.clearPlacement(),r.clearHover(),o=null,a=null,$t.getState().setSelected(null),c=b,l={col:E,row:T},m();const D=b.get(t.comps.Building),k=Ke[D.defId];$t.getState().setMessage(`${(k==null?void 0:k.displayName)??D.defId} (Lv ${D.tier+1}) selected.`);return}if(yl(t,s,E,T)){if(h&&h.col===E&&h.row===T){d(),$t.getState().setMessage("");return}o=null,a=null,c=null,l=null,$t.getState().setSelected(null),$t.getState().setSelectedBuilding(null);const D=u();h={col:E,row:T,target:{kind:"tower",defId:D}},$t.getState().setBuildMenu(h),r.setPlacement(h.target),r.setHover(M.clientX,M.clientY),r.setSelectedTile(E,T,Be[D].range),$t.getState().setMessage("");return}const C=!!(o||h);d(),$t.getState().setMessage(C?"":"Cannot build there."),r.setHover(M.clientX,M.clientY)};function y(){g($t.getState().selectedWorldId)}ah(t,s,()=>r.renderFrame());const v=()=>{const M=$t.getState(),S=s.lives<=0;(M.gold!==s.gold||M.lives!==s.lives||M.waveIndex!==s.waveIndex||M.betweenWaves!==s.betweenWaves||M.gameOver!==S)&&M.setStats(s.gold,s.lives,s.waveIndex,s.betweenWaves,S),requestAnimationFrame(v)};v(),window.tdg={ctx:s,sim:t,game:r,startWave:ih,getCtx:()=>s,useUI:$t}}cw();function wo(i){switch(i){case"not-enough-gold":return"Not enough gold.";case"invalid-tile":return"Cannot build there.";case"occupied":return"Tile occupied.";case"max-tier":return"Already at max tier.";case"unknown-building":return"Unknown building.";case"no-adjacent-path":return"Guard posts need a free path tile next to them.";case"no-items":return"No crit items.";case"capped":return"This tower's crit is fully stacked.";case"unknown-item":return"Unknown item.";default:return""}}
