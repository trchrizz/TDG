var g0=Object.defineProperty;var _0=(i,t,e)=>t in i?g0(i,t,{enumerable:!0,configurable:!0,writable:!0,value:e}):i[t]=e;var D=(i,t,e)=>_0(i,typeof t!="symbol"?t+"":t,e);(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const o of r.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&n(o)}).observe(document,{childList:!0,subtree:!0});function e(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(s){if(s.ep)return;s.ep=!0;const r=e(s);fetch(s.href,r)}})();var Te,zd,Ii,Lc,Jo,kd,No,Gd,Ul,Dc,_a=Symbol.for("pv"),Qo={},ta=[],v0=/^m(i|n|o|s|text|space)$/,Nl=Array.isArray,Hd=ta.slice,ls=Object.assign;function is(i){i&&i.parentNode&&i.remove()}function Fo(i,t,e,n,s){var r={type:i,props:t,key:e,ref:n,__k:null,__:null,__b:0,__e:null,__c:null,constructor:_a,__v:s||++zd,__i:-1,__u:0};return!s&&Te.vnode&&Te.vnode(r),r}function Li(i){return i.children}function Bo(i,t){this.props=i,this.context=t,this.__g=0}function Bi(i,t){if(t==null)return i.__&&Bi(i.__,i.__i+1);for(var e;t<i.__k.length;t++)if((e=i.__k[t])&&e.__e)return e.__e;return typeof i.type!="function"||i.props.__P?null:Bi(i)}function x0(i){var t,e=i.__v,n=e.__e,s=[],r=[],o=i.__P;o&&((t=ls({constructor:_a},e)).__v=e.__v+1,Te.vnode&&Te.vnode(t),Fl(o,t,e,i.__n,o.namespaceURI,32&e.__u?[n]:null,s,n||Bi(e),32&e.__u,r),t.__v=e.__v,t.__.__k[t.__i]=t,$d(s,t,r),e.__=e.__e=null,t.__e!=n&&Vd(t))}function Vd(i){if((i=i.__)&&i.__c&&!i.props.__P)return i.__e=null,i.__k.some(function(t){return t&&(i.__e=t.__e)}),Vd(i)}function Mh(i){(8&i.__g||(i.__g|=8,Ii.push(i),Jo++))&&Lc==Te.debounceRendering||((Lc=Te.debounceRendering)||queueMicrotask)(Wd)}function Wd(){try{for(var i,t=1;Ii.length;)Ii.length>t&&Ii.sort(kd),i=Ii.shift(),t=Ii.length,8&i.__g&&x0(i)}finally{(Jo=Ii.length)&&(Lc||queueMicrotask)(Wd)}}function Xd(i,t,e,n,s,r,o,a,c,l,h){var f,u,d,g,_,p,m=n.__k||ta,M=t.length;for(c=M0(e,t,m,c,M),f=0;f<M;f++)(d=e.__k[f])!=null&&(u=~d.__i&&m[d.__i]||Qo,d.__i=f,p=Fl(i,d,u,s,r,o,a,c,l,h),g=d.__e,(u.ref!=d.ref||8&u.__u)&&(u.ref&&Bl(u.ref,null,d,u),d.ref&&h.push(d.ref,d.__c||g,d)),_=_||g,4&d.__u?(c=Yd(d,c,i,!u.__v),u.__e&&(u.__e=null)):typeof d.type=="function"&&p!==void 0?c=p:g&&(c=g.nextSibling),d.__u&=-21);return e.__e=_,c}function M0(i,t,e,n,s){var r,o,a,c,l,h,f,u,d,g=e.length,_=g,p=0,m=0,M=i.__k=Array(s);for(r=0;r<s;r++)(o=t[r])!=null&&typeof o!="boolean"&&typeof o!="function"?(typeof o!="object"||o.constructor===String?o=M[r]=Fo(null,o):Nl(o)?o=M[r]=Fo(Li,{children:o}):o.constructor===_a&&o.__b?o=M[r]=Fo(o.type,o.props,o.key,o.ref,o.__v):M[r]=o,c=r+p,o.__=i,o.__b=i.__b+1,a=null,~(l=o.__i=y0(o,e,c,_))&&(_--,(a=e[l])&&(a.__u|=2)),a&&a.__v?(o.__u|=16,l==c-1?p--:l==c+1?p++:l!=c&&(l>c?p--:p++,m=1)):(~l||(s>g?p--:s<g&&p++),typeof o.type!="function"&&(o.__u|=4))):M[r]=null;if(m){for(h=[],f=[],r=0;r<s;r++)if((o=M[r])&&16&o.__u){for(p=0,u=h.length;p<u;)h[d=p+u>>1]<o.__i?p=d+1:u=d;h[p]=o.__i,f[r]=p+1}for(p=h.length;r--;)f[r]&&(f[r]==p?p--:M[r].__u|=4)}if(_)for(r=0;r<g;r++)!(a=e[r])||2&a.__u||(a.__e==n&&(n=Bi(a)),Ol(a,a));return n}function Yd(i,t,e,n){var s,r,o,a;if(typeof i.type=="function"){if(i.props.__P)return t;if(s=i.__k)for(r=0;r<s.length;r++)s[r]&&(s[r].__=i,t=Yd(s[r],t,e,!1));return t}for(t&&!t.parentNode&&(t=Bi(i))&&!t.parentNode&&(t=null),o=i.__e,a=t;a&&a.nodeType==8;)a=a.nextSibling;for(o!=a&&(!n&&e.moveBefore&&o.parentNode?e.moveBefore(o,t):e.insertBefore(o,t||null)),t=o;(t=t&&t.nextSibling)&&t.nodeType==8&&!t.data.startsWith("$s"););return t}function y0(i,t,e,n){var s,r=i.key,o=i.type,a=t[e],c=a&&!(2&a.__u);if(a===null&&r==null||c&&r==a.key&&o==a.type)return e;if(n>(c?1:0)){for(s=e-1;s>=0;s--)if((a=t[s])&&!(2&a.__u)&&r==a.key&&o==a.type)return s;for(s=e+1;s<t.length;s++)if((a=t[s])&&!(2&a.__u)&&r==a.key&&o==a.type)return s}return-1}function yh(i,t,e){e==null&&(e=""),t[0]=="-"?i.setProperty(t,e):i[t]=e}function Kr(i,t,e,n,s){var r,o;if(t=="style")if(typeof e=="string")i.style.cssText=e;else{if(typeof n=="string"&&(i.style.cssText=n=""),n)for(t in n)e&&t in e||yh(i.style,t);if(e)for(t in e)n&&e[t]==n[t]||yh(i.style,t,e[t])}else if(t[0]=="o"&&t[1]=="n")typeof e!="function"&&(e=null),typeof n!="function"&&(n=null),(i.__e||(i.__e={}))[t]=e,e&&n||(o=Dc[t]||(Dc[t]=w0(t)),(i.__a||(i.__a={}))[t]=Ul,r=t!=(t=t.replace(Gd,"$1")),(t=t.slice(2))[0]<"a"&&(t=t.toLowerCase()),e?i.addEventListener(t,o,r):i.removeEventListener(t,o,r));else{if(s=="http://www.w3.org/2000/svg")t=t.replace(/xlink(H|:h)/,"h").replace(/sName$/,"s");else if(t!="width"&&t!="height"&&t!="href"&&t!="list"&&t!="form"&&t!="tabIndex"&&t!="download"&&t!="rowSpan"&&t!="colSpan"&&t!="role"&&t!="popover"&&t in i)try{return void(i[t]=e??"")}catch{}if(typeof e=="function")return;e==null||e===!1&&t[4]!="-"?i.removeAttribute(t):i.setAttribute(t,t=="popover"&&e==1?"":e)}}function w0(i){return function(t){var e=this.__e;if(e){if(e=e[i],t[No]==null)t[No]=Ul++;else if(t[No]<this.__a[i])return;return e(Te.event?Te.event(t):t)}}}function Fl(i,t,e,n,s,r,o,a,c,l){var h,f,u,d,g,_,p,m,M,y,v,E,x,w,A,S,b,T,I=t.type;if(t.constructor!==_a)return null;128&e.__u&&(c=32&e.__u,h=e.__c.__z)&&(t.__u|=c,f=r=[],h.nodeType==8?a=Oo(h,r):r.push(h),a=r[0]||a),(h=Te.__b)&&h(t);t:if(typeof I=="function"){u=o.length;try{if(m=t.props,M=(h=I.prototype)&&h.render,y=(h=I.contextType)&&n[h.__c],v=h?y?y.props.value:h.__:n,(d=e.__c)?(t.__c=d,2&d.__g&&(d.__g|=1)):(M?t.__c=d=new I(m,v):(t.__c=d=new Bo(m,v),d.constructor=I,d.render=b0),y&&y.sub(d),d.state||(d.state={}),d.__n=n,d.__g|=8,d.__h=[],d.__k=[]),M&&(d.__s||(d.__s=d.state),I.getDerivedStateFromProps&&(d.__s==d.state&&(d.__s=ls({},d.__s)),ls(d.__s,I.getDerivedStateFromProps(m,d.__s)))),g=d.props,_=d.state,d.__v=t,e.__c){if(m!==g&&M&&!I.getDerivedStateFromProps&&d.componentWillReceiveProps&&d.componentWillReceiveProps(m,v),t.__v==e.__v&&!(8&d.__g)||!(4&d.__g)&&d.shouldComponentUpdate&&d.shouldComponentUpdate(m,d.__s,v)===!1){t.__v!=e.__v&&(d.props=m,d.state=d.__s,d.__g&=-9),t.__e=e.__e,t.__k=e.__k,t.__k.some(function(F){F&&(F.__=t)}),ta.push.apply(d.__h,d.__k),d.__k=[],d.__h.length&&o.push(d),a=Bi(e);break t}d.componentWillUpdate&&d.componentWillUpdate(m,d.__s,v),M&&d.componentDidUpdate&&d.__h.push(function(){d.componentDidUpdate(g,_,p)})}else M&&!I.getDerivedStateFromProps&&d.componentWillMount&&d.componentWillMount(),M&&d.componentDidMount&&d.__h.push(d.componentDidMount);d.context=v,d.props=m,d.__P=i,d.__g&=-5,E=Te.__r,x=M?25:0;do d.__g&=-9,E&&E(t),h=d.render(d.props,d.state=d.__s,d.context);while(8&d.__g&&++x<25);M&&(ta.push.apply(d.__h,d.__k),d.__k=[]),d.state=d.__s,d.getChildContext&&(n=ls({},n,d.getChildContext())),M&&e.__c&&d.getSnapshotBeforeUpdate&&(p=d.getSnapshotBeforeUpdate(g,_)),w=h&&h.type===Li&&h.key==null?h.props.children:h,m.__P&&(h=a,s=(i=m.__P).namespaceURI,c=r=null,e.props&&e.props.__P!=i&&(e.__k.some(function(F){F&&Ol(F,F)}),e.__k=null),a=e.__k?Bi(e,0):null),a=Xd(i,Nl(w)?w:[w],t,e,n,s,r,o,a,c,l),m.__P&&(t.__e=null,a=h),t.__u&=-161,f&&f.some(is),d.__h.length&&o.push(d),1&d.__g&&(d.__g&=-4)}catch(F){if(o.length=u,t.__v=null,c||r)if(F&&F.then){if(t.__u|=128|c,r){for(~(b=r.indexOf(a||void 0))||(b=r.length);(T=r[b-1])&&T.nodeType==8;)b--;for(;b<r.length;b++)if(T=r[b])if(r[b]=null,A){if(T==S)break}else{if(T.nodeType!=8)break;T.data.startsWith("$s")&&(S=Oo(A=T))}}if(!A){for(;a&&a.nodeType==8&&a.nextSibling;)a=a.nextSibling;A=a}(h=Oo(A=t.__c.__z||(t.__c.__z=A)))?(t.__e=A,a=h):t.__e=a,a=a&&a.nextSibling}else r&&r.some(is);else t.__e=e.__e;t.__k||(t.__k=e.__k||[]),F&&F.then||qd(t),Te.__e(F,t,e)}}else a=t.__e=S0(e.__e,t,e,n,s,r,o,c,l,i);return(h=Te.diffed)&&h(t),a}function Oo(i,t){if(i&&i.nodeType==8&&i.data.startsWith("$s"))for(var e=1;i=i.nextSibling;){if(i.nodeType==8){if(i.data.startsWith("$s"))e++;else if(i.data.startsWith("/$s")&&!--e)return i}t&&t.push(i)}}function qd(i){i&&(i.__c&&(i.__c.__g|=4),i.__k&&i.__k.some(qd))}function $d(i,t,e){for(var n=0;n<e.length;)Bl(e[n++],e[n++],e[n++]);Te.__c&&Te.__c(t,i),i.some(function(s){try{i=s.__h,s.__h=[],i.some(function(r){r.call(s)})}catch(r){Te.__e(r,s.__v)}})}function S0(i,t,e,n,s,r,o,a,c,l){var h,f,u,d,g,_,p,m,M=e.props||Qo,y=t.props,v=t.type;if(v=="svg"?s="http://www.w3.org/2000/svg":v=="math"?s="http://www.w3.org/1998/Math/MathML":s||(s="http://www.w3.org/1999/xhtml"),r){for(h=0;h<r.length;h++)if((g=r[h])&&(v?g.localName==v:g.nodeType==3)){i=g,r[h]=null;break}}if(!i){if(m=l.ownerDocument||document,!v)return m.createTextNode(y);i=m.createElementNS(s,v,y.is?y:l),a&&(Te.__m&&Te.__m(t,r),a=!1),r=null}if(v){if(l=v=="template"&&i.content||i,r=v=="textarea"&&y.defaultValue!=null?null:r&&Hd.call(l.childNodes),!a&&r)for(M={},h=0;h<i.attributes.length;h++)M[(g=i.attributes[h]).name]=g.value;for(h in M)g=M[h],h=="dangerouslySetInnerHTML"?u=g:h=="children"||h in y||h=="value"&&"defaultValue"in y||h=="checked"&&"defaultChecked"in y||Kr(i,h,null,g,s);for(h in y)g=y[h],h=="children"?d=g:h=="dangerouslySetInnerHTML"?f=g:h=="value"?_=g:h=="checked"?p=g:a&&typeof g!="function"||M[h]===g||Kr(i,h,g,M[h],s);f?(a||u&&(f.__html==u.__html||f.__html==i.innerHTML)||(i.innerHTML=f.__html),t.__k=[]):(u&&(i.textContent=""),(v=="foreignObject"||s=="http://www.w3.org/1998/Math/MathML"&&v0.test(v))&&(s="http://www.w3.org/1999/xhtml"),Xd(l,Nl(d)?d:[d],t,e,n,s,r,o,r?r[0]:e.__k&&Bi(e,0),a,c),r&&r.some(is)),a&&v!="textarea"||(h="value",v=="progress"&&_==null?i.removeAttribute(h):_==null||_===i[h]&&(v!="progress"||_)||Kr(i,h,_,M[h],s),h="checked",p!=null&&p!=i[h]&&Kr(i,h,p,M[h],s))}else M===y||a&&i.data==y||(i.data=y);return i}function Bl(i,t,e,n){try{typeof i=="function"?t?t.__x=i(t)||1:n&&(n=n.__c||n.__e)&&(t=n.__x)&&(n.__x=null,typeof t=="function"?t():i(null)):i.current=t}catch(s){Te.__e(s,e)}}function Ol(i,t,e){var n,s,r,o;if(Te.unmount&&Te.unmount(i),!(n=i.ref)||n.current&&n.current!=i.__e||Bl(n,null,t,i),n=i.__c){if(n.componentWillUnmount)try{n.componentWillUnmount()}catch(a){Te.__e(a,t)}n.__P=n.__n=null}if(n=i.__k)for(o=0;o<n.length;o++)n[o]&&Ol(n[o],t,typeof i.type!="function"||e&&!i.props.__P);!e&&(n=i.__c)&&(n=n.__z)&&(s=Oo(n,r=[]))&&(n==i.__e&&r.some(is),is(s),is(n)),e||is(i.__e),i.__e=i.__c=i.__=null}function b0(i,t,e){return this.constructor(i,e)}function E0(i,t){var e,n,s,r;Te.__&&Te.__(i,t),t.nodeType==9&&(t=t.documentElement),n=(e=i&&32&i.__u)?null:t.__k,t.__k=Fo(Li,{children:[i]}),s=[],r=[],Fl(t,t.__k,n||Qo,Qo,t.namespaceURI,n?null:t.firstChild?Hd.call(t.childNodes):null,s,n?n.__e:t.firstChild,e,r),$d(s,t.__k,r),t.__k.props.children=null}Te={__e:function(i,t,e,n){for(var s,r,o;t=t.__;)if((s=t.__c)&&!(1&s.__g)){s.__g|=4;try{if((o=(r=s.constructor)&&r.getDerivedStateFromError)&&s.setState(r.getDerivedStateFromError(i)),s.componentDidCatch&&(s.componentDidCatch(i,n||{}),o=1),o&&8&s.__g)return void(s.__g|=2)}catch(a){i=a}}throw Jo=0,i}},zd=0,Bo.prototype.setState=function(i,t){var e=this.__s;e&&e!=this.state||(e=this.__s=ls({},this.state)),typeof i=="function"&&(i=i(ls({},e),this.props)),i&&(ls(e,i),this.__v&&(t&&this.__k.push(t),Mh(this)))},Bo.prototype.forceUpdate=function(i){this.__v&&(this.__g|=4,i&&this.__h.push(i),Mh(this))},Bo.prototype.render=Li,Ii=[],Jo=0,kd=function(i,t){return i.__v.__b-t.__v.__b},No=Symbol(),Gd=/(PointerCapture)$|Capture$/i,Ul=0,Dc={};var T0=Symbol.for("pv"),A0=0;function z(i,t,e,n,s,r){t||(t={});var o,a,c=t;if("ref"in c&&typeof i!="function")for(a in c={},t)a=="ref"?o=t[a]:c[a]=t[a];var l={type:i,props:c,key:e,ref:o,__k:null,__:null,__b:0,__e:null,__c:null,constructor:T0,__v:--A0,__i:-1,__u:0};return Te.vnode&&Te.vnode(l),l}const ea={critChip:{id:"critChip",displayName:"Crit Chip",kind:"chance",value:.1},critCore:{id:"critCore",displayName:"Crit Core",kind:"boost",value:.1}};function C0(i){let t=i>>>0;return()=>{t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function R0(i,t){const e=C0(t),n=i.width,s=i.height,r=Math.max(1,(n-2)*(s-2)),o=Math.ceil(r*.07),a=Math.ceil(r*.11),c=Math.ceil(r*.07),l=i.waypoints[0],h=i.waypoints[1]??l,f=i.waypoints[i.waypoints.length-1],u=[];let d=0,g=0,_=0;for(let p=1;p<s-1;p++)for(let m=1;m<n-1;m++){const M=p*n+m,y=e(),v=m+.5+(e()-.5)*.2,E=p+.5+(e()-.5)*.2;if(i.tiles[M]===0&&!(M===l||M===h||M===f))if(y<.09&&d<o){d++;const x=.65+e()*.65,w=[];for(let A=0;A<2;A++)w.push({dx:(e()-.5)*.5,dz:(e()-.5)*.5,s:.25+e()*.2});u.push({idx:M,kind:"rock",ox:v,oz:E,rot:e()*Math.PI*2,scale:x,pebbles:w})}else if(y<.22&&g<a){g++;const x=e(),w=x<.5?"pine":x<.8?"oak":"birch";u.push({idx:M,kind:w,ox:v,oz:E,rot:e()*Math.PI*2,scale:.8+e()*.4,pebbles:[]})}else y<.31&&_<c&&(_++,u.push({idx:M,kind:"bush",ox:v,oz:E,rot:e()*Math.PI*2,scale:.9+e()*.5,pebbles:[]}))}return u}function Xr(i){return i.routes??{short:i.waypoints,mid:i.waypoints,long:i.waypoints}}const ze={cannon:{id:"cannon",displayName:"Cannon",cost:50,range:2.5,cooldown:1.2,targeting:"first",payload:{type:"projectile",damage:12,speed:24,radius:.8},critChance:.03,critBoost:1.1,meshRecipe:"cannon",color:[.35,.55,.8],upgradeTiers:[{cost:75,rangeMultiplier:1.15,cooldownMultiplier:.9,damageMultiplier:1.4},{cost:150,rangeMultiplier:1.2,cooldownMultiplier:.85,damageMultiplier:1.6}]},sniper:{id:"sniper",displayName:"Sniper",cost:90,range:4.5,cooldown:2.2,targeting:"strongest",payload:{type:"projectile",damage:40,radius:0,speed:40},critChance:.03,critBoost:1.1,meshRecipe:"sniper",color:[.75,.3,.4],upgradeTiers:[{cost:120,rangeMultiplier:1.2,cooldownMultiplier:.92,damageMultiplier:1.5},{cost:260,rangeMultiplier:1.25,cooldownMultiplier:.9,damageMultiplier:1.8}]},splash:{id:"splash",displayName:"Bomber",cost:80,range:2.8,cooldown:1.8,targeting:"closest",payload:{type:"aoe",damage:8,radius:1.6,speed:18},critChance:.03,critBoost:1.1,meshRecipe:"bomber",color:[.8,.7,.3],upgradeTiers:[{cost:100,rangeMultiplier:1.1,cooldownMultiplier:.9,damageMultiplier:1.3},{cost:200,rangeMultiplier:1.15,cooldownMultiplier:.88,damageMultiplier:1.6}]},frost:{id:"frost",displayName:"Frost",cost:70,range:2.2,cooldown:1,targeting:"closest",payload:{type:"projectile",damage:3,speed:28,status:{type:"slow",factor:.5,duration:1.5}},critChance:.03,critBoost:1.1,meshRecipe:"frost",color:[.4,.75,.85],upgradeTiers:[{cost:90,rangeMultiplier:1.1,cooldownMultiplier:.85,damageMultiplier:1.2},{cost:180,rangeMultiplier:1.15,cooldownMultiplier:.8,damageMultiplier:1.4}]}},na={grunt:{id:"grunt",displayName:"Grunt",reward:5,health:20,speed:2.2,damage:1,critChance:.05,critBoost:2,chanceShort:.25,chanceMid:.5,chanceLong:.25,chanceGoldMulti:.05,chanceElite:.03,immuneChance:0,probItemShield:0,probItemDmgBoost:.02,probItemAtkSpeed:.02,probItemGoldMulti:.03,meleeDamage:6,meleeCooldown:1,meshRecipe:"grunt",color:[.75,.35,.35]},runner:{id:"runner",displayName:"Runner",reward:7,health:12,speed:4.2,damage:1,critChance:.1,critBoost:2,chanceShort:.05,chanceMid:.1,chanceLong:.85,chanceGoldMulti:.1,chanceElite:.05,immuneChance:.25,probItemShield:.02,probItemDmgBoost:.05,probItemAtkSpeed:.05,probItemGoldMulti:.08,meleeDamage:4,meleeCooldown:1,meshRecipe:"runner",color:[.85,.6,.25]},tank:{id:"tank",displayName:"Tank",reward:18,health:90,speed:1.4,damage:3,statusResistance:.5,critChance:0,critBoost:2,chanceShort:.05,chanceMid:.7,chanceLong:.25,chanceGoldMulti:.15,chanceElite:.1,immuneChance:.5,probItemShield:.1,probItemDmgBoost:.1,probItemAtkSpeed:.05,probItemGoldMulti:.15,meleeDamage:12,meleeCooldown:1,meshRecipe:"tank",color:[.45,.6,.4]},boss:{id:"boss",displayName:"Boss",reward:60,health:600,speed:1.2,damage:10,critChance:.25,critBoost:2.5,chanceShort:.03,chanceMid:.91,chanceLong:.06,chanceGoldMulti:1,chanceElite:.5,immuneChance:.75,probItemShield:.5,probItemDmgBoost:.5,probItemAtkSpeed:.25,probItemGoldMulti:1,meleeDamage:25,meleeCooldown:1,meshRecipe:"boss",color:[.6,.25,.7]}},Qe={guard:{id:"guard",displayName:"Guard Post",cost:60,meshRecipe:"guardPost",color:[.23,.51,.96],npcDefId:"guardNpc",garrisonSizes:[1,1,2],needsAdjacentPath:!0,maxEngaged:[1,1,2],upgradeTiers:[{cost:55,healthMultiplier:1.4,damageMultiplier:1.35},{cost:110,healthMultiplier:1.8,damageMultiplier:1.7}]},outpost:{id:"outpost",displayName:"Outpost",cost:110,meshRecipe:"outpost",color:[.85,.25,.22],npcDefId:"raiderNpc",garrisonSizes:[2,2,3],needsAdjacentPath:!1,upgradeTiers:[{cost:90,healthMultiplier:1.45,damageMultiplier:1.4},{cost:180,healthMultiplier:1.9,damageMultiplier:1.75}]}},Zs={guardNpc:{id:"guardNpc",displayName:"Guard",health:80,damage:4,attackCooldown:1,attackRange:.6,critChance:.03,critBoost:1.1,mode:"blocker",meshRecipe:"guardNpc",color:[.23,.51,.96]},raiderNpc:{id:"raiderNpc",displayName:"Raider",health:45,damage:7,attackCooldown:.8,attackRange:.9,critChance:.03,critBoost:1.1,mode:"attacker",leashRange:2.2,moveSpeed:2.8,meshRecipe:"raiderNpc",color:[.94,.27,.27]}},P0=[Qe.guard,Qe.outpost],Ir=20,wh=20;function Ta(i,t){return t.map(([e,n])=>n*i+e)}const Aa={short:[[2,0],[8,0],[8,9],[8,15],[5,15],[5,18],[0,18]],mid:[[2,0],[2,6],[14,6],[14,18],[0,18]],long:[[2,0],[8,0],[8,9],[17,9],[17,15],[5,15],[5,18],[0,18]]},Ca={short:Ta(Ir,Aa.short),mid:Ta(Ir,Aa.mid),long:Ta(Ir,Aa.long)};function I0(i,t,e){const n=new Array(i*t).fill(0);for(const s of[e.short,e.mid,e.long]){for(let r=0;r<s.length-1;r++){let o=s[r]%i,a=Math.floor(s[r]/i);const c=s[r+1]%i,l=Math.floor(s[r+1]/i),h=Math.sign(c-o),f=Math.sign(l-a);for(;o!==c||a!==l;)n[a*i+o]=1,o+=h,a+=f}n[s[s.length-1]]=1}return n}const js={"plain-01":{id:"plain-01",displayName:"Open Fields",width:Ir,height:wh,tiles:I0(Ir,wh,Ca),waypoints:Ca.mid,routes:Ca,startWave:{groups:[{defId:"grunt",count:8,spacing:.8},{defId:"runner",count:4,spacing:.5}]}}},Di=Object.freeze({PHYSICAL:0,BURN:1,ICE:2});function L0(i){let t=i>>>0;return()=>{t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function Zd(i){const t=i.width,e=i.height,n=L0(1337),s=i.waypoints[0],r=i.waypoints[i.waypoints.length-1],o=s%t,a=Math.floor(s/t),c=r%t,l=Math.floor(r/t),h=(_,p)=>{if(_<2||_>t-3||p===a&&_===o||p===l&&_===c)return!0;const m=p*t+_;if(i.tiles[m]===1){const M=p>0&&i.tiles[(p-1)*t+_]===1,y=p<e-1&&i.tiles[(p+1)*t+_]===1;if(M||y)return!0}return!1},f=Math.floor(t/2);let u=f;if(h(u,0))for(let _=1;_<t;_++){if(!h(u+_,0)){u+=_;break}if(!h(u-_,0)){u-=_;break}}const d=[];let g=n()<.5?-1:1;for(let _=0;_<e&&(d.push([u,_]),_!==e-1);_++)if(!(n()<.4)){for(const p of[g,-g]){const m=u+p;if(!(Math.abs(m-f)>1)&&!(h(m,_+1)||h(u,_+1))){d.push([u,_+1]),u=m,g=p;break}}n()<.35&&(g=-g)}return d}const jd=2654435769;function D0(i=jd,t){let e=(t??i)>>>0;const n=()=>{e=e+1831565813>>>0;let s=e;return s=Math.imul(s^s>>>15,s|1),s^=s+Math.imul(s^s>>>7,s|61),((s^s>>>14)>>>0)/4294967296};return{get state(){return e},next:n,int:s=>Math.floor(n()*s),range:(s,r)=>s+n()*(r-s)}}function Sh(i,t={}){const e=js[i];if(!e)throw new Error(`Unknown map: ${i}`);const n=t.seed??jd,s=Zd(e),r=e.tiles.slice(),o=[];for(const[f,u]of s){const d=u*e.width+f;o.push(d),e.tiles[d]!==1&&(r[d]=2)}const a=R0({...e,tiles:r},n);for(const f of a)r[f.idx]=2;const c={...e,tiles:r,scatter:a,river:o},l=new Float32Array(c.width*c.height),h=new Float32Array(c.width*c.height);for(let f=0;f<c.height;f++)for(let u=0;u<c.width;u++){const d=f*c.width+u;l[d]=u+.5,h[d]=f+.5}return{map:c,width:c.width+1,height:c.height+1,tileCenterX:l,tileCenterY:h,gold:t.gold??200,critItems:{},deathEvents:[],lives:t.lives??20,waveIndex:0,waveGroups:[],waveActive:!1,betweenWaves:!0,seed:n,rng:D0(n,t.rngState),nextId:1,onEnemyReachesEnd:()=>{},onGoldChange:()=>{},onCritItemsChange:()=>{},onLivesChange:()=>{},onWaveCleared:()=>{}}}function bh(i){if(i.waveActive)return;i.waveIndex++;const t=i.waveIndex,e=i.map.startWave,n=1+(t-1)*.18,s=1+(t-1)*.04,r=e.groups.map(o=>({defId:o.defId,count:Math.round(o.count*n),spacing:Math.max(.25,o.spacing/s),spawned:0,timer:0,route:o.route}));if(t>=4&&t%4===0&&r.push({defId:"runner",count:Math.round(5+t*.8),spacing:Math.max(.25,.5/s),spawned:0,timer:-.8,route:void 0}),t>=2){const o=t>=5&&t%5===0;r.push({defId:"tank",count:Math.floor(t*(o?.8:.5)),spacing:Math.max(.9,2.2/s),spawned:0,timer:-1.5,route:void 0})}if(t>=6){const o=1+Math.floor((t-6)/4);r.push({defId:"boss",count:o,spacing:Math.max(2,5/s),spawned:0,timer:-3.5,route:void 0})}i.waveGroups=r,i.waveActive=!0,i.betweenWaves=!1}function U0(i){const t=i.waveIndex,e=t>5?3*Math.pow(t-5,1.3):0;return Math.round(30+t*12+e)}class N0{constructor(t,e){D(this,"world");D(this,"id");this.world=t,this.id=e}add(t,e){return this.world.addComponent(t,this.id,e),this}get(t){return this.world.getComponent(t,this.id)}has(t){return this.world.hasComponent(t,this.id)}delete(t){return t===void 0?this.world.removeEntity(this.id):this.world.deleteComponent(t,this.id),this}}class F0{constructor(){D(this,"nextCompId",0);D(this,"nextEntityId",1);D(this,"generation",0);D(this,"entities",new Map);D(this,"componentMap",new Map);D(this,"systems",[])}defineComponent(t,e){const n=e??(()=>null),s={id:this.nextCompId++,factory:n,store:new Map};return Object.defineProperty(s,"name",{value:t,enumerable:!1}),this.componentMap.set(s.id,s),s}createEntity(){const t=this.nextEntityId++,e=new N0(this,t);return this.entities.set(t,e),e}getEntity(t){return this.entities.get(t)}removeEntity(t){if(this.entities.delete(t))for(const e of this.componentMap.values())e.store.delete(t)}query(...t){return this.match(t)}defineSystem(t,e={}){this.systems.push({fn:t,with:e.with?[...e.with]:[],without:e.without?[...e.without]:[]})}step(t,e){const n={dt:t,world:this,ctx:e};for(const s of this.systems){const r=this.match(s.with);if(r.length>0&&s.without.length>0){let o=0;for(const a of r)this.hasAny(a.id,s.without)||(r[o++]=a);r.length=o}s.fn(r,n)}}clear(){this.entities.clear(),this.nextEntityId=1,this.generation++;for(const t of this.componentMap.values())t.store.clear()}addComponent(t,e,n){if(!this.entities.has(e))return;const s=this.componentMap.get(t.id);s.store.set(e,n===void 0?s.factory():n)}getComponent(t,e){return this.componentMap.get(t.id).store.get(e)}hasComponent(t,e){return this.componentMap.get(t.id).store.has(e)}deleteComponent(t,e){this.componentMap.get(t.id).store.delete(e)}hasAny(t,e){for(let n=0;n<e.length;n++)if(e[n].store.has(t))return!0;return!1}match(t){const e=t.length;if(e===0)return[];let n=t[0];for(let o=1;o<e;o++)t[o].store.size<n.store.size&&(n=t[o]);const s=n.store;if(s.size===0)return[];const r=[];for(const o of s.keys()){let a=!0;for(let c=0;c<e;c++){const l=t[c];if(l!==n&&!l.store.has(o)){a=!1;break}}if(a){const c=this.entities.get(o);c&&r.push(c)}}return r}}function B0(){return new F0}function ki(i,t){var s;const e=Qe[i];if(!e)throw new Error(`Unknown building def: ${i}`);const n=t>0?e.upgradeTiers[t-1]:null;return{healthMultiplier:(n==null?void 0:n.healthMultiplier)??1,damageMultiplier:(n==null?void 0:n.damageMultiplier)??1,garrisonSize:e.garrisonSizes[t],maxEngaged:((s=e.maxEngaged)==null?void 0:s[t])??1}}function Ks(i,t){const e=Qe[i];if(!e)throw new Error(`Unknown building def: ${i}`);const n=Zs[e.npcDefId];if(!n)throw new Error(`Unknown npc def: ${e.npcDefId}`);const s=ki(i,t);return{health:n.health*s.healthMultiplier,damage:n.damage*s.damageMultiplier,attackCooldown:n.attackCooldown,attackRange:n.attackRange,leashRange:n.leashRange??0,moveSpeed:n.moveSpeed??0}}function Eh(i,t,e){const n=ze[i];return{chance:Math.min(1,n.critChance+t),boost:n.critBoost+e}}function Kd(i,t){var a;const e=ze[i];let n=e.range,s=e.cooldown,r=e.payload.damage;for(let c=0;c<t;c++){const l=(a=e.upgradeTiers)==null?void 0:a[c];if(!l)break;n*=l.rangeMultiplier,s*=l.cooldownMultiplier,r*=l.damageMultiplier}const o=e.payload;return{range:n,cooldown:s,damage:r,kind:o.type,projectileSpeed:o.speed??0,splashRadius:o.radius??0,status:o.status?o.status.type==="burn"?{kind:"burn",factor:0,damagePerSecond:o.status.damagePerSecond,duration:o.status.duration}:{kind:"slow",factor:o.status.factor,damagePerSecond:0,duration:o.status.duration}:void 0}}function O0(i){return{Position:i.defineComponent("Position"),Velocity:i.defineComponent("Velocity"),Health:i.defineComponent("Health"),Enemy:i.defineComponent("Enemy"),Status:i.defineComponent("Status"),Tower:i.defineComponent("Tower"),Projectile:i.defineComponent("Projectile"),Movable:i.defineComponent("Movable"),Dead:i.defineComponent("Dead"),SpawnPoint:i.defineComponent("SpawnPoint"),Building:i.defineComponent("Building"),Npc:i.defineComponent("Npc")}}function z0(i,t){const{Position:e,Velocity:n,Tower:s,Health:r,Status:o,Dead:a}=t;i.defineSystem((c,{dt:l})=>{for(const h of c){const f=h.get(e),u=h.get(n);f.x+=u.dx*l,f.y+=u.dy*l}},{with:[e,n]}),i.defineSystem((c,{dt:l})=>{for(const h of c){const f=h.get(s);f.cooldownTimer>0&&(f.cooldownTimer=Math.max(0,f.cooldownTimer-l)),f.recoil>0&&(f.recoil=Math.max(0,f.recoil-l*6))}},{with:[s]}),i.defineSystem((c,{dt:l})=>{for(const h of c){const f=h.get(o);f.remaining-=l,f.kind==="burn"&&f.damagePerSecond>0&&(h.get(r).current-=f.damagePerSecond*l),f.remaining<=0&&h.delete(o)}},{with:[o,r],without:[a]})}function k0(){return new Map}function zl(i,t,e,n){const s=[[e,n-1],[e+1,n],[e,n+1],[e-1,n]];for(const[r,o]of s){if(r<0||o<0||r>=i.width||o>=i.height)continue;const a=o*i.width+r;if(i.tiles[a]===1&&!t.has(a))return a}return null}function Jd(i,t,e,n,s){const r=n[e]-t.x,o=s[e]-t.y,a=Math.hypot(r,o)||1,c=r/a,l=o/a,h=Math.floor(t.x+c*.55),f=Math.floor(t.y+l*.55),d=h>=0&&h<i.width&&f>=0&&f<i.height?f*i.width+h:-1,g=Math.floor(t.x),_=Math.floor(t.y),p=g>=0&&g<i.width&&_>=0&&_<i.height?_*i.width+g:-1;return d>=0?d:p}function Qd(i,t,e){const{Npc:n,Dead:s}=e,r=i.get(e.Building),o=ki(r.defId,r.tier).maxEngaged;let a=null,c=1/0;for(const l of r.npcIds){const h=t.getEntity(l);if(!h||h.has(s))continue;const f=h.get(n).engaged;f<o&&f<c&&(a=h,c=f)}return a}function tf(i,t,e){for(const[n,s]of e){const r=i.getEntity(s);(!r||!r.has(t.Building)||r.has(t.Dead)||r.get(t.Building).blockerTileIdx!==n)&&e.delete(n)}}function Uc(i){return i?i.kind==="burn"?Di.BURN:Di.ICE:Di.PHYSICAL}function ia(i,t,e,n,s,r){const{Health:o,Enemy:a,Status:c,Dead:l,Position:h}=i;if(!t||!t.has(o)||t.has(l))return;const f=t.get(o),u=f.current>0;if(f.current-=e,t.has(a)){const p=t.get(a);if(p.hitSeq++,p.hitCrit=s?1:0,p.hitElement=Uc(n),u&&f.current<=0&&r&&t.has(h)){const m=t.get(h);r.deathEvents.push({x:m.x,z:m.y,defId:p.defId,damage:e,element:p.hitElement,crit:s})}}if(!n)return;const d=t.has(a)?t.get(a).statusResistance:0,g=Math.max(0,n.factor*(1-d)),_=n.kind==="burn"?n.damagePerSecond:0;if(t.has(c)){const p=t.get(c);if(p.remaining>0&&p.kind===n.kind){p.factor=Math.max(p.factor,g),p.damagePerSecond=Math.max(p.damagePerSecond,_),p.remaining=Math.max(p.remaining,n.duration);return}}t.add(c,{kind:n.kind,factor:g,damagePerSecond:_,remaining:n.duration})}function G0(i,t){const{Position:e,Velocity:n,Tower:s,Projectile:r,Enemy:o,Movable:a,Dead:c}=t;i.defineSystem((l,{ctx:h})=>{for(const f of l){const u=f.get(s);if(u.cooldownTimer>0||u.targetId==null)continue;const d=i.getEntity(u.targetId);if(!d||!d.has(o)||d.has(c)){u.targetId=null;continue}const g=f.get(e),_=d.get(e);let p=_.x-g.x,m=_.y-g.y;const M=Math.hypot(p,m)||1;if(p/=M,m/=M,u.recoil=1,u.kind==="beam"){const x=Eh(u.defId,u.critBonusChance,u.critBonusBoost),w=x.chance>0&&h.rng.next()<x.chance;ia(t,d,w?u.damage*x.boost:u.damage,u.status,w,h),u.cooldownTimer=u.cooldown;continue}const y=Eh(u.defId,u.critBonusChance,u.critBonusBoost),v=y.chance>0&&h.rng.next()<y.chance,E=i.createEntity();E.add(e,{x:g.x,y:g.y}),E.add(n,{dx:p*u.projectileSpeed,dy:m*u.projectileSpeed}),E.add(r,{targetId:u.targetId,targetX:_.x,targetY:_.y,speed:u.projectileSpeed,damage:v?u.damage*y.boost:u.damage,radius:u.splashRadius,kind:u.kind,crit:v,visual:u.defId==="cannon"?"shell":u.defId==="splash"?"bomb":u.defId==="sniper"?"bullet":u.defId==="frost"?"frost":u.kind==="aoe"?"bomb":"shell",tracer:u.defId==="sniper"||u.defId==="frost",status:u.status}),E.add(a,null),u.cooldownTimer=u.cooldown}},{with:[s,a]})}const Ra=["first","strongest","closest","last"];function H0(i,t){const{Tower:e}=i.comps,n=t.get(e),s=Ra.indexOf(n.targeting??"first");return n.targeting=Ra[(s+1)%Ra.length],n.targetId=null,n.targeting}function kl(i,t,e,n){if(e<0||n<0||e>=t.map.width||n>=t.map.height)return!1;const s=n*t.map.width+e;return t.map.tiles[s]!==0?!1:va(i,e,n)==null}function va(i,t,e){const{Tower:n,Movable:s,Position:r}=i.comps;for(const o of i.world.query(n,s)){const a=o.get(r);if(Math.floor(a.x)===t&&Math.floor(a.y)===e)return o}return null}function V0(i,t,e,n,s){const{Tower:r,Movable:o,Position:a}=i.comps,c=ze[s];if(!c)return{ok:!1,reason:"unknown-tower"};if(t.gold<c.cost)return{ok:!1,reason:"not-enough-gold"};if(!kl(i,t,e,n))return{ok:!1,reason:"invalid-tile"};if(va(i,e,n))return{ok:!1,reason:"occupied"};const l=Kd(s,0),h=i.world.createEntity();return h.add(a,{x:e+.5,y:n+.5}),h.add(r,{defId:c.id,tier:0,targeting:s==="sniper"?"strongest":"first",cooldownTimer:0,targetId:null,recoil:0,range:l.range,cooldown:l.cooldown,damage:l.damage,kind:l.kind,projectileSpeed:l.projectileSpeed,splashRadius:l.splashRadius,status:l.status,critBonusChance:0,critBonusBoost:0}),h.add(o,null),t.gold-=c.cost,t.onGoldChange(t.gold),{ok:!0,entity:h}}function W0(i,t,e){var l;const{Tower:n}=i.comps,s=e.get(n),r=ze[s.defId],o=s.tier,a=(l=r.upgradeTiers)==null?void 0:l[o];if(!a)return{ok:!1,reason:"max-tier"};if(t.gold<a.cost)return{ok:!1,reason:"not-enough-gold"};s.tier=o+1;const c=Kd(s.defId,s.tier);return s.range=c.range,s.cooldown=c.cooldown,s.damage=c.damage,s.kind=c.kind,s.projectileSpeed=c.projectileSpeed,s.splashRadius=c.splashRadius,s.status=c.status,t.gold-=a.cost,t.onGoldChange(t.gold),{ok:!0}}function X0(i,t){const{Tower:e}=i.comps,n=t.get(e),s=ze[n.defId];return{chance:Math.max(0,1-(s.critChance+n.critBonusChance)),boost:Math.max(0,1-n.critBonusBoost)}}function Y0(i,t,e,n){const{Tower:s}=i.comps,r=ea[n];if(!r)return{ok:!1,reason:"unknown-item"};if(!e||!e.has(s))return{ok:!1,reason:"unknown-tower"};if((t.critItems[n]??0)<=0)return{ok:!1,reason:"no-items"};const o=e.get(s),a=ze[o.defId],c=1e-9;if(r.kind==="chance"){const l=1-a.critChance;if(o.critBonusChance>=l-c)return{ok:!1,reason:"capped"};o.critBonusChance=o.critBonusChance+r.value>=l-c?l:o.critBonusChance+r.value}else{if(o.critBonusBoost>=1-c)return{ok:!1,reason:"capped"};o.critBonusBoost=o.critBonusBoost+r.value>=1-c?1:o.critBonusBoost+r.value}return t.critItems[n]--,t.onCritItemsChange(t.critItems),{ok:!0}}function q0(i,t,e){var c,l;const{Tower:n}=i.comps;if(!e||!e.has(n))return{ok:!1,reason:"unknown-tower"};const s=e.get(n),r=ze[s.defId];let o=r.cost;for(let h=0;h<s.tier;h++)o+=((l=(c=r.upgradeTiers)==null?void 0:c[h])==null?void 0:l.cost)??0;const a=t.betweenWaves?1:.7;return o=Math.floor(o*a),t.gold+=o,t.onGoldChange(t.gold),e.delete(),{ok:!0}}function Nc(i,t,e,n,s){if(e<0||n<0||e>=t.map.width||n>=t.map.height)return!1;tf(i.world,i.comps,i.blockers);const r=n*t.map.width+e;if(t.map.tiles[r]!==0||va(i,e,n)||ef(i,e,n))return!1;const o=Qe[s];return!(!o||o.needsAdjacentPath&&zl(t.map,i.blockers,e,n)==null)}function ef(i,t,e){const{Building:n,Position:s}=i.comps;for(const r of i.world.query(n,s)){const o=r.get(s);if(Math.floor(o.x)===t&&Math.floor(o.y)===e)return r}return null}const Th=[[-.22,.22],[.22,.22],[0,-.24]];function nf(i,t,e,n,s,r,o){const a=Qe[n.defId];if(!a||!a.needsAdjacentPath){const v=Th[r%Th.length];return{x:s.x+v[0],y:s.y+v[1]}}if(n.blockerTileIdx==null)return null;let c=t.tileCenterX[n.blockerTileIdx],l=t.tileCenterY[n.blockerTileIdx];if(ki(n.defId,n.tier).garrisonSize<2)return{x:c,y:l};const f=c-s.x,u=l-s.y,d=Math.hypot(f,u)||1,g=f/d,_=u/d,p=r%2===0?-1:1;let m=(g-_)*.16*p,M=(_+g)*.16*p;return((v,E)=>{for(const x of n.npcIds){if(x===o)continue;const w=i.getEntity(x);if(!w||w.has(e.Dead))continue;const A=w.get(e.Position);if(Math.abs(A.x-(c+v))<.15&&Math.abs(A.y-(l+E))<.15)return!0}return!1})(m,M)&&(m=-m,M=-M),c+=m,l+=M,{x:c,y:l}}function Gl(i,t,e,n){const{Position:s,Health:r,Npc:o,Building:a,Dead:c}=e,l=n.get(a),h=Qe[l.defId],f=Zs[h.npcDefId];if(!h||!f)return!1;const u=n.get(s),d=Ks(l.defId,l.tier),g=l.npcIds.length,_=nf(i,t,e,l,u,g),p=_?_.x:u.x,m=_?_.y:u.y,M=i.createEntity();return M.add(s,{x:p,y:m}),M.add(r,{current:d.health,max:d.health}),M.add(o,{defId:f.id,buildingId:n.id,mode:f.mode,attackTimer:0,targetId:null,homeX:p,homeY:m,facingX:h.needsAdjacentPath?1:p-u.x,facingY:h.needsAdjacentPath?0:m-u.y,engaged:0}),M.has(c)?!1:(l.npcIds.push(M.id),!0)}function $0(i,t,e,n,s){const{Building:r,Position:o}=i.comps,a=Qe[s];if(!a)return{ok:!1,reason:"unknown-building"};if(t.gold<a.cost)return{ok:!1,reason:"not-enough-gold"};if(!Nc(i,t,e,n,s))return{ok:!1,reason:"invalid-tile"};const c=i.world.createEntity();c.add(o,{x:e+.5,y:n+.5});let l=null;if(a.needsAdjacentPath){if(l=zl(t.map,i.blockers,e,n),l==null)return{ok:!1,reason:"no-adjacent-path"};i.blockers.set(l,c.id)}c.add(r,{defId:a.id,tier:0,npcIds:[],blockerTileIdx:l,totalInvested:a.cost});const h=ki(a.id,0).garrisonSize;for(let f=0;f<h&&Gl(i.world,t,i.comps,c);f++);return t.gold-=a.cost,t.onGoldChange(t.gold),{ok:!0,entity:c}}function Z0(i,t,e){const{Building:n,Health:s}=i.comps,r=e.get(n),o=Qe[r.defId];if(!o)return{ok:!1,reason:"unknown-building"};const a=o.upgradeTiers[r.tier];if(!a)return{ok:!1,reason:"max-tier"};if(t.gold<a.cost)return{ok:!1,reason:"not-enough-gold"};t.gold-=a.cost,r.tier++,r.totalInvested+=a.cost,t.onGoldChange(t.gold);const c=Ks(r.defId,r.tier),l=e.get(i.comps.Position);r.npcIds.forEach((f,u)=>{const d=i.world.getEntity(f);if(!d||d.has(i.comps.Dead))return;const g=d.get(s);g.max=c.health,g.current=c.health;const _=nf(i.world,t,i.comps,r,l,u,f);if(_){const p=d.get(i.comps.Position);p.x=_.x,p.y=_.y;const m=d.get(i.comps.Npc);m.homeX=_.x,m.homeY=_.y}});const h=ki(r.defId,r.tier).garrisonSize;for(;r.npcIds.length<h&&Gl(i.world,t,i.comps,e););return{ok:!0}}function j0(i,t,e){const{Building:n}=i.comps;if(!e||!e.has(n))return{ok:!1,reason:"unknown-building"};const s=e.get(n);for(const o of s.npcIds){const a=i.world.getEntity(o);a&&a.delete()}s.blockerTileIdx!=null&&i.blockers.delete(s.blockerTileIdx);const r=t.betweenWaves?1:.7;return t.gold+=Math.floor(s.totalInvested*r),t.onGoldChange(t.gold),e.delete(),{ok:!0}}function K0(i,t,e){const{Building:n,Dead:s}=t;let r=!1,o=i.generation;i.defineSystem((a,{ctx:c})=>{i.generation!==o&&(o=i.generation,tf(i,t,e),r=!1);const l=c.waveActive&&!r;r=c.waveActive;for(const h of a){const f=h.get(n);if(f.npcIds=f.npcIds.filter(d=>{const g=i.getEntity(d);return g!=null&&!g.has(s)}),!l)continue;const u=ki(f.defId,f.tier).garrisonSize;for(;f.npcIds.length<u&&Gl(i,c,t,h););}},{with:[n]})}function J0(i,t){const{Npc:e,Health:n,Position:s,Enemy:r,Dead:o,Building:a}=t;i.defineSystem((c,{dt:l,ctx:h})=>{for(const f of c){const u=f.get(e);if(f.has(o))continue;u.attackTimer>0&&(u.attackTimer=Math.max(0,u.attackTimer-l));const d=i.getEntity(u.buildingId);if(!d||d.has(o))continue;const g=d.get(a),_=Ks(g.defId,g.tier),p=f.get(s);if(u.mode==="blocker"){const m=g.blockerTileIdx,M=m!=null?h.tileCenterX[m]:p.x,y=m!=null?h.tileCenterY[m]:p.y;let v=null,E=0,x=!1;for(const w of i.query(r,s)){if(w.has(o))continue;const A=w.get(r),S=w.get(s),b=Math.hypot(S.x-M,S.y-y);if(A.engagedNpcId===f.id){v=w,E=b,x=!0;break}v==null&&b<=1.2&&(v=w,E=b)}if(v!=null){const w=v.get(s),A=w.x-p.x,S=w.y-p.y,b=Math.hypot(A,S)||1;if(u.facingX=A/b,u.facingY=S/b,u.targetId=v.id,(x?E<=1.35:E<=_.attackRange)&&u.attackTimer<=0){const I=Zs[u.defId],F=I.critChance>0&&h.rng.next()<I.critChance;ia(t,v,F?_.damage*I.critBoost:_.damage,null,F,h),u.attackTimer=_.attackCooldown}}else u.targetId=null}else{const m=Math.hypot(p.x-u.homeX,p.y-u.homeY);let M=null,y=0;for(const v of i.query(r,s)){if(v.has(o))continue;const E=v.get(s);if(Math.hypot(E.x-u.homeX,E.y-u.homeY)>_.leashRange)continue;const w=Math.hypot(E.x-p.x,E.y-p.y);(M==null||w<y)&&(M=v,y=w)}if(M!=null){const v=M.get(s),E=v.x-p.x,x=v.y-p.y,w=Math.hypot(E,x)||1;if(u.facingX=E/w,u.facingY=x/w,u.targetId=M.id,y<=_.attackRange){if(u.attackTimer<=0){const A=Zs[u.defId],S=A.critChance>0&&h.rng.next()<A.critChance;ia(t,M,S?_.damage*A.critBoost:_.damage,null,S,h),u.attackTimer=_.attackCooldown}}else p.x+=E/w*_.moveSpeed*l,p.y+=x/w*_.moveSpeed*l}else if(u.targetId=null,m>.02){const v=(u.homeX-p.x)/m,E=(u.homeY-p.y)/m;u.facingX=v,u.facingY=E,p.x+=v*_.moveSpeed*l,p.y+=E*_.moveSpeed*l}}}},{with:[e,n],without:[o]})}function Q0(i,t,e){const{Npc:n,Position:s,Enemy:r,Dead:o}=t;i.defineSystem((a,{dt:c,ctx:l})=>{const h=Xr(l.map);for(const f of i.query(n))f.has(o)||(f.get(n).engaged=0);for(const f of a){if(f.has(o))continue;const u=f.get(r);if(u.engagedNpcId==null)continue;const d=i.getEntity(u.engagedNpcId);d&&!d.has(o)&&d.get(n).engaged++}for(const f of a){if(f.has(o))continue;const u=f.get(r);if(u.engagedNpcId!=null)continue;const d=f.get(s),g=h[u.route]??h.mid,_=g.length-1,p=g[Math.min(u.waypointIndex,_)],m=Jd(l.map,d,p,l.tileCenterX,l.tileCenterY);if(m<0)continue;const M=e.get(m);if(M==null)continue;const y=i.getEntity(M);if(!y||y.has(o))continue;const v=Qd(y,i,t);v!=null&&(u.engagedNpcId=v.id,u.meleeTimer=0,v.get(n).engaged++)}for(const f of a){if(f.has(o))continue;const u=f.get(r);if(u.engagedNpcId==null)continue;const d=i.getEntity(u.engagedNpcId),g=f.get(s);if(!d||d.has(o)){u.engagedNpcId=null;continue}const _=d.get(s);if(Math.hypot(g.x-_.x,g.y-_.y)>1.35){u.engagedNpcId=null;continue}const p=na[u.defId];u.meleeTimer-=c,u.meleeTimer<=0&&(u.meleeTimer=p.meleeCooldown,ia(t,d,p.meleeDamage,null,!1,l))}},{with:[r,s],without:[o]})}function tp(i,t,e){const{Position:n,Velocity:s,Enemy:r,Movable:o,Status:a,Dead:c}=t;i.defineSystem((l,{dt:h,ctx:f})=>{const u=Xr(f.map);for(const d of l){const g=d.get(n),_=d.get(s),p=d.get(r),m=u[p.route]??u.mid,M=m.length-1;if(p.engagedNpcId!=null){const E=i.getEntity(p.engagedNpcId);if(E!=null&&!E.has(c)){_.dx=0,_.dy=0;continue}p.engagedNpcId=null}else{const E=m[Math.min(p.waypointIndex,M)],x=Jd(f.map,g,E,f.tileCenterX,f.tileCenterY);if(x>=0){const w=e.get(x);if(w!=null){const A=i.getEntity(w);if((A!=null&&!A.has(c)?Qd(A,i,t):null)!=null){_.dx=0,_.dy=0;continue}}}}let y=p.speed;if(d.has(a)){const E=d.get(a);E.kind==="slow"&&E.remaining>0&&(y*=Math.max(.1,1-E.factor))}let v=y*h;for(;v>0&&p.waypointIndex<=M;){const E=m[p.waypointIndex],x=f.tileCenterX[E],w=f.tileCenterY[E],A=x-g.x,S=w-g.y,b=Math.hypot(A,S);if(b<=Math.max(.06,v)){if(g.x=x,g.y=w,v-=b,p.waypointIndex++,p.waypointIndex>M){_.dx=0,_.dy=0,f.lives=Math.max(0,f.lives-p.damage),f.onLivesChange(f.lives),f.onEnemyReachesEnd(),d.add(c,null);break}}else{_.dx=A/b*y,_.dy=S/b*y;break}}}},{with:[n,s,r,o],without:[c]})}class ep{constructor(t=4){D(this,"cellSize");D(this,"cellW");D(this,"cellH");D(this,"map",new Map);D(this,"_px",new Float32Array(0));D(this,"_py",new Float32Array(0));this.cellSize=t,this.cellW=0,this.cellH=0}resize(t,e){const n=Math.max(1,Math.ceil(t/this.cellSize)),s=Math.max(1,Math.ceil(e/this.cellSize));n!==this.cellW||s!==this.cellH?(this.cellW=n,this.cellH=s,this.map.clear()):this.clear()}key(t,e){return e*this.cellW+t}clampCell(t,e){return t=Math.max(0,Math.min(this.cellW-1,t)),e=Math.max(0,Math.min(this.cellH-1,e)),{cx:t,cy:e}}insert(t,e,n){const{cx:s,cy:r}=this.clampCell(Math.floor(e/this.cellSize),Math.floor(n/this.cellSize));let o=this.map.get(this.key(s,r));o||(o=new Set,this.map.set(this.key(s,r),o)),o.add(t)}clear(){for(const t of this.map.values())t.clear()}query(t,e,n,s){s.length=0;const r=Math.max(0,Math.floor((t-n)/this.cellSize)),o=Math.min(this.cellW-1,Math.floor((t+n)/this.cellSize)),a=Math.max(0,Math.floor((e-n)/this.cellSize)),c=Math.min(this.cellH-1,Math.floor((e+n)/this.cellSize)),l=n*n;for(let f=a;f<=c;f++)for(let u=r;u<=o;u++){const d=this.map.get(this.key(u,f));if(d)for(const g of d)s.push(g)}let h=s.length;for(let f=0;f<h;f++){const u=this._px[s[f]]-t,d=this._py[s[f]]-e;u*u+d*d>l&&(s[f]=s[--h],f--)}s.length=h}setPositions(t,e){this._px=t,this._py=e}}function np(i,t){const{Position:e,Tower:n,Health:s,Enemy:r,Dead:o}=t,a=new ep(4);let c=new Float32Array(4096),l=new Float32Array(4096);const h=[];function f(u){if(u<c.length)return;let d=c.length*2;for(;d<=u;)d*=2;const g=new Float32Array(d),_=new Float32Array(d);g.set(c),_.set(l),c=g,l=_}i.defineSystem((u,{ctx:d})=>{a.resize(d.width,d.height);for(const g of i.query(e,r)){if(g.has(o))continue;const _=g.get(e);f(g.id),c[g.id]=_.x,l[g.id]=_.y,a.insert(g.id,_.x,_.y)}a.setPositions(c,l)},{}),i.defineSystem((u,{ctx:d})=>{const g=Xr(d.map);a.setPositions(c,l);for(const _ of u){const p=_.get(n),m=_.get(e),M=p.range*p.range;if(p.targetId!=null){const E=i.getEntity(p.targetId);if(E&&E.has(r)&&E.has(e)&&!E.has(o)){const x=E.get(e),w=x.x-m.x,A=x.y-m.y;if(w*w+A*A<=M)continue}}h.length=0,a.query(m.x,m.y,p.range,h);let y=null,v=1/0;for(let E=0;E<h.length;E++){const x=i.getEntity(h[E]);if(!x||!x.has(r)||x.has(o))continue;const w=x.get(r),A=x.get(e),S=A.x-m.x,b=A.y-m.y,T=S*S+b*b;if(T>M)continue;let I;switch(p.targeting){case"closest":I=T;break;case"strongest":I=-x.get(s).current;break;case"last":{const F=g[w.route]??g.mid,k=F[Math.min(w.waypointIndex,F.length-1)],q=Math.hypot(d.tileCenterX[k]-A.x,d.tileCenterY[k]-A.y);I=w.waypointIndex-q*.01;break}case"first":default:{const F=g[w.route]??g.mid,k=F[Math.min(w.waypointIndex,F.length-1)],q=Math.hypot(d.tileCenterX[k]-A.x,d.tileCenterY[k]-A.y);I=-w.waypointIndex+q*.01;break}}I<v&&(v=I,y=x.id)}p.targetId=y}},{with:[e,n]})}function ip(i,t){const{Position:e,Velocity:n,Projectile:s,Enemy:r,Health:o,Status:a,Movable:c,Dead:l}=t;function h(g,_,p,m,M){if(!_.has(r)||!_.has(e))return;const y=_.get(e);g.deathEvents.push({x:y.x,z:y.y,defId:_.get(r).defId,damage:p,element:Uc(m),crit:M})}i.defineSystem((g,{dt:_,ctx:p})=>{for(const m of g){const M=m.get(s),y=m.get(e),v=M.targetId!=null?i.getEntity(M.targetId):null;if(v&&v.has(r)&&v.has(e)&&!v.has(l)){const b=v.get(e);M.targetX=b.x,M.targetY=b.y}if(M.targetX==null||M.targetY==null){m.delete();continue}const E=M.targetX-y.x,x=M.targetY-y.y,w=Math.hypot(E,x),A=Math.max(.4,M.speed*_);if(w<=A){f(M,{x:M.targetX,y:M.targetY},p),m.delete();continue}const S=m.get(n);S.dx=E/w*M.speed,S.dy=x/w*M.speed}},{with:[e,n,s,c]});function f(g,_,p){if(g.kind==="aoe"&&g.radius>0){const m=g.radius*g.radius;for(const M of i.query(r,o,c)){if(M.has(l))continue;const y=M.get(e),v=y.x-_.x,E=y.y-_.y;if(v*v+E*E<=m){const x=M.get(o),w=x.current>0;x.current-=g.damage,u(M,g.status,g.crit),w&&x.current<=0&&h(p,M,g.damage,g.status,g.crit),d(M,g.status)}}}else{const m=g.targetId!=null?i.getEntity(g.targetId):null;if(m&&m.has(o)&&!m.has(l)){const M=m.get(o),y=M.current>0;M.current-=g.damage,u(m,g.status,g.crit),y&&M.current<=0&&h(p,m,g.damage,g.status,g.crit),d(m,g.status)}}}function u(g,_,p){if(!g.has(r))return;const m=g.get(r);m.hitSeq++,m.hitCrit=p?1:0,m.hitElement=Uc(_)}function d(g,_){if(!_)return;const p=g.has(r)?g.get(r).statusResistance:0,m=Math.max(0,_.factor*(1-p)),M=_.kind==="burn"?_.damagePerSecond:0;if(g.has(a)){const y=g.get(a);if(y.remaining>0&&y.kind===_.kind){y.factor=Math.max(y.factor,m),y.damagePerSecond=Math.max(y.damagePerSecond,M),y.remaining=Math.max(y.remaining,_.duration);return}}g.add(a,{kind:_.kind,factor:m,damagePerSecond:M,remaining:_.duration})}}function sp(i,t){const{Position:e,Velocity:n,Enemy:s,Health:r,Movable:o,Dead:a}=t;i.defineSystem((u,{dt:d,ctx:g})=>{if(g.waveActive){let _=!0;for(const p of g.waveGroups)if(p.spawned<p.count){for(p.timer+=d;p.timer>=p.spacing&&p.spawned<p.count;)p.timer-=p.spacing,h(g,p.defId,p.route),p.spawned++;p.spawned<p.count&&(_=!1)}_&&c()===0&&f(g)}},{});function c(){let u=0;for(const d of i.query(s,o))d.has(a)||u++;return u}function l(u,d){const g=d.chanceShort+d.chanceMid+d.chanceLong;if(g<=0)return"mid";let _=u.rng.next()*g;return(_-=d.chanceShort)<0?"short":(_-=d.chanceMid)<0?"mid":"long"}function h(u,d,g){const _=na[d];if(!_)return;const p=Math.max(1,u.waveIndex),m=1+(p-1)*.16+Math.pow(Math.max(0,p-6),1.6)*.12,M=1+Math.min(.45,(p-1)*.018),y=Math.max(1,Math.round(_.reward*(1+(p-1)*.04)/(1+(p-1)*.02))),v=g??l(u,_),x=Xr(u.map)[v][0],w=i.createEntity();w.add(e,{x:u.tileCenterX[x],y:u.tileCenterY[x]}),w.add(n,{dx:0,dy:0}),w.add(r,{current:Math.round(_.health*m),max:Math.round(_.health*m)}),w.add(s,{defId:_.id,route:v,waypointIndex:0,reward:y,damage:_.damage,statusResistance:Math.min(.85,(_.statusResistance??0)+Math.max(0,p-8)*.015),speed:_.speed*M*.5,engagedNpcId:null,meleeTimer:0,hitSeq:0,hitElement:Di.PHYSICAL,hitCrit:0}),w.add(o,null)}function f(u){u.waveActive=!1,u.betweenWaves=!0,u.waveGroups=[],u.onWaveCleared()}}function rp(i,t){const{Health:e,Enemy:n,Dead:s}=t;i.defineSystem((r,{ctx:o})=>{let a=!1;for(const c of r)c.get(e).current<=0&&(c.has(n)&&(o.gold+=c.get(n).reward,a=!0),c.add(s,null));a&&o.onGoldChange(o.gold)},{with:[e],without:[s]}),i.defineSystem(r=>{for(const o of r)o.delete()},{with:[s]})}function op(i,t,e){K0(i,t,e),J0(i,t),Q0(i,t,e),tp(i,t,e),np(i,t),G0(i,t),ip(i,t),sp(i,t),rp(i,t)}function ap(){const i=B0(),t=O0(i);z0(i,t);const e=k0();return op(i,t,e),{world:i,comps:t,blockers:e}}const Pa=1/60,Ah=8;let Fc=null,zo=null,Hs=0,ko=0,sf=1,Hl=!1,Lr=0,Bc=()=>{};function Ch(i,t,e){of(),Fc=i,zo=t,Bc=e,Hs=0,Hl=!0,ko=performance.now(),Lr=requestAnimationFrame(rf)}function rf(i){if(!Hl||!Fc||!zo)return;if(Lr=requestAnimationFrame(rf),zo.lives<=0){ko=i,Hs=0,Bc();return}const t=Math.min(.25,Math.max(0,(i-ko)/1e3));Hs+=t*sf,ko=i;let e=0;for(;Hs>=Pa&&e<Ah;)Fc.world.step(Pa,zo),Hs-=Pa,e++;e===Ah&&(Hs=0),Bc()}function cp(i){sf=i}function of(){Hl=!1,Lr&&(cancelAnimationFrame(Lr),Lr=0)}/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Vl="170",lp=0,Rh=1,hp=2,af=1,cf=2,hi=3,Oi=0,fn=1,sn=2,pi=0,Xs=1,on=2,sa=3,Ph=4,up=5,es=100,dp=101,fp=102,pp=103,mp=104,gp=200,_p=201,vp=202,xp=203,Oc=204,zc=205,Mp=206,yp=207,wp=208,Sp=209,bp=210,Ep=211,Tp=212,Ap=213,Cp=214,kc=0,Gc=1,Hc=2,Js=3,Vc=4,Wc=5,Xc=6,Yc=7,lf=0,Rp=1,Pp=2,Ni=0,hf=1,uf=2,df=3,Wl=4,Ip=5,ff=6,pf=7,mf=300,Qs=301,tr=302,qc=303,$c=304,xa=306,zr=1e3,ss=1001,Zc=1002,Cn=1003,Lp=1004,Jr=1005,Fn=1006,Ia=1007,rs=1008,xi=1009,gf=1010,_f=1011,kr=1012,Xl=1013,ds=1014,ti=1015,mi=1016,Yl=1017,ql=1018,er=1020,vf=35902,xf=1021,Mf=1022,Yn=1023,yf=1024,wf=1025,Ys=1026,nr=1027,$l=1028,Zl=1029,Sf=1030,jl=1031,Kl=1033,Go=33776,Ho=33777,Vo=33778,Wo=33779,jc=35840,Kc=35841,Jc=35842,Qc=35843,tl=36196,el=37492,nl=37496,il=37808,sl=37809,rl=37810,ol=37811,al=37812,cl=37813,ll=37814,hl=37815,ul=37816,dl=37817,fl=37818,pl=37819,ml=37820,gl=37821,Xo=36492,_l=36494,vl=36495,bf=36283,xl=36284,Ml=36285,yl=36286,Dp=3200,Up=3201,Ef=0,Np=1,Qn="",wn="srgb",ar="srgb-linear",Ma="linear",Me="srgb",Ms=7680,Ih=519,Fp=512,Bp=513,Op=514,Tf=515,zp=516,kp=517,Gp=518,Hp=519,Lh=35044,_n=35048,Dh="300 es",di=2e3,ra=2001;class cr{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;const n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;const s=this._listeners[t];if(s!==void 0){const r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;const n=this._listeners[t.type];if(n!==void 0){t.target=this;const s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}}const ln=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],La=Math.PI/180,wl=180/Math.PI;function Yr(){const i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(ln[i&255]+ln[i>>8&255]+ln[i>>16&255]+ln[i>>24&255]+"-"+ln[t&255]+ln[t>>8&255]+"-"+ln[t>>16&15|64]+ln[t>>24&255]+"-"+ln[e&63|128]+ln[e>>8&255]+"-"+ln[e>>16&255]+ln[e>>24&255]+ln[n&255]+ln[n>>8&255]+ln[n>>16&255]+ln[n>>24&255]).toLowerCase()}function nn(i,t,e){return Math.max(t,Math.min(e,i))}function Vp(i,t){return(i%t+t)%t}function Da(i,t,e){return(1-e)*i+e*t}function gr(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function yn(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}class Zt{constructor(t=0,e=0){Zt.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(nn(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class se{constructor(t,e,n,s,r,o,a,c,l){se.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l)}set(t,e,n,s,r,o,a,c,l){const h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=c,h[6]=n,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],h=n[4],f=n[7],u=n[2],d=n[5],g=n[8],_=s[0],p=s[3],m=s[6],M=s[1],y=s[4],v=s[7],E=s[2],x=s[5],w=s[8];return r[0]=o*_+a*M+c*E,r[3]=o*p+a*y+c*x,r[6]=o*m+a*v+c*w,r[1]=l*_+h*M+f*E,r[4]=l*p+h*y+f*x,r[7]=l*m+h*v+f*w,r[2]=u*_+d*M+g*E,r[5]=u*p+d*y+g*x,r[8]=u*m+d*v+g*w,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8];return e*o*h-e*a*l-n*r*h+n*a*c+s*r*l-s*o*c}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],f=h*o-a*l,u=a*c-h*r,d=l*r-o*c,g=e*f+n*u+s*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/g;return t[0]=f*_,t[1]=(s*l-h*n)*_,t[2]=(a*n-s*o)*_,t[3]=u*_,t[4]=(h*e-s*c)*_,t[5]=(s*r-a*e)*_,t[6]=d*_,t[7]=(n*c-l*e)*_,t[8]=(o*e-n*r)*_,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){const c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+t,-s*l,s*c,-s*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Ua.makeScale(t,e)),this}rotate(t){return this.premultiply(Ua.makeRotation(-t)),this}translate(t,e){return this.premultiply(Ua.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const Ua=new se;function Af(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function oa(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Wp(){const i=oa("canvas");return i.style.display="block",i}const Uh={};function Ar(i){i in Uh||(Uh[i]=!0,console.warn(i))}function Xp(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function Yp(i){const t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function qp(i){const t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const he={enabled:!0,workingColorSpace:ar,spaces:{},convert:function(i,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===Me&&(i.r=gi(i.r),i.g=gi(i.g),i.b=gi(i.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(i.applyMatrix3(this.spaces[t].toXYZ),i.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===Me&&(i.r=qs(i.r),i.g=qs(i.g),i.b=qs(i.b))),i},fromWorkingColorSpace:function(i,t){return this.convert(i,this.workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Qn?Ma:this.spaces[i].transfer},getLuminanceCoefficients:function(i,t=this.workingColorSpace){return i.fromArray(this.spaces[t].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,t,e){return i.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function gi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function qs(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}const Nh=[.64,.33,.3,.6,.15,.06],Fh=[.2126,.7152,.0722],Bh=[.3127,.329],Oh=new se().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),zh=new se().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);he.define({[ar]:{primaries:Nh,whitePoint:Bh,transfer:Ma,toXYZ:Oh,fromXYZ:zh,luminanceCoefficients:Fh,workingColorSpaceConfig:{unpackColorSpace:wn},outputColorSpaceConfig:{drawingBufferColorSpace:wn}},[wn]:{primaries:Nh,whitePoint:Bh,transfer:Me,toXYZ:Oh,fromXYZ:zh,luminanceCoefficients:Fh,outputColorSpaceConfig:{drawingBufferColorSpace:wn}}});let ys;class $p{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{ys===void 0&&(ys=oa("canvas")),ys.width=t.width,ys.height=t.height;const n=ys.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=ys}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=oa("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=gi(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(gi(e[n]/255)*255):e[n]=gi(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let Zp=0;class Cf{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Zp++}),this.uuid=Yr(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Na(s[o].image)):r.push(Na(s[o]))}else r=Na(s);n.url=r}return e||(t.images[this.uuid]=n),n}}function Na(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?$p.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let jp=0;class pn extends cr{constructor(t=pn.DEFAULT_IMAGE,e=pn.DEFAULT_MAPPING,n=ss,s=ss,r=Fn,o=rs,a=Yn,c=xi,l=pn.DEFAULT_ANISOTROPY,h=Qn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:jp++}),this.uuid=Yr(),this.name="",this.source=new Cf(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new Zt(0,0),this.repeat=new Zt(1,1),this.center=new Zt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new se,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==mf)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case zr:t.x=t.x-Math.floor(t.x);break;case ss:t.x=t.x<0?0:1;break;case Zc:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case zr:t.y=t.y-Math.floor(t.y);break;case ss:t.y=t.y<0?0:1;break;case Zc:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}pn.DEFAULT_IMAGE=null;pn.DEFAULT_MAPPING=mf;pn.DEFAULT_ANISOTROPY=1;class ye{constructor(t=0,e=0,n=0,s=1){ye.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r;const c=t.elements,l=c[0],h=c[4],f=c[8],u=c[1],d=c[5],g=c[9],_=c[2],p=c[6],m=c[10];if(Math.abs(h-u)<.01&&Math.abs(f-_)<.01&&Math.abs(g-p)<.01){if(Math.abs(h+u)<.1&&Math.abs(f+_)<.1&&Math.abs(g+p)<.1&&Math.abs(l+d+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const y=(l+1)/2,v=(d+1)/2,E=(m+1)/2,x=(h+u)/4,w=(f+_)/4,A=(g+p)/4;return y>v&&y>E?y<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(y),s=x/n,r=w/n):v>E?v<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),n=x/s,r=A/s):E<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(E),n=w/r,s=A/r),this.set(n,s,r,e),this}let M=Math.sqrt((p-g)*(p-g)+(f-_)*(f-_)+(u-h)*(u-h));return Math.abs(M)<.001&&(M=1),this.x=(p-g)/M,this.y=(f-_)/M,this.z=(u-h)/M,this.w=Math.acos((l+d+m-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Kp extends cr{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new ye(0,0,t,e),this.scissorTest=!1,this.viewport=new ye(0,0,t,e);const s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Fn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const r=new pn(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];const o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,s=t.textures.length;n<s;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;const e=Object.assign({},t.texture.image);return this.texture.source=new Cf(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class qn extends Kp{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class Rf extends pn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Cn,this.minFilter=Cn,this.wrapR=ss,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class Jp extends pn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Cn,this.minFilter=Cn,this.wrapR=ss,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class An{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let c=n[s+0],l=n[s+1],h=n[s+2],f=n[s+3];const u=r[o+0],d=r[o+1],g=r[o+2],_=r[o+3];if(a===0){t[e+0]=c,t[e+1]=l,t[e+2]=h,t[e+3]=f;return}if(a===1){t[e+0]=u,t[e+1]=d,t[e+2]=g,t[e+3]=_;return}if(f!==_||c!==u||l!==d||h!==g){let p=1-a;const m=c*u+l*d+h*g+f*_,M=m>=0?1:-1,y=1-m*m;if(y>Number.EPSILON){const E=Math.sqrt(y),x=Math.atan2(E,m*M);p=Math.sin(p*x)/E,a=Math.sin(a*x)/E}const v=a*M;if(c=c*p+u*v,l=l*p+d*v,h=h*p+g*v,f=f*p+_*v,p===1-a){const E=1/Math.sqrt(c*c+l*l+h*h+f*f);c*=E,l*=E,h*=E,f*=E}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=f}static multiplyQuaternionsFlat(t,e,n,s,r,o){const a=n[s],c=n[s+1],l=n[s+2],h=n[s+3],f=r[o],u=r[o+1],d=r[o+2],g=r[o+3];return t[e]=a*g+h*f+c*d-l*u,t[e+1]=c*g+h*u+l*f-a*d,t[e+2]=l*g+h*d+a*u-c*f,t[e+3]=h*g-a*f-c*u-l*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(s/2),f=a(r/2),u=c(n/2),d=c(s/2),g=c(r/2);switch(o){case"XYZ":this._x=u*h*f+l*d*g,this._y=l*d*f-u*h*g,this._z=l*h*g+u*d*f,this._w=l*h*f-u*d*g;break;case"YXZ":this._x=u*h*f+l*d*g,this._y=l*d*f-u*h*g,this._z=l*h*g-u*d*f,this._w=l*h*f+u*d*g;break;case"ZXY":this._x=u*h*f-l*d*g,this._y=l*d*f+u*h*g,this._z=l*h*g+u*d*f,this._w=l*h*f-u*d*g;break;case"ZYX":this._x=u*h*f-l*d*g,this._y=l*d*f+u*h*g,this._z=l*h*g-u*d*f,this._w=l*h*f+u*d*g;break;case"YZX":this._x=u*h*f+l*d*g,this._y=l*d*f+u*h*g,this._z=l*h*g-u*d*f,this._w=l*h*f-u*d*g;break;case"XZY":this._x=u*h*f-l*d*g,this._y=l*d*f-u*h*g,this._z=l*h*g+u*d*f,this._w=l*h*f+u*d*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],c=e[9],l=e[2],h=e[6],f=e[10],u=n+a+f;if(u>0){const d=.5/Math.sqrt(u+1);this._w=.25/d,this._x=(h-c)*d,this._y=(r-l)*d,this._z=(o-s)*d}else if(n>a&&n>f){const d=2*Math.sqrt(1+n-a-f);this._w=(h-c)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+l)/d}else if(a>f){const d=2*Math.sqrt(1+a-n-f);this._w=(r-l)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(c+h)/d}else{const d=2*Math.sqrt(1+f-n-a);this._w=(o-s)/d,this._x=(r+l)/d,this._y=(c+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(nn(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,c=e._y,l=e._z,h=e._w;return this._x=n*h+o*a+s*l-r*c,this._y=s*h+o*c+r*a-n*l,this._z=r*h+o*l+n*c-s*a,this._w=o*h-n*a-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,s=this._y,r=this._z,o=this._w;let a=o*t._w+n*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;const c=1-a*a;if(c<=Number.EPSILON){const d=1-e;return this._w=d*o+e*this._w,this._x=d*n+e*this._x,this._y=d*s+e*this._y,this._z=d*r+e*this._z,this.normalize(),this}const l=Math.sqrt(c),h=Math.atan2(l,a),f=Math.sin((1-e)*h)/l,u=Math.sin(e*h)/l;return this._w=o*f+this._w*u,this._x=n*f+this._x*u,this._y=s*f+this._y*u,this._z=r*f+this._z*u,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class U{constructor(t=0,e=0,n=0){U.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(kh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(kh.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){const e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*s-a*n),h=2*(a*e-r*s),f=2*(r*n-o*e);return this.x=e+c*l+o*f-a*h,this.y=n+c*h+a*l-r*f,this.z=s+c*f+r*h-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Fa.copy(this).projectOnVector(t),this.sub(Fa)}reflect(t){return this.sub(Fa.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(nn(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Fa=new U,kh=new An;class _s{constructor(t=new U(1/0,1/0,1/0),e=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Gn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Gn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=Gn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Gn):Gn.fromBufferAttribute(r,o),Gn.applyMatrix4(t.matrixWorld),this.expandByPoint(Gn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Qr.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Qr.copy(n.boundingBox)),Qr.applyMatrix4(t.matrixWorld),this.union(Qr)}const s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Gn),Gn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(_r),to.subVectors(this.max,_r),ws.subVectors(t.a,_r),Ss.subVectors(t.b,_r),bs.subVectors(t.c,_r),bi.subVectors(Ss,ws),Ei.subVectors(bs,Ss),Hi.subVectors(ws,bs);let e=[0,-bi.z,bi.y,0,-Ei.z,Ei.y,0,-Hi.z,Hi.y,bi.z,0,-bi.x,Ei.z,0,-Ei.x,Hi.z,0,-Hi.x,-bi.y,bi.x,0,-Ei.y,Ei.x,0,-Hi.y,Hi.x,0];return!Ba(e,ws,Ss,bs,to)||(e=[1,0,0,0,1,0,0,0,1],!Ba(e,ws,Ss,bs,to))?!1:(eo.crossVectors(bi,Ei),e=[eo.x,eo.y,eo.z],Ba(e,ws,Ss,bs,to))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Gn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Gn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ri[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ri[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ri[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ri[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ri[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ri[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ri[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ri[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ri),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const ri=[new U,new U,new U,new U,new U,new U,new U,new U],Gn=new U,Qr=new _s,ws=new U,Ss=new U,bs=new U,bi=new U,Ei=new U,Hi=new U,_r=new U,to=new U,eo=new U,Vi=new U;function Ba(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Vi.fromArray(i,r);const a=s.x*Math.abs(Vi.x)+s.y*Math.abs(Vi.y)+s.z*Math.abs(Vi.z),c=t.dot(Vi),l=e.dot(Vi),h=n.dot(Vi);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}const Qp=new _s,vr=new U,Oa=new U;class lr{constructor(t=new U,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):Qp.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;vr.subVectors(t,this.center);const e=vr.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(vr,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Oa.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(vr.copy(t.center).add(Oa)),this.expandByPoint(vr.copy(t.center).sub(Oa))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const oi=new U,za=new U,no=new U,Ti=new U,ka=new U,io=new U,Ga=new U;class Pf{constructor(t=new U,e=new U(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,oi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=oi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(oi.copy(this.origin).addScaledVector(this.direction,e),oi.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){za.copy(t).add(e).multiplyScalar(.5),no.copy(e).sub(t).normalize(),Ti.copy(this.origin).sub(za);const r=t.distanceTo(e)*.5,o=-this.direction.dot(no),a=Ti.dot(this.direction),c=-Ti.dot(no),l=Ti.lengthSq(),h=Math.abs(1-o*o);let f,u,d,g;if(h>0)if(f=o*c-a,u=o*a-c,g=r*h,f>=0)if(u>=-g)if(u<=g){const _=1/h;f*=_,u*=_,d=f*(f+o*u+2*a)+u*(o*f+u+2*c)+l}else u=r,f=Math.max(0,-(o*u+a)),d=-f*f+u*(u+2*c)+l;else u=-r,f=Math.max(0,-(o*u+a)),d=-f*f+u*(u+2*c)+l;else u<=-g?(f=Math.max(0,-(-o*r+a)),u=f>0?-r:Math.min(Math.max(-r,-c),r),d=-f*f+u*(u+2*c)+l):u<=g?(f=0,u=Math.min(Math.max(-r,-c),r),d=u*(u+2*c)+l):(f=Math.max(0,-(o*r+a)),u=f>0?r:Math.min(Math.max(-r,-c),r),d=-f*f+u*(u+2*c)+l);else u=o>0?-r:r,f=Math.max(0,-(o*u+a)),d=-f*f+u*(u+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(za).addScaledVector(no,u),d}intersectSphere(t,e){oi.subVectors(t.center,this.origin);const n=oi.dot(this.direction),s=oi.dot(oi)-n*n,r=t.radius*t.radius;if(s>r)return null;const o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,c;const l=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,u=this.origin;return l>=0?(n=(t.min.x-u.x)*l,s=(t.max.x-u.x)*l):(n=(t.max.x-u.x)*l,s=(t.min.x-u.x)*l),h>=0?(r=(t.min.y-u.y)*h,o=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,o=(t.min.y-u.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),f>=0?(a=(t.min.z-u.z)*f,c=(t.max.z-u.z)*f):(a=(t.max.z-u.z)*f,c=(t.min.z-u.z)*f),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,oi)!==null}intersectTriangle(t,e,n,s,r){ka.subVectors(e,t),io.subVectors(n,t),Ga.crossVectors(ka,io);let o=this.direction.dot(Ga),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Ti.subVectors(this.origin,t);const c=a*this.direction.dot(io.crossVectors(Ti,io));if(c<0)return null;const l=a*this.direction.dot(ka.cross(Ti));if(l<0||c+l>o)return null;const h=-a*Ti.dot(Ga);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class ce{constructor(t,e,n,s,r,o,a,c,l,h,f,u,d,g,_,p){ce.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l,h,f,u,d,g,_,p)}set(t,e,n,s,r,o,a,c,l,h,f,u,d,g,_,p){const m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=s,m[1]=r,m[5]=o,m[9]=a,m[13]=c,m[2]=l,m[6]=h,m[10]=f,m[14]=u,m[3]=d,m[7]=g,m[11]=_,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ce().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,s=1/Es.setFromMatrixColumn(t,0).length(),r=1/Es.setFromMatrixColumn(t,1).length(),o=1/Es.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){const u=o*h,d=o*f,g=a*h,_=a*f;e[0]=c*h,e[4]=-c*f,e[8]=l,e[1]=d+g*l,e[5]=u-_*l,e[9]=-a*c,e[2]=_-u*l,e[6]=g+d*l,e[10]=o*c}else if(t.order==="YXZ"){const u=c*h,d=c*f,g=l*h,_=l*f;e[0]=u+_*a,e[4]=g*a-d,e[8]=o*l,e[1]=o*f,e[5]=o*h,e[9]=-a,e[2]=d*a-g,e[6]=_+u*a,e[10]=o*c}else if(t.order==="ZXY"){const u=c*h,d=c*f,g=l*h,_=l*f;e[0]=u-_*a,e[4]=-o*f,e[8]=g+d*a,e[1]=d+g*a,e[5]=o*h,e[9]=_-u*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){const u=o*h,d=o*f,g=a*h,_=a*f;e[0]=c*h,e[4]=g*l-d,e[8]=u*l+_,e[1]=c*f,e[5]=_*l+u,e[9]=d*l-g,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){const u=o*c,d=o*l,g=a*c,_=a*l;e[0]=c*h,e[4]=_-u*f,e[8]=g*f+d,e[1]=f,e[5]=o*h,e[9]=-a*h,e[2]=-l*h,e[6]=d*f+g,e[10]=u-_*f}else if(t.order==="XZY"){const u=o*c,d=o*l,g=a*c,_=a*l;e[0]=c*h,e[4]=-f,e[8]=l*h,e[1]=u*f+_,e[5]=o*h,e[9]=d*f-g,e[2]=g*f-d,e[6]=a*h,e[10]=_*f+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(tm,t,em)}lookAt(t,e,n){const s=this.elements;return bn.subVectors(t,e),bn.lengthSq()===0&&(bn.z=1),bn.normalize(),Ai.crossVectors(n,bn),Ai.lengthSq()===0&&(Math.abs(n.z)===1?bn.x+=1e-4:bn.z+=1e-4,bn.normalize(),Ai.crossVectors(n,bn)),Ai.normalize(),so.crossVectors(bn,Ai),s[0]=Ai.x,s[4]=so.x,s[8]=bn.x,s[1]=Ai.y,s[5]=so.y,s[9]=bn.y,s[2]=Ai.z,s[6]=so.z,s[10]=bn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],h=n[1],f=n[5],u=n[9],d=n[13],g=n[2],_=n[6],p=n[10],m=n[14],M=n[3],y=n[7],v=n[11],E=n[15],x=s[0],w=s[4],A=s[8],S=s[12],b=s[1],T=s[5],I=s[9],F=s[13],k=s[2],q=s[6],G=s[10],L=s[14],B=s[3],K=s[7],st=s[11],gt=s[15];return r[0]=o*x+a*b+c*k+l*B,r[4]=o*w+a*T+c*q+l*K,r[8]=o*A+a*I+c*G+l*st,r[12]=o*S+a*F+c*L+l*gt,r[1]=h*x+f*b+u*k+d*B,r[5]=h*w+f*T+u*q+d*K,r[9]=h*A+f*I+u*G+d*st,r[13]=h*S+f*F+u*L+d*gt,r[2]=g*x+_*b+p*k+m*B,r[6]=g*w+_*T+p*q+m*K,r[10]=g*A+_*I+p*G+m*st,r[14]=g*S+_*F+p*L+m*gt,r[3]=M*x+y*b+v*k+E*B,r[7]=M*w+y*T+v*q+E*K,r[11]=M*A+y*I+v*G+E*st,r[15]=M*S+y*F+v*L+E*gt,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],c=t[9],l=t[13],h=t[2],f=t[6],u=t[10],d=t[14],g=t[3],_=t[7],p=t[11],m=t[15];return g*(+r*c*f-s*l*f-r*a*u+n*l*u+s*a*d-n*c*d)+_*(+e*c*d-e*l*u+r*o*u-s*o*d+s*l*h-r*c*h)+p*(+e*l*f-e*a*d-r*o*f+n*o*d+r*a*h-n*l*h)+m*(-s*a*h-e*c*f+e*a*u+s*o*f-n*o*u+n*c*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],f=t[9],u=t[10],d=t[11],g=t[12],_=t[13],p=t[14],m=t[15],M=f*p*l-_*u*l+_*c*d-a*p*d-f*c*m+a*u*m,y=g*u*l-h*p*l-g*c*d+o*p*d+h*c*m-o*u*m,v=h*_*l-g*f*l+g*a*d-o*_*d-h*a*m+o*f*m,E=g*f*c-h*_*c-g*a*u+o*_*u+h*a*p-o*f*p,x=e*M+n*y+s*v+r*E;if(x===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const w=1/x;return t[0]=M*w,t[1]=(_*u*r-f*p*r-_*s*d+n*p*d+f*s*m-n*u*m)*w,t[2]=(a*p*r-_*c*r+_*s*l-n*p*l-a*s*m+n*c*m)*w,t[3]=(f*c*r-a*u*r-f*s*l+n*u*l+a*s*d-n*c*d)*w,t[4]=y*w,t[5]=(h*p*r-g*u*r+g*s*d-e*p*d-h*s*m+e*u*m)*w,t[6]=(g*c*r-o*p*r-g*s*l+e*p*l+o*s*m-e*c*m)*w,t[7]=(o*u*r-h*c*r+h*s*l-e*u*l-o*s*d+e*c*d)*w,t[8]=v*w,t[9]=(g*f*r-h*_*r-g*n*d+e*_*d+h*n*m-e*f*m)*w,t[10]=(o*_*r-g*a*r+g*n*l-e*_*l-o*n*m+e*a*m)*w,t[11]=(h*a*r-o*f*r-h*n*l+e*f*l+o*n*d-e*a*d)*w,t[12]=E*w,t[13]=(h*_*s-g*f*s+g*n*u-e*_*u-h*n*p+e*f*p)*w,t[14]=(g*a*s-o*_*s-g*n*c+e*_*c+o*n*p-e*a*p)*w,t[15]=(o*f*s-h*a*s+h*n*c-e*f*c-o*n*u+e*a*u)*w,this}scale(t){const e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,c=t.z,l=r*o,h=r*a;return this.set(l*o+n,l*a-s*c,l*c+s*a,0,l*a+s*c,h*a+n,h*c-s*o,0,l*c-s*a,h*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){const s=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,l=r+r,h=o+o,f=a+a,u=r*l,d=r*h,g=r*f,_=o*h,p=o*f,m=a*f,M=c*l,y=c*h,v=c*f,E=n.x,x=n.y,w=n.z;return s[0]=(1-(_+m))*E,s[1]=(d+v)*E,s[2]=(g-y)*E,s[3]=0,s[4]=(d-v)*x,s[5]=(1-(u+m))*x,s[6]=(p+M)*x,s[7]=0,s[8]=(g+y)*w,s[9]=(p-M)*w,s[10]=(1-(u+_))*w,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){const s=this.elements;let r=Es.set(s[0],s[1],s[2]).length();const o=Es.set(s[4],s[5],s[6]).length(),a=Es.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],Hn.copy(this);const l=1/r,h=1/o,f=1/a;return Hn.elements[0]*=l,Hn.elements[1]*=l,Hn.elements[2]*=l,Hn.elements[4]*=h,Hn.elements[5]*=h,Hn.elements[6]*=h,Hn.elements[8]*=f,Hn.elements[9]*=f,Hn.elements[10]*=f,e.setFromRotationMatrix(Hn),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,s,r,o,a=di){const c=this.elements,l=2*r/(e-t),h=2*r/(n-s),f=(e+t)/(e-t),u=(n+s)/(n-s);let d,g;if(a===di)d=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===ra)d=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=h,c[9]=u,c[13]=0,c[2]=0,c[6]=0,c[10]=d,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=di){const c=this.elements,l=1/(e-t),h=1/(n-s),f=1/(o-r),u=(e+t)*l,d=(n+s)*h;let g,_;if(a===di)g=(o+r)*f,_=-2*f;else if(a===ra)g=r*f,_=-1*f;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-u,c[1]=0,c[5]=2*h,c[9]=0,c[13]=-d,c[2]=0,c[6]=0,c[10]=_,c[14]=-g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const Es=new U,Hn=new ce,tm=new U(0,0,0),em=new U(1,1,1),Ai=new U,so=new U,bn=new U,Gh=new ce,Hh=new An;class Pn{constructor(t=0,e=0,n=0,s=Pn.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const s=t.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],h=s[9],f=s[2],u=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(nn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(u,l),this._z=0);break;case"YXZ":this._x=Math.asin(-nn(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(nn(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-nn(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(nn(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-nn(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Gh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Gh,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Hh.setFromEuler(this),this.setFromQuaternion(Hh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Pn.DEFAULT_ORDER="XYZ";class If{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let nm=0;const Vh=new U,Ts=new An,ai=new ce,ro=new U,xr=new U,im=new U,sm=new An,Wh=new U(1,0,0),Xh=new U(0,1,0),Yh=new U(0,0,1),qh={type:"added"},rm={type:"removed"},As={type:"childadded",child:null},Ha={type:"childremoved",child:null};class qe extends cr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:nm++}),this.uuid=Yr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=qe.DEFAULT_UP.clone();const t=new U,e=new Pn,n=new An,s=new U(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ce},normalMatrix:{value:new se}}),this.matrix=new ce,this.matrixWorld=new ce,this.matrixAutoUpdate=qe.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=qe.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new If,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ts.setFromAxisAngle(t,e),this.quaternion.multiply(Ts),this}rotateOnWorldAxis(t,e){return Ts.setFromAxisAngle(t,e),this.quaternion.premultiply(Ts),this}rotateX(t){return this.rotateOnAxis(Wh,t)}rotateY(t){return this.rotateOnAxis(Xh,t)}rotateZ(t){return this.rotateOnAxis(Yh,t)}translateOnAxis(t,e){return Vh.copy(t).applyQuaternion(this.quaternion),this.position.add(Vh.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Wh,t)}translateY(t){return this.translateOnAxis(Xh,t)}translateZ(t){return this.translateOnAxis(Yh,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ai.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?ro.copy(t):ro.set(t,e,n);const s=this.parent;this.updateWorldMatrix(!0,!1),xr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ai.lookAt(xr,ro,this.up):ai.lookAt(ro,xr,this.up),this.quaternion.setFromRotationMatrix(ai),s&&(ai.extractRotation(s.matrixWorld),Ts.setFromRotationMatrix(ai),this.quaternion.premultiply(Ts.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(qh),As.child=t,this.dispatchEvent(As),As.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(rm),Ha.child=t,this.dispatchEvent(Ha),Ha.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ai.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ai.multiply(t.parent.matrixWorld)),t.applyMatrix4(ai),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(qh),As.child=t,this.dispatchEvent(As),As.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){const o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(xr,t,im),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(xr,sm,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){const f=c[l];r(t.shapes,f)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(t.materials,this.material[c]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){const c=this.animations[a];s.animations.push(r(t.animations,c))}}if(e){const a=o(t.geometries),c=o(t.materials),l=o(t.textures),h=o(t.images),f=o(t.shapes),u=o(t.skeletons),d=o(t.animations),g=o(t.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),f.length>0&&(n.shapes=f),u.length>0&&(n.skeletons=u),d.length>0&&(n.animations=d),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){const c=[];for(const l in a){const h=a[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const s=t.children[n];this.add(s.clone())}return this}}qe.DEFAULT_UP=new U(0,1,0);qe.DEFAULT_MATRIX_AUTO_UPDATE=!0;qe.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Vn=new U,ci=new U,Va=new U,li=new U,Cs=new U,Rs=new U,$h=new U,Wa=new U,Xa=new U,Ya=new U,qa=new ye,$a=new ye,Za=new ye;class Xn{constructor(t=new U,e=new U,n=new U){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Vn.subVectors(t,e),s.cross(Vn);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Vn.subVectors(s,e),ci.subVectors(n,e),Va.subVectors(t,e);const o=Vn.dot(Vn),a=Vn.dot(ci),c=Vn.dot(Va),l=ci.dot(ci),h=ci.dot(Va),f=o*l-a*a;if(f===0)return r.set(0,0,0),null;const u=1/f,d=(l*c-a*h)*u,g=(o*h-a*c)*u;return r.set(1-d-g,g,d)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,li)===null?!1:li.x>=0&&li.y>=0&&li.x+li.y<=1}static getInterpolation(t,e,n,s,r,o,a,c){return this.getBarycoord(t,e,n,s,li)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,li.x),c.addScaledVector(o,li.y),c.addScaledVector(a,li.z),c)}static getInterpolatedAttribute(t,e,n,s,r,o){return qa.setScalar(0),$a.setScalar(0),Za.setScalar(0),qa.fromBufferAttribute(t,e),$a.fromBufferAttribute(t,n),Za.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(qa,r.x),o.addScaledVector($a,r.y),o.addScaledVector(Za,r.z),o}static isFrontFacing(t,e,n,s){return Vn.subVectors(n,e),ci.subVectors(t,e),Vn.cross(ci).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Vn.subVectors(this.c,this.b),ci.subVectors(this.a,this.b),Vn.cross(ci).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return Xn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return Xn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return Xn.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return Xn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Xn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,s=this.b,r=this.c;let o,a;Cs.subVectors(s,n),Rs.subVectors(r,n),Wa.subVectors(t,n);const c=Cs.dot(Wa),l=Rs.dot(Wa);if(c<=0&&l<=0)return e.copy(n);Xa.subVectors(t,s);const h=Cs.dot(Xa),f=Rs.dot(Xa);if(h>=0&&f<=h)return e.copy(s);const u=c*f-h*l;if(u<=0&&c>=0&&h<=0)return o=c/(c-h),e.copy(n).addScaledVector(Cs,o);Ya.subVectors(t,r);const d=Cs.dot(Ya),g=Rs.dot(Ya);if(g>=0&&d<=g)return e.copy(r);const _=d*l-c*g;if(_<=0&&l>=0&&g<=0)return a=l/(l-g),e.copy(n).addScaledVector(Rs,a);const p=h*g-d*f;if(p<=0&&f-h>=0&&d-g>=0)return $h.subVectors(r,s),a=(f-h)/(f-h+(d-g)),e.copy(s).addScaledVector($h,a);const m=1/(p+_+u);return o=_*m,a=u*m,e.copy(n).addScaledVector(Cs,o).addScaledVector(Rs,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const Lf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ci={h:0,s:0,l:0},oo={h:0,s:0,l:0};function ja(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}class H{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=wn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,he.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=he.workingColorSpace){return this.r=t,this.g=e,this.b=n,he.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=he.workingColorSpace){if(t=Vp(t,1),e=nn(e,0,1),n=nn(n,0,1),e===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=ja(o,r,t+1/3),this.g=ja(o,r,t),this.b=ja(o,r,t-1/3)}return he.toWorkingColorSpace(this,s),this}setStyle(t,e=wn){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=wn){const n=Lf[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=gi(t.r),this.g=gi(t.g),this.b=gi(t.b),this}copyLinearToSRGB(t){return this.r=qs(t.r),this.g=qs(t.g),this.b=qs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=wn){return he.fromWorkingColorSpace(hn.copy(this),t),Math.round(nn(hn.r*255,0,255))*65536+Math.round(nn(hn.g*255,0,255))*256+Math.round(nn(hn.b*255,0,255))}getHexString(t=wn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=he.workingColorSpace){he.fromWorkingColorSpace(hn.copy(this),e);const n=hn.r,s=hn.g,r=hn.b,o=Math.max(n,s,r),a=Math.min(n,s,r);let c,l;const h=(a+o)/2;if(a===o)c=0,l=0;else{const f=o-a;switch(l=h<=.5?f/(o+a):f/(2-o-a),o){case n:c=(s-r)/f+(s<r?6:0);break;case s:c=(r-n)/f+2;break;case r:c=(n-s)/f+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=he.workingColorSpace){return he.fromWorkingColorSpace(hn.copy(this),e),t.r=hn.r,t.g=hn.g,t.b=hn.b,t}getStyle(t=wn){he.fromWorkingColorSpace(hn.copy(this),t);const e=hn.r,n=hn.g,s=hn.b;return t!==wn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Ci),this.setHSL(Ci.h+t,Ci.s+e,Ci.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Ci),t.getHSL(oo);const n=Da(Ci.h,oo.h,e),s=Da(Ci.s,oo.s,e),r=Da(Ci.l,oo.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const hn=new H;H.NAMES=Lf;let om=0;class hr extends cr{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:om++}),this.uuid=Yr(),this.name="",this.blending=Xs,this.side=Oi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Oc,this.blendDst=zc,this.blendEquation=es,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new H(0,0,0),this.blendAlpha=0,this.depthFunc=Js,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Ih,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ms,this.stencilZFail=Ms,this.stencilZPass=Ms,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Xs&&(n.blending=this.blending),this.side!==Oi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Oc&&(n.blendSrc=this.blendSrc),this.blendDst!==zc&&(n.blendDst=this.blendDst),this.blendEquation!==es&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Js&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Ih&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ms&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Ms&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Ms&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const o=[];for(const a in r){const c=r[a];delete c.metadata,o.push(c)}return o}if(e){const r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class Fe extends hr{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new H(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Pn,this.combine=lf,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const He=new U,ao=new Zt;class De{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Lh,this.updateRanges=[],this.gpuType=ti,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)ao.fromBufferAttribute(this,e),ao.applyMatrix3(t),this.setXY(e,ao.x,ao.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)He.fromBufferAttribute(this,e),He.applyMatrix3(t),this.setXYZ(e,He.x,He.y,He.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)He.fromBufferAttribute(this,e),He.applyMatrix4(t),this.setXYZ(e,He.x,He.y,He.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)He.fromBufferAttribute(this,e),He.applyNormalMatrix(t),this.setXYZ(e,He.x,He.y,He.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)He.fromBufferAttribute(this,e),He.transformDirection(t),this.setXYZ(e,He.x,He.y,He.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=gr(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=yn(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=gr(e,this.array)),e}setX(t,e){return this.normalized&&(e=yn(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=gr(e,this.array)),e}setY(t,e){return this.normalized&&(e=yn(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=gr(e,this.array)),e}setZ(t,e){return this.normalized&&(e=yn(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=gr(e,this.array)),e}setW(t,e){return this.normalized&&(e=yn(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=yn(e,this.array),n=yn(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=yn(e,this.array),n=yn(n,this.array),s=yn(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=yn(e,this.array),n=yn(n,this.array),s=yn(s,this.array),r=yn(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Lh&&(t.usage=this.usage),t}}class Df extends De{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class Uf extends De{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class re extends De{constructor(t,e,n){super(new Float32Array(t),e,n)}}let am=0;const Ln=new ce,Ka=new qe,Ps=new U,En=new _s,Mr=new _s,je=new U;class Ue extends cr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:am++}),this.uuid=Yr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Af(t)?Uf:Df)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new se().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Ln.makeRotationFromQuaternion(t),this.applyMatrix4(Ln),this}rotateX(t){return Ln.makeRotationX(t),this.applyMatrix4(Ln),this}rotateY(t){return Ln.makeRotationY(t),this.applyMatrix4(Ln),this}rotateZ(t){return Ln.makeRotationZ(t),this.applyMatrix4(Ln),this}translate(t,e,n){return Ln.makeTranslation(t,e,n),this.applyMatrix4(Ln),this}scale(t,e,n){return Ln.makeScale(t,e,n),this.applyMatrix4(Ln),this}lookAt(t){return Ka.lookAt(t),Ka.updateMatrix(),this.applyMatrix4(Ka.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ps).negate(),this.translate(Ps.x,Ps.y,Ps.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let s=0,r=t.length;s<r;s++){const o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new re(n,3))}else{for(let n=0,s=e.count;n<s;n++){const r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new _s);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){const r=e[n];En.setFromBufferAttribute(r),this.morphTargetsRelative?(je.addVectors(this.boundingBox.min,En.min),this.boundingBox.expandByPoint(je),je.addVectors(this.boundingBox.max,En.max),this.boundingBox.expandByPoint(je)):(this.boundingBox.expandByPoint(En.min),this.boundingBox.expandByPoint(En.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new lr);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new U,1/0);return}if(t){const n=this.boundingSphere.center;if(En.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){const a=e[r];Mr.setFromBufferAttribute(a),this.morphTargetsRelative?(je.addVectors(En.min,Mr.min),En.expandByPoint(je),je.addVectors(En.max,Mr.max),En.expandByPoint(je)):(En.expandByPoint(Mr.min),En.expandByPoint(Mr.max))}En.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)je.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(je));if(e)for(let r=0,o=e.length;r<o;r++){const a=e[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)je.fromBufferAttribute(a,l),c&&(Ps.fromBufferAttribute(t,l),je.add(Ps)),s=Math.max(s,n.distanceToSquared(je))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new De(new Float32Array(4*n.count),4));const o=this.getAttribute("tangent"),a=[],c=[];for(let A=0;A<n.count;A++)a[A]=new U,c[A]=new U;const l=new U,h=new U,f=new U,u=new Zt,d=new Zt,g=new Zt,_=new U,p=new U;function m(A,S,b){l.fromBufferAttribute(n,A),h.fromBufferAttribute(n,S),f.fromBufferAttribute(n,b),u.fromBufferAttribute(r,A),d.fromBufferAttribute(r,S),g.fromBufferAttribute(r,b),h.sub(l),f.sub(l),d.sub(u),g.sub(u);const T=1/(d.x*g.y-g.x*d.y);isFinite(T)&&(_.copy(h).multiplyScalar(g.y).addScaledVector(f,-d.y).multiplyScalar(T),p.copy(f).multiplyScalar(d.x).addScaledVector(h,-g.x).multiplyScalar(T),a[A].add(_),a[S].add(_),a[b].add(_),c[A].add(p),c[S].add(p),c[b].add(p))}let M=this.groups;M.length===0&&(M=[{start:0,count:t.count}]);for(let A=0,S=M.length;A<S;++A){const b=M[A],T=b.start,I=b.count;for(let F=T,k=T+I;F<k;F+=3)m(t.getX(F+0),t.getX(F+1),t.getX(F+2))}const y=new U,v=new U,E=new U,x=new U;function w(A){E.fromBufferAttribute(s,A),x.copy(E);const S=a[A];y.copy(S),y.sub(E.multiplyScalar(E.dot(S))).normalize(),v.crossVectors(x,S);const T=v.dot(c[A])<0?-1:1;o.setXYZW(A,y.x,y.y,y.z,T)}for(let A=0,S=M.length;A<S;++A){const b=M[A],T=b.start,I=b.count;for(let F=T,k=T+I;F<k;F+=3)w(t.getX(F+0)),w(t.getX(F+1)),w(t.getX(F+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new De(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,d=n.count;u<d;u++)n.setXYZ(u,0,0,0);const s=new U,r=new U,o=new U,a=new U,c=new U,l=new U,h=new U,f=new U;if(t)for(let u=0,d=t.count;u<d;u+=3){const g=t.getX(u+0),_=t.getX(u+1),p=t.getX(u+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,_),o.fromBufferAttribute(e,p),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),a.fromBufferAttribute(n,g),c.fromBufferAttribute(n,_),l.fromBufferAttribute(n,p),a.add(h),c.add(h),l.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(_,c.x,c.y,c.z),n.setXYZ(p,l.x,l.y,l.z)}else for(let u=0,d=e.count;u<d;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),o.fromBufferAttribute(e,u+2),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)je.fromBufferAttribute(t,e),je.normalize(),t.setXYZ(e,je.x,je.y,je.z)}toNonIndexed(){function t(a,c){const l=a.array,h=a.itemSize,f=a.normalized,u=new l.constructor(c.length*h);let d=0,g=0;for(let _=0,p=c.length;_<p;_++){a.isInterleavedBufferAttribute?d=c[_]*a.data.stride+a.offset:d=c[_]*h;for(let m=0;m<h;m++)u[g++]=l[d++]}return new De(u,h,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new Ue,n=this.index.array,s=this.attributes;for(const a in s){const c=s[a],l=t(c,n);e.setAttribute(a,l)}const r=this.morphAttributes;for(const a in r){const c=[],l=r[a];for(let h=0,f=l.length;h<f;h++){const u=l[h],d=t(u,n);c.push(d)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,c=o.length;a<c;a++){const l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const c in n){const l=n[c];t.data.attributes[c]=l.toJSON(t.data)}const s={};let r=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],h=[];for(let f=0,u=l.length;f<u;f++){const d=l[f];h.push(d.toJSON(t.data))}h.length>0&&(s[c]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone(e));const s=t.attributes;for(const l in s){const h=s[l];this.setAttribute(l,h.clone(e))}const r=t.morphAttributes;for(const l in r){const h=[],f=r[l];for(let u=0,d=f.length;u<d;u++)h.push(f[u].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;const o=t.groups;for(let l=0,h=o.length;l<h;l++){const f=o[l];this.addGroup(f.start,f.count,f.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Zh=new ce,Wi=new Pf,co=new lr,jh=new U,lo=new U,ho=new U,uo=new U,Ja=new U,fo=new U,Kh=new U,po=new U;class Dt extends qe{constructor(t=new Ue,e=new Fe){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){const n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);const a=this.morphTargetInfluences;if(r&&a){fo.set(0,0,0);for(let c=0,l=r.length;c<l;c++){const h=a[c],f=r[c];h!==0&&(Ja.fromBufferAttribute(f,t),o?fo.addScaledVector(Ja,h):fo.addScaledVector(Ja.sub(e),h))}e.add(fo)}return e}raycast(t,e){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),co.copy(n.boundingSphere),co.applyMatrix4(r),Wi.copy(t.ray).recast(t.near),!(co.containsPoint(Wi.origin)===!1&&(Wi.intersectSphere(co,jh)===null||Wi.origin.distanceToSquared(jh)>(t.far-t.near)**2))&&(Zh.copy(r).invert(),Wi.copy(t.ray).applyMatrix4(Zh),!(n.boundingBox!==null&&Wi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Wi)))}_computeIntersections(t,e,n){let s;const r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,u=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,_=u.length;g<_;g++){const p=u[g],m=o[p.materialIndex],M=Math.max(p.start,d.start),y=Math.min(a.count,Math.min(p.start+p.count,d.start+d.count));for(let v=M,E=y;v<E;v+=3){const x=a.getX(v),w=a.getX(v+1),A=a.getX(v+2);s=mo(this,m,t,n,l,h,f,x,w,A),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{const g=Math.max(0,d.start),_=Math.min(a.count,d.start+d.count);for(let p=g,m=_;p<m;p+=3){const M=a.getX(p),y=a.getX(p+1),v=a.getX(p+2);s=mo(this,o,t,n,l,h,f,M,y,v),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,_=u.length;g<_;g++){const p=u[g],m=o[p.materialIndex],M=Math.max(p.start,d.start),y=Math.min(c.count,Math.min(p.start+p.count,d.start+d.count));for(let v=M,E=y;v<E;v+=3){const x=v,w=v+1,A=v+2;s=mo(this,m,t,n,l,h,f,x,w,A),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{const g=Math.max(0,d.start),_=Math.min(c.count,d.start+d.count);for(let p=g,m=_;p<m;p+=3){const M=p,y=p+1,v=p+2;s=mo(this,o,t,n,l,h,f,M,y,v),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}}}function cm(i,t,e,n,s,r,o,a){let c;if(t.side===fn?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,t.side===Oi,a),c===null)return null;po.copy(a),po.applyMatrix4(i.matrixWorld);const l=e.ray.origin.distanceTo(po);return l<e.near||l>e.far?null:{distance:l,point:po.clone(),object:i}}function mo(i,t,e,n,s,r,o,a,c,l){i.getVertexPosition(a,lo),i.getVertexPosition(c,ho),i.getVertexPosition(l,uo);const h=cm(i,t,e,n,lo,ho,uo,Kh);if(h){const f=new U;Xn.getBarycoord(Kh,lo,ho,uo,f),s&&(h.uv=Xn.getInterpolatedAttribute(s,a,c,l,f,new Zt)),r&&(h.uv1=Xn.getInterpolatedAttribute(r,a,c,l,f,new Zt)),o&&(h.normal=Xn.getInterpolatedAttribute(o,a,c,l,f,new U),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const u={a,b:c,c:l,normal:new U,materialIndex:0};Xn.getNormal(lo,ho,uo,u.normal),h.face=u,h.barycoord=f}return h}class Qt extends Ue{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};const a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);const c=[],l=[],h=[],f=[];let u=0,d=0;g("z","y","x",-1,-1,n,e,t,o,r,0),g("z","y","x",1,-1,n,e,-t,o,r,1),g("x","z","y",1,1,t,n,e,s,o,2),g("x","z","y",1,-1,t,n,-e,s,o,3),g("x","y","z",1,-1,t,e,n,s,r,4),g("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new re(l,3)),this.setAttribute("normal",new re(h,3)),this.setAttribute("uv",new re(f,2));function g(_,p,m,M,y,v,E,x,w,A,S){const b=v/w,T=E/A,I=v/2,F=E/2,k=x/2,q=w+1,G=A+1;let L=0,B=0;const K=new U;for(let st=0;st<G;st++){const gt=st*T-F;for(let dt=0;dt<q;dt++){const ut=dt*b-I;K[_]=ut*M,K[p]=gt*y,K[m]=k,l.push(K.x,K.y,K.z),K[_]=0,K[p]=0,K[m]=x>0?1:-1,h.push(K.x,K.y,K.z),f.push(dt/w),f.push(1-st/A),L+=1}}for(let st=0;st<A;st++)for(let gt=0;gt<w;gt++){const dt=u+gt+q*st,ut=u+gt+q*(st+1),V=u+(gt+1)+q*(st+1),it=u+(gt+1)+q*st;c.push(dt,ut,it),c.push(ut,V,it),B+=6}a.addGroup(d,B,S),d+=B,u+=L}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Qt(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function ir(i){const t={};for(const e in i){t[e]={};for(const n in i[e]){const s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function gn(i){const t={};for(let e=0;e<i.length;e++){const n=ir(i[e]);for(const s in n)t[s]=n[s]}return t}function lm(i){const t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Nf(i){const t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:he.workingColorSpace}const Gr={clone:ir,merge:gn};var hm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,um=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class tn extends hr{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=hm,this.fragmentShader=um,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ir(t.uniforms),this.uniformsGroups=lm(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class Ff extends qe{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ce,this.projectionMatrix=new ce,this.projectionMatrixInverse=new ce,this.coordinateSystem=di}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Ri=new U,Jh=new Zt,Qh=new Zt;class Tn extends Ff{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=wl*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(La*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return wl*2*Math.atan(Math.tan(La*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Ri.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ri.x,Ri.y).multiplyScalar(-t/Ri.z),Ri.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ri.x,Ri.y).multiplyScalar(-t/Ri.z)}getViewSize(t,e){return this.getViewBounds(t,Jh,Qh),e.subVectors(Qh,Jh)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(La*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s;const o=this.view;if(this.view!==null&&this.view.enabled){const c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,e-=o.offsetY*n/l,s*=o.width/c,n*=o.height/l}const a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const Is=-90,Ls=1;class dm extends qe{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new Tn(Is,Ls,t,e);s.layers=this.layers,this.add(s);const r=new Tn(Is,Ls,t,e);r.layers=this.layers,this.add(r);const o=new Tn(Is,Ls,t,e);o.layers=this.layers,this.add(o);const a=new Tn(Is,Ls,t,e);a.layers=this.layers,this.add(a);const c=new Tn(Is,Ls,t,e);c.layers=this.layers,this.add(c);const l=new Tn(Is,Ls,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,c]=e;for(const l of e)this.remove(l);if(t===di)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===ra)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,o,a,c,l,h]=this.children,f=t.getRenderTarget(),u=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,o),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,c),t.setRenderTarget(n,4,s),t.render(e,l),n.texture.generateMipmaps=_,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(f,u,d),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class Bf extends pn{constructor(t,e,n,s,r,o,a,c,l,h){t=t!==void 0?t:[],e=e!==void 0?e:Qs,super(t,e,n,s,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class fm extends qn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Bf(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:Fn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Qt(5,5,5),r=new tn({name:"CubemapFromEquirect",uniforms:ir(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:fn,blending:pi});r.uniforms.tEquirect.value=e;const o=new Dt(s,r),a=e.minFilter;return e.minFilter===rs&&(e.minFilter=Fn),new dm(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,n,s){const r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}}const Qa=new U,pm=new U,mm=new se;class Zi{constructor(t=new U(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const s=Qa.subVectors(n,e).cross(pm.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(Qa),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||mm.getNormalMatrix(t),s=this.coplanarPoint(Qa).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Xi=new lr,go=new U;class Jl{constructor(t=new Zi,e=new Zi,n=new Zi,s=new Zi,r=new Zi,o=new Zi){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=di){const n=this.planes,s=t.elements,r=s[0],o=s[1],a=s[2],c=s[3],l=s[4],h=s[5],f=s[6],u=s[7],d=s[8],g=s[9],_=s[10],p=s[11],m=s[12],M=s[13],y=s[14],v=s[15];if(n[0].setComponents(c-r,u-l,p-d,v-m).normalize(),n[1].setComponents(c+r,u+l,p+d,v+m).normalize(),n[2].setComponents(c+o,u+h,p+g,v+M).normalize(),n[3].setComponents(c-o,u-h,p-g,v-M).normalize(),n[4].setComponents(c-a,u-f,p-_,v-y).normalize(),e===di)n[5].setComponents(c+a,u+f,p+_,v+y).normalize();else if(e===ra)n[5].setComponents(a,f,_,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Xi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Xi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Xi)}intersectsSprite(t){return Xi.center.set(0,0,0),Xi.radius=.7071067811865476,Xi.applyMatrix4(t.matrixWorld),this.intersectsSphere(Xi)}intersectsSphere(t){const e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const s=e[n];if(go.x=s.normal.x>0?t.max.x:t.min.x,go.y=s.normal.y>0?t.max.y:t.min.y,go.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(go)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function Of(){let i=null,t=!1,e=null,n=null;function s(r,o){e(r,o),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function gm(i){const t=new WeakMap;function e(a,c){const l=a.array,h=a.usage,f=l.byteLength,u=i.createBuffer();i.bindBuffer(c,u),i.bufferData(c,l,h),a.onUploadCallback();let d;if(l instanceof Float32Array)d=i.FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)d=i.SHORT;else if(l instanceof Uint32Array)d=i.UNSIGNED_INT;else if(l instanceof Int32Array)d=i.INT;else if(l instanceof Int8Array)d=i.BYTE;else if(l instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:u,type:d,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:f}}function n(a,c,l){const h=c.array,f=c.updateRanges;if(i.bindBuffer(l,a),f.length===0)i.bufferSubData(l,0,h);else{f.sort((d,g)=>d.start-g.start);let u=0;for(let d=1;d<f.length;d++){const g=f[u],_=f[d];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++u,f[u]=_)}f.length=u+1;for(let d=0,g=f.length;d<g;d++){const _=f[d];i.bufferSubData(l,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);const c=t.get(a);c&&(i.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}class xn extends Ue{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};const r=t/2,o=e/2,a=Math.floor(n),c=Math.floor(s),l=a+1,h=c+1,f=t/a,u=e/c,d=[],g=[],_=[],p=[];for(let m=0;m<h;m++){const M=m*u-o;for(let y=0;y<l;y++){const v=y*f-r;g.push(v,-M,0),_.push(0,0,1),p.push(y/a),p.push(1-m/c)}}for(let m=0;m<c;m++)for(let M=0;M<a;M++){const y=M+l*m,v=M+l*(m+1),E=M+1+l*(m+1),x=M+1+l*m;d.push(y,v,x),d.push(v,E,x)}this.setIndex(d),this.setAttribute("position",new re(g,3)),this.setAttribute("normal",new re(_,3)),this.setAttribute("uv",new re(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new xn(t.width,t.height,t.widthSegments,t.heightSegments)}}var _m=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,vm=`#ifdef USE_ALPHAHASH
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
#endif`,xm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Mm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,ym=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,wm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Sm=`#ifdef USE_AOMAP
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
#endif`,bm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Em=`#ifdef USE_BATCHING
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
#endif`,Tm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Am=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Cm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Rm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Pm=`#ifdef USE_IRIDESCENCE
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
#endif`,Im=`#ifdef USE_BUMPMAP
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
#endif`,Lm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Dm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Um=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Nm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Fm=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Bm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Om=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,zm=`#if defined( USE_COLOR_ALPHA )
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
#endif`,km=`#define PI 3.141592653589793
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
} // validated`,Gm=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Hm=`vec3 transformedNormal = objectNormal;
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
#endif`,Vm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Wm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Xm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Ym=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,qm="gl_FragColor = linearToOutputTexel( gl_FragColor );",$m=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Zm=`#ifdef USE_ENVMAP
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
#endif`,jm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Km=`#ifdef USE_ENVMAP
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
#endif`,Jm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Qm=`#ifdef USE_ENVMAP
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
#endif`,tg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,eg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,ng=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,ig=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,sg=`#ifdef USE_GRADIENTMAP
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
}`,rg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,og=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,ag=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,cg=`uniform bool receiveShadow;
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
#endif`,lg=`#ifdef USE_ENVMAP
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
#endif`,hg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,ug=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,dg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,fg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,pg=`PhysicalMaterial material;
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
#endif`,mg=`struct PhysicalMaterial {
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
}`,gg=`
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
#endif`,_g=`#if defined( RE_IndirectDiffuse )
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
#endif`,vg=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,xg=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Mg=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,yg=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,wg=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Sg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,bg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Eg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Tg=`#if defined( USE_POINTS_UV )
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
#endif`,Ag=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Cg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Rg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Pg=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Ig=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Lg=`#ifdef USE_MORPHTARGETS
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
#endif`,Dg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ug=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Ng=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Fg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Bg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Og=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,zg=`#ifdef USE_NORMALMAP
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
#endif`,kg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Gg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Hg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Vg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Wg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Xg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Yg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,qg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,$g=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Zg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,jg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Kg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Jg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Qg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,t1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,e1=`float getShadowMask() {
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
}`,n1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,i1=`#ifdef USE_SKINNING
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
#endif`,s1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,r1=`#ifdef USE_SKINNING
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
#endif`,o1=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,a1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,c1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,l1=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,h1=`#ifdef USE_TRANSMISSION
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
#endif`,u1=`#ifdef USE_TRANSMISSION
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
#endif`,d1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,f1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,p1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,m1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const g1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,_1=`uniform sampler2D t2D;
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
}`,v1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,x1=`#ifdef ENVMAP_TYPE_CUBE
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
}`,M1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,y1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,w1=`#include <common>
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
}`,S1=`#if DEPTH_PACKING == 3200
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
}`,b1=`#define DISTANCE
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
}`,E1=`#define DISTANCE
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
}`,T1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,A1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,C1=`uniform float scale;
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
}`,R1=`uniform vec3 diffuse;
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
}`,P1=`#include <common>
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
}`,I1=`uniform vec3 diffuse;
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
}`,L1=`#define LAMBERT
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
}`,D1=`#define LAMBERT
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
}`,U1=`#define MATCAP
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
}`,N1=`#define MATCAP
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
}`,F1=`#define NORMAL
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
}`,B1=`#define NORMAL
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
}`,O1=`#define PHONG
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
}`,z1=`#define PHONG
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
}`,k1=`#define STANDARD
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
}`,G1=`#define STANDARD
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
}`,H1=`#define TOON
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
}`,V1=`#define TOON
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
}`,W1=`uniform float size;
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
}`,X1=`uniform vec3 diffuse;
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
}`,Y1=`#include <common>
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
}`,q1=`uniform vec3 color;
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
}`,$1=`uniform float rotation;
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
}`,Z1=`uniform vec3 diffuse;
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
}`,ae={alphahash_fragment:_m,alphahash_pars_fragment:vm,alphamap_fragment:xm,alphamap_pars_fragment:Mm,alphatest_fragment:ym,alphatest_pars_fragment:wm,aomap_fragment:Sm,aomap_pars_fragment:bm,batching_pars_vertex:Em,batching_vertex:Tm,begin_vertex:Am,beginnormal_vertex:Cm,bsdfs:Rm,iridescence_fragment:Pm,bumpmap_pars_fragment:Im,clipping_planes_fragment:Lm,clipping_planes_pars_fragment:Dm,clipping_planes_pars_vertex:Um,clipping_planes_vertex:Nm,color_fragment:Fm,color_pars_fragment:Bm,color_pars_vertex:Om,color_vertex:zm,common:km,cube_uv_reflection_fragment:Gm,defaultnormal_vertex:Hm,displacementmap_pars_vertex:Vm,displacementmap_vertex:Wm,emissivemap_fragment:Xm,emissivemap_pars_fragment:Ym,colorspace_fragment:qm,colorspace_pars_fragment:$m,envmap_fragment:Zm,envmap_common_pars_fragment:jm,envmap_pars_fragment:Km,envmap_pars_vertex:Jm,envmap_physical_pars_fragment:lg,envmap_vertex:Qm,fog_vertex:tg,fog_pars_vertex:eg,fog_fragment:ng,fog_pars_fragment:ig,gradientmap_pars_fragment:sg,lightmap_pars_fragment:rg,lights_lambert_fragment:og,lights_lambert_pars_fragment:ag,lights_pars_begin:cg,lights_toon_fragment:hg,lights_toon_pars_fragment:ug,lights_phong_fragment:dg,lights_phong_pars_fragment:fg,lights_physical_fragment:pg,lights_physical_pars_fragment:mg,lights_fragment_begin:gg,lights_fragment_maps:_g,lights_fragment_end:vg,logdepthbuf_fragment:xg,logdepthbuf_pars_fragment:Mg,logdepthbuf_pars_vertex:yg,logdepthbuf_vertex:wg,map_fragment:Sg,map_pars_fragment:bg,map_particle_fragment:Eg,map_particle_pars_fragment:Tg,metalnessmap_fragment:Ag,metalnessmap_pars_fragment:Cg,morphinstance_vertex:Rg,morphcolor_vertex:Pg,morphnormal_vertex:Ig,morphtarget_pars_vertex:Lg,morphtarget_vertex:Dg,normal_fragment_begin:Ug,normal_fragment_maps:Ng,normal_pars_fragment:Fg,normal_pars_vertex:Bg,normal_vertex:Og,normalmap_pars_fragment:zg,clearcoat_normal_fragment_begin:kg,clearcoat_normal_fragment_maps:Gg,clearcoat_pars_fragment:Hg,iridescence_pars_fragment:Vg,opaque_fragment:Wg,packing:Xg,premultiplied_alpha_fragment:Yg,project_vertex:qg,dithering_fragment:$g,dithering_pars_fragment:Zg,roughnessmap_fragment:jg,roughnessmap_pars_fragment:Kg,shadowmap_pars_fragment:Jg,shadowmap_pars_vertex:Qg,shadowmap_vertex:t1,shadowmask_pars_fragment:e1,skinbase_vertex:n1,skinning_pars_vertex:i1,skinning_vertex:s1,skinnormal_vertex:r1,specularmap_fragment:o1,specularmap_pars_fragment:a1,tonemapping_fragment:c1,tonemapping_pars_fragment:l1,transmission_fragment:h1,transmission_pars_fragment:u1,uv_pars_fragment:d1,uv_pars_vertex:f1,uv_vertex:p1,worldpos_vertex:m1,background_vert:g1,background_frag:_1,backgroundCube_vert:v1,backgroundCube_frag:x1,cube_vert:M1,cube_frag:y1,depth_vert:w1,depth_frag:S1,distanceRGBA_vert:b1,distanceRGBA_frag:E1,equirect_vert:T1,equirect_frag:A1,linedashed_vert:C1,linedashed_frag:R1,meshbasic_vert:P1,meshbasic_frag:I1,meshlambert_vert:L1,meshlambert_frag:D1,meshmatcap_vert:U1,meshmatcap_frag:N1,meshnormal_vert:F1,meshnormal_frag:B1,meshphong_vert:O1,meshphong_frag:z1,meshphysical_vert:k1,meshphysical_frag:G1,meshtoon_vert:H1,meshtoon_frag:V1,points_vert:W1,points_frag:X1,shadow_vert:Y1,shadow_frag:q1,sprite_vert:$1,sprite_frag:Z1},bt={common:{diffuse:{value:new H(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new se},alphaMap:{value:null},alphaMapTransform:{value:new se},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new se}},envmap:{envMap:{value:null},envMapRotation:{value:new se},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new se}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new se}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new se},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new se},normalScale:{value:new Zt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new se},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new se}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new se}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new se}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new H(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new H(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new se},alphaTest:{value:0},uvTransform:{value:new se}},sprite:{diffuse:{value:new H(16777215)},opacity:{value:1},center:{value:new Zt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new se},alphaMap:{value:null},alphaMapTransform:{value:new se},alphaTest:{value:0}}},Jn={basic:{uniforms:gn([bt.common,bt.specularmap,bt.envmap,bt.aomap,bt.lightmap,bt.fog]),vertexShader:ae.meshbasic_vert,fragmentShader:ae.meshbasic_frag},lambert:{uniforms:gn([bt.common,bt.specularmap,bt.envmap,bt.aomap,bt.lightmap,bt.emissivemap,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.fog,bt.lights,{emissive:{value:new H(0)}}]),vertexShader:ae.meshlambert_vert,fragmentShader:ae.meshlambert_frag},phong:{uniforms:gn([bt.common,bt.specularmap,bt.envmap,bt.aomap,bt.lightmap,bt.emissivemap,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.fog,bt.lights,{emissive:{value:new H(0)},specular:{value:new H(1118481)},shininess:{value:30}}]),vertexShader:ae.meshphong_vert,fragmentShader:ae.meshphong_frag},standard:{uniforms:gn([bt.common,bt.envmap,bt.aomap,bt.lightmap,bt.emissivemap,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.roughnessmap,bt.metalnessmap,bt.fog,bt.lights,{emissive:{value:new H(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ae.meshphysical_vert,fragmentShader:ae.meshphysical_frag},toon:{uniforms:gn([bt.common,bt.aomap,bt.lightmap,bt.emissivemap,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.gradientmap,bt.fog,bt.lights,{emissive:{value:new H(0)}}]),vertexShader:ae.meshtoon_vert,fragmentShader:ae.meshtoon_frag},matcap:{uniforms:gn([bt.common,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.fog,{matcap:{value:null}}]),vertexShader:ae.meshmatcap_vert,fragmentShader:ae.meshmatcap_frag},points:{uniforms:gn([bt.points,bt.fog]),vertexShader:ae.points_vert,fragmentShader:ae.points_frag},dashed:{uniforms:gn([bt.common,bt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ae.linedashed_vert,fragmentShader:ae.linedashed_frag},depth:{uniforms:gn([bt.common,bt.displacementmap]),vertexShader:ae.depth_vert,fragmentShader:ae.depth_frag},normal:{uniforms:gn([bt.common,bt.bumpmap,bt.normalmap,bt.displacementmap,{opacity:{value:1}}]),vertexShader:ae.meshnormal_vert,fragmentShader:ae.meshnormal_frag},sprite:{uniforms:gn([bt.sprite,bt.fog]),vertexShader:ae.sprite_vert,fragmentShader:ae.sprite_frag},background:{uniforms:{uvTransform:{value:new se},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ae.background_vert,fragmentShader:ae.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new se}},vertexShader:ae.backgroundCube_vert,fragmentShader:ae.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ae.cube_vert,fragmentShader:ae.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ae.equirect_vert,fragmentShader:ae.equirect_frag},distanceRGBA:{uniforms:gn([bt.common,bt.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ae.distanceRGBA_vert,fragmentShader:ae.distanceRGBA_frag},shadow:{uniforms:gn([bt.lights,bt.fog,{color:{value:new H(0)},opacity:{value:1}}]),vertexShader:ae.shadow_vert,fragmentShader:ae.shadow_frag}};Jn.physical={uniforms:gn([Jn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new se},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new se},clearcoatNormalScale:{value:new Zt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new se},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new se},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new se},sheen:{value:0},sheenColor:{value:new H(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new se},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new se},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new se},transmissionSamplerSize:{value:new Zt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new se},attenuationDistance:{value:0},attenuationColor:{value:new H(0)},specularColor:{value:new H(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new se},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new se},anisotropyVector:{value:new Zt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new se}}]),vertexShader:ae.meshphysical_vert,fragmentShader:ae.meshphysical_frag};const _o={r:0,b:0,g:0},Yi=new Pn,j1=new ce;function K1(i,t,e,n,s,r,o){const a=new H(0);let c=r===!0?0:1,l,h,f=null,u=0,d=null;function g(M){let y=M.isScene===!0?M.background:null;return y&&y.isTexture&&(y=(M.backgroundBlurriness>0?e:t).get(y)),y}function _(M){let y=!1;const v=g(M);v===null?m(a,c):v&&v.isColor&&(m(v,1),y=!0);const E=i.xr.getEnvironmentBlendMode();E==="additive"?n.buffers.color.setClear(0,0,0,1,o):E==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||y)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function p(M,y){const v=g(y);v&&(v.isCubeTexture||v.mapping===xa)?(h===void 0&&(h=new Dt(new Qt(1,1,1),new tn({name:"BackgroundCubeMaterial",uniforms:ir(Jn.backgroundCube.uniforms),vertexShader:Jn.backgroundCube.vertexShader,fragmentShader:Jn.backgroundCube.fragmentShader,side:fn,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(E,x,w){this.matrixWorld.copyPosition(w.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Yi.copy(y.backgroundRotation),Yi.x*=-1,Yi.y*=-1,Yi.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(Yi.y*=-1,Yi.z*=-1),h.material.uniforms.envMap.value=v,h.material.uniforms.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(j1.makeRotationFromEuler(Yi)),h.material.toneMapped=he.getTransfer(v.colorSpace)!==Me,(f!==v||u!==v.version||d!==i.toneMapping)&&(h.material.needsUpdate=!0,f=v,u=v.version,d=i.toneMapping),h.layers.enableAll(),M.unshift(h,h.geometry,h.material,0,0,null)):v&&v.isTexture&&(l===void 0&&(l=new Dt(new xn(2,2),new tn({name:"BackgroundMaterial",uniforms:ir(Jn.background.uniforms),vertexShader:Jn.background.vertexShader,fragmentShader:Jn.background.fragmentShader,side:Oi,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=v,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.toneMapped=he.getTransfer(v.colorSpace)!==Me,v.matrixAutoUpdate===!0&&v.updateMatrix(),l.material.uniforms.uvTransform.value.copy(v.matrix),(f!==v||u!==v.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,f=v,u=v.version,d=i.toneMapping),l.layers.enableAll(),M.unshift(l,l.geometry,l.material,0,0,null))}function m(M,y){M.getRGB(_o,Nf(i)),n.buffers.color.setClear(_o.r,_o.g,_o.b,y,o)}return{getClearColor:function(){return a},setClearColor:function(M,y=1){a.set(M),c=y,m(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(M){c=M,m(a,c)},render:_,addToRenderList:p}}function J1(i,t){const e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null);let r=s,o=!1;function a(b,T,I,F,k){let q=!1;const G=f(F,I,T);r!==G&&(r=G,l(r.object)),q=d(b,F,I,k),q&&g(b,F,I,k),k!==null&&t.update(k,i.ELEMENT_ARRAY_BUFFER),(q||o)&&(o=!1,v(b,T,I,F),k!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(k).buffer))}function c(){return i.createVertexArray()}function l(b){return i.bindVertexArray(b)}function h(b){return i.deleteVertexArray(b)}function f(b,T,I){const F=I.wireframe===!0;let k=n[b.id];k===void 0&&(k={},n[b.id]=k);let q=k[T.id];q===void 0&&(q={},k[T.id]=q);let G=q[F];return G===void 0&&(G=u(c()),q[F]=G),G}function u(b){const T=[],I=[],F=[];for(let k=0;k<e;k++)T[k]=0,I[k]=0,F[k]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:T,enabledAttributes:I,attributeDivisors:F,object:b,attributes:{},index:null}}function d(b,T,I,F){const k=r.attributes,q=T.attributes;let G=0;const L=I.getAttributes();for(const B in L)if(L[B].location>=0){const st=k[B];let gt=q[B];if(gt===void 0&&(B==="instanceMatrix"&&b.instanceMatrix&&(gt=b.instanceMatrix),B==="instanceColor"&&b.instanceColor&&(gt=b.instanceColor)),st===void 0||st.attribute!==gt||gt&&st.data!==gt.data)return!0;G++}return r.attributesNum!==G||r.index!==F}function g(b,T,I,F){const k={},q=T.attributes;let G=0;const L=I.getAttributes();for(const B in L)if(L[B].location>=0){let st=q[B];st===void 0&&(B==="instanceMatrix"&&b.instanceMatrix&&(st=b.instanceMatrix),B==="instanceColor"&&b.instanceColor&&(st=b.instanceColor));const gt={};gt.attribute=st,st&&st.data&&(gt.data=st.data),k[B]=gt,G++}r.attributes=k,r.attributesNum=G,r.index=F}function _(){const b=r.newAttributes;for(let T=0,I=b.length;T<I;T++)b[T]=0}function p(b){m(b,0)}function m(b,T){const I=r.newAttributes,F=r.enabledAttributes,k=r.attributeDivisors;I[b]=1,F[b]===0&&(i.enableVertexAttribArray(b),F[b]=1),k[b]!==T&&(i.vertexAttribDivisor(b,T),k[b]=T)}function M(){const b=r.newAttributes,T=r.enabledAttributes;for(let I=0,F=T.length;I<F;I++)T[I]!==b[I]&&(i.disableVertexAttribArray(I),T[I]=0)}function y(b,T,I,F,k,q,G){G===!0?i.vertexAttribIPointer(b,T,I,k,q):i.vertexAttribPointer(b,T,I,F,k,q)}function v(b,T,I,F){_();const k=F.attributes,q=I.getAttributes(),G=T.defaultAttributeValues;for(const L in q){const B=q[L];if(B.location>=0){let K=k[L];if(K===void 0&&(L==="instanceMatrix"&&b.instanceMatrix&&(K=b.instanceMatrix),L==="instanceColor"&&b.instanceColor&&(K=b.instanceColor)),K!==void 0){const st=K.normalized,gt=K.itemSize,dt=t.get(K);if(dt===void 0)continue;const ut=dt.buffer,V=dt.type,it=dt.bytesPerElement,mt=V===i.INT||V===i.UNSIGNED_INT||K.gpuType===Xl;if(K.isInterleavedBufferAttribute){const ht=K.data,lt=ht.stride,O=K.offset;if(ht.isInstancedInterleavedBuffer){for(let W=0;W<B.locationSize;W++)m(B.location+W,ht.meshPerAttribute);b.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=ht.meshPerAttribute*ht.count)}else for(let W=0;W<B.locationSize;W++)p(B.location+W);i.bindBuffer(i.ARRAY_BUFFER,ut);for(let W=0;W<B.locationSize;W++)y(B.location+W,gt/B.locationSize,V,st,lt*it,(O+gt/B.locationSize*W)*it,mt)}else{if(K.isInstancedBufferAttribute){for(let ht=0;ht<B.locationSize;ht++)m(B.location+ht,K.meshPerAttribute);b.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=K.meshPerAttribute*K.count)}else for(let ht=0;ht<B.locationSize;ht++)p(B.location+ht);i.bindBuffer(i.ARRAY_BUFFER,ut);for(let ht=0;ht<B.locationSize;ht++)y(B.location+ht,gt/B.locationSize,V,st,gt*it,gt/B.locationSize*ht*it,mt)}}else if(G!==void 0){const st=G[L];if(st!==void 0)switch(st.length){case 2:i.vertexAttrib2fv(B.location,st);break;case 3:i.vertexAttrib3fv(B.location,st);break;case 4:i.vertexAttrib4fv(B.location,st);break;default:i.vertexAttrib1fv(B.location,st)}}}}M()}function E(){A();for(const b in n){const T=n[b];for(const I in T){const F=T[I];for(const k in F)h(F[k].object),delete F[k];delete T[I]}delete n[b]}}function x(b){if(n[b.id]===void 0)return;const T=n[b.id];for(const I in T){const F=T[I];for(const k in F)h(F[k].object),delete F[k];delete T[I]}delete n[b.id]}function w(b){for(const T in n){const I=n[T];if(I[b.id]===void 0)continue;const F=I[b.id];for(const k in F)h(F[k].object),delete F[k];delete I[b.id]}}function A(){S(),o=!0,r!==s&&(r=s,l(r.object))}function S(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:A,resetDefaultState:S,dispose:E,releaseStatesOfGeometry:x,releaseStatesOfProgram:w,initAttributes:_,enableAttribute:p,disableUnusedAttributes:M}}function Q1(i,t,e){let n;function s(l){n=l}function r(l,h){i.drawArrays(n,l,h),e.update(h,n,1)}function o(l,h,f){f!==0&&(i.drawArraysInstanced(n,l,h,f),e.update(h,n,f))}function a(l,h,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,f);let d=0;for(let g=0;g<f;g++)d+=h[g];e.update(d,n,1)}function c(l,h,f,u){if(f===0)return;const d=t.get("WEBGL_multi_draw");if(d===null)for(let g=0;g<l.length;g++)o(l[g],h[g],u[g]);else{d.multiDrawArraysInstancedWEBGL(n,l,0,h,0,u,0,f);let g=0;for(let _=0;_<f;_++)g+=h[_]*u[_];e.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function t_(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const w=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(w.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(w){return!(w!==Yn&&n.convert(w)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(w){const A=w===mi&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(w!==xi&&n.convert(w)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&w!==ti&&!A)}function c(w){if(w==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";w="mediump"}return w==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp";const h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);const f=e.logarithmicDepthBuffer===!0,u=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),M=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),y=i.getParameter(i.MAX_VARYING_VECTORS),v=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),E=g>0,x=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:f,reverseDepthBuffer:u,maxTextures:d,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:M,maxVaryings:y,maxFragmentUniforms:v,vertexTextures:E,maxSamples:x}}function e_(i){const t=this;let e=null,n=0,s=!1,r=!1;const o=new Zi,a=new se,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){const d=f.length!==0||u||n!==0||s;return s=u,n=f.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,u){e=h(f,u,0)},this.setState=function(f,u,d){const g=f.clippingPlanes,_=f.clipIntersection,p=f.clipShadows,m=i.get(f);if(!s||g===null||g.length===0||r&&!p)r?h(null):l();else{const M=r?0:n,y=M*4;let v=m.clippingState||null;c.value=v,v=h(g,u,y,d);for(let E=0;E!==y;++E)v[E]=e[E];m.clippingState=v,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=M}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(f,u,d,g){const _=f!==null?f.length:0;let p=null;if(_!==0){if(p=c.value,g!==!0||p===null){const m=d+_*4,M=u.matrixWorldInverse;a.getNormalMatrix(M),(p===null||p.length<m)&&(p=new Float32Array(m));for(let y=0,v=d;y!==_;++y,v+=4)o.copy(f[y]).applyMatrix4(M,a),o.normal.toArray(p,v),p[v+3]=o.constant}c.value=p,c.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,p}}function n_(i){let t=new WeakMap;function e(o,a){return a===qc?o.mapping=Qs:a===$c&&(o.mapping=tr),o}function n(o){if(o&&o.isTexture){const a=o.mapping;if(a===qc||a===$c)if(t.has(o)){const c=t.get(o).texture;return e(c,o.mapping)}else{const c=o.image;if(c&&c.height>0){const l=new fm(c.height);return l.fromEquirectangularTexture(i,o),t.set(o,l),o.addEventListener("dispose",s),e(l.texture,o.mapping)}else return null}}return o}function s(o){const a=o.target;a.removeEventListener("dispose",s);const c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}class Ql extends Ff{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-t,o=n+t,a=s+e,c=s-e;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}const Vs=4,tu=[.125,.215,.35,.446,.526,.582],ns=20,tc=new Ql,eu=new H;let ec=null,nc=0,ic=0,sc=!1;const ji=(1+Math.sqrt(5))/2,Ds=1/ji,nu=[new U(-ji,Ds,0),new U(ji,Ds,0),new U(-Ds,0,ji),new U(Ds,0,ji),new U(0,ji,-Ds),new U(0,ji,Ds),new U(-1,1,-1),new U(1,1,-1),new U(-1,1,1),new U(1,1,1)];class Sl{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){ec=this._renderer.getRenderTarget(),nc=this._renderer.getActiveCubeFace(),ic=this._renderer.getActiveMipmapLevel(),sc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ru(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=su(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(ec,nc,ic),this._renderer.xr.enabled=sc,t.scissorTest=!1,vo(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Qs||t.mapping===tr?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),ec=this._renderer.getRenderTarget(),nc=this._renderer.getActiveCubeFace(),ic=this._renderer.getActiveMipmapLevel(),sc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Fn,minFilter:Fn,generateMipmaps:!1,type:mi,format:Yn,colorSpace:ar,depthBuffer:!1},s=iu(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=iu(t,e,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=i_(r)),this._blurMaterial=s_(r,t,e)}return s}_compileMaterial(t){const e=new Dt(this._lodPlanes[0],t);this._renderer.compile(e,tc)}_sceneToCubeUV(t,e,n,s){const a=new Tn(90,1,e,n),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],h=this._renderer,f=h.autoClear,u=h.toneMapping;h.getClearColor(eu),h.toneMapping=Ni,h.autoClear=!1;const d=new Fe({name:"PMREM.Background",side:fn,depthWrite:!1,depthTest:!1}),g=new Dt(new Qt,d);let _=!1;const p=t.background;p?p.isColor&&(d.color.copy(p),t.background=null,_=!0):(d.color.copy(eu),_=!0);for(let m=0;m<6;m++){const M=m%3;M===0?(a.up.set(0,c[m],0),a.lookAt(l[m],0,0)):M===1?(a.up.set(0,0,c[m]),a.lookAt(0,l[m],0)):(a.up.set(0,c[m],0),a.lookAt(0,0,l[m]));const y=this._cubeSize;vo(s,M*y,m>2?y:0,y,y),h.setRenderTarget(s),_&&h.render(g,a),h.render(t,a)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=u,h.autoClear=f,t.background=p}_textureToCubeUV(t,e){const n=this._renderer,s=t.mapping===Qs||t.mapping===tr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=ru()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=su());const r=s?this._cubemapMaterial:this._equirectMaterial,o=new Dt(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;const c=this._cubeSize;vo(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(o,tc)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const s=this._lodPlanes.length;for(let r=1;r<s;r++){const o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=nu[(s-r-1)%nu.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,s,r){const o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,s,"latitudinal",r),this._halfBlur(o,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,o,a){const c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,f=new Dt(this._lodPlanes[s],l),u=l.uniforms,d=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*ns-1),_=r/g,p=isFinite(r)?1+Math.floor(h*_):ns;p>ns&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${ns}`);const m=[];let M=0;for(let w=0;w<ns;++w){const A=w/_,S=Math.exp(-A*A/2);m.push(S),w===0?M+=S:w<p&&(M+=2*S)}for(let w=0;w<m.length;w++)m[w]=m[w]/M;u.envMap.value=t.texture,u.samples.value=p,u.weights.value=m,u.latitudinal.value=o==="latitudinal",a&&(u.poleAxis.value=a);const{_lodMax:y}=this;u.dTheta.value=g,u.mipInt.value=y-n;const v=this._sizeLods[s],E=3*v*(s>y-Vs?s-y+Vs:0),x=4*(this._cubeSize-v);vo(e,E,x,3*v,2*v),c.setRenderTarget(e),c.render(f,tc)}}function i_(i){const t=[],e=[],n=[];let s=i;const r=i-Vs+1+tu.length;for(let o=0;o<r;o++){const a=Math.pow(2,s);e.push(a);let c=1/a;o>i-Vs?c=tu[o-i+Vs-1]:o===0&&(c=0),n.push(c);const l=1/(a-2),h=-l,f=1+l,u=[h,h,f,h,f,f,h,h,f,f,h,f],d=6,g=6,_=3,p=2,m=1,M=new Float32Array(_*g*d),y=new Float32Array(p*g*d),v=new Float32Array(m*g*d);for(let x=0;x<d;x++){const w=x%3*2/3-1,A=x>2?0:-1,S=[w,A,0,w+2/3,A,0,w+2/3,A+1,0,w,A,0,w+2/3,A+1,0,w,A+1,0];M.set(S,_*g*x),y.set(u,p*g*x);const b=[x,x,x,x,x,x];v.set(b,m*g*x)}const E=new Ue;E.setAttribute("position",new De(M,_)),E.setAttribute("uv",new De(y,p)),E.setAttribute("faceIndex",new De(v,m)),t.push(E),s>Vs&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function iu(i,t,e){const n=new qn(i,t,e);return n.texture.mapping=xa,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function vo(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function s_(i,t,e){const n=new Float32Array(ns),s=new U(0,1,0);return new tn({name:"SphericalGaussianBlur",defines:{n:ns,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:th(),fragmentShader:`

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
		`,blending:pi,depthTest:!1,depthWrite:!1})}function su(){return new tn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:th(),fragmentShader:`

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
		`,blending:pi,depthTest:!1,depthWrite:!1})}function ru(){return new tn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:th(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:pi,depthTest:!1,depthWrite:!1})}function th(){return`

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
	`}function r_(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){const c=a.mapping,l=c===qc||c===$c,h=c===Qs||c===tr;if(l||h){let f=t.get(a);const u=f!==void 0?f.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==u)return e===null&&(e=new Sl(i)),f=l?e.fromEquirectangular(a,f):e.fromCubemap(a,f),f.texture.pmremVersion=a.pmremVersion,t.set(a,f),f.texture;if(f!==void 0)return f.texture;{const d=a.image;return l&&d&&d.height>0||h&&d&&s(d)?(e===null&&(e=new Sl(i)),f=l?e.fromEquirectangular(a):e.fromCubemap(a),f.texture.pmremVersion=a.pmremVersion,t.set(a,f),a.addEventListener("dispose",r),f.texture):null}}}return a}function s(a){let c=0;const l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function r(a){const c=a.target;c.removeEventListener("dispose",r);const l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function o_(i){const t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const s=e(n);return s===null&&Ar("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function a_(i,t,e,n){const s={},r=new WeakMap;function o(f){const u=f.target;u.index!==null&&t.remove(u.index);for(const g in u.attributes)t.remove(u.attributes[g]);for(const g in u.morphAttributes){const _=u.morphAttributes[g];for(let p=0,m=_.length;p<m;p++)t.remove(_[p])}u.removeEventListener("dispose",o),delete s[u.id];const d=r.get(u);d&&(t.remove(d),r.delete(u)),n.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,e.memory.geometries--}function a(f,u){return s[u.id]===!0||(u.addEventListener("dispose",o),s[u.id]=!0,e.memory.geometries++),u}function c(f){const u=f.attributes;for(const g in u)t.update(u[g],i.ARRAY_BUFFER);const d=f.morphAttributes;for(const g in d){const _=d[g];for(let p=0,m=_.length;p<m;p++)t.update(_[p],i.ARRAY_BUFFER)}}function l(f){const u=[],d=f.index,g=f.attributes.position;let _=0;if(d!==null){const M=d.array;_=d.version;for(let y=0,v=M.length;y<v;y+=3){const E=M[y+0],x=M[y+1],w=M[y+2];u.push(E,x,x,w,w,E)}}else if(g!==void 0){const M=g.array;_=g.version;for(let y=0,v=M.length/3-1;y<v;y+=3){const E=y+0,x=y+1,w=y+2;u.push(E,x,x,w,w,E)}}else return;const p=new(Af(u)?Uf:Df)(u,1);p.version=_;const m=r.get(f);m&&t.remove(m),r.set(f,p)}function h(f){const u=r.get(f);if(u){const d=f.index;d!==null&&u.version<d.version&&l(f)}else l(f);return r.get(f)}return{get:a,update:c,getWireframeAttribute:h}}function c_(i,t,e){let n;function s(u){n=u}let r,o;function a(u){r=u.type,o=u.bytesPerElement}function c(u,d){i.drawElements(n,d,r,u*o),e.update(d,n,1)}function l(u,d,g){g!==0&&(i.drawElementsInstanced(n,d,r,u*o,g),e.update(d,n,g))}function h(u,d,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,u,0,g);let p=0;for(let m=0;m<g;m++)p+=d[m];e.update(p,n,1)}function f(u,d,g,_){if(g===0)return;const p=t.get("WEBGL_multi_draw");if(p===null)for(let m=0;m<u.length;m++)l(u[m]/o,d[m],_[m]);else{p.multiDrawElementsInstancedWEBGL(n,d,0,r,u,0,_,0,g);let m=0;for(let M=0;M<g;M++)m+=d[M]*_[M];e.update(m,n,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=f}function l_(i){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function h_(i,t,e){const n=new WeakMap,s=new ye;function r(o,a,c){const l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=h!==void 0?h.length:0;let u=n.get(a);if(u===void 0||u.count!==f){let b=function(){A.dispose(),n.delete(a),a.removeEventListener("dispose",b)};var d=b;u!==void 0&&u.texture.dispose();const g=a.morphAttributes.position!==void 0,_=a.morphAttributes.normal!==void 0,p=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],M=a.morphAttributes.normal||[],y=a.morphAttributes.color||[];let v=0;g===!0&&(v=1),_===!0&&(v=2),p===!0&&(v=3);let E=a.attributes.position.count*v,x=1;E>t.maxTextureSize&&(x=Math.ceil(E/t.maxTextureSize),E=t.maxTextureSize);const w=new Float32Array(E*x*4*f),A=new Rf(w,E,x,f);A.type=ti,A.needsUpdate=!0;const S=v*4;for(let T=0;T<f;T++){const I=m[T],F=M[T],k=y[T],q=E*x*4*T;for(let G=0;G<I.count;G++){const L=G*S;g===!0&&(s.fromBufferAttribute(I,G),w[q+L+0]=s.x,w[q+L+1]=s.y,w[q+L+2]=s.z,w[q+L+3]=0),_===!0&&(s.fromBufferAttribute(F,G),w[q+L+4]=s.x,w[q+L+5]=s.y,w[q+L+6]=s.z,w[q+L+7]=0),p===!0&&(s.fromBufferAttribute(k,G),w[q+L+8]=s.x,w[q+L+9]=s.y,w[q+L+10]=s.z,w[q+L+11]=k.itemSize===4?s.w:1)}}u={count:f,texture:A,size:new Zt(E,x)},n.set(a,u),a.addEventListener("dispose",b)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let g=0;for(let p=0;p<l.length;p++)g+=l[p];const _=a.morphTargetsRelative?1:1-g;c.getUniforms().setValue(i,"morphTargetBaseInfluence",_),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",u.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function u_(i,t,e,n){let s=new WeakMap;function r(c){const l=n.render.frame,h=c.geometry,f=t.get(c,h);if(s.get(f)!==l&&(t.update(f),s.set(f,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){const u=c.skeleton;s.get(u)!==l&&(u.update(),s.set(u,l))}return f}function o(){s=new WeakMap}function a(c){const l=c.target;l.removeEventListener("dispose",a),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:o}}class zf extends pn{constructor(t,e,n,s,r,o,a,c,l,h=Ys){if(h!==Ys&&h!==nr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===Ys&&(n=ds),n===void 0&&h===nr&&(n=er),super(null,s,r,o,a,c,h,n,l),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:Cn,this.minFilter=c!==void 0?c:Cn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}const kf=new pn,ou=new zf(1,1),Gf=new Rf,Hf=new Jp,Vf=new Bf,au=[],cu=[],lu=new Float32Array(16),hu=new Float32Array(9),uu=new Float32Array(4);function ur(i,t,e){const n=i[0];if(n<=0||n>0)return i;const s=t*e;let r=au[s];if(r===void 0&&(r=new Float32Array(s),au[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function $e(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Ze(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function ya(i,t){let e=cu[t];e===void 0&&(e=new Int32Array(t),cu[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function d_(i,t){const e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function f_(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if($e(e,t))return;i.uniform2fv(this.addr,t),Ze(e,t)}}function p_(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if($e(e,t))return;i.uniform3fv(this.addr,t),Ze(e,t)}}function m_(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if($e(e,t))return;i.uniform4fv(this.addr,t),Ze(e,t)}}function g_(i,t){const e=this.cache,n=t.elements;if(n===void 0){if($e(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Ze(e,t)}else{if($e(e,n))return;uu.set(n),i.uniformMatrix2fv(this.addr,!1,uu),Ze(e,n)}}function __(i,t){const e=this.cache,n=t.elements;if(n===void 0){if($e(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Ze(e,t)}else{if($e(e,n))return;hu.set(n),i.uniformMatrix3fv(this.addr,!1,hu),Ze(e,n)}}function v_(i,t){const e=this.cache,n=t.elements;if(n===void 0){if($e(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Ze(e,t)}else{if($e(e,n))return;lu.set(n),i.uniformMatrix4fv(this.addr,!1,lu),Ze(e,n)}}function x_(i,t){const e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function M_(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if($e(e,t))return;i.uniform2iv(this.addr,t),Ze(e,t)}}function y_(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if($e(e,t))return;i.uniform3iv(this.addr,t),Ze(e,t)}}function w_(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if($e(e,t))return;i.uniform4iv(this.addr,t),Ze(e,t)}}function S_(i,t){const e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function b_(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if($e(e,t))return;i.uniform2uiv(this.addr,t),Ze(e,t)}}function E_(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if($e(e,t))return;i.uniform3uiv(this.addr,t),Ze(e,t)}}function T_(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if($e(e,t))return;i.uniform4uiv(this.addr,t),Ze(e,t)}}function A_(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(ou.compareFunction=Tf,r=ou):r=kf,e.setTexture2D(t||r,s)}function C_(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Hf,s)}function R_(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||Vf,s)}function P_(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Gf,s)}function I_(i){switch(i){case 5126:return d_;case 35664:return f_;case 35665:return p_;case 35666:return m_;case 35674:return g_;case 35675:return __;case 35676:return v_;case 5124:case 35670:return x_;case 35667:case 35671:return M_;case 35668:case 35672:return y_;case 35669:case 35673:return w_;case 5125:return S_;case 36294:return b_;case 36295:return E_;case 36296:return T_;case 35678:case 36198:case 36298:case 36306:case 35682:return A_;case 35679:case 36299:case 36307:return C_;case 35680:case 36300:case 36308:case 36293:return R_;case 36289:case 36303:case 36311:case 36292:return P_}}function L_(i,t){i.uniform1fv(this.addr,t)}function D_(i,t){const e=ur(t,this.size,2);i.uniform2fv(this.addr,e)}function U_(i,t){const e=ur(t,this.size,3);i.uniform3fv(this.addr,e)}function N_(i,t){const e=ur(t,this.size,4);i.uniform4fv(this.addr,e)}function F_(i,t){const e=ur(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function B_(i,t){const e=ur(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function O_(i,t){const e=ur(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function z_(i,t){i.uniform1iv(this.addr,t)}function k_(i,t){i.uniform2iv(this.addr,t)}function G_(i,t){i.uniform3iv(this.addr,t)}function H_(i,t){i.uniform4iv(this.addr,t)}function V_(i,t){i.uniform1uiv(this.addr,t)}function W_(i,t){i.uniform2uiv(this.addr,t)}function X_(i,t){i.uniform3uiv(this.addr,t)}function Y_(i,t){i.uniform4uiv(this.addr,t)}function q_(i,t,e){const n=this.cache,s=t.length,r=ya(e,s);$e(n,r)||(i.uniform1iv(this.addr,r),Ze(n,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||kf,r[o])}function $_(i,t,e){const n=this.cache,s=t.length,r=ya(e,s);$e(n,r)||(i.uniform1iv(this.addr,r),Ze(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Hf,r[o])}function Z_(i,t,e){const n=this.cache,s=t.length,r=ya(e,s);$e(n,r)||(i.uniform1iv(this.addr,r),Ze(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||Vf,r[o])}function j_(i,t,e){const n=this.cache,s=t.length,r=ya(e,s);$e(n,r)||(i.uniform1iv(this.addr,r),Ze(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Gf,r[o])}function K_(i){switch(i){case 5126:return L_;case 35664:return D_;case 35665:return U_;case 35666:return N_;case 35674:return F_;case 35675:return B_;case 35676:return O_;case 5124:case 35670:return z_;case 35667:case 35671:return k_;case 35668:case 35672:return G_;case 35669:case 35673:return H_;case 5125:return V_;case 36294:return W_;case 36295:return X_;case 36296:return Y_;case 35678:case 36198:case 36298:case 36306:case 35682:return q_;case 35679:case 36299:case 36307:return $_;case 35680:case 36300:case 36308:case 36293:return Z_;case 36289:case 36303:case 36311:case 36292:return j_}}class J_{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=I_(e.type)}}class Q_{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=K_(e.type)}}class tv{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const s=this.seq;for(let r=0,o=s.length;r!==o;++r){const a=s[r];a.setValue(t,e[a.id],n)}}}const rc=/(\w+)(\])?(\[|\.)?/g;function du(i,t){i.seq.push(t),i.map[t.id]=t}function ev(i,t,e){const n=i.name,s=n.length;for(rc.lastIndex=0;;){const r=rc.exec(n),o=rc.lastIndex;let a=r[1];const c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){du(e,l===void 0?new J_(a,i,t):new Q_(a,i,t));break}else{let f=e.map[a];f===void 0&&(f=new tv(a),du(e,f)),e=f}}}class Yo{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){const r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);ev(r,o,this)}}setValue(t,e,n,s){const r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){const s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){const a=e[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,e){const n=[];for(let s=0,r=t.length;s!==r;++s){const o=t[s];o.id in e&&n.push(o)}return n}}function fu(i,t,e){const n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}const nv=37297;let iv=0;function sv(i,t){const e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){const a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}const pu=new se;function rv(i){he._getMatrix(pu,he.workingColorSpace,i);const t=`mat3( ${pu.elements.map(e=>e.toFixed(4))} )`;switch(he.getTransfer(i)){case Ma:return[t,"LinearTransferOETF"];case Me:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function mu(i,t,e){const n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";const r=/ERROR: 0:(\d+)/.exec(s);if(r){const o=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+sv(i.getShaderSource(t),o)}else return s}function ov(i,t){const e=rv(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function av(i,t){let e;switch(t){case hf:e="Linear";break;case uf:e="Reinhard";break;case df:e="Cineon";break;case Wl:e="ACESFilmic";break;case ff:e="AgX";break;case pf:e="Neutral";break;case Ip:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const xo=new U;function cv(){he.getLuminanceCoefficients(xo);const i=xo.x.toFixed(4),t=xo.y.toFixed(4),e=xo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function lv(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Cr).join(`
`)}function hv(i){const t=[];for(const e in i){const n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function uv(i,t){const e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const r=i.getActiveAttrib(t,s),o=r.name;let a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function Cr(i){return i!==""}function gu(i,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function _u(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const dv=/^[ \t]*#include +<([\w\d./]+)>/gm;function bl(i){return i.replace(dv,pv)}const fv=new Map;function pv(i,t){let e=ae[t];if(e===void 0){const n=fv.get(t);if(n!==void 0)e=ae[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return bl(e)}const mv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function vu(i){return i.replace(mv,gv)}function gv(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function xu(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function _v(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===af?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===cf?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===hi&&(t="SHADOWMAP_TYPE_VSM"),t}function vv(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Qs:case tr:t="ENVMAP_TYPE_CUBE";break;case xa:t="ENVMAP_TYPE_CUBE_UV";break}return t}function xv(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case tr:t="ENVMAP_MODE_REFRACTION";break}return t}function Mv(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case lf:t="ENVMAP_BLENDING_MULTIPLY";break;case Rp:t="ENVMAP_BLENDING_MIX";break;case Pp:t="ENVMAP_BLENDING_ADD";break}return t}function yv(i){const t=i.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),7*16)),texelHeight:n,maxMip:e}}function wv(i,t,e,n){const s=i.getContext(),r=e.defines;let o=e.vertexShader,a=e.fragmentShader;const c=_v(e),l=vv(e),h=xv(e),f=Mv(e),u=yv(e),d=lv(e),g=hv(r),_=s.createProgram();let p,m,M=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Cr).join(`
`),p.length>0&&(p+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Cr).join(`
`),m.length>0&&(m+=`
`)):(p=[xu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Cr).join(`
`),m=[xu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+f:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Ni?"#define TONE_MAPPING":"",e.toneMapping!==Ni?ae.tonemapping_pars_fragment:"",e.toneMapping!==Ni?av("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ae.colorspace_pars_fragment,ov("linearToOutputTexel",e.outputColorSpace),cv(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Cr).join(`
`)),o=bl(o),o=gu(o,e),o=_u(o,e),a=bl(a),a=gu(a,e),a=_u(a,e),o=vu(o),a=vu(a),e.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,p=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,m=["#define varying in",e.glslVersion===Dh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Dh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);const y=M+p+o,v=M+m+a,E=fu(s,s.VERTEX_SHADER,y),x=fu(s,s.FRAGMENT_SHADER,v);s.attachShader(_,E),s.attachShader(_,x),e.index0AttributeName!==void 0?s.bindAttribLocation(_,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function w(T){if(i.debug.checkShaderErrors){const I=s.getProgramInfoLog(_).trim(),F=s.getShaderInfoLog(E).trim(),k=s.getShaderInfoLog(x).trim();let q=!0,G=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(q=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,_,E,x);else{const L=mu(s,E,"vertex"),B=mu(s,x,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+T.name+`
Material Type: `+T.type+`

Program Info Log: `+I+`
`+L+`
`+B)}else I!==""?console.warn("THREE.WebGLProgram: Program Info Log:",I):(F===""||k==="")&&(G=!1);G&&(T.diagnostics={runnable:q,programLog:I,vertexShader:{log:F,prefix:p},fragmentShader:{log:k,prefix:m}})}s.deleteShader(E),s.deleteShader(x),A=new Yo(s,_),S=uv(s,_)}let A;this.getUniforms=function(){return A===void 0&&w(this),A};let S;this.getAttributes=function(){return S===void 0&&w(this),S};let b=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return b===!1&&(b=s.getProgramParameter(_,nv)),b},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=iv++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=E,this.fragmentShader=x,this}let Sv=0;class bv{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new Ev(t),e.set(t,n)),n}}class Ev{constructor(t){this.id=Sv++,this.code=t,this.usedTimes=0}}function Tv(i,t,e,n,s,r,o){const a=new If,c=new bv,l=new Set,h=[],f=s.logarithmicDepthBuffer,u=s.vertexTextures;let d=s.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(S){return l.add(S),S===0?"uv":`uv${S}`}function p(S,b,T,I,F){const k=I.fog,q=F.geometry,G=S.isMeshStandardMaterial?I.environment:null,L=(S.isMeshStandardMaterial?e:t).get(S.envMap||G),B=L&&L.mapping===xa?L.image.height:null,K=g[S.type];S.precision!==null&&(d=s.getMaxPrecision(S.precision),d!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",d,"instead."));const st=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,gt=st!==void 0?st.length:0;let dt=0;q.morphAttributes.position!==void 0&&(dt=1),q.morphAttributes.normal!==void 0&&(dt=2),q.morphAttributes.color!==void 0&&(dt=3);let ut,V,it,mt;if(K){const ve=Jn[K];ut=ve.vertexShader,V=ve.fragmentShader}else ut=S.vertexShader,V=S.fragmentShader,c.update(S),it=c.getVertexShaderID(S),mt=c.getFragmentShaderID(S);const ht=i.getRenderTarget(),lt=i.state.buffers.depth.getReversed(),O=F.isInstancedMesh===!0,W=F.isBatchedMesh===!0,et=!!S.map,rt=!!S.matcap,St=!!L,N=!!S.aoMap,Bt=!!S.lightMap,Et=!!S.bumpMap,Pt=!!S.normalMap,wt=!!S.displacementMap,Yt=!!S.emissiveMap,yt=!!S.metalnessMap,P=!!S.roughnessMap,C=S.anisotropy>0,j=S.clearcoat>0,ct=S.dispersion>0,ft=S.iridescence>0,at=S.sheen>0,Ot=S.transmission>0,At=C&&!!S.anisotropyMap,Ut=j&&!!S.clearcoatMap,de=j&&!!S.clearcoatNormalMap,vt=j&&!!S.clearcoatRoughnessMap,Nt=ft&&!!S.iridescenceMap,jt=ft&&!!S.iridescenceThicknessMap,Jt=at&&!!S.sheenColorMap,Ft=at&&!!S.sheenRoughnessMap,le=!!S.specularMap,oe=!!S.specularColorMap,Ae=!!S.specularIntensityMap,X=Ot&&!!S.transmissionMap,Tt=Ot&&!!S.thicknessMap,ot=!!S.gradientMap,pt=!!S.alphaMap,It=S.alphaTest>0,Ct=!!S.alphaHash,ne=!!S.extensions;let Ne=Ni;S.toneMapped&&(ht===null||ht.isXRRenderTarget===!0)&&(Ne=i.toneMapping);const cn={shaderID:K,shaderType:S.type,shaderName:S.name,vertexShader:ut,fragmentShader:V,defines:S.defines,customVertexShaderID:it,customFragmentShaderID:mt,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:d,batching:W,batchingColor:W&&F._colorsTexture!==null,instancing:O,instancingColor:O&&F.instanceColor!==null,instancingMorph:O&&F.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:ht===null?i.outputColorSpace:ht.isXRRenderTarget===!0?ht.texture.colorSpace:ar,alphaToCoverage:!!S.alphaToCoverage,map:et,matcap:rt,envMap:St,envMapMode:St&&L.mapping,envMapCubeUVHeight:B,aoMap:N,lightMap:Bt,bumpMap:Et,normalMap:Pt,displacementMap:u&&wt,emissiveMap:Yt,normalMapObjectSpace:Pt&&S.normalMapType===Np,normalMapTangentSpace:Pt&&S.normalMapType===Ef,metalnessMap:yt,roughnessMap:P,anisotropy:C,anisotropyMap:At,clearcoat:j,clearcoatMap:Ut,clearcoatNormalMap:de,clearcoatRoughnessMap:vt,dispersion:ct,iridescence:ft,iridescenceMap:Nt,iridescenceThicknessMap:jt,sheen:at,sheenColorMap:Jt,sheenRoughnessMap:Ft,specularMap:le,specularColorMap:oe,specularIntensityMap:Ae,transmission:Ot,transmissionMap:X,thicknessMap:Tt,gradientMap:ot,opaque:S.transparent===!1&&S.blending===Xs&&S.alphaToCoverage===!1,alphaMap:pt,alphaTest:It,alphaHash:Ct,combine:S.combine,mapUv:et&&_(S.map.channel),aoMapUv:N&&_(S.aoMap.channel),lightMapUv:Bt&&_(S.lightMap.channel),bumpMapUv:Et&&_(S.bumpMap.channel),normalMapUv:Pt&&_(S.normalMap.channel),displacementMapUv:wt&&_(S.displacementMap.channel),emissiveMapUv:Yt&&_(S.emissiveMap.channel),metalnessMapUv:yt&&_(S.metalnessMap.channel),roughnessMapUv:P&&_(S.roughnessMap.channel),anisotropyMapUv:At&&_(S.anisotropyMap.channel),clearcoatMapUv:Ut&&_(S.clearcoatMap.channel),clearcoatNormalMapUv:de&&_(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:vt&&_(S.clearcoatRoughnessMap.channel),iridescenceMapUv:Nt&&_(S.iridescenceMap.channel),iridescenceThicknessMapUv:jt&&_(S.iridescenceThicknessMap.channel),sheenColorMapUv:Jt&&_(S.sheenColorMap.channel),sheenRoughnessMapUv:Ft&&_(S.sheenRoughnessMap.channel),specularMapUv:le&&_(S.specularMap.channel),specularColorMapUv:oe&&_(S.specularColorMap.channel),specularIntensityMapUv:Ae&&_(S.specularIntensityMap.channel),transmissionMapUv:X&&_(S.transmissionMap.channel),thicknessMapUv:Tt&&_(S.thicknessMap.channel),alphaMapUv:pt&&_(S.alphaMap.channel),vertexTangents:!!q.attributes.tangent&&(Pt||C),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,pointsUvs:F.isPoints===!0&&!!q.attributes.uv&&(et||pt),fog:!!k,useFog:S.fog===!0,fogExp2:!!k&&k.isFogExp2,flatShading:S.flatShading===!0,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:f,reverseDepthBuffer:lt,skinning:F.isSkinnedMesh===!0,morphTargets:q.morphAttributes.position!==void 0,morphNormals:q.morphAttributes.normal!==void 0,morphColors:q.morphAttributes.color!==void 0,morphTargetsCount:gt,morphTextureStride:dt,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:S.dithering,shadowMapEnabled:i.shadowMap.enabled&&T.length>0,shadowMapType:i.shadowMap.type,toneMapping:Ne,decodeVideoTexture:et&&S.map.isVideoTexture===!0&&he.getTransfer(S.map.colorSpace)===Me,decodeVideoTextureEmissive:Yt&&S.emissiveMap.isVideoTexture===!0&&he.getTransfer(S.emissiveMap.colorSpace)===Me,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===sn,flipSided:S.side===fn,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:ne&&S.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ne&&S.extensions.multiDraw===!0||W)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return cn.vertexUv1s=l.has(1),cn.vertexUv2s=l.has(2),cn.vertexUv3s=l.has(3),l.clear(),cn}function m(S){const b=[];if(S.shaderID?b.push(S.shaderID):(b.push(S.customVertexShaderID),b.push(S.customFragmentShaderID)),S.defines!==void 0)for(const T in S.defines)b.push(T),b.push(S.defines[T]);return S.isRawShaderMaterial===!1&&(M(b,S),y(b,S),b.push(i.outputColorSpace)),b.push(S.customProgramCacheKey),b.join()}function M(S,b){S.push(b.precision),S.push(b.outputColorSpace),S.push(b.envMapMode),S.push(b.envMapCubeUVHeight),S.push(b.mapUv),S.push(b.alphaMapUv),S.push(b.lightMapUv),S.push(b.aoMapUv),S.push(b.bumpMapUv),S.push(b.normalMapUv),S.push(b.displacementMapUv),S.push(b.emissiveMapUv),S.push(b.metalnessMapUv),S.push(b.roughnessMapUv),S.push(b.anisotropyMapUv),S.push(b.clearcoatMapUv),S.push(b.clearcoatNormalMapUv),S.push(b.clearcoatRoughnessMapUv),S.push(b.iridescenceMapUv),S.push(b.iridescenceThicknessMapUv),S.push(b.sheenColorMapUv),S.push(b.sheenRoughnessMapUv),S.push(b.specularMapUv),S.push(b.specularColorMapUv),S.push(b.specularIntensityMapUv),S.push(b.transmissionMapUv),S.push(b.thicknessMapUv),S.push(b.combine),S.push(b.fogExp2),S.push(b.sizeAttenuation),S.push(b.morphTargetsCount),S.push(b.morphAttributeCount),S.push(b.numDirLights),S.push(b.numPointLights),S.push(b.numSpotLights),S.push(b.numSpotLightMaps),S.push(b.numHemiLights),S.push(b.numRectAreaLights),S.push(b.numDirLightShadows),S.push(b.numPointLightShadows),S.push(b.numSpotLightShadows),S.push(b.numSpotLightShadowsWithMaps),S.push(b.numLightProbes),S.push(b.shadowMapType),S.push(b.toneMapping),S.push(b.numClippingPlanes),S.push(b.numClipIntersection),S.push(b.depthPacking)}function y(S,b){a.disableAll(),b.supportsVertexTextures&&a.enable(0),b.instancing&&a.enable(1),b.instancingColor&&a.enable(2),b.instancingMorph&&a.enable(3),b.matcap&&a.enable(4),b.envMap&&a.enable(5),b.normalMapObjectSpace&&a.enable(6),b.normalMapTangentSpace&&a.enable(7),b.clearcoat&&a.enable(8),b.iridescence&&a.enable(9),b.alphaTest&&a.enable(10),b.vertexColors&&a.enable(11),b.vertexAlphas&&a.enable(12),b.vertexUv1s&&a.enable(13),b.vertexUv2s&&a.enable(14),b.vertexUv3s&&a.enable(15),b.vertexTangents&&a.enable(16),b.anisotropy&&a.enable(17),b.alphaHash&&a.enable(18),b.batching&&a.enable(19),b.dispersion&&a.enable(20),b.batchingColor&&a.enable(21),S.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reverseDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),S.push(a.mask)}function v(S){const b=g[S.type];let T;if(b){const I=Jn[b];T=Gr.clone(I.uniforms)}else T=S.uniforms;return T}function E(S,b){let T;for(let I=0,F=h.length;I<F;I++){const k=h[I];if(k.cacheKey===b){T=k,++T.usedTimes;break}}return T===void 0&&(T=new wv(i,b,S,r),h.push(T)),T}function x(S){if(--S.usedTimes===0){const b=h.indexOf(S);h[b]=h[h.length-1],h.pop(),S.destroy()}}function w(S){c.remove(S)}function A(){c.dispose()}return{getParameters:p,getProgramCacheKey:m,getUniforms:v,acquireProgram:E,releaseProgram:x,releaseShaderCache:w,programs:h,dispose:A}}function Av(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,c){i.get(o)[a]=c}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function Cv(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function Mu(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function yu(){const i=[];let t=0;const e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(f,u,d,g,_,p){let m=i[t];return m===void 0?(m={id:f.id,object:f,geometry:u,material:d,groupOrder:g,renderOrder:f.renderOrder,z:_,group:p},i[t]=m):(m.id=f.id,m.object=f,m.geometry=u,m.material=d,m.groupOrder=g,m.renderOrder=f.renderOrder,m.z=_,m.group=p),t++,m}function a(f,u,d,g,_,p){const m=o(f,u,d,g,_,p);d.transmission>0?n.push(m):d.transparent===!0?s.push(m):e.push(m)}function c(f,u,d,g,_,p){const m=o(f,u,d,g,_,p);d.transmission>0?n.unshift(m):d.transparent===!0?s.unshift(m):e.unshift(m)}function l(f,u){e.length>1&&e.sort(f||Cv),n.length>1&&n.sort(u||Mu),s.length>1&&s.sort(u||Mu)}function h(){for(let f=t,u=i.length;f<u;f++){const d=i[f];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:c,finish:h,sort:l}}function Rv(){let i=new WeakMap;function t(n,s){const r=i.get(n);let o;return r===void 0?(o=new yu,i.set(n,[o])):s>=r.length?(o=new yu,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function Pv(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new U,color:new H};break;case"SpotLight":e={position:new U,direction:new U,color:new H,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new U,color:new H,distance:0,decay:0};break;case"HemisphereLight":e={direction:new U,skyColor:new H,groundColor:new H};break;case"RectAreaLight":e={color:new H,position:new U,halfWidth:new U,halfHeight:new U};break}return i[t.id]=e,e}}}function Iv(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Zt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Zt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Zt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}let Lv=0;function Dv(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Uv(i){const t=new Pv,e=Iv(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new U);const s=new U,r=new ce,o=new ce;function a(l){let h=0,f=0,u=0;for(let S=0;S<9;S++)n.probe[S].set(0,0,0);let d=0,g=0,_=0,p=0,m=0,M=0,y=0,v=0,E=0,x=0,w=0;l.sort(Dv);for(let S=0,b=l.length;S<b;S++){const T=l[S],I=T.color,F=T.intensity,k=T.distance,q=T.shadow&&T.shadow.map?T.shadow.map.texture:null;if(T.isAmbientLight)h+=I.r*F,f+=I.g*F,u+=I.b*F;else if(T.isLightProbe){for(let G=0;G<9;G++)n.probe[G].addScaledVector(T.sh.coefficients[G],F);w++}else if(T.isDirectionalLight){const G=t.get(T);if(G.color.copy(T.color).multiplyScalar(T.intensity),T.castShadow){const L=T.shadow,B=e.get(T);B.shadowIntensity=L.intensity,B.shadowBias=L.bias,B.shadowNormalBias=L.normalBias,B.shadowRadius=L.radius,B.shadowMapSize=L.mapSize,n.directionalShadow[d]=B,n.directionalShadowMap[d]=q,n.directionalShadowMatrix[d]=T.shadow.matrix,M++}n.directional[d]=G,d++}else if(T.isSpotLight){const G=t.get(T);G.position.setFromMatrixPosition(T.matrixWorld),G.color.copy(I).multiplyScalar(F),G.distance=k,G.coneCos=Math.cos(T.angle),G.penumbraCos=Math.cos(T.angle*(1-T.penumbra)),G.decay=T.decay,n.spot[_]=G;const L=T.shadow;if(T.map&&(n.spotLightMap[E]=T.map,E++,L.updateMatrices(T),T.castShadow&&x++),n.spotLightMatrix[_]=L.matrix,T.castShadow){const B=e.get(T);B.shadowIntensity=L.intensity,B.shadowBias=L.bias,B.shadowNormalBias=L.normalBias,B.shadowRadius=L.radius,B.shadowMapSize=L.mapSize,n.spotShadow[_]=B,n.spotShadowMap[_]=q,v++}_++}else if(T.isRectAreaLight){const G=t.get(T);G.color.copy(I).multiplyScalar(F),G.halfWidth.set(T.width*.5,0,0),G.halfHeight.set(0,T.height*.5,0),n.rectArea[p]=G,p++}else if(T.isPointLight){const G=t.get(T);if(G.color.copy(T.color).multiplyScalar(T.intensity),G.distance=T.distance,G.decay=T.decay,T.castShadow){const L=T.shadow,B=e.get(T);B.shadowIntensity=L.intensity,B.shadowBias=L.bias,B.shadowNormalBias=L.normalBias,B.shadowRadius=L.radius,B.shadowMapSize=L.mapSize,B.shadowCameraNear=L.camera.near,B.shadowCameraFar=L.camera.far,n.pointShadow[g]=B,n.pointShadowMap[g]=q,n.pointShadowMatrix[g]=T.shadow.matrix,y++}n.point[g]=G,g++}else if(T.isHemisphereLight){const G=t.get(T);G.skyColor.copy(T.color).multiplyScalar(F),G.groundColor.copy(T.groundColor).multiplyScalar(F),n.hemi[m]=G,m++}}p>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=bt.LTC_FLOAT_1,n.rectAreaLTC2=bt.LTC_FLOAT_2):(n.rectAreaLTC1=bt.LTC_HALF_1,n.rectAreaLTC2=bt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=f,n.ambient[2]=u;const A=n.hash;(A.directionalLength!==d||A.pointLength!==g||A.spotLength!==_||A.rectAreaLength!==p||A.hemiLength!==m||A.numDirectionalShadows!==M||A.numPointShadows!==y||A.numSpotShadows!==v||A.numSpotMaps!==E||A.numLightProbes!==w)&&(n.directional.length=d,n.spot.length=_,n.rectArea.length=p,n.point.length=g,n.hemi.length=m,n.directionalShadow.length=M,n.directionalShadowMap.length=M,n.pointShadow.length=y,n.pointShadowMap.length=y,n.spotShadow.length=v,n.spotShadowMap.length=v,n.directionalShadowMatrix.length=M,n.pointShadowMatrix.length=y,n.spotLightMatrix.length=v+E-x,n.spotLightMap.length=E,n.numSpotLightShadowsWithMaps=x,n.numLightProbes=w,A.directionalLength=d,A.pointLength=g,A.spotLength=_,A.rectAreaLength=p,A.hemiLength=m,A.numDirectionalShadows=M,A.numPointShadows=y,A.numSpotShadows=v,A.numSpotMaps=E,A.numLightProbes=w,n.version=Lv++)}function c(l,h){let f=0,u=0,d=0,g=0,_=0;const p=h.matrixWorldInverse;for(let m=0,M=l.length;m<M;m++){const y=l[m];if(y.isDirectionalLight){const v=n.directional[f];v.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(p),f++}else if(y.isSpotLight){const v=n.spot[d];v.position.setFromMatrixPosition(y.matrixWorld),v.position.applyMatrix4(p),v.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(p),d++}else if(y.isRectAreaLight){const v=n.rectArea[g];v.position.setFromMatrixPosition(y.matrixWorld),v.position.applyMatrix4(p),o.identity(),r.copy(y.matrixWorld),r.premultiply(p),o.extractRotation(r),v.halfWidth.set(y.width*.5,0,0),v.halfHeight.set(0,y.height*.5,0),v.halfWidth.applyMatrix4(o),v.halfHeight.applyMatrix4(o),g++}else if(y.isPointLight){const v=n.point[u];v.position.setFromMatrixPosition(y.matrixWorld),v.position.applyMatrix4(p),u++}else if(y.isHemisphereLight){const v=n.hemi[_];v.direction.setFromMatrixPosition(y.matrixWorld),v.direction.transformDirection(p),_++}}}return{setup:a,setupView:c,state:n}}function wu(i){const t=new Uv(i),e=[],n=[];function s(h){l.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function o(h){n.push(h)}function a(){t.setup(e)}function c(h){t.setupView(e,h)}const l={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function Nv(i){let t=new WeakMap;function e(s,r=0){const o=t.get(s);let a;return o===void 0?(a=new wu(i),t.set(s,[a])):r>=o.length?(a=new wu(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}class Fv extends hr{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Dp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class Bv extends hr{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const Ov=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,zv=`uniform sampler2D shadow_pass;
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
}`;function kv(i,t,e){let n=new Jl;const s=new Zt,r=new Zt,o=new ye,a=new Fv({depthPacking:Up}),c=new Bv,l={},h=e.maxTextureSize,f={[Oi]:fn,[fn]:Oi,[sn]:sn},u=new tn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Zt},radius:{value:4}},vertexShader:Ov,fragmentShader:zv}),d=u.clone();d.defines.HORIZONTAL_PASS=1;const g=new Ue;g.setAttribute("position",new De(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new Dt(g,u),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=af;let m=this.type;this.render=function(x,w,A){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||x.length===0)return;const S=i.getRenderTarget(),b=i.getActiveCubeFace(),T=i.getActiveMipmapLevel(),I=i.state;I.setBlending(pi),I.buffers.color.setClear(1,1,1,1),I.buffers.depth.setTest(!0),I.setScissorTest(!1);const F=m!==hi&&this.type===hi,k=m===hi&&this.type!==hi;for(let q=0,G=x.length;q<G;q++){const L=x[q],B=L.shadow;if(B===void 0){console.warn("THREE.WebGLShadowMap:",L,"has no shadow.");continue}if(B.autoUpdate===!1&&B.needsUpdate===!1)continue;s.copy(B.mapSize);const K=B.getFrameExtents();if(s.multiply(K),r.copy(B.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/K.x),s.x=r.x*K.x,B.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/K.y),s.y=r.y*K.y,B.mapSize.y=r.y)),B.map===null||F===!0||k===!0){const gt=this.type!==hi?{minFilter:Cn,magFilter:Cn}:{};B.map!==null&&B.map.dispose(),B.map=new qn(s.x,s.y,gt),B.map.texture.name=L.name+".shadowMap",B.camera.updateProjectionMatrix()}i.setRenderTarget(B.map),i.clear();const st=B.getViewportCount();for(let gt=0;gt<st;gt++){const dt=B.getViewport(gt);o.set(r.x*dt.x,r.y*dt.y,r.x*dt.z,r.y*dt.w),I.viewport(o),B.updateMatrices(L,gt),n=B.getFrustum(),v(w,A,B.camera,L,this.type)}B.isPointLightShadow!==!0&&this.type===hi&&M(B,A),B.needsUpdate=!1}m=this.type,p.needsUpdate=!1,i.setRenderTarget(S,b,T)};function M(x,w){const A=t.update(_);u.defines.VSM_SAMPLES!==x.blurSamples&&(u.defines.VSM_SAMPLES=x.blurSamples,d.defines.VSM_SAMPLES=x.blurSamples,u.needsUpdate=!0,d.needsUpdate=!0),x.mapPass===null&&(x.mapPass=new qn(s.x,s.y)),u.uniforms.shadow_pass.value=x.map.texture,u.uniforms.resolution.value=x.mapSize,u.uniforms.radius.value=x.radius,i.setRenderTarget(x.mapPass),i.clear(),i.renderBufferDirect(w,null,A,u,_,null),d.uniforms.shadow_pass.value=x.mapPass.texture,d.uniforms.resolution.value=x.mapSize,d.uniforms.radius.value=x.radius,i.setRenderTarget(x.map),i.clear(),i.renderBufferDirect(w,null,A,d,_,null)}function y(x,w,A,S){let b=null;const T=A.isPointLight===!0?x.customDistanceMaterial:x.customDepthMaterial;if(T!==void 0)b=T;else if(b=A.isPointLight===!0?c:a,i.localClippingEnabled&&w.clipShadows===!0&&Array.isArray(w.clippingPlanes)&&w.clippingPlanes.length!==0||w.displacementMap&&w.displacementScale!==0||w.alphaMap&&w.alphaTest>0||w.map&&w.alphaTest>0){const I=b.uuid,F=w.uuid;let k=l[I];k===void 0&&(k={},l[I]=k);let q=k[F];q===void 0&&(q=b.clone(),k[F]=q,w.addEventListener("dispose",E)),b=q}if(b.visible=w.visible,b.wireframe=w.wireframe,S===hi?b.side=w.shadowSide!==null?w.shadowSide:w.side:b.side=w.shadowSide!==null?w.shadowSide:f[w.side],b.alphaMap=w.alphaMap,b.alphaTest=w.alphaTest,b.map=w.map,b.clipShadows=w.clipShadows,b.clippingPlanes=w.clippingPlanes,b.clipIntersection=w.clipIntersection,b.displacementMap=w.displacementMap,b.displacementScale=w.displacementScale,b.displacementBias=w.displacementBias,b.wireframeLinewidth=w.wireframeLinewidth,b.linewidth=w.linewidth,A.isPointLight===!0&&b.isMeshDistanceMaterial===!0){const I=i.properties.get(b);I.light=A}return b}function v(x,w,A,S,b){if(x.visible===!1)return;if(x.layers.test(w.layers)&&(x.isMesh||x.isLine||x.isPoints)&&(x.castShadow||x.receiveShadow&&b===hi)&&(!x.frustumCulled||n.intersectsObject(x))){x.modelViewMatrix.multiplyMatrices(A.matrixWorldInverse,x.matrixWorld);const F=t.update(x),k=x.material;if(Array.isArray(k)){const q=F.groups;for(let G=0,L=q.length;G<L;G++){const B=q[G],K=k[B.materialIndex];if(K&&K.visible){const st=y(x,K,S,b);x.onBeforeShadow(i,x,w,A,F,st,B),i.renderBufferDirect(A,null,F,st,x,B),x.onAfterShadow(i,x,w,A,F,st,B)}}}else if(k.visible){const q=y(x,k,S,b);x.onBeforeShadow(i,x,w,A,F,q,null),i.renderBufferDirect(A,null,F,q,x,null),x.onAfterShadow(i,x,w,A,F,q,null)}}const I=x.children;for(let F=0,k=I.length;F<k;F++)v(I[F],w,A,S,b)}function E(x){x.target.removeEventListener("dispose",E);for(const A in l){const S=l[A],b=x.target.uuid;b in S&&(S[b].dispose(),delete S[b])}}}const Gv={[kc]:Gc,[Hc]:Xc,[Vc]:Yc,[Js]:Wc,[Gc]:kc,[Xc]:Hc,[Yc]:Vc,[Wc]:Js};function Hv(i,t){function e(){let X=!1;const Tt=new ye;let ot=null;const pt=new ye(0,0,0,0);return{setMask:function(It){ot!==It&&!X&&(i.colorMask(It,It,It,It),ot=It)},setLocked:function(It){X=It},setClear:function(It,Ct,ne,Ne,cn){cn===!0&&(It*=Ne,Ct*=Ne,ne*=Ne),Tt.set(It,Ct,ne,Ne),pt.equals(Tt)===!1&&(i.clearColor(It,Ct,ne,Ne),pt.copy(Tt))},reset:function(){X=!1,ot=null,pt.set(-1,0,0,0)}}}function n(){let X=!1,Tt=!1,ot=null,pt=null,It=null;return{setReversed:function(Ct){if(Tt!==Ct){const ne=t.get("EXT_clip_control");Tt?ne.clipControlEXT(ne.LOWER_LEFT_EXT,ne.ZERO_TO_ONE_EXT):ne.clipControlEXT(ne.LOWER_LEFT_EXT,ne.NEGATIVE_ONE_TO_ONE_EXT);const Ne=It;It=null,this.setClear(Ne)}Tt=Ct},getReversed:function(){return Tt},setTest:function(Ct){Ct?ht(i.DEPTH_TEST):lt(i.DEPTH_TEST)},setMask:function(Ct){ot!==Ct&&!X&&(i.depthMask(Ct),ot=Ct)},setFunc:function(Ct){if(Tt&&(Ct=Gv[Ct]),pt!==Ct){switch(Ct){case kc:i.depthFunc(i.NEVER);break;case Gc:i.depthFunc(i.ALWAYS);break;case Hc:i.depthFunc(i.LESS);break;case Js:i.depthFunc(i.LEQUAL);break;case Vc:i.depthFunc(i.EQUAL);break;case Wc:i.depthFunc(i.GEQUAL);break;case Xc:i.depthFunc(i.GREATER);break;case Yc:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}pt=Ct}},setLocked:function(Ct){X=Ct},setClear:function(Ct){It!==Ct&&(Tt&&(Ct=1-Ct),i.clearDepth(Ct),It=Ct)},reset:function(){X=!1,ot=null,pt=null,It=null,Tt=!1}}}function s(){let X=!1,Tt=null,ot=null,pt=null,It=null,Ct=null,ne=null,Ne=null,cn=null;return{setTest:function(ve){X||(ve?ht(i.STENCIL_TEST):lt(i.STENCIL_TEST))},setMask:function(ve){Tt!==ve&&!X&&(i.stencilMask(ve),Tt=ve)},setFunc:function(ve,zn,ii){(ot!==ve||pt!==zn||It!==ii)&&(i.stencilFunc(ve,zn,ii),ot=ve,pt=zn,It=ii)},setOp:function(ve,zn,ii){(Ct!==ve||ne!==zn||Ne!==ii)&&(i.stencilOp(ve,zn,ii),Ct=ve,ne=zn,Ne=ii)},setLocked:function(ve){X=ve},setClear:function(ve){cn!==ve&&(i.clearStencil(ve),cn=ve)},reset:function(){X=!1,Tt=null,ot=null,pt=null,It=null,Ct=null,ne=null,Ne=null,cn=null}}}const r=new e,o=new n,a=new s,c=new WeakMap,l=new WeakMap;let h={},f={},u=new WeakMap,d=[],g=null,_=!1,p=null,m=null,M=null,y=null,v=null,E=null,x=null,w=new H(0,0,0),A=0,S=!1,b=null,T=null,I=null,F=null,k=null;const q=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let G=!1,L=0;const B=i.getParameter(i.VERSION);B.indexOf("WebGL")!==-1?(L=parseFloat(/^WebGL (\d)/.exec(B)[1]),G=L>=1):B.indexOf("OpenGL ES")!==-1&&(L=parseFloat(/^OpenGL ES (\d)/.exec(B)[1]),G=L>=2);let K=null,st={};const gt=i.getParameter(i.SCISSOR_BOX),dt=i.getParameter(i.VIEWPORT),ut=new ye().fromArray(gt),V=new ye().fromArray(dt);function it(X,Tt,ot,pt){const It=new Uint8Array(4),Ct=i.createTexture();i.bindTexture(X,Ct),i.texParameteri(X,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(X,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let ne=0;ne<ot;ne++)X===i.TEXTURE_3D||X===i.TEXTURE_2D_ARRAY?i.texImage3D(Tt,0,i.RGBA,1,1,pt,0,i.RGBA,i.UNSIGNED_BYTE,It):i.texImage2D(Tt+ne,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,It);return Ct}const mt={};mt[i.TEXTURE_2D]=it(i.TEXTURE_2D,i.TEXTURE_2D,1),mt[i.TEXTURE_CUBE_MAP]=it(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),mt[i.TEXTURE_2D_ARRAY]=it(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),mt[i.TEXTURE_3D]=it(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ht(i.DEPTH_TEST),o.setFunc(Js),Et(!1),Pt(Rh),ht(i.CULL_FACE),N(pi);function ht(X){h[X]!==!0&&(i.enable(X),h[X]=!0)}function lt(X){h[X]!==!1&&(i.disable(X),h[X]=!1)}function O(X,Tt){return f[X]!==Tt?(i.bindFramebuffer(X,Tt),f[X]=Tt,X===i.DRAW_FRAMEBUFFER&&(f[i.FRAMEBUFFER]=Tt),X===i.FRAMEBUFFER&&(f[i.DRAW_FRAMEBUFFER]=Tt),!0):!1}function W(X,Tt){let ot=d,pt=!1;if(X){ot=u.get(Tt),ot===void 0&&(ot=[],u.set(Tt,ot));const It=X.textures;if(ot.length!==It.length||ot[0]!==i.COLOR_ATTACHMENT0){for(let Ct=0,ne=It.length;Ct<ne;Ct++)ot[Ct]=i.COLOR_ATTACHMENT0+Ct;ot.length=It.length,pt=!0}}else ot[0]!==i.BACK&&(ot[0]=i.BACK,pt=!0);pt&&i.drawBuffers(ot)}function et(X){return g!==X?(i.useProgram(X),g=X,!0):!1}const rt={[es]:i.FUNC_ADD,[dp]:i.FUNC_SUBTRACT,[fp]:i.FUNC_REVERSE_SUBTRACT};rt[pp]=i.MIN,rt[mp]=i.MAX;const St={[gp]:i.ZERO,[_p]:i.ONE,[vp]:i.SRC_COLOR,[Oc]:i.SRC_ALPHA,[bp]:i.SRC_ALPHA_SATURATE,[wp]:i.DST_COLOR,[Mp]:i.DST_ALPHA,[xp]:i.ONE_MINUS_SRC_COLOR,[zc]:i.ONE_MINUS_SRC_ALPHA,[Sp]:i.ONE_MINUS_DST_COLOR,[yp]:i.ONE_MINUS_DST_ALPHA,[Ep]:i.CONSTANT_COLOR,[Tp]:i.ONE_MINUS_CONSTANT_COLOR,[Ap]:i.CONSTANT_ALPHA,[Cp]:i.ONE_MINUS_CONSTANT_ALPHA};function N(X,Tt,ot,pt,It,Ct,ne,Ne,cn,ve){if(X===pi){_===!0&&(lt(i.BLEND),_=!1);return}if(_===!1&&(ht(i.BLEND),_=!0),X!==up){if(X!==p||ve!==S){if((m!==es||v!==es)&&(i.blendEquation(i.FUNC_ADD),m=es,v=es),ve)switch(X){case Xs:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case on:i.blendFunc(i.ONE,i.ONE);break;case sa:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Ph:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",X);break}else switch(X){case Xs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case on:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case sa:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Ph:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",X);break}M=null,y=null,E=null,x=null,w.set(0,0,0),A=0,p=X,S=ve}return}It=It||Tt,Ct=Ct||ot,ne=ne||pt,(Tt!==m||It!==v)&&(i.blendEquationSeparate(rt[Tt],rt[It]),m=Tt,v=It),(ot!==M||pt!==y||Ct!==E||ne!==x)&&(i.blendFuncSeparate(St[ot],St[pt],St[Ct],St[ne]),M=ot,y=pt,E=Ct,x=ne),(Ne.equals(w)===!1||cn!==A)&&(i.blendColor(Ne.r,Ne.g,Ne.b,cn),w.copy(Ne),A=cn),p=X,S=!1}function Bt(X,Tt){X.side===sn?lt(i.CULL_FACE):ht(i.CULL_FACE);let ot=X.side===fn;Tt&&(ot=!ot),Et(ot),X.blending===Xs&&X.transparent===!1?N(pi):N(X.blending,X.blendEquation,X.blendSrc,X.blendDst,X.blendEquationAlpha,X.blendSrcAlpha,X.blendDstAlpha,X.blendColor,X.blendAlpha,X.premultipliedAlpha),o.setFunc(X.depthFunc),o.setTest(X.depthTest),o.setMask(X.depthWrite),r.setMask(X.colorWrite);const pt=X.stencilWrite;a.setTest(pt),pt&&(a.setMask(X.stencilWriteMask),a.setFunc(X.stencilFunc,X.stencilRef,X.stencilFuncMask),a.setOp(X.stencilFail,X.stencilZFail,X.stencilZPass)),Yt(X.polygonOffset,X.polygonOffsetFactor,X.polygonOffsetUnits),X.alphaToCoverage===!0?ht(i.SAMPLE_ALPHA_TO_COVERAGE):lt(i.SAMPLE_ALPHA_TO_COVERAGE)}function Et(X){b!==X&&(X?i.frontFace(i.CW):i.frontFace(i.CCW),b=X)}function Pt(X){X!==lp?(ht(i.CULL_FACE),X!==T&&(X===Rh?i.cullFace(i.BACK):X===hp?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):lt(i.CULL_FACE),T=X}function wt(X){X!==I&&(G&&i.lineWidth(X),I=X)}function Yt(X,Tt,ot){X?(ht(i.POLYGON_OFFSET_FILL),(F!==Tt||k!==ot)&&(i.polygonOffset(Tt,ot),F=Tt,k=ot)):lt(i.POLYGON_OFFSET_FILL)}function yt(X){X?ht(i.SCISSOR_TEST):lt(i.SCISSOR_TEST)}function P(X){X===void 0&&(X=i.TEXTURE0+q-1),K!==X&&(i.activeTexture(X),K=X)}function C(X,Tt,ot){ot===void 0&&(K===null?ot=i.TEXTURE0+q-1:ot=K);let pt=st[ot];pt===void 0&&(pt={type:void 0,texture:void 0},st[ot]=pt),(pt.type!==X||pt.texture!==Tt)&&(K!==ot&&(i.activeTexture(ot),K=ot),i.bindTexture(X,Tt||mt[X]),pt.type=X,pt.texture=Tt)}function j(){const X=st[K];X!==void 0&&X.type!==void 0&&(i.bindTexture(X.type,null),X.type=void 0,X.texture=void 0)}function ct(){try{i.compressedTexImage2D.apply(i,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function ft(){try{i.compressedTexImage3D.apply(i,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function at(){try{i.texSubImage2D.apply(i,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Ot(){try{i.texSubImage3D.apply(i,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function At(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Ut(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function de(){try{i.texStorage2D.apply(i,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function vt(){try{i.texStorage3D.apply(i,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Nt(){try{i.texImage2D.apply(i,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function jt(){try{i.texImage3D.apply(i,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Jt(X){ut.equals(X)===!1&&(i.scissor(X.x,X.y,X.z,X.w),ut.copy(X))}function Ft(X){V.equals(X)===!1&&(i.viewport(X.x,X.y,X.z,X.w),V.copy(X))}function le(X,Tt){let ot=l.get(Tt);ot===void 0&&(ot=new WeakMap,l.set(Tt,ot));let pt=ot.get(X);pt===void 0&&(pt=i.getUniformBlockIndex(Tt,X.name),ot.set(X,pt))}function oe(X,Tt){const pt=l.get(Tt).get(X);c.get(Tt)!==pt&&(i.uniformBlockBinding(Tt,pt,X.__bindingPointIndex),c.set(Tt,pt))}function Ae(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},K=null,st={},f={},u=new WeakMap,d=[],g=null,_=!1,p=null,m=null,M=null,y=null,v=null,E=null,x=null,w=new H(0,0,0),A=0,S=!1,b=null,T=null,I=null,F=null,k=null,ut.set(0,0,i.canvas.width,i.canvas.height),V.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:ht,disable:lt,bindFramebuffer:O,drawBuffers:W,useProgram:et,setBlending:N,setMaterial:Bt,setFlipSided:Et,setCullFace:Pt,setLineWidth:wt,setPolygonOffset:Yt,setScissorTest:yt,activeTexture:P,bindTexture:C,unbindTexture:j,compressedTexImage2D:ct,compressedTexImage3D:ft,texImage2D:Nt,texImage3D:jt,updateUBOMapping:le,uniformBlockBinding:oe,texStorage2D:de,texStorage3D:vt,texSubImage2D:at,texSubImage3D:Ot,compressedTexSubImage2D:At,compressedTexSubImage3D:Ut,scissor:Jt,viewport:Ft,reset:Ae}}function Su(i,t,e,n){const s=Vv(n);switch(e){case xf:return i*t;case yf:return i*t;case wf:return i*t*2;case $l:return i*t/s.components*s.byteLength;case Zl:return i*t/s.components*s.byteLength;case Sf:return i*t*2/s.components*s.byteLength;case jl:return i*t*2/s.components*s.byteLength;case Mf:return i*t*3/s.components*s.byteLength;case Yn:return i*t*4/s.components*s.byteLength;case Kl:return i*t*4/s.components*s.byteLength;case Go:case Ho:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Vo:case Wo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Kc:case Qc:return Math.max(i,16)*Math.max(t,8)/4;case jc:case Jc:return Math.max(i,8)*Math.max(t,8)/2;case tl:case el:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case nl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case il:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case sl:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case rl:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case ol:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case al:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case cl:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case ll:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case hl:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case ul:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case dl:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case fl:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case pl:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case ml:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case gl:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Xo:case _l:case vl:return Math.ceil(i/4)*Math.ceil(t/4)*16;case bf:case xl:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Ml:case yl:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Vv(i){switch(i){case xi:case gf:return{byteLength:1,components:1};case kr:case _f:case mi:return{byteLength:2,components:1};case Yl:case ql:return{byteLength:2,components:4};case ds:case Xl:case ti:return{byteLength:4,components:1};case vf:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function Wv(i,t,e,n,s,r,o){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Zt,h=new WeakMap;let f;const u=new WeakMap;let d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(P,C){return d?new OffscreenCanvas(P,C):oa("canvas")}function _(P,C,j){let ct=1;const ft=yt(P);if((ft.width>j||ft.height>j)&&(ct=j/Math.max(ft.width,ft.height)),ct<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){const at=Math.floor(ct*ft.width),Ot=Math.floor(ct*ft.height);f===void 0&&(f=g(at,Ot));const At=C?g(at,Ot):f;return At.width=at,At.height=Ot,At.getContext("2d").drawImage(P,0,0,at,Ot),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ft.width+"x"+ft.height+") to ("+at+"x"+Ot+")."),At}else return"data"in P&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ft.width+"x"+ft.height+")."),P;return P}function p(P){return P.generateMipmaps}function m(P){i.generateMipmap(P)}function M(P){return P.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?i.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function y(P,C,j,ct,ft=!1){if(P!==null){if(i[P]!==void 0)return i[P];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let at=C;if(C===i.RED&&(j===i.FLOAT&&(at=i.R32F),j===i.HALF_FLOAT&&(at=i.R16F),j===i.UNSIGNED_BYTE&&(at=i.R8)),C===i.RED_INTEGER&&(j===i.UNSIGNED_BYTE&&(at=i.R8UI),j===i.UNSIGNED_SHORT&&(at=i.R16UI),j===i.UNSIGNED_INT&&(at=i.R32UI),j===i.BYTE&&(at=i.R8I),j===i.SHORT&&(at=i.R16I),j===i.INT&&(at=i.R32I)),C===i.RG&&(j===i.FLOAT&&(at=i.RG32F),j===i.HALF_FLOAT&&(at=i.RG16F),j===i.UNSIGNED_BYTE&&(at=i.RG8)),C===i.RG_INTEGER&&(j===i.UNSIGNED_BYTE&&(at=i.RG8UI),j===i.UNSIGNED_SHORT&&(at=i.RG16UI),j===i.UNSIGNED_INT&&(at=i.RG32UI),j===i.BYTE&&(at=i.RG8I),j===i.SHORT&&(at=i.RG16I),j===i.INT&&(at=i.RG32I)),C===i.RGB_INTEGER&&(j===i.UNSIGNED_BYTE&&(at=i.RGB8UI),j===i.UNSIGNED_SHORT&&(at=i.RGB16UI),j===i.UNSIGNED_INT&&(at=i.RGB32UI),j===i.BYTE&&(at=i.RGB8I),j===i.SHORT&&(at=i.RGB16I),j===i.INT&&(at=i.RGB32I)),C===i.RGBA_INTEGER&&(j===i.UNSIGNED_BYTE&&(at=i.RGBA8UI),j===i.UNSIGNED_SHORT&&(at=i.RGBA16UI),j===i.UNSIGNED_INT&&(at=i.RGBA32UI),j===i.BYTE&&(at=i.RGBA8I),j===i.SHORT&&(at=i.RGBA16I),j===i.INT&&(at=i.RGBA32I)),C===i.RGB&&j===i.UNSIGNED_INT_5_9_9_9_REV&&(at=i.RGB9_E5),C===i.RGBA){const Ot=ft?Ma:he.getTransfer(ct);j===i.FLOAT&&(at=i.RGBA32F),j===i.HALF_FLOAT&&(at=i.RGBA16F),j===i.UNSIGNED_BYTE&&(at=Ot===Me?i.SRGB8_ALPHA8:i.RGBA8),j===i.UNSIGNED_SHORT_4_4_4_4&&(at=i.RGBA4),j===i.UNSIGNED_SHORT_5_5_5_1&&(at=i.RGB5_A1)}return(at===i.R16F||at===i.R32F||at===i.RG16F||at===i.RG32F||at===i.RGBA16F||at===i.RGBA32F)&&t.get("EXT_color_buffer_float"),at}function v(P,C){let j;return P?C===null||C===ds||C===er?j=i.DEPTH24_STENCIL8:C===ti?j=i.DEPTH32F_STENCIL8:C===kr&&(j=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):C===null||C===ds||C===er?j=i.DEPTH_COMPONENT24:C===ti?j=i.DEPTH_COMPONENT32F:C===kr&&(j=i.DEPTH_COMPONENT16),j}function E(P,C){return p(P)===!0||P.isFramebufferTexture&&P.minFilter!==Cn&&P.minFilter!==Fn?Math.log2(Math.max(C.width,C.height))+1:P.mipmaps!==void 0&&P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?C.mipmaps.length:1}function x(P){const C=P.target;C.removeEventListener("dispose",x),A(C),C.isVideoTexture&&h.delete(C)}function w(P){const C=P.target;C.removeEventListener("dispose",w),b(C)}function A(P){const C=n.get(P);if(C.__webglInit===void 0)return;const j=P.source,ct=u.get(j);if(ct){const ft=ct[C.__cacheKey];ft.usedTimes--,ft.usedTimes===0&&S(P),Object.keys(ct).length===0&&u.delete(j)}n.remove(P)}function S(P){const C=n.get(P);i.deleteTexture(C.__webglTexture);const j=P.source,ct=u.get(j);delete ct[C.__cacheKey],o.memory.textures--}function b(P){const C=n.get(P);if(P.depthTexture&&(P.depthTexture.dispose(),n.remove(P.depthTexture)),P.isWebGLCubeRenderTarget)for(let ct=0;ct<6;ct++){if(Array.isArray(C.__webglFramebuffer[ct]))for(let ft=0;ft<C.__webglFramebuffer[ct].length;ft++)i.deleteFramebuffer(C.__webglFramebuffer[ct][ft]);else i.deleteFramebuffer(C.__webglFramebuffer[ct]);C.__webglDepthbuffer&&i.deleteRenderbuffer(C.__webglDepthbuffer[ct])}else{if(Array.isArray(C.__webglFramebuffer))for(let ct=0;ct<C.__webglFramebuffer.length;ct++)i.deleteFramebuffer(C.__webglFramebuffer[ct]);else i.deleteFramebuffer(C.__webglFramebuffer);if(C.__webglDepthbuffer&&i.deleteRenderbuffer(C.__webglDepthbuffer),C.__webglMultisampledFramebuffer&&i.deleteFramebuffer(C.__webglMultisampledFramebuffer),C.__webglColorRenderbuffer)for(let ct=0;ct<C.__webglColorRenderbuffer.length;ct++)C.__webglColorRenderbuffer[ct]&&i.deleteRenderbuffer(C.__webglColorRenderbuffer[ct]);C.__webglDepthRenderbuffer&&i.deleteRenderbuffer(C.__webglDepthRenderbuffer)}const j=P.textures;for(let ct=0,ft=j.length;ct<ft;ct++){const at=n.get(j[ct]);at.__webglTexture&&(i.deleteTexture(at.__webglTexture),o.memory.textures--),n.remove(j[ct])}n.remove(P)}let T=0;function I(){T=0}function F(){const P=T;return P>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+P+" texture units while this GPU supports only "+s.maxTextures),T+=1,P}function k(P){const C=[];return C.push(P.wrapS),C.push(P.wrapT),C.push(P.wrapR||0),C.push(P.magFilter),C.push(P.minFilter),C.push(P.anisotropy),C.push(P.internalFormat),C.push(P.format),C.push(P.type),C.push(P.generateMipmaps),C.push(P.premultiplyAlpha),C.push(P.flipY),C.push(P.unpackAlignment),C.push(P.colorSpace),C.join()}function q(P,C){const j=n.get(P);if(P.isVideoTexture&&wt(P),P.isRenderTargetTexture===!1&&P.version>0&&j.__version!==P.version){const ct=P.image;if(ct===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ct.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{V(j,P,C);return}}e.bindTexture(i.TEXTURE_2D,j.__webglTexture,i.TEXTURE0+C)}function G(P,C){const j=n.get(P);if(P.version>0&&j.__version!==P.version){V(j,P,C);return}e.bindTexture(i.TEXTURE_2D_ARRAY,j.__webglTexture,i.TEXTURE0+C)}function L(P,C){const j=n.get(P);if(P.version>0&&j.__version!==P.version){V(j,P,C);return}e.bindTexture(i.TEXTURE_3D,j.__webglTexture,i.TEXTURE0+C)}function B(P,C){const j=n.get(P);if(P.version>0&&j.__version!==P.version){it(j,P,C);return}e.bindTexture(i.TEXTURE_CUBE_MAP,j.__webglTexture,i.TEXTURE0+C)}const K={[zr]:i.REPEAT,[ss]:i.CLAMP_TO_EDGE,[Zc]:i.MIRRORED_REPEAT},st={[Cn]:i.NEAREST,[Lp]:i.NEAREST_MIPMAP_NEAREST,[Jr]:i.NEAREST_MIPMAP_LINEAR,[Fn]:i.LINEAR,[Ia]:i.LINEAR_MIPMAP_NEAREST,[rs]:i.LINEAR_MIPMAP_LINEAR},gt={[Fp]:i.NEVER,[Hp]:i.ALWAYS,[Bp]:i.LESS,[Tf]:i.LEQUAL,[Op]:i.EQUAL,[Gp]:i.GEQUAL,[zp]:i.GREATER,[kp]:i.NOTEQUAL};function dt(P,C){if(C.type===ti&&t.has("OES_texture_float_linear")===!1&&(C.magFilter===Fn||C.magFilter===Ia||C.magFilter===Jr||C.magFilter===rs||C.minFilter===Fn||C.minFilter===Ia||C.minFilter===Jr||C.minFilter===rs)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(P,i.TEXTURE_WRAP_S,K[C.wrapS]),i.texParameteri(P,i.TEXTURE_WRAP_T,K[C.wrapT]),(P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY)&&i.texParameteri(P,i.TEXTURE_WRAP_R,K[C.wrapR]),i.texParameteri(P,i.TEXTURE_MAG_FILTER,st[C.magFilter]),i.texParameteri(P,i.TEXTURE_MIN_FILTER,st[C.minFilter]),C.compareFunction&&(i.texParameteri(P,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(P,i.TEXTURE_COMPARE_FUNC,gt[C.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(C.magFilter===Cn||C.minFilter!==Jr&&C.minFilter!==rs||C.type===ti&&t.has("OES_texture_float_linear")===!1)return;if(C.anisotropy>1||n.get(C).__currentAnisotropy){const j=t.get("EXT_texture_filter_anisotropic");i.texParameterf(P,j.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(C.anisotropy,s.getMaxAnisotropy())),n.get(C).__currentAnisotropy=C.anisotropy}}}function ut(P,C){let j=!1;P.__webglInit===void 0&&(P.__webglInit=!0,C.addEventListener("dispose",x));const ct=C.source;let ft=u.get(ct);ft===void 0&&(ft={},u.set(ct,ft));const at=k(C);if(at!==P.__cacheKey){ft[at]===void 0&&(ft[at]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,j=!0),ft[at].usedTimes++;const Ot=ft[P.__cacheKey];Ot!==void 0&&(ft[P.__cacheKey].usedTimes--,Ot.usedTimes===0&&S(C)),P.__cacheKey=at,P.__webglTexture=ft[at].texture}return j}function V(P,C,j){let ct=i.TEXTURE_2D;(C.isDataArrayTexture||C.isCompressedArrayTexture)&&(ct=i.TEXTURE_2D_ARRAY),C.isData3DTexture&&(ct=i.TEXTURE_3D);const ft=ut(P,C),at=C.source;e.bindTexture(ct,P.__webglTexture,i.TEXTURE0+j);const Ot=n.get(at);if(at.version!==Ot.__version||ft===!0){e.activeTexture(i.TEXTURE0+j);const At=he.getPrimaries(he.workingColorSpace),Ut=C.colorSpace===Qn?null:he.getPrimaries(C.colorSpace),de=C.colorSpace===Qn||At===Ut?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,C.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,C.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,de);let vt=_(C.image,!1,s.maxTextureSize);vt=Yt(C,vt);const Nt=r.convert(C.format,C.colorSpace),jt=r.convert(C.type);let Jt=y(C.internalFormat,Nt,jt,C.colorSpace,C.isVideoTexture);dt(ct,C);let Ft;const le=C.mipmaps,oe=C.isVideoTexture!==!0,Ae=Ot.__version===void 0||ft===!0,X=at.dataReady,Tt=E(C,vt);if(C.isDepthTexture)Jt=v(C.format===nr,C.type),Ae&&(oe?e.texStorage2D(i.TEXTURE_2D,1,Jt,vt.width,vt.height):e.texImage2D(i.TEXTURE_2D,0,Jt,vt.width,vt.height,0,Nt,jt,null));else if(C.isDataTexture)if(le.length>0){oe&&Ae&&e.texStorage2D(i.TEXTURE_2D,Tt,Jt,le[0].width,le[0].height);for(let ot=0,pt=le.length;ot<pt;ot++)Ft=le[ot],oe?X&&e.texSubImage2D(i.TEXTURE_2D,ot,0,0,Ft.width,Ft.height,Nt,jt,Ft.data):e.texImage2D(i.TEXTURE_2D,ot,Jt,Ft.width,Ft.height,0,Nt,jt,Ft.data);C.generateMipmaps=!1}else oe?(Ae&&e.texStorage2D(i.TEXTURE_2D,Tt,Jt,vt.width,vt.height),X&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,vt.width,vt.height,Nt,jt,vt.data)):e.texImage2D(i.TEXTURE_2D,0,Jt,vt.width,vt.height,0,Nt,jt,vt.data);else if(C.isCompressedTexture)if(C.isCompressedArrayTexture){oe&&Ae&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Tt,Jt,le[0].width,le[0].height,vt.depth);for(let ot=0,pt=le.length;ot<pt;ot++)if(Ft=le[ot],C.format!==Yn)if(Nt!==null)if(oe){if(X)if(C.layerUpdates.size>0){const It=Su(Ft.width,Ft.height,C.format,C.type);for(const Ct of C.layerUpdates){const ne=Ft.data.subarray(Ct*It/Ft.data.BYTES_PER_ELEMENT,(Ct+1)*It/Ft.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ot,0,0,Ct,Ft.width,Ft.height,1,Nt,ne)}C.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ot,0,0,0,Ft.width,Ft.height,vt.depth,Nt,Ft.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ot,Jt,Ft.width,Ft.height,vt.depth,0,Ft.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else oe?X&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,ot,0,0,0,Ft.width,Ft.height,vt.depth,Nt,jt,Ft.data):e.texImage3D(i.TEXTURE_2D_ARRAY,ot,Jt,Ft.width,Ft.height,vt.depth,0,Nt,jt,Ft.data)}else{oe&&Ae&&e.texStorage2D(i.TEXTURE_2D,Tt,Jt,le[0].width,le[0].height);for(let ot=0,pt=le.length;ot<pt;ot++)Ft=le[ot],C.format!==Yn?Nt!==null?oe?X&&e.compressedTexSubImage2D(i.TEXTURE_2D,ot,0,0,Ft.width,Ft.height,Nt,Ft.data):e.compressedTexImage2D(i.TEXTURE_2D,ot,Jt,Ft.width,Ft.height,0,Ft.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):oe?X&&e.texSubImage2D(i.TEXTURE_2D,ot,0,0,Ft.width,Ft.height,Nt,jt,Ft.data):e.texImage2D(i.TEXTURE_2D,ot,Jt,Ft.width,Ft.height,0,Nt,jt,Ft.data)}else if(C.isDataArrayTexture)if(oe){if(Ae&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Tt,Jt,vt.width,vt.height,vt.depth),X)if(C.layerUpdates.size>0){const ot=Su(vt.width,vt.height,C.format,C.type);for(const pt of C.layerUpdates){const It=vt.data.subarray(pt*ot/vt.data.BYTES_PER_ELEMENT,(pt+1)*ot/vt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,pt,vt.width,vt.height,1,Nt,jt,It)}C.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,vt.width,vt.height,vt.depth,Nt,jt,vt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Jt,vt.width,vt.height,vt.depth,0,Nt,jt,vt.data);else if(C.isData3DTexture)oe?(Ae&&e.texStorage3D(i.TEXTURE_3D,Tt,Jt,vt.width,vt.height,vt.depth),X&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,vt.width,vt.height,vt.depth,Nt,jt,vt.data)):e.texImage3D(i.TEXTURE_3D,0,Jt,vt.width,vt.height,vt.depth,0,Nt,jt,vt.data);else if(C.isFramebufferTexture){if(Ae)if(oe)e.texStorage2D(i.TEXTURE_2D,Tt,Jt,vt.width,vt.height);else{let ot=vt.width,pt=vt.height;for(let It=0;It<Tt;It++)e.texImage2D(i.TEXTURE_2D,It,Jt,ot,pt,0,Nt,jt,null),ot>>=1,pt>>=1}}else if(le.length>0){if(oe&&Ae){const ot=yt(le[0]);e.texStorage2D(i.TEXTURE_2D,Tt,Jt,ot.width,ot.height)}for(let ot=0,pt=le.length;ot<pt;ot++)Ft=le[ot],oe?X&&e.texSubImage2D(i.TEXTURE_2D,ot,0,0,Nt,jt,Ft):e.texImage2D(i.TEXTURE_2D,ot,Jt,Nt,jt,Ft);C.generateMipmaps=!1}else if(oe){if(Ae){const ot=yt(vt);e.texStorage2D(i.TEXTURE_2D,Tt,Jt,ot.width,ot.height)}X&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Nt,jt,vt)}else e.texImage2D(i.TEXTURE_2D,0,Jt,Nt,jt,vt);p(C)&&m(ct),Ot.__version=at.version,C.onUpdate&&C.onUpdate(C)}P.__version=C.version}function it(P,C,j){if(C.image.length!==6)return;const ct=ut(P,C),ft=C.source;e.bindTexture(i.TEXTURE_CUBE_MAP,P.__webglTexture,i.TEXTURE0+j);const at=n.get(ft);if(ft.version!==at.__version||ct===!0){e.activeTexture(i.TEXTURE0+j);const Ot=he.getPrimaries(he.workingColorSpace),At=C.colorSpace===Qn?null:he.getPrimaries(C.colorSpace),Ut=C.colorSpace===Qn||Ot===At?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,C.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,C.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ut);const de=C.isCompressedTexture||C.image[0].isCompressedTexture,vt=C.image[0]&&C.image[0].isDataTexture,Nt=[];for(let pt=0;pt<6;pt++)!de&&!vt?Nt[pt]=_(C.image[pt],!0,s.maxCubemapSize):Nt[pt]=vt?C.image[pt].image:C.image[pt],Nt[pt]=Yt(C,Nt[pt]);const jt=Nt[0],Jt=r.convert(C.format,C.colorSpace),Ft=r.convert(C.type),le=y(C.internalFormat,Jt,Ft,C.colorSpace),oe=C.isVideoTexture!==!0,Ae=at.__version===void 0||ct===!0,X=ft.dataReady;let Tt=E(C,jt);dt(i.TEXTURE_CUBE_MAP,C);let ot;if(de){oe&&Ae&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Tt,le,jt.width,jt.height);for(let pt=0;pt<6;pt++){ot=Nt[pt].mipmaps;for(let It=0;It<ot.length;It++){const Ct=ot[It];C.format!==Yn?Jt!==null?oe?X&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pt,It,0,0,Ct.width,Ct.height,Jt,Ct.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pt,It,le,Ct.width,Ct.height,0,Ct.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):oe?X&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pt,It,0,0,Ct.width,Ct.height,Jt,Ft,Ct.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pt,It,le,Ct.width,Ct.height,0,Jt,Ft,Ct.data)}}}else{if(ot=C.mipmaps,oe&&Ae){ot.length>0&&Tt++;const pt=yt(Nt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Tt,le,pt.width,pt.height)}for(let pt=0;pt<6;pt++)if(vt){oe?X&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pt,0,0,0,Nt[pt].width,Nt[pt].height,Jt,Ft,Nt[pt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pt,0,le,Nt[pt].width,Nt[pt].height,0,Jt,Ft,Nt[pt].data);for(let It=0;It<ot.length;It++){const ne=ot[It].image[pt].image;oe?X&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pt,It+1,0,0,ne.width,ne.height,Jt,Ft,ne.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pt,It+1,le,ne.width,ne.height,0,Jt,Ft,ne.data)}}else{oe?X&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pt,0,0,0,Jt,Ft,Nt[pt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pt,0,le,Jt,Ft,Nt[pt]);for(let It=0;It<ot.length;It++){const Ct=ot[It];oe?X&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pt,It+1,0,0,Jt,Ft,Ct.image[pt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pt,It+1,le,Jt,Ft,Ct.image[pt])}}}p(C)&&m(i.TEXTURE_CUBE_MAP),at.__version=ft.version,C.onUpdate&&C.onUpdate(C)}P.__version=C.version}function mt(P,C,j,ct,ft,at){const Ot=r.convert(j.format,j.colorSpace),At=r.convert(j.type),Ut=y(j.internalFormat,Ot,At,j.colorSpace),de=n.get(C),vt=n.get(j);if(vt.__renderTarget=C,!de.__hasExternalTextures){const Nt=Math.max(1,C.width>>at),jt=Math.max(1,C.height>>at);ft===i.TEXTURE_3D||ft===i.TEXTURE_2D_ARRAY?e.texImage3D(ft,at,Ut,Nt,jt,C.depth,0,Ot,At,null):e.texImage2D(ft,at,Ut,Nt,jt,0,Ot,At,null)}e.bindFramebuffer(i.FRAMEBUFFER,P),Pt(C)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ct,ft,vt.__webglTexture,0,Et(C)):(ft===i.TEXTURE_2D||ft>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ft<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ct,ft,vt.__webglTexture,at),e.bindFramebuffer(i.FRAMEBUFFER,null)}function ht(P,C,j){if(i.bindRenderbuffer(i.RENDERBUFFER,P),C.depthBuffer){const ct=C.depthTexture,ft=ct&&ct.isDepthTexture?ct.type:null,at=v(C.stencilBuffer,ft),Ot=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,At=Et(C);Pt(C)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,At,at,C.width,C.height):j?i.renderbufferStorageMultisample(i.RENDERBUFFER,At,at,C.width,C.height):i.renderbufferStorage(i.RENDERBUFFER,at,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ot,i.RENDERBUFFER,P)}else{const ct=C.textures;for(let ft=0;ft<ct.length;ft++){const at=ct[ft],Ot=r.convert(at.format,at.colorSpace),At=r.convert(at.type),Ut=y(at.internalFormat,Ot,At,at.colorSpace),de=Et(C);j&&Pt(C)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,de,Ut,C.width,C.height):Pt(C)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,de,Ut,C.width,C.height):i.renderbufferStorage(i.RENDERBUFFER,Ut,C.width,C.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function lt(P,C){if(C&&C.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,P),!(C.depthTexture&&C.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const ct=n.get(C.depthTexture);ct.__renderTarget=C,(!ct.__webglTexture||C.depthTexture.image.width!==C.width||C.depthTexture.image.height!==C.height)&&(C.depthTexture.image.width=C.width,C.depthTexture.image.height=C.height,C.depthTexture.needsUpdate=!0),q(C.depthTexture,0);const ft=ct.__webglTexture,at=Et(C);if(C.depthTexture.format===Ys)Pt(C)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ft,0,at):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ft,0);else if(C.depthTexture.format===nr)Pt(C)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ft,0,at):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ft,0);else throw new Error("Unknown depthTexture format")}function O(P){const C=n.get(P),j=P.isWebGLCubeRenderTarget===!0;if(C.__boundDepthTexture!==P.depthTexture){const ct=P.depthTexture;if(C.__depthDisposeCallback&&C.__depthDisposeCallback(),ct){const ft=()=>{delete C.__boundDepthTexture,delete C.__depthDisposeCallback,ct.removeEventListener("dispose",ft)};ct.addEventListener("dispose",ft),C.__depthDisposeCallback=ft}C.__boundDepthTexture=ct}if(P.depthTexture&&!C.__autoAllocateDepthBuffer){if(j)throw new Error("target.depthTexture not supported in Cube render targets");lt(C.__webglFramebuffer,P)}else if(j){C.__webglDepthbuffer=[];for(let ct=0;ct<6;ct++)if(e.bindFramebuffer(i.FRAMEBUFFER,C.__webglFramebuffer[ct]),C.__webglDepthbuffer[ct]===void 0)C.__webglDepthbuffer[ct]=i.createRenderbuffer(),ht(C.__webglDepthbuffer[ct],P,!1);else{const ft=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,at=C.__webglDepthbuffer[ct];i.bindRenderbuffer(i.RENDERBUFFER,at),i.framebufferRenderbuffer(i.FRAMEBUFFER,ft,i.RENDERBUFFER,at)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,C.__webglFramebuffer),C.__webglDepthbuffer===void 0)C.__webglDepthbuffer=i.createRenderbuffer(),ht(C.__webglDepthbuffer,P,!1);else{const ct=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ft=C.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ft),i.framebufferRenderbuffer(i.FRAMEBUFFER,ct,i.RENDERBUFFER,ft)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function W(P,C,j){const ct=n.get(P);C!==void 0&&mt(ct.__webglFramebuffer,P,P.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),j!==void 0&&O(P)}function et(P){const C=P.texture,j=n.get(P),ct=n.get(C);P.addEventListener("dispose",w);const ft=P.textures,at=P.isWebGLCubeRenderTarget===!0,Ot=ft.length>1;if(Ot||(ct.__webglTexture===void 0&&(ct.__webglTexture=i.createTexture()),ct.__version=C.version,o.memory.textures++),at){j.__webglFramebuffer=[];for(let At=0;At<6;At++)if(C.mipmaps&&C.mipmaps.length>0){j.__webglFramebuffer[At]=[];for(let Ut=0;Ut<C.mipmaps.length;Ut++)j.__webglFramebuffer[At][Ut]=i.createFramebuffer()}else j.__webglFramebuffer[At]=i.createFramebuffer()}else{if(C.mipmaps&&C.mipmaps.length>0){j.__webglFramebuffer=[];for(let At=0;At<C.mipmaps.length;At++)j.__webglFramebuffer[At]=i.createFramebuffer()}else j.__webglFramebuffer=i.createFramebuffer();if(Ot)for(let At=0,Ut=ft.length;At<Ut;At++){const de=n.get(ft[At]);de.__webglTexture===void 0&&(de.__webglTexture=i.createTexture(),o.memory.textures++)}if(P.samples>0&&Pt(P)===!1){j.__webglMultisampledFramebuffer=i.createFramebuffer(),j.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,j.__webglMultisampledFramebuffer);for(let At=0;At<ft.length;At++){const Ut=ft[At];j.__webglColorRenderbuffer[At]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,j.__webglColorRenderbuffer[At]);const de=r.convert(Ut.format,Ut.colorSpace),vt=r.convert(Ut.type),Nt=y(Ut.internalFormat,de,vt,Ut.colorSpace,P.isXRRenderTarget===!0),jt=Et(P);i.renderbufferStorageMultisample(i.RENDERBUFFER,jt,Nt,P.width,P.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+At,i.RENDERBUFFER,j.__webglColorRenderbuffer[At])}i.bindRenderbuffer(i.RENDERBUFFER,null),P.depthBuffer&&(j.__webglDepthRenderbuffer=i.createRenderbuffer(),ht(j.__webglDepthRenderbuffer,P,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(at){e.bindTexture(i.TEXTURE_CUBE_MAP,ct.__webglTexture),dt(i.TEXTURE_CUBE_MAP,C);for(let At=0;At<6;At++)if(C.mipmaps&&C.mipmaps.length>0)for(let Ut=0;Ut<C.mipmaps.length;Ut++)mt(j.__webglFramebuffer[At][Ut],P,C,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+At,Ut);else mt(j.__webglFramebuffer[At],P,C,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+At,0);p(C)&&m(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Ot){for(let At=0,Ut=ft.length;At<Ut;At++){const de=ft[At],vt=n.get(de);e.bindTexture(i.TEXTURE_2D,vt.__webglTexture),dt(i.TEXTURE_2D,de),mt(j.__webglFramebuffer,P,de,i.COLOR_ATTACHMENT0+At,i.TEXTURE_2D,0),p(de)&&m(i.TEXTURE_2D)}e.unbindTexture()}else{let At=i.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(At=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(At,ct.__webglTexture),dt(At,C),C.mipmaps&&C.mipmaps.length>0)for(let Ut=0;Ut<C.mipmaps.length;Ut++)mt(j.__webglFramebuffer[Ut],P,C,i.COLOR_ATTACHMENT0,At,Ut);else mt(j.__webglFramebuffer,P,C,i.COLOR_ATTACHMENT0,At,0);p(C)&&m(At),e.unbindTexture()}P.depthBuffer&&O(P)}function rt(P){const C=P.textures;for(let j=0,ct=C.length;j<ct;j++){const ft=C[j];if(p(ft)){const at=M(P),Ot=n.get(ft).__webglTexture;e.bindTexture(at,Ot),m(at),e.unbindTexture()}}}const St=[],N=[];function Bt(P){if(P.samples>0){if(Pt(P)===!1){const C=P.textures,j=P.width,ct=P.height;let ft=i.COLOR_BUFFER_BIT;const at=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ot=n.get(P),At=C.length>1;if(At)for(let Ut=0;Ut<C.length;Ut++)e.bindFramebuffer(i.FRAMEBUFFER,Ot.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ut,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Ot.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ut,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Ot.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ot.__webglFramebuffer);for(let Ut=0;Ut<C.length;Ut++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(ft|=i.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(ft|=i.STENCIL_BUFFER_BIT)),At){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Ot.__webglColorRenderbuffer[Ut]);const de=n.get(C[Ut]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,de,0)}i.blitFramebuffer(0,0,j,ct,0,0,j,ct,ft,i.NEAREST),c===!0&&(St.length=0,N.length=0,St.push(i.COLOR_ATTACHMENT0+Ut),P.depthBuffer&&P.resolveDepthBuffer===!1&&(St.push(at),N.push(at),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,N)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,St))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),At)for(let Ut=0;Ut<C.length;Ut++){e.bindFramebuffer(i.FRAMEBUFFER,Ot.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ut,i.RENDERBUFFER,Ot.__webglColorRenderbuffer[Ut]);const de=n.get(C[Ut]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Ot.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ut,i.TEXTURE_2D,de,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ot.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.resolveDepthBuffer===!1&&c){const C=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[C])}}}function Et(P){return Math.min(s.maxSamples,P.samples)}function Pt(P){const C=n.get(P);return P.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&C.__useRenderToTexture!==!1}function wt(P){const C=o.render.frame;h.get(P)!==C&&(h.set(P,C),P.update())}function Yt(P,C){const j=P.colorSpace,ct=P.format,ft=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||j!==ar&&j!==Qn&&(he.getTransfer(j)===Me?(ct!==Yn||ft!==xi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",j)),C}function yt(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(l.width=P.naturalWidth||P.width,l.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(l.width=P.displayWidth,l.height=P.displayHeight):(l.width=P.width,l.height=P.height),l}this.allocateTextureUnit=F,this.resetTextureUnits=I,this.setTexture2D=q,this.setTexture2DArray=G,this.setTexture3D=L,this.setTextureCube=B,this.rebindTextures=W,this.setupRenderTarget=et,this.updateRenderTargetMipmap=rt,this.updateMultisampleRenderTarget=Bt,this.setupDepthRenderbuffer=O,this.setupFrameBufferTexture=mt,this.useMultisampledRTT=Pt}function Xv(i,t){function e(n,s=Qn){let r;const o=he.getTransfer(s);if(n===xi)return i.UNSIGNED_BYTE;if(n===Yl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===ql)return i.UNSIGNED_SHORT_5_5_5_1;if(n===vf)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===gf)return i.BYTE;if(n===_f)return i.SHORT;if(n===kr)return i.UNSIGNED_SHORT;if(n===Xl)return i.INT;if(n===ds)return i.UNSIGNED_INT;if(n===ti)return i.FLOAT;if(n===mi)return i.HALF_FLOAT;if(n===xf)return i.ALPHA;if(n===Mf)return i.RGB;if(n===Yn)return i.RGBA;if(n===yf)return i.LUMINANCE;if(n===wf)return i.LUMINANCE_ALPHA;if(n===Ys)return i.DEPTH_COMPONENT;if(n===nr)return i.DEPTH_STENCIL;if(n===$l)return i.RED;if(n===Zl)return i.RED_INTEGER;if(n===Sf)return i.RG;if(n===jl)return i.RG_INTEGER;if(n===Kl)return i.RGBA_INTEGER;if(n===Go||n===Ho||n===Vo||n===Wo)if(o===Me)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Go)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ho)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Vo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Wo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Go)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ho)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Vo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Wo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===jc||n===Kc||n===Jc||n===Qc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===jc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Kc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Jc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Qc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===tl||n===el||n===nl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===tl||n===el)return o===Me?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===nl)return o===Me?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===il||n===sl||n===rl||n===ol||n===al||n===cl||n===ll||n===hl||n===ul||n===dl||n===fl||n===pl||n===ml||n===gl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===il)return o===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===sl)return o===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===rl)return o===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===ol)return o===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===al)return o===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===cl)return o===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===ll)return o===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===hl)return o===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===ul)return o===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===dl)return o===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===fl)return o===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===pl)return o===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===ml)return o===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===gl)return o===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Xo||n===_l||n===vl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Xo)return o===Me?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===_l)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===vl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===bf||n===xl||n===Ml||n===yl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Xo)return r.COMPRESSED_RED_RGTC1_EXT;if(n===xl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ml)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===yl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===er?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}class Yv extends Tn{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}}class Ye extends qe{constructor(){super(),this.isGroup=!0,this.type="Group"}}const qv={type:"move"};class oc{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ye,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ye,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ye,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null;const a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(const _ of t.hand.values()){const p=e.getJointPose(_,n),m=this._getHandJoint(l,_);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=p.radius),m.visible=p!==null}const h=l.joints["index-finger-tip"],f=l.joints["thumb-tip"],u=h.position.distanceTo(f.position),d=.02,g=.005;l.inputState.pinching&&u>d+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&u<=d-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(qv)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new Ye;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}const $v=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Zv=`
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

}`;class jv{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){const s=new pn,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new tn({vertexShader:$v,fragmentShader:Zv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Dt(new xn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Kv extends cr{constructor(t,e){super();const n=this;let s=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,f=null,u=null,d=null,g=null;const _=new jv,p=e.getContextAttributes();let m=null,M=null;const y=[],v=[],E=new Zt;let x=null;const w=new Tn;w.viewport=new ye;const A=new Tn;A.viewport=new ye;const S=[w,A],b=new Yv;let T=null,I=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(V){let it=y[V];return it===void 0&&(it=new oc,y[V]=it),it.getTargetRaySpace()},this.getControllerGrip=function(V){let it=y[V];return it===void 0&&(it=new oc,y[V]=it),it.getGripSpace()},this.getHand=function(V){let it=y[V];return it===void 0&&(it=new oc,y[V]=it),it.getHandSpace()};function F(V){const it=v.indexOf(V.inputSource);if(it===-1)return;const mt=y[it];mt!==void 0&&(mt.update(V.inputSource,V.frame,l||o),mt.dispatchEvent({type:V.type,data:V.inputSource}))}function k(){s.removeEventListener("select",F),s.removeEventListener("selectstart",F),s.removeEventListener("selectend",F),s.removeEventListener("squeeze",F),s.removeEventListener("squeezestart",F),s.removeEventListener("squeezeend",F),s.removeEventListener("end",k),s.removeEventListener("inputsourceschange",q);for(let V=0;V<y.length;V++){const it=v[V];it!==null&&(v[V]=null,y[V].disconnect(it))}T=null,I=null,_.reset(),t.setRenderTarget(m),d=null,u=null,f=null,s=null,M=null,ut.stop(),n.isPresenting=!1,t.setPixelRatio(x),t.setSize(E.width,E.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(V){r=V,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(V){a=V,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(V){l=V},this.getBaseLayer=function(){return u!==null?u:d},this.getBinding=function(){return f},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(V){if(s=V,s!==null){if(m=t.getRenderTarget(),s.addEventListener("select",F),s.addEventListener("selectstart",F),s.addEventListener("selectend",F),s.addEventListener("squeeze",F),s.addEventListener("squeezestart",F),s.addEventListener("squeezeend",F),s.addEventListener("end",k),s.addEventListener("inputsourceschange",q),p.xrCompatible!==!0&&await e.makeXRCompatible(),x=t.getPixelRatio(),t.getSize(E),s.renderState.layers===void 0){const it={antialias:p.antialias,alpha:!0,depth:p.depth,stencil:p.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,it),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),M=new qn(d.framebufferWidth,d.framebufferHeight,{format:Yn,type:xi,colorSpace:t.outputColorSpace,stencilBuffer:p.stencil})}else{let it=null,mt=null,ht=null;p.depth&&(ht=p.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,it=p.stencil?nr:Ys,mt=p.stencil?er:ds);const lt={colorFormat:e.RGBA8,depthFormat:ht,scaleFactor:r};f=new XRWebGLBinding(s,e),u=f.createProjectionLayer(lt),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),M=new qn(u.textureWidth,u.textureHeight,{format:Yn,type:xi,depthTexture:new zf(u.textureWidth,u.textureHeight,mt,void 0,void 0,void 0,void 0,void 0,void 0,it),stencilBuffer:p.stencil,colorSpace:t.outputColorSpace,samples:p.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),ut.setContext(s),ut.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function q(V){for(let it=0;it<V.removed.length;it++){const mt=V.removed[it],ht=v.indexOf(mt);ht>=0&&(v[ht]=null,y[ht].disconnect(mt))}for(let it=0;it<V.added.length;it++){const mt=V.added[it];let ht=v.indexOf(mt);if(ht===-1){for(let O=0;O<y.length;O++)if(O>=v.length){v.push(mt),ht=O;break}else if(v[O]===null){v[O]=mt,ht=O;break}if(ht===-1)break}const lt=y[ht];lt&&lt.connect(mt)}}const G=new U,L=new U;function B(V,it,mt){G.setFromMatrixPosition(it.matrixWorld),L.setFromMatrixPosition(mt.matrixWorld);const ht=G.distanceTo(L),lt=it.projectionMatrix.elements,O=mt.projectionMatrix.elements,W=lt[14]/(lt[10]-1),et=lt[14]/(lt[10]+1),rt=(lt[9]+1)/lt[5],St=(lt[9]-1)/lt[5],N=(lt[8]-1)/lt[0],Bt=(O[8]+1)/O[0],Et=W*N,Pt=W*Bt,wt=ht/(-N+Bt),Yt=wt*-N;if(it.matrixWorld.decompose(V.position,V.quaternion,V.scale),V.translateX(Yt),V.translateZ(wt),V.matrixWorld.compose(V.position,V.quaternion,V.scale),V.matrixWorldInverse.copy(V.matrixWorld).invert(),lt[10]===-1)V.projectionMatrix.copy(it.projectionMatrix),V.projectionMatrixInverse.copy(it.projectionMatrixInverse);else{const yt=W+wt,P=et+wt,C=Et-Yt,j=Pt+(ht-Yt),ct=rt*et/P*yt,ft=St*et/P*yt;V.projectionMatrix.makePerspective(C,j,ct,ft,yt,P),V.projectionMatrixInverse.copy(V.projectionMatrix).invert()}}function K(V,it){it===null?V.matrixWorld.copy(V.matrix):V.matrixWorld.multiplyMatrices(it.matrixWorld,V.matrix),V.matrixWorldInverse.copy(V.matrixWorld).invert()}this.updateCamera=function(V){if(s===null)return;let it=V.near,mt=V.far;_.texture!==null&&(_.depthNear>0&&(it=_.depthNear),_.depthFar>0&&(mt=_.depthFar)),b.near=A.near=w.near=it,b.far=A.far=w.far=mt,(T!==b.near||I!==b.far)&&(s.updateRenderState({depthNear:b.near,depthFar:b.far}),T=b.near,I=b.far),w.layers.mask=V.layers.mask|2,A.layers.mask=V.layers.mask|4,b.layers.mask=w.layers.mask|A.layers.mask;const ht=V.parent,lt=b.cameras;K(b,ht);for(let O=0;O<lt.length;O++)K(lt[O],ht);lt.length===2?B(b,w,A):b.projectionMatrix.copy(w.projectionMatrix),st(V,b,ht)};function st(V,it,mt){mt===null?V.matrix.copy(it.matrixWorld):(V.matrix.copy(mt.matrixWorld),V.matrix.invert(),V.matrix.multiply(it.matrixWorld)),V.matrix.decompose(V.position,V.quaternion,V.scale),V.updateMatrixWorld(!0),V.projectionMatrix.copy(it.projectionMatrix),V.projectionMatrixInverse.copy(it.projectionMatrixInverse),V.isPerspectiveCamera&&(V.fov=wl*2*Math.atan(1/V.projectionMatrix.elements[5]),V.zoom=1)}this.getCamera=function(){return b},this.getFoveation=function(){if(!(u===null&&d===null))return c},this.setFoveation=function(V){c=V,u!==null&&(u.fixedFoveation=V),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=V)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(b)};let gt=null;function dt(V,it){if(h=it.getViewerPose(l||o),g=it,h!==null){const mt=h.views;d!==null&&(t.setRenderTargetFramebuffer(M,d.framebuffer),t.setRenderTarget(M));let ht=!1;mt.length!==b.cameras.length&&(b.cameras.length=0,ht=!0);for(let O=0;O<mt.length;O++){const W=mt[O];let et=null;if(d!==null)et=d.getViewport(W);else{const St=f.getViewSubImage(u,W);et=St.viewport,O===0&&(t.setRenderTargetTextures(M,St.colorTexture,u.ignoreDepthValues?void 0:St.depthStencilTexture),t.setRenderTarget(M))}let rt=S[O];rt===void 0&&(rt=new Tn,rt.layers.enable(O),rt.viewport=new ye,S[O]=rt),rt.matrix.fromArray(W.transform.matrix),rt.matrix.decompose(rt.position,rt.quaternion,rt.scale),rt.projectionMatrix.fromArray(W.projectionMatrix),rt.projectionMatrixInverse.copy(rt.projectionMatrix).invert(),rt.viewport.set(et.x,et.y,et.width,et.height),O===0&&(b.matrix.copy(rt.matrix),b.matrix.decompose(b.position,b.quaternion,b.scale)),ht===!0&&b.cameras.push(rt)}const lt=s.enabledFeatures;if(lt&&lt.includes("depth-sensing")){const O=f.getDepthInformation(mt[0]);O&&O.isValid&&O.texture&&_.init(t,O,s.renderState)}}for(let mt=0;mt<y.length;mt++){const ht=v[mt],lt=y[mt];ht!==null&&lt!==void 0&&lt.update(ht,it,l||o)}gt&&gt(V,it),it.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:it}),g=null}const ut=new Of;ut.setAnimationLoop(dt),this.setAnimationLoop=function(V){gt=V},this.dispose=function(){}}}const qi=new Pn,Jv=new ce;function Qv(i,t){function e(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function n(p,m){m.color.getRGB(p.fogColor.value,Nf(i)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function s(p,m,M,y,v){m.isMeshBasicMaterial||m.isMeshLambertMaterial?r(p,m):m.isMeshToonMaterial?(r(p,m),f(p,m)):m.isMeshPhongMaterial?(r(p,m),h(p,m)):m.isMeshStandardMaterial?(r(p,m),u(p,m),m.isMeshPhysicalMaterial&&d(p,m,v)):m.isMeshMatcapMaterial?(r(p,m),g(p,m)):m.isMeshDepthMaterial?r(p,m):m.isMeshDistanceMaterial?(r(p,m),_(p,m)):m.isMeshNormalMaterial?r(p,m):m.isLineBasicMaterial?(o(p,m),m.isLineDashedMaterial&&a(p,m)):m.isPointsMaterial?c(p,m,M,y):m.isSpriteMaterial?l(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,e(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===fn&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,e(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===fn&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,e(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,e(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);const M=t.get(m),y=M.envMap,v=M.envMapRotation;y&&(p.envMap.value=y,qi.copy(v),qi.x*=-1,qi.y*=-1,qi.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(qi.y*=-1,qi.z*=-1),p.envMapRotation.value.setFromMatrix4(Jv.makeRotationFromEuler(qi)),p.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap&&(p.lightMap.value=m.lightMap,p.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,p.lightMapTransform)),m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,p.aoMapTransform))}function o(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform))}function a(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function c(p,m,M,y){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*M,p.scale.value=y*.5,m.map&&(p.map.value=m.map,e(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function l(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function h(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function f(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function u(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,p.roughnessMapTransform)),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function d(p,m,M){p.ior.value=m.ior,m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===fn&&p.clearcoatNormalScale.value.negate())),m.dispersion>0&&(p.dispersion.value=m.dispersion),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=M.texture,p.transmissionSamplerSize.value.set(M.width,M.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,m){m.matcap&&(p.matcap.value=m.matcap)}function _(p,m){const M=t.get(m).light;p.referencePosition.value.setFromMatrixPosition(M.matrixWorld),p.nearDistance.value=M.shadow.camera.near,p.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function tx(i,t,e,n){let s={},r={},o=[];const a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(M,y){const v=y.program;n.uniformBlockBinding(M,v)}function l(M,y){let v=s[M.id];v===void 0&&(g(M),v=h(M),s[M.id]=v,M.addEventListener("dispose",p));const E=y.program;n.updateUBOMapping(M,E);const x=t.render.frame;r[M.id]!==x&&(u(M),r[M.id]=x)}function h(M){const y=f();M.__bindingPointIndex=y;const v=i.createBuffer(),E=M.__size,x=M.usage;return i.bindBuffer(i.UNIFORM_BUFFER,v),i.bufferData(i.UNIFORM_BUFFER,E,x),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,y,v),v}function f(){for(let M=0;M<a;M++)if(o.indexOf(M)===-1)return o.push(M),M;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(M){const y=s[M.id],v=M.uniforms,E=M.__cache;i.bindBuffer(i.UNIFORM_BUFFER,y);for(let x=0,w=v.length;x<w;x++){const A=Array.isArray(v[x])?v[x]:[v[x]];for(let S=0,b=A.length;S<b;S++){const T=A[S];if(d(T,x,S,E)===!0){const I=T.__offset,F=Array.isArray(T.value)?T.value:[T.value];let k=0;for(let q=0;q<F.length;q++){const G=F[q],L=_(G);typeof G=="number"||typeof G=="boolean"?(T.__data[0]=G,i.bufferSubData(i.UNIFORM_BUFFER,I+k,T.__data)):G.isMatrix3?(T.__data[0]=G.elements[0],T.__data[1]=G.elements[1],T.__data[2]=G.elements[2],T.__data[3]=0,T.__data[4]=G.elements[3],T.__data[5]=G.elements[4],T.__data[6]=G.elements[5],T.__data[7]=0,T.__data[8]=G.elements[6],T.__data[9]=G.elements[7],T.__data[10]=G.elements[8],T.__data[11]=0):(G.toArray(T.__data,k),k+=L.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,I,T.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(M,y,v,E){const x=M.value,w=y+"_"+v;if(E[w]===void 0)return typeof x=="number"||typeof x=="boolean"?E[w]=x:E[w]=x.clone(),!0;{const A=E[w];if(typeof x=="number"||typeof x=="boolean"){if(A!==x)return E[w]=x,!0}else if(A.equals(x)===!1)return A.copy(x),!0}return!1}function g(M){const y=M.uniforms;let v=0;const E=16;for(let w=0,A=y.length;w<A;w++){const S=Array.isArray(y[w])?y[w]:[y[w]];for(let b=0,T=S.length;b<T;b++){const I=S[b],F=Array.isArray(I.value)?I.value:[I.value];for(let k=0,q=F.length;k<q;k++){const G=F[k],L=_(G),B=v%E,K=B%L.boundary,st=B+K;v+=K,st!==0&&E-st<L.storage&&(v+=E-st),I.__data=new Float32Array(L.storage/Float32Array.BYTES_PER_ELEMENT),I.__offset=v,v+=L.storage}}}const x=v%E;return x>0&&(v+=E-x),M.__size=v,M.__cache={},this}function _(M){const y={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(y.boundary=4,y.storage=4):M.isVector2?(y.boundary=8,y.storage=8):M.isVector3||M.isColor?(y.boundary=16,y.storage=12):M.isVector4?(y.boundary=16,y.storage=16):M.isMatrix3?(y.boundary=48,y.storage=48):M.isMatrix4?(y.boundary=64,y.storage=64):M.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",M),y}function p(M){const y=M.target;y.removeEventListener("dispose",p);const v=o.indexOf(y.__bindingPointIndex);o.splice(v,1),i.deleteBuffer(s[y.id]),delete s[y.id],delete r[y.id]}function m(){for(const M in s)i.deleteBuffer(s[M]);o=[],s={},r={}}return{bind:c,update:l,dispose:m}}class ex{constructor(t={}){const{canvas:e=Wp(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reverseDepthBuffer:u=!1}=t;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=o;const g=new Uint32Array(4),_=new Int32Array(4);let p=null,m=null;const M=[],y=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=wn,this.toneMapping=Ni,this.toneMappingExposure=1;const v=this;let E=!1,x=0,w=0,A=null,S=-1,b=null;const T=new ye,I=new ye;let F=null;const k=new H(0);let q=0,G=e.width,L=e.height,B=1,K=null,st=null;const gt=new ye(0,0,G,L),dt=new ye(0,0,G,L);let ut=!1;const V=new Jl;let it=!1,mt=!1;const ht=new ce,lt=new ce,O=new U,W=new ye,et={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let rt=!1;function St(){return A===null?B:1}let N=n;function Bt(R,$){return e.getContext(R,$)}try{const R={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Vl}`),e.addEventListener("webglcontextlost",pt,!1),e.addEventListener("webglcontextrestored",It,!1),e.addEventListener("webglcontextcreationerror",Ct,!1),N===null){const $="webgl2";if(N=Bt($,R),N===null)throw Bt($)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(R){throw console.error("THREE.WebGLRenderer: "+R.message),R}let Et,Pt,wt,Yt,yt,P,C,j,ct,ft,at,Ot,At,Ut,de,vt,Nt,jt,Jt,Ft,le,oe,Ae,X;function Tt(){Et=new o_(N),Et.init(),oe=new Xv(N,Et),Pt=new t_(N,Et,t,oe),wt=new Hv(N,Et),Pt.reverseDepthBuffer&&u&&wt.buffers.depth.setReversed(!0),Yt=new l_(N),yt=new Av,P=new Wv(N,Et,wt,yt,Pt,oe,Yt),C=new n_(v),j=new r_(v),ct=new gm(N),Ae=new J1(N,ct),ft=new a_(N,ct,Yt,Ae),at=new u_(N,ft,ct,Yt),Jt=new h_(N,Pt,P),vt=new e_(yt),Ot=new Tv(v,C,j,Et,Pt,Ae,vt),At=new Qv(v,yt),Ut=new Rv,de=new Nv(Et),jt=new K1(v,C,j,wt,at,d,c),Nt=new kv(v,at,Pt),X=new tx(N,Yt,Pt,wt),Ft=new Q1(N,Et,Yt),le=new c_(N,Et,Yt),Yt.programs=Ot.programs,v.capabilities=Pt,v.extensions=Et,v.properties=yt,v.renderLists=Ut,v.shadowMap=Nt,v.state=wt,v.info=Yt}Tt();const ot=new Kv(v,N);this.xr=ot,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){const R=Et.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){const R=Et.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return B},this.setPixelRatio=function(R){R!==void 0&&(B=R,this.setSize(G,L,!1))},this.getSize=function(R){return R.set(G,L)},this.setSize=function(R,$,Q=!0){if(ot.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}G=R,L=$,e.width=Math.floor(R*B),e.height=Math.floor($*B),Q===!0&&(e.style.width=R+"px",e.style.height=$+"px"),this.setViewport(0,0,R,$)},this.getDrawingBufferSize=function(R){return R.set(G*B,L*B).floor()},this.setDrawingBufferSize=function(R,$,Q){G=R,L=$,B=Q,e.width=Math.floor(R*Q),e.height=Math.floor($*Q),this.setViewport(0,0,R,$)},this.getCurrentViewport=function(R){return R.copy(T)},this.getViewport=function(R){return R.copy(gt)},this.setViewport=function(R,$,Q,tt){R.isVector4?gt.set(R.x,R.y,R.z,R.w):gt.set(R,$,Q,tt),wt.viewport(T.copy(gt).multiplyScalar(B).round())},this.getScissor=function(R){return R.copy(dt)},this.setScissor=function(R,$,Q,tt){R.isVector4?dt.set(R.x,R.y,R.z,R.w):dt.set(R,$,Q,tt),wt.scissor(I.copy(dt).multiplyScalar(B).round())},this.getScissorTest=function(){return ut},this.setScissorTest=function(R){wt.setScissorTest(ut=R)},this.setOpaqueSort=function(R){K=R},this.setTransparentSort=function(R){st=R},this.getClearColor=function(R){return R.copy(jt.getClearColor())},this.setClearColor=function(){jt.setClearColor.apply(jt,arguments)},this.getClearAlpha=function(){return jt.getClearAlpha()},this.setClearAlpha=function(){jt.setClearAlpha.apply(jt,arguments)},this.clear=function(R=!0,$=!0,Q=!0){let tt=0;if(R){let Z=!1;if(A!==null){const Mt=A.texture.format;Z=Mt===Kl||Mt===jl||Mt===Zl}if(Z){const Mt=A.texture.type,Rt=Mt===xi||Mt===ds||Mt===kr||Mt===er||Mt===Yl||Mt===ql,zt=jt.getClearColor(),kt=jt.getClearAlpha(),te=zt.r,ie=zt.g,Gt=zt.b;Rt?(g[0]=te,g[1]=ie,g[2]=Gt,g[3]=kt,N.clearBufferuiv(N.COLOR,0,g)):(_[0]=te,_[1]=ie,_[2]=Gt,_[3]=kt,N.clearBufferiv(N.COLOR,0,_))}else tt|=N.COLOR_BUFFER_BIT}$&&(tt|=N.DEPTH_BUFFER_BIT),Q&&(tt|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),N.clear(tt)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",pt,!1),e.removeEventListener("webglcontextrestored",It,!1),e.removeEventListener("webglcontextcreationerror",Ct,!1),Ut.dispose(),de.dispose(),yt.dispose(),C.dispose(),j.dispose(),at.dispose(),Ae.dispose(),X.dispose(),Ot.dispose(),ot.dispose(),ot.removeEventListener("sessionstart",dh),ot.removeEventListener("sessionend",fh),Gi.stop()};function pt(R){R.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),E=!0}function It(){console.log("THREE.WebGLRenderer: Context Restored."),E=!1;const R=Yt.autoReset,$=Nt.enabled,Q=Nt.autoUpdate,tt=Nt.needsUpdate,Z=Nt.type;Tt(),Yt.autoReset=R,Nt.enabled=$,Nt.autoUpdate=Q,Nt.needsUpdate=tt,Nt.type=Z}function Ct(R){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function ne(R){const $=R.target;$.removeEventListener("dispose",ne),Ne($)}function Ne(R){cn(R),yt.remove(R)}function cn(R){const $=yt.get(R).programs;$!==void 0&&($.forEach(function(Q){Ot.releaseProgram(Q)}),R.isShaderMaterial&&Ot.releaseShaderCache(R))}this.renderBufferDirect=function(R,$,Q,tt,Z,Mt){$===null&&($=et);const Rt=Z.isMesh&&Z.matrixWorld.determinant()<0,zt=f0(R,$,Q,tt,Z);wt.setMaterial(tt,Rt);let kt=Q.index,te=1;if(tt.wireframe===!0){if(kt=ft.getWireframeAttribute(Q),kt===void 0)return;te=2}const ie=Q.drawRange,Gt=Q.attributes.position;let fe=ie.start*te,Ce=(ie.start+ie.count)*te;Mt!==null&&(fe=Math.max(fe,Mt.start*te),Ce=Math.min(Ce,(Mt.start+Mt.count)*te)),kt!==null?(fe=Math.max(fe,0),Ce=Math.min(Ce,kt.count)):Gt!=null&&(fe=Math.max(fe,0),Ce=Math.min(Ce,Gt.count));const Re=Ce-fe;if(Re<0||Re===1/0)return;Ae.setup(Z,tt,zt,Q,kt);let Mn,me=Ft;if(kt!==null&&(Mn=ct.get(kt),me=le,me.setIndex(Mn)),Z.isMesh)tt.wireframe===!0?(wt.setLineWidth(tt.wireframeLinewidth*St()),me.setMode(N.LINES)):me.setMode(N.TRIANGLES);else if(Z.isLine){let Vt=tt.linewidth;Vt===void 0&&(Vt=1),wt.setLineWidth(Vt*St()),Z.isLineSegments?me.setMode(N.LINES):Z.isLineLoop?me.setMode(N.LINE_LOOP):me.setMode(N.LINE_STRIP)}else Z.isPoints?me.setMode(N.POINTS):Z.isSprite&&me.setMode(N.TRIANGLES);if(Z.isBatchedMesh)if(Z._multiDrawInstances!==null)me.renderMultiDrawInstances(Z._multiDrawStarts,Z._multiDrawCounts,Z._multiDrawCount,Z._multiDrawInstances);else if(Et.get("WEBGL_multi_draw"))me.renderMultiDraw(Z._multiDrawStarts,Z._multiDrawCounts,Z._multiDrawCount);else{const Vt=Z._multiDrawStarts,si=Z._multiDrawCounts,ge=Z._multiDrawCount,kn=kt?ct.get(kt).bytesPerElement:1,xs=yt.get(tt).currentProgram.getUniforms();for(let Sn=0;Sn<ge;Sn++)xs.setValue(N,"_gl_DrawID",Sn),me.render(Vt[Sn]/kn,si[Sn])}else if(Z.isInstancedMesh)me.renderInstances(fe,Re,Z.count);else if(Q.isInstancedBufferGeometry){const Vt=Q._maxInstanceCount!==void 0?Q._maxInstanceCount:1/0,si=Math.min(Q.instanceCount,Vt);me.renderInstances(fe,Re,si)}else me.render(fe,Re)};function ve(R,$,Q){R.transparent===!0&&R.side===sn&&R.forceSinglePass===!1?(R.side=fn,R.needsUpdate=!0,jr(R,$,Q),R.side=Oi,R.needsUpdate=!0,jr(R,$,Q),R.side=sn):jr(R,$,Q)}this.compile=function(R,$,Q=null){Q===null&&(Q=R),m=de.get(Q),m.init($),y.push(m),Q.traverseVisible(function(Z){Z.isLight&&Z.layers.test($.layers)&&(m.pushLight(Z),Z.castShadow&&m.pushShadow(Z))}),R!==Q&&R.traverseVisible(function(Z){Z.isLight&&Z.layers.test($.layers)&&(m.pushLight(Z),Z.castShadow&&m.pushShadow(Z))}),m.setupLights();const tt=new Set;return R.traverse(function(Z){if(!(Z.isMesh||Z.isPoints||Z.isLine||Z.isSprite))return;const Mt=Z.material;if(Mt)if(Array.isArray(Mt))for(let Rt=0;Rt<Mt.length;Rt++){const zt=Mt[Rt];ve(zt,Q,Z),tt.add(zt)}else ve(Mt,Q,Z),tt.add(Mt)}),y.pop(),m=null,tt},this.compileAsync=function(R,$,Q=null){const tt=this.compile(R,$,Q);return new Promise(Z=>{function Mt(){if(tt.forEach(function(Rt){yt.get(Rt).currentProgram.isReady()&&tt.delete(Rt)}),tt.size===0){Z(R);return}setTimeout(Mt,10)}Et.get("KHR_parallel_shader_compile")!==null?Mt():setTimeout(Mt,10)})};let zn=null;function ii(R){zn&&zn(R)}function dh(){Gi.stop()}function fh(){Gi.start()}const Gi=new Of;Gi.setAnimationLoop(ii),typeof self<"u"&&Gi.setContext(self),this.setAnimationLoop=function(R){zn=R,ot.setAnimationLoop(R),R===null?Gi.stop():Gi.start()},ot.addEventListener("sessionstart",dh),ot.addEventListener("sessionend",fh),this.render=function(R,$){if($!==void 0&&$.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(E===!0)return;if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),$.parent===null&&$.matrixWorldAutoUpdate===!0&&$.updateMatrixWorld(),ot.enabled===!0&&ot.isPresenting===!0&&(ot.cameraAutoUpdate===!0&&ot.updateCamera($),$=ot.getCamera()),R.isScene===!0&&R.onBeforeRender(v,R,$,A),m=de.get(R,y.length),m.init($),y.push(m),lt.multiplyMatrices($.projectionMatrix,$.matrixWorldInverse),V.setFromProjectionMatrix(lt),mt=this.localClippingEnabled,it=vt.init(this.clippingPlanes,mt),p=Ut.get(R,M.length),p.init(),M.push(p),ot.enabled===!0&&ot.isPresenting===!0){const Mt=v.xr.getDepthSensingMesh();Mt!==null&&Ea(Mt,$,-1/0,v.sortObjects)}Ea(R,$,0,v.sortObjects),p.finish(),v.sortObjects===!0&&p.sort(K,st),rt=ot.enabled===!1||ot.isPresenting===!1||ot.hasDepthSensing()===!1,rt&&jt.addToRenderList(p,R),this.info.render.frame++,it===!0&&vt.beginShadows();const Q=m.state.shadowsArray;Nt.render(Q,R,$),it===!0&&vt.endShadows(),this.info.autoReset===!0&&this.info.reset();const tt=p.opaque,Z=p.transmissive;if(m.setupLights(),$.isArrayCamera){const Mt=$.cameras;if(Z.length>0)for(let Rt=0,zt=Mt.length;Rt<zt;Rt++){const kt=Mt[Rt];mh(tt,Z,R,kt)}rt&&jt.render(R);for(let Rt=0,zt=Mt.length;Rt<zt;Rt++){const kt=Mt[Rt];ph(p,R,kt,kt.viewport)}}else Z.length>0&&mh(tt,Z,R,$),rt&&jt.render(R),ph(p,R,$);A!==null&&(P.updateMultisampleRenderTarget(A),P.updateRenderTargetMipmap(A)),R.isScene===!0&&R.onAfterRender(v,R,$),Ae.resetDefaultState(),S=-1,b=null,y.pop(),y.length>0?(m=y[y.length-1],it===!0&&vt.setGlobalState(v.clippingPlanes,m.state.camera)):m=null,M.pop(),M.length>0?p=M[M.length-1]:p=null};function Ea(R,$,Q,tt){if(R.visible===!1)return;if(R.layers.test($.layers)){if(R.isGroup)Q=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update($);else if(R.isLight)m.pushLight(R),R.castShadow&&m.pushShadow(R);else if(R.isSprite){if(!R.frustumCulled||V.intersectsSprite(R)){tt&&W.setFromMatrixPosition(R.matrixWorld).applyMatrix4(lt);const Rt=at.update(R),zt=R.material;zt.visible&&p.push(R,Rt,zt,Q,W.z,null)}}else if((R.isMesh||R.isLine||R.isPoints)&&(!R.frustumCulled||V.intersectsObject(R))){const Rt=at.update(R),zt=R.material;if(tt&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),W.copy(R.boundingSphere.center)):(Rt.boundingSphere===null&&Rt.computeBoundingSphere(),W.copy(Rt.boundingSphere.center)),W.applyMatrix4(R.matrixWorld).applyMatrix4(lt)),Array.isArray(zt)){const kt=Rt.groups;for(let te=0,ie=kt.length;te<ie;te++){const Gt=kt[te],fe=zt[Gt.materialIndex];fe&&fe.visible&&p.push(R,Rt,fe,Q,W.z,Gt)}}else zt.visible&&p.push(R,Rt,zt,Q,W.z,null)}}const Mt=R.children;for(let Rt=0,zt=Mt.length;Rt<zt;Rt++)Ea(Mt[Rt],$,Q,tt)}function ph(R,$,Q,tt){const Z=R.opaque,Mt=R.transmissive,Rt=R.transparent;m.setupLightsView(Q),it===!0&&vt.setGlobalState(v.clippingPlanes,Q),tt&&wt.viewport(T.copy(tt)),Z.length>0&&Zr(Z,$,Q),Mt.length>0&&Zr(Mt,$,Q),Rt.length>0&&Zr(Rt,$,Q),wt.buffers.depth.setTest(!0),wt.buffers.depth.setMask(!0),wt.buffers.color.setMask(!0),wt.setPolygonOffset(!1)}function mh(R,$,Q,tt){if((Q.isScene===!0?Q.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[tt.id]===void 0&&(m.state.transmissionRenderTarget[tt.id]=new qn(1,1,{generateMipmaps:!0,type:Et.has("EXT_color_buffer_half_float")||Et.has("EXT_color_buffer_float")?mi:xi,minFilter:rs,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:he.workingColorSpace}));const Mt=m.state.transmissionRenderTarget[tt.id],Rt=tt.viewport||T;Mt.setSize(Rt.z,Rt.w);const zt=v.getRenderTarget();v.setRenderTarget(Mt),v.getClearColor(k),q=v.getClearAlpha(),q<1&&v.setClearColor(16777215,.5),v.clear(),rt&&jt.render(Q);const kt=v.toneMapping;v.toneMapping=Ni;const te=tt.viewport;if(tt.viewport!==void 0&&(tt.viewport=void 0),m.setupLightsView(tt),it===!0&&vt.setGlobalState(v.clippingPlanes,tt),Zr(R,Q,tt),P.updateMultisampleRenderTarget(Mt),P.updateRenderTargetMipmap(Mt),Et.has("WEBGL_multisampled_render_to_texture")===!1){let ie=!1;for(let Gt=0,fe=$.length;Gt<fe;Gt++){const Ce=$[Gt],Re=Ce.object,Mn=Ce.geometry,me=Ce.material,Vt=Ce.group;if(me.side===sn&&Re.layers.test(tt.layers)){const si=me.side;me.side=fn,me.needsUpdate=!0,gh(Re,Q,tt,Mn,me,Vt),me.side=si,me.needsUpdate=!0,ie=!0}}ie===!0&&(P.updateMultisampleRenderTarget(Mt),P.updateRenderTargetMipmap(Mt))}v.setRenderTarget(zt),v.setClearColor(k,q),te!==void 0&&(tt.viewport=te),v.toneMapping=kt}function Zr(R,$,Q){const tt=$.isScene===!0?$.overrideMaterial:null;for(let Z=0,Mt=R.length;Z<Mt;Z++){const Rt=R[Z],zt=Rt.object,kt=Rt.geometry,te=tt===null?Rt.material:tt,ie=Rt.group;zt.layers.test(Q.layers)&&gh(zt,$,Q,kt,te,ie)}}function gh(R,$,Q,tt,Z,Mt){R.onBeforeRender(v,$,Q,tt,Z,Mt),R.modelViewMatrix.multiplyMatrices(Q.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),Z.onBeforeRender(v,$,Q,tt,R,Mt),Z.transparent===!0&&Z.side===sn&&Z.forceSinglePass===!1?(Z.side=fn,Z.needsUpdate=!0,v.renderBufferDirect(Q,$,tt,Z,R,Mt),Z.side=Oi,Z.needsUpdate=!0,v.renderBufferDirect(Q,$,tt,Z,R,Mt),Z.side=sn):v.renderBufferDirect(Q,$,tt,Z,R,Mt),R.onAfterRender(v,$,Q,tt,Z,Mt)}function jr(R,$,Q){$.isScene!==!0&&($=et);const tt=yt.get(R),Z=m.state.lights,Mt=m.state.shadowsArray,Rt=Z.state.version,zt=Ot.getParameters(R,Z.state,Mt,$,Q),kt=Ot.getProgramCacheKey(zt);let te=tt.programs;tt.environment=R.isMeshStandardMaterial?$.environment:null,tt.fog=$.fog,tt.envMap=(R.isMeshStandardMaterial?j:C).get(R.envMap||tt.environment),tt.envMapRotation=tt.environment!==null&&R.envMap===null?$.environmentRotation:R.envMapRotation,te===void 0&&(R.addEventListener("dispose",ne),te=new Map,tt.programs=te);let ie=te.get(kt);if(ie!==void 0){if(tt.currentProgram===ie&&tt.lightsStateVersion===Rt)return vh(R,zt),ie}else zt.uniforms=Ot.getUniforms(R),R.onBeforeCompile(zt,v),ie=Ot.acquireProgram(zt,kt),te.set(kt,ie),tt.uniforms=zt.uniforms;const Gt=tt.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(Gt.clippingPlanes=vt.uniform),vh(R,zt),tt.needsLights=m0(R),tt.lightsStateVersion=Rt,tt.needsLights&&(Gt.ambientLightColor.value=Z.state.ambient,Gt.lightProbe.value=Z.state.probe,Gt.directionalLights.value=Z.state.directional,Gt.directionalLightShadows.value=Z.state.directionalShadow,Gt.spotLights.value=Z.state.spot,Gt.spotLightShadows.value=Z.state.spotShadow,Gt.rectAreaLights.value=Z.state.rectArea,Gt.ltc_1.value=Z.state.rectAreaLTC1,Gt.ltc_2.value=Z.state.rectAreaLTC2,Gt.pointLights.value=Z.state.point,Gt.pointLightShadows.value=Z.state.pointShadow,Gt.hemisphereLights.value=Z.state.hemi,Gt.directionalShadowMap.value=Z.state.directionalShadowMap,Gt.directionalShadowMatrix.value=Z.state.directionalShadowMatrix,Gt.spotShadowMap.value=Z.state.spotShadowMap,Gt.spotLightMatrix.value=Z.state.spotLightMatrix,Gt.spotLightMap.value=Z.state.spotLightMap,Gt.pointShadowMap.value=Z.state.pointShadowMap,Gt.pointShadowMatrix.value=Z.state.pointShadowMatrix),tt.currentProgram=ie,tt.uniformsList=null,ie}function _h(R){if(R.uniformsList===null){const $=R.currentProgram.getUniforms();R.uniformsList=Yo.seqWithValue($.seq,R.uniforms)}return R.uniformsList}function vh(R,$){const Q=yt.get(R);Q.outputColorSpace=$.outputColorSpace,Q.batching=$.batching,Q.batchingColor=$.batchingColor,Q.instancing=$.instancing,Q.instancingColor=$.instancingColor,Q.instancingMorph=$.instancingMorph,Q.skinning=$.skinning,Q.morphTargets=$.morphTargets,Q.morphNormals=$.morphNormals,Q.morphColors=$.morphColors,Q.morphTargetsCount=$.morphTargetsCount,Q.numClippingPlanes=$.numClippingPlanes,Q.numIntersection=$.numClipIntersection,Q.vertexAlphas=$.vertexAlphas,Q.vertexTangents=$.vertexTangents,Q.toneMapping=$.toneMapping}function f0(R,$,Q,tt,Z){$.isScene!==!0&&($=et),P.resetTextureUnits();const Mt=$.fog,Rt=tt.isMeshStandardMaterial?$.environment:null,zt=A===null?v.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:ar,kt=(tt.isMeshStandardMaterial?j:C).get(tt.envMap||Rt),te=tt.vertexColors===!0&&!!Q.attributes.color&&Q.attributes.color.itemSize===4,ie=!!Q.attributes.tangent&&(!!tt.normalMap||tt.anisotropy>0),Gt=!!Q.morphAttributes.position,fe=!!Q.morphAttributes.normal,Ce=!!Q.morphAttributes.color;let Re=Ni;tt.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(Re=v.toneMapping);const Mn=Q.morphAttributes.position||Q.morphAttributes.normal||Q.morphAttributes.color,me=Mn!==void 0?Mn.length:0,Vt=yt.get(tt),si=m.state.lights;if(it===!0&&(mt===!0||R!==b)){const In=R===b&&tt.id===S;vt.setState(tt,R,In)}let ge=!1;tt.version===Vt.__version?(Vt.needsLights&&Vt.lightsStateVersion!==si.state.version||Vt.outputColorSpace!==zt||Z.isBatchedMesh&&Vt.batching===!1||!Z.isBatchedMesh&&Vt.batching===!0||Z.isBatchedMesh&&Vt.batchingColor===!0&&Z.colorTexture===null||Z.isBatchedMesh&&Vt.batchingColor===!1&&Z.colorTexture!==null||Z.isInstancedMesh&&Vt.instancing===!1||!Z.isInstancedMesh&&Vt.instancing===!0||Z.isSkinnedMesh&&Vt.skinning===!1||!Z.isSkinnedMesh&&Vt.skinning===!0||Z.isInstancedMesh&&Vt.instancingColor===!0&&Z.instanceColor===null||Z.isInstancedMesh&&Vt.instancingColor===!1&&Z.instanceColor!==null||Z.isInstancedMesh&&Vt.instancingMorph===!0&&Z.morphTexture===null||Z.isInstancedMesh&&Vt.instancingMorph===!1&&Z.morphTexture!==null||Vt.envMap!==kt||tt.fog===!0&&Vt.fog!==Mt||Vt.numClippingPlanes!==void 0&&(Vt.numClippingPlanes!==vt.numPlanes||Vt.numIntersection!==vt.numIntersection)||Vt.vertexAlphas!==te||Vt.vertexTangents!==ie||Vt.morphTargets!==Gt||Vt.morphNormals!==fe||Vt.morphColors!==Ce||Vt.toneMapping!==Re||Vt.morphTargetsCount!==me)&&(ge=!0):(ge=!0,Vt.__version=tt.version);let kn=Vt.currentProgram;ge===!0&&(kn=jr(tt,$,Z));let xs=!1,Sn=!1,pr=!1;const Pe=kn.getUniforms(),jn=Vt.uniforms;if(wt.useProgram(kn.program)&&(xs=!0,Sn=!0,pr=!0),tt.id!==S&&(S=tt.id,Sn=!0),xs||b!==R){wt.buffers.depth.getReversed()?(ht.copy(R.projectionMatrix),Yp(ht),qp(ht),Pe.setValue(N,"projectionMatrix",ht)):Pe.setValue(N,"projectionMatrix",R.projectionMatrix),Pe.setValue(N,"viewMatrix",R.matrixWorldInverse);const wi=Pe.map.cameraPosition;wi!==void 0&&wi.setValue(N,O.setFromMatrixPosition(R.matrixWorld)),Pt.logarithmicDepthBuffer&&Pe.setValue(N,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(tt.isMeshPhongMaterial||tt.isMeshToonMaterial||tt.isMeshLambertMaterial||tt.isMeshBasicMaterial||tt.isMeshStandardMaterial||tt.isShaderMaterial)&&Pe.setValue(N,"isOrthographic",R.isOrthographicCamera===!0),b!==R&&(b=R,Sn=!0,pr=!0)}if(Z.isSkinnedMesh){Pe.setOptional(N,Z,"bindMatrix"),Pe.setOptional(N,Z,"bindMatrixInverse");const In=Z.skeleton;In&&(In.boneTexture===null&&In.computeBoneTexture(),Pe.setValue(N,"boneTexture",In.boneTexture,P))}Z.isBatchedMesh&&(Pe.setOptional(N,Z,"batchingTexture"),Pe.setValue(N,"batchingTexture",Z._matricesTexture,P),Pe.setOptional(N,Z,"batchingIdTexture"),Pe.setValue(N,"batchingIdTexture",Z._indirectTexture,P),Pe.setOptional(N,Z,"batchingColorTexture"),Z._colorsTexture!==null&&Pe.setValue(N,"batchingColorTexture",Z._colorsTexture,P));const mr=Q.morphAttributes;if((mr.position!==void 0||mr.normal!==void 0||mr.color!==void 0)&&Jt.update(Z,Q,kn),(Sn||Vt.receiveShadow!==Z.receiveShadow)&&(Vt.receiveShadow=Z.receiveShadow,Pe.setValue(N,"receiveShadow",Z.receiveShadow)),tt.isMeshGouraudMaterial&&tt.envMap!==null&&(jn.envMap.value=kt,jn.flipEnvMap.value=kt.isCubeTexture&&kt.isRenderTargetTexture===!1?-1:1),tt.isMeshStandardMaterial&&tt.envMap===null&&$.environment!==null&&(jn.envMapIntensity.value=$.environmentIntensity),Sn&&(Pe.setValue(N,"toneMappingExposure",v.toneMappingExposure),Vt.needsLights&&p0(jn,pr),Mt&&tt.fog===!0&&At.refreshFogUniforms(jn,Mt),At.refreshMaterialUniforms(jn,tt,B,L,m.state.transmissionRenderTarget[R.id]),Yo.upload(N,_h(Vt),jn,P)),tt.isShaderMaterial&&tt.uniformsNeedUpdate===!0&&(Yo.upload(N,_h(Vt),jn,P),tt.uniformsNeedUpdate=!1),tt.isSpriteMaterial&&Pe.setValue(N,"center",Z.center),Pe.setValue(N,"modelViewMatrix",Z.modelViewMatrix),Pe.setValue(N,"normalMatrix",Z.normalMatrix),Pe.setValue(N,"modelMatrix",Z.matrixWorld),tt.isShaderMaterial||tt.isRawShaderMaterial){const In=tt.uniformsGroups;for(let wi=0,Si=In.length;wi<Si;wi++){const xh=In[wi];X.update(xh,kn),X.bind(xh,kn)}}return kn}function p0(R,$){R.ambientLightColor.needsUpdate=$,R.lightProbe.needsUpdate=$,R.directionalLights.needsUpdate=$,R.directionalLightShadows.needsUpdate=$,R.pointLights.needsUpdate=$,R.pointLightShadows.needsUpdate=$,R.spotLights.needsUpdate=$,R.spotLightShadows.needsUpdate=$,R.rectAreaLights.needsUpdate=$,R.hemisphereLights.needsUpdate=$}function m0(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return x},this.getActiveMipmapLevel=function(){return w},this.getRenderTarget=function(){return A},this.setRenderTargetTextures=function(R,$,Q){yt.get(R.texture).__webglTexture=$,yt.get(R.depthTexture).__webglTexture=Q;const tt=yt.get(R);tt.__hasExternalTextures=!0,tt.__autoAllocateDepthBuffer=Q===void 0,tt.__autoAllocateDepthBuffer||Et.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),tt.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(R,$){const Q=yt.get(R);Q.__webglFramebuffer=$,Q.__useDefaultFramebuffer=$===void 0},this.setRenderTarget=function(R,$=0,Q=0){A=R,x=$,w=Q;let tt=!0,Z=null,Mt=!1,Rt=!1;if(R){const kt=yt.get(R);if(kt.__useDefaultFramebuffer!==void 0)wt.bindFramebuffer(N.FRAMEBUFFER,null),tt=!1;else if(kt.__webglFramebuffer===void 0)P.setupRenderTarget(R);else if(kt.__hasExternalTextures)P.rebindTextures(R,yt.get(R.texture).__webglTexture,yt.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){const Gt=R.depthTexture;if(kt.__boundDepthTexture!==Gt){if(Gt!==null&&yt.has(Gt)&&(R.width!==Gt.image.width||R.height!==Gt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");P.setupDepthRenderbuffer(R)}}const te=R.texture;(te.isData3DTexture||te.isDataArrayTexture||te.isCompressedArrayTexture)&&(Rt=!0);const ie=yt.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(ie[$])?Z=ie[$][Q]:Z=ie[$],Mt=!0):R.samples>0&&P.useMultisampledRTT(R)===!1?Z=yt.get(R).__webglMultisampledFramebuffer:Array.isArray(ie)?Z=ie[Q]:Z=ie,T.copy(R.viewport),I.copy(R.scissor),F=R.scissorTest}else T.copy(gt).multiplyScalar(B).floor(),I.copy(dt).multiplyScalar(B).floor(),F=ut;if(wt.bindFramebuffer(N.FRAMEBUFFER,Z)&&tt&&wt.drawBuffers(R,Z),wt.viewport(T),wt.scissor(I),wt.setScissorTest(F),Mt){const kt=yt.get(R.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+$,kt.__webglTexture,Q)}else if(Rt){const kt=yt.get(R.texture),te=$||0;N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,kt.__webglTexture,Q||0,te)}S=-1},this.readRenderTargetPixels=function(R,$,Q,tt,Z,Mt,Rt){if(!(R&&R.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let zt=yt.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Rt!==void 0&&(zt=zt[Rt]),zt){wt.bindFramebuffer(N.FRAMEBUFFER,zt);try{const kt=R.texture,te=kt.format,ie=kt.type;if(!Pt.textureFormatReadable(te)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Pt.textureTypeReadable(ie)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}$>=0&&$<=R.width-tt&&Q>=0&&Q<=R.height-Z&&N.readPixels($,Q,tt,Z,oe.convert(te),oe.convert(ie),Mt)}finally{const kt=A!==null?yt.get(A).__webglFramebuffer:null;wt.bindFramebuffer(N.FRAMEBUFFER,kt)}}},this.readRenderTargetPixelsAsync=async function(R,$,Q,tt,Z,Mt,Rt){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let zt=yt.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Rt!==void 0&&(zt=zt[Rt]),zt){const kt=R.texture,te=kt.format,ie=kt.type;if(!Pt.textureFormatReadable(te))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Pt.textureTypeReadable(ie))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if($>=0&&$<=R.width-tt&&Q>=0&&Q<=R.height-Z){wt.bindFramebuffer(N.FRAMEBUFFER,zt);const Gt=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,Gt),N.bufferData(N.PIXEL_PACK_BUFFER,Mt.byteLength,N.STREAM_READ),N.readPixels($,Q,tt,Z,oe.convert(te),oe.convert(ie),0);const fe=A!==null?yt.get(A).__webglFramebuffer:null;wt.bindFramebuffer(N.FRAMEBUFFER,fe);const Ce=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await Xp(N,Ce,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,Gt),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,Mt),N.deleteBuffer(Gt),N.deleteSync(Ce),Mt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(R,$=null,Q=0){R.isTexture!==!0&&(Ar("WebGLRenderer: copyFramebufferToTexture function signature has changed."),$=arguments[0]||null,R=arguments[1]);const tt=Math.pow(2,-Q),Z=Math.floor(R.image.width*tt),Mt=Math.floor(R.image.height*tt),Rt=$!==null?$.x:0,zt=$!==null?$.y:0;P.setTexture2D(R,0),N.copyTexSubImage2D(N.TEXTURE_2D,Q,0,0,Rt,zt,Z,Mt),wt.unbindTexture()},this.copyTextureToTexture=function(R,$,Q=null,tt=null,Z=0){R.isTexture!==!0&&(Ar("WebGLRenderer: copyTextureToTexture function signature has changed."),tt=arguments[0]||null,R=arguments[1],$=arguments[2],Z=arguments[3]||0,Q=null);let Mt,Rt,zt,kt,te,ie,Gt,fe,Ce;const Re=R.isCompressedTexture?R.mipmaps[Z]:R.image;Q!==null?(Mt=Q.max.x-Q.min.x,Rt=Q.max.y-Q.min.y,zt=Q.isBox3?Q.max.z-Q.min.z:1,kt=Q.min.x,te=Q.min.y,ie=Q.isBox3?Q.min.z:0):(Mt=Re.width,Rt=Re.height,zt=Re.depth||1,kt=0,te=0,ie=0),tt!==null?(Gt=tt.x,fe=tt.y,Ce=tt.z):(Gt=0,fe=0,Ce=0);const Mn=oe.convert($.format),me=oe.convert($.type);let Vt;$.isData3DTexture?(P.setTexture3D($,0),Vt=N.TEXTURE_3D):$.isDataArrayTexture||$.isCompressedArrayTexture?(P.setTexture2DArray($,0),Vt=N.TEXTURE_2D_ARRAY):(P.setTexture2D($,0),Vt=N.TEXTURE_2D),N.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,$.flipY),N.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,$.premultiplyAlpha),N.pixelStorei(N.UNPACK_ALIGNMENT,$.unpackAlignment);const si=N.getParameter(N.UNPACK_ROW_LENGTH),ge=N.getParameter(N.UNPACK_IMAGE_HEIGHT),kn=N.getParameter(N.UNPACK_SKIP_PIXELS),xs=N.getParameter(N.UNPACK_SKIP_ROWS),Sn=N.getParameter(N.UNPACK_SKIP_IMAGES);N.pixelStorei(N.UNPACK_ROW_LENGTH,Re.width),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,Re.height),N.pixelStorei(N.UNPACK_SKIP_PIXELS,kt),N.pixelStorei(N.UNPACK_SKIP_ROWS,te),N.pixelStorei(N.UNPACK_SKIP_IMAGES,ie);const pr=R.isDataArrayTexture||R.isData3DTexture,Pe=$.isDataArrayTexture||$.isData3DTexture;if(R.isRenderTargetTexture||R.isDepthTexture){const jn=yt.get(R),mr=yt.get($),In=yt.get(jn.__renderTarget),wi=yt.get(mr.__renderTarget);wt.bindFramebuffer(N.READ_FRAMEBUFFER,In.__webglFramebuffer),wt.bindFramebuffer(N.DRAW_FRAMEBUFFER,wi.__webglFramebuffer);for(let Si=0;Si<zt;Si++)pr&&N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,yt.get(R).__webglTexture,Z,ie+Si),R.isDepthTexture?(Pe&&N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,yt.get($).__webglTexture,Z,Ce+Si),N.blitFramebuffer(kt,te,Mt,Rt,Gt,fe,Mt,Rt,N.DEPTH_BUFFER_BIT,N.NEAREST)):Pe?N.copyTexSubImage3D(Vt,Z,Gt,fe,Ce+Si,kt,te,Mt,Rt):N.copyTexSubImage2D(Vt,Z,Gt,fe,Ce+Si,kt,te,Mt,Rt);wt.bindFramebuffer(N.READ_FRAMEBUFFER,null),wt.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else Pe?R.isDataTexture||R.isData3DTexture?N.texSubImage3D(Vt,Z,Gt,fe,Ce,Mt,Rt,zt,Mn,me,Re.data):$.isCompressedArrayTexture?N.compressedTexSubImage3D(Vt,Z,Gt,fe,Ce,Mt,Rt,zt,Mn,Re.data):N.texSubImage3D(Vt,Z,Gt,fe,Ce,Mt,Rt,zt,Mn,me,Re):R.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,Z,Gt,fe,Mt,Rt,Mn,me,Re.data):R.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,Z,Gt,fe,Re.width,Re.height,Mn,Re.data):N.texSubImage2D(N.TEXTURE_2D,Z,Gt,fe,Mt,Rt,Mn,me,Re);N.pixelStorei(N.UNPACK_ROW_LENGTH,si),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,ge),N.pixelStorei(N.UNPACK_SKIP_PIXELS,kn),N.pixelStorei(N.UNPACK_SKIP_ROWS,xs),N.pixelStorei(N.UNPACK_SKIP_IMAGES,Sn),Z===0&&$.generateMipmaps&&N.generateMipmap(Vt),wt.unbindTexture()},this.copyTextureToTexture3D=function(R,$,Q=null,tt=null,Z=0){return R.isTexture!==!0&&(Ar("WebGLRenderer: copyTextureToTexture3D function signature has changed."),Q=arguments[0]||null,tt=arguments[1]||null,R=arguments[2],$=arguments[3],Z=arguments[4]||0),Ar('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(R,$,Q,tt,Z)},this.initRenderTarget=function(R){yt.get(R).__webglFramebuffer===void 0&&P.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?P.setTextureCube(R,0):R.isData3DTexture?P.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?P.setTexture2DArray(R,0):P.setTexture2D(R,0),wt.unbindTexture()},this.resetState=function(){x=0,w=0,A=null,wt.reset(),Ae.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return di}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorspace=he._getDrawingBufferColorSpace(t),e.unpackColorSpace=he._getUnpackColorSpace()}}class eh{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new H(t),this.density=e}clone(){return new eh(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class Wf extends qe{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Pn,this.environmentIntensity=1,this.environmentRotation=new Pn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class nx extends pn{constructor(t=null,e=1,n=1,s,r,o,a,c,l=Cn,h=Cn,f,u){super(null,o,a,c,l,h,s,r,f,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class rn extends De{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const Us=new ce,bu=new ce,Mo=[],Eu=new _s,ix=new ce,yr=new Dt,wr=new lr;class ni extends Dt{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new rn(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,ix)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new _s),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Us),Eu.copy(t.boundingBox).applyMatrix4(Us),this.boundingBox.union(Eu)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new lr),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Us),wr.copy(t.boundingSphere).applyMatrix4(Us),this.boundingSphere.union(wr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){const n=this.matrixWorld,s=this.count;if(yr.geometry=this.geometry,yr.material=this.material,yr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),wr.copy(this.boundingSphere),wr.applyMatrix4(n),t.ray.intersectsSphere(wr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Us),bu.multiplyMatrices(n,Us),yr.matrixWorld=bu,yr.raycast(t,Mo);for(let o=0,a=Mo.length;o<a;o++){const c=Mo[o];c.instanceId=r,c.object=this,e.push(c)}Mo.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new rn(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new nx(new Float32Array(s*this.count),s,this.count,$l,ti));const r=this.morphTexture.source.data.data;let o=0;for(let l=0;l<n.length;l++)o+=n[l];const a=this.geometry.morphTargetsRelative?1:1-o,c=s*t;r[c]=a,r.set(n,c+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}}class Xf extends hr{static get type(){return"LineBasicMaterial"}constructor(t){super(),this.isLineBasicMaterial=!0,this.color=new H(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const aa=new U,ca=new U,Tu=new ce,Sr=new Pf,yo=new lr,ac=new U,Au=new U;class sx extends qe{constructor(t=new Ue,e=new Xf){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)aa.fromBufferAttribute(e,s-1),ca.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=aa.distanceTo(ca);t.setAttribute("lineDistance",new re(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){const n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),yo.copy(n.boundingSphere),yo.applyMatrix4(s),yo.radius+=r,t.ray.intersectsSphere(yo)===!1)return;Tu.copy(s).invert(),Sr.copy(t.ray).applyMatrix4(Tu);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,h=n.index,u=n.attributes.position;if(h!==null){const d=Math.max(0,o.start),g=Math.min(h.count,o.start+o.count);for(let _=d,p=g-1;_<p;_+=l){const m=h.getX(_),M=h.getX(_+1),y=wo(this,t,Sr,c,m,M);y&&e.push(y)}if(this.isLineLoop){const _=h.getX(g-1),p=h.getX(d),m=wo(this,t,Sr,c,_,p);m&&e.push(m)}}else{const d=Math.max(0,o.start),g=Math.min(u.count,o.start+o.count);for(let _=d,p=g-1;_<p;_+=l){const m=wo(this,t,Sr,c,_,_+1);m&&e.push(m)}if(this.isLineLoop){const _=wo(this,t,Sr,c,g-1,d);_&&e.push(_)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function wo(i,t,e,n,s,r){const o=i.geometry.attributes.position;if(aa.fromBufferAttribute(o,s),ca.fromBufferAttribute(o,r),e.distanceSqToSegment(aa,ca,ac,Au)>n)return;ac.applyMatrix4(i.matrixWorld);const c=t.ray.origin.distanceTo(ac);if(!(c<t.near||c>t.far))return{distance:c,point:Au.clone().applyMatrix4(i.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:i}}const Cu=new U,Ru=new U;class rx extends sx{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)Cu.fromBufferAttribute(e,s),Ru.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Cu.distanceTo(Ru);t.setAttribute("lineDistance",new re(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class wa extends pn{constructor(t,e,n,s,r,o,a,c,l){super(t,e,n,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class ox{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){const n=this.getLengths();let s=0;const r=n.length;let o;e?o=e:o=t*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=n[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===o)return s/(r-1);const h=n[s],u=n[s+1]-h,d=(o-h)/u;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);const o=this.getPoint(s),a=this.getPoint(r),c=e||(o.isVector2?new Zt:new U);return c.copy(a).sub(o).normalize(),c}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){const n=new U,s=[],r=[],o=[],a=new U,c=new ce;for(let d=0;d<=t;d++){const g=d/t;s[d]=this.getTangentAt(g,new U)}r[0]=new U,o[0]=new U;let l=Number.MAX_VALUE;const h=Math.abs(s[0].x),f=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=l&&(l=h,n.set(1,0,0)),f<=l&&(l=f,n.set(0,1,0)),u<=l&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();const g=Math.acos(nn(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(c.makeRotationAxis(a,g))}o[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(nn(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(d=-d);for(let g=1;g<=t;g++)r[g].applyMatrix4(c.makeRotationAxis(s[g],d*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}function nh(){let i=0,t=0,e=0,n=0;function s(r,o,a,c){i=r,t=a,e=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,h,f){let u=(o-r)/l-(a-r)/(l+h)+(a-o)/h,d=(a-o)/h-(c-o)/(h+f)+(c-a)/f;u*=h,d*=h,s(o,a,u,d)},calc:function(r){const o=r*r,a=o*r;return i+t*r+e*o+n*a}}}const So=new U,cc=new nh,lc=new nh,hc=new nh;class ax extends ox{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new U){const n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t;let a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,h;this.closed||a>0?l=s[(a-1)%r]:(So.subVectors(s[0],s[1]).add(s[0]),l=So);const f=s[a%r],u=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(So.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=So),this.curveType==="centripetal"||this.curveType==="chordal"){const d=this.curveType==="chordal"?.5:.25;let g=Math.pow(l.distanceToSquared(f),d),_=Math.pow(f.distanceToSquared(u),d),p=Math.pow(u.distanceToSquared(h),d);_<1e-4&&(_=1),g<1e-4&&(g=_),p<1e-4&&(p=_),cc.initNonuniformCatmullRom(l.x,f.x,u.x,h.x,g,_,p),lc.initNonuniformCatmullRom(l.y,f.y,u.y,h.y,g,_,p),hc.initNonuniformCatmullRom(l.z,f.z,u.z,h.z,g,_,p)}else this.curveType==="catmullrom"&&(cc.initCatmullRom(l.x,f.x,u.x,h.x,this.tension),lc.initCatmullRom(l.y,f.y,u.y,h.y,this.tension),hc.initCatmullRom(l.z,f.z,u.z,h.z,this.tension));return n.set(cc.calc(c),lc.calc(c),hc.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new U().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}class Mi extends Ue{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);const r=[],o=[],a=[],c=[],l=new U,h=new Zt;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let f=0,u=3;f<=e;f++,u+=3){const d=n+f/e*s;l.x=t*Math.cos(d),l.y=t*Math.sin(d),o.push(l.x,l.y,l.z),a.push(0,0,1),h.x=(o[u]/t+1)/2,h.y=(o[u+1]/t+1)/2,c.push(h.x,h.y)}for(let f=1;f<=e;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new re(o,3)),this.setAttribute("normal",new re(a,3)),this.setAttribute("uv",new re(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Mi(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class _e extends Ue{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};const l=this;s=Math.floor(s),r=Math.floor(r);const h=[],f=[],u=[],d=[];let g=0;const _=[],p=n/2;let m=0;M(),o===!1&&(t>0&&y(!0),e>0&&y(!1)),this.setIndex(h),this.setAttribute("position",new re(f,3)),this.setAttribute("normal",new re(u,3)),this.setAttribute("uv",new re(d,2));function M(){const v=new U,E=new U;let x=0;const w=(e-t)/n;for(let A=0;A<=r;A++){const S=[],b=A/r,T=b*(e-t)+t;for(let I=0;I<=s;I++){const F=I/s,k=F*c+a,q=Math.sin(k),G=Math.cos(k);E.x=T*q,E.y=-b*n+p,E.z=T*G,f.push(E.x,E.y,E.z),v.set(q,w,G).normalize(),u.push(v.x,v.y,v.z),d.push(F,1-b),S.push(g++)}_.push(S)}for(let A=0;A<s;A++)for(let S=0;S<r;S++){const b=_[S][A],T=_[S+1][A],I=_[S+1][A+1],F=_[S][A+1];(t>0||S!==0)&&(h.push(b,T,F),x+=3),(e>0||S!==r-1)&&(h.push(T,I,F),x+=3)}l.addGroup(m,x,0),m+=x}function y(v){const E=g,x=new Zt,w=new U;let A=0;const S=v===!0?t:e,b=v===!0?1:-1;for(let I=1;I<=s;I++)f.push(0,p*b,0),u.push(0,b,0),d.push(.5,.5),g++;const T=g;for(let I=0;I<=s;I++){const k=I/s*c+a,q=Math.cos(k),G=Math.sin(k);w.x=S*G,w.y=p*b,w.z=S*q,f.push(w.x,w.y,w.z),u.push(0,b,0),x.x=q*.5+.5,x.y=G*.5*b+.5,d.push(x.x,x.y),g++}for(let I=0;I<s;I++){const F=E+I,k=T+I;v===!0?h.push(k,k+1,F):h.push(k+1,k,F),A+=3}l.addGroup(m,A,v===!0?1:2),m+=A}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new _e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Be extends _e{constructor(t=1,e=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new Be(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class qr extends Ue{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};const r=[],o=[];a(s),l(n),h(),this.setAttribute("position",new re(r,3)),this.setAttribute("normal",new re(r.slice(),3)),this.setAttribute("uv",new re(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(M){const y=new U,v=new U,E=new U;for(let x=0;x<e.length;x+=3)d(e[x+0],y),d(e[x+1],v),d(e[x+2],E),c(y,v,E,M)}function c(M,y,v,E){const x=E+1,w=[];for(let A=0;A<=x;A++){w[A]=[];const S=M.clone().lerp(v,A/x),b=y.clone().lerp(v,A/x),T=x-A;for(let I=0;I<=T;I++)I===0&&A===x?w[A][I]=S:w[A][I]=S.clone().lerp(b,I/T)}for(let A=0;A<x;A++)for(let S=0;S<2*(x-A)-1;S++){const b=Math.floor(S/2);S%2===0?(u(w[A][b+1]),u(w[A+1][b]),u(w[A][b])):(u(w[A][b+1]),u(w[A+1][b+1]),u(w[A+1][b]))}}function l(M){const y=new U;for(let v=0;v<r.length;v+=3)y.x=r[v+0],y.y=r[v+1],y.z=r[v+2],y.normalize().multiplyScalar(M),r[v+0]=y.x,r[v+1]=y.y,r[v+2]=y.z}function h(){const M=new U;for(let y=0;y<r.length;y+=3){M.x=r[y+0],M.y=r[y+1],M.z=r[y+2];const v=p(M)/2/Math.PI+.5,E=m(M)/Math.PI+.5;o.push(v,1-E)}g(),f()}function f(){for(let M=0;M<o.length;M+=6){const y=o[M+0],v=o[M+2],E=o[M+4],x=Math.max(y,v,E),w=Math.min(y,v,E);x>.9&&w<.1&&(y<.2&&(o[M+0]+=1),v<.2&&(o[M+2]+=1),E<.2&&(o[M+4]+=1))}}function u(M){r.push(M.x,M.y,M.z)}function d(M,y){const v=M*3;y.x=t[v+0],y.y=t[v+1],y.z=t[v+2]}function g(){const M=new U,y=new U,v=new U,E=new U,x=new Zt,w=new Zt,A=new Zt;for(let S=0,b=0;S<r.length;S+=9,b+=6){M.set(r[S+0],r[S+1],r[S+2]),y.set(r[S+3],r[S+4],r[S+5]),v.set(r[S+6],r[S+7],r[S+8]),x.set(o[b+0],o[b+1]),w.set(o[b+2],o[b+3]),A.set(o[b+4],o[b+5]),E.copy(M).add(y).add(v).divideScalar(3);const T=p(E);_(x,b+0,M,T),_(w,b+2,y,T),_(A,b+4,v,T)}}function _(M,y,v,E){E<0&&M.x===1&&(o[y]=M.x-1),v.x===0&&v.z===0&&(o[y]=E/2/Math.PI+.5)}function p(M){return Math.atan2(M.z,-M.x)}function m(M){return Math.atan2(-M.y,Math.sqrt(M.x*M.x+M.z*M.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new qr(t.vertices,t.indices,t.radius,t.details)}}class hs extends qr{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,s=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,o,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new hs(t.radius,t.detail)}}class mn extends qr{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new mn(t.radius,t.detail)}}class Rn extends qr{constructor(t=1,e=0){const n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Rn(t.radius,t.detail)}}class ih extends Ue{constructor(t=.5,e=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);const a=[],c=[],l=[],h=[];let f=t;const u=(e-t)/s,d=new U,g=new Zt;for(let _=0;_<=s;_++){for(let p=0;p<=n;p++){const m=r+p/n*o;d.x=f*Math.cos(m),d.y=f*Math.sin(m),c.push(d.x,d.y,d.z),l.push(0,0,1),g.x=(d.x/e+1)/2,g.y=(d.y/e+1)/2,h.push(g.x,g.y)}f+=u}for(let _=0;_<s;_++){const p=_*(n+1);for(let m=0;m<n;m++){const M=m+p,y=M,v=M+n+1,E=M+n+2,x=M+1;a.push(y,v,x),a.push(v,E,x)}}this.setIndex(a),this.setAttribute("position",new re(c,3)),this.setAttribute("normal",new re(l,3)),this.setAttribute("uv",new re(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ih(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class yi extends Ue{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const c=Math.min(o+a,Math.PI);let l=0;const h=[],f=new U,u=new U,d=[],g=[],_=[],p=[];for(let m=0;m<=n;m++){const M=[],y=m/n;let v=0;m===0&&o===0?v=.5/e:m===n&&c===Math.PI&&(v=-.5/e);for(let E=0;E<=e;E++){const x=E/e;f.x=-t*Math.cos(s+x*r)*Math.sin(o+y*a),f.y=t*Math.cos(o+y*a),f.z=t*Math.sin(s+x*r)*Math.sin(o+y*a),g.push(f.x,f.y,f.z),u.copy(f).normalize(),_.push(u.x,u.y,u.z),p.push(x+v,1-y),M.push(l++)}h.push(M)}for(let m=0;m<n;m++)for(let M=0;M<e;M++){const y=h[m][M+1],v=h[m][M],E=h[m+1][M],x=h[m+1][M+1];(m!==0||o>0)&&d.push(y,v,x),(m!==n-1||c<Math.PI)&&d.push(v,E,x)}this.setIndex(d),this.setAttribute("position",new re(g,3)),this.setAttribute("normal",new re(_,3)),this.setAttribute("uv",new re(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new yi(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class an extends Ue{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);const o=[],a=[],c=[],l=[],h=new U,f=new U,u=new U;for(let d=0;d<=n;d++)for(let g=0;g<=s;g++){const _=g/s*r,p=d/n*Math.PI*2;f.x=(t+e*Math.cos(p))*Math.cos(_),f.y=(t+e*Math.cos(p))*Math.sin(_),f.z=e*Math.sin(p),a.push(f.x,f.y,f.z),h.x=t*Math.cos(_),h.y=t*Math.sin(_),u.subVectors(f,h).normalize(),c.push(u.x,u.y,u.z),l.push(g/s),l.push(d/n)}for(let d=1;d<=n;d++)for(let g=1;g<=s;g++){const _=(s+1)*d+g-1,p=(s+1)*(d-1)+g-1,m=(s+1)*(d-1)+g,M=(s+1)*d+g;o.push(_,p,M),o.push(p,m,M)}this.setIndex(o),this.setAttribute("position",new re(a,3)),this.setAttribute("normal",new re(c,3)),this.setAttribute("uv",new re(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new an(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class cx extends tn{static get type(){return"RawShaderMaterial"}constructor(t){super(t),this.isRawShaderMaterial=!0}}class ee extends hr{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new H(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new H(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ef,this.normalScale=new Zt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Pn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Yf extends ee{static get type(){return"MeshPhysicalMaterial"}constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Zt(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return nn(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new H(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new H(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new H(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}}class sh extends qe{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new H(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class lx extends sh{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(qe.DEFAULT_UP),this.updateMatrix(),this.groundColor=new H(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const uc=new ce,Pu=new U,Iu=new U;class qf{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Zt(512,512),this.map=null,this.mapPass=null,this.matrix=new ce,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Jl,this._frameExtents=new Zt(1,1),this._viewportCount=1,this._viewports=[new ye(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;Pu.setFromMatrixPosition(t.matrixWorld),e.position.copy(Pu),Iu.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Iu),e.updateMatrixWorld(),uc.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(uc),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(uc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const Lu=new ce,br=new U,dc=new U;class hx extends qf{constructor(){super(new Tn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Zt(4,2),this._viewportCount=6,this._viewports=[new ye(2,1,1,1),new ye(0,1,1,1),new ye(3,1,1,1),new ye(1,1,1,1),new ye(3,0,1,1),new ye(1,0,1,1)],this._cubeDirections=[new U(1,0,0),new U(-1,0,0),new U(0,0,1),new U(0,0,-1),new U(0,1,0),new U(0,-1,0)],this._cubeUps=[new U(0,1,0),new U(0,1,0),new U(0,1,0),new U(0,1,0),new U(0,0,1),new U(0,0,-1)]}updateMatrices(t,e=0){const n=this.camera,s=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),br.setFromMatrixPosition(t.matrixWorld),n.position.copy(br),dc.copy(n.position),dc.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(dc),n.updateMatrixWorld(),s.makeTranslation(-br.x,-br.y,-br.z),Lu.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Lu)}}class fs extends sh{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new hx}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class ux extends qf{constructor(){super(new Ql(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class dx extends sh{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(qe.DEFAULT_UP),this.updateMatrix(),this.target=new qe,this.shadow=new ux}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class fx extends Ue{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){const t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}}class px{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=Du(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const e=Du();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}}function Du(){return performance.now()}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Vl}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Vl);const $f={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};class dr{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const mx=new Ql(-1,1,1,-1,0,1);class gx extends Ue{constructor(){super(),this.setAttribute("position",new re([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new re([0,2,0,0,2,0],2))}}const _x=new gx;class rh{constructor(t){this._mesh=new Dt(_x,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,mx)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}}class vx extends dr{constructor(t,e){super(),this.textureID=e!==void 0?e:"tDiffuse",t instanceof tn?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=Gr.clone(t.uniforms),this.material=new tn({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this.fsQuad=new rh(this.material)}render(t,e,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this.fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}class Uu extends dr{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,n){const s=t.getContext(),r=t.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,o,4294967295),r.buffers.stencil.setClear(a),r.buffers.stencil.setLocked(!0),t.setRenderTarget(n),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}}class xx extends dr{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}}class Mx{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){const n=t.getSize(new Zt);this._width=n.width,this._height=n.height,e=new qn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:mi}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new vx($f),this.copyPass.material.blending=pi,this.clock=new px}swapBuffers(){const t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){const e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){t===void 0&&(t=this.clock.getDelta());const e=this.renderer.getRenderTarget();let n=!1;for(let s=0,r=this.passes.length;s<r;s++){const o=this.passes[s];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),o.render(this.renderer,this.writeBuffer,this.readBuffer,t,n),o.needsSwap){if(n){const a=this.renderer.getContext(),c=this.renderer.state.buffers.stencil;c.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),c.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}Uu!==void 0&&(o instanceof Uu?n=!0:o instanceof xx&&(n=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){const e=this.renderer.getSize(new Zt);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;const n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,s)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class yx extends dr{constructor(t,e,n=null,s=null,r=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new H}render(t,e,n){const s=t.autoClear;t.autoClear=!1;let r,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(r=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),t.autoClear=s}}const wx={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new H(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};class sr extends dr{constructor(t,e,n,s){super(),this.strength=e!==void 0?e:1,this.radius=n,this.threshold=s,this.resolution=t!==void 0?new Zt(t.x,t.y):new Zt(256,256),this.clearColor=new H(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new qn(r,o,{type:mi}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let f=0;f<this.nMips;f++){const u=new qn(r,o,{type:mi});u.texture.name="UnrealBloomPass.h"+f,u.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(u);const d=new qn(r,o,{type:mi});d.texture.name="UnrealBloomPass.v"+f,d.texture.generateMipmaps=!1,this.renderTargetsVertical.push(d),r=Math.round(r/2),o=Math.round(o/2)}const a=wx;this.highPassUniforms=Gr.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new tn({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];const c=[3,5,7,9,11];r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let f=0;f<this.nMips;f++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(c[f])),this.separableBlurMaterials[f].uniforms.invSize.value=new Zt(1/r,1/o),r=Math.round(r/2),o=Math.round(o/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;const l=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=l,this.bloomTintColors=[new U(1,1,1),new U(1,1,1),new U(1,1,1),new U(1,1,1),new U(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;const h=$f;this.copyUniforms=Gr.clone(h.uniforms),this.blendMaterial=new tn({uniforms:this.copyUniforms,vertexShader:h.vertexShader,fragmentShader:h.fragmentShader,blending:on,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new H,this.oldClearAlpha=1,this.basic=new Fe,this.fsQuad=new rh(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(t,e){let n=Math.round(t/2),s=Math.round(e/2);this.renderTargetBright.setSize(n,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,s),this.renderTargetsVertical[r].setSize(n,s),this.separableBlurMaterials[r].uniforms.invSize.value=new Zt(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(t,e,n,s,r){t.getClearColor(this._oldClearColor),this.oldClearAlpha=t.getClearAlpha();const o=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),r&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=n.texture,t.setRenderTarget(null),t.clear(),this.fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this.fsQuad.render(t);let a=this.renderTargetBright;for(let c=0;c<this.nMips;c++)this.fsQuad.material=this.separableBlurMaterials[c],this.separableBlurMaterials[c].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[c].uniforms.direction.value=sr.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[c]),t.clear(),this.fsQuad.render(t),this.separableBlurMaterials[c].uniforms.colorTexture.value=this.renderTargetsHorizontal[c].texture,this.separableBlurMaterials[c].uniforms.direction.value=sr.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[c]),t.clear(),this.fsQuad.render(t),a=this.renderTargetsVertical[c];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this.fsQuad.render(t),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(n),this.fsQuad.render(t)),t.setClearColor(this._oldClearColor,this.oldClearAlpha),t.autoClear=o}getSeperableBlurMaterial(t){const e=[];for(let n=0;n<t;n++)e.push(.39894*Math.exp(-.5*n*n/(t*t))/t);return new tn({defines:{KERNEL_RADIUS:t},uniforms:{colorTexture:{value:null},invSize:{value:new Zt(.5,.5)},direction:{value:new Zt(.5,.5)},gaussianCoefficients:{value:e}},vertexShader:`varying vec2 vUv;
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
				}`})}getCompositeMaterial(t){return new tn({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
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
				}`})}}sr.BlurDirectionX=new Zt(1,0);sr.BlurDirectionY=new Zt(0,1);const Sx={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};class bx extends dr{constructor(){super();const t=Sx;this.uniforms=Gr.clone(t.uniforms),this.material=new cx({name:t.name,uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader}),this.fsQuad=new rh(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},he.getTransfer(this._outputColorSpace)===Me&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===hf?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===uf?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===df?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Wl?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===ff?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===pf&&(this.material.defines.NEUTRAL_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}function Ex(i){const t=new ex({canvas:i,antialias:!0,powerPreference:"high-performance"});return t.setPixelRatio(Math.min(window.devicePixelRatio,2)),t.shadowMap.enabled=!0,t.shadowMap.type=cf,t.outputColorSpace=wn,t.toneMapping=Wl,t.toneMappingExposure=1.08,t}function Tx(i,t,e){const n=i.getSize(new Zt),s=Math.max(1,n.x),r=Math.max(1,n.y),o=new Mx(i);o.setPixelRatio(i.getPixelRatio()),o.setSize(s,r);const a=new yx(t,e);o.addPass(a);const c=new sr(new Zt(Math.max(1,Math.floor(s*.5)),Math.max(1,Math.floor(r*.5))),.23,.28,.84);o.addPass(c);const l=new bx;return o.addPass(l),{render:()=>o.render(),setSize:(h,f)=>{o.setPixelRatio(i.getPixelRatio()),o.setSize(h,f),c.resolution.set(Math.max(1,Math.floor(h*.5)),Math.max(1,Math.floor(f*.5)))},dispose:()=>o.dispose()}}class Ax extends Wf{constructor(){super();const t=new Qt;t.deleteAttribute("uv");const e=new ee({side:fn}),n=new ee,s=new fs(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);const r=new Dt(t,e);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);const o=new Dt(t,n);o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),this.add(o);const a=new Dt(t,n);a.position.set(-5.607,-.754,-.758),a.rotation.set(0,.994,0),a.scale.set(1.97,1.534,3.955),this.add(a);const c=new Dt(t,n);c.position.set(6.167,.857,7.803),c.rotation.set(0,.561,0),c.scale.set(3.927,6.285,3.687),this.add(c);const l=new Dt(t,n);l.position.set(-2.017,.018,6.124),l.rotation.set(0,.333,0),l.scale.set(2.002,4.566,2.064),this.add(l);const h=new Dt(t,n);h.position.set(2.291,-.756,-2.621),h.rotation.set(0,-.286,0),h.scale.set(1.546,1.552,1.496),this.add(h);const f=new Dt(t,n);f.position.set(-2.193,-.369,-5.547),f.rotation.set(0,.516,0),f.scale.set(3.875,3.487,2.986),this.add(f);const u=new Dt(t,Ns(50));u.position.set(-16.116,14.37,8.208),u.scale.set(.1,2.428,2.739),this.add(u);const d=new Dt(t,Ns(50));d.position.set(-16.109,18.021,-8.207),d.scale.set(.1,2.425,2.751),this.add(d);const g=new Dt(t,Ns(17));g.position.set(14.904,12.198,-1.832),g.scale.set(.15,4.265,6.331),this.add(g);const _=new Dt(t,Ns(43));_.position.set(-.462,8.89,14.52),_.scale.set(4.38,5.441,.088),this.add(_);const p=new Dt(t,Ns(20));p.position.set(3.235,11.486,-12.541),p.scale.set(2.5,2,.1),this.add(p);const m=new Dt(t,Ns(100));m.position.set(0,20,0),m.scale.set(1,.1,1),this.add(m)}dispose(){const t=new Set;this.traverse(e=>{e.isMesh&&(t.add(e.geometry),t.add(e.material))});for(const e of t)e.dispose()}}function Ns(i){const t=new Fe;return t.color.setScalar(i),t}function Cx(i,t,e=.35){const n=new Sl(i),s=n.fromScene(new Ax,.04).texture;return t.environment=s,t.environmentIntensity=e,n.dispose(),{texture:s}}function Rx(){let i=1337;return()=>((i=i*16807%2147483647)-1)/2147483646}function la(i=256,t=40,e=4){const n=document.createElement("canvas");n.width=i,n.height=i;const s=n.getContext("2d"),r=Rx(),o=s.createImageData(i,i);for(let c=0;c<o.data.length;c+=4){const l=128+(r()-.5)*t;o.data[c]=l,o.data[c+1]=l,o.data[c+2]=l,o.data[c+3]=255}s.putImageData(o,0,0);const a=new wa(n);return a.wrapS=zr,a.wrapT=zr,a.repeat.set(e,e),a.colorSpace=wn,a}function Px(i){return new Yf({color:i,roughness:.15,metalness:.1,clearcoat:1,clearcoatRoughness:.08,iridescence:.85,iridescenceIOR:1.3,envMapIntensity:1.2})}function pe(i,t=!1){const e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,c=new Ue;let l=0;for(let h=0;h<i.length;++h){const f=i[h];let u=0;if(e!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const d in f.attributes){if(!n.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(f.attributes[d]),u++}if(u!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const d in f.morphAttributes){if(!s.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[d]===void 0&&(o[d]=[]),o[d].push(f.morphAttributes[d])}if(t){let d;if(e)d=f.index.count;else if(f.attributes.position!==void 0)d=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,d,h),l+=d}}if(e){let h=0;const f=[];for(let u=0;u<i.length;++u){const d=i[u].index;for(let g=0;g<d.count;++g)f.push(d.getX(g)+h);h+=i[u].attributes.position.count}c.setIndex(f)}for(const h in r){const f=Nu(r[h]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,f)}for(const h in o){const f=o[h][0].length;if(f===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let u=0;u<f;++u){const d=[];for(let _=0;_<o[h].length;++_)d.push(o[h][_][u]);const g=Nu(d);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(g)}}return c}function Nu(i){let t,e,n,s=-1,r=0;for(let l=0;l<i.length;++l){const h=i[l];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}const o=new t(r),a=new De(o,e,n);let c=0;for(let l=0;l<i.length;++l){const h=i[l];if(h.isInterleavedBufferAttribute){const f=c/e;for(let u=0,d=h.count;u<d;u++)for(let g=0;g<e;g++){const _=h.getComponent(u,g);a.setComponent(u+f,g,_)}}else o.set(h.array,c);c+=h.count*e}return s!==void 0&&(a.gpuType=s),a}const ps=Math.PI*2,fc=i=>Math.min(1,Math.max(0,i));function fr(i){const t=i.width,e=i.height;return[{x:t+3.8,z:e*.3,r:2.6,kind:"gate"},{x:3.4,z:e+3.9,r:2.6,kind:"camp"},{x:t+4.8,z:-2.8,r:2.4,kind:"stones"}]}function Ix(i,t,e,n=0){for(const s of i)if(Math.hypot(t-s.x,e-s.z)<s.r+n)return!0;return!1}const Lx=new H(8093834),Dx=new H(11186103),Ux=new H(5800012),Nx=new H(4160060),Fx=new H(3107381),pc=new H(5913378),Fu=new H(7753774),Bx=new H(11569754),Ox=new H(9071170),bo=new H;function _i(i,t,e,n,s=1){bo.lerpColors(Lx,Dx,fc(t/n)),bo.multiplyScalar(.9+en(i*4,t*4,e*4)*.2);const r=(fc(1-t/.55)*.6+(en(i*3,t*4,e*3)>.8?.4:0))*s;return bo.lerp(Ux,fc(r)*.8),bo}function Dr(i,t,e,n,s,r){const o=new _e(s*.86,s,n,8,3),a=o.attributes.position;if(r)for(let l=0;l<a.count;l++){const h=a.getY(l);if(h>n*.1){const f=en(a.getX(l),h,a.getZ(l));a.setY(l,h-f*.3*n),a.setX(l,a.getX(l)*(.9+f*.2)),a.setZ(l,a.getZ(l)*(.9+f*.2))}}o.translate(t,n/2,e),i.parts.push(xt(o,(l,h,f)=>_i(l,h,f,n),.09));const c=new Qt(s*2.5,.1,s*2.5);if(c.translate(t,.05,e),i.parts.push(xt(c,(l,h,f)=>_i(l,h,f,n),.08)),!r){const l=new Qt(s*2.4,.1,s*2.4);l.translate(t,n+.05,e),i.parts.push(xt(l,(h,f,u)=>_i(h,f,u,n+.2,.4),.08))}}function ei(i,t,e,n,s,r,o,a,c=2.2,l=1){const h=new Qt(s,r,o);h.rotateY(a),h.translate(t,e,n),i.parts.push(xt(h,(f,u,d)=>_i(f,u,d,c,l),.09))}function El(i,t,e,n,s,r,o){for(let a=0;a<s;a++){const c=new mn(.06+o()*.07,0);c.scale(1.2,1,1),c.translate(t+(o()-.5)*r,e+(o()-.5)*r*1.6,n+(o()-.5)*r),i.parts.push(xt(c,()=>o()<.5?Nx:Fx,.1))}}function oh(i,t,e,n){for(let s=0;s<e;s++){const r=t()*ps,o=Math.sqrt(t())*n,a=.18+t()*.14,c=new _e(a,a,.04,6);c.rotateY(t()*ps),c.translate(Math.cos(r)*o,.02,Math.sin(r)*o),i.parts.push(xt(c,(l,h,f)=>_i(l,h+.1,f,.6,1.4),.1))}}function ah(i,t,e,n){for(let s=0;s<e;s++){const r=t()*ps,o=Math.sqrt(t())*n,a=rr(.3+t()*.45,t);a.translate(Math.cos(r)*o,.02,Math.sin(r)*o),i.parts.push(a)}}function zx(i,t,e,n,s){const r=(s()-.5)*.25,o=new Qt(.4,.5,.1);o.translate(0,.25,0);const a=new _e(.2,.2,.1,10,1,!1,0,Math.PI);a.rotateX(Math.PI/2),a.translate(0,.5,0);for(const h of[o,a])h.rotateZ(r),h.rotateY(n),h.translate(t,0,e),i.parts.push(xt(h,(f,u,d)=>_i(f,u,d,.7),.1));const c=new H(2895928);for(let h=0;h<3;h++){const f=new Qt(.2-h*.04,.02,.012);f.translate(0,.42-h*.07,.055),f.rotateZ(r),f.rotateY(n),f.translate(t,0,e),i.parts.push(xt(f,()=>c))}const l=new Qt(.02,.2,.012);l.translate(0,.32,.055),l.rotateZ(r),l.rotateY(n),l.translate(t,0,e),i.parts.push(xt(l,()=>c))}function kx(i,t,e,n,s){let r=0;for(let o=0;o<3;o++){const a=.45+s()*.4,c=new _e(.2,.2,a,8);c.rotateZ(Math.PI/2),c.translate(r+a/2,.2,(s()-.5)*.12),c.rotateY(n),c.translate(t,0,e),i.parts.push(xt(c,(l,h,f)=>_i(l,h,f,.5,1.3),.09)),r+=a+.05+s()*.15}}function Gx(i){const t={parts:[],extra:[]},e=5,n=3;for(const s of[-1,1]){const r=s<0?e:n;for(let o=0;o<r;o++)ei(t,s*.95+(i()-.5)*.04,.19+o*.38,(i()-.5)*.04,.52,.38,.52,(i()-.5)*.1,2.4)}for(let s=0;s<6;s++){const r=Math.PI-s*.17*Math.PI,o=new Qt(.34,.3,.52);o.rotateZ(r-Math.PI/2),o.translate(Math.cos(r)*.95,1.9+Math.sin(r)*.95,0),t.parts.push(xt(o,(a,c,l)=>_i(a,c,l,3,.5),.09))}ei(t,.3,.15,.9,.34,.3,.5,.7,1),ei(t,-.4,.15,1.1,.34,.3,.5,-.4,1),ei(t,1.3,.2,.6,.52,.38,.52,.9,1),El(t,-.95,1.1,.2,9,.3,i),El(t,-.7,2.4,.1,5,.5,i),Dr(t,-2.2,-.2,1.7,.22,!1),Dr(t,2.1,.1,1.1,.22,!0),Dr(t,-1.9,1.7,.6,.22,!0),kx(t,.8,-1.1,.4,i);for(let s=0;s<4;s++)zx(t,-1.6+s*.75+(i()-.5)*.2,2.2+(i()-.5)*.3,(i()-.5)*.4,i);return oh(t,i,16,2.1),ah(t,i,7,2.3),t}function Hx(i){const t={parts:[],extra:[]};for(let h=0;h<9;h++){const f=h/9*ps,u=rr(.3,i);u.translate(Math.cos(f)*.34,.02,Math.sin(f)*.34),t.parts.push(u)}for(let h=0;h<3;h++){const f=new _e(.045,.05,.5,6);f.rotateZ(Math.PI/2-.25),f.rotateY(h/3*ps+.4),f.translate(0,.07,0),t.parts.push(xt(f,()=>h%2?pc:Fu,.1))}const e=new Mi(.3,10);e.rotateX(-Math.PI/2),e.translate(0,.012,0),t.parts.push(xt(e,()=>new H(1907482)));const n=new Be(.62,.8,4);n.rotateY(Math.PI/4),n.scale(1,1,1.35),n.translate(-1.5,.4,-.5),t.parts.push(xt(n,(h,f)=>f>.7?Ox:Bx,.1));const s=new Qt(.28,.5,.02);s.translate(-1.5,.27,.12),t.parts.push(xt(s,()=>new H(1907224)));for(const h of[-1,1]){const f=new _e(.012,.012,.22,4);f.translate(-1.5+h*.65,.11,.55),t.parts.push(xt(f,()=>pc))}for(const[h,f,u]of[[.8,.5,.5],[-.3,.9,-.3]]){const d=new _e(.1,.1,.55,7);d.rotateZ(Math.PI/2),d.rotateY(u),d.translate(h,.1,f),t.parts.push(xt(d,()=>Fu,.1))}ei(t,1.5,.15,-.6,.34,.3,.34,.3,1,0),ei(t,1.85,.12,-.35,.26,.24,.26,-.2,1,0);const r=new _e(.13,.13,.34,9);r.translate(1.45,.17,-1),t.parts.push(xt(r,(h,f)=>Math.abs(f-.17)>.12?new H(3816e3):pc,.08));for(let h=0;h<3;h++)ei(t,.2+h*.5,.18+(h===1?.36:0),-2,.5,.36,.5,(i()-.5)*.15,1.2);Dr(t,-2.5,1.4,1.2,.2,!0),Dr(t,2.4,1,.6,.2,!0),oh(t,i,12,2),ah(t,i,6,2.3);const o=(h,f)=>new Fe({color:h,transparent:!0,opacity:f,blending:on,depthWrite:!1}),a=new Dt(new Be(.1,.34,6),o(16743199,.85));a.position.y=.22;const c=new Dt(new Be(.055,.22,5),o(16766814,.95));c.position.y=.17;const l=new fs(16747066,1.4,3.4,1.6);return l.position.set(0,.45,0),t.extra.push(a,c,l),t.camp={x:0,z:0,flames:[a,c],light:l},t}function Vx(i){const t={parts:[],extra:[]};for(let s=0;s<6;s++){const r=s/6*ps+.3,o=1.05+i()*.65,a=new _e(.13,.22,o,4);a.rotateY(i()*ps),a.rotateZ((i()-.5)*.12),a.translate(Math.cos(r)*1.35,o/2,Math.sin(r)*1.35),t.parts.push(xt(a,(c,l,h)=>_i(c,l,h,1.7),.1)),El(t,Math.cos(r)*1.35,.35,Math.sin(r)*1.35,2,.2,i)}ei(t,0,.13,0,.8,.26,.8,.2,1,.6),ei(t,0,.32,0,.55,.12,.55,-.1,1,.3),ei(t,2,.25,.9,.9,.2,.34,.7,1),oh(t,i,10,1.9),ah(t,i,5,2.2);const e=new Dt(new Rn(.1,0),new ee({color:10217471,emissive:3718648,emissiveIntensity:2.2,roughness:.2}));e.scale.set(.8,1.4,.8),e.position.set(0,.62,0);const n=new fs(6015231,.9,3.2,1.6);return n.position.set(0,.7,0),t.extra.push(e,n),t}function Wx(i,t){const e=new Ye,n=[],s=[],r=i.width,o=i.height,a=(()=>{let c=1357;return()=>((c=c*16807%2147483647)-1)/2147483646})();for(const c of fr(i)){const l=c.kind==="gate"?Gx(a):c.kind==="camp"?Hx(a):Vx(a),h=t(c.x,c.z),f=Math.atan2(r/2-c.x,o/2-c.z),u=new ce().makeRotationY(f).setPosition(c.x,h,c.z);for(const g of l.parts)g.applyMatrix4(u);const d=new Dt(pe(l.parts,!1),new ee({vertexColors:!0,roughness:.92}));d.castShadow=!0,d.receiveShadow=!0,e.add(d);for(const g of l.extra)g.position.applyMatrix4(u),g.isMesh&&(g.rotation.y+=f,g.material instanceof ee&&s.push(g)),e.add(g);l.camp&&n.push({x:c.x,y:h,z:c.z,flames:l.camp.flames,light:l.camp.light})}return{group:e,campfires:n,runes:s}}const We=Math.PI*2;function Xx(i=701){let t=i;return()=>((t=t*16807%2147483647)-1)/2147483646}function en(i,t,e){let n=Math.imul(Math.round(i*128)|0,374761393)^Math.imul(Math.round(t*128)|0,668265263)^Math.imul(Math.round(e*128)|0,1274126177);return n=Math.imul(n^n>>>13,1274126177),n^=n>>>16,(n>>>0)/4294967295}const Bn=i=>Math.min(1,Math.max(0,i));function xt(i,t,e=0){const n=i.index?i.toNonIndexed():i.clone();n.deleteAttribute("uv"),n.computeVertexNormals();const s=n.attributes.position,r=new Float32Array(s.count*3);for(let o=0;o<s.count;o++){const a=t(s.getX(o),s.getY(o),s.getZ(o));r[o*3+0]=a.r,r[o*3+1]=a.g,r[o*3+2]=a.b}if(e>0)for(let o=0;o+2<s.count;o+=3){const a=(s.getX(o)+s.getX(o+1)+s.getX(o+2))/3,c=(s.getY(o)+s.getY(o+1)+s.getY(o+2))/3,l=(s.getZ(o)+s.getZ(o+1)+s.getZ(o+2))/3,h=1+(en(a,c,l)-.5)*2*e;for(let f=0;f<3;f++)r[(o+f)*3+0]*=h,r[(o+f)*3+1]*=h,r[(o+f)*3+2]*=h}return n.setAttribute("color",new De(r,3)),n}function Bu(i,t,e){const n=i.attributes.position.array;let s=-1/0;for(let r=0;r+8<n.length;r+=9){const o=n[r],a=n[r+1],c=n[r+2],l=n[r+3],h=n[r+4],f=n[r+5],u=n[r+6],d=n[r+7],g=n[r+8],_=(f-g)*(o-u)+(u-l)*(c-g);if(Math.abs(_)<1e-9)continue;const p=((f-g)*(t-u)+(u-l)*(e-g))/_,m=((g-c)*(t-u)+(o-u)*(e-g))/_,M=1-p-m;p<0||m<0||M<0||(s=Math.max(s,p*a+m*h+M*d))}return s}const Yx=new H(3818584),Tl=new H(6714508),qx=new H(8226972),Zf=new H(5075014),$x=new H(5999687),Zx=new H(13623541),jx=new H(16317180);function mc(i,t,e,n,s=5){const r=new Be(i,t,e,s),o=r.attributes.position,a=n()*We,c=n()*We,l=.1+n()*.08,h=.06+n()*.05,f=n()*50;for(let d=0;d<o.count;d++){const g=o.getX(d),_=o.getY(d),p=o.getZ(d),m=Bn((_+t*.5)/t),M=Math.atan2(p,g),y=Math.sin(m*(Math.PI*.5))*t,v=1+Math.sin(m*Math.PI)*.22,E=1+l*Math.sin(M*2+a)+h*Math.sin(M*4+c),x=.95+en(g+f,_,p)*.1,w=v*E*x;o.setX(d,g*w),o.setZ(d,p*w),o.setY(d,y+(m>.05?(en(g,_+f,p)-.5)*t*.05:0))}const u=new H;return xt(r,(d,g,_)=>{const p=Bn(g/Math.max(.1,t)),m=en(d*.6,g*.8,_*.6);return u.lerpColors($x,Zf,Bn(p*1.15)),p>.42&&m>.62&&u.lerp(Tl,Bn((m-.62)*2.2)*.55),u},.07)}function qo(i,t,e,n,s=2.05,r=6){const o=new Be(i,t,e,r),a=o.attributes.position,c=n()*We,l=n()*We,h=n()*We,f=.14+n()*.1,u=.08+n()*.08,d=n()*We,g=n()*50;for(let p=0;p<a.count;p++){const m=a.getX(p),M=a.getY(p),y=a.getZ(p),v=(M+t*.5)/t;if(v<.96){const E=Math.atan2(y,m),x=1+f*Math.sin(E*3+c)+u*Math.sin(E*5+l)+.05*Math.sin(E*8+h),w=v*5,A=1+(w-Math.floor(w)-.5)*.09,S=.93+en(m+g,M,y)*.14,b=x*A*S;a.setX(p,m*b),a.setZ(p,y*b),v>.04&&a.setY(p,M+(en(m,M+g,y)-.5)*t*.035)}}o.translate(0,t*.5,0);const _=new H;return xt(o,(p,m,M)=>{const y=Math.atan2(M,p),v=s+Math.sin(y*3+d)*.25*(t/4.5),E=Math.min(v,t*.68),x=m/t;if(m<E)_.lerpColors(Yx,Tl,Math.max(0,m/Math.max(.1,E)));else if(m<v)_.lerpColors(Tl,qx,Bn((m-E)/Math.max(.2,t-E)));else{const w=Math.min(1,(m-v)/(.65*(t/4.5)));return _.lerpColors(Zx,jx,w),_}return x<.3&&_.lerp(Zf,(1-x/.3)*.85),_.multiplyScalar(.95+.05*Math.sin(m*11+d)),_},.09)}function Kx(i,t,e,n){const s=new Be(i,t,e,1),r=s.attributes.position;for(let o=0;o<r.count;o++){const a=r.getY(o);if(a<0){const c=1+(en(r.getX(o),a,r.getZ(o))-.5)*2*n;r.setX(o,r.getX(o)*c),r.setZ(o,r.getZ(o)*c),r.setY(o,a+(en(r.getZ(o),a,r.getX(o))-.5)*t*.08)}}return s}function Sa(i,t,e,n=1){const s=new mn(i,t),r=s.attributes.position;for(let o=0;o<r.count;o++){const a=r.getX(o),c=r.getY(o),l=r.getZ(o),h=1+(en(a,c,l)-.5)*2*e;r.setXYZ(o,a*h,c*h*n,l*h)}return s}function ha(i,t){const e=[],n=.88+t()*.25,s=new H(6044968),r=new H(4074012),o=new H,a=new _e(.04*i,.075*i,.36*i,5);a.translate(0,.18*i,0),e.push(xt(a,(u,d)=>o.copy(s).lerp(r,1-Bn(d/(.36*i)))));const c=new Be(.11*i,.09*i,5);c.translate(0,.045*i,0),e.push(xt(c,()=>r));const l=new H(1919537).multiplyScalar(n),h=new H(3963978).multiplyScalar(n),f=[{r:.36,h:.44,y:.4},{r:.29,h:.4,y:.62},{r:.22,h:.36,y:.83},{r:.14,h:.32,y:1.03}];for(const u of f){const d=Kx(u.r*i,u.h*i,7,.16);d.rotateY(t()*Math.PI),d.translate((t()-.5)*.03*i,u.y*i,(t()-.5)*.03*i);const g=(u.y-u.h/2)*i;e.push(xt(d,(_,p)=>o.copy(l).lerp(h,Bn((p-g)/(u.h*i))),.07))}return e}function ch(i,t,e=1){const n=[],s=new H(5914410),r=new H(4402718),o=new H,a=.68*i,c=new _e(.05*i,.105*i,a,6);c.translate(0,a*.5,0),n.push(xt(c,(g,_)=>o.copy(r).lerp(s,Bn(_/(.25*i)))));const l=new Be(.135*i,.1*i,6);l.translate(0,.05*i,0),n.push(xt(l,()=>r));const h=new H().setHSL(.27+t()*.06,.45,.28+t()*.06),f=h.clone().multiplyScalar(.62),u=h.clone().multiplyScalar(1.3),d=5+Math.floor(t()*2);for(let g=0;g<d;g++){const _=g===0,p=(g-1)/Math.max(1,d-1)*We+t()*.45,m=(_?.31:.25+t()*.06)*i,M=Sa(m,e,.14,.84),y=_?.03*i:(.16+t()*.04)*i,v=Math.cos(p)*y,E=Math.sin(p)*y,x=(_?.84:.63+t()*.12)*i;M.translate(v,x,E),n.push(xt(M,(w,A)=>o.copy(f).lerp(u,Bn((A-.42*i)/(.65*i))),.06))}return n}function ba(i,t,e=1){const n=[],s=new H(15328728),r=new H(2828840),o=new H,a=.86*i,c=new _e(.03*i,.058*i,a,6);c.translate(0,a/2,0),n.push(xt(c,(u,d,g)=>{const _=d*11+g*40;return _-Math.floor(_)<.14?r:s}));const l=new H().setHSL(.19+t()*.06,.55,.42+t()*.06),h=l.clone().multiplyScalar(.7),f=l.clone().multiplyScalar(1.25);for(let u=0;u<4;u++){const d=u/4*We+t()*.6,g=(u===3?.18:.21+t()*.05)*i,_=Sa(g,e,.16,1.08),p=u===0||u===3?.03*i:.1*i;_.translate(Math.cos(d)*p,(.65+u*.15)*i,Math.sin(d)*p),n.push(xt(_,(m,M)=>o.copy(h).lerp(f,Bn((M-.5*i)/(.65*i))),.06))}return n}function jf(i,t){const e=[],n=new H().setHSL(.28+t()*.05,.5,.26+t()*.05),s=n.clone().multiplyScalar(.65),r=n.clone().multiplyScalar(1.3),o=new H,a=3;for(let c=0;c<a;c++){const l=c/a*We+t(),h=Sa((.13+t()*.05)*i,1,.16,.8);h.translate(Math.cos(l)*.1*i,.1*i,Math.sin(l)*.1*i),e.push(xt(h,(f,u)=>o.copy(s).lerp(r,Bn(u/(.25*i))),.06))}if(t()<.5){const c=new H(t()<.5?12597547:8141549);for(let l=0;l<5;l++){const h=new mn(.018*i,0),f=t()*We;h.translate(Math.cos(f)*.17*i,(.1+t()*.12)*i,Math.sin(f)*.17*i),e.push(xt(h,()=>c))}}return e}function rr(i,t){const e=Sa(.22*i,1,.22,.72);e.rotateY(t()*Math.PI*2);const n=.85+t()*.3,s=new H(8027784).multiplyScalar(n),r=new H(5666890),o=new H;return xt(e,(a,c)=>o.copy(s).lerp(r,Bn((c/(.22*i)-.1)*.9)*.6),.1)}function Jx(i,t){const e=new Ye,n=i.width,s=i.height,r=Xx(4242),o=fr(i),a=i.waypoints[0],c=i.waypoints[1]??a,l=a%n+.5,h=Math.floor(a/n)+.5,f=c%n+.5,u=Math.floor(c/n)+.5,d=f-l,g=u-h,_=i.waypoints[i.waypoints.length-1],p=_%n+.5,m=Math.floor(_/n)+.5;let M=l,y=h,v=0;Math.abs(d)>=Math.abs(g)?(v=d>=0?Math.PI/2:-Math.PI/2,M=l-Math.sign(d||1)*.25):(v=g>=0?0:Math.PI,y=h-Math.sign(g||1)*.25);const E=[],x=[],w=[],A=(W,et)=>{const rt=W<0?-W:W>n?W-n:0,St=et<0?-et:et>s?et-s:0;return Math.hypot(rt,St)},S=.35,b=(W,et,rt,St=1.32)=>A(W,et)>=rt*St-S,T=(W,et,rt,St=.85)=>{for(const N of o)if(Math.hypot(W-N.x,et-N.z)<N.r+rt+St)return!0;return!1},I=(W,et,rt=0)=>{if(Math.hypot(W-l,et-h)<1.7+rt||Math.hypot(W-p,et-m)<1.5+rt)return!0;if(t){for(const St of t)if(Math.hypot(W-(St+.5),et-0)<1.5+rt)return!0}return!1},F=(W,et,rt,St)=>{if(!b(W,et,rt,1.24)||I(W,et)||T(W,et,rt*1.15,.95))return;const N=mc(rt,St,9,r,5);N.rotateY(r()*We),N.translate(W,-.06,et),E.push(N),x.push({x:W,z:et,r:rt});const Bt=r()*We,Et=W+Math.cos(Bt)*rt*.45,Pt=et+Math.sin(Bt)*rt*.45,wt=rt*.72;if(b(Et,Pt,wt,1.24)&&!I(Et,Pt)&&!T(Et,Pt,wt*1.15,.95)){const Yt=mc(wt,St*.68,7,r,4);Yt.rotateY(r()*We),Yt.translate(Et,-.06,Pt),E.push(Yt)}},k=(W,et,rt,St,N,Bt=!0)=>{if(!b(W,et,rt,1.32)||T(W,et,rt*1.1,.7))return;const Et=-.18,Pt=N!==null?St*N:St+10,wt=qo(rt,St,9,r,Pt,7);wt.rotateY(r()*We),wt.translate(W,Et,et),E.push(wt),w.push({x:W,z:et,r:rt*1.35,height:St,snowLineY:Et+Pt}),Bt&&x.push({x:W,z:et,r:rt});for(let Yt=0;Yt<2;Yt++){const yt=r()*We,P=rt*(.42+r()*.24),C=W+Math.cos(yt)*P,j=et+Math.sin(yt)*P,ct=rt*(.62+r()*.16);if(!b(C,j,ct,1.32)||T(C,j,ct*1.1,.7))continue;const ft=St*(.56+r()*.22),at=N!==null?ft*(N+.06):ft+10,Ot=qo(ct,ft,8,r,at,6);Ot.rotateY(r()*We),Ot.translate(C,Et,j),E.push(Ot),w.push({x:C,z:j,r:ct*1.35,height:ft,snowLineY:Et+at})}};for(let W=-3.8;W<=n-.6;W+=1.5){const et=1.35+r()*.32,rt=1.35+r()*.7,St=-(et*1.18-.25)-r()*.35;F(W+(r()-.5)*.32,St,et,rt)}for(let W=-2.2;W<=s+1.2;W+=1.5){const et=1.35+r()*.32,rt=1.35+r()*.7,St=-(et*1.18-.25)-r()*.35;F(St,W+(r()-.5)*.32,et,rt)}{const W=n+1.15,et=-1.55,rt=1.05,St=1;if(b(W,et,rt,1.2)&&!T(W,et,.35,.15)){const N=mc(rt,St,8,r,4);N.rotateY(r()*We),N.translate(W,-.06,et),E.push(N),x.push({x:W,z:et,r:rt})}}for(let W=-7.5;W<=n+1.5;W+=2.2){const et=2.1+r()*.45,rt=3.7+r()*1.5,St=-3.5-r()*1,N=r()<.28&&rt>4.4;k(W+(r()-.5)*.45,St,et,rt,N?.78+r()*.08:null)}for(let W=-4.8;W<=s+1.5;W+=2.2){const et=2.1+r()*.45,rt=3.7+r()*1.5,St=-3.5-r()*1,N=r()<.28&&rt>4.4;k(St,W+(r()-.5)*.45,et,rt,N?.78+r()*.08:null)}for(let W=-12.5;W<=n+3.5;W+=3.1){const et=3.2+r()*.8,rt=6.8+r()*2.5,St=-7.4-r()*2.3;k(W+(r()-.5)*.65,St,et,rt,.52,!1)}for(let W=-9;W<=s+3;W+=3.1){const et=3.2+r()*.8,rt=6.8+r()*2.5,St=-7.4-r()*2.3;k(St,W+(r()-.5)*.65,et,rt,.52,!1)}k(-7.8,-7.8,4.4,9.8,.48,!1),k(-11.2,-5.2,3.8,8.6,.5,!1),k(-5.2,-11.2,3.8,8.6,.5,!1);for(let et=0;et<7;et++){const rt=et/6,St=-3.4-rt*10.5-Math.sin(rt*Math.PI)*2.2,N=s-.8+rt*10.2+Math.sin(rt*Math.PI*.8)*1.5,Bt=1-rt*.62,Et=2.6*Bt+r()*.35,Pt=5.6*Bt+r()*.8,wt=rt<.45&&r()<.55?.68+rt*.2:null;k(St+(r()-.5)*.4,N+(r()-.5)*.4,Et,Pt,wt),et%2===0&&F(St+Et*.72,N-Et*.35,1.25*Bt+.4,1.3*Bt+.4)}for(let et=0;et<8;et++){const rt=et/7,St=n-.5+rt*14.5,N=-4.8+Math.sin(rt*Math.PI*.85)*1.4+rt*1.5,Bt=1-rt*.58,Et=2.75*Bt+r()*.4,Pt=6*Bt+r()*.9,wt=rt<.5&&r()<.6?.64+rt*.22:null;if(k(St+(r()-.5)*.4,N+(r()-.5)*.4,Et,Pt,wt),et<7){const Yt=3.1*Bt+r()*.45,yt=7.2*Bt+r()*1.1;k(St+.8,N-3.2-r()*1.1,Yt,yt,.56,!1)}et%2===1&&N+Et*.68<=-2.2&&F(St,N+Et*.68,1.2*Bt+.45,1.25*Bt+.4)}for(const W of[-1,1]){const et=qo(1.3,2.7,7,r,10,5),rt=new U(W*1.4,-.08,-1.35).applyAxisAngle(new U(0,1,0),v),St=M+rt.x,N=y+rt.z;b(St,N,1.3,1.25)&&!T(St,N,1.3,.7)&&(et.translate(St,rt.y,N),E.push(et),x.push({x:St,z:N,r:1.3}))}if(E.length>0){const W=pe(E,!1),et=[],rt=(N,Bt,Et)=>{for(const Pt of w)if(Math.hypot(N-Pt.x,Bt-Pt.z)<Pt.r*1.15){const Yt=Pt.snowLineY-.28*(Pt.height/4.5)-.2;if(Et>=Yt)return!1}return!0};for(const N of x){let Bt=0;for(let Et=0;Et<26&&Bt<4;Et++){const Pt=r()*We,wt=N.r*(.35+r()*.72),Yt=N.x+Math.cos(Pt)*wt,yt=N.z+Math.sin(Pt)*wt;if(A(Yt,yt)<.3||I(Yt,yt,.1)||T(Yt,yt,.45,.5)||et.some(([ct,ft])=>Math.hypot(Yt-ct,yt-ft)<.56))continue;const P=Bu(W,Yt,yt);if(!Number.isFinite(P)||P<-.04||P>.72)continue;const C=.52+r()*.36;if(!rt(Yt,yt,P+1.05*C))continue;const j=r()<.62?ch(C,r,1):ba(C*1.05,r,1);for(const ct of j)ct.translate(Yt,P-.03,yt),E.push(ct);et.push([Yt,yt]),Bt++}}for(const N of w){let Bt=0;const Et=N.height>5?4:3;for(let Pt=0;Pt<30&&Bt<Et;Pt++){const wt=r()*We,Yt=N.r*(.32+r()*.55),yt=N.x+Math.cos(wt)*Yt,P=N.z+Math.sin(wt)*Yt;if(A(yt,P)<.45||I(yt,P,.25)||T(yt,P,.5,.6)||et.some(([at,Ot])=>Math.hypot(yt-at,P-Ot)<.62))continue;const C=Bu(W,yt,P);if(!Number.isFinite(C)||C<.32||C>3.6||C<1.15&&r()<.35)continue;const j=.5+r()*.42,ct=C+1.18*j;if(!rt(yt,P,ct))continue;const ft=ha(j,r);for(const at of ft)at.translate(yt,C-.04,P),E.push(at);et.push([yt,P]),Bt++}}const St=new Dt(pe(E,!1),new ee({vertexColors:!0,roughness:.88,metalness:.04}));St.castShadow=!0,St.receiveShadow=!0,e.add(St)}const q=new Ye;q.position.set(M,0,y),q.rotation.y=v;const G=new H(3621201),L=new H(6583435),B=new H(4862495),K=[],st=11,gt=.58;for(let W=0;W<st;W++){const et=W/(st-1)*Math.PI,rt=new hs(.22,0);rt.scale(1.15,.95,1.5),rt.rotateZ(et-Math.PI/2),rt.translate(Math.cos(et)*gt,Math.sin(et)*gt+.06,-.05),K.push(xt(rt,(St,N)=>N>.45?L:G,.08))}const dt=new hs(.88,1);dt.scale(1.25,.65,.85),dt.translate(0,.98,-.35),K.push(xt(dt,()=>L,.08));const ut=new Qt(1.6,1.2,.5);ut.translate(0,.55,-1.05),K.push(xt(ut,()=>G));for(const W of[-1,1]){const et=new Qt(.11,.62,.14);et.translate(W*.44,.31,-.08),K.push(xt(et,()=>B))}const V=new Qt(1.02,.11,.16);V.translate(0,.63,-.08),K.push(xt(V,()=>B));const it=new Dt(pe(K,!1),new ee({vertexColors:!0,roughness:.9}));it.castShadow=!0,it.receiveShadow=!0,q.add(it);const mt=new Dt(new Qt(.84,.62,.82),new Fe({color:197896}));mt.position.set(0,.31,-.44),q.add(mt);const ht=new Rn(.09,0),lt=new ee({color:16757575,emissive:16739072,emissiveIntensity:2,roughness:.25});for(const W of[-1,1]){const et=new Dt(ht,lt);et.position.set(W*.56,.48,.12),q.add(et)}const O=new fs(16746547,2.2,4,1.5);return O.position.set(0,.55,.35),q.add(O),e.add(q),e}const Al=-.11,Qx=-.4,tM=70;function eM(i=808){let t=i;return()=>((t=t*16807%2147483647)-1)/2147483646}const Cl=(i,t,e)=>{const n=Math.min(1,Math.max(0,(e-i)/(t-i)));return n*n*(3-2*n)};function nM(i){const t=[],e=new H(6583435),n=new H(9132587),s=new H(7620384),r=new H(6043158);for(const a of[-.46,.46]){const c=new Qt(.14,.08,.88);c.translate(a,.03,0),t.push(xt(c,()=>e,.06))}const o=7;for(let a=0;a<o;a++){const c=a/(o-1)-.5,l=.052+(.25-c*c)*.05,h=new Qt(.115,.026,.84);h.translate(c*.86,l,0),t.push(xt(h,()=>a%2===0?n:s,.05))}for(const a of[-.39,.39]){for(const l of[-.36,0,.36]){const h=new Qt(.055,.16,.055);h.translate(l,.12,a),t.push(xt(h,()=>r))}const c=new Qt(.86,.035,.045);c.translate(0,.19,a),t.push(xt(c,()=>r))}if(!i)for(const a of t)a.rotateY(Math.PI/2);return t}function iM(i){const t=new Yf({vertexColors:!0,roughness:.12,metalness:.05,clearcoat:1,clearcoatRoughness:.08});return t.onBeforeCompile=e=>{e.uniforms.uTime=i,e.vertexShader=e.vertexShader.replace("#include <common>",`#include <common>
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
        `)},t}function sM(i,t,e,n,s){const o=Math.ceil(tM/.5),a=[],c=[],l=[],h=new H;for(let u=0;u<=o;u++){const d=i+u*.5,g=t(d),_=.5+.8*Cl(i,i+8,d),p=Cl(i,i+2.2,d),m=.017+(Al-.017)*p,M=Math.max(0,1-Math.abs(d-(i+1.5))/1.1);for(const y of[-1,0,1])a.push(g+y*_,m,d),h.copy(y===0?n:e).lerp(s,M*.8),c.push(h.r,h.g,h.b)}for(let u=0;u<o;u++)for(let d=0;d<2;d++){const g=u*3+d,_=g+1,p=(u+1)*3+d,m=p+1;l.push(g,p,_,_,p,m)}const f=new Ue;return f.setAttribute("position",new re(a,3)),f.setAttribute("color",new re(c,3)),f.setIndex(l),f.computeVertexNormals(),f.toNonIndexed()}function rM(i){const t=new Ye,e=i.width,n=i.height,s=eM(909),r=i.river?i.river.map(T=>[T%e,Math.floor(T/e)]):Zd(i),o=new Set(r.map(([T,I])=>I*e+T)),a=new Set,c=new Set,l=[],h=[],f=[],u=new H(957144),d=new H(5030896),g=new H(14742270),_=new H(7042696),p=new H(5078087),m=new H(8034876),M=new H(9676362),y=new H(5978658),v=new H(4099918),E=new H(16033480),w=r[r.length-1][0]+.5,A=T=>{const I=Cl(n+1,n+12,T);return w+Math.sin((T-n)*.17+.6)*1.6*I};for(const[T,I]of r){const F=I*e+T;I===0&&c.add(T);const k=i.tiles[F]===1;k&&a.add(F);const q=new xn(1.02,1.02,2,2);if(q.rotateX(-Math.PI/2),q.translate(T+.5,.017,I+.5),l.push(xt(q,L=>Math.abs(L-(T+.5))>.36?d:u)),I===0){for(const B of[-.45,.45]){const K=new hs(.24,0);K.scale(.9,1.3,1.2),K.translate(T+.5+B,.2,.05),h.push(xt(K,()=>_,.08))}const L=new hs(.32,0);L.scale(1.8,.65,1),L.translate(T+.5,.44,.02),h.push(xt(L,()=>_,.08))}if(!k&&s()<.3){const L=T+.5+(s()-.5)*.4,B=I+.5+(s()-.5)*.4,K=new Mi(.06+s()*.04,8);if(K.rotateX(-Math.PI/2),K.translate(L,.024,B),l.push(xt(K,()=>v)),s()<.5){const st=new Be(.025,.04,5);st.translate(L,.045,B),l.push(xt(st,()=>E))}}const G=[[T-1,I,T+.03,I+.5],[T+1,I,T+.97,I+.5],[T,I-1,T+.5,I+.03],[T,I+1,T+.5,I+.97]];for(const[L,B,K,st]of G){if(L<0||B<0||L>=e||B>=n||o.has(B*e+L)||k&&i.tiles[B*e+L]===1)continue;const gt=L===T;for(let dt=-1;dt<=1;dt++){const ut=new hs(.085+s()*.04,0);ut.scale(1.2,.65,1.2);const V=K+(gt?dt*.3+(s()-.5)*.08:(s()-.5)*.04),it=st+(gt?(s()-.5)*.04:dt*.3+(s()-.5)*.08);ut.rotateY(s()*Math.PI),ut.translate(V,.028,it),h.push(xt(ut,()=>s()>.35?_:p,.1))}if(!k&&s()<.45){const dt=K+(gt?(s()-.5)*.5:(s()-.5)*.05),ut=st+(gt?(s()-.5)*.05:(s()-.5)*.5);for(let V=0;V<4;V++){const it=.28+s()*.22,mt=new Be(.012,it,4);if(mt.rotateZ((s()-.5)*.3),mt.rotateX((s()-.5)*.3),mt.translate(dt+(s()-.5)*.08,it/2,ut+(s()-.5)*.08),h.push(xt(mt,()=>s()<.5?m:M)),V===0){const ht=new _e(.014,.014,.07,5);ht.translate(dt,it*.85,ut),h.push(xt(ht,()=>y))}}}}if(k){const L=T>0&&i.tiles[I*e+(T-1)]===1||T<e-1&&i.tiles[I*e+(T+1)]===1,B=nM(L);for(const K of B)K.translate(T+.5,0,I+.5),f.push(K)}}l.push(sM(n,A,d,u,g));const S={uTime:{value:0}},b=iM(S.uTime);if(l.length>0){const T=new Dt(pe(l,!1),b);T.receiveShadow=!0,t.add(T)}if(h.length>0){const T=new Dt(pe(h,!1),new ee({vertexColors:!0,roughness:.9,side:sn}));T.castShadow=!0,T.receiveShadow=!0,t.add(T)}if(f.length>0){const T=new Dt(pe(f,!1),new ee({vertexColors:!0,roughness:.82}));T.castShadow=!0,T.receiveShadow=!0,t.add(T)}return{group:t,bridgeTiles:a,riverColsAtNorth:c,riverCells:o,exitX:w,extX:A,update:T=>{S.uTime.value=T}}}function oM(i,t,e,n){const s=Xr(i),r=new Map;for(const u of[s.short,s.mid,s.long]){let d=0;for(let g=0;g<u.length-1;g++){const _=u[g],p=u[g+1];let m=_%t,M=Math.floor(_/t);const y=p%t,v=Math.floor(p/t),E=Math.sign(y-m),x=Math.sign(v-M),w=Math.hypot(E,x)||1,A=E/w,S=x/w;for(;m!==y||M!==v;)r.has(M*t+m)||r.set(M*t+m,{step:d,dx:A,dz:S}),m+=E,M+=x,d++;g===u.length-2&&!r.has(v*t+y)&&r.set(v*t+y,{step:d,dx:A,dz:S})}}const o=Array.from(r.keys());for(let u=0;u<o.length;u++){const d=o[u],g=r.get(d),_=d%t,p=Math.floor(d/t);for(const[m,M]of[[-1,0],[1,0],[0,-1],[0,1]]){const y=_+m,v=p+M;if(y<0||v<0||y>=t||v>=e)continue;const E=v*t+y;i.tiles[E]===1&&!r.has(E)&&(r.set(E,{...g}),o.push(E))}}const a=Math.max(1,n.length),c=new Float32Array(a),l=new Float32Array(a*2);for(let u=0;u<n.length;u++){const[d,g]=n[u],_=Math.floor(d),p=Math.floor(g),m=r.get(p*t+_);c[u]=m?m.step:0,l[u*2+0]=m?m.dx:0,l[u*2+1]=m?m.dz:1}const h={uTime:{value:0},uTelegraph:{value:1}};let f=1;return{attach(u){u.setAttribute("aPathStep",new rn(c,1)),u.setAttribute("aPathDir",new rn(l,2))},patchMaterial(u){u.onBeforeCompile=d=>{d.uniforms.uTime=h.uTime,d.uniforms.uTelegraph=h.uTelegraph,d.vertexShader=d.vertexShader.replace("#include <common>",`#include <common>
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
            }`)},u.customProgramCacheKey=()=>"path-telegraph-v2"},setActive(u){f=u?1:0},update(u,d=1/60){h.uTime.value=u;const g=1-Math.exp(-5*Math.max(0,d));h.uTelegraph.value+=(f-h.uTelegraph.value)*g}}}const Kf={deep:[.25,1,.42],bright:[.85,1,.88]},aM={deep:[1,.2,.16],bright:[1,.8,.72]},cM=`
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`,lM=`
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
`,hM=`
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`,uM=`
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
`,gc=10,Ou=1.5,dM=.16,_c=.95;function zu(i=Kf){const t=new Ye,e=new H(...i.deep),n=new H(...i.bright),s={uTime:{value:0},uIntensity:{value:1},uDeep:{value:e},uBright:{value:n}},r=new tn({uniforms:s,vertexShader:cM,fragmentShader:lM,transparent:!0,blending:on,depthWrite:!1,side:sn}),o=new Dt(new Mi(_c,48),r);o.rotation.x=-Math.PI/2,o.position.y=.06,o.renderOrder=10,t.add(o);const a=[],c=new xn(dM,Ou);c.translate(0,Ou/2,0);for(let h=0;h<gc;h++){const f={uTime:{value:0},uIntensity:{value:1},uPhase:{value:h/gc*Math.PI*2},uDeep:{value:e},uBright:{value:n}};a.push(f);const u=new tn({uniforms:f,vertexShader:hM,fragmentShader:uM,transparent:!0,blending:on,depthWrite:!1,side:sn}),d=new Dt(c,u),g=h/gc*Math.PI*2;d.position.set(Math.cos(g)*(_c-.12),.05,Math.sin(g)*(_c-.12)),d.rotation.y=-g+Math.PI/2,d.renderOrder=11,t.add(d)}let l=1;return{mesh:t,update(h){s.uTime.value=h,s.uIntensity.value=l;for(const u of a)u.uTime.value=h,u.uIntensity.value=l;const f=1+.06*Math.sin(h*1.7);t.scale.set(f,1+.12*Math.sin(h*1.7+1.2),f),t.rotation.y=h*.15,t.visible=l>.01},setIntensity(h){l=Math.max(0,Math.min(1,h))}}}const $s=Math.PI*2,Kt=(i,t)=>i+Math.random()*(t-i);class fM{constructor(){D(this,"dirX",.8);D(this,"dirZ",.6);D(this,"time",0)}update(t){this.time=t;const e=.55+.4*Math.sin(t*.05)+.15*Math.sin(t*.13);this.dirX=Math.cos(e),this.dirZ=Math.sin(e)}strengthAt(t,e){const n=this.time,s=t*this.dirX+e*this.dirZ,r=Math.max(0,Math.sin(s*.22-n*1.25));return .5+.25*Math.sin(n*.37+s*.05)+.65*r*r}}const Ke=new fM;class Ws{constructor(t,e,n,s,r=1){D(this,"mesh");D(this,"d");D(this,"n",0);D(this,"frame",0);this.cap=n,this.amp=s,this.slices=r,this.mesh=new ni(t,e,Math.max(1,n)),this.mesh.instanceMatrix.setUsage(_n),this.mesh.instanceColor=new rn(new Float32Array(Math.max(1,n)*3),3),this.mesh.count=0,this.mesh.frustumCulled=!1,this.d=new Float32Array(Math.max(1,n)*6)}get count(){return this.n}add(t,e,n,s,r,o){if(this.n>=this.cap)return;const a=this.n*6;this.d[a]=t,this.d[a+1]=e,this.d[a+2]=n,this.d[a+3]=s,this.d[a+4]=r,this.d[a+5]=Math.random()*$s;const c=this.mesh.instanceColor.array;c[this.n*3]=o.r,c[this.n*3+1]=o.g,c[this.n*3+2]=o.b,this.n++}finalize(){this.mesh.count=this.n;for(let t=0;t<this.n;t++)this.write(t);this.mesh.instanceMatrix.needsUpdate=!0,this.mesh.instanceColor.needsUpdate=!0}update(){if(this.n===0)return;const t=this.slices,e=this.frame++%t;for(let n=e;n<this.n;n+=t)this.write(n);this.mesh.instanceMatrix.needsUpdate=!0}write(t){const e=t*6,n=this.d,s=n[e],r=n[e+1],o=n[e+2],a=n[e+3],c=n[e+4],l=n[e+5],h=Ke.strengthAt(s,o)*this.amp*(.85+.3*Math.sin(Ke.time*2.3+l)),f=Ke.dirX*h*c,u=Ke.dirZ*h*c,d=Math.cos(a)*c,g=Math.sin(a)*c,_=this.mesh.instanceMatrix.array,p=t*16;_[p]=d,_[p+1]=0,_[p+2]=-g,_[p+3]=0,_[p+4]=f,_[p+5]=c,_[p+6]=u,_[p+7]=0,_[p+8]=g,_[p+9]=0,_[p+10]=d,_[p+11]=0,_[p+12]=s,_[p+13]=r,_[p+14]=o,_[p+15]=1}dispose(){this.mesh.geometry.dispose(),this.mesh.material.dispose(),this.mesh.dispose()}}function pM(){const i=new Be(.04,.24,5);i.rotateX(Math.PI/2);const t=new H(16053751),e=new H(10133933),n=xt(i,(r,o)=>o>.01?e:t),s=new Ue;return s.setAttribute("position",new re([0,0,-.1,-.05,0,-.23,.05,0,-.23],3)),s.setAttribute("normal",new re([0,1,0,0,1,0,0,1,0],3)),s.setAttribute("color",new re([.9,.9,.92,.35,.37,.42,.35,.37,.42],3)),pe([n,s],!1)}function ku(i){const t=[0,0,.07],e=[i*.17,0,.05],n=[i*.31,0,-.13],s=[0,0,-.09],r=[...t,...e,...n,...t,...n,...s],o=[.95,.96,.97,.7,.72,.76,.2,.22,.27,.95,.96,.97,.2,.22,.27,.92,.93,.95],a=new Ue;return a.setAttribute("position",new re(r,3)),a.setAttribute("normal",new re(new Array(18).fill(0).map((c,l)=>l%3===1?1:0),3)),a.setAttribute("color",new re(o,3)),a}class mM{constructor(t){D(this,"meshes");D(this,"bodies");D(this,"wings");D(this,"wingsL");D(this,"flocks",[]);D(this,"center");D(this,"body",new ce);D(this,"tmp",new ce);D(this,"wingM",new ce);D(this,"q",new An);D(this,"e",new Pn);D(this,"p",new U);D(this,"sc",new U);D(this,"zero",new ce().makeScale(0,0,0));this.center=t.clone();const e=[{far:!1,n:5},{far:!1,n:6},{far:!0,n:9}];let n=0;for(const o of e)this.flocks.push({active:!1,delay:Kt(1,6),far:o.far,slot:n,n:o.n,size:1,alt:6,speed:5,dirX:1,dirZ:0,x:0,z:0,travelled:0,total:1,seed:Math.random()*100,offs:new Float32Array(o.n*3),phase:new Float32Array(o.n),hz:new Float32Array(o.n)}),n+=o.n;const s=n,r=new ee({vertexColors:!0,side:sn,roughness:.85});this.bodies=new ni(pM(),r,s),this.wings=new ni(ku(1),r,s),this.wingsL=new ni(ku(-1),r,s);for(const o of[this.bodies,this.wings,this.wingsL]){o.instanceMatrix.setUsage(_n),o.count=s,o.frustumCulled=!1,o.castShadow=!1,o.receiveShadow=!1;for(let a=0;a<s;a++){o.setMatrixAt(a,this.zero);const c=.78+Math.random()*.22;o.setColorAt(a,new H(c,c,c))}}this.meshes=[this.bodies,this.wings,this.wingsL]}spawn(t){const e=t.far?120:62,n=Kt(0,$s);t.dirX=Math.cos(n),t.dirZ=Math.sin(n);const s=Kt(-(t.far?25:9),t.far?25:9);t.x=this.center.x-t.dirX*e-t.dirZ*s,t.z=this.center.z-t.dirZ*e+t.dirX*s,t.travelled=0,t.total=e*2,t.speed=t.far?Kt(7,10):Kt(4.5,6.5),t.alt=t.far?Kt(14,22):Kt(5,8.5),t.size=t.far?2.3:1,t.active=!0;for(let r=0;r<t.n;r++){const o=Math.ceil(r/2),a=r===0?0:r%2?1:-1;t.offs[r*3]=o*.9*t.size+Kt(-.2,.2),t.offs[r*3+1]=a*o*.7*t.size+Kt(-.15,.15),t.offs[r*3+2]=Kt(-.25,.25)*t.size,t.phase[r]=Kt(0,$s),t.hz[r]=t.far?Kt(5,7):Kt(7,10)}}update(t,e){for(const n of this.flocks){if(!n.active)if(n.delay-=e,n.delay<=0)this.spawn(n);else continue;if(n.x+=n.dirX*n.speed*e,n.z+=n.dirZ*n.speed*e,n.travelled+=n.speed*e,n.travelled>n.total){n.active=!1,n.delay=n.far?Kt(8,22):Kt(5,16);for(let c=0;c<n.n;c++)this.hide(n.slot+c);continue}const s=-n.dirZ,r=n.dirX,o=Math.atan2(n.dirX,n.dirZ),a=Math.sin(t*.35+n.seed)>.72?.12:1;for(let c=0;c<n.n;c++){const l=n.offs[c*3],h=n.offs[c*3+1],f=n.offs[c*3+2];n.phase[c]+=e*$s*n.hz[c]*(.4+.6*a);const u=Math.sin(t*1.1+n.seed+c)*.18*n.size;this.p.set(n.x-n.dirX*l+s*h,n.alt+f+u+Math.sin(n.phase[c])*.03*n.size,n.z-n.dirZ*l+r*h);const d=Math.sin(t*.7+n.seed+c*1.3)*.14,g=Math.cos(t*.9+n.seed+c)*.05-Math.sin(n.phase[c])*.03;this.e.set(g,o+Math.sin(t*.4+c)*.04,d,"YXZ"),this.q.setFromEuler(this.e),this.sc.setScalar(n.size),this.body.compose(this.p,this.q,this.sc);const _=n.slot+c;this.bodies.setMatrixAt(_,this.body);const p=Math.sin(n.phase[c])*.75*(.35+.65*a);this.wingM.multiplyMatrices(this.body,this.tmp.makeRotationZ(p)),this.wings.setMatrixAt(_,this.wingM),this.wingM.multiplyMatrices(this.body,this.tmp.makeRotationZ(-p)),this.wingsL.setMatrixAt(_,this.wingM)}}for(const n of this.meshes)n.instanceMatrix.needsUpdate=!0}hide(t){for(const e of this.meshes)e.setMatrixAt(t,this.zero)}dispose(){for(const t of this.meshes)t.geometry.dispose(),t.dispose();this.bodies.material.dispose()}}const Gu=[1,.7,.2],Hu=[.6,.08,0];class gM{constructor(t){D(this,"group",new Ye);D(this,"birds");D(this,"fx",null);D(this,"camps",[]);D(this,"tower",null);D(this,"ratio",1);D(this,"lastTime",-1);this.birds=new mM(t);for(const e of this.birds.meshes)this.group.add(e)}attachFx(t){this.fx=t}addCampfire(t){this.camps.push({...t,acc:0,eacc:0})}setTower(t,e,n){this.tower={x:t,y:e,z:n,acc:0,eacc:0}}setShrineRatio(t){this.ratio=t}update(t){var s;const e=this.lastTime<0?0:Math.min(.1,Math.max(0,t-this.lastTime));this.lastTime=t,Ke.update(t),this.birds.update(t,e);for(const r of this.camps){const o=.85+.15*Math.sin(t*11+r.x)+.08*Math.sin(t*23+r.z);if((s=r.flames[0])==null||s.scale.set(1,o,1),r.flames[1]&&r.flames[1].scale.set(1,2-o,1),r.light.intensity=1.3+.5*o,!this.fx||e<=0)continue;const a=Ke.strengthAt(r.x,r.z);for(r.acc+=e*6;r.acc>=1;)r.acc-=1,this.fx.emitSmoke({x:r.x+Kt(-.04,.04),y:r.y+.35,z:r.z+Kt(-.04,.04),vx:Ke.dirX*a*Kt(.5,.9),vy:Kt(.55,.85),vz:Ke.dirZ*a*Kt(.5,.9),life:Kt(2.2,3.4),size:.22,size1:Kt(.8,1.2),c0:[.5,.5,.52],c1:[.3,.3,.33],drag:.35,gain:.55,fadeIn:.25,fadePow:1.1,rot:Kt(0,$s),spin:Kt(-.4,.4)});for(r.eacc+=e*3;r.eacc>=1;)r.eacc-=1,this.fx.emitGlow({x:r.x+Kt(-.06,.06),y:r.y+.3,z:r.z+Kt(-.06,.06),vx:Ke.dirX*a*.8+Kt(-.2,.2),vy:Kt(.9,1.5),vz:Ke.dirZ*a*.8+Kt(-.2,.2),life:Kt(.8,1.5),size:.05,size1:.01,c0:Gu,c1:Hu,drag:.3,gravity:.2,fadePow:1})}const n=this.tower;if(n&&this.fx&&e>0){const r=this.ratio,o=Ke.strengthAt(n.x,n.z),a=r>0;if(a)for(n.eacc+=e*(3+5*r);n.eacc>=1;)n.eacc-=1,this.fx.emitGlow({x:n.x+Kt(-.08,.08),y:n.y,z:n.z+Kt(-.08,.08),vx:Ke.dirX*o*Kt(.6,1.1),vy:Kt(.7,1.4),vz:Ke.dirZ*o*Kt(.6,1.1),life:Kt(1.5,2.6),size:.055,size1:.01,c0:Gu,c1:Hu,drag:.25,gravity:.15,fadePow:1});const c=a?2+(1-r)*9:9;for(n.acc+=e*c;n.acc>=1;){n.acc-=1;const l=a?.25+(1-r)*.6:.9,h=.55-l*.25;this.fx.emitSmoke({x:n.x+Kt(-.07,.07),y:n.y+.05,z:n.z+Kt(-.07,.07),vx:Ke.dirX*o*Kt(.7,1.2),vy:Kt(.6,1),vz:Ke.dirZ*o*Kt(.7,1.2),life:a?Kt(2.2,3.2):Kt(3,4.5),size:a?.14:.2,size1:a?Kt(.5,.8):Kt(1.1,1.7),c0:[h,h,h+.02],c1:[h*.55,h*.55,h*.6],drag:.3,gain:.3+l*.55,fadeIn:.3,fadePow:1.1,rot:Kt(0,$s),spin:Kt(-.4,.4)})}}}dispose(){this.birds.dispose()}}const vc=Math.PI*2,_M=Math.cos(Math.PI/8),Fs=i=>Math.min(1,Math.max(0,i)),Vu=(i,t,e)=>i+(t-i)*e,Bs=2.03,Wu=2.5,vM=2.27,xM=2.64;function MM(i){return i<=1?Vu(.52,.44,(i-.2)/.8):Vu(.44,.34,(i-1)/.85)}const Eo=i=>MM(i)*_M,yM=new H(8224906),Xu=new H(11975362),wM=new H(5666890),$i=new H(12896205),Yu=new H(8007463),SM=new H(10897722),bM=new H(5913378),To=new H(2829619),EM=new H(460811);function TM(){const i=new Ye,t=new H,e=(()=>{let ut=4242;return()=>((ut=ut*16807%2147483647)-1)/2147483646})(),n=(ut,V,it,mt)=>{t.lerpColors(yM,Xu,Fs(V/mt)),t.multiplyScalar(.92+en(ut*4,V*4,it*4)*.16);const ht=Fs(1-V/.6)*.75+(en(ut*2,V*3,it*2)>.88?.3:0);return t.lerp(wM,Fs(ht)*.75),t},s=[],r=(ut,V,it,mt,ht=1,lt)=>{const O=new _e(ut,V,it,8,ht);O.rotateY(Math.PI/8),O.translate(0,mt,0),s.push(xt(O,lt?()=>lt:(W,et,rt)=>n(W,et,rt,2.1),.07))};r(.7,.72,.1,.05),r(.62,.64,.1,.15),r(.44,.52,.8,.6,8),r(.5,.5,.06,1,1,$i),r(.34,.44,.85,1.425,8),r(.52,.36,.13,1.915,2,$i),r(.55,.55,.05,2.005,1,$i);for(let ut=0;ut<16;ut++){const V=ut/16*vc,it=new Qt(.15,.17,.09);it.rotateY(V),it.translate(Math.sin(V)*.5,Bs+.085,Math.cos(V)*.5),s.push(xt(it,(mt,ht,lt)=>n(mt,ht,lt,2.6),.08))}r(.24,.26,.1,Bs+.05);const o=new _e(.21,.12,.1,10);o.translate(0,Bs+.15,0),s.push(xt(o,()=>To));const a=new an(.21,.02,5,10);a.rotateX(Math.PI/2),a.translate(0,Bs+.2,0),s.push(xt(a,()=>To));for(let ut=0;ut<8;ut++){const V=ut/8*vc+Math.PI/8,it=Math.sin(V)*.37,mt=Math.cos(V)*.37,ht=new _e(.03,.036,.8,6);ht.translate(it,2.43,mt),s.push(xt(ht,(O,W,et)=>n(O,W,et,3),.06));const lt=new Qt(.09,.05,.09);lt.rotateY(V),lt.translate(it,Bs+.025,mt),s.push(xt(lt,()=>$i))}r(.42,.42,.06,2.84,1,$i);const c=new Be(.6,.5,8,2);c.rotateY(Math.PI/8),c.translate(0,3.12,0),s.push(xt(c,(ut,V)=>t.lerpColors(Yu,SM,Fs((V-2.87)/.5)),.13)),r(.6,.62,.05,2.89,1,Yu);const l=new mn(.05,0);l.translate(0,3.4,0),s.push(xt(l,()=>To));const h=new _e(.012,.014,.4,5);h.translate(0,3.58,0),s.push(xt(h,()=>To));{const ut=Eo(.4),V=new Qt(.22,.36,.05);V.translate(0,.38,ut),s.push(xt(V,()=>EM));const it=new Qt(.19,.33,.02);it.translate(0,.37,ut-.012),s.push(xt(it,()=>bM,.1));for(const O of[-1,1]){const W=new Qt(.05,.4,.075);W.translate(O*.15,.4,ut+.01),s.push(xt(W,()=>$i,.06))}const mt=new Qt(.36,.07,.08);mt.translate(0,.6,ut+.01),s.push(xt(mt,()=>$i,.06));const ht=new Qt(.07,.09,.09);ht.translate(0,.65,ut+.012),s.push(xt(ht,()=>Xu));const lt=new Qt(.42,.05,.17);lt.translate(0,.225,.6),s.push(xt(lt,(O,W,et)=>n(O,W,et,2),.08))}const f=new H(4160060),u=new H(3107381);for(let ut=0;ut<7;ut++){const V=.28+e()*.75,it=-Math.PI/2+(e()-.5)*1.1,mt=Eo(V)+.02,ht=new mn(.05+e()*.05,0);ht.scale(1.2,1,.7),ht.translate(Math.sin(it)*mt,V,Math.cos(it)*mt),s.push(xt(ht,()=>e()<.5?f:u,.1))}for(let ut=0;ut<4;ut++){const V=e()*vc,it=rr(.35+e()*.3,e);it.translate(Math.sin(V)*(.82+e()*.12),.02,Math.cos(V)*(.82+e()*.12)),s.push(it)}const d=new Dt(pe(s,!1),new ee({vertexColors:!0,roughness:.9,metalness:.02}));d.castShadow=!0,d.receiveShadow=!0,i.add(d);const g=new H(1,.6,.2),_=new Fe({color:g.clone()});{const ut=[],V=[[90,.85],[-90,.85],[45,1.3],[-45,1.3],[135,1.3],[-135,1.3],[180,.95]];for(const[it,mt]of V){const ht=it*Math.PI/180,lt=new Qt(.06,.15,.03);lt.rotateY(ht);const O=Eo(mt)+.012;lt.translate(Math.sin(ht)*O,mt,Math.cos(ht)*O),ut.push(lt);const W=new Qt(.075,.025,.035);W.rotateY(ht),W.translate(Math.sin(ht)*(O+.001),mt+.085,Math.cos(ht)*(O+.001)),ut.push(W)}i.add(new Dt(pe(ut,!1),_))}const p=(ut,V)=>new Fe({color:ut,transparent:!0,opacity:V,blending:on,depthWrite:!1}),m=Bs+.2,M=new Dt(new Be(.1,.38,7),p(16743199,.85));M.position.y=m+.19;const y=new Dt(new Be(.055,.25,6),p(16766814,.95));y.position.y=m+.125;const v=new Dt(new Mi(.16,12),p(16742943,.9));v.rotation.x=-Math.PI/2,v.position.y=m+.012,i.add(M,y,v);const E=new Dt(new Rn(.13,0),new ee({color:16638023,emissive:16096779,emissiveIntensity:1.4,roughness:.25,metalness:.1}));E.scale.set(.85,1.4,.85),E.position.y=Wu,E.castShadow=!1,i.add(E);const x=new fs(16754240,1.8,5.5,1.5);x.position.set(0,2.45,0),i.add(x);const w=new Ye;w.position.set(0,3.7,0);const A=.4,S=new xn(A,.16,8,1);S.translate(A/2,0,0);const b=new Dt(S,new ee({color:12131356,side:sn,roughness:.8}));w.add(b),i.add(w);const T=S.attributes.position,I=Float32Array.from({length:T.count},(ut,V)=>T.getX(V)),F=14,k=[[45,.35,0,.22,.012],[-45,.45,-.05,.26,.012],[0,.75,.12,.3,.013],[90,.55,0,.3,.013],[-90,.9,.06,.34,.013],[135,.5,-.05,.34,.013],[-135,.7,.05,.38,.014],[45,.95,.08,.4,.014],[0,1.15,-.1,.42,.014],[-45,1.2,0,.5,.017],[90,1.1,-.08,.55,.017],[45,1.4,.05,.6,.018],[-90,.3,0,.9,.021],[0,1,.1,.8,.022]],q=new Fe({vertexColors:!0}),G=new Fe({vertexColors:!0}),L=9,B=(ut,V,it)=>{const mt=new H(.035,.04,.055),ht=it?new H(1.7,.55,.12):new H(.09,.1,.13),lt=[],O=(Bt,Et,Pt,wt,Yt,yt)=>{const P=Math.hypot(Pt-Bt,wt-Et),C=Math.atan2(wt-Et,Pt-Bt),j=new Qt(Yt,P*1.06,yt?.016:.012);j.rotateZ(C-Math.PI/2),j.translate((Bt+Pt)/2,(Et+wt)/2,yt?.003:0),lt.push(xt(j,()=>yt?ht:mt))},W=[[0,0]];let et=0,rt=0,St=Math.PI/2+(e()-.5)*.5;const N=6;for(let Bt=0;Bt<N;Bt++)St=Math.min(Math.PI/2+.9,Math.max(Math.PI/2-.9,St+(e()-.5)*1.1)),et+=Math.cos(St)*(ut/N),rt+=Math.sin(St)*(ut/N),W.push([et,rt]);for(let Bt=0;Bt<N;Bt++)O(W[Bt][0],W[Bt][1],W[Bt+1][0],W[Bt+1][1],V,!1),O(W[Bt][0],W[Bt][1],W[Bt+1][0],W[Bt+1][1],V*.42,!0);for(const Bt of[2,4]){const[Et,Pt]=W[Bt],wt=e()<.5?-1:1,Yt=Math.PI/2+wt*(.7+e()*.5),yt=ut*.28;O(Et,Pt,Et+Math.cos(Yt)*yt,Pt+Math.sin(Yt)*yt,V*.7,!1),O(Et,Pt,Et+Math.cos(Yt)*yt,Pt+Math.sin(Yt)*yt,V*.3,!0)}for(let Bt=0;Bt<2;Bt++){const[Et,Pt]=W[1+Math.floor(e()*N)],wt=new Qt(V*1.6,V*1.3,.014);wt.rotateZ(e()*3),wt.translate(Et+(e()-.5)*V*3,Pt,.001),lt.push(xt(wt,()=>mt))}return pe(lt,!1)},K=[],st=new ce,gt=.11;return k.forEach(([ut,V,it,mt,ht],lt)=>{const O=ut*Math.PI/180,W=lt>=L,et=new Dt(B(mt,ht,W),W?G:q),rt=new U(Math.sin(O),0,Math.cos(O)),St=new U(Math.cos(O),0,-Math.sin(O)),N=new U(0,1,0),Bt=rt.clone().multiplyScalar(Math.cos(gt)).addScaledVector(N,Math.sin(gt)),Et=N.clone().multiplyScalar(Math.cos(gt)).addScaledVector(rt,-Math.sin(gt));st.makeBasis(St,Et,Bt),et.quaternion.setFromRotationMatrix(st),et.position.copy(rt).multiplyScalar(Eo(V)+.008).addScaledVector(N,V).addScaledVector(St,it),et.visible=!1,i.add(et),K.push(et)}),{group:i,crystal:E,light:x,flames:[M,y,v],cracks:K,crystalHomeY:Wu,crystalBrokenY:vM,topY:xM,setState:(ut,V)=>{const it=1-Fs(ut);for(let W=0;W<F;W++){const et=Fs((it*F-W)/1.4);K[W].visible=it*F>W,K[W].scale.setScalar(Math.max(.06,et))}const mt=ut>0,ht=.9+.1*Math.sin(V*9)+.05*Math.sin(V*21);_.color.copy(g).multiplyScalar(mt?(.35+.9*ut)*ht:.02),G.color.setScalar(mt?(.35+.9*it)*ht:.05),w.rotation.y=Math.atan2(-Ke.dirZ,Ke.dirX);const lt=Ke.strengthAt(i.position.x,i.position.z),O=.02+.04*lt;for(let W=0;W<T.count;W++){const et=I[W];T.setZ(W,Math.sin(et*12-V*(7+3*lt))*O*(et/A))}T.needsUpdate=!0}}}const Jf=12178406,AM=6002128,$o=new U(8,18,8),os=Math.PI*2;function Ao(i,t,e){let n=Math.imul(i,374761393)^Math.imul(t,668265263)^Math.imul(e,1442695041);return n=Math.imul(n^n>>>13,1274126177),n^=n>>>16,(n>>>0)/4294967295}function CM(i,t,e=0){const n=Math.floor(i),s=Math.floor(t),r=i-n,o=t-s,a=r*r*(3-2*r),c=o*o*(3-2*o),l=Ao(n,s,e),h=Ao(n+1,s,e),f=Ao(n,s+1,e),u=Ao(n+1,s+1,e);return l+(h-l)*a+(f-l)*c+(l-h-f+u)*a*c}function fi(i,t,e=0,n=4){let s=.5,r=1,o=0,a=0;for(let c=0;c<n;c++)o+=CM(i*r,t*r,e+c*17)*s,a+=s,s*=.5,r*=2.03;return o/a}const Oe=(i,t,e)=>{const n=Math.min(1,Math.max(0,(e-i)/(t-i)));return n*n*(3-2*n)},RM=new H(4027456),PM=new H(5937736),IM=new H(8830812),LM=new H(10729570),DM=new H(4951893);function lh(i,t,e){const n=fi(i*.35,t*.35,1,3),s=fi(i*1.3+9,t*1.3,2,2),r=fi(i*.12,t*.12,3,2),o=fi(i*.7-5,t*.7+3,4,2);return e.copy(PM),e.lerp(RM,Oe(.38,.7,n)*.85),e.lerp(IM,Oe(.52,.8,s)*.55),e.lerp(LM,Oe(.6,.8,r)*.5),e.lerp(DM,Oe(.62,.82,o)*.4),e}function qu(i,t){return fi(i*.04,t*.04,11,3)}function UM(i,t){const e=i.width,n=i.height,s=e/2,r=n/2;return(o,a)=>{const c=o<0?-o:o>e?o-e:0,l=a<0?-a:a>n?a-n:0,h=Math.hypot(c,l);let f=-.02+Math.min(h,.6)/.6*.02;const u=Oe(3,42,h),d=(fi(o*.045,a*.045,5,4)-.35)*2,g=Math.abs(fi(o*.03+50,a*.03,6,3)*2-1),_=1-Oe(68,92,Math.hypot(o-s,a-r));if(f+=u*u*(Math.max(0,d)*8+g*5)*_,f+=(fi(o*.5,a*.5,7,2)-.5)*.08*Oe(.5,3,h),a>n-.3){const p=Math.abs(o-t.extX(a)),m=Oe(n-.3,n+1.2,a),M=1-Oe(1.4,3+Math.max(f,0)*1.2,p);f+=(Qx-f)*M*m}return f}}function NM(i){const t=new Ye;t.position.copy(i);const e=300,n=new yi(e,32,20),s=n.attributes.position,r=new Float32Array(s.count*3),o=new H(Jf),a=new H(AM),c=$o.clone().normalize(),l=new H,h=new U;for(let _=0;_<s.count;_++){h.set(s.getX(_),s.getY(_),s.getZ(_)).normalize();const p=Math.pow(Math.max(0,h.y),.55);l.copy(o).lerp(a,p);const m=Math.max(0,h.dot(c)),M=Math.pow(m,28)*.9+Math.pow(m,6)*.22;l.r+=M*1,l.g+=M*.88,l.b+=M*.62,r[_*3]=l.r,r[_*3+1]=l.g,r[_*3+2]=l.b}n.setAttribute("color",new De(r,3));const f=new Dt(n,new Fe({vertexColors:!0,side:fn,fog:!1,depthWrite:!1}));f.renderOrder=-10,f.frustumCulled=!1,t.add(f);const u=c.clone().multiplyScalar(e*.88),d=new Dt(new Mi(11,28),new Fe({color:16774870,fog:!1,depthWrite:!1}));d.position.copy(u),d.lookAt(0,0,0),d.renderOrder=-9,t.add(d);const g=new Dt(new Mi(34,28),new Fe({color:16770728,transparent:!0,opacity:.16,blending:on,fog:!1,depthWrite:!1}));return g.position.copy(u).multiplyScalar(.999),g.lookAt(0,0,0),g.renderOrder=-9,t.add(g),t}function FM(i){const t=(()=>{let c=31337;return()=>((c=c*16807%2147483647)-1)/2147483646})(),e=[],n=new H,s=new H(16777215),r=new H(11846876);for(let c=0;c<10;c++){const l=t()*os,h=(58+t()*50)*.67*.67,f=Math.cos(l)*h,u=Math.sin(l)*h,d=12+t()*11,g=5+Math.floor(t()*4),_=3+t()*3;for(let p=0;p<g;p++){const m=2.2+t()*2.6,M=new mn(m,1);M.scale(1.5,.6,1),M.translate(f+(p-g/2)*_*.5+(t()-.5)*2,d+t()*1.2,u+(t()-.5)*_),e.push(xt(M,(y,v)=>n.copy(r).lerp(s,Math.min(1,Math.max(0,(v-(d-1))/3))),.04))}}const o=new Dt(pe(e,!1),new ee({vertexColors:!0,roughness:1,flatShading:!0,emissive:8623277,emissiveIntensity:.45}));o.castShadow=!1,o.receiveShadow=!1;const a=new Ye;return a.position.copy(i),a.add(o),a}const BM=new H(3104310),$u=new H(7041664),OM=new H(15857145),zM=new H(8022602),kM=new H(11049072),GM=new H(9144954);function HM(i,t){const e=new Ye,n=i.width,s=i.height,r=new U(n/2,0,s/2),o=UM(i,t),a=fr(i),c=(g,_)=>{const p=g<0?-g:g>n?g-n:0,m=_<0?-_:_>s?_-s:0;return Math.hypot(p,m)},l=(()=>{let g=20260;return()=>((g=g*16807%2147483647)-1)/2147483646})();{const m=new Float32Array(43923),M=S=>Math.sign(S)*Math.pow(Math.abs(S),1.8)*(190/2);for(let S=0;S<=120;S++)for(let b=0;b<=120;b++){const T=r.x+M(b/120*2-1),I=r.z+M(S/120*2-1),F=(S*121+b)*3;m[F]=T,m[F+1]=o(T,I),m[F+2]=I}const y=[];for(let S=0;S<120;S++)for(let b=0;b<120;b++){const T=S*121+b,I=T+1,F=T+121,k=F+1;y.push(T,F,I,I,F,k)}const v=new Ue;v.setAttribute("position",new De(m,3)),v.setIndex(y),v.computeVertexNormals();const E=v.attributes.normal,x=new Float32Array(121*121*3),w=new H;for(let S=0;S<121*121;S++){const b=m[S*3],T=m[S*3+1],I=m[S*3+2],F=c(b,I),k=Oe(6,40,F);lh(b,I,w),w.lerp(BM,Oe(.45,.62,qu(b,I))*k*.8);const q=1-E.getY(S);w.lerp($u,Oe(.16,.36,q)*Math.max(k,.35)),w.lerp($u,Oe(7,12,T)),w.lerp(OM,Oe(15,20,T));for(const G of a){const L=Math.hypot(b-G.x,I-G.z);L<G.r&&w.lerp(GM,(1-Oe(G.r*.45,G.r,L))*.55)}T<-.04?w.lerp(zM,Oe(-.04,-.2,T)):I>s-.5&&T<.05&&w.lerp(kM,.35),x[S*3]=w.r,x[S*3+1]=w.g,x[S*3+2]=w.b}v.setAttribute("color",new De(x,3));const A=new Dt(v,new ee({vertexColors:!0,roughness:.95,metalness:0}));A.receiveShadow=!0,e.add(A)}const h=[];{const g=[];for(let m=0;m<38;m++){const M=m/38*os+(l()-.5)*.12,y=56+l()*34,v=r.x+Math.cos(M)*y,E=r.z+Math.sin(M)*y,x=Math.min(1,Math.max(0,.5-(Math.cos(M)+Math.sin(M))*.35)),w=8+l()*8,A=(14+l()*18)*(.5+.5*x),S=qo(w,A,9,l,A*.6,7);S.rotateY(l()*os),S.translate(v,o(v,E)-1.5,E),g.push(S),h.push({x:v,z:E,r:w})}const p=new Dt(pe(g,!1),new ee({vertexColors:!0,roughness:.9}));e.add(p)}const f=[];{const g=w=>pe(w,!1),_=[g(ha(1,l)),g(ha(1.25,l)),g(ch(1,l,0)),g(ba(1,l,0))],p=new ee({vertexColors:!0,roughness:.88}),m=_.map(w=>new Ws(w,p,400,.03,1)),M=new Set,y=1.5,v=500,E=new H;let x=0;for(let w=0;w<6e3&&x<v;w++){const A=-70+l()*(n+140),S=-70+l()*(s+140),b=c(A,S),T=A<0||S<0;if(b<(T?15:3.4)||Ix(a,A,S,1)||S>s-1&&Math.abs(A-t.extX(S))<4.2||h.some(dt=>Math.hypot(A-dt.x,S-dt.z)<dt.r*1.15))continue;const I=qu(A,S),F=1-Oe(2.4,30,b)*.55;if(l()>Oe(.4,.62,I)*F)continue;const k=o(A,S);if(k<-.02||k>4.2||Math.max(Math.abs(o(A+1,S)-k),Math.abs(o(A-1,S)-k),Math.abs(o(A,S+1)-k),Math.abs(o(A,S-1)-k))>.45)continue;const G=Math.floor(A/y)*100003+Math.floor(S/y);if(M.has(G))continue;M.add(G);const L=Oe(1.5,4.2,k),B=l(),K=L>.55?B<.8?1:0:B<.38?0:B<.5?1:B<.82?2:3,st=.85+l()*.7+Oe(10,60,b)*.4,gt=.88+l()*.22;E.setRGB(gt,gt*(.97+l()*.06),gt),m[K].add(A,k-.04,S,l()*os,st,E),x++}for(const w of m)w.finalize(),w.mesh.castShadow=!1,w.mesh.receiveShadow=!1,e.add(w.mesh),f.push(w)}{const g=[],_=new H(7371402),p=new H(5666890),m=new H(8034876);for(let M=s+1.2;M<s+26;M+=.9+l()*.6)for(const y of[-1,1]){const v=.5+.8*Oe(s,s+8,M),E=t.extX(M)+y*(v+.15+l()*.7),x=o(E,M);if(l()<.6){const w=new mn(.1+l()*.14,0);w.scale(1.2,.7,1.1),w.rotateY(l()*os),w.translate(E,Math.max(x,Al-.03)+.03,M),g.push(xt(w,()=>l()>.4?_:p,.1))}else for(let w=0;w<4;w++){const A=.3+l()*.25,S=new Be(.014,A,4);S.translate(E+(l()-.5)*.1,Math.max(x,Al)+A/2-.02,M+(l()-.5)*.1),g.push(xt(S,()=>m))}}if(g.length){const M=new Dt(pe(g,!1),new ee({vertexColors:!0,roughness:.9,side:sn}));M.castShadow=!1,e.add(M)}}const u=NM(r),d=FM(r);return e.add(u,d),{group:e,heightAt:o,update:(g,_)=>{d.rotation.y=g*.006;for(const p of f)p.update()}}}function VM(){const i=[],t=[],e=[],s=(o,a,c,l)=>{i.push(o,a,c),t.push(0,1,0),e.push(l,l,l)};for(let o=0;o<5;o++){const a=o/5*os+o*.7,c=Math.cos(a),l=Math.sin(a),h=.015+o%2*.012,f=Math.cos(a*2.1)*h,u=Math.sin(a*2.1)*h,d=.1+o%3*.04,g=.02,_=.035,p=(x,w,A)=>{const S=w*w*_*6;s(f+x*c+S*l,w,u-x*l+S*c,A)},m=[-g,0,.5],M=[g,0,.5],y=[-g*.6,d*.55,.8],v=[g*.6,d*.55,.8],E=[0,d,1];for(const x of[[m,M,y],[M,v,y],[y,v,E]])for(const w of x)p(w[0],w[1],w[2])}const r=new Ue;return r.setAttribute("position",new re(i,3)),r.setAttribute("normal",new re(t,3)),r.setAttribute("color",new re(e,3)),r}function WM(i,t,e){const n=new Ye,s=fr(i),r=i.width,o=i.height,a=(()=>{let v=7777;return()=>((v=v*16807%2147483647)-1)/2147483646})(),c=(v,E)=>E>o-1.2&&Math.abs(v-e.extX(E))<2.2,l=[];for(let v=0;v<o;v++)for(let E=0;E<r;E++){const x=i.tiles[v*r+E];if(x===0){const w=6+Math.floor(a()*4);for(let A=0;A<w;A++)l.push([E+.08+a()*.84,v+.08+a()*.84])}else if(x===1){const w=[[-1,0,.02,.5],[1,0,.98,.5],[0,-1,.5,.02],[0,1,.5,.98]];for(const[A,S,b,T]of w){const I=E+A,F=v+S;if(!(I<0||F<0||I>=r||F>=o)&&i.tiles[F*r+I]===0)for(let k=0;k<2;k++)l.push([E+b+(A===0?(a()-.5)*.8:0),v+T+(S===0?(a()-.5)*.8:0)])}}}for(let v=0;v<2600;v++){const E=-9+a()*(r+18),x=-9+a()*(o+18);if(E>=0&&E<=r&&x>=0&&x<=o)continue;const w=E<0?-E:E>r?E-r:0,A=x<0?-x:x>o?x-o:0,S=Math.hypot(w,A);(E<0||x<0)&&S<6.5||c(E,x)||s.some(b=>Math.hypot(E-b.x,x-b.z)<b.r*.6)||a()>1-S/12&&l.push([E,x])}const f=Math.min(4200,l.length),u=new Ws(VM(),new ee({vertexColors:!0,roughness:1,side:sn}),Math.max(1,f),.3,3),d=new H;for(let v=0;v<f;v++){const[E,x]=l[v];lh(E,x,d).multiplyScalar(1.1+a()*.35),u.add(E,t(E,x)-.005,x,a()*os,.8+a()*.7,d)}u.finalize(),u.mesh.castShadow=!1,u.mesh.receiveShadow=!0,n.add(u.mesh);const g=[16315626,16767050,15757466,10976230,16751164].map(v=>new H(v)),_=new H(5212732),p=[],m=(v,E)=>{const x=g[Math.floor(a()*g.length)],w=3+Math.floor(a()*4);for(let A=0;A<w;A++){const S=v+(a()-.5)*.5,b=E+(a()-.5)*.5,T=t(S,b),I=.06+a()*.05,F=new Qt(.008,I,.008);F.translate(S,T+I/2,b),p.push(xt(F,()=>_));const k=new mn(.026+a()*.01,0);k.scale(1,.55,1),k.translate(S,T+I+.008,b),p.push(xt(k,()=>x,.08))}};let M=0;for(let v=0;v<400&&M<42;v++){const E=Math.floor(a()*r),x=Math.floor(a()*o);i.tiles[x*r+E]===0&&(m(E+.15+a()*.7,x+.15+a()*.7),M++)}let y=0;for(let v=0;v<400&&y<30;v++){const E=a()<.5,x=E?r+.8+a()*8:a()*r,w=E?a()*(o+8):o+.8+a()*8;c(x,w)||(m(x,w),y++)}if(p.length){const v=new Dt(pe(p,!1),new ee({vertexColors:!0,roughness:.8}));v.castShadow=!1,n.add(v)}return{group:n,update:()=>u.update()}}function Zu(i,t,e=42){const n=Math.sin(i*12.9898+t*78.233+e)*43758.5453;return n-Math.floor(n)}const ju=(i,t,e)=>{const n=Math.min(1,Math.max(0,(e-i)/(t-i)));return n*n*(3-2*n)},XM=new H(10126424),YM=new H(4155963);function qM(i,t,e){const n=i.width,s=i.height,r=4,o=new xn(n,s,n*r,s*r),a=o.attributes.position,c=new Float32Array(a.count*3),l=new H,h=(_,p)=>{if(_<0||p<0||_>=n||p>=s)return!1;const m=p*n+_;return i.tiles[m]===1&&!e.has(m)},f=(_,p)=>_>=0&&p>=0&&_<n&&p<s&&t.riverCells.has(p*n+_),u=(_,p,m,M)=>{const y=Math.max(m-_,0,_-(m+1)),v=Math.max(M-p,0,p-(M+1));return Math.hypot(y,v)};for(let _=0;_<a.count;_++){const p=a.getX(_)+n/2,m=s/2-a.getY(_),M=Math.min(n-1,Math.max(0,Math.floor(p))),y=Math.min(s-1,Math.max(0,Math.floor(m)));lh(p,m,l),l.multiplyScalar(M+y&1?.97:1.03);let v=9,E=9;for(let w=-1;w<=1;w++)for(let A=-1;A<=1;A++){const S=M+A,b=y+w;h(S,b)&&(v=Math.min(v,u(p,m,S,b))),f(S,b)&&(E=Math.min(E,u(p,m,S,b)))}const x=fi(p*3,m*3,21,2);l.lerp(XM,(1-ju(0,.5,v-(x-.5)*.3))*.5),l.lerp(YM,(1-ju(0,.55,E))*.45),c[_*3]=l.r,c[_*3+1]=l.g,c[_*3+2]=l.b}o.setAttribute("color",new De(c,3));const d=new ee({color:16777215,vertexColors:!0,roughness:.88,metalness:.02,roughnessMap:la(256,35,6),bumpMap:la(256,35,6),bumpScale:.015}),g=new Dt(o,d);return g.rotation.x=-Math.PI/2,g.position.set(n/2,.005,s/2),g.receiveShadow=!0,g}function $M(i,t,e){const n=i.width,s=i.height,r=(()=>{let f=4711;return()=>((f=f*16807%2147483647)-1)/2147483646})(),o=[9078137,10196100,7828588,11050890,7303288].map(f=>new H(f)),a=new H(5929546),c=[],l=(f,u,d,g,_)=>{const p=new mn(g,0);p.scale(1.25,.6,1.1),p.rotateY(r()*Math.PI*2),p.translate(f,u,d);const m=_?a:o[Math.floor(r()*o.length)];c.push(xt(p,()=>m,.1))};for(let f=0;f<s;f++)for(let u=0;u<n;u++){const d=f*n+u;if(i.tiles[d]!==1||t.has(d))continue;for(let _=0;_<5;_++)l(u+.1+r()*.8,.048,f+.1+r()*.8,.025+r()*.03,!1);const g=[[-1,0],[1,0],[0,-1],[0,1]];for(const[_,p]of g){const m=u+_,M=f+p;if(m<0||M<0||m>=n||M>=s)continue;const y=M*n+m;if(!(i.tiles[y]===1||e.has(y)))for(let v=0;v<3;v++){const E=-.38+r()*.76,x=.5+(r()-.5)*.05,w=u+.5+(_!==0?_*x:E),A=f+.5+(p!==0?p*x:E);l(w,.04,A,.05+r()*.05,r()<.2)}}}if(!c.length)return null;const h=new Dt(pe(c,!1),new ee({vertexColors:!0,roughness:.92}));return h.castShadow=!0,h.receiveShadow=!0,h}function ZM(i,t){const e=i.width,n=i.height,s=[],r=new H(8017462),o=new H(6965806),a=new Set,c=(()=>{let g=91;return()=>((g=g*16807%2147483647)-1)/2147483646})(),l=(g,_)=>{const p=_*e+g;return i.tiles[p]===1||t.riverCells.has(p)},h=(g,_)=>{const p=`${g.toFixed(2)},${_.toFixed(2)}`;if(a.has(p))return;a.add(p);const m=new Qt(.06,.3+c()*.04,.06);m.rotateY(c()*.6),m.translate(g,.15,_),s.push(xt(m,()=>c()<.5?r:o,.08))},f=(g,_,p,m)=>{const M=Math.hypot(p-g,m-_),y=Math.abs(p-g)>Math.abs(m-_);for(const v of[.12,.24]){const E=y?new Qt(M,.028,.03):new Qt(.03,.028,M);E.translate((g+p)/2,v,(_+m)/2),s.push(xt(E,()=>o,.08))}},u=.07;for(let g=0;g<e*2;g++){const _=g*.5,p=_+.5;l(Math.min(e-1,Math.floor(_+.25)),n-1)||(h(_,n+u),h(p,n+u),f(_,n+u,p,n+u))}for(let g=0;g<n*2;g++){const _=g*.5,p=_+.5;l(e-1,Math.min(n-1,Math.floor(_+.25)))||(h(e+u,_),h(e+u,p),f(e+u,_,e+u,p))}if(!s.length)return null;const d=new Dt(pe(s,!1),new ee({vertexColors:!0,roughness:.9}));return d.castShadow=!0,d.receiveShadow=!0,d}function jM(i,t,e=Math.PI*.72){const s=fr(t).filter(u=>u.x>t.width);if(s.length===0)return;const r=s.reduce((u,d)=>d.z>u.z?d:u),o=Math.cos(e),a=Math.sin(e),c=r.r+2.2,l=(u,d)=>{const g=u-r.x,_=d-r.z;return[r.x+g*o+_*a,r.z-g*a+_*o]},h=new Set(i.runes);for(const u of i.campfires){for(const d of u.flames)h.add(d);h.add(u.light)}i.group.updateMatrixWorld(!0);const f=new U;i.group.traverse(u=>{if(h.has(u)||!(u instanceof Dt)||!u.geometry)return;if(u.getWorldPosition(f),f.lengthSq()>.5){if(Math.hypot(f.x-r.x,f.z-r.z)<=c){const[m,M]=l(u.position.x,u.position.z);u.position.set(m,u.position.y,M),u.rotation.y+=e}return}const d=u.geometry.clone(),g=d.attributes.position,_=d.attributes.normal;if(!g)return;let p=!1;for(let m=0;m+2<g.count;m+=3){const M=(g.getX(m)+g.getX(m+1)+g.getX(m+2))/3,y=(g.getZ(m)+g.getZ(m+1)+g.getZ(m+2))/3;if(!(Math.hypot(M-r.x,y-r.z)>c)){p=!0;for(let v=0;v<3;v++){const E=m+v,[x,w]=l(g.getX(E),g.getZ(E));if(g.setX(E,x),g.setZ(E,w),_){const A=_.getX(E),S=_.getZ(E);_.setX(E,A*o+S*a),_.setZ(E,-A*a+S*o)}}}}p&&(g.needsUpdate=!0,_&&(_.needsUpdate=!0),d.computeBoundingSphere(),u.geometry=d)})}function KM(i,t,e){const n=new Ye,s=i.width,r=i.height,o=(()=>{let G=5150;return()=>((G=G*16807%2147483647)-1)/2147483646})(),c=fr(i).filter(G=>G.x>s).reduce((G,L)=>!G||L.z>G.z?L:G,null),l=e.extX(r+2.2),h=new U(l+1.5,0,r+2.1),f=new U((l+s)*.52,0,r+3.35),u=new U(s+1.55,0,r+1.55),d=c?new U(c.x-1.35,0,c.z+1.35):new U(s+2.2,0,r*.62),g=new ax([h,f,u,d]),_=[],p=[9143931,10196359,7763310,10722443].map(G=>new H(G)),m=new H(5667400),M=new H(6045222),y=new H(5791339),v=26;for(let G=0;G<=v;G++){const L=G/v,B=g.getPoint(L),K=g.getTangent(L),st=-K.z,gt=K.x,dt=(o()-.5)*.42,ut=B.x+st*dt,V=B.z+gt*dt,it=t(ut,V),mt=new mn(.24+o()*.09,0);mt.scale(1.35,.24,1.05),mt.rotateY(Math.atan2(K.x,K.z)+(o()-.5)*.45),mt.translate(ut,it+.025,V);const ht=p[Math.floor(o()*p.length)];if(_.push(xt(mt,(lt,O)=>O<it+.028&&o()<.35?m:ht,.09)),o()<.65){const lt=o()<.5?-1:1,O=B.x+st*lt*(.42+o()*.25),W=B.z+gt*lt*(.42+o()*.25),et=t(O,W),rt=new mn(.06+o()*.05,0);rt.scale(1.2,.6,1.1),rt.translate(O,et+.03,W),_.push(xt(rt,()=>o()<.3?m:p[2],.1))}}{const G=h.x-.35,L=h.z-.45,B=t(G,L),K=new Qt(.08,.72,.08);K.translate(G,B+.36,L),_.push(xt(K,()=>M,.08));const st=new Qt(.28,.06,.06);st.translate(G+.11,B+.68,L),_.push(xt(st,()=>M,.08));const gt=new Be(.11,.1,4);gt.translate(G+.21,B+.61,L),_.push(xt(gt,()=>y,.08));const dt=new Dt(new Rn(.065,0),new ee({color:16765565,emissive:16747556,emissiveIntensity:1.9,roughness:.2}));dt.position.set(G+.21,B+.51,L),n.add(dt);const ut=new fs(16750899,1.3,4.5,1.6);ut.position.set(G+.21,B+.55,L),n.add(ut)}const E=f.x+.35,x=f.z-.45,w=t(E,x),A=new _e(.72,.84,.11,8);A.translate(E,w+.055,x),_.push(xt(A,(G,L)=>L<w+.07?m:p[0],.12));const S=new _e(.42,.52,.14,8);S.translate(E,w+.17,x),_.push(xt(S,()=>p[1],.1));const b=new ee({color:8246268,emissive:959977,emissiveIntensity:2.1,roughness:.2});for(let G=0;G<4;G++){const L=G/4*Math.PI*2+.45,B=1.05+G%2*.12,K=E+Math.cos(L)*B,st=x+Math.sin(L)*B,gt=t(K,st),dt=.52+G%2*.18,ut=new _e(.08,.13,dt,5);ut.rotateZ((o()-.5)*.18),ut.rotateX((o()-.5)*.18),ut.rotateY(L),ut.translate(K,gt+dt*.48,st),_.push(xt(ut,(it,mt)=>mt<gt+.14?m:y,.12));const V=new Dt(new Rn(.055,0),b);V.scale.set(.8,1.6,.8),V.position.set(K-Math.cos(L)*.09,gt+dt*.58,st-Math.sin(L)*.09),n.add(V)}const T=new Dt(new Rn(.17,0),new ee({color:12248829,emissive:3718648,emissiveIntensity:2.2,roughness:.15,metalness:.1}));T.scale.set(.85,1.55,.85),T.position.set(E,w+.62,x),n.add(T);const I=new fs(3718648,1.6,5.2,1.5);I.position.set(E,w+.68,x),n.add(I);const F=new ee({vertexColors:!0,roughness:.88}),k=[[-1.45,.55,"rock"],[1.35,-.65,"bush"],[-.95,-1.25,"bush"],[1.65,.85,"birch"]];for(const[G,L,B]of k){const K=E+G,st=x+L,gt=t(K,st);if(B==="rock"){const dt=rr(.75,o);dt.translate(K,gt+.06,st),_.push(dt)}else if(B==="bush")for(const dt of jf(1.05,o))dt.translate(K,gt,st),_.push(dt);else for(const dt of ba(.95,o,1))dt.translate(K,gt,st),_.push(dt)}const q=new Dt(pe(_,!1),F);return q.castShadow=!0,q.receiveShadow=!0,n.add(q),{group:n,crystal:T}}function Ku(i,t=new H(4947271),e=new H(14073492)){const n=new Ye,s=i.width,r=i.height,o=rM(i),a=HM(i,o);n.add(a.group);const c=qM(i,o,o.bridgeTiles);n.add(c);const l=[];for(let L=0;L<=s;L++)l.push(L,.012,0,L,.012,r);for(let L=0;L<=r;L++)l.push(0,.012,L,s,.012,L);const h=new Ue;h.setAttribute("position",new re(l,3)),n.add(new rx(h,new Xf({color:14482663,transparent:!0,opacity:.1}))),n.add(o.group);const f=[];for(let L=0;L<r;L++)for(let B=0;B<s;B++){const K=L*s+B;i.tiles[K]===1&&!o.bridgeTiles.has(K)&&f.push([B+.5,L+.5])}const u=new Qt(.97,.05,.97),d=new ee({color:16777215,roughness:.92,bumpMap:la(128,28,3),bumpScale:.02}),g=oM(i,s,r,f);g.attach(u),g.patchMaterial(d);const _=new ni(u,d,Math.max(1,f.length));_.receiveShadow=!0;const p=new qe,m=new H;f.forEach(([L,B],K)=>{p.position.set(L,.022,B),p.rotation.set(0,(Zu(L,B,5)-.5)*.04,0),p.updateMatrix(),_.setMatrixAt(K,p.matrix);const st=.88+Zu(L,B,11)*.22;m.copy(e).multiplyScalar(st),_.setColorAt(K,m)}),_.instanceMatrix.needsUpdate=!0,_.instanceColor&&(_.instanceColor.needsUpdate=!0),n.add(_);const M=$M(i,o.bridgeTiles,o.riverCells);M&&n.add(M),n.add(Jx(i,o.riverColsAtNorth));const y=i.waypoints[i.waypoints.length-1],v=y%s+.5,E=Math.floor(y/s)+.5,x=TM();x.group.position.set(v,0,E);const w=zu(Kf);w.mesh.position.set(v,.02,E),n.add(w.mesh);const A=zu(aM);{const L=i.waypoints[0]%s+.5,B=Math.floor(i.waypoints[0]/s)+.5;A.mesh.position.set(L,.02,B)}n.add(A.mesh);{const L=y%s,B=Math.floor(y/s);let K=Math.PI/2;for(const[st,gt]of[[1,0],[0,1],[0,-1],[-1,0]]){const dt=L+st,ut=B+gt;if(!(dt<0||ut<0||dt>=s||ut>=r)&&i.tiles[ut*s+dt]===1){K=Math.atan2(st,gt);break}}x.group.rotation.y=K}n.add(x.group);const S=[];{const L=i.scatter??[],B=[],K=(()=>{let lt=99;return()=>((lt=lt*16807%2147483647)-1)/2147483646})(),st=lt=>pe(lt,!1),gt=new ee({vertexColors:!0,roughness:.85}),dt=Math.max(24,L.length+1),ut=new Ws(st(ha(1,K)),gt,dt,.03,1),V=new Ws(st(ch(1,K,1)),gt,dt,.03,1),it=new Ws(st(ba(1,K,1)),gt,dt,.035,1),mt=new Ws(st(jf(1,K)),gt,dt,.06,1),ht=new H(1,1,1);for(const lt of L)if(lt.kind==="rock"){const O=rr(lt.scale,K);O.rotateY(lt.rot),O.translate(lt.ox,.1*lt.scale,lt.oz),B.push(O);for(const W of lt.pebbles){const et=rr(W.s,K);et.translate(lt.ox+W.dx,.02,lt.oz+W.dz),B.push(et)}}else lt.kind==="bush"?mt.add(lt.ox,0,lt.oz,lt.rot,lt.scale,ht):(lt.kind==="pine"?ut:lt.kind==="oak"?V:it).add(lt.ox,0,lt.oz,lt.rot,lt.scale,ht);if(B.length>0){const lt=new Dt(pe(B,!1),new ee({vertexColors:!0,roughness:.92}));lt.castShadow=!0,lt.receiveShadow=!0,n.add(lt)}for(const lt of[ut,V,it,mt])lt.finalize(),lt.mesh.castShadow=!0,lt.mesh.receiveShadow=!0,n.add(lt.mesh),S.push(lt)}const b=Wx(i,a.heightAt);jM(b,i,Math.PI*.72),n.add(b.group);const T=KM(i,a.heightAt,o);n.add(T.group);const I=T.crystal.position.y,F=ZM(i,o);F&&n.add(F);const k=WM(i,a.heightAt,o);n.add(k.group);const q=new gM(new U(s/2,0,r/2));n.add(q.group);for(const L of b.campfires)q.addCampfire(L);q.setTower(v,x.topY,E);let G=1;return{root:n,floor:c,path:_,base:x.crystal,shrine:{group:x.group,crystal:x.crystal,light:x.light,flames:x.flames,cracks:x.cracks,crystalHomeY:x.crystalHomeY,crystalBrokenY:x.crystalBrokenY,topY:x.topY},setShrineState:L=>{G=L,q.setShrineRatio(L),w.setIntensity(L)},setTelegraphActive:L=>g.setActive(L),attachFx:L=>q.attachFx(L),update:(L,B=24,K)=>{q.update(L),g.update(L,K),o.update(L),a.update(L),k.update();for(const st of S)st.update();for(const st of b.runes)st.rotation.y=L*1.2;T.crystal.rotation.y=L*1.35,T.crystal.position.y=I+Math.sin(L*2.4)*.05,x.setState(G,L),w.update(L),A.update(L)}}}function JM(i=8,t=6){const e=new Ye;e.add(new lx(13625087,6126154,.85));const n=new dx(16773590,1.8);n.position.set(i+$o.x,$o.y,t+$o.z),n.target.position.set(i,0,t),n.castShadow=!0,n.shadow.mapSize.set(2048,2048);const s=15;return n.shadow.camera.left=-s,n.shadow.camera.right=s,n.shadow.camera.top=s,n.shadow.camera.bottom=-s,n.shadow.camera.near=1,n.shadow.camera.far=60,n.shadow.bias=-4e-4,n.shadow.normalBias=.02,e.add(n),e.add(n.target),e}function QM(i){return new eh(i,.016)}class ty{constructor(t){D(this,"camera",new Tn(40,1,.1,600));D(this,"target",new U(8,0,6));D(this,"distance",24);D(this,"pitch",.7);D(this,"yaw",Math.PI/4);D(this,"last",{x:0,y:0});D(this,"pointers",new Map);D(this,"lastPinch",0);D(this,"invertPan",!0);D(this,"onTap");D(this,"onHover");D(this,"onPointerDown",t=>{this.pointers.set(t.pointerId,{x:t.clientX,y:t.clientY}),this.last={x:t.clientX,y:t.clientY}});D(this,"onPointerMove",t=>{var s;if((s=this.onHover)==null||s.call(this,t),!this.pointers.has(t.pointerId)||this.pointers.size!==1)return;const e=t.clientX-this.last.x,n=t.clientY-this.last.y;this.pan(e,n),this.last={x:t.clientX,y:t.clientY}});D(this,"onPointerUp",t=>{var n;const e=this.pointers.get(t.pointerId);if(this.pointers.delete(t.pointerId),e&&Math.hypot(t.clientX-e.x,t.clientY-e.y)<8&&this.pointers.size===0&&((n=this.onTap)==null||n.call(this,t)),this.pointers.size===1){const s=this.pointers.values().next().value;this.last={x:s.x,y:s.y}}});D(this,"onWheel",t=>{t.preventDefault(),this.distance=Math.max(8,Math.min(55,this.distance*(1+t.deltaY*.001))),this.update()});D(this,"onTouchStart",t=>{if(t.preventDefault(),t.touches.length===2){const[e,n]=[t.touches[0],t.touches[1]];this.lastPinch=Math.hypot(e.clientX-n.clientX,e.clientY-n.clientY),this.last={x:(e.clientX+n.clientX)/2,y:(e.clientY+n.clientY)/2}}});D(this,"onTouchMove",t=>{if(t.preventDefault(),t.touches.length===2){const[e,n]=[t.touches[0],t.touches[1]],s=Math.hypot(e.clientX-n.clientX,e.clientY-n.clientY),r={x:(e.clientX+n.clientX)/2,y:(e.clientY+n.clientY)/2};this.lastPinch>0&&s>0&&(this.distance=Math.max(8,Math.min(55,this.distance*(this.lastPinch/s))),this.update()),this.lastPinch=s,this.pan(r.x-this.last.x,r.y-this.last.y),this.last=r}});D(this,"onTouchEnd",t=>{t.touches.length<2&&(this.lastPinch=0)});this.domElement=t,this.update(),this.bind()}setControls(t){this.invertPan=t}focus(t,e){this.target.set(t,0,e),this.update()}bind(){this.domElement.addEventListener("pointerdown",this.onPointerDown),this.domElement.addEventListener("pointermove",this.onPointerMove),window.addEventListener("pointerup",this.onPointerUp),window.addEventListener("pointercancel",this.onPointerUp),this.domElement.addEventListener("wheel",this.onWheel,{passive:!1}),this.domElement.addEventListener("touchstart",this.onTouchStart,{passive:!1}),this.domElement.addEventListener("touchmove",this.onTouchMove,{passive:!1}),this.domElement.addEventListener("touchend",this.onTouchEnd)}pan(t,e){const n=this.distance*.0016,s=new U(Math.cos(this.yaw),0,Math.sin(this.yaw)).normalize(),r=new U(-s.z,0,s.x),o=this.invertPan?1:-1;this.target.addScaledVector(r,-t*n*o),this.target.addScaledVector(s,e*n*o),this.update()}resize(t,e){t<=0||e<=0||(this.camera.aspect=t/e,this.camera.updateProjectionMatrix())}update(){const t=Math.cos(this.pitch);this.camera.position.set(this.target.x+Math.cos(this.yaw)*t*this.distance,Math.sin(this.pitch)*this.distance,this.target.z+Math.sin(this.yaw)*t*this.distance),this.camera.lookAt(this.target)}pickGrid(t,e){const n=this.domElement.getBoundingClientRect();if(n.width<=0||n.height<=0)return null;const s=(t-n.left)/n.width*2-1,r=-((e-n.top)/n.height)*2+1,o=new U(s,r,.5).unproject(this.camera).sub(this.camera.position).normalize();if(Math.abs(o.y)<1e-4)return null;const a=-this.camera.position.y/o.y;return a<0?null:{x:this.camera.position.x+o.x*a,y:this.camera.position.z+o.z*a}}}const xe=Math.PI*2,_t=(i,t)=>i+Math.random()*(t-i),Co=(i,t)=>[i[0]*t,i[1]*t,i[2]*t],ey=(i,t,e)=>[i[0]+(t[0]-i[0])*e,i[1]+(t[1]-i[1])*e,i[2]+(t[2]-i[2])*e],Ju=[1,1,1],Ro=[1,.95,.75],ny=[1,.78,.32],iy=[.75,.14,.02],Qu=[1,.7,.2],td=[.6,.08,0],xc=[1,.9,.55],ed=[.9,.3,.05],Er=[.8,.97,1],Os=[.15,.45,.95],sy=[.35,.65,.85],nd=[.8,.68,.5],ry=[.55,.55,.6],oy=[.3,.3,.34],ay=[.75,.75,.78];function Qf(i){let t=i>>>0;return()=>{t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}const ua=i=>{const t=Math.round(Math.min(1,Math.max(0,i))*255);return`rgb(${t},${t},${t})`};function $r(i,t,e){const n=document.createElement("canvas");n.width=n.height=i;const s=n.getContext("2d");s.fillStyle="#000",s.fillRect(0,0,i,i),e(s,i);const r=new wa(n);return r.colorSpace=Qn,r.anisotropy=t,r.needsUpdate=!0,r}function Fi(i,t,e,n,s){const r=i.createRadialGradient(t,e,0,t,e,n);for(const[o,a]of s)r.addColorStop(o,ua(a));i.fillStyle=r,i.fillRect(t-n,e-n,n*2,n*2)}const vn={};function t0(){return vn.glow??(vn.glow=$r(128,1,(i,t)=>Fi(i,t/2,t/2,t/2,[[0,1],[.12,.8],[.3,.38],[.55,.12],[.8,.03],[1,0]])))}function cy(){return vn.ring??(vn.ring=$r(256,4,(i,t)=>Fi(i,t/2,t/2,t/2,[[0,.12],[.45,.04],[.68,.3],[.84,.92],[.89,1],[.94,.4],[1,0]])))}function ly(){return vn.frost??(vn.frost=$r(256,4,(i,t)=>{Fi(i,t/2,t/2,t/2,[[0,.5],[.4,.15],[1,0]]),i.save(),i.translate(t/2,t/2),i.globalCompositeOperation="lighter",i.lineCap="round",i.shadowColor="#fff",i.shadowBlur=t*.03;const e=t*.44;for(let n=0;n<6;n++){i.save(),i.rotate(n*Math.PI/3),i.strokeStyle=ua(.95),i.lineWidth=t*.014,i.beginPath(),i.moveTo(0,0),i.lineTo(0,-e),i.stroke();for(const[s,r]of[[.38,.26],[.62,.18],[.8,.1]]){const o=-e*s;i.lineWidth=t*.009,i.beginPath(),i.moveTo(0,o),i.lineTo(r*e*.75,o-r*e*.55),i.moveTo(0,o),i.lineTo(-r*e*.75,o-r*e*.55),i.stroke()}i.restore()}i.strokeStyle=ua(.4),i.lineWidth=t*.008,i.beginPath(),i.arc(0,0,e*.96,0,xe),i.stroke(),i.restore()}))}function hy(){return vn.puff??(vn.puff=$r(128,1,(i,t)=>{const e=Qf(7);i.globalCompositeOperation="lighter";for(let n=0;n<16;n++){const s=e()*xe,r=e()*.2*t,o=(.14+e()*.12)*t;Fi(i,t/2+Math.cos(s)*r,t/2+Math.sin(s)*r,o,[[0,.28],[.5,.14],[1,0]])}i.globalCompositeOperation="multiply",Fi(i,t/2,t/2,t/2,[[0,1],[.7,.85],[1,0]])}))}function uy(){return vn.decal??(vn.decal=$r(256,4,(i,t)=>{const e=Qf(11);i.globalCompositeOperation="lighter";for(let n=0;n<12;n++){const s=e()*xe,r=e()*.22*t,o=(.08+e()*.1)*t;Fi(i,t/2+Math.cos(s)*r,t/2+Math.sin(s)*r,o,[[0,.5],[.6,.25],[1,0]])}Fi(i,t/2,t/2,t*.3,[[0,.9],[.5,.4],[1,0]]),i.strokeStyle=ua(.7),i.lineCap="round";for(let n=0;n<10;n++){let s=n/10*xe+(e()-.5)*.4,r=t/2,o=t/2;i.lineWidth=1.2+e()*1.2,i.beginPath(),i.moveTo(r,o);const a=4,c=(.28+e()*.18)*t;for(let l=0;l<a;l++)s+=(e()-.5)*.7,r+=Math.cos(s)*c/a,o+=Math.sin(s)*c/a,i.lineTo(r,o);i.stroke()}i.globalCompositeOperation="multiply",Fi(i,t/2,t/2,t/2,[[0,1],[.8,1],[1,0]])}))}function e0(i,t,e,n,s){let r=1;return i>s&&n!==0&&(r=Math.pow(Math.max(0,(1-i)/(1-s)),n)),e>0&&t<e&&(r*=t/e),r}function n0(i,t,e,n,s,r){const o=new Fe({map:t,transparent:!0,depthWrite:!1,blending:e,fog:!1});r&&(o.polygonOffset=!0,o.polygonOffsetFactor=-2,o.polygonOffsetUnits=-2);const a=new ni(i,o,n);return a.instanceMatrix.setUsage(_n),a.instanceColor=new rn(new Float32Array(n*3),3),a.instanceColor.setUsage(_n),a.count=0,a.frustumCulled=!1,a.castShadow=!1,a.receiveShadow=!1,a.renderOrder=s,a}const zs=25;class id{constructor(t,e,n,s){D(this,"mesh");D(this,"d");D(this,"n",0);this.cap=t,this.mesh=n0(new xn(1,1),e,n,t,s,!1),this.d=new Float32Array(t*zs)}emit(t){if(this.n>=this.cap)return;const e=this.d,n=this.n++*zs,s=t.c1??t.c0;e[n+0]=t.x,e[n+1]=t.y,e[n+2]=t.z,e[n+3]=t.vx??0,e[n+4]=t.vy??0,e[n+5]=t.vz??0,e[n+6]=0,e[n+7]=Math.max(.001,t.life),e[n+8]=t.size,e[n+9]=t.size1??t.size,e[n+10]=t.c0[0],e[n+11]=t.c0[1],e[n+12]=t.c0[2],e[n+13]=s[0],e[n+14]=s[1],e[n+15]=s[2],e[n+16]=t.drag??0,e[n+17]=t.gravity??0,e[n+18]=t.stretch??0,e[n+19]=t.rot??0,e[n+20]=t.spin??0,e[n+21]=t.gain??1,e[n+22]=t.fadeIn??0,e[n+23]=t.fadePow??2,e[n+24]=Math.min(.99,t.hold??0)}update(t,e){const n=e[0],s=e[1],r=e[2],o=e[4],a=e[5],c=e[6],l=e[8],h=e[9],f=e[10],u=this.d,d=this.mesh.instanceMatrix.array,g=this.mesh.instanceColor.array;let _=0;for(;_<this.n;){const p=_*zs,m=u[p+6]+t,M=u[p+7];if(m>=M){const dt=--this.n;_!==dt&&u.copyWithin(p,dt*zs,dt*zs+zs);continue}u[p+6]=m;let y=u[p+3],v=u[p+4],E=u[p+5];const x=u[p+16];if(x>0){const dt=Math.exp(-x*t);y*=dt,v*=dt,E*=dt}const w=u[p+17];v+=w*t;let A=u[p+0]+y*t,S=u[p+1]+v*t,b=u[p+2]+E*t;w<0&&S<.03&&(S=.03,v=-v*.3,y*=.6,E*=.6),u[p+0]=A,u[p+1]=S,u[p+2]=b,u[p+3]=y,u[p+4]=v,u[p+5]=E;const T=m/M,I=1-(1-T)*(1-T),F=u[p+8]+(u[p+9]-u[p+8])*I;let k,q,G=F,L=F;const B=u[p+18];let K=!1;if(B>0){const dt=y*n+v*s+E*r,ut=y*o+v*a+E*c,V=Math.hypot(dt,ut);V>.05&&(k=dt/V,q=ut/V,G=F*(1+B*V),L=F*.5,K=!0)}if(!K){const dt=u[p+19]+u[p+20]*m;k=Math.cos(dt),q=Math.sin(dt)}const st=_*16;d[st]=(n*k+o*q)*G,d[st+1]=(s*k+a*q)*G,d[st+2]=(r*k+c*q)*G,d[st+3]=0,d[st+4]=(-n*q+o*k)*L,d[st+5]=(-s*q+a*k)*L,d[st+6]=(-r*q+c*k)*L,d[st+7]=0,d[st+8]=l,d[st+9]=h,d[st+10]=f,d[st+11]=0,d[st+12]=A,d[st+13]=S,d[st+14]=b,d[st+15]=1;const gt=e0(T,m,u[p+22],u[p+23],u[p+24])*u[p+21];g[_*3]=(u[p+10]+(u[p+13]-u[p+10])*T)*gt,g[_*3+1]=(u[p+11]+(u[p+14]-u[p+11])*T)*gt,g[_*3+2]=(u[p+12]+(u[p+15]-u[p+12])*T)*gt,_++}this.mesh.count=this.n,this.mesh.instanceMatrix.needsUpdate=!0,this.mesh.instanceColor.needsUpdate=!0}clear(){this.n=0,this.mesh.count=0}dispose(){this.mesh.geometry.dispose(),this.mesh.material.dispose(),this.mesh.dispose()}}const ks=20;class Mc{constructor(t,e,n,s){D(this,"mesh");D(this,"d");D(this,"n",0);this.cap=t;const r=new xn(2,2);r.rotateX(-Math.PI/2),this.mesh=n0(r,e,n,t,s,!0),this.d=new Float32Array(t*ks)}emit(t){if(this.n>=this.cap)return;const e=this.d,n=this.n++*ks,s=t.c1??t.c0;e[n+0]=t.x,e[n+1]=t.y??.08,e[n+2]=t.z,e[n+3]=0,e[n+4]=Math.max(.001,t.life),e[n+5]=t.size,e[n+6]=t.size1??t.size,e[n+7]=t.c0[0],e[n+8]=t.c0[1],e[n+9]=t.c0[2],e[n+10]=s[0],e[n+11]=s[1],e[n+12]=s[2],e[n+13]=t.rot??0,e[n+14]=t.spin??0,e[n+15]=t.gain??1,e[n+16]=t.fadeIn??0,e[n+17]=t.fadePow??1.5,e[n+18]=Math.min(.99,t.hold??0)}update(t){const e=this.d,n=this.mesh.instanceMatrix.array,s=this.mesh.instanceColor.array;let r=0;for(;r<this.n;){const o=r*ks,a=e[o+3]+t,c=e[o+4];if(a>=c){const m=--this.n;r!==m&&e.copyWithin(o,m*ks,m*ks+ks);continue}e[o+3]=a;const l=a/c,h=1-(1-l)*(1-l),f=e[o+5]+(e[o+6]-e[o+5])*h,u=e[o+13]+e[o+14]*a,d=Math.cos(u)*f,g=Math.sin(u)*f,_=r*16;n[_]=d,n[_+1]=0,n[_+2]=-g,n[_+3]=0,n[_+4]=0,n[_+5]=1,n[_+6]=0,n[_+7]=0,n[_+8]=g,n[_+9]=0,n[_+10]=d,n[_+11]=0,n[_+12]=e[o+0],n[_+13]=e[o+1],n[_+14]=e[o+2],n[_+15]=1;const p=e0(l,a,e[o+16],e[o+17],e[o+18])*e[o+15];s[r*3]=(e[o+7]+(e[o+10]-e[o+7])*l)*p,s[r*3+1]=(e[o+8]+(e[o+11]-e[o+8])*l)*p,s[r*3+2]=(e[o+9]+(e[o+12]-e[o+9])*l)*p,r++}this.mesh.count=this.n,this.mesh.instanceMatrix.needsUpdate=!0,this.mesh.instanceColor.needsUpdate=!0}clear(){this.n=0,this.mesh.count=0}dispose(){this.mesh.geometry.dispose(),this.mesh.material.dispose(),this.mesh.dispose()}}const dy={bomb:.5,bullet:.45,frost:.55},fy={bomb:.1,bullet:.08,frost:.1};class py{constructor(){D(this,"meshes");D(this,"glow");D(this,"smoke");D(this,"rings");D(this,"frost");D(this,"decals");D(this,"trails",new Map);D(this,"lastDt",1/60);this.decals=new Mc(48,uy(),sa,1),this.smoke=new id(512,hy(),sa,2),this.rings=new Mc(64,cy(),on,3),this.frost=new Mc(32,ly(),on,3),this.glow=new id(2048,t0(),on,4),this.meshes=[this.decals.mesh,this.smoke.mesh,this.rings.mesh,this.frost.mesh,this.glow.mesh]}emitGlow(t){this.glow.emit(t)}emitSmoke(t){this.smoke.emit(t)}update(t,e){this.lastDt=Math.max(.001,t),e.updateMatrixWorld();const n=e.matrixWorld.elements;this.glow.update(t,n),this.smoke.update(t,n),this.rings.update(t),this.frost.update(t),this.decals.update(t)}burst(t,e,n,s,r,o,a,c,l=10,h=1){for(let f=0;f<l;f++){const u=_t(0,xe),d=_t(.4,1),g=s*_t(.5,1);this.glow.emit({x:t,y:e,z:n,vx:Math.cos(u)*g,vy:d*g,vz:Math.sin(u)*g,life:r*_t(.6,1),size:.16*h*_t(.75,1.25),size1:.03*h,c0:[o,a,c],c1:[o*.3,a*.3,c*.3],drag:1.2,gravity:-6,stretch:.5,fadePow:1.5})}}spawn(t,e,n,s,r,o,a,c,l,h,f=1){this.glow.emit({x:t,y:e,z:n,vx:s,vy:r,vz:o,life:a,size:.16*f,size1:.03*f,c0:[c,l,h],c1:[c*.6,l*.5,h*.4],fadePow:1})}ring(t,e,n,s,r,o,a,c){this.rings.emit({x:t,y:e,z:n,life:r,size:s*.15,size1:s,c0:[o,a,c],fadePow:1.5,fadeIn:.02})}projectile(t,e,n,s,r){const o=r??dy[t]??.45,a=this.glow,c=this.lastDt*1.6;switch(t){case"bomb":a.emit({x:n,y:o+.1,z:s,life:c,size:.34,c0:[1,.55,.15],gain:.8,fadePow:0});break;case"frost":a.emit({x:n,y:o,z:s,life:c,size:.5,c0:[.5,.85,1],gain:.7,fadePow:0});break;case"bullet":a.emit({x:n,y:o,z:s,life:c,size:.42,c0:[1,.35,.12],gain:1,fadePow:0}),a.emit({x:n,y:o,z:s,life:c,size:.22,c0:Ro,gain:1.1,fadePow:0});break}let l=this.trails.get(e);if(!l){l={x:n,y:o,z:s,acc:0},this.trails.set(e,l);return}const h=n-l.x,f=s-l.z,u=Math.hypot(h,f),d=fy[t]??.16;if(u>1e-4){let g=d-l.acc,_=0;for(;g<=u&&_<8;){const p=g/u;this.trailPuff(t,l.x+h*p,o,l.z+f*p),g+=d,_++}l.acc=(l.acc+u)%d}l.x=n,l.z=s}trailPuff(t,e,n,s){switch(t){case"bomb":this.glow.emit({x:e,y:n+_t(-.02,.06),z:s,vx:_t(-.3,.3),vy:_t(.2,.7),vz:_t(-.3,.3),life:_t(.25,.45),size:.12,size1:.02,c0:Qu,c1:td,gravity:-2,drag:1}),Math.random()<.5&&this.smoke.emit({x:e,y:n,z:s,vy:.4,life:.5,size:.12,size1:.36,c0:[.3,.3,.33],gain:.6,fadePow:1,rot:_t(0,xe),spin:_t(-1,1)});break;case"frost":this.glow.emit({x:e,y:n,z:s,vx:_t(-.25,.25),vy:_t(0,.3),vz:_t(-.25,.25),life:_t(.35,.55),size:.08,size1:.01,c0:[.9,1,1],c1:Os,drag:1});break;case"bullet":this.glow.emit({x:e,y:n,z:s,life:.16,size:.24,size1:.04,c0:[1,.28,.08],c1:[.85,.08,.02],gain:.95,fadePow:1.2}),this.glow.emit({x:e,y:n,z:s,life:.12,size:.11,size1:.02,c0:Ro,c1:xc,gain:1,fadePow:1.3});break;default:this.smoke.emit({x:e,y:n,z:s,life:.35,size:.1,size1:.28,c0:[.3,.3,.32],gain:.5,fadePow:1,rot:_t(0,xe)})}}syncProjectiles(t){for(const e of this.trails.keys())t.has(e)||this.trails.delete(e)}impact(t,e,n,s=0){switch(t){case"bomb":return this.explosion(e,n,Math.max(1,s));case"frost":return this.frostNova(e,n);case"bullet":return this.bulletHit(e,n);default:return this.cannonHit(e,n,s>0?s:.8)}}explosion(t,e,n){const s=this.glow;s.emit({x:t,y:.45,z:e,life:.16,size:n*1.4,size1:n*2.3,c0:Ro,c1:[1,.55,.15],fadePow:1.6}),s.emit({x:t,y:.4,z:e,life:.1,size:n*.8,size1:n*1.2,c0:Ju,fadePow:1});for(let r=0;r<9;r++){const o=_t(0,xe),a=_t(0,n*.3),c=_t(.4,1.6);s.emit({x:t+Math.cos(o)*a,y:_t(.2,.45),z:e+Math.sin(o)*a,vx:Math.cos(o)*c,vy:_t(.8,2.2),vz:Math.sin(o)*c,life:_t(.45,.8),size:_t(.35,.5),size1:_t(.8,1.2)*n*.6,c0:ny,c1:iy,drag:2.6,gravity:1.4,rot:_t(0,xe),spin:_t(-2,2),gain:.85,fadePow:1.5})}for(let r=0;r<16;r++){const o=_t(0,xe),a=_t(3,6.5);s.emit({x:t,y:.4,z:e,vx:Math.cos(o)*a,vy:_t(1.5,4.5),vz:Math.sin(o)*a,life:_t(.5,.95),size:.12,size1:.04,c0:Qu,c1:td,drag:1,gravity:-7,stretch:.7,fadePow:1.3})}for(let r=0;r<6;r++){const o=_t(0,xe),a=_t(0,n*.4),c=_t(.2,.7);this.smoke.emit({x:t+Math.cos(o)*a,y:.3,z:e+Math.sin(o)*a,vx:Math.cos(o)*c,vy:_t(.5,1.1),vz:Math.sin(o)*c,life:_t(1,1.6),size:.5,size1:_t(1.1,1.7)*n*.8,c0:ry,c1:oy,drag:1.4,gain:.75,fadeIn:.15,fadePow:1.2,rot:_t(0,xe),spin:_t(-.8,.8)})}this.ring(t,.09,e,n*.95,.42,1,.62,.25),this.ring(t,.1,e,n*.55,.26,1,.9,.6),this.decals.emit({x:t,y:.04,z:e,life:4.5,size:n*.85,size1:n*.95,c0:ay,rot:_t(0,xe),fadeIn:.04,fadePow:1,hold:.45})}frostNova(t,e,n=1.2){const s=this.glow;s.emit({x:t,y:.45,z:e,life:.16,size:n*1.1,size1:n*1.5,c0:Er,c1:[.3,.7,1],fadePow:1.6});for(let r=0;r<14;r++){const o=_t(0,xe),a=_t(2.5,4.5);s.emit({x:t,y:.4,z:e,vx:Math.cos(o)*a,vy:_t(.6,2.5),vz:Math.sin(o)*a,life:_t(.45,.8),size:.12,size1:.04,c0:Er,c1:Os,drag:1.3,gravity:-4,stretch:.7,fadePow:1.3})}for(let r=0;r<10;r++){const o=_t(0,xe),a=_t(0,n*.9);s.emit({x:t+Math.cos(o)*a,y:_t(.1,.4),z:e+Math.sin(o)*a,vx:_t(-.1,.1),vy:_t(.2,.6),vz:_t(-.1,.1),life:_t(.7,1.2),size:.1,size1:.02,c0:[.9,1,1],c1:Os,drag:.5,fadeIn:.05,fadePow:1})}for(let r=0;r<5;r++){const o=_t(0,xe),a=_t(0,n*.5);s.emit({x:t+Math.cos(o)*a,y:.25,z:e+Math.sin(o)*a,vy:.3,life:.8,size:.5,size1:1.1,c0:sy,gain:.35,drag:1.5,rot:_t(0,xe),spin:_t(-.5,.5),fadeIn:.05})}this.frost.emit({x:t,y:.07,z:e,life:1.3,size:.35,size1:n*1.7,c0:Er,c1:Os,rot:_t(0,xe),spin:.5,fadeIn:.03,fadePow:1.4,hold:.15}),this.ring(t,.09,e,n,.38,.5,.9,1),this.ring(t,.1,e,n*.45,.2,.8,.97,1)}frostAura(t,e,n){if(Math.random()<n*7){const s=_t(0,xe),r=_t(.08,.36);this.glow.emit({x:t+Math.cos(s)*r,y:_t(.12,.55),z:e+Math.sin(s)*r,vx:_t(-.08,.08),vy:_t(.25,.55),vz:_t(-.08,.08),life:_t(.45,.75),size:.11,size1:.02,c0:Er,c1:Os,gain:.85,fadeIn:.06,fadePow:1.2})}Math.random()<n*2.2&&this.frost.emit({x:t,y:.06,z:e,life:.55,size:.42,size1:.56,c0:Er,c1:Os,rot:_t(0,xe),spin:.4,gain:.55,fadeIn:.05,fadePow:1.3})}bulletHit(t,e){const n=this.glow;n.emit({x:t,y:.45,z:e,life:.09,size:.5,size1:.85,c0:[1,.97,.8],c1:[1,.7,.3],fadePow:1.5});for(let s=0;s<7;s++){const r=_t(0,xe),o=_t(3,6.5);n.emit({x:t,y:.45,z:e,vx:Math.cos(r)*o,vy:_t(.5,3),vz:Math.sin(r)*o,life:_t(.14,.28),size:.1,size1:.03,c0:xc,c1:ed,drag:1,gravity:-7,stretch:.8,fadePow:1})}this.ring(t,.09,e,.38,.16,1,.85,.5),this.smoke.emit({x:t,y:.4,z:e,vy:.5,life:.45,size:.15,size1:.38,c0:[.35,.35,.38],gain:.6,fadePow:1,rot:_t(0,xe)})}cannonHit(t,e,n){const s=this.glow;s.emit({x:t,y:.35,z:e,life:.12,size:n*1.1,size1:n*1.5,c0:[1,.85,.55],c1:[1,.55,.2],fadePow:1.5});for(let r=0;r<6;r++){const o=_t(0,xe),a=_t(.8,1.8);s.emit({x:t,y:.2,z:e,vx:Math.cos(o)*a,vy:_t(.2,.6),vz:Math.sin(o)*a,life:_t(.45,.7),size:.3,size1:.7,c0:nd,c1:Co(nd,.5),drag:2.5,gain:.35,fadePow:1.2,rot:_t(0,xe),spin:_t(-1,1)})}for(let r=0;r<8;r++){const o=_t(0,xe),a=_t(2.5,5);s.emit({x:t,y:.3,z:e,vx:Math.cos(o)*a,vy:_t(1,3.5),vz:Math.sin(o)*a,life:_t(.22,.4),size:.1,size1:.03,c0:xc,c1:ed,drag:1,gravity:-9,stretch:.7,fadePow:1})}this.ring(t,.08,e,n*1.05,.28,.95,.8,.55),this.decals.emit({x:t,y:.04,z:e,life:3,size:n*.7,size1:n*.75,c0:[.6,.6,.62],rot:_t(0,xe),fadeIn:.03,fadePow:1,hold:.4})}enemyDeath(t,e,n,s,r,o=1){const a=[Math.min(1,n*1.4+.15),Math.min(1,s*1.4+.15),Math.min(1,r*1.4+.15)],c=this.glow;c.emit({x:t,y:.35*o,z:e,life:.12,size:.8*o,size1:1.3*o,c0:ey(Ju,a,.4),c1:a,fadePow:1.5});const l=Math.round(10+6*(o-1));for(let h=0;h<l;h++){const f=_t(0,xe),u=_t(1.6,3.4)*Math.sqrt(o);c.emit({x:t,y:.3*o,z:e,vx:Math.cos(f)*u,vy:_t(.8,3)*Math.sqrt(o),vz:Math.sin(f)*u,life:_t(.35,.6),size:_t(.14,.2)*o,size1:.02,c0:a,c1:Co(a,.25),drag:1.4,gravity:-7,stretch:.5,fadePow:1.3})}for(let h=0;h<6;h++){const f=_t(0,xe),u=_t(3,5.5);c.emit({x:t,y:.35*o,z:e,vx:Math.cos(f)*u,vy:_t(1,3),vz:Math.sin(f)*u,life:_t(.2,.35),size:.1,size1:.03,c0:Ro,c1:a,drag:1,gravity:-7,stretch:.8})}c.emit({x:t,y:.4*o,z:e,vy:1,life:.5,size:.4*o,size1:.9*o,c0:Co(a,.8),c1:Co(a,.2),gain:.5,drag:2,fadePow:1.5}),this.ring(t,.08,e,.55*o,.3,a[0]*.9,a[1]*.9,a[2]*.9);for(let h=0;h<2;h++)this.smoke.emit({x:t,y:.3,z:e,vy:_t(.4,.8),life:.7,size:.3*o,size1:.7*o,c0:[.35,.35,.4],gain:.5,drag:1,fadeIn:.05,fadePow:1,rot:_t(0,xe)})}clear(){this.glow.clear(),this.smoke.clear(),this.rings.clear(),this.frost.clear(),this.decals.clear(),this.trails.clear()}dispose(){this.glow.dispose(),this.smoke.dispose(),this.rings.dispose(),this.frost.dispose(),this.decals.dispose()}}class my{constructor(t,e,n,s){D(this,"tileMesh");D(this,"rangeRing");D(this,"hoverCol",-1);D(this,"hoverRow",-1);D(this,"hoverValid",!0);D(this,"buildTarget",null);D(this,"blockerPreview");this.scene=t,this.camera=e,this.sim=n,this.ctxProvider=s,this.tileMesh=new Dt(new Qt(.95,.06,.95),new ee({color:16777215,transparent:!0,opacity:.6,emissive:16777215,emissiveIntensity:.35})),this.tileMesh.position.y=.03,this.scene.add(this.tileMesh),this.rangeRing=new Dt(new xn(2,2),new Fe({map:this.makeRangeRingTexture(),color:8246268,transparent:!0,opacity:.85,blending:on,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2})),this.rangeRing.rotation.x=-Math.PI/2,this.scene.add(this.rangeRing),this.blockerPreview=new Dt(new ih(.16,.3,20),new Fe({color:3900150,transparent:!0,opacity:.9,blending:on,depthWrite:!1,side:sn,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2})),this.blockerPreview.rotation.x=-Math.PI/2,this.blockerPreview.position.y=.06,this.blockerPreview.visible=!1,this.scene.add(this.blockerPreview)}makeRangeRingTexture(){const e=document.createElement("canvas");e.width=e.height=256;const n=e.getContext("2d"),s=n.createRadialGradient(256/2,256/2,0,256/2,256/2,256/2);s.addColorStop(0,"rgba(255,255,255,0.03)"),s.addColorStop(.78,"rgba(255,255,255,0.08)"),s.addColorStop(.92,"rgba(255,255,255,0.35)"),s.addColorStop(.965,"rgba(255,255,255,0.95)"),s.addColorStop(.99,"rgba(255,255,255,0.4)"),s.addColorStop(1,"rgba(255,255,255,0.0)"),n.fillStyle=s,n.fillRect(0,0,256,256);const r=new wa(e);return r.needsUpdate=!0,r}updateHover(t,e){const n=this.camera.pickGrid(t,e);if(!n){this.hoverCol=this.hoverRow=-1,this.hoverValid=!0;return}const s=Math.floor(n.x),r=Math.floor(n.y);this.hoverCol=s,this.hoverRow=r,this.buildTarget&&this.buildTarget.kind==="building"?this.hoverValid=Nc(this.sim,this.ctxProvider(),s,r,this.buildTarget.defId):this.hoverValid=kl(this.sim,this.ctxProvider(),s,r)}clearHover(){this.hoverCol=this.hoverRow=-1}setBuildTarget(t){this.buildTarget=t,t||(this.blockerPreview.visible=!1)}clearBuildMode(){this.buildTarget=null,this.blockerPreview.visible=!1}update(t){var a;if(this.hoverCol>=0){this.tileMesh.visible=!0,this.tileMesh.position.set(this.hoverCol+.5,.03,this.hoverRow+.5);const c=this.hoverValid?new H(4513126):new H(14500915),l=this.tileMesh.material;l.color.copy(c),l.emissive.copy(c)}else this.tileMesh.visible=!1;let e=!1,n=0,s=0,r=0;if(t?(e=!t.noRing,n=t.col+.5,s=t.row+.5,r=t.range):this.buildTarget&&this.buildTarget.kind==="tower"&&this.hoverCol>=0&&(e=!0,n=this.hoverCol+.5,s=this.hoverRow+.5,r=ze[this.buildTarget.defId].range),this.rangeRing.visible=e,e){this.rangeRing.position.set(n,.05,s);const c=Math.max(.5,r);this.rangeRing.scale.set(c,c,c)}let o=!1;if(this.buildTarget&&this.buildTarget.kind==="building"&&((a=Qe[this.buildTarget.defId])!=null&&a.needsAdjacentPath)){const c=t?t.col:this.hoverCol,l=t?t.row:this.hoverRow;if(c>=0){const h=this.ctxProvider(),u=Nc(this.sim,h,c,l,this.buildTarget.defId)?zl(h.map,this.sim.blockers,c,l):null;if(u!=null){const d=h.map.width;this.blockerPreview.position.set(u%d+.5,.06,Math.floor(u/d)+.5),o=!0}}}this.blockerPreview.visible=o}}class gy{constructor(t,e,n,s){D(this,"selected",null);D(this,"tierBadges",new Map);D(this,"tmpVec",new U);this.camera=t,this.canvas=e,this.fx=n,this.sim=s}setSelected(t,e,n,s=!1){this.selected={col:t,row:e,range:n,noRing:s}}clearSelected(){this.selected=null}getSelected(){return this.selected}updateFloatPanel(){const t=document.getElementById("floatpanel");if(!t||!this.selected)return;const{col:e,row:n}=this.selected;this.tmpVec.set(e+.5,1.15,n+.5).project(this.camera.camera);const s=this.canvas.clientWidth||window.innerWidth,r=this.canvas.clientHeight||window.innerHeight,o=(this.tmpVec.x*.5+.5)*s,a=(-this.tmpVec.y*.5+.5)*r,c=(t.offsetWidth||230)*.5+10,l=Math.max(c,Math.min(s-c,o)),h=a<(t.offsetHeight||190)+56;t.classList.toggle("flipped",h);const f=h?"18px":"-100%";t.style.transform=`translate(${l.toFixed(1)}px, ${a.toFixed(1)}px) translate(-50%, ${f})`}updateTierBadges(){const t=document.getElementById("hud");if(!t)return;const e=this.canvas.clientWidth||window.innerWidth,n=this.canvas.clientHeight||window.innerHeight,s=new Set,{Tower:r,Position:o}=this.sim.comps;for(const a of this.sim.world.query(r,o)){const c=a.get(r);if(c.tier<=0)continue;s.add(a.id);let l=this.tierBadges.get(a.id);l||(l=document.createElement("div"),l.className="tower-lvl-badge",t.appendChild(l),this.tierBadges.set(a.id,l));const h=`Lv ${c.tier+1}`;l.textContent!==h&&(l.textContent=h);const f=a.get(o);this.tmpVec.set(f.x,1.48,f.z??f.y).project(this.camera.camera);const u=(this.tmpVec.x*.5+.5)*e,d=(-this.tmpVec.y*.5+.5)*n;l.style.transform=`translate3d(${u.toFixed(1)}px, ${d.toFixed(1)}px, 0) translate(-50%, -100%)`}for(const[a,c]of this.tierBadges)s.has(a)||(c.remove(),this.tierBadges.delete(a))}spawnLevelPop(t,e){this.fx.burst(t+.5,.7,e+.5,2.8,.7,1,.85,.35);const n=document.getElementById("hud");if(!n)return;const s=document.createElement("div");s.className="tierpop",s.textContent="+1",this.tmpVec.set(t+.5,1.1,e+.5).project(this.camera.camera);const r=this.canvas.clientWidth||window.innerWidth,o=this.canvas.clientHeight||window.innerHeight;s.style.setProperty("--tx",`${((this.tmpVec.x*.5+.5)*r).toFixed(1)}px`),s.style.setProperty("--ty",`${((-this.tmpVec.y*.5+.5)*o).toFixed(1)}px`),n.appendChild(s),setTimeout(()=>s.remove(),1050)}}class Dn{constructor(t,e,n){D(this,"mesh");D(this,"indexById",new Map);D(this,"freeList",[]);this.geometry=t,this.maxInstances=n,this.mesh=new ni(t,e,n),this.mesh.instanceMatrix.setUsage(_n),this.mesh.count=0,this.mesh.frustumCulled=!1,this.mesh.castShadow=!0,this.mesh.receiveShadow=!0}get instanceCount(){return this.mesh.count}upsert(t,e,n,s=1){let r=this.indexById.get(t);if(r===void 0){if(r=this.freeList.length?this.freeList.pop():this.mesh.count,r>=this.maxInstances)throw new Error("InstancedManager overflow");this.indexById.set(t,r),this.mesh.count=Math.max(this.mesh.count,r+1)}const o=this.mesh.instanceMatrix.array,a=r*16;return o[a+0]=s,o[a+1]=0,o[a+2]=0,o[a+3]=0,o[a+4]=0,o[a+5]=s,o[a+6]=0,o[a+7]=0,o[a+8]=0,o[a+9]=0,o[a+10]=s,o[a+11]=0,o[a+12]=e.x,o[a+13]=e.y,o[a+14]=e.z??0,o[a+15]=1,this.mesh.instanceMatrix.needsUpdate=!0,this.mesh.setColorAt(r,n),this.mesh.instanceColor&&(this.mesh.instanceColor.needsUpdate=!0),r}place(t,e,n,s){let r=this.indexById.get(t);if(r===void 0){if(r=this.freeList.length?this.freeList.pop():this.mesh.count,r>=this.maxInstances)throw new Error("InstancedManager overflow");this.indexById.set(t,r),this.mesh.count=Math.max(this.mesh.count,r+1)}const o=this.mesh.instanceMatrix.array,a=r*16,c=n.elements;for(let l=0;l<16;l++)o[a+l]=c[l];return this.mesh.instanceMatrix.needsUpdate=!0,this.mesh.setColorAt(r,s),this.mesh.instanceColor&&(this.mesh.instanceColor.needsUpdate=!0),r}remove(t){const e=this.indexById.get(t);if(e===void 0)return;this.indexById.delete(t),this.freeList.push(e);const n=this.mesh.instanceMatrix.array,s=e*16;n[s+0]=0,n[s+1]=0,n[s+2]=0,n[s+4]=0,n[s+5]=0,n[s+6]=0,n[s+8]=0,n[s+9]=0,n[s+10]=0,this.mesh.instanceMatrix.needsUpdate=!0}syncActive(t){for(const e of this.indexById.keys())t.has(e)||this.remove(e)}clear(){this.indexById.clear(),this.freeList=[],this.mesh.count=0,this.mesh.instanceMatrix.needsUpdate=!0}dispose(){this.geometry.dispose(),this.mesh.material.dispose(),this.mesh.dispose()}}function _y(i=.35){return new mn(i,0)}function vy(i=.5){return new _e(.012,.03,i,5)}function Po(i,t){const e=i.toNonIndexed(),n=e.attributes.position.count,s=new Float32Array(n*3),r=new H(t);for(let o=0;o<n;o++)s[o*3+0]=r.r,s[o*3+1]=r.g,s[o*3+2]=r.b;return e.setAttribute("color",new De(s,3)),e}function xy(){const i=new yi(.13,10,8),t=new an(.128,.018,5,12);t.rotateX(Math.PI/2);const e=new _e(.018,.026,.09,5);e.translate(0,.16,0);const n=new yi(.032,6,4);return n.translate(0,.215,0),pe([Po(i,2829877),Po(t,4867128),Po(e,9080728),Po(n,16754240)],!1)}function My(i=.6,t=5){let e=777;const n=()=>((e=e*16807%2147483647)-1)/2147483646,s=[];for(let u=0;u<=t;u++){const d=u/t,g=u===0||u===t?0:(n()-.5)*.14,_=u===0||u===t?0:(n()-.5)*.14;s.push(new U(g,-i/2+d*i,_))}const r=new U(0,1,0),o=[],a=new U,c=new U,l=new An,h=new U(1,1,1),f=new ce;for(let u=0;u<t;u++){c.subVectors(s[u+1],s[u]);const d=c.length();c.normalize();const g=u===t-1?.012:.02,_=new _e(g,g*1.2,d,4);l.setFromUnitVectors(r,c),a.addVectors(s[u],s[u+1]).multiplyScalar(.5),f.compose(a,l,h),_.applyMatrix4(f),o.push(_)}return pe(o,!1)}const ue=Math.PI,dn=ue*2,Zo=i=>Math.min(1,Math.max(0,i)),sd=new Map,ms=i=>{let t=sd.get(i);return t||(t=new H(i),sd.set(i,t)),t};function Y(i,t,e=.08){const n=typeof t=="number"?(s=>()=>s)(ms(t)):t;return xt(i,n,e)}function $n(i,t,e=1.8){const n=ms(t).clone().multiplyScalar(e);return xt(i,()=>n,0)}const yy=ms(5800012);function Ge(i,t=.7,e=8357263,n=12107206){const s=ms(e),r=ms(n),o=new H;return(a,c,l)=>{o.lerpColors(s,r,Zo(c/i)),o.multiplyScalar(.92+en(a*5,c*5,l*5)*.16);const h=(Zo(1-c/.2)*.55+(en(a*3,c*4,l*3)>.9?.25:0))*t;return o.lerp(yy,Zo(h)*.7),o}}function yc(i,t,e,n){const s=ms(e),r=ms(n),o=new H;return(a,c)=>o.lerpColors(s,r,Zo((c-i)/(t-i)))}const J=(i,t=0,e=0,n=0)=>(i.translate(t,e,n),i),qt=(i,t,e,n=8,s=1)=>new _e(i,t,e,n,s),$t=(i,t,e)=>new Qt(i,t,e),ke=(i,t=8,e=6)=>new yi(i,t,e),un=(i,t,e=5)=>new Be(i,t,e),as=(i,t=1,e=1,n=1)=>{const s=new Rn(i);return s.scale(t,e,n),s};function Tr(i,t,e,n=0,s=0,r=0,o=0,a=0,c=6){const l=new _e(i*.8,i,t,c);l.translate(0,t/2,0);const h=new Be(i*.8,e,c);h.translate(0,t+e/2,0);const f=pe([l,h],!1);return f.rotateZ(n),f.rotateY(s),f.translate(r,o,a),f}const Nn=(i,t,e=14)=>{const n=new an(i,t,5,e);return n.rotateX(ue/2),n};function Rr(i,t,e,n=0,s=8){const r=qt(t,i,e,s);return r.rotateX(ue/2-n),r}const wy=i=>[0,Math.sin(i),Math.cos(i)];function or(i,t,e,n){const s=wy(e);return J(i,t[0]+s[0]*n,t[1]+s[1]*n,t[2]+s[2]*n)}const us=(i,t,e,n,s,r,o)=>or(Rr(i,t,e,n,s),r,n,o),i0=(i,t,e,n,s,r=12)=>{const o=new an(i,t,5,r);return o.rotateX(-e),or(o,n,e,s)},s0=(i,t,e,n)=>{const s=new Mi(i,10);return s.rotateX(-t),or(s,e,t,n)},nt={iron:3817290,ironLt:5988976,ironDk:2303533,wood:7031342,wood2:9069112,bronze:11564090,bronzeLt:13142346,brass:14263882,blue:3895254,red:12071482,redDk:8134439,sandLo:11770472,sandHi:14271374,sandBag:13482378,hoop:4867128,ice:13627135,iceMid:8308978,iceDeep:3901142,snow:15989247,gold:16764766,goldLo:13210158,plat:15330805,platDim:11186880,core:16771504},vs=()=>({base:[],turret:[],barrel:[],lit:[]}),r0=i=>i.length?pe(i,!1):null;function Sy(){const i=vs(),t=.06,e=[0,.76,0];i.base.push(Y(J(qt(.52,.54,.08,8),0,.04),Ge(.7,1),.1)),i.base.push(Y(J(qt(.47,.5,.08,8),0,.12),Ge(.7,1),.1)),i.base.push(Y(J(qt(.4,.46,.34,8,5),0,.33),Ge(.6,.8),.11)),i.base.push(Y(J(qt(.47,.41,.07,8),0,.535),12107206,.08)),i.base.push(Y(J(qt(.44,.44,.04,8),0,.585),7041145,.06));for(let r=0;r<8;r++){const o=r/8*dn+ue/8,a=$t(.15,.12,.09);a.rotateY(o),a.translate(Math.sin(o)*.435,.665,Math.cos(o)*.435),i.base.push(Y(a,Ge(.9,.2),.1))}i.base.push(Y(J($t(.15,.17,.05),0,.27,.408),460811,0));for(const r of[-1,1])i.base.push(Y(J($t(.04,.19,.06),r*.095,.27,.41),12107206,.06));i.base.push(Y(J($t(.22,.04,.06),0,.375,.41),12107206,.06));for(const[r,o]of[[-.36,-.28],[-.25,-.28],[-.305,-.37]])i.base.push(Y(J(ke(.055),r,.055,o),nt.iron,.08));i.base.push(Y(J(ke(.055),-.305,.13,-.31),nt.iron,.08)),i.base.push(Y(J(qt(.06,.06,.14,8),.3,.07,-.36),nt.wood,.1));for(const r of[.04,.1])i.base.push(Y(J(qt(.064,.064,.02,8),.3,r,-.36),nt.iron,.05));i.turret.push(Y(J(qt(.3,.32,.04,10),0,.625),nt.iron,.06));for(const r of[-1,1]){i.turret.push(Y(J($t(.06,.16,.52),r*.13,.725,-.02),nt.wood,.1));const o=qt(.1,.1,.045,8);o.rotateZ(ue/2),i.turret.push(Y(J(o,r*.25,.69,-.08),nt.wood2,.1)),i.turret.push(Y(J(ke(.03),r*.275,.69,-.08),nt.iron,.05)),i.turret.push(Y(J(ke(.03),r*.17,.76,.05),nt.brass,.05));for(const[a,c]of[[.74,-.18],[.7,.1]])i.turret.push(Y(J(ke(.015,6,4),r*.165,a,c),nt.brass,0))}i.turret.push(Y(J($t(.32,.05,.06),0,.7,-.2),nt.wood2,.1));const n=qt(.022,.022,.52,6);n.rotateZ(ue/2),i.turret.push(Y(J(n,0,.69,-.08),nt.iron,.05));const s=$t(.04,.04,.3);s.rotateX(.5),i.turret.push(Y(J(s,0,.68,-.34),nt.wood,.1)),i.turret.push(Y(J(qt(.01,.01,.4,4),-.2,.9,-.2),nt.wood,0)),i.turret.push(Y(J($t(.18,.11,.01),-.11,1,-.2),nt.blue,.1)),i.turret.push(Y(J($t(.18,.025,.012),-.11,.958,-.2),15791359,0)),i.barrel.push(Y(us(.125,.082,.66,t,10,e,.2),nt.bronze,.07)),i.barrel.push(Y(or(ke(.135,10,8),e,t,-.1),9263660,.07)),i.barrel.push(Y(us(.04,.04,.1,t,6,e,-.2),nt.bronze,.07)),i.barrel.push(Y(or(ke(.055,8,6),e,t,-.29),nt.bronze,.07));for(const[r,o]of[[-.02,.143],[.17,.123],[.33,.108]])i.barrel.push(Y(i0(o,.02,t,e,r),nt.brass,.05));i.barrel.push(Y(us(.092,.115,.1,t,10,e,.54),nt.bronzeLt,.06)),i.barrel.push(Y(s0(.07,t,e,.592),1382172,0));for(const r of[-1,1])i.lit.push($n(J(ke(.03,6,4),r*.13,.82,-.2),4891647,1.8));return i}function by(){const i=vs(),t=[0,.98,0];i.base.push(Y(J(qt(.36,.4,.08,6),0,.04),Ge(.7,1),.1)),i.base.push(Y(J(qt(.3,.34,.08,6),0,.12),Ge(.7,1),.1));for(let a=0;a<3;a++){const c=a/3*dn+ue/6,l=$t(.05,.3,.14);l.rotateX(.3),l.rotateY(ue/2-c),l.translate(Math.cos(c)*.2,.31,Math.sin(c)*.2),i.base.push(Y(l,Ge(.6,.5),.1))}i.base.push(Y(J(qt(.15,.21,.58,6,4),0,.45),Ge(.8,.6),.11)),i.base.push(Y(J(qt(.225,.225,.035,6),0,.22),4936028,.06)),i.base.push(Y(J(qt(.165,.165,.035,6),0,.68),4936028,.06));for(let a=0;a<3;a++){const c=ue/6+a*(ue*2/3),l=$t(.05,.12,.02);l.rotateY(c),l.translate(Math.sin(c)*.158,.45,Math.cos(c)*.158),i.base.push(Y(l,nt.redDk,.05))}i.base.push(Y(J(qt(.27,.2,.06,6),0,.75),Ge(.9,.2),.08));for(let a=0;a<6;a++){const c=a/6*dn;i.base.push(Y(J(un(.03,.17,4),Math.sin(c)*.23,.865,Math.cos(c)*.23),Ge(1,.1,10133674,13620186),.08))}i.turret.push(Y(J(qt(.06,.08,.14,6),0,.85),nt.iron,.06));for(const a of[-1,1])i.turret.push(Y(J($t(.03,.2,.07),a*.14,.93,0),nt.ironLt,.06));const e=new an(.18,.02,5,16);e.rotateY(ue/2),i.turret.push(Y(J(e,0,.98,0),nt.brass,.06));for(let a=0;a<6;a++){const c=a/6*dn,l=un(.018,.1,4);l.rotateX(c),l.translate(0,.98+Math.cos(c)*.22,Math.sin(c)*.22),i.turret.push(Y(l,nt.brass,.06))}const n=qt(.095,.105,.1,8);n.rotateX(ue/2),i.turret.push(Y(J(n,0,.98,-.1),nt.ironDk,.06));const s=qt(.085,.095,.1,8);s.rotateX(ue/2),i.turret.push(Y(J(s,0,.98,.1),nt.bronze,.06)),i.turret.push(Y(J($t(.05,.055,.2),0,1.12,.03),nt.iron,.06));for(const a of[-1,1]){const c=$t(.02,.12,.22);c.rotateZ(-a*.3),i.turret.push(Y(J(c,a*.13,.98,-.1),nt.red,.08))}i.turret.push(Y(J(ke(.07),0,.98,-.2),nt.iron,.06));const r=un(.012,.26,4);r.rotateX(-.35),i.turret.push(Y(J(r,0,1.12,-.17),4870496,0)),i.barrel.push(Y(us(.042,.03,.9,0,8,t,.58),5264991,.05)),i.barrel.push(Y(us(.058,.058,.1,0,8,t,.99),nt.ironDk,.06));for(const a of[.3,.5,.7])i.barrel.push(Y(J(new an(.046,.009,4,10),0,.98,a),nt.brass,.05));i.barrel.push(Y(J($t(.15,.012,.07),0,.98,.99),nt.ironDk,0)),i.barrel.push(Y(J($t(.012,.15,.07),0,.98,.99),nt.ironDk,0)),i.lit.push($n(J(new mn(.08,1),0,.98,0),16726597,2));const o=qt(.02,.02,.02,8);return o.rotateX(ue/2),i.lit.push($n(J(o,0,1.12,.14),7327999,1.8)),i}function Ey(){const i=vs(),t=.8,e=[0,.88,-.02],n=Ge(.7,.4,nt.sandLo,nt.sandHi);i.base.push(Y(J(qt(.55,.57,.08,12),0,.04),n,.06)),i.base.push(Y(J(qt(.5,.54,.08,12),0,.12),n,.06)),i.base.push(Y(J(qt(.44,.5,.3,12,6),0,.31),Ge(.6,.3,nt.sandLo,nt.sandHi),.07));for(const r of[.24,.38])i.base.push(Y(J(qt(.488,.488,.018,12),0,r),nt.hoop,.04));i.base.push(Y(J(qt(.5,.45,.07,12),0,.5),14931110,.05)),i.base.push(Y(J(qt(.45,.45,.04,12),0,.555),8022600,.05));for(let r=0;r<12;r++){const o=r/12*dn+ue/12,a=$t(.14,.13,.08);a.rotateY(o),a.translate(Math.sin(o)*.465,.64,Math.cos(o)*.465),i.base.push(Y(a,Ge(.8,.1,nt.sandLo,14931110),.07))}i.base.push(Y(J($t(.17,.2,.05),0,.25,.47),460811,0));for(const r of[-1,1])i.base.push(Y(J($t(.045,.22,.07),r*.105,.25,.475),14931110,.05));i.base.push(Y(J($t(.26,.045,.07),0,.365,.475),14931110,.05)),i.base.push(Y(J($t(.36,.06,.14),0,.03,.62),n,.06)),i.base.push(Y(J($t(.3,.06,.12),0,.09,.56),n,.06)),i.base.push(Y(J(qt(.008,.008,.3,4),-.34,.8,.3),nt.wood,0)),i.base.push(Y(J($t(.012,.1,.16),-.34,.9,.23),nt.red,.08)),i.turret.push(Y(J(qt(.26,.3,.05,12),0,.625),nt.iron,.06));for(const r of[-1,1]){const o=$t(.05,.28,.05);o.rotateZ(r*.25),i.turret.push(Y(J(o,r*.16,.78,0),nt.wood,.1)),i.turret.push(Y(J($t(.05,.05,.14),r*.2,.9,-.02),nt.wood2,.1))}i.turret.push(Y(J($t(.4,.05,.07),0,.88,-.02),nt.iron,.06));for(const[r,o,a]of[[-.12,.73,-.3],[.06,.73,-.32],[-.03,.835,-.27]])i.turret.push(Y(J(ke(.08,8,6),r,o,a),nt.ironDk,.08)),i.turret.push(Y(J(Nn(.082,.01,10),r,o,a),nt.brass,.05)),i.turret.push(Y(J(un(.012,.06,4),r,o+.095,a),nt.wood2,0));const s=qt(.012,.012,.55,4);s.rotateX(ue/2-.4),i.turret.push(Y(J(s,.22,.74,-.1),nt.wood,.06)),i.barrel.push(Y(us(.19,.13,.46,t,10,e,.18),nt.hoop,.07)),i.barrel.push(Y(or(ke(.17,10,8),e,t,-.05),3617066,.07));for(const[r,o]of[[0,.2],[.2,.17],[.36,.15]])i.barrel.push(Y(i0(o+.006,.02,t,e,r,12),nt.brass,.05));i.barrel.push(Y(us(.135,.17,.1,t,10,e,.46),6969914,.06)),i.barrel.push(Y(s0(.12,t,e,.515),1382172,0));for(const[r,o,a]of[[-.12,.73,-.3],[.06,.73,-.32],[-.03,.835,-.27]])i.lit.push($n(J(ke(.022,6,4),r,o+.13,a),16747050,2.2));for(const r of[-1,1])i.lit.push($n(J(ke(.03,6,4),r*.2,.96,-.02),16757575,1.8));return i}function Ty(){const i=vs();i.base.push(Y(J(qt(.44,.48,.08,6),0,.04),Ge(.6,.2,8226966,11450822),.1)),i.base.push(Y(J(qt(.38,.44,.1,6),0,.13),Ge(.6,.1,9213861,12766424),.1)),i.base.push(Y(J(qt(.36,.37,.04,6),0,.2),nt.snow,.05));for(let n=0;n<6;n++){const s=n/6*dn+.25,r=ke(.09,6,4);r.scale(1.3,.6,1),r.translate(Math.sin(s)*.3,.225,Math.cos(s)*.3),i.base.push(Y(r,nt.snow,.05))}for(let n=0;n<12;n++){const s=n/12*dn,r=un(.026,.1+en(n,1,2)*.08,4);r.rotateX(ue),r.translate(Math.sin(s)*.405,.1,Math.cos(s)*.405),i.base.push(Y(r,yc(0,.2,nt.iceMid,nt.snow),.08))}for(let n=0;n<6;n++){const s=n/6*dn;i.base.push(Y(Tr(.035,.07+en(n,5,1)*.06,.09,.25,s+ue,Math.sin(s)*.33,.22,Math.cos(s)*.33),yc(.2,.45,nt.iceDeep,nt.ice),.12))}i.base.push(Y(J(qt(.12,.17,.16,6),0,.28),Ge(.5,0,6121592,8885156),.1)),i.base.push(Y(J(qt(.175,.175,.025,6),0,.25),nt.iceDeep,.05));const t=yc(.3,1.2,nt.iceDeep,nt.ice);i.turret.push(Y(Tr(.13,.5,.3,0,.3,0,.4,0),t,.12));for(const n of[-1,1])i.turret.push(Y(Tr(.085,.3,.2,-n*.38,.5*n,n*.14,.36,.03*n),t,.12));for(let n=0;n<4;n++){const s=n/4*dn+.5;i.turret.push(Y(Tr(.06,.16+n%2*.08,.14,.55,s,Math.sin(s)*.12,.34,Math.cos(s)*.12),t,.12))}i.turret.push(Y(Tr(.07,.22,.16,.2,2.2,.03,.42,-.1),t,.12)),i.lit.push($n(J(as(.045,1,1.9,1),0,1.19),10479871,2));const e=new an(.27,.014,5,24);e.rotateX(ue/2-.3),i.lit.push($n(J(e,0,.78),8378623,1.6));for(let n=0;n<3;n++){const s=n/3*dn;i.lit.push($n(J(as(.05,1,1.7,1),Math.sin(s)*.36,.78+(n-1)*.07,Math.cos(s)*.36),12579583,1.8))}return i}function Ay(){const i=vs();i.base.push(Y(J(qt(.5,.54,.07,8),0,.035),Ge(.6,.9),.1)),i.base.push(Y(J(qt(.44,.5,.09,8),0,.115),Ge(.6,.7),.1)),i.base.push(Y(J(qt(.4,.42,.05,8),0,.185),13616294,.06));for(let e=0;e<9;e++){const n=ue*.25+e/8*ue*1.5,s=Math.sin(n)*.36,r=Math.cos(n)*.36,o=.42;i.base.push(Y(J(qt(.045,.055,o,5),s,.21+o/2,r),nt.wood,.12)),i.base.push(Y(J(un(.045,.07,5),s,.21+o+.035,r),nt.wood2,.08))}for(const e of[.33,.48]){const n=new an(.36,.02,4,14,ue*1.5);n.rotateX(ue/2),n.rotateY(ue*.75),i.base.push(Y(J(n,0,e,0),nt.wood2,.1))}for(const e of[-1,1])for(const[n,s,r]of[[0,0,0],[e*.11,0,.05],[e*.05,.09,-.02]]){const o=ke(.07,6,5);o.scale(1.3,.75,1),i.base.push(Y(J(o,e*.3+n,.25+s,.3+r),nt.sandBag,.09))}i.base.push(Y(J($t(.05,.3,.05),-.2,.36,.12),nt.wood,.08));const t=qt(.14,.14,.035,10);t.rotateX(ue/2),i.base.push(Y(J(t,-.2,.42,.16),nt.blue,.1)),i.base.push(Y(J(ke(.045,6,5),-.2,.42,.185),nt.ironLt,.05)),i.base.push(Y(J($t(.05,.28,.12),.22,.35,.1),nt.wood,.08)),i.base.push(Y(J($t(.065,.03,.15),.22,.46,.1),nt.wood2,.06));for(const e of[-.035,.035]){const n=qt(.011,.012,.44,5);n.rotateX(.14),i.base.push(Y(J(n,.22,.425,.1+e),nt.wood2,.06));const s=un(.022,.07,4);s.rotateX(.14),i.base.push(Y(J(s,.22,.675,.135+e),nt.ironLt,.05))}return i.base.push(Y(J(qt(.02,.024,.86,6),-.2,.64,-.22),nt.wood,.06)),i.base.push(Y(J(ke(.032,6,5),-.2,1.08,-.22),nt.brass,0)),i.base.push(Y(J($t(.2,.14,.012),-.1,.96,-.22),nt.blue,.1)),i.base.push(Y(J($t(.2,.028,.014),-.1,.9,-.22),15791359,0)),i.base.push(Y(J(qt(.014,.018,.44,4),-.3,.42,.28),nt.wood,0)),i.base.push(Y(J($t(.07,.09,.07),-.3,.68,.28),nt.ironDk,.05)),i.lit.push($n(J(ke(.045,6,5),-.3,.66,.28),16757575,2)),i}function Cy(){const i=vs(),t=Ge(.7,.4,nt.sandLo,nt.sandHi);i.base.push(Y(J(qt(.52,.56,.08,10),0,.04),t,.06)),i.base.push(Y(J(qt(.46,.52,.26,10,4),0,.21),Ge(.6,.3,nt.sandLo,nt.sandHi),.07));for(const s of[.16,.3])i.base.push(Y(J(qt(.505,.505,.016,10),0,s),nt.hoop,.04));i.base.push(Y(J(qt(.5,.46,.06,10),0,.37),14931110,.05)),i.base.push(Y(J(qt(.46,.46,.035,10),0,.415),8022600,.05));for(let s=0;s<10;s++){const r=s/10*dn+ue/10,o=$t(.13,.12,.075);o.rotateY(r),o.translate(Math.sin(r)*.42,.49,Math.cos(r)*.42),i.base.push(Y(o,Ge(.8,.1,nt.sandLo,14931110),.07))}i.base.push(Y(J($t(.16,.19,.05),0,.2,.45),460811,0));for(const s of[-1,1])i.base.push(Y(J($t(.04,.21,.06),s*.1,.2,.455),14931110,.05));i.base.push(Y(J($t(.24,.04,.06),0,.31,.455),14931110,.05));for(const[s,r]of[[-.84,-.1],[-.58,-.1],[-.84,.22],[-.58,.22]])i.base.push(Y(J(qt(.02,.025,.42,4),s,.21,r),nt.wood,.08));const e=$t(.36,.035,.46);e.rotateX(-.18),i.base.push(Y(J(e,-.71,.44,.06),nt.wood2,.1));for(let s=0;s<5;s++){const r=s/5*dn,o=qt(.025,.025,.16,4);o.rotateZ(ue/2),o.rotateY(r),i.base.push(Y(J(o,-.71+Math.cos(r)*.07,.035,.06+Math.sin(r)*.07),nt.wood,.1))}i.lit.push($n(J(ke(.07,6,5),-.71,.07,.06),16734751,2.4)),i.lit.push($n(J(as(.045,1,1.6,1),-.71,.14,.06),16757575,1.8)),i.base.push(Y(J(qt(.01,.01,.42,4),.3,.62,.24),nt.wood,0)),i.base.push(Y(J($t(.18,.12,.012),.4,.72,.24),nt.red,.1)),i.base.push(Y(J($t(.18,.024,.014),.4,.67,.24),1709072,0)),i.base.push(Y(J($t(.05,.26,.05),.52,.13,-.18),nt.wood,.08));for(const s of[-.05,.02]){const r=qt(.011,.011,.56,4);r.rotateX(-.2),i.base.push(Y(J(r,.55,.3,-.18+s),nt.wood2,.06)),i.base.push(Y(J(un(.022,.07,4),.55,.58,-.235+s),nt.ironLt,.05))}const n=$t(.2,.13,.14);return i.base.push(Y(J(n,.42,.065,.3),nt.wood,.1)),i.base.push(Y(J($t(.21,.03,.15),.42,.14,.3),nt.wood2,.08)),i.base.push(Y(J($t(.03,.05,.02),.42,.1,.375),nt.brass,0)),i}const rd=new Map;function Ry(i){let t=rd.get(i);return t||(t=i==="cannon"?Sy():i==="sniper"?by():i==="bomber"?Ey():i==="frost"?Ty():i==="guardPost"?Ay():i==="outpost"?Cy():vs(),!t.base.length&&!t.turret.length&&t.base.push(Y(J($t(.65,.65,.65),0,.325),16777215,0)),rd.set(i,t)),t}function wc(i,t){return r0(Ry(i)[t])}const Py={cannon:{lift:.06,recoilBack:.14,spin:!1},sniper:{lift:0,recoilBack:.1,spin:!1},bomber:{lift:.8,recoilBack:.12,spin:!1},frost:{lift:0,recoilBack:0,spin:!0}};function od(i,t,e,n,s,r,o){for(let a=0;a<t;a++){const c=a/t*dn+.3;i.push(Y(J(un(s,r,4),Math.cos(c)*e,n,Math.sin(c)*e),o,.06))}}function ad(i,t){if(t<=0)return null;const e=[];switch(i){case"cannon":if(t===1){e.push(Y(J(Nn(.32,.03,20),0,.65),nt.gold,.08));for(const n of[-1,1]){const s=$t(.08,.13,.22);s.rotateZ(-n*.3),e.push(Y(J(s,n*.19,.78,-.02),nt.goldLo,.1)),e.push(Y(J(ke(.042),n*.2,.76,.05),nt.gold,.05))}e.push(Y(J($t(.2,.012,.012),-.11,1.04,-.2),nt.gold,0))}else{for(const n of[-1,1]){const s=Rr(.055,.04,.46,.05,6);s.translate(n*.22,.83,.28),e.push(Y(s,nt.plat,.05)),e.push(Y(J(ke(.06,6,5),n*.22,.83,.05),nt.platDim,.05))}od(e,3,.1,.96,.03,.16,nt.plat),e.push(Y(J(un(.04,.22,4),0,1.04,0),nt.core,0)),e.push(Y(J(Nn(.33,.03,20),0,.65),nt.plat,.06))}break;case"sniper":if(t===1){e.push(Y(J(qt(.27,.27,.03,6),0,.735),nt.gold,.06));for(const s of[-1,1]){const r=un(.013,.32,4);r.rotateZ(-s*.16),e.push(Y(J(r,s*.08,1.24,-.12),nt.goldLo,0))}const n=Rr(.062,.062,.04,0,8);e.push(Y(J(n,0,.98,.9),nt.gold,0))}else{for(const s of[-1,1]){const r=Rr(.028,.022,.55,0,6);r.translate(s*.1,1.03,.5),e.push(Y(r,nt.plat,.04))}const n=new an(.26,.016,5,24);n.rotateX(ue/2-.35),e.push(Y(J(n,0,1.12,0),nt.plat,0)),e.push(Y(J(un(.035,.2,4),0,1.3,0),nt.core,0)),e.push(Y(J(qt(.28,.28,.03,6),0,.735),nt.plat,.06))}break;case"bomber":if(t===1){e.push(Y(J(Nn(.47,.035,22),0,.605),nt.gold,.08));for(const n of[-1,1]){const s=$t(.14,.12,.2);s.rotateY(n*.3),e.push(Y(J(s,n*.34,.71,-.05),nt.goldLo,.1));const r=$t(.155,.03,.215);r.rotateY(n*.3),e.push(Y(J(r,n*.34,.785,-.05),nt.gold,0))}}else{for(const n of[-1,1]){const s=Rr(.095,.075,.34,.8,8);s.translate(n*.22,.88,.1),e.push(Y(s,nt.plat,.05))}od(e,4,.12,1,.028,.16,nt.plat),e.push(Y(J(un(.036,.22,4),0,1.04,-.1),nt.core,0)),e.push(Y(J(Nn(.48,.035,22),0,.605),nt.plat,.06))}break;case"frost":if(t===1){for(let n=0;n<3;n++){const s=n/3*dn+.5;e.push(Y(J(as(.055,1,1.7,1),Math.cos(s)*.34,.98,Math.sin(s)*.34),nt.gold,0))}e.push(Y(J(Nn(.31,.026,14),0,.2),nt.goldLo,.08))}else{e.push(Y(J(as(.09,1,1.9,1),0,1.42),nt.core,0));const n=new an(.15,.016,5,18);n.rotateX(ue/2+.4),e.push(Y(J(n,0,1.3),nt.plat,0)),e.push(Y(J(Nn(.31,.028,14),0,.2),nt.platDim,.08));for(let s=0;s<4;s++){const r=s/4*dn;e.push(Y(J(as(.045,1,1.8,1),Math.cos(r)*.26,1.02,Math.sin(r)*.26),nt.plat,0))}}break;case"guardPost":if(t===1){e.push(Y(J(Nn(.42,.03,18),0,.21),nt.gold,.08));for(let n=0;n<9;n++){const s=ue*.25+n/8*ue*1.5;e.push(Y(J(un(.032,.06,4),Math.sin(s)*.36,.67,Math.cos(s)*.36),nt.goldLo,0))}e.push(Y(J($t(.2,.02,.014),-.1,1.035,-.22),nt.gold,0))}else{e.push(Y(J(Nn(.42,.032,18),0,.21),nt.plat,.06));for(let n=0;n<9;n++){const s=ue*.25+n/8*ue*1.5;e.push(Y(J(un(.034,.08,4),Math.sin(s)*.36,.68,Math.cos(s)*.36),nt.plat,0))}e.push(Y(J(Nn(.2,.014,12),0,.235),nt.core,0))}break;case"outpost":if(t===1){e.push(Y(J(Nn(.46,.032,20),0,.44),nt.gold,.08));for(const n of[-1,1])e.push(Y(J($t(.13,.09,.012),n*.36,.62,.3),nt.goldLo,.08));e.push(Y(J($t(.21,.026,.15),.42,.155,.3),nt.gold,0))}else{for(let n=0;n<4;n++){const s=n/4*dn+ue/4;e.push(Y(J(un(.03,.15,4),Math.sin(s)*.42,.6,Math.cos(s)*.42),nt.plat,0))}e.push(Y(J($t(.18,.12,.012),.4,.72,.24),nt.plat,.08)),e.push(Y(J(Nn(.46,.034,20),0,.44),nt.plat,.06)),e.push(Y(J(as(.05,1,1.6,1),-.71,.2,.06),nt.core,0))}break;default:return null}return r0(e)}const Iy={cannon:[0,.8,.62],sniper:[0,.98,1.07],bomber:[0,1.24,.33],frost:[0,.78,0]},Ly=new ce,cd=new An,ld=new Pn,hd=new U,Sc=new U;function Se(i,t=[0,0,0],e=1,n=[0,0,0]){return ld.set(n[0],n[1],n[2]),cd.setFromEuler(ld),typeof e=="number"?Sc.set(e,e,e):Sc.set(e[0],e[1],e[2]),hd.set(t[0],t[1],t[2]),i.applyMatrix4(Ly.compose(hd,cd,Sc)),i}function be(i,t){const e=i.index?i.toNonIndexed():i;e.getAttribute("uv")&&e.deleteAttribute("uv");const n=e.getAttribute("position"),s=n.count,r=new Float32Array(s*3),o=new Float32Array(s*4);for(let a=0;a<s;a++){r[a*3]=t.color.r,r[a*3+1]=t.color.g,r[a*3+2]=t.color.b;let c=0;if(typeof t.sway=="number")c=t.sway;else if(t.sway){const l=(n.getY(a)-t.sway[0])/(t.sway[1]-t.sway[0]);c=Math.min(1,Math.max(0,l))}o[a*4]=t.swing??0,o[a*4+1]=c,o[a*4+2]=t.glow??0,o[a*4+3]=t.orbit??0}return e.setAttribute("color",new De(r,3)),e.setAttribute("aRig",new De(o,4)),e}const On=(i,t=10,e=8)=>new yi(i,t,e),gs=(i,t,e=5)=>new Be(i,t,e),Dy=(i,t,e,n=6)=>new _e(i,t,e,n),zi=i=>new H(i),vi=(i,t)=>i.clone().multiplyScalar(t),Hr=(i,t,e)=>i.clone().lerp(t,e),da=zi(15260864),Vr=zi(16777215),Uy=zi(1315354),Ny=zi(7041144);function Fy(i,t,e,n,s,r,o,a=0,c=0){for(const l of[-1,1])i.push(be(Se(On(s,8,6),[l*t,e,n],[1,1,.8]),{color:r,sway:c,glow:a*.3})),i.push(be(Se(On(s*.55,6,5),[l*t*1.05,e,n+s*.62]),{color:o,sway:c,glow:a}))}function By(i){const t=[],e=[.1,.65];t.push(be(Se(On(.3,10,8),[0,.32,0],[1,.95,1]),{color:i,sway:e})),t.push(be(Se(On(.2,8,6),[0,.25,.15],[1,1,.55]),{color:Hr(i,Vr,.4),sway:e}));for(const n of[-1,1])t.push(be(Se(On(.09,6,5),[n*.14,.06,.05],[1,.6,1.4]),{color:vi(i,.55),swing:n})),t.push(be(Se(gs(.05,.17),[n*.16,.64,-.02],1,[0,0,-n*.4]),{color:da,sway:e}));return Fy(t,.1,.43,.23,.075,Vr,Uy,.2,e),t.push(be(Se(new Qt(.3,.035,.05),[0,.52,.25],1,[.35,0,0]),{color:vi(i,.5),sway:e})),pe(t,!1)}function Oy(i){const t=[],e=[.1,.5];t.push(be(Se(On(.2,10,8),[0,.27,0],[.85,.8,1.5]),{color:i,sway:e})),t.push(be(Se(new an(.19,.022,5,12),[0,.27,.04],[.88,.84,1]),{color:vi(i,.5),sway:e})),t.push(be(Se(gs(.07,.34),[0,.27,-.4],1,[-Math.PI/2,0,0]),{color:vi(i,.75),sway:3}));for(const s of[-.08,.08])t.push(be(Se(gs(.045,.16,4),[0,.45,s],1,[-.5,0,0]),{color:Hr(i,Vr,.35),sway:e}));for(const s of[-1,1])t.push(be(Se(On(.06,6,5),[s*.08,.34,.33],[1,.55,.8]),{color:zi(16726830),glow:1,sway:e}));const n=[[-1,.15,1],[1,.15,-1],[-1,-.14,-1],[1,-.14,1]];for(const[s,r,o]of n)t.push(be(Se(On(.055,6,5),[s*.12,.07,r],[1,1.5,1]),{color:vi(i,.55),swing:o}));return pe(t,!1)}function zy(i){const t=[],e=[.2,.8];t.push(be(Se(On(.36,10,7),[0,.3,0],[1.1,.65,1.15]),{color:vi(i,.9),sway:e}));const n=new yi(.4,10,6,0,Math.PI*2,0,Math.PI/2);t.push(be(Se(n,[0,.33,-.02],[1.05,.9,1.1]),{color:vi(i,.55),sway:e})),t.push(be(Se(new an(.4,.04,5,16),[0,.33,-.02],[1.05,1.1,1],[Math.PI/2,0,0]),{color:Ny,sway:e}));const s=[[0,.7,.02],[-.19,.6,-.1],[.19,.6,-.1],[-.2,.56,.16],[.2,.56,.16]];for(const o of s)t.push(be(Se(gs(.06,.2,5),o),{color:da,sway:e}));t.push(be(Se(On(.17,8,6),[0,.28,.4],[1,.9,1]),{color:Hr(i,Vr,.2),sway:e}));for(const o of[-1,1])t.push(be(Se(On(.04,5,4),[o*.08,.34,.54]),{color:zi(16762938),glow:1,sway:e})),t.push(be(Se(gs(.03,.14,4),[o*.07,.2,.55],1,[Math.PI/2,0,o*.3]),{color:da,sway:e}));return[-.22,0,.22].forEach((o,a)=>{for(const c of[-1,1]){const l=(a%2===0?1:-1)*c;t.push(be(Se(Dy(.055,.07,.16),[c*.31,.09,o]),{color:vi(i,.4),swing:l}))}}),pe(t,!1)}const o0=[{n:3,radius:.8,y:.75,orbit:1,off:0},{n:3,radius:.65,y:1.3,orbit:-1.4,off:.6}];function ky(i){const t=[],e=Hr(i,zi(16743423),.6),n=[.3,1.6];t.push(be(Se(new Rn(.46,0),[0,.95,0],[1,1.45,1]),{color:i,sway:n,glow:.12})),t.push(be(Se(new mn(.2,0),[0,1.62,.02]),{color:Hr(i,Vr,.15),sway:n})),t.push(be(Se(new Rn(.1,0),[0,1.02,.28],[1,1.3,.8]),{color:e,glow:1.2,sway:n}));for(const s of[-1,1])t.push(be(Se(On(.045,6,5),[s*.08,1.64,.2]),{color:zi(16769354),glow:1.3,sway:n}));for(let s=0;s<5;s++){const r=s/5*Math.PI*2+.3,o=Math.cos(r)*.16,a=Math.sin(r)*.16;t.push(be(Se(gs(.045,.22,4),[o,1.8,a],1,[a*2.2,0,-o*2.2]),{color:da,glow:.25,sway:n}))}for(const s of[-1,1])t.push(be(Se(gs(.1,.46,5),[s*.55,1.2,0],1,[0,0,-s*(Math.PI/2-.55)]),{color:vi(i,.7),sway:n}));for(const s of o0)for(let r=0;r<s.n;r++){const o=r/s.n*Math.PI*2+s.off;t.push(be(Se(new Rn(.1,0),[Math.cos(o)*s.radius,s.y,Math.sin(o)*s.radius],[.6,1.5,.6]),{color:e,glow:.8,orbit:s.orbit}))}return pe(t,!1)}const fa={grunt:{build:By,height:.72,anim:[.04,.08,.05,0],stride:6,idle:1.5,glow:1,y:0},runner:{build:Oy,height:.52,anim:[.03,.1,.04,0],stride:4.5,idle:1.5,glow:1,y:0},tank:{build:zy,height:.8,anim:[.025,.06,.02,0],stride:6,idle:1,glow:1,y:0},boss:{build:ky,height:2.05,anim:[.12,0,.03,1],stride:0,idle:2,glow:1.2,y:.12,cap:24,shards:o0}};fa.blob=fa.grunt;const Gy=`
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
`,Hy=`
#include <beginnormal_vertex>
if (aRig.w != 0.0) objectNormal.xz = orbitRot(aRig.w, aPhase) * objectNormal.xz;
`,Vy=`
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
`,Wy=`
varying float vGlow;
varying float vPh;
uniform float uGlow;
`,Xy=`
#include <emissivemap_fragment>
totalEmissiveRadiance += diffuseColor.rgb * vGlow * uGlow * (0.8 + 0.25 * sin(vPh * 1.7));
`;function Yy(i){const t=new ee({vertexColors:!0,roughness:.55,metalness:.05}),e={value:new ye(...i.anim)},n={value:i.glow};return t.onBeforeCompile=s=>{s.uniforms.uAnim=e,s.uniforms.uGlow=n,s.vertexShader=s.vertexShader.replace("#include <common>",`#include <common>
`+Gy).replace("#include <beginnormal_vertex>",Hy).replace("#include <begin_vertex>",Vy),s.fragmentShader=s.fragmentShader.replace("#include <common>",`#include <common>
`+Wy).replace("#include <emissivemap_fragment>",Xy)},t.customProgramCacheKey=()=>"enemyfleet-v1",t}class qy{constructor(t,e,n,s){D(this,"mesh");D(this,"recipe");D(this,"indexById",new Map);D(this,"freeList",[]);D(this,"phaseAttr");D(this,"lastX");D(this,"lastZ");D(this,"yaw");D(this,"speed");D(this,"hasYaw");D(this,"capacity");D(this,"glowMesh");D(this,"glowPer",0);D(this,"glowColor",new H);this.defId=t;const r=n.cap??s;this.capacity=r,this.recipe=n;const o=n.build(new H(e.color[0],e.color[1],e.color[2]));this.phaseAttr=new rn(new Float32Array(r),1),this.phaseAttr.setUsage(_n),o.setAttribute("aPhase",this.phaseAttr);const a=Yy(n);this.mesh=new ni(o,a,r),this.mesh.instanceMatrix.setUsage(_n);const c=new Float32Array(r*3).fill(1);if(this.mesh.instanceColor=new rn(c,3),this.mesh.instanceColor.setUsage(_n),this.mesh.count=0,this.mesh.frustumCulled=!1,this.mesh.castShadow=!0,this.mesh.receiveShadow=!1,this.lastX=new Float32Array(r),this.lastZ=new Float32Array(r),this.yaw=new Float32Array(r),this.speed=new Float32Array(r),this.hasYaw=new Uint8Array(r),n.shards){let l=0;for(const g of n.shards)l+=g.n;this.glowPer=l+1,this.glowColor.setRGB(e.color[0],e.color[1],e.color[2]).lerp(new H(16743423),.6);const h=new xn(2,2);h.rotateX(-Math.PI/2);const f=new Fe({map:t0(),transparent:!0,depthWrite:!1,blending:on,fog:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),u=r*this.glowPer,d=new ni(h,f,u);d.instanceMatrix.setUsage(_n),d.instanceColor=new rn(new Float32Array(u*3),3),d.instanceColor.setUsage(_n),d.count=0,d.frustumCulled=!1,d.castShadow=!1,d.receiveShadow=!1,d.renderOrder=3,this.glowMesh=d}}writeGlow(t,e,n,s,r){const o=this.glowMesh,a=this.recipe.shards;if(!o||!a)return;const c=this.glowPer,l=o.instanceMatrix.array,h=o.instanceColor.array,f=Math.cos(s),u=Math.sin(s),d=this.glowColor;let g=0;const _=(m,M,y,v)=>{const E=t*c+g++,x=E*16;l[x]=y,l[x+1]=0,l[x+2]=0,l[x+3]=0,l[x+4]=0,l[x+5]=1,l[x+6]=0,l[x+7]=0,l[x+8]=0,l[x+9]=0,l[x+10]=y,l[x+11]=0,l[x+12]=m,l[x+13]=.05,l[x+14]=M,l[x+15]=1,h[E*3]=d.r*v,h[E*3+1]=d.g*v,h[E*3+2]=d.b*v},p=.85+.15*Math.sin(r*1.3);_(e,n,1.15*p,.55);for(const m of a){const M=m.orbit*r*.45,y=Math.cos(M),v=Math.sin(M),E=1-Math.min(1,Math.max(0,(m.y-.75)/.8))*.45;for(let x=0;x<m.n;x++){const w=x/m.n*Math.PI*2+m.off,A=Math.cos(w)*m.radius,S=Math.sin(w)*m.radius,b=y*A+v*S,T=-v*A+y*S,I=e+f*b+u*T,F=n-u*b+f*T,k=.85+.15*Math.sin(r*2.1+g*1.7);_(I,F,.42*E*k,.95*E)}}o.count=Math.max(o.count,(t+1)*c),o.instanceMatrix.needsUpdate=!0,o.instanceColor.needsUpdate=!0}get ids(){return this.indexById.keys()}has(t){return this.indexById.has(t)}upsert(t,e,n,s,r,o,a){let c=this.indexById.get(t);if(c===void 0){if(c=this.freeList.length?this.freeList.pop():this.mesh.count,c>=this.capacity)return!1;this.indexById.set(t,c),this.mesh.count=Math.max(this.mesh.count,c+1),this.lastX[c]=e,this.lastZ[c]=n,this.yaw[c]=0,this.hasYaw[c]=0,this.speed[c]=1,this.phaseAttr.array[c]=t*.6180339887%1*Math.PI*2}const l=e-this.lastX[c],h=n-this.lastZ[c];this.lastX[c]=e,this.lastZ[c]=n;const f=Math.sqrt(l*l+h*h);if(f>1e-5&&s>1e-4){const x=Math.atan2(l,h);if(!this.hasYaw[c])this.yaw[c]=x,this.hasYaw[c]=1;else{let w=x-this.yaw[c];w=Math.atan2(Math.sin(w),Math.cos(w)),this.yaw[c]+=w*Math.min(1,s*12)}}if(s>1e-4){const x=Math.min(1.5,f/s/Math.max(.01,r));this.speed[c]+=(x-this.speed[c])*Math.min(1,s*8)}const u=this.recipe,d=this.speed[c];this.phaseAttr.array[c]+=f*u.stride+s*u.idle*(.4+.6*Math.min(1,d)),this.phaseAttr.needsUpdate=!0;const g=this.yaw[c],_=Math.cos(g),p=Math.sin(g),m=1+.12*a,M=1-.18*a,y=this.mesh.instanceMatrix.array,v=c*16;y[v]=_*m,y[v+1]=0,y[v+2]=-p*m,y[v+3]=0,y[v+4]=0,y[v+5]=M,y[v+6]=0,y[v+7]=0,y[v+8]=p*m,y[v+9]=0,y[v+10]=_*m,y[v+11]=0,y[v+12]=e,y[v+13]=u.y,y[v+14]=n,y[v+15]=1,this.mesh.instanceMatrix.needsUpdate=!0,this.glowMesh&&this.writeGlow(c,e,n,g,this.phaseAttr.array[c]);const E=this.mesh.instanceColor.array;return E[c*3]=o.r,E[c*3+1]=o.g,E[c*3+2]=o.b,this.mesh.instanceColor.needsUpdate=!0,!0}remove(t){const e=this.indexById.get(t);if(e===void 0)return;this.indexById.delete(t),this.freeList.push(e);const n=this.mesh.instanceMatrix.array,s=e*16;if(n[s]=0,n[s+1]=0,n[s+2]=0,n[s+4]=0,n[s+5]=0,n[s+6]=0,n[s+8]=0,n[s+9]=0,n[s+10]=0,this.mesh.instanceMatrix.needsUpdate=!0,this.glowMesh){const r=this.glowMesh,o=r.instanceMatrix.array;for(let a=0;a<this.glowPer;a++){const c=(e*this.glowPer+a)*16;o[c]=0,o[c+5]=0,o[c+10]=0}r.instanceMatrix.needsUpdate=!0}}clear(){this.indexById.clear(),this.freeList.length=0,this.mesh.count=0,this.mesh.instanceMatrix.needsUpdate=!0,this.glowMesh&&(this.glowMesh.count=0)}dispose(){this.mesh.geometry.dispose(),this.mesh.material.dispose(),this.mesh.dispose(),this.glowMesh&&(this.glowMesh.geometry.dispose(),this.glowMesh.material.dispose(),this.glowMesh.dispose())}}class $y{constructor(t,e=1024){D(this,"meshes",[]);D(this,"batches",new Map);D(this,"idToBatch",new Map);D(this,"dt",0);for(const n of Object.values(t)){const s=fa[n.meshRecipe]??fa.grunt,r=new qy(n.id,n,s,e);this.batches.set(n.id,r),this.meshes.push(r.mesh),r.glowMesh&&this.meshes.push(r.glowMesh)}}update(t){this.dt=t}setShadows(t){for(const e of this.batches.values())e.mesh.castShadow=t}hpBarY(t){const e=this.batches.get(t);return(e?e.recipe.height+e.recipe.y:.7)+.12}upsert(t,e,n,s,r,o=0){const a=this.batches.get(e.id);a&&a.upsert(t,n,s,this.dt,e.speed,r,o)&&this.idToBatch.set(t,a)}syncActive(t){for(const[e,n]of this.idToBatch)t.has(e)||(n.remove(e),this.idToBatch.delete(e))}clear(){for(const t of this.batches.values())t.clear();this.idToBatch.clear()}dispose(){for(const t of this.batches.values())t.dispose();this.batches.clear(),this.idToBatch.clear(),this.meshes.length=0}}const cs=0,we=1,Pi=2,Ki=3,ud=4,Zy=new ce,dd=new An,fd=new Pn,pd=new U,bc=new U;function Wt(i,t=[0,0,0],e=1,n=[0,0,0]){return fd.set(n[0],n[1],n[2]),dd.setFromEuler(fd),typeof e=="number"?bc.set(e,e,e):bc.set(e[0],e[1],e[2]),pd.set(t[0],t[1],t[2]),i.applyMatrix4(Zy.compose(pd,dd,bc)),i}function jy(i,t,e){const n=Math.sin(i*127.1+t*311.7+e*74.7)*43758.5453123;return n-Math.floor(n)}function Xt(i,t,e=we,n={}){const{glow:s=0,jitter:r=.06,grad:o=.14}=n,a=i.index?i.toNonIndexed():i;a.getAttribute("uv")&&a.deleteAttribute("uv");const c=a.getAttribute("position"),l=c.count,h=new Float32Array(l*3),f=new Float32Array(l),u=new Float32Array(l);for(let d=0;d<l;d++){const g=c.getX(d),_=c.getY(d),p=c.getZ(d),m=1-o*.5+Math.min(1,Math.max(0,_/.75))*o,M=1+(jy(g*19,_*23,p*17)-.5)*r,y=s>0?1:m*M;h[d*3]=Math.min(1,t.r*y),h[d*3+1]=Math.min(1,t.g*y),h[d*3+2]=Math.min(1,t.b*y),f[d]=s,u[d]=e}return a.setAttribute("color",new De(h,3)),a.setAttribute("aGlow",new De(f,1)),a.setAttribute("aPart",new De(u,1)),a}const ui=(i,t=8,e=6)=>new yi(i,t,e),Le=(i,t,e,n=7)=>new _e(i,t,e,n),Je=(i,t,e)=>new Qt(i,t,e),pa=(i,t,e=5)=>new Be(i,t,e),Zn=i=>new H(i),Ui=(i,t)=>i.clone().multiplyScalar(t),Ky=Zn(14262374),Ji=Zn(7897228),jo=Zn(11055293),Qi=Zn(3554117),Ur=Zn(13935180),Pr=Zn(6045990),Rl=Zn(3876886),Jy=Zn(7228204);function Qy(i){const t=[],e=Ui(i,.95),n=Ui(i,.52),s=Ui(i,1.2);for(const o of[-1,1]){const a=o<0?.03:-.025;t.push(Xt(Wt(Je(.088,.065,.145),[o*.072,.032,a+.02]),Rl,cs)),t.push(Xt(Wt(Je(.092,.022,.15),[o*.072,.011,a+.02]),Qi,cs)),t.push(Xt(Wt(Le(.044,.048,.17),[o*.072,.14,a]),n,cs)),t.push(Xt(Wt(ui(.036,6,5),[o*.072,.18,a+.036],[1,1.1,.7]),Ji,cs))}t.push(Xt(Wt(Le(.132,.158,.29,8),[0,.365,0]),e,we)),t.push(Xt(Wt(Le(.156,.175,.11,8),[0,.21,0]),n,we)),t.push(Xt(Wt(Je(.072,.31,.018),[0,.33,.148]),s,we)),t.push(Xt(Wt(Je(.072,.28,.018),[0,.33,-.148]),n,we)),t.push(Xt(Wt(Le(.163,.165,.042,8),[0,.255,0]),Pr,we)),t.push(Xt(Wt(Je(.055,.048,.024),[0,.255,.162]),Ur,we,{jitter:.02})),t.push(Xt(Wt(Le(.095,.125,.045,8),[0,.515,0]),Ji,we));for(const o of[-1,1])t.push(Xt(Wt(ui(.074,7,5),[o*.162,.495,0],[1.18,.82,1.05],[0,0,-o*.22]),Ji,we)),t.push(Xt(Wt(ui(.064,7,5),[o*.172,.455,0],[1.12,.72,1],[0,0,-o*.3]),Qi,we));t.push(Xt(Wt(ui(.09,8,6),[0,.605,0]),Ky,we,{jitter:.03})),t.push(Xt(Wt(ui(.106,9,7),[0,.635,-.005],[1.02,.82,1.06]),Ji,we)),t.push(Xt(Wt(Le(.114,.118,.022,9),[0,.615,-.005]),Qi,we)),t.push(Xt(Wt(Le(.108,.116,.055,7),[0,.585,-.025],[1,1,.85]),Qi,we)),t.push(Xt(Wt(Je(.018,.065,.022),[0,.59,.104]),jo,we)),t.push(Xt(Wt(Je(.022,.045,.15),[0,.715,-.01]),i,we)),t.push(Xt(Wt(Je(.112,.022,.028),[0,.605,.088]),Zn(8308991),we,{glow:1.45})),t.push(Xt(Wt(Le(.034,.038,.13,6),[.185,.42,.015],1,[.22,0,-.14]),n,Pi)),t.push(Xt(Wt(Le(.032,.036,.13,6),[.195,.365,.075],1,[1.05,0,-.08]),Ji,Pi)),t.push(Xt(Wt(Le(.013,.014,.78,6),[.2,.43,.11],1,[.24,0,0]),Jy,Pi)),t.push(Xt(Wt(Le(.018,.018,.025,6),[.2,.72,.182],1,[.24,0,0]),Ur,Pi)),t.push(Xt(Wt(Le(.017,.017,.025,6),[.2,.22,.058],1,[.24,0,0]),Ur,Pi)),t.push(Xt(Wt(pa(.018,.06,4),[.2,.045,.014],1,[Math.PI+.24,0,0]),Qi,Pi)),t.push(Xt(Wt(pa(.032,.12,4),[.2,.835,.21],[1.2,1,.55],[.24,0,0]),jo,Pi)),t.push(Xt(Wt(Le(.034,.038,.13,6),[-.18,.42,.03],1,[.35,0,.16]),n,Ki)),t.push(Xt(Wt(Le(.032,.035,.12,6),[-.185,.37,.085],1,[1.1,0,.1]),Ji,Ki));const r=Le(.168,.168,.026,12);return r.rotateX(Math.PI/2),t.push(Xt(Wt(r,[-.185,.375,.135],1,[0,.18,0]),Ui(i,.82),Ki)),t.push(Xt(Wt(Je(.31,.035,.03),[-.185,.375,.136],1,[0,.18,.4]),s,Ki)),t.push(Xt(Wt(new an(.168,.017,5,14),[-.185,.375,.135],1,[0,.18,0]),Qi,Ki)),t.push(Xt(Wt(ui(.048,7,5),[-.18,.375,.155],[1,1,.75]),jo,Ki)),pe(t,!1)}function tw(i){const t=[],e=Ui(i,.34),n=Ui(i,.24),s=Ui(i,1.05);for(const r of[-1,1]){const o=r>0?.035:-.035;t.push(Xt(Wt(Je(.078,.058,.135),[r*.072,.029,o+.018]),Qi,cs)),t.push(Xt(Wt(Le(.042,.046,.185),[r*.068,.145,o],1,[0,0,-r*.05]),e,cs)),t.push(Xt(Wt(Le(.046,.048,.06,6),[r*.07,.095,o]),Pr,cs))}t.push(Xt(Wt(Le(.105,.132,.31,8),[0,.385,0],[.95,1,.78]),e,we)),t.push(Xt(Wt(Le(.13,.145,.08,8),[0,.225,0],[.96,1,.8]),n,we)),t.push(Xt(Wt(Je(.035,.3,.19),[0,.39,0],1,[0,0,.48]),Pr,we)),t.push(Xt(Wt(Je(.032,.032,.018),[-.02,.41,.098]),Ur,we)),t.push(Xt(Wt(Le(.134,.136,.038,8),[0,.285,0],[.96,1,.8]),Rl,we));for(const r of[-1,1])t.push(Xt(Wt(Je(.045,.065,.055),[r*.13,.265,.02]),Pr,we));t.push(Xt(Wt(new an(.098,.034,6,12),[0,.548,0],[1.05,.75,1.02],[Math.PI/2,0,.08]),s,we)),t.push(Xt(Wt(ui(.084,8,6),[0,.635,.005]),Zn(2301737),we)),t.push(Xt(Wt(ui(.098,8,6),[0,.648,-.012],[1.02,1.05,1.12]),n,we)),t.push(Xt(Wt(pa(.065,.12,5),[0,.66,-.095],1,[-1.15,0,0]),n,we)),t.push(Xt(Wt(Je(.098,.019,.024),[0,.642,.078]),Zn(16726830),we,{glow:1.55})),t.push(Xt(Wt(Je(.055,.18,.016),[.045,.455,-.095],1,[.28,-.15,.12]),s,ud)),t.push(Xt(Wt(Je(.042,.14,.014),[-.015,.47,-.098],1,[.22,.1,-.08]),Ui(s,.82),ud));for(const r of[-1,1]){const o=r>0?Pi:Ki;t.push(Xt(Wt(ui(.048,6,5),[r*.135,.495,0]),n,o)),t.push(Xt(Wt(Le(.03,.034,.14,6),[r*.155,.43,.025],1,[.32,0,-r*.35]),e,o)),t.push(Xt(Wt(Le(.032,.03,.09,6),[r*.185,.37,.075],1,[.95,0,-r*.25]),Pr,o)),t.push(Xt(Wt(Le(.014,.014,.075,5),[r*.195,.365,.105],1,[-.85,0,-r*.28]),Rl,o)),t.push(Xt(Wt(Je(.055,.016,.022),[r*.205,.39,.13],1,[-.85,0,-r*.28]),Ur,o)),t.push(Xt(Wt(Je(.016,.22,.034),[r*.228,.465,.205],1,[-.85,0,-r*.28]),Ji,o)),t.push(Xt(Wt(pa(.022,.065,4),[r*.246,.545,.285],[.5,1,1],[-.85,0,-r*.28]),jo,o))}return pe(t,!1)}const md={guardNpc:{build:Qy,height:.85,bob:.018,swing:.14,idle:2.3,glow:1.1,style:0},raiderNpc:{build:tw,height:.78,bob:.024,swing:.18,idle:2.8,glow:1.15,style:1}},ew=`
attribute vec4 aState;
attribute float aBlock;
attribute float aGlow;
attribute float aPart;
uniform float uBob;
uniform float uSwing;
uniform float uStyle;
varying float vGlow;

vec3 rotX(vec3 p, vec3 piv, float a) {
  p -= piv;
  float c = cos(a), s = sin(a);
  p.yz = mat2(c, s, -s, c) * p.yz;
  return p + piv;
}

vec3 rotY(vec3 p, vec3 piv, float a) {
  p -= piv;
  float c = cos(a), s = sin(a);
  p.xz = mat2(c, -s, s, c) * p.xz;
  return p + piv;
}

vec3 rotZ(vec3 p, vec3 piv, float a) {
  p -= piv;
  float c = cos(a), s = sin(a);
  p.xy = mat2(c, s, -s, c) * p.xy;
  return p + piv;
}
`,nw=`
vec3 transformed = vec3( position );
float ph = aState.x;
float swing = aState.y;
float die = aState.z;
float spawn = aState.w;
float blk = aBlock;

// Combat attack timeline: t = 0 (start) -> 1 (end)
float t = 1.0 - swing;
float activeAtk = step(0.001, swing);
float windup = smoothstep(0.0, 0.22, t) * (1.0 - smoothstep(0.22, 0.34, t)) * activeAtk;
float strike = smoothstep(0.20, 0.42, t) * (1.0 - smoothstep(0.52, 1.0, t)) * activeAtk;

// Block / parry timeline: fast snap in, brief brace, smooth release
float bt = 1.0 - blk;
float activeBlk = step(0.001, blk);
float brace = smoothstep(0.0, 0.22, bt) * (1.0 - smoothstep(0.55, 1.0, bt)) * activeBlk;

// 1. Subtle idle breathing & alert weapon sway
float breath = sin(ph);
float upperMask = step(0.5, aPart); // parts 1..4
transformed.y += breath * uBob * upperMask;

if (abs(aPart - 2.0) < 0.1) {
  transformed = rotX(transformed, vec3(0.18, 0.47, 0.0), breath * 0.04);
} else if (abs(aPart - 3.0) < 0.1) {
  transformed = rotX(transformed, vec3(-0.18, 0.47, 0.0), -breath * 0.035);
} else if (abs(aPart - 4.0) < 0.1) {
  // Scarf / cloak flutter
  transformed = rotX(transformed, vec3(0.0, 0.54, -0.09), sin(ph * 1.7) * 0.12 + strike * 0.35);
}

// 2. Articulated Attack & Block per fighting style
vec3 waistPiv = vec3(0.0, 0.26, 0.0);
vec3 rShoulder = vec3(0.18, 0.47, 0.0);
vec3 lShoulder = vec3(-0.18, 0.47, 0.0);

if (uStyle < 0.5) {
  // === GUARD: Spear thrust + shield cover & active shield bash/block ===
  float torsoYaw = -windup * 0.26 + strike * 0.34 - brace * 0.18;

  if (aPart > 0.5) {
    // Upper body twists into thrust or turns behind shield
    transformed = rotY(transformed, waistPiv, torsoYaw);
    transformed.y -= brace * 0.045 + strike * 0.02;
  }

  if (abs(aPart - 2.0) < 0.1) {
    // Right arm + spear: pull back on windup, level & thrust forward on strike
    float spearPitch = -windup * 0.24 + strike * 0.92 - brace * 0.28;
    transformed = rotX(transformed, rShoulder, spearPitch);
    transformed.z += -windup * 0.08 + strike * 0.24 - brace * 0.06;
  } else if (abs(aPart - 3.0) < 0.1) {
    // Left arm + shield: swing across chest during thrust, slam center-front on block
    float shieldCover = strike * 0.45 + brace * 1.0;
    transformed = rotY(transformed, lShoulder, -shieldCover * 0.42);
    transformed = rotX(transformed, lShoulder, -brace * 0.22);
    transformed.x += shieldCover * 0.13;
    transformed.z += shieldCover * 0.10;
  }
} else {
  // === RAIDER: Twin-blade scissor slash & X-parry ===
  float torsoYaw = -windup * 0.35 + strike * 0.45;
  float torsoPitch = -windup * 0.14 + strike * 0.28 - brace * 0.18;

  if (aPart > 0.5) {
    transformed = rotY(transformed, waistPiv, torsoYaw);
    transformed = rotX(transformed, waistPiv, torsoPitch);
    transformed.y -= brace * 0.055 + strike * 0.025;
  }

  if (abs(aPart - 2.0) < 0.1) {
    // Right blade: high inward slash on attack, crossed X-guard on block
    transformed = rotX(transformed, rShoulder, -windup * 0.55 + strike * 0.95 - brace * 0.45);
    transformed = rotZ(transformed, rShoulder, -windup * 0.25 + strike * 0.45 + brace * 0.55);
    transformed.x -= brace * 0.09;
    transformed.z += strike * 0.12 + brace * 0.06;
  } else if (abs(aPart - 3.0) < 0.1) {
    // Left blade: follow-up cross slash on attack, crossed X-guard on block
    transformed = rotX(transformed, lShoulder, -windup * 0.35 + strike * 0.85 - brace * 0.45);
    transformed = rotZ(transformed, lShoulder, windup * 0.25 - strike * 0.45 - brace * 0.55);
    transformed.x += brace * 0.09;
    transformed.z += strike * 0.14 + brace * 0.06;
  }
}

// Root step-in on strike & knockback absorb on block
transformed.z += (-windup * 0.03 + strike * uSwing) - brace * 0.045;

// 3. Death: fall backward around the feet + sink into the ground
float ang = die * 1.45;
float ca = cos(ang), sa = sin(ang);
float py = transformed.y, pz = transformed.z;
transformed.y = py * ca + pz * sa;
transformed.z = -py * sa + pz * ca;
transformed.y -= die * 0.18;

// 4. Spawn / revive: scale in from the feet
transformed *= spawn;
vGlow = aGlow;
`,iw=`
varying float vGlow;
uniform float uGlow;
`,sw=`
#include <emissivemap_fragment>
totalEmissiveRadiance += diffuseColor.rgb * vGlow * uGlow;
`;function rw(i){const t=new ee({vertexColors:!0,roughness:.52,metalness:.12}),e={value:i.bob},n={value:i.swing},s={value:i.glow},r={value:i.style};return t.onBeforeCompile=o=>{o.uniforms.uBob=e,o.uniforms.uSwing=n,o.uniforms.uGlow=s,o.uniforms.uStyle=r,o.vertexShader=o.vertexShader.replace("#include <common>",`#include <common>
`+ew).replace("#include <begin_vertex>",nw),o.fragmentShader=o.fragmentShader.replace("#include <common>",`#include <common>
`+iw).replace("#include <emissivemap_fragment>",sw)},t.customProgramCacheKey=()=>"allyfleet-v2",t}const ow=.45,aw=.2,cw=.34,lw=.32;class hw{constructor(t,e,n,s){D(this,"mesh");D(this,"recipe");D(this,"indexById",new Map);D(this,"freeList",[]);D(this,"stateAttr");D(this,"blockAttr");D(this,"phase");D(this,"swing");D(this,"die");D(this,"spawn");D(this,"blockVal");D(this,"dyingById",new Map);D(this,"dyingSlots",[]);D(this,"yaw");D(this,"lastX");D(this,"lastZ");D(this,"capacity");this.recipe=n,this.capacity=s;const r=n.build(new H(e.color[0],e.color[1],e.color[2]));this.stateAttr=new rn(new Float32Array(s*4),4),this.stateAttr.setUsage(_n),r.setAttribute("aState",this.stateAttr),this.blockAttr=new rn(new Float32Array(s),1),this.blockAttr.setUsage(_n),r.setAttribute("aBlock",this.blockAttr);const o=rw(n);this.mesh=new ni(r,o,s),this.mesh.instanceMatrix.setUsage(_n),this.mesh.instanceColor=new rn(new Float32Array(s*3).fill(1),3),this.mesh.instanceColor.setUsage(_n),this.mesh.count=0,this.mesh.frustumCulled=!1,this.mesh.castShadow=!0,this.mesh.receiveShadow=!1,this.phase=new Float32Array(s),this.swing=new Float32Array(s),this.die=new Float32Array(s),this.spawn=new Float32Array(s),this.blockVal=new Float32Array(s),this.yaw=new Float32Array(s),this.lastX=new Float32Array(s),this.lastZ=new Float32Array(s)}hpBarY(){return this.recipe.height+.1}writeMatrix(t,e,n){const s=this.yaw[t],r=Math.cos(s),o=Math.sin(s),a=this.mesh.instanceMatrix.array,c=t*16;a[c]=r,a[c+1]=0,a[c+2]=-o,a[c+3]=0,a[c+4]=0,a[c+5]=1,a[c+6]=0,a[c+7]=0,a[c+8]=o,a[c+9]=0,a[c+10]=r,a[c+11]=0,a[c+12]=e,a[c+13]=0,a[c+14]=n,a[c+15]=1,this.mesh.instanceMatrix.needsUpdate=!0}writeState(t){const e=this.stateAttr.array;e[t*4]=this.phase[t],e[t*4+1]=this.swing[t],e[t*4+2]=this.die[t],e[t*4+3]=this.spawn[t],this.stateAttr.needsUpdate=!0;const n=this.blockAttr.array;n[t]=this.blockVal[t],this.blockAttr.needsUpdate=!0}writeColor(t,e,n,s){const r=this.mesh.instanceColor.array;r[t*3]=e,r[t*3+1]=n,r[t*3+2]=s,this.mesh.instanceColor.needsUpdate=!0}upsert(t,e,n,s,r,o,a){let c=this.indexById.get(t);if(c===void 0){const d=this.dyingById.get(t);if(d!==void 0)c=d,this.dyingById.delete(t),this.dyingSlots=this.dyingSlots.filter(g=>g!==c),this.die[c]=0;else{if(c=this.freeList.length?this.freeList.pop():this.mesh.count,c>=this.capacity)return;this.indexById.set(t,c),this.mesh.count=Math.max(this.mesh.count,c+1),this.phase[c]=t*.6180339887%1*Math.PI*2}this.spawn[c]=.001,this.blockVal[c]=0,this.yaw[c]=Math.atan2(s,r),this.lastX[c]=e,this.lastZ[c]=n}const l=this.lastX[c]+(e-this.lastX[c])*Math.min(1,o*14),h=this.lastZ[c]+(n-this.lastZ[c])*Math.min(1,o*14);this.lastX[c]=e,this.lastZ[c]=n;let u=Math.atan2(s,r)-this.yaw[c];u=Math.atan2(Math.sin(u),Math.cos(u)),this.yaw[c]+=u*Math.min(1,o*10),this.phase[c]+=o*this.recipe.idle,this.swing[c]=Math.max(0,this.swing[c]-o/cw),this.blockVal[c]=Math.max(0,this.blockVal[c]-o/lw),this.spawn[c]=Math.min(1,this.spawn[c]+o/aw),this.writeMatrix(c,l,h),this.writeState(c),this.writeColor(c,a.r,a.g,a.b)}attack(t){const e=this.indexById.get(t);e!==void 0&&(this.swing[e]=1,this.writeState(e))}block(t){const e=this.indexById.get(t);e!==void 0&&(this.blockVal[e]=1,this.writeState(e))}markDead(t){const e=this.indexById.get(t);e!==void 0&&(this.indexById.delete(t),this.dyingById.set(t,e),this.dyingSlots.push(e),this.die[e]=.001,this.writeState(e))}update(t){for(let e=this.dyingSlots.length-1;e>=0;e--){const n=this.dyingSlots[e];this.die[n]=Math.min(1,this.die[n]+t/ow),this.writeState(n);const s=.5-this.die[n]*.25;if(this.writeColor(n,s,s,s*1.05),this.die[n]>=1){this.dyingSlots.splice(e,1);for(const[a,c]of this.dyingById)c===n&&this.dyingById.delete(a);const r=this.mesh.instanceMatrix.array,o=n*16;r[o]=0,r[o+1]=0,r[o+2]=0,r[o+4]=0,r[o+5]=0,r[o+6]=0,r[o+8]=0,r[o+9]=0,r[o+10]=0,this.mesh.instanceMatrix.needsUpdate=!0,this.freeList.push(n)}}}syncActive(t){for(const[e,n]of this.indexById)if(!t.has(e)){this.indexById.delete(e),this.freeList.push(n);const s=this.mesh.instanceMatrix.array,r=n*16;s[r]=0,s[r+1]=0,s[r+2]=0,s[r+4]=0,s[r+5]=0,s[r+6]=0,s[r+8]=0,s[r+9]=0,s[r+10]=0,this.mesh.instanceMatrix.needsUpdate=!0}}clear(){this.indexById.clear(),this.dyingById.clear(),this.dyingSlots.length=0,this.freeList.length=0,this.mesh.count=0,this.mesh.instanceMatrix.needsUpdate=!0}}class uw{constructor(t,e=64){D(this,"meshes",[]);D(this,"batches",new Map);D(this,"idToBatch",new Map);for(const n of Object.values(t)){const s=md[n.meshRecipe]??md.guardNpc,r=new hw(n.id,n,s,e);this.batches.set(n.id,r),this.meshes.push(r.mesh)}}hpBarY(t){const e=this.batches.get(t);return e?e.hpBarY():.85}upsert(t,e,n,s,r,o,a,c){const l=this.batches.get(e);l&&(l.upsert(t,n,s,r,o,a,c),this.idToBatch.set(t,l))}attack(t){const e=this.idToBatch.get(t);e==null||e.attack(t)}block(t){const e=this.idToBatch.get(t);e==null||e.block(t)}markDead(t){const e=this.idToBatch.get(t);e&&(e.markDead(t),this.idToBatch.delete(t))}update(t){for(const e of this.batches.values())e.update(t)}syncActive(t){for(const[e,n]of this.idToBatch)t.has(e)||n.syncActive(t);for(const[e]of this.idToBatch)t.has(e)||this.idToBatch.delete(e)}clear(){for(const t of this.batches.values())t.clear();this.idToBatch.clear()}}const Un=Math.PI*2,Lt=(i,t)=>i+Math.random()*(t-i),Io=[1,.95,.75],Ec=[1,.78,.32],Tc=[.75,.14,.02],dw=[1,.7,.2],fw=[.6,.08,0],gd=[1,.9,.55],_d=[.9,.3,.05],Ac=[.8,.97,1],Cc=[.15,.45,.95],pw=[.35,.65,.85],vd=[.55,.55,.6],xd=[.3,.3,.34],mw=[.8,.68,.5],gw=[1,.85,.9],Md=[1,.2,.3],yd=[1,.82,.3],wd=[.9,.95,1];function Gs(i,t,e,n){const s=i+Lt(-n,n),r=t+Lt(-n,n)*.7,o=e+Lt(-n,n),a=Math.hypot(s,r,o)||1;return[s/a,r/a,o/a]}class _w{constructor(t){this.fx=t}fire(t){switch(t.recipe){case"cannon":return this.cannon(t);case"sniper":return this.sniper(t);case"bomber":return this.bomber(t);case"frost":return this.frost(t)}}accent(t,e){if(t.tier<=0)return;const n=t.tier===1?yd:wd;for(let s=0;s<e*t.tier;s++){const r=Gs(t.dx,t.dy,t.dz,.45),o=Lt(4,8);this.fx.emitGlow({x:t.mx,y:t.my,z:t.mz,vx:r[0]*o,vy:r[1]*o,vz:r[2]*o,life:Lt(.2,.4),size:.1,size1:.03,c0:n,c1:vw(n,.35),drag:.9,gravity:-6,stretch:.7,fadePow:1})}}cannon(t){const e=this.fx,n=1+t.tier*.15;e.emitGlow({x:t.mx,y:t.my,z:t.mz,life:.1,size:.5*n,size1:.95*n,c0:Io,c1:[1,.5,.12],fadePow:1.6});for(let s=0;s<6;s++){const r=Gs(t.dx,t.dy,t.dz,.35),o=Lt(2.5,5.5);e.emitGlow({x:t.mx+t.dx*.05,y:t.my,z:t.mz+t.dz*.05,vx:r[0]*o,vy:r[1]*o,vz:r[2]*o,life:Lt(.14,.26),size:.2*n,size1:.5*n,c0:Ec,c1:Tc,drag:3,fadePow:1.4,rot:Lt(0,Un),spin:Lt(-3,3)})}for(let s=0;s<10;s++){const r=Gs(t.dx,t.dy,t.dz,.3),o=Lt(5,9);e.emitGlow({x:t.mx,y:t.my,z:t.mz,vx:r[0]*o,vy:r[1]*o,vz:r[2]*o,life:Lt(.18,.34),size:.1,size1:.03,c0:gd,c1:_d,drag:.8,gravity:-7,stretch:.7,fadePow:1})}for(let s=0;s<5;s++){const r=Lt(1.2,2.6);e.emitSmoke({x:t.mx,y:t.my,z:t.mz,vx:t.dx*r+Lt(-.2,.2),vy:t.dy*r+Lt(.2,.5),vz:t.dz*r+Lt(-.2,.2),life:Lt(.9,1.4),size:.16*n,size1:Lt(.5,.8)*n,c0:vd,c1:xd,drag:1.4,gain:.6,fadeIn:.05,fadePow:1.2,rot:Lt(0,Un),spin:Lt(-1,1)})}e.ring(t.mx+t.dx*.2,.09,t.mz+t.dz*.2,.5*n,.22,.95,.8,.55),this.accent(t,3)}sniper(t){const e=this.fx,n=1+t.tier*.15;for(let s=0;s<9;s++){const r=.2+s*.38,o=t.mx+t.dx*r,a=t.my+t.dy*r,c=t.mz+t.dz*r,l=1-s*.07;e.emitGlow({x:o,y:a,z:c,life:.07+s*.004,size:.22*n*l,c0:[1,.3,.38],gain:1,fadePow:1}),e.emitGlow({x:o,y:a,z:c,life:.055,size:.1*n*l,c0:[1,.92,.92],gain:1,fadePow:1})}e.emitGlow({x:t.mx,y:t.my,z:t.mz,life:.12,size:.4*n,size1:.85*n,c0:gw,c1:Md,fadePow:1.5});for(let s=0;s<5;s++){const r=Lt(1.5,3);e.emitGlow({x:t.mx-t.dx*.5,y:t.my+.05,z:t.mz-t.dz*.5,vx:-t.dx*r+Lt(-.6,.6),vy:Lt(.8,2),vz:-t.dz*r+Lt(-.6,.6),life:Lt(.2,.4),size:.08,size1:.02,c0:[1,.6,.65],c1:Md,drag:1,gravity:-6,stretch:.6,fadePow:1})}e.emitSmoke({x:t.mx,y:t.my,z:t.mz,vx:t.dx*.8,vy:.4,vz:t.dz*.8,life:.7,size:.1,size1:.3,c0:[.5,.5,.55],gain:.35,drag:1.2,fadePow:1,rot:Lt(0,Un)}),e.ring(t.mx+t.dx*.3,.09,t.mz+t.dz*.3,.32*n,.16,1,.3,.4),this.accent(t,2)}bomber(t){const e=this.fx,n=1+t.tier*.15;e.emitGlow({x:t.mx,y:t.my,z:t.mz,life:.14,size:.8*n,size1:1.5*n,c0:Io,c1:[1,.5,.12],fadePow:1.6});for(let s=0;s<8;s++){const r=Gs(t.dx,t.dy,t.dz,.3),o=Lt(2.5,5);e.emitGlow({x:t.mx,y:t.my,z:t.mz,vx:r[0]*o,vy:r[1]*o,vz:r[2]*o,life:Lt(.22,.4),size:.25*n,size1:.75*n,c0:Ec,c1:Tc,drag:2.2,fadePow:1.4,rot:Lt(0,Un),spin:Lt(-2,2)})}for(let s=0;s<7;s++){const r=Lt(1.2,2.6);e.emitSmoke({x:t.mx,y:t.my,z:t.mz,vx:t.dx*r+Lt(-.2,.2),vy:t.dy*r+.5,vz:t.dz*r+Lt(-.2,.2),life:Lt(1.3,2),size:.25*n,size1:Lt(.8,1.1)*n,c0:vd,c1:xd,drag:1.1,gain:.7,fadeIn:.06,fadePow:1.2,rot:Lt(0,Un),spin:Lt(-.8,.8)})}for(let s=0;s<12;s++){const r=Gs(t.dx,t.dy,t.dz,.5),o=Lt(3,7);e.emitGlow({x:t.mx,y:t.my,z:t.mz,vx:r[0]*o,vy:r[1]*o,vz:r[2]*o,life:Lt(.5,.9),size:.11,size1:.03,c0:dw,c1:fw,drag:.7,gravity:-6,stretch:.6,fadePow:1.2})}for(let s=0;s<8;s++){const r=s/8*Un+Lt(-.2,.2),o=Lt(.9,1.6);e.emitGlow({x:t.bx+Math.cos(r)*.45,y:.12,z:t.bz+Math.sin(r)*.45,vx:Math.cos(r)*o,vy:.2,vz:Math.sin(r)*o,life:Lt(.5,.8),size:.3,size1:.75,c0:mw,c1:[.4,.34,.25],drag:2.4,gain:.35,fadePow:1.2,rot:Lt(0,Un),spin:Lt(-1,1)})}e.ring(t.bx,.09,t.bz,.95*n,.3,1,.7,.3),this.accent(t,3)}frost(t){const e=this.fx,n=1+t.tier*.15;e.emitGlow({x:t.mx,y:t.my,z:t.mz,life:.13,size:.45*n,size1:.95*n,c0:Ac,c1:[.3,.7,1],fadePow:1.6});for(let s=0;s<9;s++){const r=Gs(t.dx,t.dy,t.dz,.5),o=Lt(5,8);e.emitGlow({x:t.mx,y:t.my,z:t.mz,vx:r[0]*o,vy:r[1]*o,vz:r[2]*o,life:Lt(.25,.4),size:.12,size1:.04,c0:Ac,c1:Cc,drag:1.2,gravity:-2,stretch:.7,fadePow:1.2})}for(let s=0;s<8;s++){const r=Lt(0,Un);e.emitGlow({x:t.mx+Math.cos(r)*Lt(.05,.25),y:t.my+Lt(-.15,.2),z:t.mz+Math.sin(r)*Lt(.05,.25),vx:Math.cos(r)*.4,vy:Lt(.2,.6),vz:Math.sin(r)*.4,life:Lt(.8,1.2),size:.08,size1:.01,c0:[.9,1,1],c1:Cc,drag:.6,fadeIn:.04,fadePow:1})}for(let s=0;s<3;s++)e.emitGlow({x:t.mx+Lt(-.1,.1),y:t.my-.1,z:t.mz+Lt(-.1,.1),vy:.3,life:.6,size:.4,size1:.9,c0:pw,gain:.3,drag:1.5,rot:Lt(0,Un),spin:Lt(-.5,.5),fadeIn:.04});e.ring(t.bx,.09,t.bz,.7*n,.3,.5,.9,1),this.accent(t,2)}hit(t,e,n,s,r){const o=this.fx,a=Math.max(3,Math.min(9,Math.round(3+s*40))),c=r==="slow"?Ac:r==="burn"?Ec:gd,l=r==="slow"?Cc:r==="burn"?Tc:_d;o.emitGlow({x:t,y:e,z:n,life:.07,size:.18+s*.8,size1:.3+s*1.2,c0:Io,c1:l,fadePow:1.4});for(let h=0;h<a;h++){const f=Lt(0,Un),u=Lt(2,4.5);o.emitGlow({x:t,y:e,z:n,vx:Math.cos(f)*u,vy:Lt(.8,2.6),vz:Math.sin(f)*u,life:Lt(.14,.3),size:.08,size1:.02,c0:c,c1:l,drag:1.2,gravity:-8,stretch:.6,fadePow:1})}}levelUp(t,e,n){const s=this.fx,r=n>=2?wd:yd,o=n>=2?[.4,.75,1]:[.95,.55,.1];for(let a=0;a<9;a++)s.emitGlow({x:t+Lt(-.08,.08),y:.15+a*.16,z:e+Lt(-.08,.08),vy:Lt(.6,1.3),life:Lt(.45,.7),size:.42,size1:.14,c0:r,c1:o,drag:1.2,gain:.9,fadeIn:.04,fadePow:1.3});s.emitGlow({x:t,y:.7,z:e,life:.2,size:.9,size1:1.7,c0:Io,c1:r,fadePow:1.6});for(let a=0;a<18;a++){const c=a/18*Un*2,l=.38,h=1.6;s.emitGlow({x:t+Math.cos(c)*l,y:.1+a/18*.5,z:e+Math.sin(c)*l,vx:-Math.sin(c)*h,vy:Lt(1.2,2.2),vz:Math.cos(c)*h,life:Lt(.7,1.1),size:.09,size1:.01,c0:r,c1:o,drag:.5,fadeIn:.03,fadePow:1})}for(let a=0;a<10;a++){const c=Lt(0,Un),l=Lt(2.5,5);s.emitGlow({x:t,y:.5,z:e,vx:Math.cos(c)*l,vy:Lt(1,3),vz:Math.sin(c)*l,life:Lt(.3,.55),size:.1,size1:.03,c0:r,c1:o,drag:1.1,gravity:-6,stretch:.7,fadePow:1})}s.ring(t,.09,e,1.15,.5,r[0],r[1],r[2]),s.ring(t,.1,e,.7,.32,1,1,.9)}}function vw(i,t){return[i[0]*t,i[1]*t,i[2]*t]}function xw(i,t){const{world:e}=i,{Position:n,Enemy:s,Projectile:r,Tower:o,Movable:a,Dead:c,Status:l,Health:h,Velocity:f,Building:u,Npc:d}=i.comps,g=[];for(const v of e.query(s,a,n)){if(v.has(c))continue;const E=v.get(n),x=v.get(h),w=v.has(l)?v.get(l):null;g.push({id:v.id,defId:v.get(s).defId,x:E.x,z:E.z??E.y,hp:x.current,hpMax:x.max,status:w?{kind:w.kind,factor:w.factor,damagePerSecond:w.damagePerSecond}:null,hitSeq:v.get(s).hitSeq,hitElement:v.get(s).hitElement,hitCrit:v.get(s).hitCrit})}const _=[];for(const v of e.query(r,a,n)){const E=v.get(n),x=v.get(f),w=v.get(r);_.push({id:v.id,x:E.x,z:E.z??E.y,dx:x.dx,dy:x.dy,visual:w.visual,radius:w.radius})}const p=[];for(const v of e.query(o,n)){const E=v.get(o),x=v.get(n);let w=null,A=null;if(E.targetId!=null){const S=e.getEntity(E.targetId);if(S&&S.has(n)&&!S.has(c)){const b=S.get(n);w=b.x,A=b.z??b.y}}p.push({id:v.id,defId:E.defId,x:x.x,z:x.z??x.y,tier:E.tier,recoil:E.recoil,targetX:w,targetZ:A})}const m=[],M=[];for(const v of e.query(u,n)){if(v.has(c))continue;const E=v.get(u),x=v.get(n);let w=null,A=null,S=0,b=1;if(E.blockerTileIdx!=null){w=t.tileCenterX[E.blockerTileIdx],A=t.tileCenterY[E.blockerTileIdx];const q=w-x.x,G=A-x.y,L=Math.hypot(q,G);L>1e-4&&(S=q/L,b=G/L)}else{const q=Math.floor(x.x),G=Math.floor(x.y),L=[[q,G-1],[q+1,G],[q,G+1],[q-1,G]];for(const[B,K]of L){if(B<0||K<0||B>=t.map.width||K>=t.map.height||t.map.tiles[K*t.map.width+B]!==1)continue;const st=t.tileCenterX[K*t.map.width+B]-x.x,gt=t.tileCenterY[K*t.map.width+B]-x.y,dt=Math.hypot(st,gt);dt>1e-4&&(S=st/dt,b=gt/dt);break}}const T=Ks(E.defId,E.tier);let I=0,F=!1;const k=E.npcIds.length;for(let q=0;q<k;q++){const G=e.getEntity(E.npcIds[q]);if(!G||G.has(c)||!G.has(d))continue;const L=G.get(d),B=G.get(n),K=G.get(h);I++,L.engaged>0&&(F=!0),M.push({id:G.id,defId:L.defId,x:B.x,z:B.z??B.y,hp:K.current,hpMax:K.max,facingX:L.facingX,facingZ:L.facingY,attacking:L.attackTimer>T.attackCooldown-.15,slotIndex:q,slotCount:k,blockerX:w,blockerZ:A})}m.push({id:v.id,defId:E.defId,x:x.x,z:x.y??x.z,tier:E.tier,blockerX:w,blockerZ:A,facingX:S,facingZ:b,npcAlive:I,npcMax:ki(E.defId,E.tier).garrisonSize,engagedAny:F})}const y=t.deathEvents.splice(0,t.deathEvents.length);return{generation:e.generation,enemies:g,projectiles:_,towers:p,buildings:m,npcs:M,deaths:y}}const Ie=Object.freeze({NORMAL:0,CRIT:1,FIRE:2,POISON:3,FROST:4,HEAL:5,GOLD:6}),Rc={[Ie.NORMAL]:{color:new H(16777215),scale:.45,duration:.8,floatHeight:1.3,drift:.35,exclamation:!1,plus:!1},[Ie.CRIT]:{color:new H(16758531),scale:.82,duration:1.05,floatHeight:1.9,drift:.5,exclamation:!0,plus:!1},[Ie.FIRE]:{color:new H(16738832),scale:.5,duration:.85,floatHeight:1.5,drift:.25,exclamation:!1,plus:!1},[Ie.POISON]:{color:new H(8381184),scale:.42,duration:.9,floatHeight:1.2,drift:.3,exclamation:!1,plus:!1},[Ie.FROST]:{color:new H(7328511),scale:.5,duration:.85,floatHeight:1.4,drift:.25,exclamation:!1,plus:!1},[Ie.HEAL]:{color:new H(4906624),scale:.5,duration:.95,floatHeight:1.3,drift:.15,exclamation:!1,plus:!0},[Ie.GOLD]:{color:new H(16765774),scale:.45,duration:.9,floatHeight:1.6,drift:.1,exclamation:!1,plus:!0}},Mw=10,yw=12,ww=13,Sw=14,bw=15,a0=["0","1","2","3","4","5","6","7","8","9","!","-","K","M",".","+"],Ko=a0.length,ts=64,c0=10,Sd=16,bd=[.6,.46,.58,.58,.6,.58,.6,.54,.6,.6,.42,.5,.64,.74,.3,.58],Kn=256;class Ew{constructor(t,e=600){D(this,"maxDigits");D(this,"cursor",0);D(this,"elapsedTime",0);D(this,"_digitScratch",new Uint8Array(Sd));D(this,"origins");D(this,"metas");D(this,"styles");D(this,"extras");D(this,"motions");D(this,"popIdx");D(this,"popLen");D(this,"aggKey",new Int32Array(Kn));D(this,"aggAcc",new Float32Array(Kn));D(this,"aggDue",new Float32Array(Kn));D(this,"aggX",new Float32Array(Kn));D(this,"aggY",new Float32Array(Kn));D(this,"aggZ",new Float32Array(Kn));D(this,"aggType",new Uint8Array(Kn));D(this,"aggInterval",new Float32Array(Kn));D(this,"attrOrigin");D(this,"attrMeta");D(this,"attrStyle");D(this,"attrExtra");D(this,"attrMotion");D(this,"geometry");D(this,"material");D(this,"atlasTexture");D(this,"mesh");D(this,"scene");this.scene=t,this.maxDigits=Math.max(Sd,e);const n=this.maxDigits;this.origins=new Float32Array(n*3),this.metas=new Float32Array(n*4),this.styles=new Float32Array(n*4),this.extras=new Float32Array(n*4),this.motions=new Float32Array(n*2),this.popIdx=new Uint8Array(n),this.popLen=new Uint8Array(n),this.atlasTexture=Tw();const s=new xn(1,1);this.geometry=new fx,this.geometry.index=s.index,this.geometry.setAttribute("position",s.attributes.position),this.geometry.setAttribute("uv",s.attributes.uv),this.geometry.instanceCount=n,s.dispose(),this.attrOrigin=new rn(this.origins,3),this.attrMeta=new rn(this.metas,4),this.attrStyle=new rn(this.styles,4),this.attrExtra=new rn(this.extras,4),this.attrMotion=new rn(this.motions,2);for(const r of[this.attrOrigin,this.attrMeta,this.attrStyle,this.attrExtra,this.attrMotion])r.setUsage(_n);this.geometry.setAttribute("aOrigin",this.attrOrigin),this.geometry.setAttribute("aMeta",this.attrMeta),this.geometry.setAttribute("aStyle",this.attrStyle),this.geometry.setAttribute("aExtra",this.attrExtra),this.geometry.setAttribute("aMotion",this.attrMotion),this.material=Aw(this.atlasTexture),this.mesh=new Dt(this.geometry,this.material),this.mesh.frustumCulled=!1,this.mesh.renderOrder=999,this.mesh.castShadow=!1,this.mesh.receiveShadow=!1,t.add(this.mesh)}setScale(t){this.material.uniforms.uScale.value=t}setPerspectiveCompensation(t){this.material.uniforms.uPersp.value=t}spawn(t,e,n,s,r=Ie.NORMAL){if(!(s>0))return;const o=Rc[r]??Rc[Ie.NORMAL],a=Rc[r]?r:Ie.NORMAL,c=this._format(Math.max(1,Math.round(s)),o),l=Math.random(),h=t+(Math.random()-.5)*.4,f=n+(Math.random()-.5)*.4;let u=0;for(let g=0;g<c;g++)u+=bd[this._digitScratch[g]];let d=-u*.5;for(let g=0;g<c;g++){const _=bd[this._digitScratch[g]],p=this.cursor;this._evict(p),this.cursor=(this.cursor+1)%this.maxDigits;const m=p*2,M=p*3,y=p*4;this.origins[M]=h,this.origins[M+1]=e,this.origins[M+2]=f,this.metas[y]=this.elapsedTime,this.metas[y+1]=o.duration,this.metas[y+2]=this._digitScratch[g],this.metas[y+3]=d+_*.5,d+=_,this.styles[y]=o.color.r,this.styles[y+1]=o.color.g,this.styles[y+2]=o.color.b,this.styles[y+3]=o.scale,this.extras[y]=a,this.extras[y+1]=l,this.extras[y+2]=g,this.extras[y+3]=c,this.motions[m]=o.floatHeight,this.motions[m+1]=o.drift,this.popIdx[p]=g,this.popLen[p]=c}this.attrOrigin.needsUpdate=!0,this.attrMeta.needsUpdate=!0,this.attrStyle.needsUpdate=!0,this.attrExtra.needsUpdate=!0,this.attrMotion.needsUpdate=!0}spawnFor(t,e,n,s,r,o=Ie.NORMAL,a=.22){if(!(r>0))return;const c=t*8+o+1;let l=-1;for(let h=0;h<Kn;h++){const f=this.aggKey[h];if(f===c){this.elapsedTime>=this.aggDue[h]&&this.aggAcc[h]===0?(this.spawn(e,n,s,r,o),this.aggDue[h]=this.elapsedTime+a):(this.aggAcc[h]+=r,this.aggX[h]=e,this.aggY[h]=n,this.aggZ[h]=s);return}f===0&&l<0&&(l=h)}this.spawn(e,n,s,r,o),l>=0&&(this.aggKey[l]=c,this.aggAcc[l]=0,this.aggDue[l]=this.elapsedTime+a,this.aggInterval[l]=a,this.aggType[l]=o,this.aggX[l]=e,this.aggY[l]=n,this.aggZ[l]=s)}update(t){this.elapsedTime+=Math.min(t,.1),this.material.uniforms.uTime.value=this.elapsedTime;for(let e=0;e<Kn;e++)this.aggKey[e]===0||this.elapsedTime<this.aggDue[e]||(this.aggAcc[e]>0?(this.spawn(this.aggX[e],this.aggY[e],this.aggZ[e],this.aggAcc[e],this.aggType[e]),this.aggAcc[e]=0,this.aggDue[e]=this.elapsedTime+this.aggInterval[e]):this.elapsedTime>this.aggDue[e]+1&&(this.aggKey[e]=0))}reset(){this.metas.fill(0),this.cursor=0,this.aggKey.fill(0),this.aggAcc.fill(0),this.attrMeta.needsUpdate=!0}dispose(){this.scene.remove(this.mesh),this.geometry.dispose(),this.material.dispose(),this.atlasTexture.dispose()}_evict(t){const e=t*4,n=this.metas[e+1];if(n<=0||this.elapsedTime-this.metas[e]>=n)return;const s=this.popIdx[t],r=this.popLen[t],o=this.maxDigits,a=(t-s+o)%o;for(let c=0;c<r;c++){const l=(a+c)%o;l!==t&&(this.metas[l*4+1]=0)}}_format(t,e){const n=this._digitScratch;let s=0;e.plus&&(n[s++]=bw);let r=t,o=0;r>=1e6?(r/=1e6,o=ww):r>=1e4&&(r/=1e3,o=yw);const a=Math.floor(r),c=s;let l=a,h=0;do n[s++]=l%10,l=l/10|0,h++;while(l>0&&h<7);for(let f=c,u=s-1;f<u;f++,u--){const d=n[f];n[f]=n[u],n[u]=d}if(o){const f=a<100?Math.floor((r-a)*10):0;f>0&&(n[s++]=Sw,n[s++]=f),n[s++]=o}return e.exclamation&&(n[s++]=Mw),s}}const Nr=1e20;function Ed(i,t,e,n,s,r,o){r[0]=0,o[0]=-Nr,o[1]=Nr,s[0]=i[t];for(let a=1,c=0,l=0;a<n;a++){s[a]=i[t+a*e];const h=a*a;do{const f=r[c];l=(s[a]-s[f]+h-f*f)/(a-f)/2}while(l<=o[c]&&--c>-1);c++,r[c]=a,o[c]=l,o[c+1]=Nr}for(let a=0,c=0;a<n;a++){for(;o[c+1]<a;)c++;const l=r[c],h=a-l;i[t+a*e]=s[l]+h*h}}function Td(i,t,e,n,s){for(let r=0;r<t;r++)Ed(i,r,t,t,e,n,s);for(let r=0;r<t;r++)Ed(i,r*t,1,t,e,n,s)}function Tw(){const i=ts*Ko,t=ts,e=document.createElement("canvas");e.width=i,e.height=t;const n=e.getContext("2d",{willReadFrequently:!0});n.clearRect(0,0,i,t),n.font="900 40px system-ui, -apple-system, sans-serif",n.textAlign="center",n.textBaseline="middle",n.fillStyle="#ffffff";for(let d=0;d<Ko;d++)n.fillText(a0[d],d*ts+ts*.5,ts*.54);const s=n.getImageData(0,0,i,t).data,r=ts,o=new Float32Array(r*r),a=new Float32Array(r*r),c=new Float64Array(r),l=new Uint16Array(r),h=new Float64Array(r+1),f=n.createImageData(i,t);for(let d=0;d<Ko;d++){for(let g=0;g<r;g++)for(let _=0;_<r;_++){const p=s[(g*i+d*r+_)*4+3]/255,m=g*r+_;if(p===1)o[m]=0,a[m]=Nr;else if(p===0)o[m]=Nr,a[m]=0;else{const M=.5-p;o[m]=M>0?M*M:0,a[m]=M<0?M*M:0}}Td(o,r,c,l,h),Td(a,r,c,l,h);for(let g=0;g<r;g++)for(let _=0;_<r;_++){const p=g*r+_,m=Math.sqrt(o[p])-Math.sqrt(a[p]),M=Math.min(1,Math.max(0,.5-m/(2*c0))),y=(g*i+d*r+_)*4,v=Math.round(M*255);f.data[y]=v,f.data[y+1]=v,f.data[y+2]=v,f.data[y+3]=255}}n.putImageData(f,0,0);const u=new wa(e);return u.minFilter=Fn,u.magFilter=Fn,u.generateMipmaps=!1,u.colorSpace=Qn,u}function Aw(i){return new tn({uniforms:{uTime:{value:0},uAtlas:{value:i},uScale:{value:1},uPersp:{value:.6}},vertexShader:`
      attribute vec3 aOrigin;
      attribute vec4 aMeta;   // x start, y duration, z glyph, w glyph centre offset (quad widths)
      attribute vec4 aStyle;  // rgb color, a base scale
      attribute vec4 aExtra;  // x type, y seed, z rank, w count
      attribute vec2 aMotion; // x float height, y sideways drift

      uniform float uTime;
      uniform float uScale;
      uniform float uPersp;

      varying vec2 vUv;
      varying float vGlyph;
      varying vec3 vColor;
      varying float vAlpha;
      varying float vType;
      varying float vAge;
      varying float vT;
      varying float vRank;
      varying float vSeed;

      void main() {
        float type = aExtra.x;
        float seed = aExtra.y;
        float rank = aExtra.z;
        float duration = aMeta.y;
        // digits pop in one after another
        float age = uTime - aMeta.x - rank * 0.022;

        if (duration <= 0.0 || age < 0.0 || age >= duration) {
          gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
          return;
        }
        float t = age / duration;
        bool isCrit = abs(type - 1.0) < 0.5;
        bool isFire = abs(type - 2.0) < 0.5;
        bool isPoison = abs(type - 3.0) < 0.5;
        bool isFrost = abs(type - 4.0) < 0.5;

        // pop-in with overshoot (crit: bigger and punchier), settle, shrink out
        float from = isCrit ? 0.2 : 0.4;
        float peak = isCrit ? 1.65 : 1.25;
        float popIn = mix(from, peak, smoothstep(0.0, 0.12, t));
        float settle = mix(popIn, 1.0, smoothstep(0.12, 0.30, t));
        if (isCrit) settle *= 1.0 + 0.06 * sin(age * 22.0) * (1.0 - t); // heartbeat
        float endShrink = 1.0 - 0.25 * smoothstep(0.8, 1.0, t);
        float scale = aStyle.a * settle * endShrink * uScale;

        // rise (ease-out, tiny sag at the end) + sideways arc
        float rise = 1.0 - pow(1.0 - t, 3.0);
        float yOff = rise * aMotion.x - t * t * 0.12 * aMotion.x;
        float xOff = (seed - 0.5) * 2.0 * aMotion.y * rise;

        vec2 jitter = vec2(0.0);
        if (isCrit) {
          float k = 1.0 - smoothstep(0.0, 0.2, t);
          jitter = vec2(sin(age * 95.0 + rank * 4.0), cos(age * 110.0 + rank * 3.0)) * 0.05 * k;
        } else if (isFire) {
          jitter = vec2(sin(age * 24.0 + rank * 2.0 + seed * 6.0) * 0.015, abs(sin(age * 15.0 + seed * 9.0)) * 0.04);
        } else if (isPoison) {
          xOff += sin(age * 8.0 + rank * 1.2 + seed * 6.28) * 0.06 * rise;
        } else if (isFrost) {
          jitter = vec2(sin(age * 40.0 + rank) * 0.006, 0.0);
        }

        // tilt the whole number a little, straightening out as it rises
        float rot = (seed - 0.5) * (isCrit ? 0.5 : 0.28) * (1.0 - 0.6 * smoothstep(0.0, 0.4, t));
        float cr = cos(rot);
        float sr = sin(rot);
        vec2 q = vec2(position.x + aMeta.w, position.y);
        vec2 rq = vec2(cr * q.x - sr * q.y, sr * q.x + cr * q.y);

        vec4 mv = modelViewMatrix * vec4(aOrigin, 1.0);
        // perspective compensation: 0 = world size, 1 = constant screen size
        float persp = clamp(pow(max(0.001, -mv.z) / 24.0, uPersp), 0.5, 2.5);
        mv.xy += rq * scale * persp + (vec2(xOff, yOff) + jitter) * persp;
        gl_Position = projectionMatrix * mv;

        vUv = uv;
        vGlyph = aMeta.z;
        vColor = aStyle.rgb;
        vAlpha = 1.0 - smoothstep(0.6, 1.0, t);
        vType = type;
        vAge = age;
        vT = t;
        vRank = rank;
        vSeed = seed;
      }
    `,fragmentShader:`
      uniform sampler2D uAtlas;

      varying vec2 vUv;
      varying float vGlyph;
      varying vec3 vColor;
      varying float vAlpha;
      varying float vType;
      varying float vAge;
      varying float vT;
      varying float vRank;
      varying float vSeed;

      const float GLYPHS = ${Ko.toFixed(1)};
      const float CELL = ${ts.toFixed(1)};
      // distance stored per side is ${c0}px: this edge is ~4px outside the glyph
      const float OUTLINE_EDGE = 0.30;

      float sdf(vec2 uv) {
        float cellW = 1.0 / GLYPHS;
        float ht = 0.5 / (GLYPHS * CELL);
        float u = vGlyph * cellW + clamp(uv.x * cellW, ht, cellW - ht);
        float v = clamp(uv.y, 0.5 / CELL, 1.0 - 0.5 / CELL);
        return texture2D(uAtlas, vec2(u, v)).r;
      }

      void main() {
        bool isCrit = abs(vType - 1.0) < 0.5;
        bool isFire = abs(vType - 2.0) < 0.5;
        bool isPoison = abs(vType - 3.0) < 0.5;
        bool isFrost = abs(vType - 4.0) < 0.5;

        float d = sdf(vUv);
        float aa = max(fwidth(d) * 0.75, 0.004);
        float fill = smoothstep(0.5 - aa, 0.5 + aa, d);
        float outline = smoothstep(OUTLINE_EDGE - aa, OUTLINE_EDGE + aa, d);
        // soft drop shadow, down and to the right
        float shadow = smoothstep(0.30, 0.42, sdf(vUv + vec2(-0.04, 0.05))) * 0.5;

        // fill color: vertical gradient + per-type effect
        vec3 base = vColor;
        vec3 fillCol = mix(base * 0.78, mix(base, vec3(1.0), 0.35), vUv.y);
        if (isFire) {
          float fl = 0.5 + 0.5 * sin(vAge * 14.0 + vUv.y * 4.0 + vSeed * 6.0);
          fillCol = mix(vec3(1.0, 0.15, 0.03), vec3(1.0, 0.85, 0.25), clamp(vUv.y * 0.9 + fl * 0.25, 0.0, 1.0));
        } else if (isFrost) {
          fillCol = mix(base * 0.75, vec3(0.9, 0.98, 1.0), vUv.y);
          float sh = smoothstep(0.92, 1.0, sin((vUv.x + vAge * 2.2 + vRank * 0.37) * 5.0));
          fillCol = mix(fillCol, vec3(1.0), sh * 0.8);
        } else if (isCrit) {
          fillCol = mix(base * 0.8, vec3(1.0, 0.97, 0.7), vUv.y);
          float flash = 1.0 - smoothstep(0.0, 0.22, vT); // white-hot at the moment of impact
          fillCol = mix(fillCol, vec3(1.0), flash * 0.85);
        } else if (isPoison) {
          fillCol = mix(base * 0.7, vec3(0.8, 1.0, 0.3), vUv.y);
        }

        vec3 outCol = mix(vec3(0.02), base * 0.2, 0.7);
        vec3 rgb = mix(vec3(0.0), outCol, outline);
        rgb = mix(rgb, fillCol, fill);
        float a = max(outline, shadow);

        // glow halo for the loud types
        float glowAmt = (isCrit ? 0.7 : (isFire || isFrost) ? 0.35 : 0.0) * (1.0 - vT);
        if (glowAmt > 0.0) {
          float g = smoothstep(0.05, 0.4, d) * glowAmt;
          rgb += base * g * 0.6;
          a = max(a, g * 0.5);
        }

        a *= vAlpha;
        if (a < 0.01) discard;
        gl_FragColor = vec4(rgb, a);
        #include <colorspace_fragment>
      }
    `,transparent:!0,depthWrite:!1,depthTest:!1})}const Wn=class Wn{constructor(t,e,n,s,r){D(this,"fleet");D(this,"allyFleet");D(this,"buildings",new Map);D(this,"blockerDecals");D(this,"activeDecalIds",new Set);D(this,"activeBuildingIds",new Map);D(this,"activeNpcIds",new Set);D(this,"barIds",new Set);D(this,"hpBg");D(this,"hpFg");D(this,"projectiles");D(this,"bombs");D(this,"tracers");D(this,"frostBolts");D(this,"towers",new Map);D(this,"sharedTowerMaterial");D(this,"buildingBaseMats",new Map);D(this,"waveTime",{value:0});D(this,"frostMaterial");D(this,"tierGoldMaterial");D(this,"tierRadiantMaterial");D(this,"towerMetalMaterial");D(this,"towerLitMaterial");D(this,"tmpQuatId",new An);D(this,"tmpColor",new H);D(this,"tmpMat4",new ce);D(this,"tmpQuat",new An);D(this,"tmpScale",new U);D(this,"tmpVec",new U);D(this,"tmpVec2",new U);D(this,"tmpVec3",new U);D(this,"UP_Y",new U(0,1,0));D(this,"hpStops",[[1,new H(3858015)],[.6,new H(16436245)],[.3,new H(16486972)],[0,new H(15680580)]]);D(this,"WHITE",new H(1,1,1));D(this,"EMPTY_IDS",new Set);D(this,"towerYaw",new Map);D(this,"towerHoldYaw",new Map);D(this,"towerIdleT",new Map);D(this,"prevRecoil",new Map);D(this,"prevTier",new Map);D(this,"levelPop",new Map);D(this,"hitBudget",0);D(this,"towerMuzzle",new Map);D(this,"projOrigin",new Map);D(this,"shotFx");D(this,"activeTowerEnts",new Set);D(this,"activeEnemyIds",new Set);D(this,"activeProjIds",new Set);D(this,"activeTowerIds",new Map);D(this,"prevEnemyMeta",new Map);D(this,"prevEnemyHealth",new Map);D(this,"prevEnemyHitSeq",new Map);D(this,"popups");D(this,"dotAcc",new Map);D(this,"prevProjMeta",new Map);D(this,"enemyFlash",new Map);D(this,"prevNpcAttacking",new Map);D(this,"prevNpcHealth",new Map);D(this,"prevNpcMeta",new Map);D(this,"npcFlash",new Map);D(this,"npcSeen",new Set);D(this,"simTime",0);D(this,"lastGeneration",-1);this.camera=e,this.particles=n,this.sim=s,this.getCtx=r,this.fleet=new $y(na,1024),this.allyFleet=new uw(Zs,64),this.shotFx=new _w(this.particles);const o=new xn(1,1);o.translate(.5,0,0),this.hpFg=new Dn(o,new Fe({color:16777215}),2048),this.hpBg=new Dn(new xn(1,1),new Fe({color:725024,transparent:!0,opacity:.85}),2048);for(const l of[this.hpFg,this.hpBg])l.mesh.castShadow=!1,l.mesh.receiveShadow=!1;this.projectiles=new Dn(_y(.09),new ee({color:4869719,metalness:.85,roughness:.35}),1024),this.bombs=new Dn(xy(),new ee({vertexColors:!0,roughness:.5,metalness:.4}),1024),this.tracers=new Dn(vy(.65),new ee({emissive:16731418,emissiveIntensity:2.2,color:16769202,blending:on,transparent:!0,depthWrite:!1}),512),this.tracers.mesh.frustumCulled=!1,this.tracers.mesh.castShadow=!1,this.frostBolts=new Dn(My(.6),new Fe({color:16777215,transparent:!0,opacity:.95,blending:on,depthWrite:!1}),512),this.frostBolts.mesh.frustumCulled=!1,this.frostBolts.mesh.castShadow=!1,this.sharedTowerMaterial=new ee({vertexColors:!0,roughness:.6,metalness:.18,flatShading:!0,envMapIntensity:1.1,bumpMap:la(128,22,2),bumpScale:.008}),this.frostMaterial=Px(10147071),this.frostMaterial.vertexColors=!0,this.frostMaterial.flatShading=!0,this.tierGoldMaterial=new ee({vertexColors:!0,metalness:.85,roughness:.32,flatShading:!0,envMapIntensity:1.4}),this.tierRadiantMaterial=new ee({vertexColors:!0,metalness:.65,roughness:.28,flatShading:!0,envMapIntensity:1.2,emissive:16734751,emissiveIntensity:.45}),this.towerMetalMaterial=new ee({vertexColors:!0,roughness:.38,metalness:.55,flatShading:!0,envMapIntensity:1.3}),this.towerLitMaterial=new Fe({vertexColors:!0});for(const l of["cannon","sniper","bomber","frost"]){for(const h of["base","turret","barrel","lit"]){const f=wc(l,h);if(!f)continue;const u=h==="turret"?l:`${l}|${h}`,d=h==="lit"?this.towerLitMaterial:h==="barrel"?this.towerMetalMaterial:h==="turret"&&l==="frost"?this.frostMaterial:this.sharedTowerMaterial,g=new Dn(f,d,256);h==="lit"&&(g.mesh.castShadow=!1,g.mesh.receiveShadow=!1),this.towers.set(u,g)}for(let h=1;h<=2;h++){const f=ad(l,h);f&&this.towers.set(`${l}|${h}`,new Dn(f,h===1?this.tierGoldMaterial:this.tierRadiantMaterial,256))}}for(const l of Object.values(Qe)){const h=l.meshRecipe,f=l.id==="guard"?new U(.16,.86,-.3):new U(.4,.72,.24),u=this.sharedTowerMaterial.clone();u.onBeforeCompile=_=>{_.uniforms.uTime=this.waveTime,_.uniforms.uBanner={value:f},_.vertexShader=_.vertexShader.replace("#include <common>",`#include <common>
uniform float uTime;
uniform vec3 uBanner;`).replace("#include <begin_vertex>",`#include <begin_vertex>
            float bw = 1.0 - smoothstep(0.05, 0.3, distance(transformed, uBanner));
            float bph = uTime * 2.6 + transformed.y * 7.0 + instanceMatrix[3][0] * 1.7 + instanceMatrix[3][2] * 2.3;
            transformed.x += sin(bph) * 0.028 * bw;
            transformed.z += cos(bph * 0.83) * 0.02 * bw;`)},u.customProgramCacheKey=()=>`tdg-building-wave-${h}`,this.buildingBaseMats.set(h,u);const d=wc(h,"base");d&&this.buildings.set(`${h}|base`,new Dn(d,u,64));const g=wc(h,"lit");if(g){const _=new Dn(g,this.towerLitMaterial,64);_.mesh.castShadow=!1,_.mesh.receiveShadow=!1,this.buildings.set(`${h}|lit`,_)}for(let _=1;_<=2;_++){const p=ad(h,_);p&&this.buildings.set(`${h}|${_}`,new Dn(p,_===1?this.tierGoldMaterial:this.tierRadiantMaterial,64))}}const a=new an(.26,.028,4,18).toNonIndexed();a.rotateX(Math.PI/2);const c=new Rn(.09);c.scale(1,.25,1),this.blockerDecals=new Dn(pe([a,c],!1),new Fe({color:16777215,transparent:!0,opacity:.9,blending:on,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),64),this.blockerDecals.mesh.castShadow=!1,this.blockerDecals.mesh.receiveShadow=!1,this.blockerDecals.mesh.renderOrder=2,t.add(...this.fleet.meshes,...this.allyFleet.meshes,this.hpBg.mesh,this.hpFg.mesh,this.projectiles.mesh,this.bombs.mesh,this.tracers.mesh,this.frostBolts.mesh,this.blockerDecals.mesh,...[...this.towers.values()].map(l=>l.mesh),...[...this.buildings.values()].map(l=>l.mesh)),this.popups=new Ew(t,600)}hpColor(t){const e=this.hpStops;for(let n=0;n<e.length-1;n++){const s=e[n][0],r=e[n+1][0];if(t<=s&&t>=r){const o=s===r?0:(s-t)/(s-r);return this.tmpColor.copy(e[n][1]).lerp(e[n+1][1],o)}}return this.tmpColor.set(15680580)}turnToward(t,e,n){let s=e-t;return s=Math.atan2(Math.sin(s),Math.cos(s)),t+Math.max(-n,Math.min(n,s))}enemyColor(t,e){const n=new H(1,1,1);if(t.status){const r=t.status;if(r.kind==="slow")n.lerp(new H(.45,.85,1),Math.min(1,r.factor*.8));else if(r.kind==="burn"){const o=.5+.5*Math.sin(this.simTime*12+t.id);n.lerp(new H(1,.45,.15),.55*o)}}const s=this.enemyFlash.get(t.id)??0;return s>0&&n.lerp(new H(2,2,2),Math.min(1,s/.07)),n}renderBolt(t,e,n,s,r,o,a,c,l=!1){const h=this.tmpVec.set(s.dx,0,s.dy),f=h.length(),u=new U(n.x,r,n.z);let d=this.tmpQuat.identity(),g=.35;if(f>1e-4){h.normalize();const m=new U().crossVectors(this.UP_Y,h);m.lengthSq()>1e-6&&(m.normalize(),d=new An().setFromAxisAngle(m,Math.acos(Math.max(-1,Math.min(1,this.UP_Y.dot(h)))))),g=Math.min(1,Math.max(.3,f*.06))}let _=1,p=1;if(l){const m=Math.sin(this.simTime*41+e*3.7)*.5+.5;_=.75+m*.5,p=.7+m*.6}this.tmpScale.set(_,g,_),this.tmpMat4.compose(u,d,this.tmpScale),t.place(e,u,this.tmpMat4,this.tmpColor.setRGB(o*p,a*p,c*p))}resetBookkeeping(){this.prevEnemyMeta.clear(),this.prevEnemyHealth.clear(),this.prevEnemyHitSeq.clear(),this.prevProjMeta.clear(),this.enemyFlash.clear(),this.towerYaw.clear(),this.towerHoldYaw.clear(),this.towerIdleT.clear(),this.prevRecoil.clear(),this.prevTier.clear(),this.levelPop.clear(),this.towerMuzzle.clear(),this.projOrigin.clear(),this.activeTowerEnts.clear(),this.prevNpcAttacking.clear(),this.prevNpcHealth.clear(),this.prevNpcMeta.clear(),this.npcFlash.clear(),this.npcSeen.clear(),this.activeNpcIds.clear(),this.activeDecalIds.clear(),this.dotAcc.clear(),this.popups.reset();for(const t of this.activeBuildingIds.values())t.clear();this.allyFleet.clear()}update(t,e){this.simTime=e,this.popups.update(t);const n=xw(this.sim,this.getCtx());n.generation!==this.lastGeneration&&(this.lastGeneration=n.generation,this.resetBookkeeping()),this.hitBudget=0;for(const[s,r]of this.enemyFlash){const o=r-t;o<=0?this.enemyFlash.delete(s):this.enemyFlash.set(s,o)}this.syncEnemies(n,t);for(const s of n.deaths){const r=s.crit?Ie.CRIT:s.element===Di.BURN?Ie.FIRE:s.element===Di.ICE?Ie.FROST:Ie.NORMAL;this.popups.spawn(s.x,this.fleet.hpBarY(s.defId)+.35,s.z,s.damage,r)}this.flushDotPopups(),this.syncTowers(n,t),this.syncProjectiles(n),this.waveTime.value=this.simTime,this.syncBuildings(n),this.syncNpcs(n,t),this.barIds.clear();for(const s of this.activeEnemyIds)this.barIds.add(s);for(const s of this.activeNpcIds)this.barIds.add(s);this.hpBg.syncActive(this.barIds),this.hpFg.syncActive(this.barIds)}syncEnemies(t,e){var o,a,c;const n=this.camera.camera.quaternion,s=this.tmpVec2.set(1,0,0).applyQuaternion(n),r=this.tmpVec3.set(0,0,-1).applyQuaternion(n);this.fleet.update(e),this.activeEnemyIds.clear();for(const l of t.enemies){this.activeEnemyIds.add(l.id);const h=na[l.defId],f=l.hp,u=this.prevEnemyHealth.get(l.id);if(u!==void 0&&f<u){this.enemyFlash.set(l.id,.07);const g=u-f,_=this.prevEnemyHitSeq.get(l.id)??0;if(l.hitSeq!==_){const p=l.hitCrit===1?Ie.CRIT:l.hitElement===Di.BURN?Ie.FIRE:l.hitElement===Di.ICE?Ie.FROST:Ie.NORMAL;this.popups.spawn(l.x,this.fleet.hpBarY(l.defId)+.35,l.z,g,p),this.hitBudget<10&&(this.hitBudget++,this.shotFx.hit(l.x,this.fleet.hpBarY(l.defId)*.55,l.z,g/Math.max(1,l.hpMax),((o=l.status)==null?void 0:o.kind)??null))}else if(((a=l.status)==null?void 0:a.kind)==="burn"&&l.status.damagePerSecond>0){const p=this.dotAcc.get(l.id);p?p.amount+=g:this.dotAcc.set(l.id,{amount:g,since:this.simTime})}}this.prevEnemyHitSeq.set(l.id,l.hitSeq),this.prevEnemyMeta.set(l.id,{x:l.x,z:l.z,r:h.color[0],g:h.color[1],b:h.color[2],defId:l.defId}),this.prevEnemyHealth.set(l.id,f),this.fleet.upsert(l.id,h,l.x,l.z,this.enemyColor(l,h),(this.enemyFlash.get(l.id)??0)/.07);const d=Math.max(0,Math.min(1,f/Math.max(1,l.hpMax)));this.tmpVec.set(l.x,this.fleet.hpBarY(h.id),l.z).addScaledVector(r,.015),this.tmpScale.set(.64,.15,1),this.tmpMat4.compose(this.tmpVec,n,this.tmpScale),this.hpBg.place(l.id,this.tmpVec,this.tmpMat4,this.WHITE),this.tmpVec.addScaledVector(r,-.015).addScaledVector(s,-.25),this.tmpScale.set(Math.max(1e-4,.5*d),.07,1),this.tmpMat4.compose(this.tmpVec,n,this.tmpScale),this.hpFg.place(l.id,this.tmpVec,this.tmpMat4,this.hpColor(d)),((c=l.status)==null?void 0:c.kind)==="slow"&&this.particles.frostAura(l.x,l.z,e)}this.fleet.syncActive(this.activeEnemyIds);for(const[l,h]of this.prevEnemyMeta)if(!this.activeEnemyIds.has(l)){this.particles.enemyDeath(h.x,h.z,h.r,h.g,h.b);const f=this.dotAcc.get(l);if(f){const u=Math.round(f.amount);u>=1&&this.popups.spawn(h.x,this.fleet.hpBarY(h.defId)+.35,h.z,u,Ie.FIRE),this.dotAcc.delete(l)}this.prevEnemyMeta.delete(l),this.prevEnemyHealth.delete(l),this.prevEnemyHitSeq.delete(l),this.enemyFlash.delete(l)}}setPopupScale(t){this.popups.setScale(t)}setPopupPerspective(t){this.popups.setPerspectiveCompensation(t)}debugSpawnPopups(t=150){const e=[Ie.NORMAL,Ie.CRIT,Ie.FIRE,Ie.FROST],n=[...this.prevEnemyMeta.values()],s=this.getCtx().map.width/2,r=this.getCtx().map.height/2;for(let o=0;o<t;o++){const a=n.length>0?n[Math.random()*n.length|0]:null,c=a?a.x:s,l=a?a.z:r,h=a?this.fleet.hpBarY(a.defId)+.35:1.5,f=5+Math.floor(Math.random()*995);this.popups.spawn(c,h,l,f,e[Math.random()*e.length|0])}}flushDotPopups(){for(const[t,e]of this.dotAcc){if(this.simTime-e.since<.3)continue;const n=Math.floor(e.amount);if(n>=1){const s=this.prevEnemyMeta.get(t);s&&this.popups.spawn(s.x,this.fleet.hpBarY(s.defId)+.35,s.z,n,Ie.FIRE),e.amount-=n,e.since=this.simTime}else this.dotAcc.delete(t)}}syncProjectiles(t){this.activeProjIds.clear();for(const e of t.projectiles){this.activeProjIds.add(e.id);const n=e.z,s=Wn.PROJ_BASE_Y[e.visual]??.45;let r=this.projOrigin.get(e.id);if(!r){const f=Wn.VISUAL_RECIPE[e.visual]??"cannon";let u=null,d=1/0;for(const g of this.towerMuzzle.values()){if(g.recipe!==f)continue;const _=Math.hypot(g.wx-e.x,g.wz-n);if(_>3.2)continue;const p=_-(g.recoil>.5?1.5:0);p<d&&(d=p,u=g)}r=u?{sx:e.x,sz:n,ox:u.x-e.x,oy:u.y-s,oz:u.z-n,L:.8+.8*Math.hypot(u.x-e.x,u.z-n)}:{sx:e.x,sz:n,ox:0,oy:0,oz:0,L:1},this.projOrigin.set(e.id,r)}const o=Math.min(1,Math.hypot(e.x-r.sx,n-r.sz)/r.L),a=1-o*o*(3-2*o),c=e.x+r.ox*a,l=n+r.oz*a,h=s+r.oy*a;switch(this.prevProjMeta.set(e.id,{x:e.x,z:n,visual:e.visual,radius:e.radius}),e.visual){case"bomb":{const f=this.simTime*6+e.id;this.tmpQuat.setFromAxisAngle(this.UP_Y,f);const u=new An().setFromAxisAngle(new U(0,0,1),Math.sin(f*.7)*.9);this.tmpQuat.premultiply(u),this.tmpScale.set(1,1,1),this.tmpVec.set(c,h,l),this.tmpMat4.compose(this.tmpVec,this.tmpQuat,this.tmpScale),this.bombs.place(e.id,this.tmpVec,this.tmpMat4,this.WHITE);break}case"bullet":this.renderBolt(this.tracers,e.id,{x:c,z:l},{dx:e.dx,dy:e.dy},h,1.8,.38,.14);break;case"frost":this.renderBolt(this.frostBolts,e.id,{x:c,z:l},{dx:e.dx,dy:e.dy},h,.55,.85,1,!0);break;default:this.projectiles.upsert(e.id,{x:c,y:h,z:l},this.WHITE);break}this.particles.projectile(e.visual,e.id,c,l,h)}this.projectiles.syncActive(this.activeProjIds),this.bombs.syncActive(this.activeProjIds),this.tracers.syncActive(this.activeProjIds),this.frostBolts.syncActive(this.activeProjIds),this.particles.syncProjectiles(this.activeProjIds);for(const[e,n]of this.prevProjMeta)this.activeProjIds.has(e)||(this.particles.impact(n.visual,n.x,n.z,n.radius),this.prevProjMeta.delete(e),this.projOrigin.delete(e))}syncTowers(t,e){for(const n of this.activeTowerIds.values())n.clear();this.activeTowerEnts.clear();for(const n of t.towers){const r=ze[n.defId].meshRecipe,o=this.towers.get(r);if(!o)continue;const a=Py[r],c=T=>{let I=this.activeTowerIds.get(T);I||(I=new Set,this.activeTowerIds.set(T,I)),I.add(n.id)};c(r);const l=n.x,h=n.z,f=this.prevTier.get(n.id);this.prevTier.set(n.id,n.tier),f!==void 0&&n.tier>f&&(this.levelPop.set(n.id,0),this.shotFx.levelUp(l,h,n.tier));let u=1;const d=this.levelPop.get(n.id);if(d!==void 0){const T=d+e;T>.9?this.levelPop.delete(n.id):this.levelPop.set(n.id,T),u=1+.2*Math.exp(-5*T)*Math.sin(16*T)}const g=(1+n.tier*.06)*u,_=1+n.tier*.1;this.activeTowerEnts.add(n.id);let p,m=0;if(a!=null&&a.spin)p=this.simTime*.55+n.id%9*.7,m=.03+Math.sin(this.simTime*1.7+n.id%7)*.035+n.recoil*.04;else{let T=this.towerYaw.get(n.id);if(n.targetX!=null){const I=Math.atan2(n.targetX-l,n.targetZ-h);T===void 0&&(T=I),T=this.turnToward(T,I,Wn.TURN_RATE*e),this.towerHoldYaw.set(n.id,T),this.towerIdleT.set(n.id,0)}else{const I=(this.towerIdleT.get(n.id)??0)+e;this.towerIdleT.set(n.id,I);const F=this.towerHoldYaw.get(n.id)??0,k=Math.min(1,Math.max(0,(I-Wn.IDLE_HOLD)/.8)),q=F+Math.sin(this.simTime*1.25+n.id%10*.73)*.13*k;T=T===void 0?q:this.turnToward(T,q,Wn.TURN_RATE*e),this.towerHoldYaw.set(n.id,F)}p=T}this.towerYaw.set(n.id,p),this.tmpQuat.setFromAxisAngle(this.UP_Y,p),this.tmpQuatId.identity(),this.tmpVec.set(l,.02,h),this.tmpScale.set(g,g,g),this.tmpMat4.compose(this.tmpVec,this.tmpQuatId,this.tmpScale),this.tmpColor.setRGB(_,_,_);const M=this.towers.get(`${r}|base`);M&&(M.place(n.id,{x:l,y:.02,z:h},this.tmpMat4,this.tmpColor),c(`${r}|base`));const y=n.recoil*.03*g,v=l-Math.sin(p)*y,E=h-Math.cos(p)*y,x=.02+m;if(this.tmpVec.set(v,x,E),this.tmpMat4.compose(this.tmpVec,this.tmpQuat,this.tmpScale),o.place(n.id,{x:v,y:x,z:E},this.tmpMat4,this.tmpColor),n.tier>0){const T=`${r}|${n.tier}`,I=this.towers.get(T);I&&(I.place(n.id,{x:v,y:x,z:E},this.tmpMat4,this.WHITE),c(T))}const w=this.towers.get(`${r}|lit`);if(w){const T=(.8+.2*Math.sin(this.simTime*3.1+n.id%7))*(1+n.recoil*.9);this.tmpColor.setRGB(T,T,T),w.place(n.id,{x:v,y:x,z:E},this.tmpMat4,this.tmpColor),c(`${r}|lit`)}const A=this.towers.get(`${r}|barrel`);if(A&&a){const T=n.recoil*a.recoilBack*g;this.tmpVec2.set(0,-Math.sin(a.lift)*T,-Math.cos(a.lift)*T).applyQuaternion(this.tmpQuat),this.tmpVec.set(v+this.tmpVec2.x,x+this.tmpVec2.y,E+this.tmpVec2.z),this.tmpMat4.compose(this.tmpVec,this.tmpQuat,this.tmpScale),this.tmpColor.setRGB(_,_,_),A.place(n.id,{x:v,y:x,z:E},this.tmpMat4,this.tmpColor),c(`${r}|barrel`)}const S=Iy[r];if(S){this.tmpVec3.set(S[0],S[1],S[2]).applyQuaternion(this.tmpQuat).multiplyScalar(g);let T=this.towerMuzzle.get(n.id);T||(T={x:0,y:0,z:0,wx:l,wz:h,recoil:0,recipe:r},this.towerMuzzle.set(n.id,T)),T.x=v+this.tmpVec3.x,T.y=x+this.tmpVec3.y,T.z=E+this.tmpVec3.z,T.wx=l,T.wz=h,T.recoil=n.recoil,T.recipe=r}const b=this.prevRecoil.get(n.id)??0;if(this.prevRecoil.set(n.id,n.recoil),S&&n.recoil>b+.25){const T=(a==null?void 0:a.lift)??0;let I=Math.sin(p)*Math.cos(T),F=Math.sin(T),k=Math.cos(p)*Math.cos(T);if(a!=null&&a.spin&&n.targetX!=null){const q=n.targetX-l,G=n.targetZ-h,L=Math.hypot(q,G)||1;I=q/L*.98,F=.15,k=G/L*.98}this.tmpVec3.set(S[0],S[1],S[2]).applyQuaternion(this.tmpQuat).multiplyScalar(g),this.shotFx.fire({recipe:r,tier:n.tier,mx:v+this.tmpVec3.x,my:x+this.tmpVec3.y,mz:E+this.tmpVec3.z,dx:I,dy:F,dz:k,bx:l,bz:h})}}for(const[n,s]of this.towers)s.syncActive(this.activeTowerIds.get(n)??this.EMPTY_IDS);for(const n of[...this.towerYaw.keys()])this.activeTowerEnts.has(n)||(this.towerYaw.delete(n),this.towerHoldYaw.delete(n),this.towerIdleT.delete(n),this.prevRecoil.delete(n),this.prevTier.delete(n),this.levelPop.delete(n),this.towerMuzzle.delete(n))}syncBuildings(t){for(const e of this.activeBuildingIds.values())e.clear();this.activeDecalIds.clear();for(const e of t.buildings){const n=Qe[e.defId],s=n.meshRecipe,r=1+e.tier*.06,o=1+e.tier*.1,a=f=>{let u=this.activeBuildingIds.get(f);u||(u=new Set,this.activeBuildingIds.set(f,u)),u.add(e.id)},c=Math.round(Math.atan2(e.facingX,e.facingZ)/(Math.PI/2))*(Math.PI/2);this.tmpQuat.setFromAxisAngle(this.UP_Y,c),this.tmpVec.set(e.x,.02,e.z),this.tmpScale.set(r,r,r),this.tmpMat4.compose(this.tmpVec,this.tmpQuat,this.tmpScale),this.tmpColor.setRGB(o,o,o);const l=this.buildings.get(`${s}|base`);if(l&&(l.place(e.id,{x:e.x,y:.02,z:e.z},this.tmpMat4,this.tmpColor),a(`${s}|base`)),e.tier>0){const f=this.buildings.get(`${s}|${e.tier}`);f&&(f.place(e.id,{x:e.x,y:.02,z:e.z},this.tmpMat4,this.WHITE),a(`${s}|${e.tier}`))}const h=this.buildings.get(`${s}|lit`);if(h){const f=this.simTime,u=.06*Math.sin(f*12.7+e.id*3.1)*Math.sin(f*7.9+e.id),d=Math.max(.55,.82+.12*Math.sin(f*3.1+e.id%7)+u);this.tmpColor.setRGB(d,d,d),h.place(e.id,{x:e.x,y:.02,z:e.z},this.tmpMat4,this.tmpColor),a(`${s}|lit`)}if(e.blockerX!=null&&e.blockerZ!=null){const u=e.engagedAny?1.4+.5*Math.sin(this.simTime*9+e.id):.55+.1*Math.sin(this.simTime*2+e.id);this.tmpQuat.identity(),this.tmpVec.set(e.blockerX,.05,e.blockerZ),this.tmpScale.set(1,1,1),this.tmpMat4.compose(this.tmpVec,this.tmpQuat,this.tmpScale),this.tmpColor.setRGB(Math.min(2,n.color[0]*u),Math.min(2,n.color[1]*u),Math.min(2,n.color[2]*u)),this.blockerDecals.place(e.id,{x:e.blockerX,y:.05,z:e.blockerZ},this.tmpMat4,this.tmpColor),this.activeDecalIds.add(e.id)}}for(const[e,n]of this.buildings)n.syncActive(this.activeBuildingIds.get(e)??this.EMPTY_IDS);this.blockerDecals.syncActive(this.activeDecalIds)}syncNpcs(t,e){this.allyFleet.update(e),this.activeNpcIds.clear();const n=this.camera.camera.quaternion,s=this.tmpVec2.set(1,0,0).applyQuaternion(n),r=this.tmpVec3.set(0,0,-1).applyQuaternion(n);for(const[o,a]of this.npcFlash){const c=a-e;c<=0?this.npcFlash.delete(o):this.npcFlash.set(o,c)}for(const o of t.npcs){this.activeNpcIds.add(o.id);const a=Zs[o.defId],c=this.prevNpcAttacking.get(o.id)??!1;o.attacking&&!c&&this.allyFleet.attack(o.id),this.prevNpcAttacking.set(o.id,o.attacking);const l=this.prevNpcHealth.get(o.id);l!==void 0&&o.hp<l&&this.npcFlash.set(o.id,.07),this.prevNpcHealth.set(o.id,o.hp),this.prevNpcMeta.set(o.id,{x:o.x,z:o.z,r:a.color[0],g:a.color[1],b:a.color[2]});const h=this.npcFlash.get(o.id)??0,f=this.tmpColor.setRGB(1,1,1);h>0&&f.lerp(this.WHITE,Math.min(1,h/.07)*.8),this.allyFleet.upsert(o.id,o.defId,o.x,o.z,o.facingX,o.facingZ,e,f);const u=Math.max(0,Math.min(1,o.hp/Math.max(1,o.hpMax))),d=this.hpColor(u),g=a.color[0],_=a.color[1],p=a.color[2],m=this.allyFleet.hpBarY(o.defId);this.tmpVec.set(o.x,m,o.z).addScaledVector(r,.015),this.tmpScale.set(.5,.12,1),this.tmpMat4.compose(this.tmpVec,n,this.tmpScale),this.hpBg.place(o.id,this.tmpVec,this.tmpMat4,this.tmpColor.setRGB(g*.4,_*.4,p*.4)),this.tmpVec.addScaledVector(r,-.015).addScaledVector(s,-.2),this.tmpScale.set(Math.max(1e-4,.4*u),.06,1),this.tmpMat4.compose(this.tmpVec,n,this.tmpScale),this.hpFg.place(o.id,this.tmpVec,this.tmpMat4,this.tmpColor.setRGB(g,_,p).lerp(d,.25))}this.allyFleet.syncActive(this.activeNpcIds);for(const[o,a]of this.prevNpcMeta)this.activeNpcIds.has(o)||(this.allyFleet.markDead(o),this.particles.enemyDeath(a.x,a.z,a.r*.7,a.g*.7,a.b*.7,.6),this.prevNpcMeta.delete(o),this.prevNpcHealth.delete(o),this.prevNpcAttacking.delete(o),this.npcFlash.delete(o));for(const o of this.activeNpcIds)if(!this.npcSeen.has(o)){const a=t.npcs.find(c=>c.id===o);a&&(this.particles.burst(a.x,.4,a.z,1.6,.5,1.6,1.2,.45,10,.8),this.particles.ring(a.x,.06,a.z,.7,.45,1.4,1.1,.5))}this.npcSeen.clear();for(const o of this.activeNpcIds)this.npcSeen.add(o)}};D(Wn,"VISUAL_RECIPE",{bullet:"sniper",bomb:"bomber",frost:"frost"}),D(Wn,"PROJ_BASE_Y",{bomb:.5,bullet:.55,frost:.55}),D(Wn,"IDLE_HOLD",2.5),D(Wn,"TURN_RATE",9);let Pl=Wn;class Cw{constructor(t){D(this,"scene");D(this,"sim");D(this,"ctx");D(this,"renderer");D(this,"pipeline");D(this,"threeScene");D(this,"camera");D(this,"particles");D(this,"mapId","");D(this,"bg",new H(Jf));D(this,"simTime",0);D(this,"lastFrame",0);D(this,"maxLives",20);D(this,"prevLives",20);D(this,"flameOut",!1);D(this,"placement");D(this,"selection");D(this,"entitySync");this.canvas=t,this.camera=new ty(this.canvas)}async start(t,e,n){this.sim=e,this.ctx=n,this.mapId=js[t]?t:n.map.id,this.renderer=Ex(this.canvas),this.threeScene=new Wf,this.threeScene.background=this.bg,this.threeScene.fog=QM(this.bg);const s=this.ctx.map;this.threeScene.add(JM(s.width/2,s.height/2)),Cx(this.renderer,this.threeScene,.35),this.pipeline=Tx(this.renderer,this.threeScene,this.camera.camera),this.scene=Ku(s),this.threeScene.add(this.scene.root),this.camera.focus(s.width/2,s.height/2),this.maxLives=Math.max(1,this.ctx.lives),this.prevLives=this.maxLives,this.flameOut=!1,this.particles=new py,this.scene.attachFx(this.particles),this.threeScene.add(...this.particles.meshes),this.entitySync=new Pl(this.threeScene,this.camera,this.particles,this.sim,()=>this.ctx),this.placement=new my(this.threeScene,this.camera,this.sim,()=>this.ctx),this.selection=new gy(this.camera,this.canvas,this.particles,this.sim),this.bindResize()}setContext(t){this.ctx=t}getMapId(){return this.mapId}loadMap(t,e){this.ctx=e;const n=e.map;this.mapId=n.id,this.scene&&(this.threeScene.remove(this.scene.root),this.scene.root.traverse(s=>{const r=s;r.geometry&&r.geometry.dispose();const o=r.material;Array.isArray(o)?o.forEach(a=>a.dispose()):o&&o.dispose()})),this.scene=Ku(n),this.threeScene.add(this.scene.root),this.scene.attachFx(this.particles),this.camera.focus(n.width/2,n.height/2),this.maxLives=Math.max(1,e.lives),this.prevLives=this.maxLives,this.flameOut=!1}setHover(t,e){this.placement.updateHover(t,e)}clearHover(){this.placement.clearHover()}setPlacement(t){this.placement.setBuildTarget(t)}clearPlacement(){this.placement.clearBuildMode()}setSelectedTile(t,e,n,s=!1){this.selection.setSelected(t,e,n,s)}clearSelected(){this.selection.clearSelected()}spawnLevelPop(t,e){this.selection.spawnLevelPop(t,e)}setPopupScale(t){this.entitySync.setPopupScale(t)}setPopupPerspective(t){this.entitySync.setPopupPerspective(t)}debugSpawnPopups(){this.entitySync.debugSpawnPopups(150)}bindResize(){const t=()=>{var s;const e=this.canvas.clientWidth||window.innerWidth,n=this.canvas.clientHeight||window.innerHeight;e<=0||n<=0||(this.camera.resize(e,n),this.renderer.setSize(e,n,!1),(s=this.pipeline)==null||s.setSize(e,n))};t(),new ResizeObserver(t).observe(this.canvas),window.addEventListener("resize",t)}renderFrame(){var h,f,u,d;const t=performance.now();this.lastFrame===0&&(this.lastFrame=t);const e=Math.min(.05,(t-this.lastFrame)/1e3);this.lastFrame=t,this.simTime+=e,this.entitySync.update(e,this.simTime),this.particles.update(e,this.camera.camera),this.placement.update(this.selection.getSelected()),this.selection.updateFloatPanel();const n=this.ctx,s=Math.max(0,Math.min(1,n.lives/this.maxLives)),r=this.scene.shrine,o=(h=this.scene.base.parent)==null?void 0:h.position;n.lives<this.prevLives&&o&&this.particles.burst(o.x,.5,o.z,2.5,.4,.35,.33,.38,8),this.prevLives=n.lives;const a=s>0,c=.85+.15*Math.sin(this.simTime*13)+.06*Math.sin(this.simTime*29);for(const g of r.flames)g.visible=a;if(a){const g=.35+.65*s;r.flames[0].scale.set(g,g*c,g),r.flames[1].scale.set(g,g*(2-c),g)}r.light.intensity=a?(1.6+.5*c)*(.25+.75*s):0;const l=r.crystal.material;if(l.emissiveIntensity=a?.25+1.15*s:0,this.scene.setShrineState(s),a?(this.flameOut=!1,r.crystal.rotation.z=0,r.crystal.position.y=r.crystalHomeY):this.flameOut||(this.flameOut=!0,r.crystal.rotation.z=.5,r.crystal.position.y=r.crystalBrokenY,o&&this.particles.burst(o.x,r.topY,o.z,4,.8,.6,.62,.7,24)),this.scene.base.rotation.y=this.simTime*1.4,a&&(this.scene.base.position.y=r.crystalHomeY+Math.sin(this.simTime*3)*.04),a&&Math.random()<e*4){const g=(f=this.scene.base.parent)==null?void 0:f.position;if(g){const _=Math.random()*Math.PI*2,p=.06+Math.random()*.14;this.particles.spawn(g.x+Math.cos(_)*p,r.topY-.3,g.z+Math.sin(_)*p,0,.65,0,.7,1,.85,.3)}}this.scene.setTelegraphActive(this.ctx.betweenWaves),(d=(u=this.scene).update)==null||d.call(u,this.simTime,void 0,e),this.selection.updateTierBadges(),this.pipeline.render()}}const Ad=i=>{let t;const e=new Set,n=(l,h)=>{const f=typeof l=="function"?l(t):l;if(!Object.is(f,t)){const u=t;t=h??(typeof f!="object"||f===null)?f:Object.assign({},t,f),e.forEach(d=>d(t,u))}},s=()=>t,a={setState:n,getState:s,getInitialState:()=>c,subscribe:l=>(e.add(l),()=>e.delete(l))},c=t=i(n,s,a);return a},Rw=i=>i?Ad(i):Ad,Fr="TDG";function Pw(i){return i.replace(/ß/g,"ẞ").toUpperCase().replace(/[^A-Z0-9ÄÖÜẞ]/g,"")}function Cd(i){let t=2166136261;for(let e=0;e<i.length;e++)t^=i.charCodeAt(e),t=Math.imul(t,16777619);return t>>>0}function Br(i){let t;i!==void 0?t=i:(t=new URLSearchParams(window.location.search).get("seed"),(t==null||t==="")&&(t=window.location.hash.replace(/^#\/?/,"")),(t==null||t==="")&&(t=Dw()));const e=Pw(t??"");if(!e)return{value:Fr,source:"default",seed:Cd(Fr)};const n=/^\d+$/.test(e)?Number(e)>>>0:Cd(e);return{value:e,source:"url",seed:n}}function Iw(i){const t=i.trim();if(!t)return"";try{if(t.includes("://")||t.startsWith("?")){const n=new URL(t,window.location.origin).searchParams.get("seed");if(n!==null)return n.trim()}}catch{}return t.replace(/^seed:\s*/i,"").trim()}function Lw(i){const t=Iw(i);try{const e=new URL(window.location.href);t?e.searchParams.set("seed",t):e.searchParams.delete("seed"),window.history.replaceState(null,"",e.toString())}catch{}return t}const l0="tdg.lastSeed";function Dw(){if(typeof window>"u")return null;try{return window.localStorage.getItem(l0)}catch{return null}}function Uw(i){if(!(typeof window>"u"))try{window.localStorage.setItem(l0,i)}catch{}}let Lo=null;const Nw={onStartWave:()=>{},onSelectWorld:()=>{},onStartGame:()=>{},onApplySeed:i=>{},onSelectBuildTower:()=>{},onSelectBuildBuilding:()=>{},onConfirmBuild:()=>{},onCloseFloat:()=>{},onSpeed:()=>{},onUpgrade:()=>{},onSell:()=>{},onUpgradeBuilding:()=>{},onSellBuilding:()=>{},onCycleTarget:()=>{},onUpgradeHover:()=>{},onRestart:()=>{},onControls:()=>{},onUseCritItem:()=>{},onPopupScale:()=>{},onPopupPerspective:()=>{}};function Fw(){if(typeof window>"u")return!0;try{return window.localStorage.getItem("tdg_controls_inverted")!=="0"}catch{return!0}}function Rd(i,t){if(typeof window>"u")return t;try{const e=window.localStorage.getItem(i);if(e==null)return t;const n=Number(e);return Number.isFinite(n)?n:t}catch{return t}}const Ht=Rw((i,t)=>({menuOpen:!0,selectedWorldId:Object.keys(js)[0],seedInfo:typeof window<"u"?Br():{value:Fr,source:"default"},savedRun:null,activeSeed:typeof window<"u"?Br().value:Fr,seedDraft:typeof window<"u"?Br().value:Fr,popupScale:Rd("tdg_popup_scale",1),popupPerspective:Rd("tdg_popup_perspective",.6),controlsInverted:Fw(),gold:200,critItems:{},lives:20,waveIndex:0,betweenWaves:!0,gameOver:!1,speed:1,buildMenu:null,selected:null,selectedBuilding:null,message:"",handlers:Nw,bindHandlers:e=>i({handlers:e}),setStats:(e,n,s,r,o)=>i({gold:e,lives:n,waveIndex:s,betweenWaves:r,gameOver:o}),setCritItems:e=>i({critItems:{...e}}),setSpeed:e=>{i({speed:e}),t().handlers.onSpeed(e)},setControls:e=>{i({controlsInverted:e});try{window.localStorage.setItem("tdg_controls_inverted",e?"1":"0")}catch{}t().handlers.onControls(e)},setActiveSeed:e=>i({activeSeed:e}),setSeedDraft:e=>i({seedDraft:e}),setPopupScale:e=>{i({popupScale:e});try{window.localStorage.setItem("tdg_popup_scale",String(e))}catch{}t().handlers.onPopupScale(e)},setPopupPerspective:e=>{i({popupPerspective:e});try{window.localStorage.setItem("tdg_popup_perspective",String(e))}catch{}t().handlers.onPopupPerspective(e)},setBuildMenu:e=>i({buildMenu:e}),setSelected:e=>i({selected:e}),setSelectedBuilding:e=>i({selectedBuilding:e}),setMessage:e=>{Lo&&clearTimeout(Lo),i({message:e}),e&&(Lo=setTimeout(()=>{Lo=null,i({message:""})},1600))},startWave:()=>t().handlers.onStartWave(),selectWorld:e=>{js[e]&&(i({selectedWorldId:e}),t().handlers.onSelectWorld(e))},startGame:()=>{i({menuOpen:!1}),t().handlers.onStartGame()},openMenu:()=>i({menuOpen:!0}),selectBuildTower:e=>t().handlers.onSelectBuildTower(e),selectBuildBuilding:e=>t().handlers.onSelectBuildBuilding(e),confirmBuild:()=>t().handlers.onConfirmBuild(),closeFloat:()=>t().handlers.onCloseFloat(),useCritItem:e=>t().handlers.onUseCritItem(e),upgrade:()=>t().handlers.onUpgrade(),sell:()=>t().handlers.onSell(),cycleTarget:()=>t().handlers.onCycleTarget(),upgradeBuilding:()=>t().handlers.onUpgradeBuilding(),sellBuilding:()=>t().handlers.onSellBuilding(),restart:()=>t().handlers.onRestart()}));var Wr,Xe,Pc,Pd,Il=Object.is,ma=0,h0=[],Ll=[],Ve=Te,Id=Ve.__b,Ld=Ve.__r,Dd=Ve.diffed,Ud=Ve.__c,Nd=Ve.unmount,Fd=Ve.__;function hh(i,t){Ve.__h&&Ve.__h(Xe,i,ma||t),ma=0;var e=Xe.__H||(Xe.__H={__:[],__h:[]});return i>=e.__.length&&e.__.push({}),e.__[i]}function uh(i){return ma=1,Bw(d0,i)}function Bw(i,t,e){var n=hh(Wr++,2);if(n.t=i,!n.__c&&(n.__=[d0(void 0,t),function(r){var o=(n.__N||n.__)[0],a=n.t(o,r);Il(o,a)||(n.__N=[a,n.__[1]],n.__c.setState({}))}],n.__c=Xe,!Xe.__f)){Xe.__f=!0;var s=Xe.shouldComponentUpdate;Xe.shouldComponentUpdate=function(r,o,a){var c=this.__H;if(!c)return!0;var l=!1,h=this.props!=r;if(c.__.some(function(u){u.__N&&(l=!0,Il(u.__[0],u.__N[0])||(h=!0))}),s){var f=s.call(this,r,o,a);return l?f||h:f}return!l||h}}return n.__}function ga(i,t){var e=hh(Wr++,3);!Ve.__s&&u0(e.__H,t)&&(e.__P=!0,e.__=i,e.u=t,Xe.__H.__h.push(e))}function Ow(i){return ma=5,zw(function(){return{current:i}},[])}function zw(i,t){var e=hh(Wr++,7);return u0(e.__H,t)&&(e.__=i(),e.__H=t),e.__}function kw(){var i;do{for(;i=Ll.shift();)try{Or(i)}catch(e){Ve.__e(e,{__:(i=i.__P)&&i.__v})}for(;i=h0.shift();){var t=i.__H;if(i.__P&&t)try{t.__h.some(Or),t.__h.some(Dl),t.__h=[]}catch(e){t.__h=[],Ve.__e(e,i.__v)}}}while(Ll.length)}Ve.__b=function(i){Xe=null,Id&&Id(i)},Ve.__=function(i,t){i&&t.__k&&t.__k.__m&&(i.__m=t.__k.__m),Fd&&Fd(i,t)},Ve.__r=function(i){Ld&&Ld(i),Wr=0;var t=(Xe=i.__c).__H;t&&(Pc==Xe?Xe.__h=[]:(t.__h.some(Or),t.__h.some(Dl),Wr=0),t.__h=[],t.__.some(function(e){e.__N&&(e.__=e.__N),e.u=e.__N=void 0})),Pc=Xe},Ve.diffed=function(i){Dd&&Dd(i);var t=i.__c;t&&t.__H&&(t.__H.__h.length&&Od(h0.push(t)),t.__H.__.some(function(e){e.u&&(e.__H=e.u)})),Pc=Xe=null},Ve.__c=function(i,t){t.some(function(e){try{e.__h.some(Or),e.__h=e.__h.filter(function(n){return!n.__||Dl(n)})}catch(n){e.__h=[function(){throw n}]}}),Ud&&Ud(i,t)},Ve.unmount=function(i){Nd&&Nd(i);var t,e,n=i.__c;n&&n.__H&&(n.__H.__.some(function(s){try{if(s.__P&&s.__c){if(e===void 0){for(e=i.__;e&&(!e.__c||!e.__c.__P);)e=e.__;e=e&&e.__c}s.__P=e,Od(Ll.push(s))}else Or(s)}catch(r){t=r}}),n.__H=void 0,t&&Ve.__e(t,n.__v))};var Bd=typeof requestAnimationFrame=="function";function Gw(i){var t,e=function(){clearTimeout(n),Bd&&cancelAnimationFrame(t),setTimeout(i)},n=setTimeout(e,35);Bd&&(t=requestAnimationFrame(e))}function Od(i){i!=1&&Pd==Ve.requestAnimationFrame||((Pd=Ve.requestAnimationFrame)||Gw)(kw)}function Or(i){var t=Xe,e=i.__c;typeof e=="function"&&(i.__c=void 0,e()),Xe=t}function Dl(i){var t=Xe;i.__c=i.__(),Xe=t}function u0(i,t){return!i||i.length!=t.length||t.some(function(e,n){return!Il(e,i[n])})}function d0(i,t){return typeof t=="function"?t(i):t}function Hw(i,t){if(Object.is(i,t))return!0;if(typeof i!="object"||i===null||typeof t!="object"||t===null)return!1;const e=Object.keys(i),n=Object.keys(t);if(e.length!==n.length)return!1;for(let s=0;s<e.length;s++){const r=e[s];if(!Object.is(i[r],t[r]))return!1}return!0}function Ee(i){const[t,e]=uh(()=>i(Ht.getState()));return ga(()=>Ht.subscribe(()=>{const s=i(Ht.getState());e(r=>Hw(r,s)?r:s)}),[]),t}function Do(i){return`rgb(${Math.round(i[0]*255)}, ${Math.round(i[1]*255)}, ${Math.round(i[2]*255)})`}async function Vw(i){try{if(navigator.clipboard&&window.isSecureContext)return await navigator.clipboard.writeText(i),!0}catch{}try{const t=document.createElement("textarea");t.value=i,t.style.position="fixed",t.style.opacity="0",document.body.appendChild(t),t.select();const e=document.execCommand("copy");return document.body.removeChild(t),e}catch{return!1}}function Ic(){const[i,t]=uh(!1),e=Ow(null);return ga(()=>()=>{e.current&&clearTimeout(e.current)},[]),{copied:i,triggerCopy:(s,r)=>{Vw(s).then(o=>{o&&(t(!0),r==null||r(),e.current&&clearTimeout(e.current),e.current=setTimeout(()=>t(!1),1500))})}}}function Ww(){var mt,ht,lt;const[i,t]=uh(!1),e=Ee(O=>({gold:O.gold,lives:O.lives,waveIndex:O.waveIndex,betweenWaves:O.betweenWaves,gameOver:O.gameOver})),n=Ee(O=>({speed:O.speed,buildMenu:O.buildMenu,selected:O.selected,selectedBuilding:O.selectedBuilding,message:O.message})),s=Ee(O=>O.startWave),r=Ee(O=>O.selectBuildTower),o=Ee(O=>O.selectBuildBuilding),a=Ee(O=>O.confirmBuild),c=Ee(O=>O.closeFloat),l=Ee(O=>O.setSpeed),h=Ee(O=>O.upgrade),f=Ee(O=>O.sell),u=Ee(O=>O.upgradeBuilding),d=Ee(O=>O.sellBuilding),g=Ee(O=>O.cycleTarget),_=Ee(O=>O.handlers.onUpgradeHover),p=Ee(O=>O.restart),m=Ee(O=>O.openMenu),M=Ee(O=>O.critItems),y=Ee(O=>O.useCritItem),v=Ee(O=>({menuOpen:O.menuOpen,selectedWorldId:O.selectedWorldId,activeSeed:O.activeSeed,seedDraft:O.seedDraft,savedRun:O.savedRun,controlsInverted:O.controlsInverted,popupScale:O.popupScale,popupPerspective:O.popupPerspective})),E=Ee(O=>O.selectWorld),x=Ee(O=>O.setControls),w=Ee(O=>O.setPopupScale),A=Ee(O=>O.setPopupPerspective),S=Ee(O=>O.setMessage),b=Ee(O=>O.startGame),T=Ee(O=>O.setSeedDraft),I=Ee(O=>O.handlers.onApplySeed),F=Object.values(js),k=Ic(),q=Ic(),G=Ic(),L=n.selected,B=n.selectedBuilding,K=n.buildMenu,st=!!(L||B||K),gt=e.betweenWaves&&!e.gameOver,dt=Object.values(ze),ut=P0,V=K?K.target.kind==="tower"?ze[K.target.defId]:Qe[K.target.defId]:null,it=V?e.gold>=V.cost:!1;return ga(()=>{const O=W=>{if(W.target instanceof HTMLInputElement||W.target instanceof HTMLTextAreaElement)return;const et=Ht.getState();if(!et.menuOpen)if(W.key>="1"&&W.key<="9"&&et.buildMenu){const rt=Number(W.key)-1;rt<dt.length?(W.preventDefault(),r(dt[rt].id)):rt>=dt.length&&rt<dt.length+ut.length&&(W.preventDefault(),o(ut[rt-dt.length].id))}else W.key==="Enter"&&et.buildMenu?(W.preventDefault(),a()):W.key===" "||W.code==="Space"?et.betweenWaves&&!et.gameOver&&(W.preventDefault(),s()):(W.key==="t"||W.key==="T")&&et.selected?(W.preventDefault(),g()):W.key==="Escape"&&(et.buildMenu||et.selected||et.selectedBuilding)&&(W.preventDefault(),c())};return window.addEventListener("keydown",O),()=>window.removeEventListener("keydown",O)},[]),ga(()=>{if(!i)return;const O=W=>{W.key==="Escape"&&(W.preventDefault(),t(!1))};return window.addEventListener("keydown",O),()=>window.removeEventListener("keydown",O)},[i]),z(Li,{children:[z("div",{className:`hud-shell ${v.menuOpen?"hidden":""}`,children:[z("div",{className:"hud-top",children:[z("div",{id:"stats",className:"glass-pill",children:[z("button",{type:"button",className:`hud-seed-btn ${q.copied?"copied":""}`,title:"Click or tap to copy the seed",onClick:()=>q.triggerCopy(v.activeSeed,()=>S("Seed copied to clipboard.")),children:[z("span",{className:"hud-seed-label",children:["Seed ",z("strong",{className:"hud-seed-value",children:v.activeSeed})]}),z("span",{className:"hud-seed-action",children:q.copied?"✓ Copied":"Copy"})]}),z("div",{className:"hud-stats-row",children:[z("div",{className:"stat-item stat-gold",title:"Gold",children:[z("svg",{className:"stat-icon",viewBox:"0 0 24 24",fill:"currentColor",children:[z("circle",{cx:"12",cy:"12",r:"9",opacity:"0.25"}),z("circle",{cx:"12",cy:"12",r:"7",fill:"none",stroke:"currentColor",strokeWidth:"2.2"}),z("path",{d:"M12 8v8M9.5 10.5c0-1 1.1-1.5 2.5-1.5s2.5.5 2.5 1.5-1.1 1.5-2.5 1.5-2.5.5-2.5 1.5 1.1 1.5 2.5 1.5 2.5-.5 2.5-1.5",fill:"none",stroke:"currentColor",strokeWidth:"1.6",strokeLinecap:"round"})]}),z("span",{children:e.gold})]}),z("div",{className:"stat-divider"}),z("div",{className:`stat-item stat-lives ${e.lives<=5?"low":""}`,title:"Lives",children:[z("svg",{className:"stat-icon",viewBox:"0 0 24 24",fill:"currentColor",children:z("path",{d:"M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"})}),z("span",{children:e.lives})]}),z("div",{className:"stat-divider"}),z("div",{className:"stat-item stat-wave",title:"Wave",children:[z("svg",{className:"stat-icon",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2.2",strokeLinecap:"round",strokeLinejoin:"round",children:z("path",{d:"M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"})}),z("span",{children:["Wave ",e.waveIndex]})]})]})]}),z("div",{id:"speedcontrols",className:"glass-pill","aria-label":"Simulation speed",children:[1,2,3].map(O=>z("button",{type:"button",className:`speed-btn ${O===n.speed?"selected":""}`,onClick:()=>l(O),children:[O,"x"]},O))})]}),z("div",{id:"status",children:n.message}),z("div",{className:"hud-bottom",children:z("button",{id:"nextwave",type:"button",className:gt?"":"hidden",onClick:()=>s(),children:[z("svg",{width:"16",height:"16",viewBox:"0 0 24 24",fill:"currentColor",children:z("path",{d:"M8 5v14l11-7z"})}),z("span",{children:e.waveIndex===0?"Start Wave 1":`Next Wave (${e.waveIndex+1})`})]})})]}),z("div",{id:"floatpanel",className:st?"":"hidden",children:[L&&z(Li,{children:[z("div",{className:"fp-card",children:[z("div",{className:"fp-header",children:[z("span",{className:"fp-title",children:((mt=ze[L.defId])==null?void 0:mt.displayName)??L.defId}),z("div",{className:"fp-header-right",children:[z("span",{className:"fp-tier",children:L.nextCost!=null?`LV ${L.tier+1}`:"MAX"}),z("button",{type:"button",className:"fp-close","aria-label":"Close",onClick:()=>c(),children:"✕"})]})]}),L.nextCost!=null?z("div",{className:"fp-stats-grid",children:[z("span",{className:"fp-stat-label",children:"Range"}),z("span",{className:"fp-stat-cur",children:L.range.toFixed(1)}),z("span",{className:"fp-stat-arrow",children:"→"}),z("span",{className:"fp-stat-next",children:L.nextRange.toFixed(1)}),z("span",{className:"fp-stat-label",children:"Damage"}),z("span",{className:"fp-stat-cur",children:Math.round(L.damage)}),z("span",{className:"fp-stat-arrow",children:"→"}),z("span",{className:"fp-stat-next",children:Math.round(L.nextDamage)}),z("span",{className:"fp-stat-label",children:"Crit"}),z("span",{className:"fp-stat-cur",children:[Math.round(L.critChance*100),"% · ×",L.critBoost.toFixed(1)]}),z("span",{className:"fp-stat-arrow",children:"→"}),z("span",{className:"fp-stat-next",children:[Math.round(L.critChance*100),"% · ×",L.critBoost.toFixed(1)]})]}):z("div",{className:"fp-stats-grid is-max",children:[z("span",{className:"fp-stat-label",children:"Range"}),z("span",{className:"fp-stat-cur",children:L.range.toFixed(1)}),z("span",{className:"fp-stat-label",children:"Damage"}),z("span",{className:"fp-stat-cur",children:Math.round(L.damage)}),z("span",{className:"fp-stat-label",children:"Crit"}),z("span",{className:"fp-stat-cur",children:[Math.round(L.critChance*100),"% · ×",L.critBoost.toFixed(1)]})]}),Object.values(ea).some(O=>(M[O.id]??0)>0)?z("div",{className:"fp-buttons",children:Object.values(ea).map(O=>{const W=M[O.id]??0;if(W<=0)return null;const et=O.kind==="chance"?L.critCapChance<=0:L.critCapBoost<=0;return z("button",{type:"button",className:"fp-target",disabled:et,onClick:()=>y(O.id),children:et?`${O.displayName} (maxed)`:`Use ${O.displayName} ×${W}`},O.id)})}):null,z("button",{type:"button",className:"fp-target",onClick:()=>g(),children:["Target: ",z("strong",{children:L.targeting})]}),z("div",{className:"fp-buttons",children:[L.nextCost!=null?z("button",{type:"button",className:`upgrade ${e.gold>=L.nextCost?"can":"cant"}`,onMouseEnter:()=>_(!0),onMouseLeave:()=>_(!1),onClick:()=>h(),children:["Upgrade (",L.nextCost,"g)"]}):z("button",{type:"button",className:"max",disabled:!0,children:"Max Tier"}),z("button",{type:"button",className:"sell",onClick:()=>f(),children:["Sell (+",L.refund,"g)"]})]})]}),z("div",{className:"fp-arrow"})]}),!L&&!B&&K&&V&&z(Li,{children:[z("div",{className:"fp-card",children:[z("div",{className:"fp-header",children:[z("span",{className:"fp-title",children:"Build Tower"}),z("button",{type:"button",className:"fp-close","aria-label":"Close",onClick:()=>c(),children:"✕"})]}),z("div",{className:"fp-build-grid",children:dt.map((O,W)=>{const et=e.gold>=O.cost,rt=K.target.kind==="tower"&&K.target.defId===O.id;return z("button",{type:"button",className:`fp-tower-opt ${rt?"selected":""} ${et?"":"unaffordable"}`,onClick:()=>r(O.id),children:[z("span",{className:"hotkey-badge",children:W+1}),z("span",{className:"fp-opt-top",children:[z("span",{className:"tower-swatch",style:{color:Do(O.color),backgroundColor:Do(O.color)}}),z("span",{children:O.displayName})]}),z("span",{className:"fp-opt-cost",children:[O.cost,"g"]})]},O.id)})}),z("div",{className:"fp-section-label",children:"Buildings"}),z("div",{className:"fp-build-grid",children:ut.map((O,W)=>{const et=e.gold>=O.cost,rt=K.target.kind==="building"&&K.target.defId===O.id;return z("button",{type:"button",className:`fp-tower-opt ${rt?"selected":""} ${et?"":"unaffordable"}`,onClick:()=>o(O.id),children:[z("span",{className:"hotkey-badge",children:dt.length+W+1}),z("span",{className:"fp-opt-top",children:[z("span",{className:"tower-swatch",style:{color:Do(O.color),backgroundColor:Do(O.color)}}),z("span",{children:O.displayName})]}),z("span",{className:"fp-opt-cost",children:[O.cost,"g"]})]},O.id)})}),z("div",{className:"fp-buttons",children:z("button",{type:"button",className:`confirm-build ${it?"can":"cant"}`,disabled:!it,onClick:()=>a(),children:it?`Build ${V.displayName} (${V.cost}g)`:`Need ${V.cost}g`})})]}),z("div",{className:"fp-arrow"})]}),B&&!L&&!K&&z(Li,{children:[z("div",{className:"fp-card",children:[z("div",{className:"fp-header",children:[z("span",{className:"fp-title",children:((ht=Qe[B.defId])==null?void 0:ht.displayName)??B.defId}),z("div",{className:"fp-header-right",children:[z("span",{className:"fp-tier",children:B.nextCost!=null?`LV ${B.tier+1}`:"MAX"}),z("button",{type:"button",className:"fp-close","aria-label":"Close",onClick:()=>c(),children:"✕"})]})]}),z("div",{className:"fp-stats-grid",children:[z("span",{className:"fp-stat-label",children:"Garrison"}),z("span",{className:"fp-stat-cur",children:[B.npcAlive," / ",B.npcMax]})]}),z("div",{className:"fp-buttons",children:[B.nextCost!=null?z("button",{type:"button",className:`upgrade ${e.gold>=B.nextCost?"can":"cant"}`,onClick:()=>u(),children:["Upgrade (",B.nextCost,"g)"]}):z("button",{type:"button",className:"max",disabled:!0,children:"Max Tier"}),z("button",{type:"button",className:"sell",onClick:()=>d(),children:["Sell (+",B.refund,"g)"]})]})]}),z("div",{className:"fp-arrow"})]})]}),v.menuOpen&&z("div",{id:"mainmenu-overlay",children:z("div",{className:"menu-card",role:"dialog","aria-modal":"true","aria-label":"Main Menu",children:[z("div",{className:"menu-header",children:z("div",{children:[z("div",{className:"menu-title",children:"TDG — Tower Defense"}),z("div",{className:"menu-subtitle",children:"Main Menu"})]})}),z("div",{className:"menu-body",children:[z("div",{className:"menu-section",children:[z("label",{className:"menu-label",htmlFor:"menu-world",children:"Select World"}),z("select",{id:"menu-world",className:"menu-select",value:v.selectedWorldId,onChange:O=>E(O.target.value),children:F.map(O=>z("option",{value:O.id,children:O.displayName},O.id))})]}),z("div",{className:"menu-section",children:[z("span",{className:"menu-label",children:"Seed (Edit / Paste — Copy or Load)"}),z("div",{className:"menu-seed-row",children:[z("input",{class:"menu-input menu-seed-input",type:"text",inputmode:"text",autocomplete:"off",spellcheck:!1,placeholder:"Seed or URL (empty = TDG)",value:v.seedDraft,onInput:O=>T(O.target.value),onKeyDown:O=>{O.key==="Enter"&&(O.preventDefault(),I(v.seedDraft))}}),z("button",{type:"button",class:`menu-seed-copy ${k.copied?"copied":""}`,title:"Copy the active seed to the clipboard",onClick:()=>k.triggerCopy(v.activeSeed),children:k.copied?"✓":"Copy"}),z("button",{type:"button",class:"menu-seed-apply",onClick:()=>I(v.seedDraft),children:"Load"})]})]}),z("div",{className:"menu-section",children:[z("span",{className:"menu-label",children:"Saved Run"}),z("div",{className:"menu-save-box",children:[z("span",{children:v.savedRun?`Wave ${v.savedRun.waveIndex} · ${v.savedRun.gold}g · ${((lt=js[v.savedRun.mapId])==null?void 0:lt.displayName)??v.savedRun.mapId}`:"No saved game"}),v.savedRun&&z("button",{type:"button",disabled:!0,children:"Continue"})]})]}),z("div",{className:"menu-section",children:[z("span",{className:"menu-label",children:"Controls"}),z("div",{className:"menu-controls-row",children:[z("button",{type:"button",className:`speed-btn ${v.controlsInverted?"":"selected"}`,onClick:()=>x(!1),children:"Default"}),z("button",{type:"button",className:`speed-btn ${v.controlsInverted?"selected":""}`,onClick:()=>x(!0),children:"Inverted"})]})]}),z("div",{className:"menu-section",children:[z("span",{className:"menu-label",children:"Damage Popups"}),z("div",{className:"menu-slider-group",children:[z("div",{className:"menu-slider-row",children:[z("div",{className:"menu-slider-head",children:[z("span",{children:"Popup Scale"}),z("span",{className:"menu-slider-val",children:[v.popupScale.toFixed(1),"×"]})]}),z("input",{type:"range",className:"menu-range",min:"0.5",max:"2",step:"0.1",value:v.popupScale,onInput:O=>w(Number(O.target.value))})]}),z("div",{className:"menu-slider-row",children:[z("div",{className:"menu-slider-head",children:[z("span",{children:"Perspective Compensation"}),z("span",{className:"menu-slider-val",children:v.popupPerspective.toFixed(1)})]}),z("input",{type:"range",className:"menu-range",min:"0",max:"1",step:"0.1",value:v.popupPerspective,onInput:O=>A(Number(O.target.value))})]}),(Math.abs(v.popupScale-1)>.001||Math.abs(v.popupPerspective-.6)>.001)&&z("button",{type:"button",className:"menu-reset-link",onClick:()=>{w(1),A(.6)},children:"Reset Defaults (1.0 / 0.6)"})]})]}),z("button",{id:"menu-start",type:"button",onClick:()=>b(),children:"Start Game"})]}),z("div",{className:"menu-footer",children:z("button",{type:"button",className:"menu-privacy-btn",onClick:()=>t(!0),children:"Privacy Policy"})})]})}),i&&z("div",{id:"privacy-overlay",onClick:()=>t(!1),children:z("div",{className:"privacy-card",role:"dialog","aria-modal":"true","aria-label":"Privacy Policy",onClick:O=>O.stopPropagation(),children:[z("div",{className:"privacy-header",children:[z("span",{className:"privacy-title",children:"Privacy Policy"}),z("button",{type:"button",className:"fp-close","aria-label":"Close",onClick:()=>t(!1),children:"✕"})]}),z("div",{className:"privacy-body",children:[z("h3",{children:"1. General Information & Controller"}),z("p",{children:"Protecting your personal data is a top priority for us. This browser game is a purely private hobby project with no commercial intent. The operator does not actively collect any personal data such as names or email addresses."}),z("p",{children:["Responsible for this website: Chrizz",z("br",{}),"Email: ",z("a",{href:"mailto:trsatoshi@gmail.com",children:"trsatoshi@gmail.com"})]}),z("h3",{children:"2. Hosting (Vercel)"}),z("p",{children:"This website is hosted via the service provider Vercel Inc. (440 N Barranca Ave #4133, Covina, CA 91723, USA)."}),z("p",{children:"When you access this game, Vercel's web server automatically collects technically necessary connection data (server log files), including your IP address, the time of access, and information about your browser and operating system. This processing is technically required to deliver the game to you safely and reliably (legal basis: Art. 6(1)(f) GDPR – legitimate interest in the secure provision of the website)."}),z("p",{children:["Vercel also processes data in the USA and is certified under the EU-US Data Privacy Framework, ensuring an adequate level of data protection. Further information can be found in the"," ",z("a",{href:"https://vercel.com/legal/privacy-policy",target:"_blank",rel:"noopener noreferrer",children:"Vercel Privacy Policy"}),"."]}),z("h3",{children:"3. Web Analytics (Vercel Web Analytics)"}),z("p",{children:"To understand how often the game is accessed and on which devices it is played, this website uses Vercel Web Analytics (provided by Vercel Inc.)."}),z("p",{children:["Vercel Web Analytics does not use cookies and does not store persistent identifiers on your device. Instead, an anonymous hash is generated from the technical data of your request (such as IP address and browser information), which is automatically discarded after 24 hours. As a result, visitors cannot be recognized or tracked across multiple days or across different websites. Only aggregated, anonymous statistics are collected (e.g., page views, approximate location at the country level, device type, and browser). This processing is based on our legitimate interest in the statistical analysis and improvement of this hobby project (Art. 6(1)(f) GDPR). More details can be found in the"," ",z("a",{href:"https://vercel.com/legal/privacy-policy#web-analytics",target:"_blank",rel:"noopener noreferrer",children:"Vercel Analytics Privacy Documentation"}),"."]}),z("h3",{children:"4. Local Storage"}),z("p",{children:"If game progress or settings are saved, this happens exclusively locally in your own browser (Local Storage). This data never leaves your device and cannot be viewed by us."}),z("h3",{children:"5. Your Rights"}),z("p",{children:["In principle, you have the right to access, rectification, erasure, restriction of processing, data portability, withdrawal of consent, and objection. If you believe that the processing of your data violates data protection law, you can lodge a complaint with the Austrian Data Protection Authority (Österreichische Datenschutzbehörde, Barichgasse 40–42, 1030 Vienna,"," ",z("a",{href:"mailto:dsb@dsb.gv.at",children:"dsb@dsb.gv.at"}),")."]})]})]})}),e.gameOver&&z("div",{id:"gameover",children:z("div",{className:"gameover-card",children:[z("div",{className:"gameover-title",children:"Defeat"}),z("div",{className:"gameover-sub",children:["Your shrine fell on Wave ",e.waveIndex]}),z("button",{type:"button",className:`menu-seed-box ${G.copied?"copied":""}`,title:"Click or tap to copy the seed you played",onClick:()=>G.triggerCopy(v.activeSeed),children:[z("span",{className:"menu-seed-value",children:["Seed: ",v.activeSeed]}),z("span",{className:"menu-seed-right",children:z("span",{className:"menu-copy-hint",children:G.copied?"✓ Copied!":"Copy"})})]}),z("div",{className:"gameover-stats","aria-label":"Run Statistics",children:[z("div",{className:"gameover-stats-header",children:"Run Statistics"}),z("span",{className:"gameover-stat-label",children:"Waves Reached"}),z("span",{className:"gameover-stat-val",children:e.waveIndex}),z("span",{className:"gameover-stat-label",children:"Enemies Defeated"}),z("span",{className:"gameover-stat-val",children:"—"}),z("span",{className:"gameover-stat-label",children:"Towers Built"}),z("span",{className:"gameover-stat-val",children:"—"}),z("span",{className:"gameover-stat-label",children:"Total Damage"}),z("span",{className:"gameover-stat-val",children:"—"}),z("span",{className:"gameover-stat-label",children:"Gold Earned"}),z("span",{className:"gameover-stat-val",children:"—"})]}),z("div",{className:"gameover-actions",children:[z("button",{id:"gameover-menu",type:"button",onClick:()=>m(),children:"Menu"}),z("button",{id:"restart",type:"button",onClick:()=>p(),children:"Play Again"})]})]})})]})}async function Xw(){const i=document.createElement("canvas");document.getElementById("app").appendChild(i);const t=ap(),e=t.comps.Tower;let n=Br(),s=Sh(Ht.getState().selectedWorldId,{gold:200,lives:20,seed:n.seed});Ht.getState().setActiveSeed(n.value);const r=new Cw(i);await r.start(s.map.id,t,s);let o=null,a=null,c=null,l=null,h=null,f="cannon";function u(){const x=ze[f];if(x&&s.gold>=x.cost)return x.id;const w=Object.values(ze).find(A=>s.gold>=A.cost);return w?w.id:"cannon"}function d(){o=null,a=null,c=null,l=null,h=null,r.clearPlacement(),r.clearSelected(),r.clearHover(),Ht.getState().setSelected(null),Ht.getState().setSelectedBuilding(null),Ht.getState().setBuildMenu(null)}function g(x){of(),t.world.clear(),s=Sh(x,{gold:200,lives:20,seed:n.seed}),s.map.id!==r.getMapId()?r.loadMap(s.map.id,s):r.setContext(s),y(s),f="cannon",d(),Ht.getState().setMessage(""),Ht.getState().setStats(s.gold,s.lives,s.waveIndex,s.betweenWaves,!1),Ch(t,s,()=>r.renderFrame())}function _(x,w=Ht.getState().selectedWorldId){const A=Lw(x);n=Br(A),Ht.getState().setActiveSeed(n.value),Ht.setState({seedInfo:n}),Ht.getState().setSeedDraft(n.value),Uw(A),g(w),Ht.getState().setMessage(`Seed: ${n.value}`)}const p={onStartWave:()=>{s.betweenWaves&&(bh(s),m(),M())},onSelectBuildTower:x=>{!h||!ze[x]||(f=x,h={...h,target:{kind:"tower",defId:x}},Ht.getState().setBuildMenu(h),r.setPlacement(h.target),r.setSelectedTile(h.col,h.row,ze[x].range))},onSelectBuildBuilding:x=>{if(!h||!Qe[x])return;h={...h,target:{kind:"building",defId:x}},Ht.getState().setBuildMenu(h),r.setPlacement(h.target);const w=Ks(x,0).leashRange;r.setSelectedTile(h.col,h.row,w,w<=0)},onConfirmBuild:()=>{if(!h)return;const{col:x,row:w,target:A}=h,S=A.kind==="tower"?V0(t,s,x,w,A.defId):$0(t,s,x,w,A.defId);if(!S.ok){Ht.getState().setMessage(Uo(S.reason));return}A.kind==="tower"&&(f=A.defId);const b=A.kind==="tower"?ze[A.defId].displayName:Qe[A.defId].displayName;d(),Ht.getState().setMessage(`${b} built.`)},onCloseFloat:()=>{d(),Ht.getState().setMessage("")},onSpeed:x=>cp(x),onControls:x=>{r.camera.setControls(x)},onSelectWorld:x=>g(x),onApplySeed:x=>_(x),onStartGame:()=>{var w;const x=((w=Ht.getState().seedDraft)==null?void 0:w.trim())??"";if(x!==n.value){_(x,Ht.getState().selectedWorldId);return}g(Ht.getState().selectedWorldId)},onRestart:v,onUpgrade:()=>{if(o){const x=W0(t,s,o);if(!x.ok)Ht.getState().setMessage(Uo(x.reason));else{m();const w=o.get(e);a&&r.spawnLevelPop(a.col,a.row),Ht.getState().setMessage(`Upgraded to Lv ${w.tier+1}!`)}}},onSell:()=>{o&&(q0(t,s,o),d(),Ht.getState().setMessage("Tower sold."))},onUpgradeBuilding:()=>{if(c){const x=Z0(t,s,c);if(!x.ok)Ht.getState().setMessage(Uo(x.reason));else{M();const w=c.get(t.comps.Building);l&&r.spawnLevelPop(l.col,l.row),Ht.getState().setMessage(`Upgraded to Lv ${w.tier+1}!`)}}},onSellBuilding:()=>{c&&(j0(t,s,c),d(),Ht.getState().setMessage("Building sold."))},onCycleTarget:()=>{o&&(H0(t,o),m())},onUseCritItem:x=>{if(!o)return;const w=Y0(t,s,o,x);if(!w.ok){Ht.getState().setMessage(Uo(w.reason));return}m();const A=ze[o.get(e).defId];Ht.getState().setMessage(`${ea[x].displayName} applied to ${A.displayName}.`)},onPopupScale:x=>{r.setPopupScale(x)},onPopupPerspective:x=>{r.setPopupPerspective(x)},onUpgradeHover:x=>{var w;if(a&&o){const A=o.get(e),S=(w=Ht.getState().selected)==null?void 0:w.nextRange;r.setSelectedTile(a.col,a.row,x&&S!=null?S:A.range)}}};function m(){var G,L,B;if(!o||!o.has(e))return;const x=o.get(e),w=ze[x.defId],A=(G=w.upgradeTiers)==null?void 0:G[x.tier],S=A?A.cost:null,b=A?x.range*A.rangeMultiplier:null,T=A?x.damage*A.damageMultiplier:null;let I=w.cost;for(let K=0;K<x.tier;K++)I+=((B=(L=w.upgradeTiers)==null?void 0:L[K])==null?void 0:B.cost)??0;const F=Math.floor(I*(s.betweenWaves?1:.7)),k={chance:Math.min(1,w.critChance+x.critBonusChance),boost:w.critBoost+x.critBonusBoost},q=X0(t,o);Ht.getState().setSelected({defId:x.defId,tier:x.tier,targeting:x.targeting??"first",range:x.range,damage:x.damage,nextCost:S,nextRange:b,nextDamage:T,refund:F,critChance:k.chance,critBoost:k.boost,critCapChance:q.chance,critCapBoost:q.boost}),a&&r.setSelectedTile(a.col,a.row,x.range)}function M(){if(!c||!c.has(t.comps.Building))return;const x=c.get(t.comps.Building),w=Qe[x.defId];if(!w)return;let A=0;for(const T of x.npcIds){const I=t.world.getEntity(T);I&&!I.has(t.comps.Dead)&&A++}const S=w.upgradeTiers[x.tier],b=Math.floor(x.totalInvested*(s.betweenWaves?1:.7));if(Ht.getState().setSelectedBuilding({defId:x.defId,tier:x.tier,npcAlive:A,npcMax:ki(x.defId,x.tier).garrisonSize,nextCost:S?S.cost:null,refund:b}),l){const T=Ks(x.defId,x.tier).leashRange;r.setSelectedTile(l.col,l.row,T,T<=0)}}Ht.getState().bindHandlers(p),r.camera.setControls(Ht.getState().controlsInverted),r.setPopupScale(Ht.getState().popupScale),r.setPopupPerspective(Ht.getState().popupPerspective),E0(z(Ww,{}),document.getElementById("hud")),n.source==="url"&&Ht.getState().setMessage(`Seed: ${n.value}`),r.camera.onHover=x=>{h||r.setHover(x.clientX,x.clientY)};function y(x){x.onWaveCleared=()=>{const w=U0(x);x.gold+=w,x.onGoldChange(x.gold),m(),Ht.getState().setMessage(`Wave ${x.waveIndex} cleared! +${w}g bonus.`)},x.onCritItemsChange=w=>Ht.getState().setCritItems(w),Ht.getState().setCritItems(x.critItems)}y(s),r.camera.onTap=x=>{var F;const w=r.camera.pickGrid(x.clientX,x.clientY);if(!w){d();return}const A=Math.floor(w.x),S=Math.floor(w.y),b=va(t,A,S);if(b){h=null,Ht.getState().setBuildMenu(null),r.clearPlacement(),r.clearHover(),c=null,l=null,Ht.getState().setSelectedBuilding(null),o=b,a={col:A,row:S};const k=b.get(e);m(),Ht.getState().setMessage(`${((F=ze[k.defId])==null?void 0:F.displayName)??k.defId} (Lv ${k.tier+1}) selected.`);return}const T=ef(t,A,S);if(T){h=null,Ht.getState().setBuildMenu(null),r.clearPlacement(),r.clearHover(),o=null,a=null,Ht.getState().setSelected(null),c=T,l={col:A,row:S},M();const k=T.get(t.comps.Building),q=Qe[k.defId];Ht.getState().setMessage(`${(q==null?void 0:q.displayName)??k.defId} (Lv ${k.tier+1}) selected.`);return}if(kl(t,s,A,S)){if(h&&h.col===A&&h.row===S){d(),Ht.getState().setMessage("");return}o=null,a=null,c=null,l=null,Ht.getState().setSelected(null),Ht.getState().setSelectedBuilding(null);const k=u();h={col:A,row:S,target:{kind:"tower",defId:k}},Ht.getState().setBuildMenu(h),r.setPlacement(h.target),r.setHover(x.clientX,x.clientY),r.setSelectedTile(A,S,ze[k].range),Ht.getState().setMessage("");return}const I=!!(o||h);d(),Ht.getState().setMessage(I?"":"Cannot build there."),r.setHover(x.clientX,x.clientY)};function v(){g(Ht.getState().selectedWorldId)}Ch(t,s,()=>r.renderFrame());const E=()=>{const x=Ht.getState(),w=s.lives<=0;(x.gold!==s.gold||x.lives!==s.lives||x.waveIndex!==s.waveIndex||x.betweenWaves!==s.betweenWaves||x.gameOver!==w)&&x.setStats(s.gold,s.lives,s.waveIndex,s.betweenWaves,w),requestAnimationFrame(E)};E(),window.tdg={ctx:s,sim:t,game:r,startWave:bh,getCtx:()=>s,useUI:Ht}}Xw();function Uo(i){switch(i){case"not-enough-gold":return"Not enough gold.";case"invalid-tile":return"Cannot build there.";case"occupied":return"Tile occupied.";case"max-tier":return"Already at max tier.";case"unknown-building":return"Unknown building.";case"no-adjacent-path":return"Guard posts need a free path tile next to them.";case"no-items":return"No crit items.";case"capped":return"This tower's crit is fully stacked.";case"unknown-item":return"Unknown item.";default:return""}}
