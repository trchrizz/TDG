var Ef=Object.defineProperty;var Tf=(i,t,e)=>t in i?Ef(i,t,{enumerable:!0,configurable:!0,writable:!0,value:e}):i[t]=e;var O=(i,t,e)=>Tf(i,typeof t!="symbol"?t+"":t,e);(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const o of r.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&n(o)}).observe(document,{childList:!0,subtree:!0});function e(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(s){if(s.ep)return;s.ep=!0;const r=e(s);fetch(s.href,r)}})();var ye,qu,yi,nc,Ro,$u,po,Zu,sl,ic,Yo=Symbol.for("pv"),Po={},Io=[],Af=/^m(i|n|o|s|text|space)$/,rl=Array.isArray,ju=Io.slice,$i=Object.assign;function Gi(i){i&&i.parentNode&&i.remove()}function mo(i,t,e,n,s){var r={type:i,props:t,key:e,ref:n,__k:null,__:null,__b:0,__e:null,__c:null,constructor:Yo,__v:s||++qu,__i:-1,__u:0};return!s&&ye.vnode&&ye.vnode(r),r}function wi(i){return i.children}function go(i,t){this.props=i,this.context=t,this.__g=0}function Ei(i,t){if(t==null)return i.__&&Ei(i.__,i.__i+1);for(var e;t<i.__k.length;t++)if((e=i.__k[t])&&e.__e)return e.__e;return typeof i.type!="function"||i.props.__P?null:Ei(i)}function Cf(i){var t,e=i.__v,n=e.__e,s=[],r=[],o=i.__P;o&&((t=$i({constructor:Yo},e)).__v=e.__v+1,ye.vnode&&ye.vnode(t),ol(o,t,e,i.__n,o.namespaceURI,32&e.__u?[n]:null,s,n||Ei(e),32&e.__u,r),t.__v=e.__v,t.__.__k[t.__i]=t,nd(s,t,r),e.__=e.__e=null,t.__e!=n&&Ku(t))}function Ku(i){if((i=i.__)&&i.__c&&!i.props.__P)return i.__e=null,i.__k.some(function(t){return t&&(i.__e=t.__e)}),Ku(i)}function Vl(i){(8&i.__g||(i.__g|=8,yi.push(i),Ro++))&&nc==ye.debounceRendering||((nc=ye.debounceRendering)||queueMicrotask)(Ju)}function Ju(){try{for(var i,t=1;yi.length;)yi.length>t&&yi.sort($u),i=yi.shift(),t=yi.length,8&i.__g&&Cf(i)}finally{(Ro=yi.length)&&(nc||queueMicrotask)(Ju)}}function Qu(i,t,e,n,s,r,o,a,c,l,h){var d,u,f,g,_,p,m=n.__k||Io,M=t.length;for(c=Rf(e,t,m,c,M),d=0;d<M;d++)(f=e.__k[d])!=null&&(u=~f.__i&&m[f.__i]||Po,f.__i=d,p=ol(i,f,u,s,r,o,a,c,l,h),g=f.__e,(u.ref!=f.ref||8&u.__u)&&(u.ref&&al(u.ref,null,f,u),f.ref&&h.push(f.ref,f.__c||g,f)),_=_||g,4&f.__u?(c=td(f,c,i,!u.__v),u.__e&&(u.__e=null)):typeof f.type=="function"&&p!==void 0?c=p:g&&(c=g.nextSibling),f.__u&=-21);return e.__e=_,c}function Rf(i,t,e,n,s){var r,o,a,c,l,h,d,u,f,g=e.length,_=g,p=0,m=0,M=i.__k=Array(s);for(r=0;r<s;r++)(o=t[r])!=null&&typeof o!="boolean"&&typeof o!="function"?(typeof o!="object"||o.constructor===String?o=M[r]=mo(null,o):rl(o)?o=M[r]=mo(wi,{children:o}):o.constructor===Yo&&o.__b?o=M[r]=mo(o.type,o.props,o.key,o.ref,o.__v):M[r]=o,c=r+p,o.__=i,o.__b=i.__b+1,a=null,~(l=o.__i=Pf(o,e,c,_))&&(_--,(a=e[l])&&(a.__u|=2)),a&&a.__v?(o.__u|=16,l==c-1?p--:l==c+1?p++:l!=c&&(l>c?p--:p++,m=1)):(~l||(s>g?p--:s<g&&p++),typeof o.type!="function"&&(o.__u|=4))):M[r]=null;if(m){for(h=[],d=[],r=0;r<s;r++)if((o=M[r])&&16&o.__u){for(p=0,u=h.length;p<u;)h[f=p+u>>1]<o.__i?p=f+1:u=f;h[p]=o.__i,d[r]=p+1}for(p=h.length;r--;)d[r]&&(d[r]==p?p--:M[r].__u|=4)}if(_)for(r=0;r<g;r++)!(a=e[r])||2&a.__u||(a.__e==n&&(n=Ei(a)),cl(a,a));return n}function td(i,t,e,n){var s,r,o,a;if(typeof i.type=="function"){if(i.props.__P)return t;if(s=i.__k)for(r=0;r<s.length;r++)s[r]&&(s[r].__=i,t=td(s[r],t,e,!1));return t}for(t&&!t.parentNode&&(t=Ei(i))&&!t.parentNode&&(t=null),o=i.__e,a=t;a&&a.nodeType==8;)a=a.nextSibling;for(o!=a&&(!n&&e.moveBefore&&o.parentNode?e.moveBefore(o,t):e.insertBefore(o,t||null)),t=o;(t=t&&t.nextSibling)&&t.nodeType==8&&!t.data.startsWith("$s"););return t}function Pf(i,t,e,n){var s,r=i.key,o=i.type,a=t[e],c=a&&!(2&a.__u);if(a===null&&r==null||c&&r==a.key&&o==a.type)return e;if(n>(c?1:0)){for(s=e-1;s>=0;s--)if((a=t[s])&&!(2&a.__u)&&r==a.key&&o==a.type)return s;for(s=e+1;s<t.length;s++)if((a=t[s])&&!(2&a.__u)&&r==a.key&&o==a.type)return s}return-1}function Wl(i,t,e){e==null&&(e=""),t[0]=="-"?i.setProperty(t,e):i[t]=e}function Lr(i,t,e,n,s){var r,o;if(t=="style")if(typeof e=="string")i.style.cssText=e;else{if(typeof n=="string"&&(i.style.cssText=n=""),n)for(t in n)e&&t in e||Wl(i.style,t);if(e)for(t in e)n&&e[t]==n[t]||Wl(i.style,t,e[t])}else if(t[0]=="o"&&t[1]=="n")typeof e!="function"&&(e=null),typeof n!="function"&&(n=null),(i.__e||(i.__e={}))[t]=e,e&&n||(o=ic[t]||(ic[t]=If(t)),(i.__a||(i.__a={}))[t]=sl,r=t!=(t=t.replace(Zu,"$1")),(t=t.slice(2))[0]<"a"&&(t=t.toLowerCase()),e?i.addEventListener(t,o,r):i.removeEventListener(t,o,r));else{if(s=="http://www.w3.org/2000/svg")t=t.replace(/xlink(H|:h)/,"h").replace(/sName$/,"s");else if(t!="width"&&t!="height"&&t!="href"&&t!="list"&&t!="form"&&t!="tabIndex"&&t!="download"&&t!="rowSpan"&&t!="colSpan"&&t!="role"&&t!="popover"&&t in i)try{return void(i[t]=e??"")}catch{}if(typeof e=="function")return;e==null||e===!1&&t[4]!="-"?i.removeAttribute(t):i.setAttribute(t,t=="popover"&&e==1?"":e)}}function If(i){return function(t){var e=this.__e;if(e){if(e=e[i],t[po]==null)t[po]=sl++;else if(t[po]<this.__a[i])return;return e(ye.event?ye.event(t):t)}}}function ol(i,t,e,n,s,r,o,a,c,l){var h,d,u,f,g,_,p,m,M,y,v,x,w,E,T,S,b,C,D=t.type;if(t.constructor!==Yo)return null;128&e.__u&&(c=32&e.__u,h=e.__c.__z)&&(t.__u|=c,d=r=[],h.nodeType==8?a=_o(h,r):r.push(h),a=r[0]||a),(h=ye.__b)&&h(t);t:if(typeof D=="function"){u=o.length;try{if(m=t.props,M=(h=D.prototype)&&h.render,y=(h=D.contextType)&&n[h.__c],v=h?y?y.props.value:h.__:n,(f=e.__c)?(t.__c=f,2&f.__g&&(f.__g|=1)):(M?t.__c=f=new D(m,v):(t.__c=f=new go(m,v),f.constructor=D,f.render=Df),y&&y.sub(f),f.state||(f.state={}),f.__n=n,f.__g|=8,f.__h=[],f.__k=[]),M&&(f.__s||(f.__s=f.state),D.getDerivedStateFromProps&&(f.__s==f.state&&(f.__s=$i({},f.__s)),$i(f.__s,D.getDerivedStateFromProps(m,f.__s)))),g=f.props,_=f.state,f.__v=t,e.__c){if(m!==g&&M&&!D.getDerivedStateFromProps&&f.componentWillReceiveProps&&f.componentWillReceiveProps(m,v),t.__v==e.__v&&!(8&f.__g)||!(4&f.__g)&&f.shouldComponentUpdate&&f.shouldComponentUpdate(m,f.__s,v)===!1){t.__v!=e.__v&&(f.props=m,f.state=f.__s,f.__g&=-9),t.__e=e.__e,t.__k=e.__k,t.__k.some(function(N){N&&(N.__=t)}),Io.push.apply(f.__h,f.__k),f.__k=[],f.__h.length&&o.push(f),a=Ei(e);break t}f.componentWillUpdate&&f.componentWillUpdate(m,f.__s,v),M&&f.componentDidUpdate&&f.__h.push(function(){f.componentDidUpdate(g,_,p)})}else M&&!D.getDerivedStateFromProps&&f.componentWillMount&&f.componentWillMount(),M&&f.componentDidMount&&f.__h.push(f.componentDidMount);f.context=v,f.props=m,f.__P=i,f.__g&=-5,x=ye.__r,w=M?25:0;do f.__g&=-9,x&&x(t),h=f.render(f.props,f.state=f.__s,f.context);while(8&f.__g&&++w<25);M&&(Io.push.apply(f.__h,f.__k),f.__k=[]),f.state=f.__s,f.getChildContext&&(n=$i({},n,f.getChildContext())),M&&e.__c&&f.getSnapshotBeforeUpdate&&(p=f.getSnapshotBeforeUpdate(g,_)),E=h&&h.type===wi&&h.key==null?h.props.children:h,m.__P&&(h=a,s=(i=m.__P).namespaceURI,c=r=null,e.props&&e.props.__P!=i&&(e.__k.some(function(N){N&&cl(N,N)}),e.__k=null),a=e.__k?Ei(e,0):null),a=Qu(i,rl(E)?E:[E],t,e,n,s,r,o,a,c,l),m.__P&&(t.__e=null,a=h),t.__u&=-161,d&&d.some(Gi),f.__h.length&&o.push(f),1&f.__g&&(f.__g&=-4)}catch(N){if(o.length=u,t.__v=null,c||r)if(N&&N.then){if(t.__u|=128|c,r){for(~(b=r.indexOf(a||void 0))||(b=r.length);(C=r[b-1])&&C.nodeType==8;)b--;for(;b<r.length;b++)if(C=r[b])if(r[b]=null,T){if(C==S)break}else{if(C.nodeType!=8)break;C.data.startsWith("$s")&&(S=_o(T=C))}}if(!T){for(;a&&a.nodeType==8&&a.nextSibling;)a=a.nextSibling;T=a}(h=_o(T=t.__c.__z||(t.__c.__z=T)))?(t.__e=T,a=h):t.__e=a,a=a&&a.nextSibling}else r&&r.some(Gi);else t.__e=e.__e;t.__k||(t.__k=e.__k||[]),N&&N.then||ed(t),ye.__e(N,t,e)}}else a=t.__e=Lf(e.__e,t,e,n,s,r,o,c,l,i);return(h=ye.diffed)&&h(t),a}function _o(i,t){if(i&&i.nodeType==8&&i.data.startsWith("$s"))for(var e=1;i=i.nextSibling;){if(i.nodeType==8){if(i.data.startsWith("$s"))e++;else if(i.data.startsWith("/$s")&&!--e)return i}t&&t.push(i)}}function ed(i){i&&(i.__c&&(i.__c.__g|=4),i.__k&&i.__k.some(ed))}function nd(i,t,e){for(var n=0;n<e.length;)al(e[n++],e[n++],e[n++]);ye.__c&&ye.__c(t,i),i.some(function(s){try{i=s.__h,s.__h=[],i.some(function(r){r.call(s)})}catch(r){ye.__e(r,s.__v)}})}function Lf(i,t,e,n,s,r,o,a,c,l){var h,d,u,f,g,_,p,m,M=e.props||Po,y=t.props,v=t.type;if(v=="svg"?s="http://www.w3.org/2000/svg":v=="math"?s="http://www.w3.org/1998/Math/MathML":s||(s="http://www.w3.org/1999/xhtml"),r){for(h=0;h<r.length;h++)if((g=r[h])&&(v?g.localName==v:g.nodeType==3)){i=g,r[h]=null;break}}if(!i){if(m=l.ownerDocument||document,!v)return m.createTextNode(y);i=m.createElementNS(s,v,y.is?y:l),a&&(ye.__m&&ye.__m(t,r),a=!1),r=null}if(v){if(l=v=="template"&&i.content||i,r=v=="textarea"&&y.defaultValue!=null?null:r&&ju.call(l.childNodes),!a&&r)for(M={},h=0;h<i.attributes.length;h++)M[(g=i.attributes[h]).name]=g.value;for(h in M)g=M[h],h=="dangerouslySetInnerHTML"?u=g:h=="children"||h in y||h=="value"&&"defaultValue"in y||h=="checked"&&"defaultChecked"in y||Lr(i,h,null,g,s);for(h in y)g=y[h],h=="children"?f=g:h=="dangerouslySetInnerHTML"?d=g:h=="value"?_=g:h=="checked"?p=g:a&&typeof g!="function"||M[h]===g||Lr(i,h,g,M[h],s);d?(a||u&&(d.__html==u.__html||d.__html==i.innerHTML)||(i.innerHTML=d.__html),t.__k=[]):(u&&(i.textContent=""),(v=="foreignObject"||s=="http://www.w3.org/1998/Math/MathML"&&Af.test(v))&&(s="http://www.w3.org/1999/xhtml"),Qu(l,rl(f)?f:[f],t,e,n,s,r,o,r?r[0]:e.__k&&Ei(e,0),a,c),r&&r.some(Gi)),a&&v!="textarea"||(h="value",v=="progress"&&_==null?i.removeAttribute(h):_==null||_===i[h]&&(v!="progress"||_)||Lr(i,h,_,M[h],s),h="checked",p!=null&&p!=i[h]&&Lr(i,h,p,M[h],s))}else M===y||a&&i.data==y||(i.data=y);return i}function al(i,t,e,n){try{typeof i=="function"?t?t.__x=i(t)||1:n&&(n=n.__c||n.__e)&&(t=n.__x)&&(n.__x=null,typeof t=="function"?t():i(null)):i.current=t}catch(s){ye.__e(s,e)}}function cl(i,t,e){var n,s,r,o;if(ye.unmount&&ye.unmount(i),!(n=i.ref)||n.current&&n.current!=i.__e||al(n,null,t,i),n=i.__c){if(n.componentWillUnmount)try{n.componentWillUnmount()}catch(a){ye.__e(a,t)}n.__P=n.__n=null}if(n=i.__k)for(o=0;o<n.length;o++)n[o]&&cl(n[o],t,typeof i.type!="function"||e&&!i.props.__P);!e&&(n=i.__c)&&(n=n.__z)&&(s=_o(n,r=[]))&&(n==i.__e&&r.some(Gi),Gi(s),Gi(n)),e||Gi(i.__e),i.__e=i.__c=i.__=null}function Df(i,t,e){return this.constructor(i,e)}function Uf(i,t){var e,n,s,r;ye.__&&ye.__(i,t),t.nodeType==9&&(t=t.documentElement),n=(e=i&&32&i.__u)?null:t.__k,t.__k=mo(wi,{children:[i]}),s=[],r=[],ol(t,t.__k,n||Po,Po,t.namespaceURI,n?null:t.firstChild?ju.call(t.childNodes):null,s,n?n.__e:t.firstChild,e,r),nd(s,t.__k,r),t.__k.props.children=null}ye={__e:function(i,t,e,n){for(var s,r,o;t=t.__;)if((s=t.__c)&&!(1&s.__g)){s.__g|=4;try{if((o=(r=s.constructor)&&r.getDerivedStateFromError)&&s.setState(r.getDerivedStateFromError(i)),s.componentDidCatch&&(s.componentDidCatch(i,n||{}),o=1),o&&8&s.__g)return void(s.__g|=2)}catch(a){i=a}}throw Ro=0,i}},qu=0,go.prototype.setState=function(i,t){var e=this.__s;e&&e!=this.state||(e=this.__s=$i({},this.state)),typeof i=="function"&&(i=i($i({},e),this.props)),i&&($i(e,i),this.__v&&(t&&this.__k.push(t),Vl(this)))},go.prototype.forceUpdate=function(i){this.__v&&(this.__g|=4,i&&this.__h.push(i),Vl(this))},go.prototype.render=wi,yi=[],Ro=0,$u=function(i,t){return i.__v.__b-t.__v.__b},po=Symbol(),Zu=/(PointerCapture)$|Capture$/i,sl=0,ic={};var Nf=Symbol.for("pv"),Ff=0;function K(i,t,e,n,s,r){t||(t={});var o,a,c=t;if("ref"in c&&typeof i!="function")for(a in c={},t)a=="ref"?o=t[a]:c[a]=t[a];var l={type:i,props:c,key:e,ref:o,__k:null,__:null,__b:0,__e:null,__c:null,constructor:Nf,__v:--Ff,__i:-1,__u:0};return ye.vnode&&ye.vnode(l),l}function Bf(i){let t=i>>>0;return()=>{t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function Of(i,t){const e=Bf(t),n=i.width,s=i.height,r=Math.max(1,(n-2)*(s-2)),o=Math.ceil(r*.07),a=Math.ceil(r*.11),c=Math.ceil(r*.07),l=i.waypoints[0],h=i.waypoints[1]??l,d=i.waypoints[i.waypoints.length-1],u=[];let f=0,g=0,_=0;for(let p=1;p<s-1;p++)for(let m=1;m<n-1;m++){const M=p*n+m,y=e(),v=m+.5+(e()-.5)*.2,x=p+.5+(e()-.5)*.2;if(i.tiles[M]===0&&!(M===l||M===h||M===d))if(y<.09&&f<o){f++;const w=.65+e()*.65,E=[];for(let T=0;T<2;T++)E.push({dx:(e()-.5)*.5,dz:(e()-.5)*.5,s:.25+e()*.2});u.push({idx:M,kind:"rock",ox:v,oz:x,rot:e()*Math.PI*2,scale:w,pebbles:E})}else if(y<.22&&g<a){g++;const w=e(),E=w<.5?"pine":w<.8?"oak":"birch";u.push({idx:M,kind:E,ox:v,oz:x,rot:e()*Math.PI*2,scale:.8+e()*.4,pebbles:[]})}else y<.31&&_<c&&(_++,u.push({idx:M,kind:"bush",ox:v,oz:x,rot:e()*Math.PI*2,scale:.9+e()*.5,pebbles:[]}))}return u}function Tr(i){return i.routes??{short:i.waypoints,mid:i.waypoints,long:i.waypoints}}const je={cannon:{id:"cannon",displayName:"Cannon",cost:50,range:2.5,cooldown:1.2,targeting:"first",payload:{type:"projectile",damage:12,speed:24,radius:.8},meshRecipe:"cannon",color:[.35,.55,.8],upgradeTiers:[{cost:75,rangeMultiplier:1.15,cooldownMultiplier:.9,damageMultiplier:1.4},{cost:150,rangeMultiplier:1.2,cooldownMultiplier:.85,damageMultiplier:1.6}]},sniper:{id:"sniper",displayName:"Sniper",cost:90,range:4.5,cooldown:2.2,targeting:"strongest",payload:{type:"projectile",damage:40,radius:0,speed:40},meshRecipe:"sniper",color:[.75,.3,.4],upgradeTiers:[{cost:120,rangeMultiplier:1.2,cooldownMultiplier:.92,damageMultiplier:1.5},{cost:260,rangeMultiplier:1.25,cooldownMultiplier:.9,damageMultiplier:1.8}]},splash:{id:"splash",displayName:"Bomber",cost:80,range:2.8,cooldown:1.8,targeting:"closest",payload:{type:"aoe",damage:8,radius:1.6,speed:18},meshRecipe:"bomber",color:[.8,.7,.3],upgradeTiers:[{cost:100,rangeMultiplier:1.1,cooldownMultiplier:.9,damageMultiplier:1.3},{cost:200,rangeMultiplier:1.15,cooldownMultiplier:.88,damageMultiplier:1.6}]},frost:{id:"frost",displayName:"Frost",cost:70,range:2.2,cooldown:1,targeting:"closest",payload:{type:"projectile",damage:3,speed:28,status:{type:"slow",factor:.5,duration:1.5}},meshRecipe:"frost",color:[.4,.75,.85],upgradeTiers:[{cost:90,rangeMultiplier:1.1,cooldownMultiplier:.85,damageMultiplier:1.2},{cost:180,rangeMultiplier:1.15,cooldownMultiplier:.8,damageMultiplier:1.4}]}},Lo={grunt:{id:"grunt",displayName:"Grunt",reward:5,health:20,speed:2.2,damage:1,critChance:.05,critBoost:2,chanceShort:.25,chanceMid:.5,chanceLong:.25,chanceGoldMulti:.05,chanceElite:.03,immuneChance:0,probItemShield:0,probItemDmgBoost:.02,probItemAtkSpeed:.02,probItemGoldMulti:.03,meleeDamage:6,meleeCooldown:1,meshRecipe:"grunt",color:[.75,.35,.35]},runner:{id:"runner",displayName:"Runner",reward:7,health:12,speed:4.2,damage:1,critChance:.1,critBoost:2,chanceShort:.05,chanceMid:.1,chanceLong:.85,chanceGoldMulti:.1,chanceElite:.05,immuneChance:.25,probItemShield:.02,probItemDmgBoost:.05,probItemAtkSpeed:.05,probItemGoldMulti:.08,meleeDamage:4,meleeCooldown:1,meshRecipe:"runner",color:[.85,.6,.25]},tank:{id:"tank",displayName:"Tank",reward:18,health:90,speed:1.4,damage:3,statusResistance:.5,critChance:0,critBoost:2,chanceShort:.05,chanceMid:.7,chanceLong:.25,chanceGoldMulti:.15,chanceElite:.1,immuneChance:.5,probItemShield:.1,probItemDmgBoost:.1,probItemAtkSpeed:.05,probItemGoldMulti:.15,meleeDamage:12,meleeCooldown:1,meshRecipe:"tank",color:[.45,.6,.4]},boss:{id:"boss",displayName:"Boss",reward:60,health:600,speed:1.2,damage:10,critChance:.25,critBoost:2.5,chanceShort:.03,chanceMid:.91,chanceLong:.06,chanceGoldMulti:1,chanceElite:.5,immuneChance:.75,probItemShield:.5,probItemDmgBoost:.5,probItemAtkSpeed:.25,probItemGoldMulti:1,meleeDamage:25,meleeCooldown:1,meshRecipe:"boss",color:[.6,.25,.7]}},$e={guard:{id:"guard",displayName:"Guard Post",cost:60,meshRecipe:"guardPost",color:[.23,.51,.96],npcDefId:"guardNpc",garrisonSizes:[1,1,2],needsAdjacentPath:!0,maxEngaged:[1,1,2],upgradeTiers:[{cost:55,healthMultiplier:1.4,damageMultiplier:1.35},{cost:110,healthMultiplier:1.8,damageMultiplier:1.7}]},outpost:{id:"outpost",displayName:"Outpost",cost:110,meshRecipe:"outpost",color:[.85,.25,.22],npcDefId:"raiderNpc",garrisonSizes:[2,2,3],needsAdjacentPath:!1,upgradeTiers:[{cost:90,healthMultiplier:1.45,damageMultiplier:1.4},{cost:180,healthMultiplier:1.9,damageMultiplier:1.75}]}},Do={guardNpc:{id:"guardNpc",displayName:"Guard",health:80,damage:4,attackCooldown:1,attackRange:.6,mode:"blocker",meshRecipe:"guardNpc",color:[.23,.51,.96]},raiderNpc:{id:"raiderNpc",displayName:"Raider",health:45,damage:7,attackCooldown:.8,attackRange:.9,mode:"attacker",leashRange:2.2,moveSpeed:2.8,meshRecipe:"raiderNpc",color:[.94,.27,.27]}},zf=[$e.guard,$e.outpost],_r=20,Xl=20;function ta(i,t){return t.map(([e,n])=>n*i+e)}const ea={short:[[2,0],[8,0],[8,9],[8,15],[5,15],[5,18],[0,18]],mid:[[2,0],[2,6],[14,6],[14,18],[0,18]],long:[[2,0],[8,0],[8,9],[17,9],[17,15],[5,15],[5,18],[0,18]]},na={short:ta(_r,ea.short),mid:ta(_r,ea.mid),long:ta(_r,ea.long)};function kf(i,t,e){const n=new Array(i*t).fill(0);for(const s of[e.short,e.mid,e.long]){for(let r=0;r<s.length-1;r++){let o=s[r]%i,a=Math.floor(s[r]/i);const c=s[r+1]%i,l=Math.floor(s[r+1]/i),h=Math.sign(c-o),d=Math.sign(l-a);for(;o!==c||a!==l;)n[a*i+o]=1,o+=h,a+=d}n[s[s.length-1]]=1}return n}const Fs={"plain-01":{id:"plain-01",displayName:"Open Fields",width:_r,height:Xl,tiles:kf(_r,Xl,na),waypoints:na.mid,routes:na,startWave:{groups:[{defId:"grunt",count:8,spacing:.8},{defId:"runner",count:4,spacing:.5}]}}};function Hf(i){let t=i>>>0;return()=>{t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function id(i){const t=i.width,e=i.height,n=Hf(1337),s=i.waypoints[0],r=i.waypoints[i.waypoints.length-1],o=s%t,a=Math.floor(s/t),c=r%t,l=Math.floor(r/t),h=(_,p)=>{if(_<2||_>t-3||p===a&&_===o||p===l&&_===c)return!0;const m=p*t+_;if(i.tiles[m]===1){const M=p>0&&i.tiles[(p-1)*t+_]===1,y=p<e-1&&i.tiles[(p+1)*t+_]===1;if(M||y)return!0}return!1},d=Math.floor(t/2);let u=d;if(h(u,0))for(let _=1;_<t;_++){if(!h(u+_,0)){u+=_;break}if(!h(u-_,0)){u-=_;break}}const f=[];let g=n()<.5?-1:1;for(let _=0;_<e&&(f.push([u,_]),_!==e-1);_++)if(!(n()<.4)){for(const p of[g,-g]){const m=u+p;if(!(Math.abs(m-d)>1)&&!(h(m,_+1)||h(u,_+1))){f.push([u,_+1]),u=m,g=p;break}}n()<.35&&(g=-g)}return f}const sd=2654435769;function Gf(i=sd,t){let e=(t??i)>>>0;const n=()=>{e=e+1831565813>>>0;let s=e;return s=Math.imul(s^s>>>15,s|1),s^=s+Math.imul(s^s>>>7,s|61),((s^s>>>14)>>>0)/4294967296};return{get state(){return e},next:n,int:s=>Math.floor(n()*s),range:(s,r)=>s+n()*(r-s)}}function Yl(i,t={}){const e=Fs[i];if(!e)throw new Error(`Unknown map: ${i}`);const n=t.seed??sd,s=id(e),r=e.tiles.slice(),o=[];for(const[d,u]of s){const f=u*e.width+d;o.push(f),e.tiles[f]!==1&&(r[f]=2)}const a=Of({...e,tiles:r},n);for(const d of a)r[d.idx]=2;const c={...e,tiles:r,scatter:a,river:o},l=new Float32Array(c.width*c.height),h=new Float32Array(c.width*c.height);for(let d=0;d<c.height;d++)for(let u=0;u<c.width;u++){const f=d*c.width+u;l[f]=u+.5,h[f]=d+.5}return{map:c,width:c.width+1,height:c.height+1,tileCenterX:l,tileCenterY:h,gold:t.gold??200,lives:t.lives??20,waveIndex:0,waveGroups:[],waveActive:!1,betweenWaves:!0,seed:n,rng:Gf(n,t.rngState),nextId:1,onEnemyReachesEnd:()=>{},onGoldChange:()=>{},onLivesChange:()=>{},onWaveCleared:()=>{}}}function ql(i){if(i.waveActive)return;i.waveIndex++;const t=i.waveIndex,e=i.map.startWave,n=1+(t-1)*.18,s=1+(t-1)*.04,r=e.groups.map(o=>({defId:o.defId,count:Math.round(o.count*n),spacing:Math.max(.25,o.spacing/s),spawned:0,timer:0,route:o.route}));if(t>=4&&t%4===0&&r.push({defId:"runner",count:Math.round(5+t*.8),spacing:Math.max(.25,.5/s),spawned:0,timer:-.8,route:void 0}),t>=2){const o=t>=5&&t%5===0;r.push({defId:"tank",count:Math.floor(t*(o?.8:.5)),spacing:Math.max(.9,2.2/s),spawned:0,timer:-1.5,route:void 0})}if(t>=6){const o=1+Math.floor((t-6)/4);r.push({defId:"boss",count:o,spacing:Math.max(2,5/s),spawned:0,timer:-3.5,route:void 0})}i.waveGroups=r,i.waveActive=!0,i.betweenWaves=!1}function Vf(i){const t=i.waveIndex,e=t>5?3*Math.pow(t-5,1.3):0;return Math.round(30+t*12+e)}class Wf{constructor(t,e){O(this,"world");O(this,"id");this.world=t,this.id=e}add(t,e){return this.world.addComponent(t,this.id,e),this}get(t){return this.world.getComponent(t,this.id)}has(t){return this.world.hasComponent(t,this.id)}delete(t){return t===void 0?this.world.removeEntity(this.id):this.world.deleteComponent(t,this.id),this}}class Xf{constructor(){O(this,"nextCompId",0);O(this,"nextEntityId",1);O(this,"generation",0);O(this,"entities",new Map);O(this,"componentMap",new Map);O(this,"systems",[])}defineComponent(t,e){const n=e??(()=>null),s={id:this.nextCompId++,factory:n,store:new Map};return Object.defineProperty(s,"name",{value:t,enumerable:!1}),this.componentMap.set(s.id,s),s}createEntity(){const t=this.nextEntityId++,e=new Wf(this,t);return this.entities.set(t,e),e}getEntity(t){return this.entities.get(t)}removeEntity(t){if(this.entities.delete(t))for(const e of this.componentMap.values())e.store.delete(t)}query(...t){return this.match(t)}defineSystem(t,e={}){this.systems.push({fn:t,with:e.with?[...e.with]:[],without:e.without?[...e.without]:[]})}step(t,e){const n={dt:t,world:this,ctx:e};for(const s of this.systems){const r=this.match(s.with);if(r.length>0&&s.without.length>0){let o=0;for(const a of r)this.hasAny(a.id,s.without)||(r[o++]=a);r.length=o}s.fn(r,n)}}clear(){this.entities.clear(),this.nextEntityId=1,this.generation++;for(const t of this.componentMap.values())t.store.clear()}addComponent(t,e,n){if(!this.entities.has(e))return;const s=this.componentMap.get(t.id);s.store.set(e,n===void 0?s.factory():n)}getComponent(t,e){return this.componentMap.get(t.id).store.get(e)}hasComponent(t,e){return this.componentMap.get(t.id).store.has(e)}deleteComponent(t,e){this.componentMap.get(t.id).store.delete(e)}hasAny(t,e){for(let n=0;n<e.length;n++)if(e[n].store.has(t))return!0;return!1}match(t){const e=t.length;if(e===0)return[];let n=t[0];for(let o=1;o<e;o++)t[o].store.size<n.store.size&&(n=t[o]);const s=n.store;if(s.size===0)return[];const r=[];for(const o of s.keys()){let a=!0;for(let c=0;c<e;c++){const l=t[c];if(l!==n&&!l.store.has(o)){a=!1;break}}if(a){const c=this.entities.get(o);c&&r.push(c)}}return r}}function Yf(){return new Xf}function Ci(i,t){var s;const e=$e[i];if(!e)throw new Error(`Unknown building def: ${i}`);const n=t>0?e.upgradeTiers[t-1]:null;return{healthMultiplier:(n==null?void 0:n.healthMultiplier)??1,damageMultiplier:(n==null?void 0:n.damageMultiplier)??1,garrisonSize:e.garrisonSizes[t],maxEngaged:((s=e.maxEngaged)==null?void 0:s[t])??1}}function Bs(i,t){const e=$e[i];if(!e)throw new Error(`Unknown building def: ${i}`);const n=Do[e.npcDefId];if(!n)throw new Error(`Unknown npc def: ${e.npcDefId}`);const s=Ci(i,t);return{health:n.health*s.healthMultiplier,damage:n.damage*s.damageMultiplier,attackCooldown:n.attackCooldown,attackRange:n.attackRange,leashRange:n.leashRange??0,moveSpeed:n.moveSpeed??0}}function rd(i,t){var a;const e=je[i];if(!e)throw new Error(`Unknown tower def: ${i}`);let n=e.range,s=e.cooldown,r=e.payload.damage;for(let c=0;c<t;c++){const l=(a=e.upgradeTiers)==null?void 0:a[c];if(!l)break;n*=l.rangeMultiplier,s*=l.cooldownMultiplier,r*=l.damageMultiplier}const o=e.payload;return{range:n,cooldown:s,damage:r,kind:o.type,projectileSpeed:o.speed??0,splashRadius:o.radius??0,status:o.status?o.status.type==="burn"?{kind:"burn",factor:0,damagePerSecond:o.status.damagePerSecond,duration:o.status.duration}:{kind:"slow",factor:o.status.factor,damagePerSecond:0,duration:o.status.duration}:void 0}}function qf(i){return{Position:i.defineComponent("Position"),Velocity:i.defineComponent("Velocity"),Health:i.defineComponent("Health"),Enemy:i.defineComponent("Enemy"),Status:i.defineComponent("Status"),Tower:i.defineComponent("Tower"),Projectile:i.defineComponent("Projectile"),Movable:i.defineComponent("Movable"),Dead:i.defineComponent("Dead"),SpawnPoint:i.defineComponent("SpawnPoint"),Building:i.defineComponent("Building"),Npc:i.defineComponent("Npc")}}function $f(i,t){const{Position:e,Velocity:n,Tower:s,Health:r,Status:o,Dead:a}=t;i.defineSystem((c,{dt:l})=>{for(const h of c){const d=h.get(e),u=h.get(n);d.x+=u.dx*l,d.y+=u.dy*l}},{with:[e,n]}),i.defineSystem((c,{dt:l})=>{for(const h of c){const d=h.get(s);d.cooldownTimer>0&&(d.cooldownTimer=Math.max(0,d.cooldownTimer-l)),d.recoil>0&&(d.recoil=Math.max(0,d.recoil-l*6))}},{with:[s]}),i.defineSystem((c,{dt:l})=>{for(const h of c){const d=h.get(o);d.remaining-=l,d.kind==="burn"&&d.damagePerSecond>0&&(h.get(r).current-=d.damagePerSecond*l),d.remaining<=0&&h.delete(o)}},{with:[o,r],without:[a]})}function Zf(){return new Map}function ll(i,t,e,n){const s=[[e,n-1],[e+1,n],[e,n+1],[e-1,n]];for(const[r,o]of s){if(r<0||o<0||r>=i.width||o>=i.height)continue;const a=o*i.width+r;if(i.tiles[a]===1&&!t.has(a))return a}return null}function od(i,t,e,n,s){const r=n[e]-t.x,o=s[e]-t.y,a=Math.hypot(r,o)||1,c=r/a,l=o/a,h=Math.floor(t.x+c*.55),d=Math.floor(t.y+l*.55),f=h>=0&&h<i.width&&d>=0&&d<i.height?d*i.width+h:-1,g=Math.floor(t.x),_=Math.floor(t.y),p=g>=0&&g<i.width&&_>=0&&_<i.height?_*i.width+g:-1;return f>=0?f:p}function ad(i,t,e){const{Npc:n,Dead:s}=e,r=i.get(e.Building),o=Ci(r.defId,r.tier).maxEngaged;let a=null,c=1/0;for(const l of r.npcIds){const h=t.getEntity(l);if(!h||h.has(s))continue;const d=h.get(n).engaged;d<o&&d<c&&(a=h,c=d)}return a}function cd(i,t,e){for(const[n,s]of e){const r=i.getEntity(s);(!r||!r.has(t.Building)||r.has(t.Dead)||r.get(t.Building).blockerTileIdx!==n)&&e.delete(n)}}function Uo(i,t,e,n){const{Health:s,Enemy:r,Status:o,Dead:a}=i;if(!t||!t.has(s)||t.has(a)||(t.get(s).current-=e,!n))return;const c=t.has(r)?t.get(r).statusResistance:0,l=Math.max(0,n.factor*(1-c)),h=n.kind==="burn"?n.damagePerSecond:0;if(t.has(o)){const d=t.get(o);if(d.remaining>0&&d.kind===n.kind){d.factor=Math.max(d.factor,l),d.damagePerSecond=Math.max(d.damagePerSecond,h),d.remaining=Math.max(d.remaining,n.duration);return}}t.add(o,{kind:n.kind,factor:l,damagePerSecond:h,remaining:n.duration})}function jf(i,t){const{Position:e,Velocity:n,Tower:s,Projectile:r,Enemy:o,Movable:a,Dead:c}=t;i.defineSystem(l=>{for(const h of l){const d=h.get(s);if(d.cooldownTimer>0||d.targetId==null)continue;const u=i.getEntity(d.targetId);if(!u||!u.has(o)||u.has(c)){d.targetId=null;continue}const f=h.get(e),g=u.get(e);let _=g.x-f.x,p=g.y-f.y;const m=Math.hypot(_,p)||1;if(_/=m,p/=m,d.recoil=1,d.kind==="beam"){Uo(t,u,d.damage,d.status),d.cooldownTimer=d.cooldown;continue}const M=i.createEntity();M.add(e,{x:f.x,y:f.y}),M.add(n,{dx:_*d.projectileSpeed,dy:p*d.projectileSpeed}),M.add(r,{targetId:d.targetId,targetX:g.x,targetY:g.y,speed:d.projectileSpeed,damage:d.damage,radius:d.splashRadius,kind:d.kind,visual:d.defId==="cannon"?"shell":d.defId==="splash"?"bomb":d.defId==="sniper"?"bullet":d.defId==="frost"?"frost":d.kind==="aoe"?"bomb":"shell",tracer:d.defId==="sniper"||d.defId==="frost",status:d.status}),M.add(a,null),d.cooldownTimer=d.cooldown}},{with:[s,a]})}const ia=["first","strongest","closest","last"];function Kf(i,t){const{Tower:e}=i.comps,n=t.get(e),s=ia.indexOf(n.targeting??"first");return n.targeting=ia[(s+1)%ia.length],n.targetId=null,n.targeting}function hl(i,t,e,n){if(e<0||n<0||e>=t.map.width||n>=t.map.height)return!1;const s=n*t.map.width+e;return t.map.tiles[s]!==0?!1:qo(i,e,n)==null}function qo(i,t,e){const{Tower:n,Movable:s,Position:r}=i.comps;for(const o of i.world.query(n,s)){const a=o.get(r);if(Math.floor(a.x)===t&&Math.floor(a.y)===e)return o}return null}function Jf(i,t,e,n,s){const{Tower:r,Movable:o,Position:a}=i.comps,c=je[s];if(!c)return{ok:!1,reason:"unknown-tower"};if(t.gold<c.cost)return{ok:!1,reason:"not-enough-gold"};if(!hl(i,t,e,n))return{ok:!1,reason:"invalid-tile"};if(qo(i,e,n))return{ok:!1,reason:"occupied"};const l=rd(s,0),h=i.world.createEntity();return h.add(a,{x:e+.5,y:n+.5}),h.add(r,{defId:c.id,tier:0,targeting:s==="sniper"?"strongest":"first",cooldownTimer:0,targetId:null,recoil:0,range:l.range,cooldown:l.cooldown,damage:l.damage,kind:l.kind,projectileSpeed:l.projectileSpeed,splashRadius:l.splashRadius,status:l.status}),h.add(o,null),t.gold-=c.cost,t.onGoldChange(t.gold),{ok:!0,entity:h}}function Qf(i,t,e){var l;const{Tower:n}=i.comps,s=e.get(n),r=je[s.defId],o=s.tier,a=(l=r.upgradeTiers)==null?void 0:l[o];if(!a)return{ok:!1,reason:"max-tier"};if(t.gold<a.cost)return{ok:!1,reason:"not-enough-gold"};s.tier=o+1;const c=rd(s.defId,s.tier);return s.range=c.range,s.cooldown=c.cooldown,s.damage=c.damage,s.kind=c.kind,s.projectileSpeed=c.projectileSpeed,s.splashRadius=c.splashRadius,s.status=c.status,t.gold-=a.cost,t.onGoldChange(t.gold),{ok:!0}}function tp(i,t,e){var c,l;const{Tower:n}=i.comps;if(!e||!e.has(n))return{ok:!1,reason:"unknown-tower"};const s=e.get(n),r=je[s.defId];let o=r.cost;for(let h=0;h<s.tier;h++)o+=((l=(c=r.upgradeTiers)==null?void 0:c[h])==null?void 0:l.cost)??0;const a=t.betweenWaves?1:.7;return o=Math.floor(o*a),t.gold+=o,t.onGoldChange(t.gold),e.delete(),{ok:!0}}function sc(i,t,e,n,s){if(e<0||n<0||e>=t.map.width||n>=t.map.height)return!1;cd(i.world,i.comps,i.blockers);const r=n*t.map.width+e;if(t.map.tiles[r]!==0||qo(i,e,n)||ld(i,e,n))return!1;const o=$e[s];return!(!o||o.needsAdjacentPath&&ll(t.map,i.blockers,e,n)==null)}function ld(i,t,e){const{Building:n,Position:s}=i.comps;for(const r of i.world.query(n,s)){const o=r.get(s);if(Math.floor(o.x)===t&&Math.floor(o.y)===e)return r}return null}const $l=[[-.22,.22],[.22,.22],[0,-.24]];function hd(i,t,e,n,s,r,o){const a=$e[n.defId];if(!a||!a.needsAdjacentPath){const v=$l[r%$l.length];return{x:s.x+v[0],y:s.y+v[1]}}if(n.blockerTileIdx==null)return null;let c=t.tileCenterX[n.blockerTileIdx],l=t.tileCenterY[n.blockerTileIdx];if(Ci(n.defId,n.tier).garrisonSize<2)return{x:c,y:l};const d=c-s.x,u=l-s.y,f=Math.hypot(d,u)||1,g=d/f,_=u/f,p=r%2===0?-1:1;let m=(g-_)*.16*p,M=(_+g)*.16*p;return((v,x)=>{for(const w of n.npcIds){if(w===o)continue;const E=i.getEntity(w);if(!E||E.has(e.Dead))continue;const T=E.get(e.Position);if(Math.abs(T.x-(c+v))<.15&&Math.abs(T.y-(l+x))<.15)return!0}return!1})(m,M)&&(m=-m,M=-M),c+=m,l+=M,{x:c,y:l}}function ul(i,t,e,n){const{Position:s,Health:r,Npc:o,Building:a,Dead:c}=e,l=n.get(a),h=$e[l.defId],d=Do[h.npcDefId];if(!h||!d)return!1;const u=n.get(s),f=Bs(l.defId,l.tier),g=l.npcIds.length,_=hd(i,t,e,l,u,g),p=_?_.x:u.x,m=_?_.y:u.y,M=i.createEntity();return M.add(s,{x:p,y:m}),M.add(r,{current:f.health,max:f.health}),M.add(o,{defId:d.id,buildingId:n.id,mode:d.mode,attackTimer:0,targetId:null,homeX:p,homeY:m,facingX:h.needsAdjacentPath?1:p-u.x,facingY:h.needsAdjacentPath?0:m-u.y,engaged:0}),M.has(c)?!1:(l.npcIds.push(M.id),!0)}function ep(i,t,e,n,s){const{Building:r,Position:o}=i.comps,a=$e[s];if(!a)return{ok:!1,reason:"unknown-building"};if(t.gold<a.cost)return{ok:!1,reason:"not-enough-gold"};if(!sc(i,t,e,n,s))return{ok:!1,reason:"invalid-tile"};const c=i.world.createEntity();c.add(o,{x:e+.5,y:n+.5});let l=null;if(a.needsAdjacentPath){if(l=ll(t.map,i.blockers,e,n),l==null)return{ok:!1,reason:"no-adjacent-path"};i.blockers.set(l,c.id)}c.add(r,{defId:a.id,tier:0,npcIds:[],blockerTileIdx:l,totalInvested:a.cost});const h=Ci(a.id,0).garrisonSize;for(let d=0;d<h&&ul(i.world,t,i.comps,c);d++);return t.gold-=a.cost,t.onGoldChange(t.gold),{ok:!0,entity:c}}function np(i,t,e){const{Building:n,Health:s}=i.comps,r=e.get(n),o=$e[r.defId];if(!o)return{ok:!1,reason:"unknown-building"};const a=o.upgradeTiers[r.tier];if(!a)return{ok:!1,reason:"max-tier"};if(t.gold<a.cost)return{ok:!1,reason:"not-enough-gold"};t.gold-=a.cost,r.tier++,r.totalInvested+=a.cost,t.onGoldChange(t.gold);const c=Bs(r.defId,r.tier),l=e.get(i.comps.Position);r.npcIds.forEach((d,u)=>{const f=i.world.getEntity(d);if(!f||f.has(i.comps.Dead))return;const g=f.get(s);g.max=c.health,g.current=c.health;const _=hd(i.world,t,i.comps,r,l,u,d);if(_){const p=f.get(i.comps.Position);p.x=_.x,p.y=_.y;const m=f.get(i.comps.Npc);m.homeX=_.x,m.homeY=_.y}});const h=Ci(r.defId,r.tier).garrisonSize;for(;r.npcIds.length<h&&ul(i.world,t,i.comps,e););return{ok:!0}}function ip(i,t,e){const{Building:n}=i.comps;if(!e||!e.has(n))return{ok:!1,reason:"unknown-building"};const s=e.get(n);for(const o of s.npcIds){const a=i.world.getEntity(o);a&&a.delete()}s.blockerTileIdx!=null&&i.blockers.delete(s.blockerTileIdx);const r=t.betweenWaves?1:.7;return t.gold+=Math.floor(s.totalInvested*r),t.onGoldChange(t.gold),e.delete(),{ok:!0}}function sp(i,t,e){const{Building:n,Dead:s}=t;let r=!1,o=i.generation;i.defineSystem((a,{ctx:c})=>{i.generation!==o&&(o=i.generation,cd(i,t,e),r=!1);const l=c.waveActive&&!r;r=c.waveActive;for(const h of a){const d=h.get(n);if(d.npcIds=d.npcIds.filter(f=>{const g=i.getEntity(f);return g!=null&&!g.has(s)}),!l)continue;const u=Ci(d.defId,d.tier).garrisonSize;for(;d.npcIds.length<u&&ul(i,c,t,h););}},{with:[n]})}function rp(i,t){const{Npc:e,Health:n,Position:s,Enemy:r,Dead:o,Building:a}=t;i.defineSystem((c,{dt:l,ctx:h})=>{for(const d of c){const u=d.get(e);if(d.has(o))continue;u.attackTimer>0&&(u.attackTimer=Math.max(0,u.attackTimer-l));const f=i.getEntity(u.buildingId);if(!f||f.has(o))continue;const g=f.get(a),_=Bs(g.defId,g.tier),p=d.get(s);if(u.mode==="blocker"){const m=g.blockerTileIdx,M=m!=null?h.tileCenterX[m]:p.x,y=m!=null?h.tileCenterY[m]:p.y;let v=null,x=0,w=!1;for(const E of i.query(r,s)){if(E.has(o))continue;const T=E.get(r),S=E.get(s),b=Math.hypot(S.x-M,S.y-y);if(T.engagedNpcId===d.id){v=E,x=b,w=!0;break}v==null&&b<=1.2&&(v=E,x=b)}if(v!=null){const E=v.get(s),T=E.x-p.x,S=E.y-p.y,b=Math.hypot(T,S)||1;u.facingX=T/b,u.facingY=S/b,u.targetId=v.id,(w?x<=1.35:x<=_.attackRange)&&u.attackTimer<=0&&(Uo(t,v,_.damage,null),u.attackTimer=_.attackCooldown)}else u.targetId=null}else{const m=Math.hypot(p.x-u.homeX,p.y-u.homeY);let M=null,y=0;for(const v of i.query(r,s)){if(v.has(o))continue;const x=v.get(s);if(Math.hypot(x.x-u.homeX,x.y-u.homeY)>_.leashRange)continue;const E=Math.hypot(x.x-p.x,x.y-p.y);(M==null||E<y)&&(M=v,y=E)}if(M!=null){const v=M.get(s),x=v.x-p.x,w=v.y-p.y,E=Math.hypot(x,w)||1;u.facingX=x/E,u.facingY=w/E,u.targetId=M.id,y<=_.attackRange?u.attackTimer<=0&&(Uo(t,M,_.damage,null),u.attackTimer=_.attackCooldown):(p.x+=x/E*_.moveSpeed*l,p.y+=w/E*_.moveSpeed*l)}else if(u.targetId=null,m>.02){const v=(u.homeX-p.x)/m,x=(u.homeY-p.y)/m;u.facingX=v,u.facingY=x,p.x+=v*_.moveSpeed*l,p.y+=x*_.moveSpeed*l}}}},{with:[e,n],without:[o]})}function op(i,t,e){const{Npc:n,Position:s,Enemy:r,Dead:o}=t;i.defineSystem((a,{dt:c,ctx:l})=>{const h=Tr(l.map);for(const d of i.query(n))d.has(o)||(d.get(n).engaged=0);for(const d of a){if(d.has(o))continue;const u=d.get(r);if(u.engagedNpcId==null)continue;const f=i.getEntity(u.engagedNpcId);f&&!f.has(o)&&f.get(n).engaged++}for(const d of a){if(d.has(o))continue;const u=d.get(r);if(u.engagedNpcId!=null)continue;const f=d.get(s),g=h[u.route]??h.mid,_=g.length-1,p=g[Math.min(u.waypointIndex,_)],m=od(l.map,f,p,l.tileCenterX,l.tileCenterY);if(m<0)continue;const M=e.get(m);if(M==null)continue;const y=i.getEntity(M);if(!y||y.has(o))continue;const v=ad(y,i,t);v!=null&&(u.engagedNpcId=v.id,u.meleeTimer=0,v.get(n).engaged++)}for(const d of a){if(d.has(o))continue;const u=d.get(r);if(u.engagedNpcId==null)continue;const f=i.getEntity(u.engagedNpcId),g=d.get(s);if(!f||f.has(o)){u.engagedNpcId=null;continue}const _=f.get(s);if(Math.hypot(g.x-_.x,g.y-_.y)>1.35){u.engagedNpcId=null;continue}const p=Lo[u.defId];u.meleeTimer-=c,u.meleeTimer<=0&&(u.meleeTimer=p.meleeCooldown,Uo(t,f,p.meleeDamage,null))}},{with:[r,s],without:[o]})}function ap(i,t,e){const{Position:n,Velocity:s,Enemy:r,Movable:o,Status:a,Dead:c}=t;i.defineSystem((l,{dt:h,ctx:d})=>{const u=Tr(d.map);for(const f of l){const g=f.get(n),_=f.get(s),p=f.get(r),m=u[p.route]??u.mid,M=m.length-1;if(p.engagedNpcId!=null){const x=i.getEntity(p.engagedNpcId);if(x!=null&&!x.has(c)){_.dx=0,_.dy=0;continue}p.engagedNpcId=null}else{const x=m[Math.min(p.waypointIndex,M)],w=od(d.map,g,x,d.tileCenterX,d.tileCenterY);if(w>=0){const E=e.get(w);if(E!=null){const T=i.getEntity(E);if((T!=null&&!T.has(c)?ad(T,i,t):null)!=null){_.dx=0,_.dy=0;continue}}}}let y=p.speed;if(f.has(a)){const x=f.get(a);x.kind==="slow"&&x.remaining>0&&(y*=Math.max(.1,1-x.factor))}let v=y*h;for(;v>0&&p.waypointIndex<=M;){const x=m[p.waypointIndex],w=d.tileCenterX[x],E=d.tileCenterY[x],T=w-g.x,S=E-g.y,b=Math.hypot(T,S);if(b<=Math.max(.06,v)){if(g.x=w,g.y=E,v-=b,p.waypointIndex++,p.waypointIndex>M){_.dx=0,_.dy=0,d.lives=Math.max(0,d.lives-p.damage),d.onLivesChange(d.lives),d.onEnemyReachesEnd(),f.add(c,null);break}}else{_.dx=T/b*y,_.dy=S/b*y;break}}}},{with:[n,s,r,o],without:[c]})}class cp{constructor(t=4){O(this,"cellSize");O(this,"cellW");O(this,"cellH");O(this,"map",new Map);O(this,"_px",new Float32Array(0));O(this,"_py",new Float32Array(0));this.cellSize=t,this.cellW=0,this.cellH=0}resize(t,e){const n=Math.max(1,Math.ceil(t/this.cellSize)),s=Math.max(1,Math.ceil(e/this.cellSize));n!==this.cellW||s!==this.cellH?(this.cellW=n,this.cellH=s,this.map.clear()):this.clear()}key(t,e){return e*this.cellW+t}clampCell(t,e){return t=Math.max(0,Math.min(this.cellW-1,t)),e=Math.max(0,Math.min(this.cellH-1,e)),{cx:t,cy:e}}insert(t,e,n){const{cx:s,cy:r}=this.clampCell(Math.floor(e/this.cellSize),Math.floor(n/this.cellSize));let o=this.map.get(this.key(s,r));o||(o=new Set,this.map.set(this.key(s,r),o)),o.add(t)}clear(){for(const t of this.map.values())t.clear()}query(t,e,n,s){s.length=0;const r=Math.max(0,Math.floor((t-n)/this.cellSize)),o=Math.min(this.cellW-1,Math.floor((t+n)/this.cellSize)),a=Math.max(0,Math.floor((e-n)/this.cellSize)),c=Math.min(this.cellH-1,Math.floor((e+n)/this.cellSize)),l=n*n;for(let d=a;d<=c;d++)for(let u=r;u<=o;u++){const f=this.map.get(this.key(u,d));if(f)for(const g of f)s.push(g)}let h=s.length;for(let d=0;d<h;d++){const u=this._px[s[d]]-t,f=this._py[s[d]]-e;u*u+f*f>l&&(s[d]=s[--h],d--)}s.length=h}setPositions(t,e){this._px=t,this._py=e}}function lp(i,t){const{Position:e,Tower:n,Health:s,Enemy:r,Dead:o}=t,a=new cp(4);let c=new Float32Array(4096),l=new Float32Array(4096);const h=[];function d(u){if(u<c.length)return;let f=c.length*2;for(;f<=u;)f*=2;const g=new Float32Array(f),_=new Float32Array(f);g.set(c),_.set(l),c=g,l=_}i.defineSystem((u,{ctx:f})=>{a.resize(f.width,f.height);for(const g of i.query(e,r)){if(g.has(o))continue;const _=g.get(e);d(g.id),c[g.id]=_.x,l[g.id]=_.y,a.insert(g.id,_.x,_.y)}a.setPositions(c,l)},{}),i.defineSystem((u,{ctx:f})=>{const g=Tr(f.map);a.setPositions(c,l);for(const _ of u){const p=_.get(n),m=_.get(e),M=p.range*p.range;if(p.targetId!=null){const x=i.getEntity(p.targetId);if(x&&x.has(r)&&x.has(e)&&!x.has(o)){const w=x.get(e),E=w.x-m.x,T=w.y-m.y;if(E*E+T*T<=M)continue}}h.length=0,a.query(m.x,m.y,p.range,h);let y=null,v=1/0;for(let x=0;x<h.length;x++){const w=i.getEntity(h[x]);if(!w||!w.has(r)||w.has(o))continue;const E=w.get(r),T=w.get(e),S=T.x-m.x,b=T.y-m.y,C=S*S+b*b;if(C>M)continue;let D;switch(p.targeting){case"closest":D=C;break;case"strongest":D=-w.get(s).current;break;case"last":{const N=g[E.route]??g.mid,B=N[Math.min(E.waypointIndex,N.length-1)],Y=Math.hypot(f.tileCenterX[B]-T.x,f.tileCenterY[B]-T.y);D=E.waypointIndex-Y*.01;break}case"first":default:{const N=g[E.route]??g.mid,B=N[Math.min(E.waypointIndex,N.length-1)],Y=Math.hypot(f.tileCenterX[B]-T.x,f.tileCenterY[B]-T.y);D=-E.waypointIndex+Y*.01;break}}D<v&&(v=D,y=w.id)}p.targetId=y}},{with:[e,n]})}function hp(i,t){const{Position:e,Velocity:n,Projectile:s,Enemy:r,Health:o,Status:a,Movable:c,Dead:l}=t;i.defineSystem((u,{dt:f})=>{for(const g of u){const _=g.get(s),p=g.get(e),m=_.targetId!=null?i.getEntity(_.targetId):null;if(m&&m.has(r)&&m.has(e)&&!m.has(l)){const E=m.get(e);_.targetX=E.x,_.targetY=E.y}if(_.targetX==null||_.targetY==null){g.delete();continue}const M=_.targetX-p.x,y=_.targetY-p.y,v=Math.hypot(M,y),x=Math.max(.4,_.speed*f);if(v<=x){h(_,{x:_.targetX,y:_.targetY}),g.delete();continue}const w=g.get(n);w.dx=M/v*_.speed,w.dy=y/v*_.speed}},{with:[e,n,s,c]});function h(u,f){if(u.kind==="aoe"&&u.radius>0){const g=u.radius*u.radius;for(const _ of i.query(r,o,c)){if(_.has(l))continue;const p=_.get(e),m=p.x-f.x,M=p.y-f.y;m*m+M*M<=g&&(_.get(o).current-=u.damage,d(_,u.status))}}else{const g=u.targetId!=null?i.getEntity(u.targetId):null;g&&g.has(o)&&!g.has(l)&&(g.get(o).current-=u.damage,d(g,u.status))}}function d(u,f){if(!f)return;const g=u.has(r)?u.get(r).statusResistance:0,_=Math.max(0,f.factor*(1-g)),p=f.kind==="burn"?f.damagePerSecond:0;if(u.has(a)){const m=u.get(a);if(m.remaining>0&&m.kind===f.kind){m.factor=Math.max(m.factor,_),m.damagePerSecond=Math.max(m.damagePerSecond,p),m.remaining=Math.max(m.remaining,f.duration);return}}u.add(a,{kind:f.kind,factor:_,damagePerSecond:p,remaining:f.duration})}}function up(i,t){const{Position:e,Velocity:n,Enemy:s,Health:r,Movable:o,Dead:a}=t;i.defineSystem((u,{dt:f,ctx:g})=>{if(g.waveActive){let _=!0;for(const p of g.waveGroups)if(p.spawned<p.count){for(p.timer+=f;p.timer>=p.spacing&&p.spawned<p.count;)p.timer-=p.spacing,h(g,p.defId,p.route),p.spawned++;p.spawned<p.count&&(_=!1)}_&&c()===0&&d(g)}},{});function c(){let u=0;for(const f of i.query(s,o))f.has(a)||u++;return u}function l(u,f){const g=f.chanceShort+f.chanceMid+f.chanceLong;if(g<=0)return"mid";let _=u.rng.next()*g;return(_-=f.chanceShort)<0?"short":(_-=f.chanceMid)<0?"mid":"long"}function h(u,f,g){const _=Lo[f];if(!_)return;const p=Math.max(1,u.waveIndex),m=1+(p-1)*.16+Math.pow(Math.max(0,p-6),1.6)*.12,M=1+Math.min(.45,(p-1)*.018),y=Math.max(1,Math.round(_.reward*(1+(p-1)*.04)/(1+(p-1)*.02))),v=g??l(u,_),w=Tr(u.map)[v][0],E=i.createEntity();E.add(e,{x:u.tileCenterX[w],y:u.tileCenterY[w]}),E.add(n,{dx:0,dy:0}),E.add(r,{current:Math.round(_.health*m),max:Math.round(_.health*m)}),E.add(s,{defId:_.id,route:v,waypointIndex:0,reward:y,damage:_.damage,statusResistance:Math.min(.85,(_.statusResistance??0)+Math.max(0,p-8)*.015),speed:_.speed*M*.5,engagedNpcId:null,meleeTimer:0}),E.add(o,null)}function d(u){u.waveActive=!1,u.betweenWaves=!0,u.waveGroups=[],u.onWaveCleared()}}function dp(i,t){const{Health:e,Enemy:n,Dead:s}=t;i.defineSystem((r,{ctx:o})=>{let a=!1;for(const c of r)c.get(e).current<=0&&(c.has(n)&&(o.gold+=c.get(n).reward,a=!0),c.add(s,null));a&&o.onGoldChange(o.gold)},{with:[e],without:[s]}),i.defineSystem(r=>{for(const o of r)o.delete()},{with:[s]})}function fp(i,t,e){sp(i,t,e),rp(i,t),op(i,t,e),ap(i,t,e),lp(i,t),jf(i,t),hp(i,t),up(i,t),dp(i,t)}function pp(){const i=Yf(),t=qf(i);$f(i,t);const e=Zf();return fp(i,t,e),{world:i,comps:t,blockers:e}}const sa=1/60,Zl=8;let rc=null,vo=null,As=0,Mo=0,ud=1,dl=!1,vr=0,oc=()=>{};function jl(i,t,e){fd(),rc=i,vo=t,oc=e,As=0,dl=!0,Mo=performance.now(),vr=requestAnimationFrame(dd)}function dd(i){if(!dl||!rc||!vo)return;if(vr=requestAnimationFrame(dd),vo.lives<=0){Mo=i,As=0,oc();return}const t=Math.min(.25,Math.max(0,(i-Mo)/1e3));As+=t*ud,Mo=i;let e=0;for(;As>=sa&&e<Zl;)rc.world.step(sa,vo),As-=sa,e++;e===Zl&&(As=0),oc()}function mp(i){ud=i}function fd(){dl=!1,vr&&(cancelAnimationFrame(vr),vr=0)}/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const fl="170",gp=0,Kl=1,_p=2,pd=1,md=2,ti=3,Ti=0,cn=1,Qe=2,ri=0,Ls=1,Ze=2,No=3,Jl=4,vp=5,zi=100,Mp=101,xp=102,yp=103,wp=104,Sp=200,bp=201,Ep=202,Tp=203,ac=204,cc=205,Ap=206,Cp=207,Rp=208,Pp=209,Ip=210,Lp=211,Dp=212,Up=213,Np=214,lc=0,hc=1,uc=2,Os=3,dc=4,fc=5,pc=6,mc=7,gd=0,Fp=1,Bp=2,Si=0,_d=1,vd=2,Md=3,pl=4,Op=5,xd=6,yd=7,wd=300,zs=301,ks=302,gc=303,_c=304,$o=306,yr=1e3,Vi=1001,vc=1002,Sn=1003,zp=1004,Dr=1005,Vn=1006,ra=1007,Wi=1008,hi=1009,Sd=1010,bd=1011,wr=1012,ml=1013,Ki=1014,Wn=1015,oi=1016,gl=1017,_l=1018,Hs=1020,Ed=35902,Td=1021,Ad=1022,Bn=1023,Cd=1024,Rd=1025,Ds=1026,Gs=1027,vl=1028,Ml=1029,Pd=1030,xl=1031,yl=1033,xo=33776,yo=33777,wo=33778,So=33779,Mc=35840,xc=35841,yc=35842,wc=35843,Sc=36196,bc=37492,Ec=37496,Tc=37808,Ac=37809,Cc=37810,Rc=37811,Pc=37812,Ic=37813,Lc=37814,Dc=37815,Uc=37816,Nc=37817,Fc=37818,Bc=37819,Oc=37820,zc=37821,bo=36492,kc=36494,Hc=36495,Id=36283,Gc=36284,Vc=36285,Wc=36286,kp=3200,Hp=3201,Ld=0,Gp=1,ei="",pn="srgb",qs="srgb-linear",Zo="linear",_e="srgb",os=7680,Ql=519,Vp=512,Wp=513,Xp=514,Dd=515,Yp=516,qp=517,$p=518,Zp=519,th=35044,yn=35048,eh="300 es",ii=2e3,Fo=2001;class $s{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;const n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;const s=this._listeners[t];if(s!==void 0){const r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;const n=this._listeners[t.type];if(n!==void 0){t.target=this;const s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}}const rn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],oa=Math.PI/180,Xc=180/Math.PI;function Ar(){const i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(rn[i&255]+rn[i>>8&255]+rn[i>>16&255]+rn[i>>24&255]+"-"+rn[t&255]+rn[t>>8&255]+"-"+rn[t>>16&15|64]+rn[t>>24&255]+"-"+rn[e&63|128]+rn[e>>8&255]+"-"+rn[e>>16&255]+rn[e>>24&255]+rn[n&255]+rn[n>>8&255]+rn[n>>16&255]+rn[n>>24&255]).toLowerCase()}function Je(i,t,e){return Math.max(t,Math.min(e,i))}function jp(i,t){return(i%t+t)%t}function aa(i,t,e){return(1-e)*i+e*t}function nr(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function fn(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}class Xt{constructor(t=0,e=0){Xt.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Je(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class ee{constructor(t,e,n,s,r,o,a,c,l){ee.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l)}set(t,e,n,s,r,o,a,c,l){const h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=c,h[6]=n,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],h=n[4],d=n[7],u=n[2],f=n[5],g=n[8],_=s[0],p=s[3],m=s[6],M=s[1],y=s[4],v=s[7],x=s[2],w=s[5],E=s[8];return r[0]=o*_+a*M+c*x,r[3]=o*p+a*y+c*w,r[6]=o*m+a*v+c*E,r[1]=l*_+h*M+d*x,r[4]=l*p+h*y+d*w,r[7]=l*m+h*v+d*E,r[2]=u*_+f*M+g*x,r[5]=u*p+f*y+g*w,r[8]=u*m+f*v+g*E,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8];return e*o*h-e*a*l-n*r*h+n*a*c+s*r*l-s*o*c}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],d=h*o-a*l,u=a*c-h*r,f=l*r-o*c,g=e*d+n*u+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/g;return t[0]=d*_,t[1]=(s*l-h*n)*_,t[2]=(a*n-s*o)*_,t[3]=u*_,t[4]=(h*e-s*c)*_,t[5]=(s*r-a*e)*_,t[6]=f*_,t[7]=(n*c-l*e)*_,t[8]=(o*e-n*r)*_,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){const c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+t,-s*l,s*c,-s*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(ca.makeScale(t,e)),this}rotate(t){return this.premultiply(ca.makeRotation(-t)),this}translate(t,e){return this.premultiply(ca.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const ca=new ee;function Ud(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Bo(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Kp(){const i=Bo("canvas");return i.style.display="block",i}const nh={};function fr(i){i in nh||(nh[i]=!0,console.warn(i))}function Jp(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function Qp(i){const t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function t0(i){const t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const ae={enabled:!0,workingColorSpace:qs,spaces:{},convert:function(i,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===_e&&(i.r=ai(i.r),i.g=ai(i.g),i.b=ai(i.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(i.applyMatrix3(this.spaces[t].toXYZ),i.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===_e&&(i.r=Us(i.r),i.g=Us(i.g),i.b=Us(i.b))),i},fromWorkingColorSpace:function(i,t){return this.convert(i,this.workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===ei?Zo:this.spaces[i].transfer},getLuminanceCoefficients:function(i,t=this.workingColorSpace){return i.fromArray(this.spaces[t].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,t,e){return i.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function ai(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Us(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}const ih=[.64,.33,.3,.6,.15,.06],sh=[.2126,.7152,.0722],rh=[.3127,.329],oh=new ee().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ah=new ee().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);ae.define({[qs]:{primaries:ih,whitePoint:rh,transfer:Zo,toXYZ:oh,fromXYZ:ah,luminanceCoefficients:sh,workingColorSpaceConfig:{unpackColorSpace:pn},outputColorSpaceConfig:{drawingBufferColorSpace:pn}},[pn]:{primaries:ih,whitePoint:rh,transfer:_e,toXYZ:oh,fromXYZ:ah,luminanceCoefficients:sh,outputColorSpaceConfig:{drawingBufferColorSpace:pn}}});let as;class e0{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{as===void 0&&(as=Bo("canvas")),as.width=t.width,as.height=t.height;const n=as.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=as}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=Bo("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=ai(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(ai(e[n]/255)*255):e[n]=ai(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let n0=0;class Nd{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:n0++}),this.uuid=Ar(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(la(s[o].image)):r.push(la(s[o]))}else r=la(s);n.url=r}return e||(t.images[this.uuid]=n),n}}function la(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?e0.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let i0=0;class ln extends $s{constructor(t=ln.DEFAULT_IMAGE,e=ln.DEFAULT_MAPPING,n=Vi,s=Vi,r=Vn,o=Wi,a=Bn,c=hi,l=ln.DEFAULT_ANISOTROPY,h=ei){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:i0++}),this.uuid=Ar(),this.name="",this.source=new Nd(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new Xt(0,0),this.repeat=new Xt(1,1),this.center=new Xt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ee,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==wd)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case yr:t.x=t.x-Math.floor(t.x);break;case Vi:t.x=t.x<0?0:1;break;case vc:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case yr:t.y=t.y-Math.floor(t.y);break;case Vi:t.y=t.y<0?0:1;break;case vc:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}ln.DEFAULT_IMAGE=null;ln.DEFAULT_MAPPING=wd;ln.DEFAULT_ANISOTROPY=1;class ve{constructor(t=0,e=0,n=0,s=1){ve.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r;const c=t.elements,l=c[0],h=c[4],d=c[8],u=c[1],f=c[5],g=c[9],_=c[2],p=c[6],m=c[10];if(Math.abs(h-u)<.01&&Math.abs(d-_)<.01&&Math.abs(g-p)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+_)<.1&&Math.abs(g+p)<.1&&Math.abs(l+f+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const y=(l+1)/2,v=(f+1)/2,x=(m+1)/2,w=(h+u)/4,E=(d+_)/4,T=(g+p)/4;return y>v&&y>x?y<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(y),s=w/n,r=E/n):v>x?v<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),n=w/s,r=T/s):x<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(x),n=E/r,s=T/r),this.set(n,s,r,e),this}let M=Math.sqrt((p-g)*(p-g)+(d-_)*(d-_)+(u-h)*(u-h));return Math.abs(M)<.001&&(M=1),this.x=(p-g)/M,this.y=(d-_)/M,this.z=(u-h)/M,this.w=Math.acos((l+f+m-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class s0 extends $s{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new ve(0,0,t,e),this.scissorTest=!1,this.viewport=new ve(0,0,t,e);const s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Vn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const r=new ln(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];const o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,s=t.textures.length;n<s;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;const e=Object.assign({},t.texture.image);return this.texture.source=new Nd(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class On extends s0{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class Fd extends ln{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Sn,this.minFilter=Sn,this.wrapR=Vi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class r0 extends ln{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Sn,this.minFilter=Sn,this.wrapR=Vi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class wn{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let c=n[s+0],l=n[s+1],h=n[s+2],d=n[s+3];const u=r[o+0],f=r[o+1],g=r[o+2],_=r[o+3];if(a===0){t[e+0]=c,t[e+1]=l,t[e+2]=h,t[e+3]=d;return}if(a===1){t[e+0]=u,t[e+1]=f,t[e+2]=g,t[e+3]=_;return}if(d!==_||c!==u||l!==f||h!==g){let p=1-a;const m=c*u+l*f+h*g+d*_,M=m>=0?1:-1,y=1-m*m;if(y>Number.EPSILON){const x=Math.sqrt(y),w=Math.atan2(x,m*M);p=Math.sin(p*w)/x,a=Math.sin(a*w)/x}const v=a*M;if(c=c*p+u*v,l=l*p+f*v,h=h*p+g*v,d=d*p+_*v,p===1-a){const x=1/Math.sqrt(c*c+l*l+h*h+d*d);c*=x,l*=x,h*=x,d*=x}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,s,r,o){const a=n[s],c=n[s+1],l=n[s+2],h=n[s+3],d=r[o],u=r[o+1],f=r[o+2],g=r[o+3];return t[e]=a*g+h*d+c*f-l*u,t[e+1]=c*g+h*u+l*d-a*f,t[e+2]=l*g+h*f+a*u-c*d,t[e+3]=h*g-a*d-c*u-l*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(s/2),d=a(r/2),u=c(n/2),f=c(s/2),g=c(r/2);switch(o){case"XYZ":this._x=u*h*d+l*f*g,this._y=l*f*d-u*h*g,this._z=l*h*g+u*f*d,this._w=l*h*d-u*f*g;break;case"YXZ":this._x=u*h*d+l*f*g,this._y=l*f*d-u*h*g,this._z=l*h*g-u*f*d,this._w=l*h*d+u*f*g;break;case"ZXY":this._x=u*h*d-l*f*g,this._y=l*f*d+u*h*g,this._z=l*h*g+u*f*d,this._w=l*h*d-u*f*g;break;case"ZYX":this._x=u*h*d-l*f*g,this._y=l*f*d+u*h*g,this._z=l*h*g-u*f*d,this._w=l*h*d+u*f*g;break;case"YZX":this._x=u*h*d+l*f*g,this._y=l*f*d+u*h*g,this._z=l*h*g-u*f*d,this._w=l*h*d-u*f*g;break;case"XZY":this._x=u*h*d-l*f*g,this._y=l*f*d-u*h*g,this._z=l*h*g+u*f*d,this._w=l*h*d+u*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],c=e[9],l=e[2],h=e[6],d=e[10],u=n+a+d;if(u>0){const f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(h-c)*f,this._y=(r-l)*f,this._z=(o-s)*f}else if(n>a&&n>d){const f=2*Math.sqrt(1+n-a-d);this._w=(h-c)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+l)/f}else if(a>d){const f=2*Math.sqrt(1+a-n-d);this._w=(r-l)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(c+h)/f}else{const f=2*Math.sqrt(1+d-n-a);this._w=(o-s)/f,this._x=(r+l)/f,this._y=(c+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Je(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,c=e._y,l=e._z,h=e._w;return this._x=n*h+o*a+s*l-r*c,this._y=s*h+o*c+r*a-n*l,this._z=r*h+o*l+n*c-s*a,this._w=o*h-n*a-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,s=this._y,r=this._z,o=this._w;let a=o*t._w+n*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;const c=1-a*a;if(c<=Number.EPSILON){const f=1-e;return this._w=f*o+e*this._w,this._x=f*n+e*this._x,this._y=f*s+e*this._y,this._z=f*r+e*this._z,this.normalize(),this}const l=Math.sqrt(c),h=Math.atan2(l,a),d=Math.sin((1-e)*h)/l,u=Math.sin(e*h)/l;return this._w=o*d+this._w*u,this._x=n*d+this._x*u,this._y=s*d+this._y*u,this._z=r*d+this._z*u,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class L{constructor(t=0,e=0,n=0){L.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(ch.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(ch.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){const e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*s-a*n),h=2*(a*e-r*s),d=2*(r*n-o*e);return this.x=e+c*l+o*d-a*h,this.y=n+c*h+a*l-r*d,this.z=s+c*d+r*h-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return ha.copy(this).projectOnVector(t),this.sub(ha)}reflect(t){return this.sub(ha.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Je(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const ha=new L,ch=new wn;class is{constructor(t=new L(1/0,1/0,1/0),e=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Dn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Dn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=Dn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Dn):Dn.fromBufferAttribute(r,o),Dn.applyMatrix4(t.matrixWorld),this.expandByPoint(Dn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Ur.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ur.copy(n.boundingBox)),Ur.applyMatrix4(t.matrixWorld),this.union(Ur)}const s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Dn),Dn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(ir),Nr.subVectors(this.max,ir),cs.subVectors(t.a,ir),ls.subVectors(t.b,ir),hs.subVectors(t.c,ir),mi.subVectors(ls,cs),gi.subVectors(hs,ls),Pi.subVectors(cs,hs);let e=[0,-mi.z,mi.y,0,-gi.z,gi.y,0,-Pi.z,Pi.y,mi.z,0,-mi.x,gi.z,0,-gi.x,Pi.z,0,-Pi.x,-mi.y,mi.x,0,-gi.y,gi.x,0,-Pi.y,Pi.x,0];return!ua(e,cs,ls,hs,Nr)||(e=[1,0,0,0,1,0,0,0,1],!ua(e,cs,ls,hs,Nr))?!1:(Fr.crossVectors(mi,gi),e=[Fr.x,Fr.y,Fr.z],ua(e,cs,ls,hs,Nr))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Dn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Dn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Zn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Zn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Zn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Zn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Zn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Zn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Zn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Zn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Zn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const Zn=[new L,new L,new L,new L,new L,new L,new L,new L],Dn=new L,Ur=new is,cs=new L,ls=new L,hs=new L,mi=new L,gi=new L,Pi=new L,ir=new L,Nr=new L,Fr=new L,Ii=new L;function ua(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Ii.fromArray(i,r);const a=s.x*Math.abs(Ii.x)+s.y*Math.abs(Ii.y)+s.z*Math.abs(Ii.z),c=t.dot(Ii),l=e.dot(Ii),h=n.dot(Ii);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}const o0=new is,sr=new L,da=new L;class Zs{constructor(t=new L,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):o0.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;sr.subVectors(t,this.center);const e=sr.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(sr,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(da.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(sr.copy(t.center).add(da)),this.expandByPoint(sr.copy(t.center).sub(da))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const jn=new L,fa=new L,Br=new L,_i=new L,pa=new L,Or=new L,ma=new L;class Bd{constructor(t=new L,e=new L(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,jn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=jn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(jn.copy(this.origin).addScaledVector(this.direction,e),jn.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){fa.copy(t).add(e).multiplyScalar(.5),Br.copy(e).sub(t).normalize(),_i.copy(this.origin).sub(fa);const r=t.distanceTo(e)*.5,o=-this.direction.dot(Br),a=_i.dot(this.direction),c=-_i.dot(Br),l=_i.lengthSq(),h=Math.abs(1-o*o);let d,u,f,g;if(h>0)if(d=o*c-a,u=o*a-c,g=r*h,d>=0)if(u>=-g)if(u<=g){const _=1/h;d*=_,u*=_,f=d*(d+o*u+2*a)+u*(o*d+u+2*c)+l}else u=r,d=Math.max(0,-(o*u+a)),f=-d*d+u*(u+2*c)+l;else u=-r,d=Math.max(0,-(o*u+a)),f=-d*d+u*(u+2*c)+l;else u<=-g?(d=Math.max(0,-(-o*r+a)),u=d>0?-r:Math.min(Math.max(-r,-c),r),f=-d*d+u*(u+2*c)+l):u<=g?(d=0,u=Math.min(Math.max(-r,-c),r),f=u*(u+2*c)+l):(d=Math.max(0,-(o*r+a)),u=d>0?r:Math.min(Math.max(-r,-c),r),f=-d*d+u*(u+2*c)+l);else u=o>0?-r:r,d=Math.max(0,-(o*u+a)),f=-d*d+u*(u+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(fa).addScaledVector(Br,u),f}intersectSphere(t,e){jn.subVectors(t.center,this.origin);const n=jn.dot(this.direction),s=jn.dot(jn)-n*n,r=t.radius*t.radius;if(s>r)return null;const o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,c;const l=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return l>=0?(n=(t.min.x-u.x)*l,s=(t.max.x-u.x)*l):(n=(t.max.x-u.x)*l,s=(t.min.x-u.x)*l),h>=0?(r=(t.min.y-u.y)*h,o=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,o=(t.min.y-u.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),d>=0?(a=(t.min.z-u.z)*d,c=(t.max.z-u.z)*d):(a=(t.max.z-u.z)*d,c=(t.min.z-u.z)*d),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,jn)!==null}intersectTriangle(t,e,n,s,r){pa.subVectors(e,t),Or.subVectors(n,t),ma.crossVectors(pa,Or);let o=this.direction.dot(ma),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;_i.subVectors(this.origin,t);const c=a*this.direction.dot(Or.crossVectors(_i,Or));if(c<0)return null;const l=a*this.direction.dot(pa.cross(_i));if(l<0||c+l>o)return null;const h=-a*_i.dot(ma);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class re{constructor(t,e,n,s,r,o,a,c,l,h,d,u,f,g,_,p){re.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l,h,d,u,f,g,_,p)}set(t,e,n,s,r,o,a,c,l,h,d,u,f,g,_,p){const m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=s,m[1]=r,m[5]=o,m[9]=a,m[13]=c,m[2]=l,m[6]=h,m[10]=d,m[14]=u,m[3]=f,m[7]=g,m[11]=_,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new re().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,s=1/us.setFromMatrixColumn(t,0).length(),r=1/us.setFromMatrixColumn(t,1).length(),o=1/us.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){const u=o*h,f=o*d,g=a*h,_=a*d;e[0]=c*h,e[4]=-c*d,e[8]=l,e[1]=f+g*l,e[5]=u-_*l,e[9]=-a*c,e[2]=_-u*l,e[6]=g+f*l,e[10]=o*c}else if(t.order==="YXZ"){const u=c*h,f=c*d,g=l*h,_=l*d;e[0]=u+_*a,e[4]=g*a-f,e[8]=o*l,e[1]=o*d,e[5]=o*h,e[9]=-a,e[2]=f*a-g,e[6]=_+u*a,e[10]=o*c}else if(t.order==="ZXY"){const u=c*h,f=c*d,g=l*h,_=l*d;e[0]=u-_*a,e[4]=-o*d,e[8]=g+f*a,e[1]=f+g*a,e[5]=o*h,e[9]=_-u*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){const u=o*h,f=o*d,g=a*h,_=a*d;e[0]=c*h,e[4]=g*l-f,e[8]=u*l+_,e[1]=c*d,e[5]=_*l+u,e[9]=f*l-g,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){const u=o*c,f=o*l,g=a*c,_=a*l;e[0]=c*h,e[4]=_-u*d,e[8]=g*d+f,e[1]=d,e[5]=o*h,e[9]=-a*h,e[2]=-l*h,e[6]=f*d+g,e[10]=u-_*d}else if(t.order==="XZY"){const u=o*c,f=o*l,g=a*c,_=a*l;e[0]=c*h,e[4]=-d,e[8]=l*h,e[1]=u*d+_,e[5]=o*h,e[9]=f*d-g,e[2]=g*d-f,e[6]=a*h,e[10]=_*d+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(a0,t,c0)}lookAt(t,e,n){const s=this.elements;return _n.subVectors(t,e),_n.lengthSq()===0&&(_n.z=1),_n.normalize(),vi.crossVectors(n,_n),vi.lengthSq()===0&&(Math.abs(n.z)===1?_n.x+=1e-4:_n.z+=1e-4,_n.normalize(),vi.crossVectors(n,_n)),vi.normalize(),zr.crossVectors(_n,vi),s[0]=vi.x,s[4]=zr.x,s[8]=_n.x,s[1]=vi.y,s[5]=zr.y,s[9]=_n.y,s[2]=vi.z,s[6]=zr.z,s[10]=_n.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],h=n[1],d=n[5],u=n[9],f=n[13],g=n[2],_=n[6],p=n[10],m=n[14],M=n[3],y=n[7],v=n[11],x=n[15],w=s[0],E=s[4],T=s[8],S=s[12],b=s[1],C=s[5],D=s[9],N=s[13],B=s[2],Y=s[6],z=s[10],P=s[14],F=s[3],j=s[7],tt=s[11],pt=s[15];return r[0]=o*w+a*b+c*B+l*F,r[4]=o*E+a*C+c*Y+l*j,r[8]=o*T+a*D+c*z+l*tt,r[12]=o*S+a*N+c*P+l*pt,r[1]=h*w+d*b+u*B+f*F,r[5]=h*E+d*C+u*Y+f*j,r[9]=h*T+d*D+u*z+f*tt,r[13]=h*S+d*N+u*P+f*pt,r[2]=g*w+_*b+p*B+m*F,r[6]=g*E+_*C+p*Y+m*j,r[10]=g*T+_*D+p*z+m*tt,r[14]=g*S+_*N+p*P+m*pt,r[3]=M*w+y*b+v*B+x*F,r[7]=M*E+y*C+v*Y+x*j,r[11]=M*T+y*D+v*z+x*tt,r[15]=M*S+y*N+v*P+x*pt,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],c=t[9],l=t[13],h=t[2],d=t[6],u=t[10],f=t[14],g=t[3],_=t[7],p=t[11],m=t[15];return g*(+r*c*d-s*l*d-r*a*u+n*l*u+s*a*f-n*c*f)+_*(+e*c*f-e*l*u+r*o*u-s*o*f+s*l*h-r*c*h)+p*(+e*l*d-e*a*f-r*o*d+n*o*f+r*a*h-n*l*h)+m*(-s*a*h-e*c*d+e*a*u+s*o*d-n*o*u+n*c*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],d=t[9],u=t[10],f=t[11],g=t[12],_=t[13],p=t[14],m=t[15],M=d*p*l-_*u*l+_*c*f-a*p*f-d*c*m+a*u*m,y=g*u*l-h*p*l-g*c*f+o*p*f+h*c*m-o*u*m,v=h*_*l-g*d*l+g*a*f-o*_*f-h*a*m+o*d*m,x=g*d*c-h*_*c-g*a*u+o*_*u+h*a*p-o*d*p,w=e*M+n*y+s*v+r*x;if(w===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const E=1/w;return t[0]=M*E,t[1]=(_*u*r-d*p*r-_*s*f+n*p*f+d*s*m-n*u*m)*E,t[2]=(a*p*r-_*c*r+_*s*l-n*p*l-a*s*m+n*c*m)*E,t[3]=(d*c*r-a*u*r-d*s*l+n*u*l+a*s*f-n*c*f)*E,t[4]=y*E,t[5]=(h*p*r-g*u*r+g*s*f-e*p*f-h*s*m+e*u*m)*E,t[6]=(g*c*r-o*p*r-g*s*l+e*p*l+o*s*m-e*c*m)*E,t[7]=(o*u*r-h*c*r+h*s*l-e*u*l-o*s*f+e*c*f)*E,t[8]=v*E,t[9]=(g*d*r-h*_*r-g*n*f+e*_*f+h*n*m-e*d*m)*E,t[10]=(o*_*r-g*a*r+g*n*l-e*_*l-o*n*m+e*a*m)*E,t[11]=(h*a*r-o*d*r-h*n*l+e*d*l+o*n*f-e*a*f)*E,t[12]=x*E,t[13]=(h*_*s-g*d*s+g*n*u-e*_*u-h*n*p+e*d*p)*E,t[14]=(g*a*s-o*_*s-g*n*c+e*_*c+o*n*p-e*a*p)*E,t[15]=(o*d*s-h*a*s+h*n*c-e*d*c-o*n*u+e*a*u)*E,this}scale(t){const e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,c=t.z,l=r*o,h=r*a;return this.set(l*o+n,l*a-s*c,l*c+s*a,0,l*a+s*c,h*a+n,h*c-s*o,0,l*c-s*a,h*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){const s=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,l=r+r,h=o+o,d=a+a,u=r*l,f=r*h,g=r*d,_=o*h,p=o*d,m=a*d,M=c*l,y=c*h,v=c*d,x=n.x,w=n.y,E=n.z;return s[0]=(1-(_+m))*x,s[1]=(f+v)*x,s[2]=(g-y)*x,s[3]=0,s[4]=(f-v)*w,s[5]=(1-(u+m))*w,s[6]=(p+M)*w,s[7]=0,s[8]=(g+y)*E,s[9]=(p-M)*E,s[10]=(1-(u+_))*E,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){const s=this.elements;let r=us.set(s[0],s[1],s[2]).length();const o=us.set(s[4],s[5],s[6]).length(),a=us.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],Un.copy(this);const l=1/r,h=1/o,d=1/a;return Un.elements[0]*=l,Un.elements[1]*=l,Un.elements[2]*=l,Un.elements[4]*=h,Un.elements[5]*=h,Un.elements[6]*=h,Un.elements[8]*=d,Un.elements[9]*=d,Un.elements[10]*=d,e.setFromRotationMatrix(Un),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,s,r,o,a=ii){const c=this.elements,l=2*r/(e-t),h=2*r/(n-s),d=(e+t)/(e-t),u=(n+s)/(n-s);let f,g;if(a===ii)f=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===Fo)f=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=h,c[9]=u,c[13]=0,c[2]=0,c[6]=0,c[10]=f,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=ii){const c=this.elements,l=1/(e-t),h=1/(n-s),d=1/(o-r),u=(e+t)*l,f=(n+s)*h;let g,_;if(a===ii)g=(o+r)*d,_=-2*d;else if(a===Fo)g=r*d,_=-1*d;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-u,c[1]=0,c[5]=2*h,c[9]=0,c[13]=-f,c[2]=0,c[6]=0,c[10]=_,c[14]=-g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const us=new L,Un=new re,a0=new L(0,0,0),c0=new L(1,1,1),vi=new L,zr=new L,_n=new L,lh=new re,hh=new wn;class En{constructor(t=0,e=0,n=0,s=En.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const s=t.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],h=s[9],d=s[2],u=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(Je(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(u,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Je(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(Je(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Je(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(Je(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-Je(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return lh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(lh,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return hh.setFromEuler(this),this.setFromQuaternion(hh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}En.DEFAULT_ORDER="XYZ";class Od{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let l0=0;const uh=new L,ds=new wn,Kn=new re,kr=new L,rr=new L,h0=new L,u0=new wn,dh=new L(1,0,0),fh=new L(0,1,0),ph=new L(0,0,1),mh={type:"added"},d0={type:"removed"},fs={type:"childadded",child:null},ga={type:"childremoved",child:null};class He extends $s{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:l0++}),this.uuid=Ar(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=He.DEFAULT_UP.clone();const t=new L,e=new En,n=new wn,s=new L(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new re},normalMatrix:{value:new ee}}),this.matrix=new re,this.matrixWorld=new re,this.matrixAutoUpdate=He.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=He.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Od,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ds.setFromAxisAngle(t,e),this.quaternion.multiply(ds),this}rotateOnWorldAxis(t,e){return ds.setFromAxisAngle(t,e),this.quaternion.premultiply(ds),this}rotateX(t){return this.rotateOnAxis(dh,t)}rotateY(t){return this.rotateOnAxis(fh,t)}rotateZ(t){return this.rotateOnAxis(ph,t)}translateOnAxis(t,e){return uh.copy(t).applyQuaternion(this.quaternion),this.position.add(uh.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(dh,t)}translateY(t){return this.translateOnAxis(fh,t)}translateZ(t){return this.translateOnAxis(ph,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Kn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?kr.copy(t):kr.set(t,e,n);const s=this.parent;this.updateWorldMatrix(!0,!1),rr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Kn.lookAt(rr,kr,this.up):Kn.lookAt(kr,rr,this.up),this.quaternion.setFromRotationMatrix(Kn),s&&(Kn.extractRotation(s.matrixWorld),ds.setFromRotationMatrix(Kn),this.quaternion.premultiply(ds.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(mh),fs.child=t,this.dispatchEvent(fs),fs.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(d0),ga.child=t,this.dispatchEvent(ga),ga.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Kn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Kn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Kn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(mh),fs.child=t,this.dispatchEvent(fs),fs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){const o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(rr,t,h0),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(rr,u0,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){const d=c[l];r(t.shapes,d)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(t.materials,this.material[c]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){const c=this.animations[a];s.animations.push(r(t.animations,c))}}if(e){const a=o(t.geometries),c=o(t.materials),l=o(t.textures),h=o(t.images),d=o(t.shapes),u=o(t.skeletons),f=o(t.animations),g=o(t.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),u.length>0&&(n.skeletons=u),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){const c=[];for(const l in a){const h=a[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const s=t.children[n];this.add(s.clone())}return this}}He.DEFAULT_UP=new L(0,1,0);He.DEFAULT_MATRIX_AUTO_UPDATE=!0;He.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Nn=new L,Jn=new L,_a=new L,Qn=new L,ps=new L,ms=new L,gh=new L,va=new L,Ma=new L,xa=new L,ya=new ve,wa=new ve,Sa=new ve;class Fn{constructor(t=new L,e=new L,n=new L){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Nn.subVectors(t,e),s.cross(Nn);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Nn.subVectors(s,e),Jn.subVectors(n,e),_a.subVectors(t,e);const o=Nn.dot(Nn),a=Nn.dot(Jn),c=Nn.dot(_a),l=Jn.dot(Jn),h=Jn.dot(_a),d=o*l-a*a;if(d===0)return r.set(0,0,0),null;const u=1/d,f=(l*c-a*h)*u,g=(o*h-a*c)*u;return r.set(1-f-g,g,f)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Qn)===null?!1:Qn.x>=0&&Qn.y>=0&&Qn.x+Qn.y<=1}static getInterpolation(t,e,n,s,r,o,a,c){return this.getBarycoord(t,e,n,s,Qn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Qn.x),c.addScaledVector(o,Qn.y),c.addScaledVector(a,Qn.z),c)}static getInterpolatedAttribute(t,e,n,s,r,o){return ya.setScalar(0),wa.setScalar(0),Sa.setScalar(0),ya.fromBufferAttribute(t,e),wa.fromBufferAttribute(t,n),Sa.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(ya,r.x),o.addScaledVector(wa,r.y),o.addScaledVector(Sa,r.z),o}static isFrontFacing(t,e,n,s){return Nn.subVectors(n,e),Jn.subVectors(t,e),Nn.cross(Jn).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Nn.subVectors(this.c,this.b),Jn.subVectors(this.a,this.b),Nn.cross(Jn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return Fn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return Fn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return Fn.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return Fn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Fn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,s=this.b,r=this.c;let o,a;ps.subVectors(s,n),ms.subVectors(r,n),va.subVectors(t,n);const c=ps.dot(va),l=ms.dot(va);if(c<=0&&l<=0)return e.copy(n);Ma.subVectors(t,s);const h=ps.dot(Ma),d=ms.dot(Ma);if(h>=0&&d<=h)return e.copy(s);const u=c*d-h*l;if(u<=0&&c>=0&&h<=0)return o=c/(c-h),e.copy(n).addScaledVector(ps,o);xa.subVectors(t,r);const f=ps.dot(xa),g=ms.dot(xa);if(g>=0&&f<=g)return e.copy(r);const _=f*l-c*g;if(_<=0&&l>=0&&g<=0)return a=l/(l-g),e.copy(n).addScaledVector(ms,a);const p=h*g-f*d;if(p<=0&&d-h>=0&&f-g>=0)return gh.subVectors(r,s),a=(d-h)/(d-h+(f-g)),e.copy(s).addScaledVector(gh,a);const m=1/(p+_+u);return o=_*m,a=u*m,e.copy(n).addScaledVector(ps,o).addScaledVector(ms,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const zd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Mi={h:0,s:0,l:0},Hr={h:0,s:0,l:0};function ba(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}class k{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=pn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ae.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=ae.workingColorSpace){return this.r=t,this.g=e,this.b=n,ae.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=ae.workingColorSpace){if(t=jp(t,1),e=Je(e,0,1),n=Je(n,0,1),e===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=ba(o,r,t+1/3),this.g=ba(o,r,t),this.b=ba(o,r,t-1/3)}return ae.toWorkingColorSpace(this,s),this}setStyle(t,e=pn){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=pn){const n=zd[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ai(t.r),this.g=ai(t.g),this.b=ai(t.b),this}copyLinearToSRGB(t){return this.r=Us(t.r),this.g=Us(t.g),this.b=Us(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=pn){return ae.fromWorkingColorSpace(on.copy(this),t),Math.round(Je(on.r*255,0,255))*65536+Math.round(Je(on.g*255,0,255))*256+Math.round(Je(on.b*255,0,255))}getHexString(t=pn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ae.workingColorSpace){ae.fromWorkingColorSpace(on.copy(this),e);const n=on.r,s=on.g,r=on.b,o=Math.max(n,s,r),a=Math.min(n,s,r);let c,l;const h=(a+o)/2;if(a===o)c=0,l=0;else{const d=o-a;switch(l=h<=.5?d/(o+a):d/(2-o-a),o){case n:c=(s-r)/d+(s<r?6:0);break;case s:c=(r-n)/d+2;break;case r:c=(n-s)/d+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=ae.workingColorSpace){return ae.fromWorkingColorSpace(on.copy(this),e),t.r=on.r,t.g=on.g,t.b=on.b,t}getStyle(t=pn){ae.fromWorkingColorSpace(on.copy(this),t);const e=on.r,n=on.g,s=on.b;return t!==pn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Mi),this.setHSL(Mi.h+t,Mi.s+e,Mi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Mi),t.getHSL(Hr);const n=aa(Mi.h,Hr.h,e),s=aa(Mi.s,Hr.s,e),r=aa(Mi.l,Hr.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const on=new k;k.NAMES=zd;let f0=0;class js extends $s{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:f0++}),this.uuid=Ar(),this.name="",this.blending=Ls,this.side=Ti,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ac,this.blendDst=cc,this.blendEquation=zi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new k(0,0,0),this.blendAlpha=0,this.depthFunc=Os,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Ql,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=os,this.stencilZFail=os,this.stencilZPass=os,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Ls&&(n.blending=this.blending),this.side!==Ti&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==ac&&(n.blendSrc=this.blendSrc),this.blendDst!==cc&&(n.blendDst=this.blendDst),this.blendEquation!==zi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Os&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Ql&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==os&&(n.stencilFail=this.stencilFail),this.stencilZFail!==os&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==os&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const o=[];for(const a in r){const c=r[a];delete c.metadata,o.push(c)}return o}if(e){const r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class Ce extends js{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new k(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new En,this.combine=gd,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Ne=new L,Gr=new Xt;class Pe{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=th,this.updateRanges=[],this.gpuType=Wn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Gr.fromBufferAttribute(this,e),Gr.applyMatrix3(t),this.setXY(e,Gr.x,Gr.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ne.fromBufferAttribute(this,e),Ne.applyMatrix3(t),this.setXYZ(e,Ne.x,Ne.y,Ne.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ne.fromBufferAttribute(this,e),Ne.applyMatrix4(t),this.setXYZ(e,Ne.x,Ne.y,Ne.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ne.fromBufferAttribute(this,e),Ne.applyNormalMatrix(t),this.setXYZ(e,Ne.x,Ne.y,Ne.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ne.fromBufferAttribute(this,e),Ne.transformDirection(t),this.setXYZ(e,Ne.x,Ne.y,Ne.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=nr(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=fn(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=nr(e,this.array)),e}setX(t,e){return this.normalized&&(e=fn(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=nr(e,this.array)),e}setY(t,e){return this.normalized&&(e=fn(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=nr(e,this.array)),e}setZ(t,e){return this.normalized&&(e=fn(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=nr(e,this.array)),e}setW(t,e){return this.normalized&&(e=fn(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=fn(e,this.array),n=fn(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=fn(e,this.array),n=fn(n,this.array),s=fn(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=fn(e,this.array),n=fn(n,this.array),s=fn(s,this.array),r=fn(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==th&&(t.usage=this.usage),t}}class kd extends Pe{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class Hd extends Pe{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class ne extends Pe{constructor(t,e,n){super(new Float32Array(t),e,n)}}let p0=0;const An=new re,Ea=new He,gs=new L,vn=new is,or=new is,Xe=new L;class Le extends $s{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:p0++}),this.uuid=Ar(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Ud(t)?Hd:kd)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new ee().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return An.makeRotationFromQuaternion(t),this.applyMatrix4(An),this}rotateX(t){return An.makeRotationX(t),this.applyMatrix4(An),this}rotateY(t){return An.makeRotationY(t),this.applyMatrix4(An),this}rotateZ(t){return An.makeRotationZ(t),this.applyMatrix4(An),this}translate(t,e,n){return An.makeTranslation(t,e,n),this.applyMatrix4(An),this}scale(t,e,n){return An.makeScale(t,e,n),this.applyMatrix4(An),this}lookAt(t){return Ea.lookAt(t),Ea.updateMatrix(),this.applyMatrix4(Ea.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(gs).negate(),this.translate(gs.x,gs.y,gs.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let s=0,r=t.length;s<r;s++){const o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new ne(n,3))}else{for(let n=0,s=e.count;n<s;n++){const r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new is);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){const r=e[n];vn.setFromBufferAttribute(r),this.morphTargetsRelative?(Xe.addVectors(this.boundingBox.min,vn.min),this.boundingBox.expandByPoint(Xe),Xe.addVectors(this.boundingBox.max,vn.max),this.boundingBox.expandByPoint(Xe)):(this.boundingBox.expandByPoint(vn.min),this.boundingBox.expandByPoint(vn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Zs);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new L,1/0);return}if(t){const n=this.boundingSphere.center;if(vn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){const a=e[r];or.setFromBufferAttribute(a),this.morphTargetsRelative?(Xe.addVectors(vn.min,or.min),vn.expandByPoint(Xe),Xe.addVectors(vn.max,or.max),vn.expandByPoint(Xe)):(vn.expandByPoint(or.min),vn.expandByPoint(or.max))}vn.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)Xe.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Xe));if(e)for(let r=0,o=e.length;r<o;r++){const a=e[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)Xe.fromBufferAttribute(a,l),c&&(gs.fromBufferAttribute(t,l),Xe.add(gs)),s=Math.max(s,n.distanceToSquared(Xe))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Pe(new Float32Array(4*n.count),4));const o=this.getAttribute("tangent"),a=[],c=[];for(let T=0;T<n.count;T++)a[T]=new L,c[T]=new L;const l=new L,h=new L,d=new L,u=new Xt,f=new Xt,g=new Xt,_=new L,p=new L;function m(T,S,b){l.fromBufferAttribute(n,T),h.fromBufferAttribute(n,S),d.fromBufferAttribute(n,b),u.fromBufferAttribute(r,T),f.fromBufferAttribute(r,S),g.fromBufferAttribute(r,b),h.sub(l),d.sub(l),f.sub(u),g.sub(u);const C=1/(f.x*g.y-g.x*f.y);isFinite(C)&&(_.copy(h).multiplyScalar(g.y).addScaledVector(d,-f.y).multiplyScalar(C),p.copy(d).multiplyScalar(f.x).addScaledVector(h,-g.x).multiplyScalar(C),a[T].add(_),a[S].add(_),a[b].add(_),c[T].add(p),c[S].add(p),c[b].add(p))}let M=this.groups;M.length===0&&(M=[{start:0,count:t.count}]);for(let T=0,S=M.length;T<S;++T){const b=M[T],C=b.start,D=b.count;for(let N=C,B=C+D;N<B;N+=3)m(t.getX(N+0),t.getX(N+1),t.getX(N+2))}const y=new L,v=new L,x=new L,w=new L;function E(T){x.fromBufferAttribute(s,T),w.copy(x);const S=a[T];y.copy(S),y.sub(x.multiplyScalar(x.dot(S))).normalize(),v.crossVectors(w,S);const C=v.dot(c[T])<0?-1:1;o.setXYZW(T,y.x,y.y,y.z,C)}for(let T=0,S=M.length;T<S;++T){const b=M[T],C=b.start,D=b.count;for(let N=C,B=C+D;N<B;N+=3)E(t.getX(N+0)),E(t.getX(N+1)),E(t.getX(N+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Pe(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,f=n.count;u<f;u++)n.setXYZ(u,0,0,0);const s=new L,r=new L,o=new L,a=new L,c=new L,l=new L,h=new L,d=new L;if(t)for(let u=0,f=t.count;u<f;u+=3){const g=t.getX(u+0),_=t.getX(u+1),p=t.getX(u+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,_),o.fromBufferAttribute(e,p),h.subVectors(o,r),d.subVectors(s,r),h.cross(d),a.fromBufferAttribute(n,g),c.fromBufferAttribute(n,_),l.fromBufferAttribute(n,p),a.add(h),c.add(h),l.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(_,c.x,c.y,c.z),n.setXYZ(p,l.x,l.y,l.z)}else for(let u=0,f=e.count;u<f;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),o.fromBufferAttribute(e,u+2),h.subVectors(o,r),d.subVectors(s,r),h.cross(d),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Xe.fromBufferAttribute(t,e),Xe.normalize(),t.setXYZ(e,Xe.x,Xe.y,Xe.z)}toNonIndexed(){function t(a,c){const l=a.array,h=a.itemSize,d=a.normalized,u=new l.constructor(c.length*h);let f=0,g=0;for(let _=0,p=c.length;_<p;_++){a.isInterleavedBufferAttribute?f=c[_]*a.data.stride+a.offset:f=c[_]*h;for(let m=0;m<h;m++)u[g++]=l[f++]}return new Pe(u,h,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new Le,n=this.index.array,s=this.attributes;for(const a in s){const c=s[a],l=t(c,n);e.setAttribute(a,l)}const r=this.morphAttributes;for(const a in r){const c=[],l=r[a];for(let h=0,d=l.length;h<d;h++){const u=l[h],f=t(u,n);c.push(f)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,c=o.length;a<c;a++){const l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const c in n){const l=n[c];t.data.attributes[c]=l.toJSON(t.data)}const s={};let r=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],h=[];for(let d=0,u=l.length;d<u;d++){const f=l[d];h.push(f.toJSON(t.data))}h.length>0&&(s[c]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone(e));const s=t.attributes;for(const l in s){const h=s[l];this.setAttribute(l,h.clone(e))}const r=t.morphAttributes;for(const l in r){const h=[],d=r[l];for(let u=0,f=d.length;u<f;u++)h.push(d[u].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;const o=t.groups;for(let l=0,h=o.length;l<h;l++){const d=o[l];this.addGroup(d.start,d.count,d.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const _h=new re,Li=new Bd,Vr=new Zs,vh=new L,Wr=new L,Xr=new L,Yr=new L,Ta=new L,qr=new L,Mh=new L,$r=new L;class Lt extends He{constructor(t=new Le,e=new Ce){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){const n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);const a=this.morphTargetInfluences;if(r&&a){qr.set(0,0,0);for(let c=0,l=r.length;c<l;c++){const h=a[c],d=r[c];h!==0&&(Ta.fromBufferAttribute(d,t),o?qr.addScaledVector(Ta,h):qr.addScaledVector(Ta.sub(e),h))}e.add(qr)}return e}raycast(t,e){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Vr.copy(n.boundingSphere),Vr.applyMatrix4(r),Li.copy(t.ray).recast(t.near),!(Vr.containsPoint(Li.origin)===!1&&(Li.intersectSphere(Vr,vh)===null||Li.origin.distanceToSquared(vh)>(t.far-t.near)**2))&&(_h.copy(r).invert(),Li.copy(t.ray).applyMatrix4(_h),!(n.boundingBox!==null&&Li.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Li)))}_computeIntersections(t,e,n){let s;const r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,u=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,_=u.length;g<_;g++){const p=u[g],m=o[p.materialIndex],M=Math.max(p.start,f.start),y=Math.min(a.count,Math.min(p.start+p.count,f.start+f.count));for(let v=M,x=y;v<x;v+=3){const w=a.getX(v),E=a.getX(v+1),T=a.getX(v+2);s=Zr(this,m,t,n,l,h,d,w,E,T),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{const g=Math.max(0,f.start),_=Math.min(a.count,f.start+f.count);for(let p=g,m=_;p<m;p+=3){const M=a.getX(p),y=a.getX(p+1),v=a.getX(p+2);s=Zr(this,o,t,n,l,h,d,M,y,v),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,_=u.length;g<_;g++){const p=u[g],m=o[p.materialIndex],M=Math.max(p.start,f.start),y=Math.min(c.count,Math.min(p.start+p.count,f.start+f.count));for(let v=M,x=y;v<x;v+=3){const w=v,E=v+1,T=v+2;s=Zr(this,m,t,n,l,h,d,w,E,T),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{const g=Math.max(0,f.start),_=Math.min(c.count,f.start+f.count);for(let p=g,m=_;p<m;p+=3){const M=p,y=p+1,v=p+2;s=Zr(this,o,t,n,l,h,d,M,y,v),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}}}function m0(i,t,e,n,s,r,o,a){let c;if(t.side===cn?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,t.side===Ti,a),c===null)return null;$r.copy(a),$r.applyMatrix4(i.matrixWorld);const l=e.ray.origin.distanceTo($r);return l<e.near||l>e.far?null:{distance:l,point:$r.clone(),object:i}}function Zr(i,t,e,n,s,r,o,a,c,l){i.getVertexPosition(a,Wr),i.getVertexPosition(c,Xr),i.getVertexPosition(l,Yr);const h=m0(i,t,e,n,Wr,Xr,Yr,Mh);if(h){const d=new L;Fn.getBarycoord(Mh,Wr,Xr,Yr,d),s&&(h.uv=Fn.getInterpolatedAttribute(s,a,c,l,d,new Xt)),r&&(h.uv1=Fn.getInterpolatedAttribute(r,a,c,l,d,new Xt)),o&&(h.normal=Fn.getInterpolatedAttribute(o,a,c,l,d,new L),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const u={a,b:c,c:l,normal:new L,materialIndex:0};Fn.getNormal(Wr,Xr,Yr,u.normal),h.face=u,h.barycoord=d}return h}class Zt extends Le{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};const a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);const c=[],l=[],h=[],d=[];let u=0,f=0;g("z","y","x",-1,-1,n,e,t,o,r,0),g("z","y","x",1,-1,n,e,-t,o,r,1),g("x","z","y",1,1,t,n,e,s,o,2),g("x","z","y",1,-1,t,n,-e,s,o,3),g("x","y","z",1,-1,t,e,n,s,r,4),g("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new ne(l,3)),this.setAttribute("normal",new ne(h,3)),this.setAttribute("uv",new ne(d,2));function g(_,p,m,M,y,v,x,w,E,T,S){const b=v/E,C=x/T,D=v/2,N=x/2,B=w/2,Y=E+1,z=T+1;let P=0,F=0;const j=new L;for(let tt=0;tt<z;tt++){const pt=tt*C-N;for(let mt=0;mt<Y;mt++){const ut=mt*b-D;j[_]=ut*M,j[p]=pt*y,j[m]=B,l.push(j.x,j.y,j.z),j[_]=0,j[p]=0,j[m]=w>0?1:-1,h.push(j.x,j.y,j.z),d.push(mt/E),d.push(1-tt/T),P+=1}}for(let tt=0;tt<T;tt++)for(let pt=0;pt<E;pt++){const mt=u+pt+Y*tt,ut=u+pt+Y*(tt+1),H=u+(pt+1)+Y*(tt+1),nt=u+(pt+1)+Y*tt;c.push(mt,ut,nt),c.push(ut,H,nt),F+=6}a.addGroup(f,F,S),f+=F,u+=P}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Zt(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function Vs(i){const t={};for(const e in i){t[e]={};for(const n in i[e]){const s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function hn(i){const t={};for(let e=0;e<i.length;e++){const n=Vs(i[e]);for(const s in n)t[s]=n[s]}return t}function g0(i){const t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Gd(i){const t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ae.workingColorSpace}const Sr={clone:Vs,merge:hn};var _0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,v0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class tn extends js{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=_0,this.fragmentShader=v0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Vs(t.uniforms),this.uniformsGroups=g0(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class Vd extends He{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new re,this.projectionMatrix=new re,this.projectionMatrixInverse=new re,this.coordinateSystem=ii}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const xi=new L,xh=new Xt,yh=new Xt;class xn extends Vd{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=Xc*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(oa*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Xc*2*Math.atan(Math.tan(oa*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){xi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(xi.x,xi.y).multiplyScalar(-t/xi.z),xi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(xi.x,xi.y).multiplyScalar(-t/xi.z)}getViewSize(t,e){return this.getViewBounds(t,xh,yh),e.subVectors(yh,xh)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(oa*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s;const o=this.view;if(this.view!==null&&this.view.enabled){const c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,e-=o.offsetY*n/l,s*=o.width/c,n*=o.height/l}const a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const _s=-90,vs=1;class M0 extends He{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new xn(_s,vs,t,e);s.layers=this.layers,this.add(s);const r=new xn(_s,vs,t,e);r.layers=this.layers,this.add(r);const o=new xn(_s,vs,t,e);o.layers=this.layers,this.add(o);const a=new xn(_s,vs,t,e);a.layers=this.layers,this.add(a);const c=new xn(_s,vs,t,e);c.layers=this.layers,this.add(c);const l=new xn(_s,vs,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,c]=e;for(const l of e)this.remove(l);if(t===ii)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===Fo)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,o,a,c,l,h]=this.children,d=t.getRenderTarget(),u=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,o),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,c),t.setRenderTarget(n,4,s),t.render(e,l),n.texture.generateMipmaps=_,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(d,u,f),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class Wd extends ln{constructor(t,e,n,s,r,o,a,c,l,h){t=t!==void 0?t:[],e=e!==void 0?e:zs,super(t,e,n,s,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class x0 extends On{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Wd(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:Vn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Zt(5,5,5),r=new tn({name:"CubemapFromEquirect",uniforms:Vs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:cn,blending:ri});r.uniforms.tEquirect.value=e;const o=new Lt(s,r),a=e.minFilter;return e.minFilter===Wi&&(e.minFilter=Vn),new M0(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,n,s){const r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}}const Aa=new L,y0=new L,w0=new ee;class Bi{constructor(t=new L(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const s=Aa.subVectors(n,e).cross(y0.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(Aa),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||w0.getNormalMatrix(t),s=this.coplanarPoint(Aa).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Di=new Zs,jr=new L;class wl{constructor(t=new Bi,e=new Bi,n=new Bi,s=new Bi,r=new Bi,o=new Bi){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=ii){const n=this.planes,s=t.elements,r=s[0],o=s[1],a=s[2],c=s[3],l=s[4],h=s[5],d=s[6],u=s[7],f=s[8],g=s[9],_=s[10],p=s[11],m=s[12],M=s[13],y=s[14],v=s[15];if(n[0].setComponents(c-r,u-l,p-f,v-m).normalize(),n[1].setComponents(c+r,u+l,p+f,v+m).normalize(),n[2].setComponents(c+o,u+h,p+g,v+M).normalize(),n[3].setComponents(c-o,u-h,p-g,v-M).normalize(),n[4].setComponents(c-a,u-d,p-_,v-y).normalize(),e===ii)n[5].setComponents(c+a,u+d,p+_,v+y).normalize();else if(e===Fo)n[5].setComponents(a,d,_,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Di.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Di.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Di)}intersectsSprite(t){return Di.center.set(0,0,0),Di.radius=.7071067811865476,Di.applyMatrix4(t.matrixWorld),this.intersectsSphere(Di)}intersectsSphere(t){const e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const s=e[n];if(jr.x=s.normal.x>0?t.max.x:t.min.x,jr.y=s.normal.y>0?t.max.y:t.min.y,jr.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(jr)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function Xd(){let i=null,t=!1,e=null,n=null;function s(r,o){e(r,o),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function S0(i){const t=new WeakMap;function e(a,c){const l=a.array,h=a.usage,d=l.byteLength,u=i.createBuffer();i.bindBuffer(c,u),i.bufferData(c,l,h),a.onUploadCallback();let f;if(l instanceof Float32Array)f=i.FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=i.SHORT;else if(l instanceof Uint32Array)f=i.UNSIGNED_INT;else if(l instanceof Int32Array)f=i.INT;else if(l instanceof Int8Array)f=i.BYTE;else if(l instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:u,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:d}}function n(a,c,l){const h=c.array,d=c.updateRanges;if(i.bindBuffer(l,a),d.length===0)i.bufferSubData(l,0,h);else{d.sort((f,g)=>f.start-g.start);let u=0;for(let f=1;f<d.length;f++){const g=d[u],_=d[f];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++u,d[u]=_)}d.length=u+1;for(let f=0,g=d.length;f<g;f++){const _=d[f];i.bufferSubData(l,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);const c=t.get(a);c&&(i.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}class mn extends Le{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};const r=t/2,o=e/2,a=Math.floor(n),c=Math.floor(s),l=a+1,h=c+1,d=t/a,u=e/c,f=[],g=[],_=[],p=[];for(let m=0;m<h;m++){const M=m*u-o;for(let y=0;y<l;y++){const v=y*d-r;g.push(v,-M,0),_.push(0,0,1),p.push(y/a),p.push(1-m/c)}}for(let m=0;m<c;m++)for(let M=0;M<a;M++){const y=M+l*m,v=M+l*(m+1),x=M+1+l*(m+1),w=M+1+l*m;f.push(y,v,w),f.push(v,x,w)}this.setIndex(f),this.setAttribute("position",new ne(g,3)),this.setAttribute("normal",new ne(_,3)),this.setAttribute("uv",new ne(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new mn(t.width,t.height,t.widthSegments,t.heightSegments)}}var b0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,E0=`#ifdef USE_ALPHAHASH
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
#endif`,T0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,A0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,C0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,R0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,P0=`#ifdef USE_AOMAP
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
#endif`,I0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,L0=`#ifdef USE_BATCHING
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
#endif`,D0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,U0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,N0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,F0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,B0=`#ifdef USE_IRIDESCENCE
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
#endif`,O0=`#ifdef USE_BUMPMAP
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
#endif`,z0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,k0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,H0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,G0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,V0=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,W0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,X0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Y0=`#if defined( USE_COLOR_ALPHA )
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
#endif`,q0=`#define PI 3.141592653589793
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
} // validated`,$0=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Z0=`vec3 transformedNormal = objectNormal;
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
#endif`,j0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,K0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,J0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Q0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,tm="gl_FragColor = linearToOutputTexel( gl_FragColor );",em=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,nm=`#ifdef USE_ENVMAP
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
#endif`,im=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,sm=`#ifdef USE_ENVMAP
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
#endif`,rm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,om=`#ifdef USE_ENVMAP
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
#endif`,am=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,cm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,lm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,hm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,um=`#ifdef USE_GRADIENTMAP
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
}`,dm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,fm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,pm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,mm=`uniform bool receiveShadow;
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
#endif`,gm=`#ifdef USE_ENVMAP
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
#endif`,_m=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,vm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Mm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,xm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,ym=`PhysicalMaterial material;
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
#endif`,wm=`struct PhysicalMaterial {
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
}`,Sm=`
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
#endif`,bm=`#if defined( RE_IndirectDiffuse )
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
#endif`,Em=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Tm=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Am=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Cm=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Rm=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Pm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Im=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Lm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Dm=`#if defined( USE_POINTS_UV )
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
#endif`,Um=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Nm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Fm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Bm=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Om=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,zm=`#ifdef USE_MORPHTARGETS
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
#endif`,km=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Hm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Gm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Vm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Wm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Xm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Ym=`#ifdef USE_NORMALMAP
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
#endif`,qm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,$m=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Zm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,jm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Km=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Jm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Qm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,tg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,eg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,ng=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,ig=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,sg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,rg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,og=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ag=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,cg=`float getShadowMask() {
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
}`,lg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,hg=`#ifdef USE_SKINNING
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
#endif`,ug=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,dg=`#ifdef USE_SKINNING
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
#endif`,fg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,pg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,mg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,gg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,_g=`#ifdef USE_TRANSMISSION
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
#endif`,vg=`#ifdef USE_TRANSMISSION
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
#endif`,Mg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,xg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,yg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,wg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Sg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,bg=`uniform sampler2D t2D;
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
}`,Eg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Tg=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Ag=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Cg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Rg=`#include <common>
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
}`,Pg=`#if DEPTH_PACKING == 3200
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
}`,Ig=`#define DISTANCE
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
}`,Lg=`#define DISTANCE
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
}`,Dg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Ug=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ng=`uniform float scale;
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
}`,Fg=`uniform vec3 diffuse;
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
}`,Bg=`#include <common>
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
}`,Og=`uniform vec3 diffuse;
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
}`,zg=`#define LAMBERT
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
}`,kg=`#define LAMBERT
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
}`,Hg=`#define MATCAP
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
}`,Gg=`#define MATCAP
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
}`,Vg=`#define NORMAL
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
}`,Wg=`#define NORMAL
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
}`,Xg=`#define PHONG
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
}`,Yg=`#define PHONG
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
}`,qg=`#define STANDARD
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
}`,$g=`#define STANDARD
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
}`,Zg=`#define TOON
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
}`,jg=`#define TOON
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
}`,Kg=`uniform float size;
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
}`,Jg=`uniform vec3 diffuse;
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
}`,Qg=`#include <common>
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
}`,t_=`uniform vec3 color;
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
}`,e_=`uniform float rotation;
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
}`,n_=`uniform vec3 diffuse;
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
}`,se={alphahash_fragment:b0,alphahash_pars_fragment:E0,alphamap_fragment:T0,alphamap_pars_fragment:A0,alphatest_fragment:C0,alphatest_pars_fragment:R0,aomap_fragment:P0,aomap_pars_fragment:I0,batching_pars_vertex:L0,batching_vertex:D0,begin_vertex:U0,beginnormal_vertex:N0,bsdfs:F0,iridescence_fragment:B0,bumpmap_pars_fragment:O0,clipping_planes_fragment:z0,clipping_planes_pars_fragment:k0,clipping_planes_pars_vertex:H0,clipping_planes_vertex:G0,color_fragment:V0,color_pars_fragment:W0,color_pars_vertex:X0,color_vertex:Y0,common:q0,cube_uv_reflection_fragment:$0,defaultnormal_vertex:Z0,displacementmap_pars_vertex:j0,displacementmap_vertex:K0,emissivemap_fragment:J0,emissivemap_pars_fragment:Q0,colorspace_fragment:tm,colorspace_pars_fragment:em,envmap_fragment:nm,envmap_common_pars_fragment:im,envmap_pars_fragment:sm,envmap_pars_vertex:rm,envmap_physical_pars_fragment:gm,envmap_vertex:om,fog_vertex:am,fog_pars_vertex:cm,fog_fragment:lm,fog_pars_fragment:hm,gradientmap_pars_fragment:um,lightmap_pars_fragment:dm,lights_lambert_fragment:fm,lights_lambert_pars_fragment:pm,lights_pars_begin:mm,lights_toon_fragment:_m,lights_toon_pars_fragment:vm,lights_phong_fragment:Mm,lights_phong_pars_fragment:xm,lights_physical_fragment:ym,lights_physical_pars_fragment:wm,lights_fragment_begin:Sm,lights_fragment_maps:bm,lights_fragment_end:Em,logdepthbuf_fragment:Tm,logdepthbuf_pars_fragment:Am,logdepthbuf_pars_vertex:Cm,logdepthbuf_vertex:Rm,map_fragment:Pm,map_pars_fragment:Im,map_particle_fragment:Lm,map_particle_pars_fragment:Dm,metalnessmap_fragment:Um,metalnessmap_pars_fragment:Nm,morphinstance_vertex:Fm,morphcolor_vertex:Bm,morphnormal_vertex:Om,morphtarget_pars_vertex:zm,morphtarget_vertex:km,normal_fragment_begin:Hm,normal_fragment_maps:Gm,normal_pars_fragment:Vm,normal_pars_vertex:Wm,normal_vertex:Xm,normalmap_pars_fragment:Ym,clearcoat_normal_fragment_begin:qm,clearcoat_normal_fragment_maps:$m,clearcoat_pars_fragment:Zm,iridescence_pars_fragment:jm,opaque_fragment:Km,packing:Jm,premultiplied_alpha_fragment:Qm,project_vertex:tg,dithering_fragment:eg,dithering_pars_fragment:ng,roughnessmap_fragment:ig,roughnessmap_pars_fragment:sg,shadowmap_pars_fragment:rg,shadowmap_pars_vertex:og,shadowmap_vertex:ag,shadowmask_pars_fragment:cg,skinbase_vertex:lg,skinning_pars_vertex:hg,skinning_vertex:ug,skinnormal_vertex:dg,specularmap_fragment:fg,specularmap_pars_fragment:pg,tonemapping_fragment:mg,tonemapping_pars_fragment:gg,transmission_fragment:_g,transmission_pars_fragment:vg,uv_pars_fragment:Mg,uv_pars_vertex:xg,uv_vertex:yg,worldpos_vertex:wg,background_vert:Sg,background_frag:bg,backgroundCube_vert:Eg,backgroundCube_frag:Tg,cube_vert:Ag,cube_frag:Cg,depth_vert:Rg,depth_frag:Pg,distanceRGBA_vert:Ig,distanceRGBA_frag:Lg,equirect_vert:Dg,equirect_frag:Ug,linedashed_vert:Ng,linedashed_frag:Fg,meshbasic_vert:Bg,meshbasic_frag:Og,meshlambert_vert:zg,meshlambert_frag:kg,meshmatcap_vert:Hg,meshmatcap_frag:Gg,meshnormal_vert:Vg,meshnormal_frag:Wg,meshphong_vert:Xg,meshphong_frag:Yg,meshphysical_vert:qg,meshphysical_frag:$g,meshtoon_vert:Zg,meshtoon_frag:jg,points_vert:Kg,points_frag:Jg,shadow_vert:Qg,shadow_frag:t_,sprite_vert:e_,sprite_frag:n_},bt={common:{diffuse:{value:new k(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ee},alphaMap:{value:null},alphaMapTransform:{value:new ee},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ee}},envmap:{envMap:{value:null},envMapRotation:{value:new ee},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ee}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ee}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ee},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ee},normalScale:{value:new Xt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ee},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ee}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ee}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ee}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new k(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new k(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ee},alphaTest:{value:0},uvTransform:{value:new ee}},sprite:{diffuse:{value:new k(16777215)},opacity:{value:1},center:{value:new Xt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ee},alphaMap:{value:null},alphaMapTransform:{value:new ee},alphaTest:{value:0}}},Gn={basic:{uniforms:hn([bt.common,bt.specularmap,bt.envmap,bt.aomap,bt.lightmap,bt.fog]),vertexShader:se.meshbasic_vert,fragmentShader:se.meshbasic_frag},lambert:{uniforms:hn([bt.common,bt.specularmap,bt.envmap,bt.aomap,bt.lightmap,bt.emissivemap,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.fog,bt.lights,{emissive:{value:new k(0)}}]),vertexShader:se.meshlambert_vert,fragmentShader:se.meshlambert_frag},phong:{uniforms:hn([bt.common,bt.specularmap,bt.envmap,bt.aomap,bt.lightmap,bt.emissivemap,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.fog,bt.lights,{emissive:{value:new k(0)},specular:{value:new k(1118481)},shininess:{value:30}}]),vertexShader:se.meshphong_vert,fragmentShader:se.meshphong_frag},standard:{uniforms:hn([bt.common,bt.envmap,bt.aomap,bt.lightmap,bt.emissivemap,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.roughnessmap,bt.metalnessmap,bt.fog,bt.lights,{emissive:{value:new k(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:se.meshphysical_vert,fragmentShader:se.meshphysical_frag},toon:{uniforms:hn([bt.common,bt.aomap,bt.lightmap,bt.emissivemap,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.gradientmap,bt.fog,bt.lights,{emissive:{value:new k(0)}}]),vertexShader:se.meshtoon_vert,fragmentShader:se.meshtoon_frag},matcap:{uniforms:hn([bt.common,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.fog,{matcap:{value:null}}]),vertexShader:se.meshmatcap_vert,fragmentShader:se.meshmatcap_frag},points:{uniforms:hn([bt.points,bt.fog]),vertexShader:se.points_vert,fragmentShader:se.points_frag},dashed:{uniforms:hn([bt.common,bt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:se.linedashed_vert,fragmentShader:se.linedashed_frag},depth:{uniforms:hn([bt.common,bt.displacementmap]),vertexShader:se.depth_vert,fragmentShader:se.depth_frag},normal:{uniforms:hn([bt.common,bt.bumpmap,bt.normalmap,bt.displacementmap,{opacity:{value:1}}]),vertexShader:se.meshnormal_vert,fragmentShader:se.meshnormal_frag},sprite:{uniforms:hn([bt.sprite,bt.fog]),vertexShader:se.sprite_vert,fragmentShader:se.sprite_frag},background:{uniforms:{uvTransform:{value:new ee},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:se.background_vert,fragmentShader:se.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ee}},vertexShader:se.backgroundCube_vert,fragmentShader:se.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:se.cube_vert,fragmentShader:se.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:se.equirect_vert,fragmentShader:se.equirect_frag},distanceRGBA:{uniforms:hn([bt.common,bt.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:se.distanceRGBA_vert,fragmentShader:se.distanceRGBA_frag},shadow:{uniforms:hn([bt.lights,bt.fog,{color:{value:new k(0)},opacity:{value:1}}]),vertexShader:se.shadow_vert,fragmentShader:se.shadow_frag}};Gn.physical={uniforms:hn([Gn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ee},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ee},clearcoatNormalScale:{value:new Xt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ee},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ee},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ee},sheen:{value:0},sheenColor:{value:new k(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ee},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ee},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ee},transmissionSamplerSize:{value:new Xt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ee},attenuationDistance:{value:0},attenuationColor:{value:new k(0)},specularColor:{value:new k(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ee},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ee},anisotropyVector:{value:new Xt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ee}}]),vertexShader:se.meshphysical_vert,fragmentShader:se.meshphysical_frag};const Kr={r:0,b:0,g:0},Ui=new En,i_=new re;function s_(i,t,e,n,s,r,o){const a=new k(0);let c=r===!0?0:1,l,h,d=null,u=0,f=null;function g(M){let y=M.isScene===!0?M.background:null;return y&&y.isTexture&&(y=(M.backgroundBlurriness>0?e:t).get(y)),y}function _(M){let y=!1;const v=g(M);v===null?m(a,c):v&&v.isColor&&(m(v,1),y=!0);const x=i.xr.getEnvironmentBlendMode();x==="additive"?n.buffers.color.setClear(0,0,0,1,o):x==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||y)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function p(M,y){const v=g(y);v&&(v.isCubeTexture||v.mapping===$o)?(h===void 0&&(h=new Lt(new Zt(1,1,1),new tn({name:"BackgroundCubeMaterial",uniforms:Vs(Gn.backgroundCube.uniforms),vertexShader:Gn.backgroundCube.vertexShader,fragmentShader:Gn.backgroundCube.fragmentShader,side:cn,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(x,w,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Ui.copy(y.backgroundRotation),Ui.x*=-1,Ui.y*=-1,Ui.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(Ui.y*=-1,Ui.z*=-1),h.material.uniforms.envMap.value=v,h.material.uniforms.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(i_.makeRotationFromEuler(Ui)),h.material.toneMapped=ae.getTransfer(v.colorSpace)!==_e,(d!==v||u!==v.version||f!==i.toneMapping)&&(h.material.needsUpdate=!0,d=v,u=v.version,f=i.toneMapping),h.layers.enableAll(),M.unshift(h,h.geometry,h.material,0,0,null)):v&&v.isTexture&&(l===void 0&&(l=new Lt(new mn(2,2),new tn({name:"BackgroundMaterial",uniforms:Vs(Gn.background.uniforms),vertexShader:Gn.background.vertexShader,fragmentShader:Gn.background.fragmentShader,side:Ti,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=v,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.toneMapped=ae.getTransfer(v.colorSpace)!==_e,v.matrixAutoUpdate===!0&&v.updateMatrix(),l.material.uniforms.uvTransform.value.copy(v.matrix),(d!==v||u!==v.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,d=v,u=v.version,f=i.toneMapping),l.layers.enableAll(),M.unshift(l,l.geometry,l.material,0,0,null))}function m(M,y){M.getRGB(Kr,Gd(i)),n.buffers.color.setClear(Kr.r,Kr.g,Kr.b,y,o)}return{getClearColor:function(){return a},setClearColor:function(M,y=1){a.set(M),c=y,m(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(M){c=M,m(a,c)},render:_,addToRenderList:p}}function r_(i,t){const e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null);let r=s,o=!1;function a(b,C,D,N,B){let Y=!1;const z=d(N,D,C);r!==z&&(r=z,l(r.object)),Y=f(b,N,D,B),Y&&g(b,N,D,B),B!==null&&t.update(B,i.ELEMENT_ARRAY_BUFFER),(Y||o)&&(o=!1,v(b,C,D,N),B!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(B).buffer))}function c(){return i.createVertexArray()}function l(b){return i.bindVertexArray(b)}function h(b){return i.deleteVertexArray(b)}function d(b,C,D){const N=D.wireframe===!0;let B=n[b.id];B===void 0&&(B={},n[b.id]=B);let Y=B[C.id];Y===void 0&&(Y={},B[C.id]=Y);let z=Y[N];return z===void 0&&(z=u(c()),Y[N]=z),z}function u(b){const C=[],D=[],N=[];for(let B=0;B<e;B++)C[B]=0,D[B]=0,N[B]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:D,attributeDivisors:N,object:b,attributes:{},index:null}}function f(b,C,D,N){const B=r.attributes,Y=C.attributes;let z=0;const P=D.getAttributes();for(const F in P)if(P[F].location>=0){const tt=B[F];let pt=Y[F];if(pt===void 0&&(F==="instanceMatrix"&&b.instanceMatrix&&(pt=b.instanceMatrix),F==="instanceColor"&&b.instanceColor&&(pt=b.instanceColor)),tt===void 0||tt.attribute!==pt||pt&&tt.data!==pt.data)return!0;z++}return r.attributesNum!==z||r.index!==N}function g(b,C,D,N){const B={},Y=C.attributes;let z=0;const P=D.getAttributes();for(const F in P)if(P[F].location>=0){let tt=Y[F];tt===void 0&&(F==="instanceMatrix"&&b.instanceMatrix&&(tt=b.instanceMatrix),F==="instanceColor"&&b.instanceColor&&(tt=b.instanceColor));const pt={};pt.attribute=tt,tt&&tt.data&&(pt.data=tt.data),B[F]=pt,z++}r.attributes=B,r.attributesNum=z,r.index=N}function _(){const b=r.newAttributes;for(let C=0,D=b.length;C<D;C++)b[C]=0}function p(b){m(b,0)}function m(b,C){const D=r.newAttributes,N=r.enabledAttributes,B=r.attributeDivisors;D[b]=1,N[b]===0&&(i.enableVertexAttribArray(b),N[b]=1),B[b]!==C&&(i.vertexAttribDivisor(b,C),B[b]=C)}function M(){const b=r.newAttributes,C=r.enabledAttributes;for(let D=0,N=C.length;D<N;D++)C[D]!==b[D]&&(i.disableVertexAttribArray(D),C[D]=0)}function y(b,C,D,N,B,Y,z){z===!0?i.vertexAttribIPointer(b,C,D,B,Y):i.vertexAttribPointer(b,C,D,N,B,Y)}function v(b,C,D,N){_();const B=N.attributes,Y=D.getAttributes(),z=C.defaultAttributeValues;for(const P in Y){const F=Y[P];if(F.location>=0){let j=B[P];if(j===void 0&&(P==="instanceMatrix"&&b.instanceMatrix&&(j=b.instanceMatrix),P==="instanceColor"&&b.instanceColor&&(j=b.instanceColor)),j!==void 0){const tt=j.normalized,pt=j.itemSize,mt=t.get(j);if(mt===void 0)continue;const ut=mt.buffer,H=mt.type,nt=mt.bytesPerElement,ft=H===i.INT||H===i.UNSIGNED_INT||j.gpuType===ml;if(j.isInterleavedBufferAttribute){const lt=j.data,ct=lt.stride,xt=j.offset;if(lt.isInstancedInterleavedBuffer){for(let Z=0;Z<F.locationSize;Z++)m(F.location+Z,lt.meshPerAttribute);b.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=lt.meshPerAttribute*lt.count)}else for(let Z=0;Z<F.locationSize;Z++)p(F.location+Z);i.bindBuffer(i.ARRAY_BUFFER,ut);for(let Z=0;Z<F.locationSize;Z++)y(F.location+Z,pt/F.locationSize,H,tt,ct*nt,(xt+pt/F.locationSize*Z)*nt,ft)}else{if(j.isInstancedBufferAttribute){for(let lt=0;lt<F.locationSize;lt++)m(F.location+lt,j.meshPerAttribute);b.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=j.meshPerAttribute*j.count)}else for(let lt=0;lt<F.locationSize;lt++)p(F.location+lt);i.bindBuffer(i.ARRAY_BUFFER,ut);for(let lt=0;lt<F.locationSize;lt++)y(F.location+lt,pt/F.locationSize,H,tt,pt*nt,pt/F.locationSize*lt*nt,ft)}}else if(z!==void 0){const tt=z[P];if(tt!==void 0)switch(tt.length){case 2:i.vertexAttrib2fv(F.location,tt);break;case 3:i.vertexAttrib3fv(F.location,tt);break;case 4:i.vertexAttrib4fv(F.location,tt);break;default:i.vertexAttrib1fv(F.location,tt)}}}}M()}function x(){T();for(const b in n){const C=n[b];for(const D in C){const N=C[D];for(const B in N)h(N[B].object),delete N[B];delete C[D]}delete n[b]}}function w(b){if(n[b.id]===void 0)return;const C=n[b.id];for(const D in C){const N=C[D];for(const B in N)h(N[B].object),delete N[B];delete C[D]}delete n[b.id]}function E(b){for(const C in n){const D=n[C];if(D[b.id]===void 0)continue;const N=D[b.id];for(const B in N)h(N[B].object),delete N[B];delete D[b.id]}}function T(){S(),o=!0,r!==s&&(r=s,l(r.object))}function S(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:T,resetDefaultState:S,dispose:x,releaseStatesOfGeometry:w,releaseStatesOfProgram:E,initAttributes:_,enableAttribute:p,disableUnusedAttributes:M}}function o_(i,t,e){let n;function s(l){n=l}function r(l,h){i.drawArrays(n,l,h),e.update(h,n,1)}function o(l,h,d){d!==0&&(i.drawArraysInstanced(n,l,h,d),e.update(h,n,d))}function a(l,h,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,d);let f=0;for(let g=0;g<d;g++)f+=h[g];e.update(f,n,1)}function c(l,h,d,u){if(d===0)return;const f=t.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<l.length;g++)o(l[g],h[g],u[g]);else{f.multiDrawArraysInstancedWEBGL(n,l,0,h,0,u,0,d);let g=0;for(let _=0;_<d;_++)g+=h[_]*u[_];e.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function a_(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const E=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(E.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(E){return!(E!==Bn&&n.convert(E)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(E){const T=E===oi&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(E!==hi&&n.convert(E)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&E!==Wn&&!T)}function c(E){if(E==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";E="mediump"}return E==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp";const h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);const d=e.logarithmicDepthBuffer===!0,u=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),M=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),y=i.getParameter(i.MAX_VARYING_VECTORS),v=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),x=g>0,w=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:d,reverseDepthBuffer:u,maxTextures:f,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:M,maxVaryings:y,maxFragmentUniforms:v,vertexTextures:x,maxSamples:w}}function c_(i){const t=this;let e=null,n=0,s=!1,r=!1;const o=new Bi,a=new ee,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){const f=d.length!==0||u||n!==0||s;return s=u,n=d.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,u){e=h(d,u,0)},this.setState=function(d,u,f){const g=d.clippingPlanes,_=d.clipIntersection,p=d.clipShadows,m=i.get(d);if(!s||g===null||g.length===0||r&&!p)r?h(null):l();else{const M=r?0:n,y=M*4;let v=m.clippingState||null;c.value=v,v=h(g,u,y,f);for(let x=0;x!==y;++x)v[x]=e[x];m.clippingState=v,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=M}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(d,u,f,g){const _=d!==null?d.length:0;let p=null;if(_!==0){if(p=c.value,g!==!0||p===null){const m=f+_*4,M=u.matrixWorldInverse;a.getNormalMatrix(M),(p===null||p.length<m)&&(p=new Float32Array(m));for(let y=0,v=f;y!==_;++y,v+=4)o.copy(d[y]).applyMatrix4(M,a),o.normal.toArray(p,v),p[v+3]=o.constant}c.value=p,c.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,p}}function l_(i){let t=new WeakMap;function e(o,a){return a===gc?o.mapping=zs:a===_c&&(o.mapping=ks),o}function n(o){if(o&&o.isTexture){const a=o.mapping;if(a===gc||a===_c)if(t.has(o)){const c=t.get(o).texture;return e(c,o.mapping)}else{const c=o.image;if(c&&c.height>0){const l=new x0(c.height);return l.fromEquirectangularTexture(i,o),t.set(o,l),o.addEventListener("dispose",s),e(l.texture,o.mapping)}else return null}}return o}function s(o){const a=o.target;a.removeEventListener("dispose",s);const c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}class Sl extends Vd{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-t,o=n+t,a=s+e,c=s-e;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}const Cs=4,wh=[.125,.215,.35,.446,.526,.582],ki=20,Ca=new Sl,Sh=new k;let Ra=null,Pa=0,Ia=0,La=!1;const Oi=(1+Math.sqrt(5))/2,Ms=1/Oi,bh=[new L(-Oi,Ms,0),new L(Oi,Ms,0),new L(-Ms,0,Oi),new L(Ms,0,Oi),new L(0,Oi,-Ms),new L(0,Oi,Ms),new L(-1,1,-1),new L(1,1,-1),new L(-1,1,1),new L(1,1,1)];class Yc{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){Ra=this._renderer.getRenderTarget(),Pa=this._renderer.getActiveCubeFace(),Ia=this._renderer.getActiveMipmapLevel(),La=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ah(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Th(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Ra,Pa,Ia),this._renderer.xr.enabled=La,t.scissorTest=!1,Jr(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===zs||t.mapping===ks?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Ra=this._renderer.getRenderTarget(),Pa=this._renderer.getActiveCubeFace(),Ia=this._renderer.getActiveMipmapLevel(),La=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Vn,minFilter:Vn,generateMipmaps:!1,type:oi,format:Bn,colorSpace:qs,depthBuffer:!1},s=Eh(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Eh(t,e,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=h_(r)),this._blurMaterial=u_(r,t,e)}return s}_compileMaterial(t){const e=new Lt(this._lodPlanes[0],t);this._renderer.compile(e,Ca)}_sceneToCubeUV(t,e,n,s){const a=new xn(90,1,e,n),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],h=this._renderer,d=h.autoClear,u=h.toneMapping;h.getClearColor(Sh),h.toneMapping=Si,h.autoClear=!1;const f=new Ce({name:"PMREM.Background",side:cn,depthWrite:!1,depthTest:!1}),g=new Lt(new Zt,f);let _=!1;const p=t.background;p?p.isColor&&(f.color.copy(p),t.background=null,_=!0):(f.color.copy(Sh),_=!0);for(let m=0;m<6;m++){const M=m%3;M===0?(a.up.set(0,c[m],0),a.lookAt(l[m],0,0)):M===1?(a.up.set(0,0,c[m]),a.lookAt(0,l[m],0)):(a.up.set(0,c[m],0),a.lookAt(0,0,l[m]));const y=this._cubeSize;Jr(s,M*y,m>2?y:0,y,y),h.setRenderTarget(s),_&&h.render(g,a),h.render(t,a)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=u,h.autoClear=d,t.background=p}_textureToCubeUV(t,e){const n=this._renderer,s=t.mapping===zs||t.mapping===ks;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ah()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Th());const r=s?this._cubemapMaterial:this._equirectMaterial,o=new Lt(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;const c=this._cubeSize;Jr(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(o,Ca)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const s=this._lodPlanes.length;for(let r=1;r<s;r++){const o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=bh[(s-r-1)%bh.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,s,r){const o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,s,"latitudinal",r),this._halfBlur(o,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,o,a){const c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,d=new Lt(this._lodPlanes[s],l),u=l.uniforms,f=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*ki-1),_=r/g,p=isFinite(r)?1+Math.floor(h*_):ki;p>ki&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${ki}`);const m=[];let M=0;for(let E=0;E<ki;++E){const T=E/_,S=Math.exp(-T*T/2);m.push(S),E===0?M+=S:E<p&&(M+=2*S)}for(let E=0;E<m.length;E++)m[E]=m[E]/M;u.envMap.value=t.texture,u.samples.value=p,u.weights.value=m,u.latitudinal.value=o==="latitudinal",a&&(u.poleAxis.value=a);const{_lodMax:y}=this;u.dTheta.value=g,u.mipInt.value=y-n;const v=this._sizeLods[s],x=3*v*(s>y-Cs?s-y+Cs:0),w=4*(this._cubeSize-v);Jr(e,x,w,3*v,2*v),c.setRenderTarget(e),c.render(d,Ca)}}function h_(i){const t=[],e=[],n=[];let s=i;const r=i-Cs+1+wh.length;for(let o=0;o<r;o++){const a=Math.pow(2,s);e.push(a);let c=1/a;o>i-Cs?c=wh[o-i+Cs-1]:o===0&&(c=0),n.push(c);const l=1/(a-2),h=-l,d=1+l,u=[h,h,d,h,d,d,h,h,d,d,h,d],f=6,g=6,_=3,p=2,m=1,M=new Float32Array(_*g*f),y=new Float32Array(p*g*f),v=new Float32Array(m*g*f);for(let w=0;w<f;w++){const E=w%3*2/3-1,T=w>2?0:-1,S=[E,T,0,E+2/3,T,0,E+2/3,T+1,0,E,T,0,E+2/3,T+1,0,E,T+1,0];M.set(S,_*g*w),y.set(u,p*g*w);const b=[w,w,w,w,w,w];v.set(b,m*g*w)}const x=new Le;x.setAttribute("position",new Pe(M,_)),x.setAttribute("uv",new Pe(y,p)),x.setAttribute("faceIndex",new Pe(v,m)),t.push(x),s>Cs&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Eh(i,t,e){const n=new On(i,t,e);return n.texture.mapping=$o,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Jr(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function u_(i,t,e){const n=new Float32Array(ki),s=new L(0,1,0);return new tn({name:"SphericalGaussianBlur",defines:{n:ki,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:bl(),fragmentShader:`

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
		`,blending:ri,depthTest:!1,depthWrite:!1})}function Th(){return new tn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:bl(),fragmentShader:`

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
		`,blending:ri,depthTest:!1,depthWrite:!1})}function Ah(){return new tn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:bl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ri,depthTest:!1,depthWrite:!1})}function bl(){return`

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
	`}function d_(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){const c=a.mapping,l=c===gc||c===_c,h=c===zs||c===ks;if(l||h){let d=t.get(a);const u=d!==void 0?d.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==u)return e===null&&(e=new Yc(i)),d=l?e.fromEquirectangular(a,d):e.fromCubemap(a,d),d.texture.pmremVersion=a.pmremVersion,t.set(a,d),d.texture;if(d!==void 0)return d.texture;{const f=a.image;return l&&f&&f.height>0||h&&f&&s(f)?(e===null&&(e=new Yc(i)),d=l?e.fromEquirectangular(a):e.fromCubemap(a),d.texture.pmremVersion=a.pmremVersion,t.set(a,d),a.addEventListener("dispose",r),d.texture):null}}}return a}function s(a){let c=0;const l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function r(a){const c=a.target;c.removeEventListener("dispose",r);const l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function f_(i){const t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const s=e(n);return s===null&&fr("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function p_(i,t,e,n){const s={},r=new WeakMap;function o(d){const u=d.target;u.index!==null&&t.remove(u.index);for(const g in u.attributes)t.remove(u.attributes[g]);for(const g in u.morphAttributes){const _=u.morphAttributes[g];for(let p=0,m=_.length;p<m;p++)t.remove(_[p])}u.removeEventListener("dispose",o),delete s[u.id];const f=r.get(u);f&&(t.remove(f),r.delete(u)),n.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,e.memory.geometries--}function a(d,u){return s[u.id]===!0||(u.addEventListener("dispose",o),s[u.id]=!0,e.memory.geometries++),u}function c(d){const u=d.attributes;for(const g in u)t.update(u[g],i.ARRAY_BUFFER);const f=d.morphAttributes;for(const g in f){const _=f[g];for(let p=0,m=_.length;p<m;p++)t.update(_[p],i.ARRAY_BUFFER)}}function l(d){const u=[],f=d.index,g=d.attributes.position;let _=0;if(f!==null){const M=f.array;_=f.version;for(let y=0,v=M.length;y<v;y+=3){const x=M[y+0],w=M[y+1],E=M[y+2];u.push(x,w,w,E,E,x)}}else if(g!==void 0){const M=g.array;_=g.version;for(let y=0,v=M.length/3-1;y<v;y+=3){const x=y+0,w=y+1,E=y+2;u.push(x,w,w,E,E,x)}}else return;const p=new(Ud(u)?Hd:kd)(u,1);p.version=_;const m=r.get(d);m&&t.remove(m),r.set(d,p)}function h(d){const u=r.get(d);if(u){const f=d.index;f!==null&&u.version<f.version&&l(d)}else l(d);return r.get(d)}return{get:a,update:c,getWireframeAttribute:h}}function m_(i,t,e){let n;function s(u){n=u}let r,o;function a(u){r=u.type,o=u.bytesPerElement}function c(u,f){i.drawElements(n,f,r,u*o),e.update(f,n,1)}function l(u,f,g){g!==0&&(i.drawElementsInstanced(n,f,r,u*o,g),e.update(f,n,g))}function h(u,f,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,u,0,g);let p=0;for(let m=0;m<g;m++)p+=f[m];e.update(p,n,1)}function d(u,f,g,_){if(g===0)return;const p=t.get("WEBGL_multi_draw");if(p===null)for(let m=0;m<u.length;m++)l(u[m]/o,f[m],_[m]);else{p.multiDrawElementsInstancedWEBGL(n,f,0,r,u,0,_,0,g);let m=0;for(let M=0;M<g;M++)m+=f[M]*_[M];e.update(m,n,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=d}function g_(i){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function __(i,t,e){const n=new WeakMap,s=new ve;function r(o,a,c){const l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=h!==void 0?h.length:0;let u=n.get(a);if(u===void 0||u.count!==d){let b=function(){T.dispose(),n.delete(a),a.removeEventListener("dispose",b)};var f=b;u!==void 0&&u.texture.dispose();const g=a.morphAttributes.position!==void 0,_=a.morphAttributes.normal!==void 0,p=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],M=a.morphAttributes.normal||[],y=a.morphAttributes.color||[];let v=0;g===!0&&(v=1),_===!0&&(v=2),p===!0&&(v=3);let x=a.attributes.position.count*v,w=1;x>t.maxTextureSize&&(w=Math.ceil(x/t.maxTextureSize),x=t.maxTextureSize);const E=new Float32Array(x*w*4*d),T=new Fd(E,x,w,d);T.type=Wn,T.needsUpdate=!0;const S=v*4;for(let C=0;C<d;C++){const D=m[C],N=M[C],B=y[C],Y=x*w*4*C;for(let z=0;z<D.count;z++){const P=z*S;g===!0&&(s.fromBufferAttribute(D,z),E[Y+P+0]=s.x,E[Y+P+1]=s.y,E[Y+P+2]=s.z,E[Y+P+3]=0),_===!0&&(s.fromBufferAttribute(N,z),E[Y+P+4]=s.x,E[Y+P+5]=s.y,E[Y+P+6]=s.z,E[Y+P+7]=0),p===!0&&(s.fromBufferAttribute(B,z),E[Y+P+8]=s.x,E[Y+P+9]=s.y,E[Y+P+10]=s.z,E[Y+P+11]=B.itemSize===4?s.w:1)}}u={count:d,texture:T,size:new Xt(x,w)},n.set(a,u),a.addEventListener("dispose",b)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let g=0;for(let p=0;p<l.length;p++)g+=l[p];const _=a.morphTargetsRelative?1:1-g;c.getUniforms().setValue(i,"morphTargetBaseInfluence",_),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",u.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function v_(i,t,e,n){let s=new WeakMap;function r(c){const l=n.render.frame,h=c.geometry,d=t.get(c,h);if(s.get(d)!==l&&(t.update(d),s.set(d,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){const u=c.skeleton;s.get(u)!==l&&(u.update(),s.set(u,l))}return d}function o(){s=new WeakMap}function a(c){const l=c.target;l.removeEventListener("dispose",a),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:o}}class Yd extends ln{constructor(t,e,n,s,r,o,a,c,l,h=Ds){if(h!==Ds&&h!==Gs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===Ds&&(n=Ki),n===void 0&&h===Gs&&(n=Hs),super(null,s,r,o,a,c,h,n,l),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:Sn,this.minFilter=c!==void 0?c:Sn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}const qd=new ln,Ch=new Yd(1,1),$d=new Fd,Zd=new r0,jd=new Wd,Rh=[],Ph=[],Ih=new Float32Array(16),Lh=new Float32Array(9),Dh=new Float32Array(4);function Ks(i,t,e){const n=i[0];if(n<=0||n>0)return i;const s=t*e;let r=Rh[s];if(r===void 0&&(r=new Float32Array(s),Rh[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function Ve(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function We(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function jo(i,t){let e=Ph[t];e===void 0&&(e=new Int32Array(t),Ph[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function M_(i,t){const e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function x_(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ve(e,t))return;i.uniform2fv(this.addr,t),We(e,t)}}function y_(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ve(e,t))return;i.uniform3fv(this.addr,t),We(e,t)}}function w_(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ve(e,t))return;i.uniform4fv(this.addr,t),We(e,t)}}function S_(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ve(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),We(e,t)}else{if(Ve(e,n))return;Dh.set(n),i.uniformMatrix2fv(this.addr,!1,Dh),We(e,n)}}function b_(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ve(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),We(e,t)}else{if(Ve(e,n))return;Lh.set(n),i.uniformMatrix3fv(this.addr,!1,Lh),We(e,n)}}function E_(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ve(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),We(e,t)}else{if(Ve(e,n))return;Ih.set(n),i.uniformMatrix4fv(this.addr,!1,Ih),We(e,n)}}function T_(i,t){const e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function A_(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ve(e,t))return;i.uniform2iv(this.addr,t),We(e,t)}}function C_(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ve(e,t))return;i.uniform3iv(this.addr,t),We(e,t)}}function R_(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ve(e,t))return;i.uniform4iv(this.addr,t),We(e,t)}}function P_(i,t){const e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function I_(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ve(e,t))return;i.uniform2uiv(this.addr,t),We(e,t)}}function L_(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ve(e,t))return;i.uniform3uiv(this.addr,t),We(e,t)}}function D_(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ve(e,t))return;i.uniform4uiv(this.addr,t),We(e,t)}}function U_(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Ch.compareFunction=Dd,r=Ch):r=qd,e.setTexture2D(t||r,s)}function N_(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Zd,s)}function F_(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||jd,s)}function B_(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||$d,s)}function O_(i){switch(i){case 5126:return M_;case 35664:return x_;case 35665:return y_;case 35666:return w_;case 35674:return S_;case 35675:return b_;case 35676:return E_;case 5124:case 35670:return T_;case 35667:case 35671:return A_;case 35668:case 35672:return C_;case 35669:case 35673:return R_;case 5125:return P_;case 36294:return I_;case 36295:return L_;case 36296:return D_;case 35678:case 36198:case 36298:case 36306:case 35682:return U_;case 35679:case 36299:case 36307:return N_;case 35680:case 36300:case 36308:case 36293:return F_;case 36289:case 36303:case 36311:case 36292:return B_}}function z_(i,t){i.uniform1fv(this.addr,t)}function k_(i,t){const e=Ks(t,this.size,2);i.uniform2fv(this.addr,e)}function H_(i,t){const e=Ks(t,this.size,3);i.uniform3fv(this.addr,e)}function G_(i,t){const e=Ks(t,this.size,4);i.uniform4fv(this.addr,e)}function V_(i,t){const e=Ks(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function W_(i,t){const e=Ks(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function X_(i,t){const e=Ks(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Y_(i,t){i.uniform1iv(this.addr,t)}function q_(i,t){i.uniform2iv(this.addr,t)}function $_(i,t){i.uniform3iv(this.addr,t)}function Z_(i,t){i.uniform4iv(this.addr,t)}function j_(i,t){i.uniform1uiv(this.addr,t)}function K_(i,t){i.uniform2uiv(this.addr,t)}function J_(i,t){i.uniform3uiv(this.addr,t)}function Q_(i,t){i.uniform4uiv(this.addr,t)}function t1(i,t,e){const n=this.cache,s=t.length,r=jo(e,s);Ve(n,r)||(i.uniform1iv(this.addr,r),We(n,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||qd,r[o])}function e1(i,t,e){const n=this.cache,s=t.length,r=jo(e,s);Ve(n,r)||(i.uniform1iv(this.addr,r),We(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Zd,r[o])}function n1(i,t,e){const n=this.cache,s=t.length,r=jo(e,s);Ve(n,r)||(i.uniform1iv(this.addr,r),We(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||jd,r[o])}function i1(i,t,e){const n=this.cache,s=t.length,r=jo(e,s);Ve(n,r)||(i.uniform1iv(this.addr,r),We(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||$d,r[o])}function s1(i){switch(i){case 5126:return z_;case 35664:return k_;case 35665:return H_;case 35666:return G_;case 35674:return V_;case 35675:return W_;case 35676:return X_;case 5124:case 35670:return Y_;case 35667:case 35671:return q_;case 35668:case 35672:return $_;case 35669:case 35673:return Z_;case 5125:return j_;case 36294:return K_;case 36295:return J_;case 36296:return Q_;case 35678:case 36198:case 36298:case 36306:case 35682:return t1;case 35679:case 36299:case 36307:return e1;case 35680:case 36300:case 36308:case 36293:return n1;case 36289:case 36303:case 36311:case 36292:return i1}}class r1{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=O_(e.type)}}class o1{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=s1(e.type)}}class a1{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const s=this.seq;for(let r=0,o=s.length;r!==o;++r){const a=s[r];a.setValue(t,e[a.id],n)}}}const Da=/(\w+)(\])?(\[|\.)?/g;function Uh(i,t){i.seq.push(t),i.map[t.id]=t}function c1(i,t,e){const n=i.name,s=n.length;for(Da.lastIndex=0;;){const r=Da.exec(n),o=Da.lastIndex;let a=r[1];const c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){Uh(e,l===void 0?new r1(a,i,t):new o1(a,i,t));break}else{let d=e.map[a];d===void 0&&(d=new a1(a),Uh(e,d)),e=d}}}class Eo{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){const r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);c1(r,o,this)}}setValue(t,e,n,s){const r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){const s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){const a=e[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,e){const n=[];for(let s=0,r=t.length;s!==r;++s){const o=t[s];o.id in e&&n.push(o)}return n}}function Nh(i,t,e){const n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}const l1=37297;let h1=0;function u1(i,t){const e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){const a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}const Fh=new ee;function d1(i){ae._getMatrix(Fh,ae.workingColorSpace,i);const t=`mat3( ${Fh.elements.map(e=>e.toFixed(4))} )`;switch(ae.getTransfer(i)){case Zo:return[t,"LinearTransferOETF"];case _e:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Bh(i,t,e){const n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";const r=/ERROR: 0:(\d+)/.exec(s);if(r){const o=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+u1(i.getShaderSource(t),o)}else return s}function f1(i,t){const e=d1(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function p1(i,t){let e;switch(t){case _d:e="Linear";break;case vd:e="Reinhard";break;case Md:e="Cineon";break;case pl:e="ACESFilmic";break;case xd:e="AgX";break;case yd:e="Neutral";break;case Op:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const Qr=new L;function m1(){ae.getLuminanceCoefficients(Qr);const i=Qr.x.toFixed(4),t=Qr.y.toFixed(4),e=Qr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function g1(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(pr).join(`
`)}function _1(i){const t=[];for(const e in i){const n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function v1(i,t){const e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const r=i.getActiveAttrib(t,s),o=r.name;let a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function pr(i){return i!==""}function Oh(i,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function zh(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const M1=/^[ \t]*#include +<([\w\d./]+)>/gm;function qc(i){return i.replace(M1,y1)}const x1=new Map;function y1(i,t){let e=se[t];if(e===void 0){const n=x1.get(t);if(n!==void 0)e=se[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return qc(e)}const w1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function kh(i){return i.replace(w1,S1)}function S1(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Hh(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function b1(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===pd?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===md?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===ti&&(t="SHADOWMAP_TYPE_VSM"),t}function E1(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case zs:case ks:t="ENVMAP_TYPE_CUBE";break;case $o:t="ENVMAP_TYPE_CUBE_UV";break}return t}function T1(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case ks:t="ENVMAP_MODE_REFRACTION";break}return t}function A1(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case gd:t="ENVMAP_BLENDING_MULTIPLY";break;case Fp:t="ENVMAP_BLENDING_MIX";break;case Bp:t="ENVMAP_BLENDING_ADD";break}return t}function C1(i){const t=i.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),7*16)),texelHeight:n,maxMip:e}}function R1(i,t,e,n){const s=i.getContext(),r=e.defines;let o=e.vertexShader,a=e.fragmentShader;const c=b1(e),l=E1(e),h=T1(e),d=A1(e),u=C1(e),f=g1(e),g=_1(r),_=s.createProgram();let p,m,M=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(pr).join(`
`),p.length>0&&(p+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(pr).join(`
`),m.length>0&&(m+=`
`)):(p=[Hh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(pr).join(`
`),m=[Hh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Si?"#define TONE_MAPPING":"",e.toneMapping!==Si?se.tonemapping_pars_fragment:"",e.toneMapping!==Si?p1("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",se.colorspace_pars_fragment,f1("linearToOutputTexel",e.outputColorSpace),m1(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(pr).join(`
`)),o=qc(o),o=Oh(o,e),o=zh(o,e),a=qc(a),a=Oh(a,e),a=zh(a,e),o=kh(o),a=kh(a),e.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,p=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,m=["#define varying in",e.glslVersion===eh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===eh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);const y=M+p+o,v=M+m+a,x=Nh(s,s.VERTEX_SHADER,y),w=Nh(s,s.FRAGMENT_SHADER,v);s.attachShader(_,x),s.attachShader(_,w),e.index0AttributeName!==void 0?s.bindAttribLocation(_,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function E(C){if(i.debug.checkShaderErrors){const D=s.getProgramInfoLog(_).trim(),N=s.getShaderInfoLog(x).trim(),B=s.getShaderInfoLog(w).trim();let Y=!0,z=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(Y=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,_,x,w);else{const P=Bh(s,x,"vertex"),F=Bh(s,w,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+D+`
`+P+`
`+F)}else D!==""?console.warn("THREE.WebGLProgram: Program Info Log:",D):(N===""||B==="")&&(z=!1);z&&(C.diagnostics={runnable:Y,programLog:D,vertexShader:{log:N,prefix:p},fragmentShader:{log:B,prefix:m}})}s.deleteShader(x),s.deleteShader(w),T=new Eo(s,_),S=v1(s,_)}let T;this.getUniforms=function(){return T===void 0&&E(this),T};let S;this.getAttributes=function(){return S===void 0&&E(this),S};let b=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return b===!1&&(b=s.getProgramParameter(_,l1)),b},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=h1++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=x,this.fragmentShader=w,this}let P1=0;class I1{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new L1(t),e.set(t,n)),n}}class L1{constructor(t){this.id=P1++,this.code=t,this.usedTimes=0}}function D1(i,t,e,n,s,r,o){const a=new Od,c=new I1,l=new Set,h=[],d=s.logarithmicDepthBuffer,u=s.vertexTextures;let f=s.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(S){return l.add(S),S===0?"uv":`uv${S}`}function p(S,b,C,D,N){const B=D.fog,Y=N.geometry,z=S.isMeshStandardMaterial?D.environment:null,P=(S.isMeshStandardMaterial?e:t).get(S.envMap||z),F=P&&P.mapping===$o?P.image.height:null,j=g[S.type];S.precision!==null&&(f=s.getMaxPrecision(S.precision),f!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",f,"instead."));const tt=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,pt=tt!==void 0?tt.length:0;let mt=0;Y.morphAttributes.position!==void 0&&(mt=1),Y.morphAttributes.normal!==void 0&&(mt=2),Y.morphAttributes.color!==void 0&&(mt=3);let ut,H,nt,ft;if(j){const me=Gn[j];ut=me.vertexShader,H=me.fragmentShader}else ut=S.vertexShader,H=S.fragmentShader,c.update(S),nt=c.getVertexShaderID(S),ft=c.getFragmentShaderID(S);const lt=i.getRenderTarget(),ct=i.state.buffers.depth.getReversed(),xt=N.isInstancedMesh===!0,Z=N.isBatchedMesh===!0,st=!!S.map,at=!!S.matcap,St=!!P,U=!!S.aoMap,Ft=!!S.lightMap,Et=!!S.bumpMap,Pt=!!S.normalMap,wt=!!S.displacementMap,Vt=!!S.emissiveMap,yt=!!S.metalnessMap,I=!!S.roughnessMap,A=S.anisotropy>0,q=S.clearcoat>0,ot=S.dispersion>0,ht=S.iridescence>0,rt=S.sheen>0,Bt=S.transmission>0,At=A&&!!S.anisotropyMap,Dt=q&&!!S.clearcoatMap,le=q&&!!S.clearcoatNormalMap,_t=q&&!!S.clearcoatRoughnessMap,Ut=ht&&!!S.iridescenceMap,Yt=ht&&!!S.iridescenceThicknessMap,$t=rt&&!!S.sheenColorMap,Nt=rt&&!!S.sheenRoughnessMap,oe=!!S.specularMap,ie=!!S.specularColorMap,we=!!S.specularIntensityMap,G=Bt&&!!S.transmissionMap,Tt=Bt&&!!S.thicknessMap,it=!!S.gradientMap,dt=!!S.alphaMap,It=S.alphaTest>0,Ct=!!S.alphaHash,Qt=!!S.extensions;let Re=Si;S.toneMapped&&(lt===null||lt.isXRRenderTarget===!0)&&(Re=i.toneMapping);const sn={shaderID:j,shaderType:S.type,shaderName:S.name,vertexShader:ut,fragmentShader:H,defines:S.defines,customVertexShaderID:nt,customFragmentShaderID:ft,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:f,batching:Z,batchingColor:Z&&N._colorsTexture!==null,instancing:xt,instancingColor:xt&&N.instanceColor!==null,instancingMorph:xt&&N.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:lt===null?i.outputColorSpace:lt.isXRRenderTarget===!0?lt.texture.colorSpace:qs,alphaToCoverage:!!S.alphaToCoverage,map:st,matcap:at,envMap:St,envMapMode:St&&P.mapping,envMapCubeUVHeight:F,aoMap:U,lightMap:Ft,bumpMap:Et,normalMap:Pt,displacementMap:u&&wt,emissiveMap:Vt,normalMapObjectSpace:Pt&&S.normalMapType===Gp,normalMapTangentSpace:Pt&&S.normalMapType===Ld,metalnessMap:yt,roughnessMap:I,anisotropy:A,anisotropyMap:At,clearcoat:q,clearcoatMap:Dt,clearcoatNormalMap:le,clearcoatRoughnessMap:_t,dispersion:ot,iridescence:ht,iridescenceMap:Ut,iridescenceThicknessMap:Yt,sheen:rt,sheenColorMap:$t,sheenRoughnessMap:Nt,specularMap:oe,specularColorMap:ie,specularIntensityMap:we,transmission:Bt,transmissionMap:G,thicknessMap:Tt,gradientMap:it,opaque:S.transparent===!1&&S.blending===Ls&&S.alphaToCoverage===!1,alphaMap:dt,alphaTest:It,alphaHash:Ct,combine:S.combine,mapUv:st&&_(S.map.channel),aoMapUv:U&&_(S.aoMap.channel),lightMapUv:Ft&&_(S.lightMap.channel),bumpMapUv:Et&&_(S.bumpMap.channel),normalMapUv:Pt&&_(S.normalMap.channel),displacementMapUv:wt&&_(S.displacementMap.channel),emissiveMapUv:Vt&&_(S.emissiveMap.channel),metalnessMapUv:yt&&_(S.metalnessMap.channel),roughnessMapUv:I&&_(S.roughnessMap.channel),anisotropyMapUv:At&&_(S.anisotropyMap.channel),clearcoatMapUv:Dt&&_(S.clearcoatMap.channel),clearcoatNormalMapUv:le&&_(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:_t&&_(S.clearcoatRoughnessMap.channel),iridescenceMapUv:Ut&&_(S.iridescenceMap.channel),iridescenceThicknessMapUv:Yt&&_(S.iridescenceThicknessMap.channel),sheenColorMapUv:$t&&_(S.sheenColorMap.channel),sheenRoughnessMapUv:Nt&&_(S.sheenRoughnessMap.channel),specularMapUv:oe&&_(S.specularMap.channel),specularColorMapUv:ie&&_(S.specularColorMap.channel),specularIntensityMapUv:we&&_(S.specularIntensityMap.channel),transmissionMapUv:G&&_(S.transmissionMap.channel),thicknessMapUv:Tt&&_(S.thicknessMap.channel),alphaMapUv:dt&&_(S.alphaMap.channel),vertexTangents:!!Y.attributes.tangent&&(Pt||A),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!Y.attributes.uv&&(st||dt),fog:!!B,useFog:S.fog===!0,fogExp2:!!B&&B.isFogExp2,flatShading:S.flatShading===!0,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:d,reverseDepthBuffer:ct,skinning:N.isSkinnedMesh===!0,morphTargets:Y.morphAttributes.position!==void 0,morphNormals:Y.morphAttributes.normal!==void 0,morphColors:Y.morphAttributes.color!==void 0,morphTargetsCount:pt,morphTextureStride:mt,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:S.dithering,shadowMapEnabled:i.shadowMap.enabled&&C.length>0,shadowMapType:i.shadowMap.type,toneMapping:Re,decodeVideoTexture:st&&S.map.isVideoTexture===!0&&ae.getTransfer(S.map.colorSpace)===_e,decodeVideoTextureEmissive:Vt&&S.emissiveMap.isVideoTexture===!0&&ae.getTransfer(S.emissiveMap.colorSpace)===_e,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===Qe,flipSided:S.side===cn,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:Qt&&S.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Qt&&S.extensions.multiDraw===!0||Z)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return sn.vertexUv1s=l.has(1),sn.vertexUv2s=l.has(2),sn.vertexUv3s=l.has(3),l.clear(),sn}function m(S){const b=[];if(S.shaderID?b.push(S.shaderID):(b.push(S.customVertexShaderID),b.push(S.customFragmentShaderID)),S.defines!==void 0)for(const C in S.defines)b.push(C),b.push(S.defines[C]);return S.isRawShaderMaterial===!1&&(M(b,S),y(b,S),b.push(i.outputColorSpace)),b.push(S.customProgramCacheKey),b.join()}function M(S,b){S.push(b.precision),S.push(b.outputColorSpace),S.push(b.envMapMode),S.push(b.envMapCubeUVHeight),S.push(b.mapUv),S.push(b.alphaMapUv),S.push(b.lightMapUv),S.push(b.aoMapUv),S.push(b.bumpMapUv),S.push(b.normalMapUv),S.push(b.displacementMapUv),S.push(b.emissiveMapUv),S.push(b.metalnessMapUv),S.push(b.roughnessMapUv),S.push(b.anisotropyMapUv),S.push(b.clearcoatMapUv),S.push(b.clearcoatNormalMapUv),S.push(b.clearcoatRoughnessMapUv),S.push(b.iridescenceMapUv),S.push(b.iridescenceThicknessMapUv),S.push(b.sheenColorMapUv),S.push(b.sheenRoughnessMapUv),S.push(b.specularMapUv),S.push(b.specularColorMapUv),S.push(b.specularIntensityMapUv),S.push(b.transmissionMapUv),S.push(b.thicknessMapUv),S.push(b.combine),S.push(b.fogExp2),S.push(b.sizeAttenuation),S.push(b.morphTargetsCount),S.push(b.morphAttributeCount),S.push(b.numDirLights),S.push(b.numPointLights),S.push(b.numSpotLights),S.push(b.numSpotLightMaps),S.push(b.numHemiLights),S.push(b.numRectAreaLights),S.push(b.numDirLightShadows),S.push(b.numPointLightShadows),S.push(b.numSpotLightShadows),S.push(b.numSpotLightShadowsWithMaps),S.push(b.numLightProbes),S.push(b.shadowMapType),S.push(b.toneMapping),S.push(b.numClippingPlanes),S.push(b.numClipIntersection),S.push(b.depthPacking)}function y(S,b){a.disableAll(),b.supportsVertexTextures&&a.enable(0),b.instancing&&a.enable(1),b.instancingColor&&a.enable(2),b.instancingMorph&&a.enable(3),b.matcap&&a.enable(4),b.envMap&&a.enable(5),b.normalMapObjectSpace&&a.enable(6),b.normalMapTangentSpace&&a.enable(7),b.clearcoat&&a.enable(8),b.iridescence&&a.enable(9),b.alphaTest&&a.enable(10),b.vertexColors&&a.enable(11),b.vertexAlphas&&a.enable(12),b.vertexUv1s&&a.enable(13),b.vertexUv2s&&a.enable(14),b.vertexUv3s&&a.enable(15),b.vertexTangents&&a.enable(16),b.anisotropy&&a.enable(17),b.alphaHash&&a.enable(18),b.batching&&a.enable(19),b.dispersion&&a.enable(20),b.batchingColor&&a.enable(21),S.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reverseDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),S.push(a.mask)}function v(S){const b=g[S.type];let C;if(b){const D=Gn[b];C=Sr.clone(D.uniforms)}else C=S.uniforms;return C}function x(S,b){let C;for(let D=0,N=h.length;D<N;D++){const B=h[D];if(B.cacheKey===b){C=B,++C.usedTimes;break}}return C===void 0&&(C=new R1(i,b,S,r),h.push(C)),C}function w(S){if(--S.usedTimes===0){const b=h.indexOf(S);h[b]=h[h.length-1],h.pop(),S.destroy()}}function E(S){c.remove(S)}function T(){c.dispose()}return{getParameters:p,getProgramCacheKey:m,getUniforms:v,acquireProgram:x,releaseProgram:w,releaseShaderCache:E,programs:h,dispose:T}}function U1(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,c){i.get(o)[a]=c}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function N1(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function Gh(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Vh(){const i=[];let t=0;const e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(d,u,f,g,_,p){let m=i[t];return m===void 0?(m={id:d.id,object:d,geometry:u,material:f,groupOrder:g,renderOrder:d.renderOrder,z:_,group:p},i[t]=m):(m.id=d.id,m.object=d,m.geometry=u,m.material=f,m.groupOrder=g,m.renderOrder=d.renderOrder,m.z=_,m.group=p),t++,m}function a(d,u,f,g,_,p){const m=o(d,u,f,g,_,p);f.transmission>0?n.push(m):f.transparent===!0?s.push(m):e.push(m)}function c(d,u,f,g,_,p){const m=o(d,u,f,g,_,p);f.transmission>0?n.unshift(m):f.transparent===!0?s.unshift(m):e.unshift(m)}function l(d,u){e.length>1&&e.sort(d||N1),n.length>1&&n.sort(u||Gh),s.length>1&&s.sort(u||Gh)}function h(){for(let d=t,u=i.length;d<u;d++){const f=i[d];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:c,finish:h,sort:l}}function F1(){let i=new WeakMap;function t(n,s){const r=i.get(n);let o;return r===void 0?(o=new Vh,i.set(n,[o])):s>=r.length?(o=new Vh,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function B1(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new L,color:new k};break;case"SpotLight":e={position:new L,direction:new L,color:new k,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new L,color:new k,distance:0,decay:0};break;case"HemisphereLight":e={direction:new L,skyColor:new k,groundColor:new k};break;case"RectAreaLight":e={color:new k,position:new L,halfWidth:new L,halfHeight:new L};break}return i[t.id]=e,e}}}function O1(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Xt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Xt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Xt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}let z1=0;function k1(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function H1(i){const t=new B1,e=O1(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new L);const s=new L,r=new re,o=new re;function a(l){let h=0,d=0,u=0;for(let S=0;S<9;S++)n.probe[S].set(0,0,0);let f=0,g=0,_=0,p=0,m=0,M=0,y=0,v=0,x=0,w=0,E=0;l.sort(k1);for(let S=0,b=l.length;S<b;S++){const C=l[S],D=C.color,N=C.intensity,B=C.distance,Y=C.shadow&&C.shadow.map?C.shadow.map.texture:null;if(C.isAmbientLight)h+=D.r*N,d+=D.g*N,u+=D.b*N;else if(C.isLightProbe){for(let z=0;z<9;z++)n.probe[z].addScaledVector(C.sh.coefficients[z],N);E++}else if(C.isDirectionalLight){const z=t.get(C);if(z.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){const P=C.shadow,F=e.get(C);F.shadowIntensity=P.intensity,F.shadowBias=P.bias,F.shadowNormalBias=P.normalBias,F.shadowRadius=P.radius,F.shadowMapSize=P.mapSize,n.directionalShadow[f]=F,n.directionalShadowMap[f]=Y,n.directionalShadowMatrix[f]=C.shadow.matrix,M++}n.directional[f]=z,f++}else if(C.isSpotLight){const z=t.get(C);z.position.setFromMatrixPosition(C.matrixWorld),z.color.copy(D).multiplyScalar(N),z.distance=B,z.coneCos=Math.cos(C.angle),z.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),z.decay=C.decay,n.spot[_]=z;const P=C.shadow;if(C.map&&(n.spotLightMap[x]=C.map,x++,P.updateMatrices(C),C.castShadow&&w++),n.spotLightMatrix[_]=P.matrix,C.castShadow){const F=e.get(C);F.shadowIntensity=P.intensity,F.shadowBias=P.bias,F.shadowNormalBias=P.normalBias,F.shadowRadius=P.radius,F.shadowMapSize=P.mapSize,n.spotShadow[_]=F,n.spotShadowMap[_]=Y,v++}_++}else if(C.isRectAreaLight){const z=t.get(C);z.color.copy(D).multiplyScalar(N),z.halfWidth.set(C.width*.5,0,0),z.halfHeight.set(0,C.height*.5,0),n.rectArea[p]=z,p++}else if(C.isPointLight){const z=t.get(C);if(z.color.copy(C.color).multiplyScalar(C.intensity),z.distance=C.distance,z.decay=C.decay,C.castShadow){const P=C.shadow,F=e.get(C);F.shadowIntensity=P.intensity,F.shadowBias=P.bias,F.shadowNormalBias=P.normalBias,F.shadowRadius=P.radius,F.shadowMapSize=P.mapSize,F.shadowCameraNear=P.camera.near,F.shadowCameraFar=P.camera.far,n.pointShadow[g]=F,n.pointShadowMap[g]=Y,n.pointShadowMatrix[g]=C.shadow.matrix,y++}n.point[g]=z,g++}else if(C.isHemisphereLight){const z=t.get(C);z.skyColor.copy(C.color).multiplyScalar(N),z.groundColor.copy(C.groundColor).multiplyScalar(N),n.hemi[m]=z,m++}}p>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=bt.LTC_FLOAT_1,n.rectAreaLTC2=bt.LTC_FLOAT_2):(n.rectAreaLTC1=bt.LTC_HALF_1,n.rectAreaLTC2=bt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=u;const T=n.hash;(T.directionalLength!==f||T.pointLength!==g||T.spotLength!==_||T.rectAreaLength!==p||T.hemiLength!==m||T.numDirectionalShadows!==M||T.numPointShadows!==y||T.numSpotShadows!==v||T.numSpotMaps!==x||T.numLightProbes!==E)&&(n.directional.length=f,n.spot.length=_,n.rectArea.length=p,n.point.length=g,n.hemi.length=m,n.directionalShadow.length=M,n.directionalShadowMap.length=M,n.pointShadow.length=y,n.pointShadowMap.length=y,n.spotShadow.length=v,n.spotShadowMap.length=v,n.directionalShadowMatrix.length=M,n.pointShadowMatrix.length=y,n.spotLightMatrix.length=v+x-w,n.spotLightMap.length=x,n.numSpotLightShadowsWithMaps=w,n.numLightProbes=E,T.directionalLength=f,T.pointLength=g,T.spotLength=_,T.rectAreaLength=p,T.hemiLength=m,T.numDirectionalShadows=M,T.numPointShadows=y,T.numSpotShadows=v,T.numSpotMaps=x,T.numLightProbes=E,n.version=z1++)}function c(l,h){let d=0,u=0,f=0,g=0,_=0;const p=h.matrixWorldInverse;for(let m=0,M=l.length;m<M;m++){const y=l[m];if(y.isDirectionalLight){const v=n.directional[d];v.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(p),d++}else if(y.isSpotLight){const v=n.spot[f];v.position.setFromMatrixPosition(y.matrixWorld),v.position.applyMatrix4(p),v.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(p),f++}else if(y.isRectAreaLight){const v=n.rectArea[g];v.position.setFromMatrixPosition(y.matrixWorld),v.position.applyMatrix4(p),o.identity(),r.copy(y.matrixWorld),r.premultiply(p),o.extractRotation(r),v.halfWidth.set(y.width*.5,0,0),v.halfHeight.set(0,y.height*.5,0),v.halfWidth.applyMatrix4(o),v.halfHeight.applyMatrix4(o),g++}else if(y.isPointLight){const v=n.point[u];v.position.setFromMatrixPosition(y.matrixWorld),v.position.applyMatrix4(p),u++}else if(y.isHemisphereLight){const v=n.hemi[_];v.direction.setFromMatrixPosition(y.matrixWorld),v.direction.transformDirection(p),_++}}}return{setup:a,setupView:c,state:n}}function Wh(i){const t=new H1(i),e=[],n=[];function s(h){l.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function o(h){n.push(h)}function a(){t.setup(e)}function c(h){t.setupView(e,h)}const l={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function G1(i){let t=new WeakMap;function e(s,r=0){const o=t.get(s);let a;return o===void 0?(a=new Wh(i),t.set(s,[a])):r>=o.length?(a=new Wh(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}class V1 extends js{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=kp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class W1 extends js{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const X1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Y1=`uniform sampler2D shadow_pass;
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
}`;function q1(i,t,e){let n=new wl;const s=new Xt,r=new Xt,o=new ve,a=new V1({depthPacking:Hp}),c=new W1,l={},h=e.maxTextureSize,d={[Ti]:cn,[cn]:Ti,[Qe]:Qe},u=new tn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Xt},radius:{value:4}},vertexShader:X1,fragmentShader:Y1}),f=u.clone();f.defines.HORIZONTAL_PASS=1;const g=new Le;g.setAttribute("position",new Pe(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new Lt(g,u),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=pd;let m=this.type;this.render=function(w,E,T){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||w.length===0)return;const S=i.getRenderTarget(),b=i.getActiveCubeFace(),C=i.getActiveMipmapLevel(),D=i.state;D.setBlending(ri),D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);const N=m!==ti&&this.type===ti,B=m===ti&&this.type!==ti;for(let Y=0,z=w.length;Y<z;Y++){const P=w[Y],F=P.shadow;if(F===void 0){console.warn("THREE.WebGLShadowMap:",P,"has no shadow.");continue}if(F.autoUpdate===!1&&F.needsUpdate===!1)continue;s.copy(F.mapSize);const j=F.getFrameExtents();if(s.multiply(j),r.copy(F.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/j.x),s.x=r.x*j.x,F.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/j.y),s.y=r.y*j.y,F.mapSize.y=r.y)),F.map===null||N===!0||B===!0){const pt=this.type!==ti?{minFilter:Sn,magFilter:Sn}:{};F.map!==null&&F.map.dispose(),F.map=new On(s.x,s.y,pt),F.map.texture.name=P.name+".shadowMap",F.camera.updateProjectionMatrix()}i.setRenderTarget(F.map),i.clear();const tt=F.getViewportCount();for(let pt=0;pt<tt;pt++){const mt=F.getViewport(pt);o.set(r.x*mt.x,r.y*mt.y,r.x*mt.z,r.y*mt.w),D.viewport(o),F.updateMatrices(P,pt),n=F.getFrustum(),v(E,T,F.camera,P,this.type)}F.isPointLightShadow!==!0&&this.type===ti&&M(F,T),F.needsUpdate=!1}m=this.type,p.needsUpdate=!1,i.setRenderTarget(S,b,C)};function M(w,E){const T=t.update(_);u.defines.VSM_SAMPLES!==w.blurSamples&&(u.defines.VSM_SAMPLES=w.blurSamples,f.defines.VSM_SAMPLES=w.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),w.mapPass===null&&(w.mapPass=new On(s.x,s.y)),u.uniforms.shadow_pass.value=w.map.texture,u.uniforms.resolution.value=w.mapSize,u.uniforms.radius.value=w.radius,i.setRenderTarget(w.mapPass),i.clear(),i.renderBufferDirect(E,null,T,u,_,null),f.uniforms.shadow_pass.value=w.mapPass.texture,f.uniforms.resolution.value=w.mapSize,f.uniforms.radius.value=w.radius,i.setRenderTarget(w.map),i.clear(),i.renderBufferDirect(E,null,T,f,_,null)}function y(w,E,T,S){let b=null;const C=T.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(C!==void 0)b=C;else if(b=T.isPointLight===!0?c:a,i.localClippingEnabled&&E.clipShadows===!0&&Array.isArray(E.clippingPlanes)&&E.clippingPlanes.length!==0||E.displacementMap&&E.displacementScale!==0||E.alphaMap&&E.alphaTest>0||E.map&&E.alphaTest>0){const D=b.uuid,N=E.uuid;let B=l[D];B===void 0&&(B={},l[D]=B);let Y=B[N];Y===void 0&&(Y=b.clone(),B[N]=Y,E.addEventListener("dispose",x)),b=Y}if(b.visible=E.visible,b.wireframe=E.wireframe,S===ti?b.side=E.shadowSide!==null?E.shadowSide:E.side:b.side=E.shadowSide!==null?E.shadowSide:d[E.side],b.alphaMap=E.alphaMap,b.alphaTest=E.alphaTest,b.map=E.map,b.clipShadows=E.clipShadows,b.clippingPlanes=E.clippingPlanes,b.clipIntersection=E.clipIntersection,b.displacementMap=E.displacementMap,b.displacementScale=E.displacementScale,b.displacementBias=E.displacementBias,b.wireframeLinewidth=E.wireframeLinewidth,b.linewidth=E.linewidth,T.isPointLight===!0&&b.isMeshDistanceMaterial===!0){const D=i.properties.get(b);D.light=T}return b}function v(w,E,T,S,b){if(w.visible===!1)return;if(w.layers.test(E.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&b===ti)&&(!w.frustumCulled||n.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(T.matrixWorldInverse,w.matrixWorld);const N=t.update(w),B=w.material;if(Array.isArray(B)){const Y=N.groups;for(let z=0,P=Y.length;z<P;z++){const F=Y[z],j=B[F.materialIndex];if(j&&j.visible){const tt=y(w,j,S,b);w.onBeforeShadow(i,w,E,T,N,tt,F),i.renderBufferDirect(T,null,N,tt,w,F),w.onAfterShadow(i,w,E,T,N,tt,F)}}}else if(B.visible){const Y=y(w,B,S,b);w.onBeforeShadow(i,w,E,T,N,Y,null),i.renderBufferDirect(T,null,N,Y,w,null),w.onAfterShadow(i,w,E,T,N,Y,null)}}const D=w.children;for(let N=0,B=D.length;N<B;N++)v(D[N],E,T,S,b)}function x(w){w.target.removeEventListener("dispose",x);for(const T in l){const S=l[T],b=w.target.uuid;b in S&&(S[b].dispose(),delete S[b])}}}const $1={[lc]:hc,[uc]:pc,[dc]:mc,[Os]:fc,[hc]:lc,[pc]:uc,[mc]:dc,[fc]:Os};function Z1(i,t){function e(){let G=!1;const Tt=new ve;let it=null;const dt=new ve(0,0,0,0);return{setMask:function(It){it!==It&&!G&&(i.colorMask(It,It,It,It),it=It)},setLocked:function(It){G=It},setClear:function(It,Ct,Qt,Re,sn){sn===!0&&(It*=Re,Ct*=Re,Qt*=Re),Tt.set(It,Ct,Qt,Re),dt.equals(Tt)===!1&&(i.clearColor(It,Ct,Qt,Re),dt.copy(Tt))},reset:function(){G=!1,it=null,dt.set(-1,0,0,0)}}}function n(){let G=!1,Tt=!1,it=null,dt=null,It=null;return{setReversed:function(Ct){if(Tt!==Ct){const Qt=t.get("EXT_clip_control");Tt?Qt.clipControlEXT(Qt.LOWER_LEFT_EXT,Qt.ZERO_TO_ONE_EXT):Qt.clipControlEXT(Qt.LOWER_LEFT_EXT,Qt.NEGATIVE_ONE_TO_ONE_EXT);const Re=It;It=null,this.setClear(Re)}Tt=Ct},getReversed:function(){return Tt},setTest:function(Ct){Ct?lt(i.DEPTH_TEST):ct(i.DEPTH_TEST)},setMask:function(Ct){it!==Ct&&!G&&(i.depthMask(Ct),it=Ct)},setFunc:function(Ct){if(Tt&&(Ct=$1[Ct]),dt!==Ct){switch(Ct){case lc:i.depthFunc(i.NEVER);break;case hc:i.depthFunc(i.ALWAYS);break;case uc:i.depthFunc(i.LESS);break;case Os:i.depthFunc(i.LEQUAL);break;case dc:i.depthFunc(i.EQUAL);break;case fc:i.depthFunc(i.GEQUAL);break;case pc:i.depthFunc(i.GREATER);break;case mc:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}dt=Ct}},setLocked:function(Ct){G=Ct},setClear:function(Ct){It!==Ct&&(Tt&&(Ct=1-Ct),i.clearDepth(Ct),It=Ct)},reset:function(){G=!1,it=null,dt=null,It=null,Tt=!1}}}function s(){let G=!1,Tt=null,it=null,dt=null,It=null,Ct=null,Qt=null,Re=null,sn=null;return{setTest:function(me){G||(me?lt(i.STENCIL_TEST):ct(i.STENCIL_TEST))},setMask:function(me){Tt!==me&&!G&&(i.stencilMask(me),Tt=me)},setFunc:function(me,In,qn){(it!==me||dt!==In||It!==qn)&&(i.stencilFunc(me,In,qn),it=me,dt=In,It=qn)},setOp:function(me,In,qn){(Ct!==me||Qt!==In||Re!==qn)&&(i.stencilOp(me,In,qn),Ct=me,Qt=In,Re=qn)},setLocked:function(me){G=me},setClear:function(me){sn!==me&&(i.clearStencil(me),sn=me)},reset:function(){G=!1,Tt=null,it=null,dt=null,It=null,Ct=null,Qt=null,Re=null,sn=null}}}const r=new e,o=new n,a=new s,c=new WeakMap,l=new WeakMap;let h={},d={},u=new WeakMap,f=[],g=null,_=!1,p=null,m=null,M=null,y=null,v=null,x=null,w=null,E=new k(0,0,0),T=0,S=!1,b=null,C=null,D=null,N=null,B=null;const Y=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let z=!1,P=0;const F=i.getParameter(i.VERSION);F.indexOf("WebGL")!==-1?(P=parseFloat(/^WebGL (\d)/.exec(F)[1]),z=P>=1):F.indexOf("OpenGL ES")!==-1&&(P=parseFloat(/^OpenGL ES (\d)/.exec(F)[1]),z=P>=2);let j=null,tt={};const pt=i.getParameter(i.SCISSOR_BOX),mt=i.getParameter(i.VIEWPORT),ut=new ve().fromArray(pt),H=new ve().fromArray(mt);function nt(G,Tt,it,dt){const It=new Uint8Array(4),Ct=i.createTexture();i.bindTexture(G,Ct),i.texParameteri(G,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(G,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Qt=0;Qt<it;Qt++)G===i.TEXTURE_3D||G===i.TEXTURE_2D_ARRAY?i.texImage3D(Tt,0,i.RGBA,1,1,dt,0,i.RGBA,i.UNSIGNED_BYTE,It):i.texImage2D(Tt+Qt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,It);return Ct}const ft={};ft[i.TEXTURE_2D]=nt(i.TEXTURE_2D,i.TEXTURE_2D,1),ft[i.TEXTURE_CUBE_MAP]=nt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),ft[i.TEXTURE_2D_ARRAY]=nt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),ft[i.TEXTURE_3D]=nt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),lt(i.DEPTH_TEST),o.setFunc(Os),Et(!1),Pt(Kl),lt(i.CULL_FACE),U(ri);function lt(G){h[G]!==!0&&(i.enable(G),h[G]=!0)}function ct(G){h[G]!==!1&&(i.disable(G),h[G]=!1)}function xt(G,Tt){return d[G]!==Tt?(i.bindFramebuffer(G,Tt),d[G]=Tt,G===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=Tt),G===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=Tt),!0):!1}function Z(G,Tt){let it=f,dt=!1;if(G){it=u.get(Tt),it===void 0&&(it=[],u.set(Tt,it));const It=G.textures;if(it.length!==It.length||it[0]!==i.COLOR_ATTACHMENT0){for(let Ct=0,Qt=It.length;Ct<Qt;Ct++)it[Ct]=i.COLOR_ATTACHMENT0+Ct;it.length=It.length,dt=!0}}else it[0]!==i.BACK&&(it[0]=i.BACK,dt=!0);dt&&i.drawBuffers(it)}function st(G){return g!==G?(i.useProgram(G),g=G,!0):!1}const at={[zi]:i.FUNC_ADD,[Mp]:i.FUNC_SUBTRACT,[xp]:i.FUNC_REVERSE_SUBTRACT};at[yp]=i.MIN,at[wp]=i.MAX;const St={[Sp]:i.ZERO,[bp]:i.ONE,[Ep]:i.SRC_COLOR,[ac]:i.SRC_ALPHA,[Ip]:i.SRC_ALPHA_SATURATE,[Rp]:i.DST_COLOR,[Ap]:i.DST_ALPHA,[Tp]:i.ONE_MINUS_SRC_COLOR,[cc]:i.ONE_MINUS_SRC_ALPHA,[Pp]:i.ONE_MINUS_DST_COLOR,[Cp]:i.ONE_MINUS_DST_ALPHA,[Lp]:i.CONSTANT_COLOR,[Dp]:i.ONE_MINUS_CONSTANT_COLOR,[Up]:i.CONSTANT_ALPHA,[Np]:i.ONE_MINUS_CONSTANT_ALPHA};function U(G,Tt,it,dt,It,Ct,Qt,Re,sn,me){if(G===ri){_===!0&&(ct(i.BLEND),_=!1);return}if(_===!1&&(lt(i.BLEND),_=!0),G!==vp){if(G!==p||me!==S){if((m!==zi||v!==zi)&&(i.blendEquation(i.FUNC_ADD),m=zi,v=zi),me)switch(G){case Ls:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ze:i.blendFunc(i.ONE,i.ONE);break;case No:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Jl:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",G);break}else switch(G){case Ls:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ze:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case No:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Jl:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",G);break}M=null,y=null,x=null,w=null,E.set(0,0,0),T=0,p=G,S=me}return}It=It||Tt,Ct=Ct||it,Qt=Qt||dt,(Tt!==m||It!==v)&&(i.blendEquationSeparate(at[Tt],at[It]),m=Tt,v=It),(it!==M||dt!==y||Ct!==x||Qt!==w)&&(i.blendFuncSeparate(St[it],St[dt],St[Ct],St[Qt]),M=it,y=dt,x=Ct,w=Qt),(Re.equals(E)===!1||sn!==T)&&(i.blendColor(Re.r,Re.g,Re.b,sn),E.copy(Re),T=sn),p=G,S=!1}function Ft(G,Tt){G.side===Qe?ct(i.CULL_FACE):lt(i.CULL_FACE);let it=G.side===cn;Tt&&(it=!it),Et(it),G.blending===Ls&&G.transparent===!1?U(ri):U(G.blending,G.blendEquation,G.blendSrc,G.blendDst,G.blendEquationAlpha,G.blendSrcAlpha,G.blendDstAlpha,G.blendColor,G.blendAlpha,G.premultipliedAlpha),o.setFunc(G.depthFunc),o.setTest(G.depthTest),o.setMask(G.depthWrite),r.setMask(G.colorWrite);const dt=G.stencilWrite;a.setTest(dt),dt&&(a.setMask(G.stencilWriteMask),a.setFunc(G.stencilFunc,G.stencilRef,G.stencilFuncMask),a.setOp(G.stencilFail,G.stencilZFail,G.stencilZPass)),Vt(G.polygonOffset,G.polygonOffsetFactor,G.polygonOffsetUnits),G.alphaToCoverage===!0?lt(i.SAMPLE_ALPHA_TO_COVERAGE):ct(i.SAMPLE_ALPHA_TO_COVERAGE)}function Et(G){b!==G&&(G?i.frontFace(i.CW):i.frontFace(i.CCW),b=G)}function Pt(G){G!==gp?(lt(i.CULL_FACE),G!==C&&(G===Kl?i.cullFace(i.BACK):G===_p?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):ct(i.CULL_FACE),C=G}function wt(G){G!==D&&(z&&i.lineWidth(G),D=G)}function Vt(G,Tt,it){G?(lt(i.POLYGON_OFFSET_FILL),(N!==Tt||B!==it)&&(i.polygonOffset(Tt,it),N=Tt,B=it)):ct(i.POLYGON_OFFSET_FILL)}function yt(G){G?lt(i.SCISSOR_TEST):ct(i.SCISSOR_TEST)}function I(G){G===void 0&&(G=i.TEXTURE0+Y-1),j!==G&&(i.activeTexture(G),j=G)}function A(G,Tt,it){it===void 0&&(j===null?it=i.TEXTURE0+Y-1:it=j);let dt=tt[it];dt===void 0&&(dt={type:void 0,texture:void 0},tt[it]=dt),(dt.type!==G||dt.texture!==Tt)&&(j!==it&&(i.activeTexture(it),j=it),i.bindTexture(G,Tt||ft[G]),dt.type=G,dt.texture=Tt)}function q(){const G=tt[j];G!==void 0&&G.type!==void 0&&(i.bindTexture(G.type,null),G.type=void 0,G.texture=void 0)}function ot(){try{i.compressedTexImage2D.apply(i,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function ht(){try{i.compressedTexImage3D.apply(i,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function rt(){try{i.texSubImage2D.apply(i,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Bt(){try{i.texSubImage3D.apply(i,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function At(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Dt(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function le(){try{i.texStorage2D.apply(i,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function _t(){try{i.texStorage3D.apply(i,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Ut(){try{i.texImage2D.apply(i,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Yt(){try{i.texImage3D.apply(i,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function $t(G){ut.equals(G)===!1&&(i.scissor(G.x,G.y,G.z,G.w),ut.copy(G))}function Nt(G){H.equals(G)===!1&&(i.viewport(G.x,G.y,G.z,G.w),H.copy(G))}function oe(G,Tt){let it=l.get(Tt);it===void 0&&(it=new WeakMap,l.set(Tt,it));let dt=it.get(G);dt===void 0&&(dt=i.getUniformBlockIndex(Tt,G.name),it.set(G,dt))}function ie(G,Tt){const dt=l.get(Tt).get(G);c.get(Tt)!==dt&&(i.uniformBlockBinding(Tt,dt,G.__bindingPointIndex),c.set(Tt,dt))}function we(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},j=null,tt={},d={},u=new WeakMap,f=[],g=null,_=!1,p=null,m=null,M=null,y=null,v=null,x=null,w=null,E=new k(0,0,0),T=0,S=!1,b=null,C=null,D=null,N=null,B=null,ut.set(0,0,i.canvas.width,i.canvas.height),H.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:lt,disable:ct,bindFramebuffer:xt,drawBuffers:Z,useProgram:st,setBlending:U,setMaterial:Ft,setFlipSided:Et,setCullFace:Pt,setLineWidth:wt,setPolygonOffset:Vt,setScissorTest:yt,activeTexture:I,bindTexture:A,unbindTexture:q,compressedTexImage2D:ot,compressedTexImage3D:ht,texImage2D:Ut,texImage3D:Yt,updateUBOMapping:oe,uniformBlockBinding:ie,texStorage2D:le,texStorage3D:_t,texSubImage2D:rt,texSubImage3D:Bt,compressedTexSubImage2D:At,compressedTexSubImage3D:Dt,scissor:$t,viewport:Nt,reset:we}}function Xh(i,t,e,n){const s=j1(n);switch(e){case Td:return i*t;case Cd:return i*t;case Rd:return i*t*2;case vl:return i*t/s.components*s.byteLength;case Ml:return i*t/s.components*s.byteLength;case Pd:return i*t*2/s.components*s.byteLength;case xl:return i*t*2/s.components*s.byteLength;case Ad:return i*t*3/s.components*s.byteLength;case Bn:return i*t*4/s.components*s.byteLength;case yl:return i*t*4/s.components*s.byteLength;case xo:case yo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case wo:case So:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case xc:case wc:return Math.max(i,16)*Math.max(t,8)/4;case Mc:case yc:return Math.max(i,8)*Math.max(t,8)/2;case Sc:case bc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Ec:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Tc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ac:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Cc:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Rc:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Pc:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Ic:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Lc:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Dc:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Uc:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Nc:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Fc:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Bc:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Oc:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case zc:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case bo:case kc:case Hc:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Id:case Gc:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Vc:case Wc:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function j1(i){switch(i){case hi:case Sd:return{byteLength:1,components:1};case wr:case bd:case oi:return{byteLength:2,components:1};case gl:case _l:return{byteLength:2,components:4};case Ki:case ml:case Wn:return{byteLength:4,components:1};case Ed:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function K1(i,t,e,n,s,r,o){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Xt,h=new WeakMap;let d;const u=new WeakMap;let f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(I,A){return f?new OffscreenCanvas(I,A):Bo("canvas")}function _(I,A,q){let ot=1;const ht=yt(I);if((ht.width>q||ht.height>q)&&(ot=q/Math.max(ht.width,ht.height)),ot<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){const rt=Math.floor(ot*ht.width),Bt=Math.floor(ot*ht.height);d===void 0&&(d=g(rt,Bt));const At=A?g(rt,Bt):d;return At.width=rt,At.height=Bt,At.getContext("2d").drawImage(I,0,0,rt,Bt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ht.width+"x"+ht.height+") to ("+rt+"x"+Bt+")."),At}else return"data"in I&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ht.width+"x"+ht.height+")."),I;return I}function p(I){return I.generateMipmaps}function m(I){i.generateMipmap(I)}function M(I){return I.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?i.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function y(I,A,q,ot,ht=!1){if(I!==null){if(i[I]!==void 0)return i[I];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let rt=A;if(A===i.RED&&(q===i.FLOAT&&(rt=i.R32F),q===i.HALF_FLOAT&&(rt=i.R16F),q===i.UNSIGNED_BYTE&&(rt=i.R8)),A===i.RED_INTEGER&&(q===i.UNSIGNED_BYTE&&(rt=i.R8UI),q===i.UNSIGNED_SHORT&&(rt=i.R16UI),q===i.UNSIGNED_INT&&(rt=i.R32UI),q===i.BYTE&&(rt=i.R8I),q===i.SHORT&&(rt=i.R16I),q===i.INT&&(rt=i.R32I)),A===i.RG&&(q===i.FLOAT&&(rt=i.RG32F),q===i.HALF_FLOAT&&(rt=i.RG16F),q===i.UNSIGNED_BYTE&&(rt=i.RG8)),A===i.RG_INTEGER&&(q===i.UNSIGNED_BYTE&&(rt=i.RG8UI),q===i.UNSIGNED_SHORT&&(rt=i.RG16UI),q===i.UNSIGNED_INT&&(rt=i.RG32UI),q===i.BYTE&&(rt=i.RG8I),q===i.SHORT&&(rt=i.RG16I),q===i.INT&&(rt=i.RG32I)),A===i.RGB_INTEGER&&(q===i.UNSIGNED_BYTE&&(rt=i.RGB8UI),q===i.UNSIGNED_SHORT&&(rt=i.RGB16UI),q===i.UNSIGNED_INT&&(rt=i.RGB32UI),q===i.BYTE&&(rt=i.RGB8I),q===i.SHORT&&(rt=i.RGB16I),q===i.INT&&(rt=i.RGB32I)),A===i.RGBA_INTEGER&&(q===i.UNSIGNED_BYTE&&(rt=i.RGBA8UI),q===i.UNSIGNED_SHORT&&(rt=i.RGBA16UI),q===i.UNSIGNED_INT&&(rt=i.RGBA32UI),q===i.BYTE&&(rt=i.RGBA8I),q===i.SHORT&&(rt=i.RGBA16I),q===i.INT&&(rt=i.RGBA32I)),A===i.RGB&&q===i.UNSIGNED_INT_5_9_9_9_REV&&(rt=i.RGB9_E5),A===i.RGBA){const Bt=ht?Zo:ae.getTransfer(ot);q===i.FLOAT&&(rt=i.RGBA32F),q===i.HALF_FLOAT&&(rt=i.RGBA16F),q===i.UNSIGNED_BYTE&&(rt=Bt===_e?i.SRGB8_ALPHA8:i.RGBA8),q===i.UNSIGNED_SHORT_4_4_4_4&&(rt=i.RGBA4),q===i.UNSIGNED_SHORT_5_5_5_1&&(rt=i.RGB5_A1)}return(rt===i.R16F||rt===i.R32F||rt===i.RG16F||rt===i.RG32F||rt===i.RGBA16F||rt===i.RGBA32F)&&t.get("EXT_color_buffer_float"),rt}function v(I,A){let q;return I?A===null||A===Ki||A===Hs?q=i.DEPTH24_STENCIL8:A===Wn?q=i.DEPTH32F_STENCIL8:A===wr&&(q=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===Ki||A===Hs?q=i.DEPTH_COMPONENT24:A===Wn?q=i.DEPTH_COMPONENT32F:A===wr&&(q=i.DEPTH_COMPONENT16),q}function x(I,A){return p(I)===!0||I.isFramebufferTexture&&I.minFilter!==Sn&&I.minFilter!==Vn?Math.log2(Math.max(A.width,A.height))+1:I.mipmaps!==void 0&&I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?A.mipmaps.length:1}function w(I){const A=I.target;A.removeEventListener("dispose",w),T(A),A.isVideoTexture&&h.delete(A)}function E(I){const A=I.target;A.removeEventListener("dispose",E),b(A)}function T(I){const A=n.get(I);if(A.__webglInit===void 0)return;const q=I.source,ot=u.get(q);if(ot){const ht=ot[A.__cacheKey];ht.usedTimes--,ht.usedTimes===0&&S(I),Object.keys(ot).length===0&&u.delete(q)}n.remove(I)}function S(I){const A=n.get(I);i.deleteTexture(A.__webglTexture);const q=I.source,ot=u.get(q);delete ot[A.__cacheKey],o.memory.textures--}function b(I){const A=n.get(I);if(I.depthTexture&&(I.depthTexture.dispose(),n.remove(I.depthTexture)),I.isWebGLCubeRenderTarget)for(let ot=0;ot<6;ot++){if(Array.isArray(A.__webglFramebuffer[ot]))for(let ht=0;ht<A.__webglFramebuffer[ot].length;ht++)i.deleteFramebuffer(A.__webglFramebuffer[ot][ht]);else i.deleteFramebuffer(A.__webglFramebuffer[ot]);A.__webglDepthbuffer&&i.deleteRenderbuffer(A.__webglDepthbuffer[ot])}else{if(Array.isArray(A.__webglFramebuffer))for(let ot=0;ot<A.__webglFramebuffer.length;ot++)i.deleteFramebuffer(A.__webglFramebuffer[ot]);else i.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&i.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&i.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let ot=0;ot<A.__webglColorRenderbuffer.length;ot++)A.__webglColorRenderbuffer[ot]&&i.deleteRenderbuffer(A.__webglColorRenderbuffer[ot]);A.__webglDepthRenderbuffer&&i.deleteRenderbuffer(A.__webglDepthRenderbuffer)}const q=I.textures;for(let ot=0,ht=q.length;ot<ht;ot++){const rt=n.get(q[ot]);rt.__webglTexture&&(i.deleteTexture(rt.__webglTexture),o.memory.textures--),n.remove(q[ot])}n.remove(I)}let C=0;function D(){C=0}function N(){const I=C;return I>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+I+" texture units while this GPU supports only "+s.maxTextures),C+=1,I}function B(I){const A=[];return A.push(I.wrapS),A.push(I.wrapT),A.push(I.wrapR||0),A.push(I.magFilter),A.push(I.minFilter),A.push(I.anisotropy),A.push(I.internalFormat),A.push(I.format),A.push(I.type),A.push(I.generateMipmaps),A.push(I.premultiplyAlpha),A.push(I.flipY),A.push(I.unpackAlignment),A.push(I.colorSpace),A.join()}function Y(I,A){const q=n.get(I);if(I.isVideoTexture&&wt(I),I.isRenderTargetTexture===!1&&I.version>0&&q.__version!==I.version){const ot=I.image;if(ot===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ot.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{H(q,I,A);return}}e.bindTexture(i.TEXTURE_2D,q.__webglTexture,i.TEXTURE0+A)}function z(I,A){const q=n.get(I);if(I.version>0&&q.__version!==I.version){H(q,I,A);return}e.bindTexture(i.TEXTURE_2D_ARRAY,q.__webglTexture,i.TEXTURE0+A)}function P(I,A){const q=n.get(I);if(I.version>0&&q.__version!==I.version){H(q,I,A);return}e.bindTexture(i.TEXTURE_3D,q.__webglTexture,i.TEXTURE0+A)}function F(I,A){const q=n.get(I);if(I.version>0&&q.__version!==I.version){nt(q,I,A);return}e.bindTexture(i.TEXTURE_CUBE_MAP,q.__webglTexture,i.TEXTURE0+A)}const j={[yr]:i.REPEAT,[Vi]:i.CLAMP_TO_EDGE,[vc]:i.MIRRORED_REPEAT},tt={[Sn]:i.NEAREST,[zp]:i.NEAREST_MIPMAP_NEAREST,[Dr]:i.NEAREST_MIPMAP_LINEAR,[Vn]:i.LINEAR,[ra]:i.LINEAR_MIPMAP_NEAREST,[Wi]:i.LINEAR_MIPMAP_LINEAR},pt={[Vp]:i.NEVER,[Zp]:i.ALWAYS,[Wp]:i.LESS,[Dd]:i.LEQUAL,[Xp]:i.EQUAL,[$p]:i.GEQUAL,[Yp]:i.GREATER,[qp]:i.NOTEQUAL};function mt(I,A){if(A.type===Wn&&t.has("OES_texture_float_linear")===!1&&(A.magFilter===Vn||A.magFilter===ra||A.magFilter===Dr||A.magFilter===Wi||A.minFilter===Vn||A.minFilter===ra||A.minFilter===Dr||A.minFilter===Wi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(I,i.TEXTURE_WRAP_S,j[A.wrapS]),i.texParameteri(I,i.TEXTURE_WRAP_T,j[A.wrapT]),(I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY)&&i.texParameteri(I,i.TEXTURE_WRAP_R,j[A.wrapR]),i.texParameteri(I,i.TEXTURE_MAG_FILTER,tt[A.magFilter]),i.texParameteri(I,i.TEXTURE_MIN_FILTER,tt[A.minFilter]),A.compareFunction&&(i.texParameteri(I,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(I,i.TEXTURE_COMPARE_FUNC,pt[A.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===Sn||A.minFilter!==Dr&&A.minFilter!==Wi||A.type===Wn&&t.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||n.get(A).__currentAnisotropy){const q=t.get("EXT_texture_filter_anisotropic");i.texParameterf(I,q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,s.getMaxAnisotropy())),n.get(A).__currentAnisotropy=A.anisotropy}}}function ut(I,A){let q=!1;I.__webglInit===void 0&&(I.__webglInit=!0,A.addEventListener("dispose",w));const ot=A.source;let ht=u.get(ot);ht===void 0&&(ht={},u.set(ot,ht));const rt=B(A);if(rt!==I.__cacheKey){ht[rt]===void 0&&(ht[rt]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,q=!0),ht[rt].usedTimes++;const Bt=ht[I.__cacheKey];Bt!==void 0&&(ht[I.__cacheKey].usedTimes--,Bt.usedTimes===0&&S(A)),I.__cacheKey=rt,I.__webglTexture=ht[rt].texture}return q}function H(I,A,q){let ot=i.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(ot=i.TEXTURE_2D_ARRAY),A.isData3DTexture&&(ot=i.TEXTURE_3D);const ht=ut(I,A),rt=A.source;e.bindTexture(ot,I.__webglTexture,i.TEXTURE0+q);const Bt=n.get(rt);if(rt.version!==Bt.__version||ht===!0){e.activeTexture(i.TEXTURE0+q);const At=ae.getPrimaries(ae.workingColorSpace),Dt=A.colorSpace===ei?null:ae.getPrimaries(A.colorSpace),le=A.colorSpace===ei||At===Dt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,A.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,A.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,le);let _t=_(A.image,!1,s.maxTextureSize);_t=Vt(A,_t);const Ut=r.convert(A.format,A.colorSpace),Yt=r.convert(A.type);let $t=y(A.internalFormat,Ut,Yt,A.colorSpace,A.isVideoTexture);mt(ot,A);let Nt;const oe=A.mipmaps,ie=A.isVideoTexture!==!0,we=Bt.__version===void 0||ht===!0,G=rt.dataReady,Tt=x(A,_t);if(A.isDepthTexture)$t=v(A.format===Gs,A.type),we&&(ie?e.texStorage2D(i.TEXTURE_2D,1,$t,_t.width,_t.height):e.texImage2D(i.TEXTURE_2D,0,$t,_t.width,_t.height,0,Ut,Yt,null));else if(A.isDataTexture)if(oe.length>0){ie&&we&&e.texStorage2D(i.TEXTURE_2D,Tt,$t,oe[0].width,oe[0].height);for(let it=0,dt=oe.length;it<dt;it++)Nt=oe[it],ie?G&&e.texSubImage2D(i.TEXTURE_2D,it,0,0,Nt.width,Nt.height,Ut,Yt,Nt.data):e.texImage2D(i.TEXTURE_2D,it,$t,Nt.width,Nt.height,0,Ut,Yt,Nt.data);A.generateMipmaps=!1}else ie?(we&&e.texStorage2D(i.TEXTURE_2D,Tt,$t,_t.width,_t.height),G&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,_t.width,_t.height,Ut,Yt,_t.data)):e.texImage2D(i.TEXTURE_2D,0,$t,_t.width,_t.height,0,Ut,Yt,_t.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){ie&&we&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Tt,$t,oe[0].width,oe[0].height,_t.depth);for(let it=0,dt=oe.length;it<dt;it++)if(Nt=oe[it],A.format!==Bn)if(Ut!==null)if(ie){if(G)if(A.layerUpdates.size>0){const It=Xh(Nt.width,Nt.height,A.format,A.type);for(const Ct of A.layerUpdates){const Qt=Nt.data.subarray(Ct*It/Nt.data.BYTES_PER_ELEMENT,(Ct+1)*It/Nt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,it,0,0,Ct,Nt.width,Nt.height,1,Ut,Qt)}A.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,it,0,0,0,Nt.width,Nt.height,_t.depth,Ut,Nt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,it,$t,Nt.width,Nt.height,_t.depth,0,Nt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ie?G&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,it,0,0,0,Nt.width,Nt.height,_t.depth,Ut,Yt,Nt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,it,$t,Nt.width,Nt.height,_t.depth,0,Ut,Yt,Nt.data)}else{ie&&we&&e.texStorage2D(i.TEXTURE_2D,Tt,$t,oe[0].width,oe[0].height);for(let it=0,dt=oe.length;it<dt;it++)Nt=oe[it],A.format!==Bn?Ut!==null?ie?G&&e.compressedTexSubImage2D(i.TEXTURE_2D,it,0,0,Nt.width,Nt.height,Ut,Nt.data):e.compressedTexImage2D(i.TEXTURE_2D,it,$t,Nt.width,Nt.height,0,Nt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ie?G&&e.texSubImage2D(i.TEXTURE_2D,it,0,0,Nt.width,Nt.height,Ut,Yt,Nt.data):e.texImage2D(i.TEXTURE_2D,it,$t,Nt.width,Nt.height,0,Ut,Yt,Nt.data)}else if(A.isDataArrayTexture)if(ie){if(we&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Tt,$t,_t.width,_t.height,_t.depth),G)if(A.layerUpdates.size>0){const it=Xh(_t.width,_t.height,A.format,A.type);for(const dt of A.layerUpdates){const It=_t.data.subarray(dt*it/_t.data.BYTES_PER_ELEMENT,(dt+1)*it/_t.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,dt,_t.width,_t.height,1,Ut,Yt,It)}A.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,_t.width,_t.height,_t.depth,Ut,Yt,_t.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,$t,_t.width,_t.height,_t.depth,0,Ut,Yt,_t.data);else if(A.isData3DTexture)ie?(we&&e.texStorage3D(i.TEXTURE_3D,Tt,$t,_t.width,_t.height,_t.depth),G&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,_t.width,_t.height,_t.depth,Ut,Yt,_t.data)):e.texImage3D(i.TEXTURE_3D,0,$t,_t.width,_t.height,_t.depth,0,Ut,Yt,_t.data);else if(A.isFramebufferTexture){if(we)if(ie)e.texStorage2D(i.TEXTURE_2D,Tt,$t,_t.width,_t.height);else{let it=_t.width,dt=_t.height;for(let It=0;It<Tt;It++)e.texImage2D(i.TEXTURE_2D,It,$t,it,dt,0,Ut,Yt,null),it>>=1,dt>>=1}}else if(oe.length>0){if(ie&&we){const it=yt(oe[0]);e.texStorage2D(i.TEXTURE_2D,Tt,$t,it.width,it.height)}for(let it=0,dt=oe.length;it<dt;it++)Nt=oe[it],ie?G&&e.texSubImage2D(i.TEXTURE_2D,it,0,0,Ut,Yt,Nt):e.texImage2D(i.TEXTURE_2D,it,$t,Ut,Yt,Nt);A.generateMipmaps=!1}else if(ie){if(we){const it=yt(_t);e.texStorage2D(i.TEXTURE_2D,Tt,$t,it.width,it.height)}G&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Ut,Yt,_t)}else e.texImage2D(i.TEXTURE_2D,0,$t,Ut,Yt,_t);p(A)&&m(ot),Bt.__version=rt.version,A.onUpdate&&A.onUpdate(A)}I.__version=A.version}function nt(I,A,q){if(A.image.length!==6)return;const ot=ut(I,A),ht=A.source;e.bindTexture(i.TEXTURE_CUBE_MAP,I.__webglTexture,i.TEXTURE0+q);const rt=n.get(ht);if(ht.version!==rt.__version||ot===!0){e.activeTexture(i.TEXTURE0+q);const Bt=ae.getPrimaries(ae.workingColorSpace),At=A.colorSpace===ei?null:ae.getPrimaries(A.colorSpace),Dt=A.colorSpace===ei||Bt===At?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,A.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,A.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Dt);const le=A.isCompressedTexture||A.image[0].isCompressedTexture,_t=A.image[0]&&A.image[0].isDataTexture,Ut=[];for(let dt=0;dt<6;dt++)!le&&!_t?Ut[dt]=_(A.image[dt],!0,s.maxCubemapSize):Ut[dt]=_t?A.image[dt].image:A.image[dt],Ut[dt]=Vt(A,Ut[dt]);const Yt=Ut[0],$t=r.convert(A.format,A.colorSpace),Nt=r.convert(A.type),oe=y(A.internalFormat,$t,Nt,A.colorSpace),ie=A.isVideoTexture!==!0,we=rt.__version===void 0||ot===!0,G=ht.dataReady;let Tt=x(A,Yt);mt(i.TEXTURE_CUBE_MAP,A);let it;if(le){ie&&we&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Tt,oe,Yt.width,Yt.height);for(let dt=0;dt<6;dt++){it=Ut[dt].mipmaps;for(let It=0;It<it.length;It++){const Ct=it[It];A.format!==Bn?$t!==null?ie?G&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,It,0,0,Ct.width,Ct.height,$t,Ct.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,It,oe,Ct.width,Ct.height,0,Ct.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ie?G&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,It,0,0,Ct.width,Ct.height,$t,Nt,Ct.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,It,oe,Ct.width,Ct.height,0,$t,Nt,Ct.data)}}}else{if(it=A.mipmaps,ie&&we){it.length>0&&Tt++;const dt=yt(Ut[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Tt,oe,dt.width,dt.height)}for(let dt=0;dt<6;dt++)if(_t){ie?G&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,0,0,0,Ut[dt].width,Ut[dt].height,$t,Nt,Ut[dt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,0,oe,Ut[dt].width,Ut[dt].height,0,$t,Nt,Ut[dt].data);for(let It=0;It<it.length;It++){const Qt=it[It].image[dt].image;ie?G&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,It+1,0,0,Qt.width,Qt.height,$t,Nt,Qt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,It+1,oe,Qt.width,Qt.height,0,$t,Nt,Qt.data)}}else{ie?G&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,0,0,0,$t,Nt,Ut[dt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,0,oe,$t,Nt,Ut[dt]);for(let It=0;It<it.length;It++){const Ct=it[It];ie?G&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,It+1,0,0,$t,Nt,Ct.image[dt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,It+1,oe,$t,Nt,Ct.image[dt])}}}p(A)&&m(i.TEXTURE_CUBE_MAP),rt.__version=ht.version,A.onUpdate&&A.onUpdate(A)}I.__version=A.version}function ft(I,A,q,ot,ht,rt){const Bt=r.convert(q.format,q.colorSpace),At=r.convert(q.type),Dt=y(q.internalFormat,Bt,At,q.colorSpace),le=n.get(A),_t=n.get(q);if(_t.__renderTarget=A,!le.__hasExternalTextures){const Ut=Math.max(1,A.width>>rt),Yt=Math.max(1,A.height>>rt);ht===i.TEXTURE_3D||ht===i.TEXTURE_2D_ARRAY?e.texImage3D(ht,rt,Dt,Ut,Yt,A.depth,0,Bt,At,null):e.texImage2D(ht,rt,Dt,Ut,Yt,0,Bt,At,null)}e.bindFramebuffer(i.FRAMEBUFFER,I),Pt(A)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ot,ht,_t.__webglTexture,0,Et(A)):(ht===i.TEXTURE_2D||ht>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ht<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ot,ht,_t.__webglTexture,rt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function lt(I,A,q){if(i.bindRenderbuffer(i.RENDERBUFFER,I),A.depthBuffer){const ot=A.depthTexture,ht=ot&&ot.isDepthTexture?ot.type:null,rt=v(A.stencilBuffer,ht),Bt=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,At=Et(A);Pt(A)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,At,rt,A.width,A.height):q?i.renderbufferStorageMultisample(i.RENDERBUFFER,At,rt,A.width,A.height):i.renderbufferStorage(i.RENDERBUFFER,rt,A.width,A.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Bt,i.RENDERBUFFER,I)}else{const ot=A.textures;for(let ht=0;ht<ot.length;ht++){const rt=ot[ht],Bt=r.convert(rt.format,rt.colorSpace),At=r.convert(rt.type),Dt=y(rt.internalFormat,Bt,At,rt.colorSpace),le=Et(A);q&&Pt(A)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,le,Dt,A.width,A.height):Pt(A)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,le,Dt,A.width,A.height):i.renderbufferStorage(i.RENDERBUFFER,Dt,A.width,A.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function ct(I,A){if(A&&A.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,I),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const ot=n.get(A.depthTexture);ot.__renderTarget=A,(!ot.__webglTexture||A.depthTexture.image.width!==A.width||A.depthTexture.image.height!==A.height)&&(A.depthTexture.image.width=A.width,A.depthTexture.image.height=A.height,A.depthTexture.needsUpdate=!0),Y(A.depthTexture,0);const ht=ot.__webglTexture,rt=Et(A);if(A.depthTexture.format===Ds)Pt(A)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ht,0,rt):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ht,0);else if(A.depthTexture.format===Gs)Pt(A)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ht,0,rt):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ht,0);else throw new Error("Unknown depthTexture format")}function xt(I){const A=n.get(I),q=I.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==I.depthTexture){const ot=I.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),ot){const ht=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,ot.removeEventListener("dispose",ht)};ot.addEventListener("dispose",ht),A.__depthDisposeCallback=ht}A.__boundDepthTexture=ot}if(I.depthTexture&&!A.__autoAllocateDepthBuffer){if(q)throw new Error("target.depthTexture not supported in Cube render targets");ct(A.__webglFramebuffer,I)}else if(q){A.__webglDepthbuffer=[];for(let ot=0;ot<6;ot++)if(e.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer[ot]),A.__webglDepthbuffer[ot]===void 0)A.__webglDepthbuffer[ot]=i.createRenderbuffer(),lt(A.__webglDepthbuffer[ot],I,!1);else{const ht=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,rt=A.__webglDepthbuffer[ot];i.bindRenderbuffer(i.RENDERBUFFER,rt),i.framebufferRenderbuffer(i.FRAMEBUFFER,ht,i.RENDERBUFFER,rt)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=i.createRenderbuffer(),lt(A.__webglDepthbuffer,I,!1);else{const ot=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ht=A.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ht),i.framebufferRenderbuffer(i.FRAMEBUFFER,ot,i.RENDERBUFFER,ht)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Z(I,A,q){const ot=n.get(I);A!==void 0&&ft(ot.__webglFramebuffer,I,I.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),q!==void 0&&xt(I)}function st(I){const A=I.texture,q=n.get(I),ot=n.get(A);I.addEventListener("dispose",E);const ht=I.textures,rt=I.isWebGLCubeRenderTarget===!0,Bt=ht.length>1;if(Bt||(ot.__webglTexture===void 0&&(ot.__webglTexture=i.createTexture()),ot.__version=A.version,o.memory.textures++),rt){q.__webglFramebuffer=[];for(let At=0;At<6;At++)if(A.mipmaps&&A.mipmaps.length>0){q.__webglFramebuffer[At]=[];for(let Dt=0;Dt<A.mipmaps.length;Dt++)q.__webglFramebuffer[At][Dt]=i.createFramebuffer()}else q.__webglFramebuffer[At]=i.createFramebuffer()}else{if(A.mipmaps&&A.mipmaps.length>0){q.__webglFramebuffer=[];for(let At=0;At<A.mipmaps.length;At++)q.__webglFramebuffer[At]=i.createFramebuffer()}else q.__webglFramebuffer=i.createFramebuffer();if(Bt)for(let At=0,Dt=ht.length;At<Dt;At++){const le=n.get(ht[At]);le.__webglTexture===void 0&&(le.__webglTexture=i.createTexture(),o.memory.textures++)}if(I.samples>0&&Pt(I)===!1){q.__webglMultisampledFramebuffer=i.createFramebuffer(),q.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,q.__webglMultisampledFramebuffer);for(let At=0;At<ht.length;At++){const Dt=ht[At];q.__webglColorRenderbuffer[At]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,q.__webglColorRenderbuffer[At]);const le=r.convert(Dt.format,Dt.colorSpace),_t=r.convert(Dt.type),Ut=y(Dt.internalFormat,le,_t,Dt.colorSpace,I.isXRRenderTarget===!0),Yt=Et(I);i.renderbufferStorageMultisample(i.RENDERBUFFER,Yt,Ut,I.width,I.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+At,i.RENDERBUFFER,q.__webglColorRenderbuffer[At])}i.bindRenderbuffer(i.RENDERBUFFER,null),I.depthBuffer&&(q.__webglDepthRenderbuffer=i.createRenderbuffer(),lt(q.__webglDepthRenderbuffer,I,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(rt){e.bindTexture(i.TEXTURE_CUBE_MAP,ot.__webglTexture),mt(i.TEXTURE_CUBE_MAP,A);for(let At=0;At<6;At++)if(A.mipmaps&&A.mipmaps.length>0)for(let Dt=0;Dt<A.mipmaps.length;Dt++)ft(q.__webglFramebuffer[At][Dt],I,A,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+At,Dt);else ft(q.__webglFramebuffer[At],I,A,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+At,0);p(A)&&m(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Bt){for(let At=0,Dt=ht.length;At<Dt;At++){const le=ht[At],_t=n.get(le);e.bindTexture(i.TEXTURE_2D,_t.__webglTexture),mt(i.TEXTURE_2D,le),ft(q.__webglFramebuffer,I,le,i.COLOR_ATTACHMENT0+At,i.TEXTURE_2D,0),p(le)&&m(i.TEXTURE_2D)}e.unbindTexture()}else{let At=i.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(At=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(At,ot.__webglTexture),mt(At,A),A.mipmaps&&A.mipmaps.length>0)for(let Dt=0;Dt<A.mipmaps.length;Dt++)ft(q.__webglFramebuffer[Dt],I,A,i.COLOR_ATTACHMENT0,At,Dt);else ft(q.__webglFramebuffer,I,A,i.COLOR_ATTACHMENT0,At,0);p(A)&&m(At),e.unbindTexture()}I.depthBuffer&&xt(I)}function at(I){const A=I.textures;for(let q=0,ot=A.length;q<ot;q++){const ht=A[q];if(p(ht)){const rt=M(I),Bt=n.get(ht).__webglTexture;e.bindTexture(rt,Bt),m(rt),e.unbindTexture()}}}const St=[],U=[];function Ft(I){if(I.samples>0){if(Pt(I)===!1){const A=I.textures,q=I.width,ot=I.height;let ht=i.COLOR_BUFFER_BIT;const rt=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Bt=n.get(I),At=A.length>1;if(At)for(let Dt=0;Dt<A.length;Dt++)e.bindFramebuffer(i.FRAMEBUFFER,Bt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Dt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Bt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Dt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Bt.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Bt.__webglFramebuffer);for(let Dt=0;Dt<A.length;Dt++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(ht|=i.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(ht|=i.STENCIL_BUFFER_BIT)),At){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Bt.__webglColorRenderbuffer[Dt]);const le=n.get(A[Dt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,le,0)}i.blitFramebuffer(0,0,q,ot,0,0,q,ot,ht,i.NEAREST),c===!0&&(St.length=0,U.length=0,St.push(i.COLOR_ATTACHMENT0+Dt),I.depthBuffer&&I.resolveDepthBuffer===!1&&(St.push(rt),U.push(rt),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,U)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,St))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),At)for(let Dt=0;Dt<A.length;Dt++){e.bindFramebuffer(i.FRAMEBUFFER,Bt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Dt,i.RENDERBUFFER,Bt.__webglColorRenderbuffer[Dt]);const le=n.get(A[Dt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Bt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Dt,i.TEXTURE_2D,le,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Bt.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.resolveDepthBuffer===!1&&c){const A=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[A])}}}function Et(I){return Math.min(s.maxSamples,I.samples)}function Pt(I){const A=n.get(I);return I.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function wt(I){const A=o.render.frame;h.get(I)!==A&&(h.set(I,A),I.update())}function Vt(I,A){const q=I.colorSpace,ot=I.format,ht=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||q!==qs&&q!==ei&&(ae.getTransfer(q)===_e?(ot!==Bn||ht!==hi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",q)),A}function yt(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(l.width=I.naturalWidth||I.width,l.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(l.width=I.displayWidth,l.height=I.displayHeight):(l.width=I.width,l.height=I.height),l}this.allocateTextureUnit=N,this.resetTextureUnits=D,this.setTexture2D=Y,this.setTexture2DArray=z,this.setTexture3D=P,this.setTextureCube=F,this.rebindTextures=Z,this.setupRenderTarget=st,this.updateRenderTargetMipmap=at,this.updateMultisampleRenderTarget=Ft,this.setupDepthRenderbuffer=xt,this.setupFrameBufferTexture=ft,this.useMultisampledRTT=Pt}function J1(i,t){function e(n,s=ei){let r;const o=ae.getTransfer(s);if(n===hi)return i.UNSIGNED_BYTE;if(n===gl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===_l)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Ed)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Sd)return i.BYTE;if(n===bd)return i.SHORT;if(n===wr)return i.UNSIGNED_SHORT;if(n===ml)return i.INT;if(n===Ki)return i.UNSIGNED_INT;if(n===Wn)return i.FLOAT;if(n===oi)return i.HALF_FLOAT;if(n===Td)return i.ALPHA;if(n===Ad)return i.RGB;if(n===Bn)return i.RGBA;if(n===Cd)return i.LUMINANCE;if(n===Rd)return i.LUMINANCE_ALPHA;if(n===Ds)return i.DEPTH_COMPONENT;if(n===Gs)return i.DEPTH_STENCIL;if(n===vl)return i.RED;if(n===Ml)return i.RED_INTEGER;if(n===Pd)return i.RG;if(n===xl)return i.RG_INTEGER;if(n===yl)return i.RGBA_INTEGER;if(n===xo||n===yo||n===wo||n===So)if(o===_e)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===xo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===yo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===wo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===So)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===xo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===yo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===wo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===So)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Mc||n===xc||n===yc||n===wc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Mc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===xc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===yc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===wc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Sc||n===bc||n===Ec)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Sc||n===bc)return o===_e?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Ec)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Tc||n===Ac||n===Cc||n===Rc||n===Pc||n===Ic||n===Lc||n===Dc||n===Uc||n===Nc||n===Fc||n===Bc||n===Oc||n===zc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Tc)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ac)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Cc)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Rc)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Pc)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ic)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Lc)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Dc)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Uc)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Nc)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Fc)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Bc)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Oc)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===zc)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===bo||n===kc||n===Hc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===bo)return o===_e?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===kc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Hc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Id||n===Gc||n===Vc||n===Wc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===bo)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Gc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Vc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Wc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Hs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}class Q1 extends xn{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}}class ke extends He{constructor(){super(),this.isGroup=!0,this.type="Group"}}const tv={type:"move"};class Ua{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ke,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ke,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new L,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new L),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ke,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new L,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new L),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null;const a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(const _ of t.hand.values()){const p=e.getJointPose(_,n),m=this._getHandJoint(l,_);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=p.radius),m.visible=p!==null}const h=l.joints["index-finger-tip"],d=l.joints["thumb-tip"],u=h.position.distanceTo(d.position),f=.02,g=.005;l.inputState.pinching&&u>f+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&u<=f-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(tv)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new ke;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}const ev=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,nv=`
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

}`;class iv{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){const s=new ln,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new tn({vertexShader:ev,fragmentShader:nv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Lt(new mn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class sv extends $s{constructor(t,e){super();const n=this;let s=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,d=null,u=null,f=null,g=null;const _=new iv,p=e.getContextAttributes();let m=null,M=null;const y=[],v=[],x=new Xt;let w=null;const E=new xn;E.viewport=new ve;const T=new xn;T.viewport=new ve;const S=[E,T],b=new Q1;let C=null,D=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(H){let nt=y[H];return nt===void 0&&(nt=new Ua,y[H]=nt),nt.getTargetRaySpace()},this.getControllerGrip=function(H){let nt=y[H];return nt===void 0&&(nt=new Ua,y[H]=nt),nt.getGripSpace()},this.getHand=function(H){let nt=y[H];return nt===void 0&&(nt=new Ua,y[H]=nt),nt.getHandSpace()};function N(H){const nt=v.indexOf(H.inputSource);if(nt===-1)return;const ft=y[nt];ft!==void 0&&(ft.update(H.inputSource,H.frame,l||o),ft.dispatchEvent({type:H.type,data:H.inputSource}))}function B(){s.removeEventListener("select",N),s.removeEventListener("selectstart",N),s.removeEventListener("selectend",N),s.removeEventListener("squeeze",N),s.removeEventListener("squeezestart",N),s.removeEventListener("squeezeend",N),s.removeEventListener("end",B),s.removeEventListener("inputsourceschange",Y);for(let H=0;H<y.length;H++){const nt=v[H];nt!==null&&(v[H]=null,y[H].disconnect(nt))}C=null,D=null,_.reset(),t.setRenderTarget(m),f=null,u=null,d=null,s=null,M=null,ut.stop(),n.isPresenting=!1,t.setPixelRatio(w),t.setSize(x.width,x.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(H){r=H,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(H){a=H,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(H){l=H},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return d},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(H){if(s=H,s!==null){if(m=t.getRenderTarget(),s.addEventListener("select",N),s.addEventListener("selectstart",N),s.addEventListener("selectend",N),s.addEventListener("squeeze",N),s.addEventListener("squeezestart",N),s.addEventListener("squeezeend",N),s.addEventListener("end",B),s.addEventListener("inputsourceschange",Y),p.xrCompatible!==!0&&await e.makeXRCompatible(),w=t.getPixelRatio(),t.getSize(x),s.renderState.layers===void 0){const nt={antialias:p.antialias,alpha:!0,depth:p.depth,stencil:p.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,nt),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),M=new On(f.framebufferWidth,f.framebufferHeight,{format:Bn,type:hi,colorSpace:t.outputColorSpace,stencilBuffer:p.stencil})}else{let nt=null,ft=null,lt=null;p.depth&&(lt=p.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,nt=p.stencil?Gs:Ds,ft=p.stencil?Hs:Ki);const ct={colorFormat:e.RGBA8,depthFormat:lt,scaleFactor:r};d=new XRWebGLBinding(s,e),u=d.createProjectionLayer(ct),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),M=new On(u.textureWidth,u.textureHeight,{format:Bn,type:hi,depthTexture:new Yd(u.textureWidth,u.textureHeight,ft,void 0,void 0,void 0,void 0,void 0,void 0,nt),stencilBuffer:p.stencil,colorSpace:t.outputColorSpace,samples:p.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),ut.setContext(s),ut.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function Y(H){for(let nt=0;nt<H.removed.length;nt++){const ft=H.removed[nt],lt=v.indexOf(ft);lt>=0&&(v[lt]=null,y[lt].disconnect(ft))}for(let nt=0;nt<H.added.length;nt++){const ft=H.added[nt];let lt=v.indexOf(ft);if(lt===-1){for(let xt=0;xt<y.length;xt++)if(xt>=v.length){v.push(ft),lt=xt;break}else if(v[xt]===null){v[xt]=ft,lt=xt;break}if(lt===-1)break}const ct=y[lt];ct&&ct.connect(ft)}}const z=new L,P=new L;function F(H,nt,ft){z.setFromMatrixPosition(nt.matrixWorld),P.setFromMatrixPosition(ft.matrixWorld);const lt=z.distanceTo(P),ct=nt.projectionMatrix.elements,xt=ft.projectionMatrix.elements,Z=ct[14]/(ct[10]-1),st=ct[14]/(ct[10]+1),at=(ct[9]+1)/ct[5],St=(ct[9]-1)/ct[5],U=(ct[8]-1)/ct[0],Ft=(xt[8]+1)/xt[0],Et=Z*U,Pt=Z*Ft,wt=lt/(-U+Ft),Vt=wt*-U;if(nt.matrixWorld.decompose(H.position,H.quaternion,H.scale),H.translateX(Vt),H.translateZ(wt),H.matrixWorld.compose(H.position,H.quaternion,H.scale),H.matrixWorldInverse.copy(H.matrixWorld).invert(),ct[10]===-1)H.projectionMatrix.copy(nt.projectionMatrix),H.projectionMatrixInverse.copy(nt.projectionMatrixInverse);else{const yt=Z+wt,I=st+wt,A=Et-Vt,q=Pt+(lt-Vt),ot=at*st/I*yt,ht=St*st/I*yt;H.projectionMatrix.makePerspective(A,q,ot,ht,yt,I),H.projectionMatrixInverse.copy(H.projectionMatrix).invert()}}function j(H,nt){nt===null?H.matrixWorld.copy(H.matrix):H.matrixWorld.multiplyMatrices(nt.matrixWorld,H.matrix),H.matrixWorldInverse.copy(H.matrixWorld).invert()}this.updateCamera=function(H){if(s===null)return;let nt=H.near,ft=H.far;_.texture!==null&&(_.depthNear>0&&(nt=_.depthNear),_.depthFar>0&&(ft=_.depthFar)),b.near=T.near=E.near=nt,b.far=T.far=E.far=ft,(C!==b.near||D!==b.far)&&(s.updateRenderState({depthNear:b.near,depthFar:b.far}),C=b.near,D=b.far),E.layers.mask=H.layers.mask|2,T.layers.mask=H.layers.mask|4,b.layers.mask=E.layers.mask|T.layers.mask;const lt=H.parent,ct=b.cameras;j(b,lt);for(let xt=0;xt<ct.length;xt++)j(ct[xt],lt);ct.length===2?F(b,E,T):b.projectionMatrix.copy(E.projectionMatrix),tt(H,b,lt)};function tt(H,nt,ft){ft===null?H.matrix.copy(nt.matrixWorld):(H.matrix.copy(ft.matrixWorld),H.matrix.invert(),H.matrix.multiply(nt.matrixWorld)),H.matrix.decompose(H.position,H.quaternion,H.scale),H.updateMatrixWorld(!0),H.projectionMatrix.copy(nt.projectionMatrix),H.projectionMatrixInverse.copy(nt.projectionMatrixInverse),H.isPerspectiveCamera&&(H.fov=Xc*2*Math.atan(1/H.projectionMatrix.elements[5]),H.zoom=1)}this.getCamera=function(){return b},this.getFoveation=function(){if(!(u===null&&f===null))return c},this.setFoveation=function(H){c=H,u!==null&&(u.fixedFoveation=H),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=H)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(b)};let pt=null;function mt(H,nt){if(h=nt.getViewerPose(l||o),g=nt,h!==null){const ft=h.views;f!==null&&(t.setRenderTargetFramebuffer(M,f.framebuffer),t.setRenderTarget(M));let lt=!1;ft.length!==b.cameras.length&&(b.cameras.length=0,lt=!0);for(let xt=0;xt<ft.length;xt++){const Z=ft[xt];let st=null;if(f!==null)st=f.getViewport(Z);else{const St=d.getViewSubImage(u,Z);st=St.viewport,xt===0&&(t.setRenderTargetTextures(M,St.colorTexture,u.ignoreDepthValues?void 0:St.depthStencilTexture),t.setRenderTarget(M))}let at=S[xt];at===void 0&&(at=new xn,at.layers.enable(xt),at.viewport=new ve,S[xt]=at),at.matrix.fromArray(Z.transform.matrix),at.matrix.decompose(at.position,at.quaternion,at.scale),at.projectionMatrix.fromArray(Z.projectionMatrix),at.projectionMatrixInverse.copy(at.projectionMatrix).invert(),at.viewport.set(st.x,st.y,st.width,st.height),xt===0&&(b.matrix.copy(at.matrix),b.matrix.decompose(b.position,b.quaternion,b.scale)),lt===!0&&b.cameras.push(at)}const ct=s.enabledFeatures;if(ct&&ct.includes("depth-sensing")){const xt=d.getDepthInformation(ft[0]);xt&&xt.isValid&&xt.texture&&_.init(t,xt,s.renderState)}}for(let ft=0;ft<y.length;ft++){const lt=v[ft],ct=y[ft];lt!==null&&ct!==void 0&&ct.update(lt,nt,l||o)}pt&&pt(H,nt),nt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:nt}),g=null}const ut=new Xd;ut.setAnimationLoop(mt),this.setAnimationLoop=function(H){pt=H},this.dispose=function(){}}}const Ni=new En,rv=new re;function ov(i,t){function e(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function n(p,m){m.color.getRGB(p.fogColor.value,Gd(i)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function s(p,m,M,y,v){m.isMeshBasicMaterial||m.isMeshLambertMaterial?r(p,m):m.isMeshToonMaterial?(r(p,m),d(p,m)):m.isMeshPhongMaterial?(r(p,m),h(p,m)):m.isMeshStandardMaterial?(r(p,m),u(p,m),m.isMeshPhysicalMaterial&&f(p,m,v)):m.isMeshMatcapMaterial?(r(p,m),g(p,m)):m.isMeshDepthMaterial?r(p,m):m.isMeshDistanceMaterial?(r(p,m),_(p,m)):m.isMeshNormalMaterial?r(p,m):m.isLineBasicMaterial?(o(p,m),m.isLineDashedMaterial&&a(p,m)):m.isPointsMaterial?c(p,m,M,y):m.isSpriteMaterial?l(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,e(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===cn&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,e(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===cn&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,e(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,e(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);const M=t.get(m),y=M.envMap,v=M.envMapRotation;y&&(p.envMap.value=y,Ni.copy(v),Ni.x*=-1,Ni.y*=-1,Ni.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(Ni.y*=-1,Ni.z*=-1),p.envMapRotation.value.setFromMatrix4(rv.makeRotationFromEuler(Ni)),p.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap&&(p.lightMap.value=m.lightMap,p.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,p.lightMapTransform)),m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,p.aoMapTransform))}function o(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform))}function a(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function c(p,m,M,y){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*M,p.scale.value=y*.5,m.map&&(p.map.value=m.map,e(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function l(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function h(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function d(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function u(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,p.roughnessMapTransform)),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function f(p,m,M){p.ior.value=m.ior,m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===cn&&p.clearcoatNormalScale.value.negate())),m.dispersion>0&&(p.dispersion.value=m.dispersion),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=M.texture,p.transmissionSamplerSize.value.set(M.width,M.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,m){m.matcap&&(p.matcap.value=m.matcap)}function _(p,m){const M=t.get(m).light;p.referencePosition.value.setFromMatrixPosition(M.matrixWorld),p.nearDistance.value=M.shadow.camera.near,p.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function av(i,t,e,n){let s={},r={},o=[];const a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(M,y){const v=y.program;n.uniformBlockBinding(M,v)}function l(M,y){let v=s[M.id];v===void 0&&(g(M),v=h(M),s[M.id]=v,M.addEventListener("dispose",p));const x=y.program;n.updateUBOMapping(M,x);const w=t.render.frame;r[M.id]!==w&&(u(M),r[M.id]=w)}function h(M){const y=d();M.__bindingPointIndex=y;const v=i.createBuffer(),x=M.__size,w=M.usage;return i.bindBuffer(i.UNIFORM_BUFFER,v),i.bufferData(i.UNIFORM_BUFFER,x,w),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,y,v),v}function d(){for(let M=0;M<a;M++)if(o.indexOf(M)===-1)return o.push(M),M;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(M){const y=s[M.id],v=M.uniforms,x=M.__cache;i.bindBuffer(i.UNIFORM_BUFFER,y);for(let w=0,E=v.length;w<E;w++){const T=Array.isArray(v[w])?v[w]:[v[w]];for(let S=0,b=T.length;S<b;S++){const C=T[S];if(f(C,w,S,x)===!0){const D=C.__offset,N=Array.isArray(C.value)?C.value:[C.value];let B=0;for(let Y=0;Y<N.length;Y++){const z=N[Y],P=_(z);typeof z=="number"||typeof z=="boolean"?(C.__data[0]=z,i.bufferSubData(i.UNIFORM_BUFFER,D+B,C.__data)):z.isMatrix3?(C.__data[0]=z.elements[0],C.__data[1]=z.elements[1],C.__data[2]=z.elements[2],C.__data[3]=0,C.__data[4]=z.elements[3],C.__data[5]=z.elements[4],C.__data[6]=z.elements[5],C.__data[7]=0,C.__data[8]=z.elements[6],C.__data[9]=z.elements[7],C.__data[10]=z.elements[8],C.__data[11]=0):(z.toArray(C.__data,B),B+=P.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,D,C.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(M,y,v,x){const w=M.value,E=y+"_"+v;if(x[E]===void 0)return typeof w=="number"||typeof w=="boolean"?x[E]=w:x[E]=w.clone(),!0;{const T=x[E];if(typeof w=="number"||typeof w=="boolean"){if(T!==w)return x[E]=w,!0}else if(T.equals(w)===!1)return T.copy(w),!0}return!1}function g(M){const y=M.uniforms;let v=0;const x=16;for(let E=0,T=y.length;E<T;E++){const S=Array.isArray(y[E])?y[E]:[y[E]];for(let b=0,C=S.length;b<C;b++){const D=S[b],N=Array.isArray(D.value)?D.value:[D.value];for(let B=0,Y=N.length;B<Y;B++){const z=N[B],P=_(z),F=v%x,j=F%P.boundary,tt=F+j;v+=j,tt!==0&&x-tt<P.storage&&(v+=x-tt),D.__data=new Float32Array(P.storage/Float32Array.BYTES_PER_ELEMENT),D.__offset=v,v+=P.storage}}}const w=v%x;return w>0&&(v+=x-w),M.__size=v,M.__cache={},this}function _(M){const y={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(y.boundary=4,y.storage=4):M.isVector2?(y.boundary=8,y.storage=8):M.isVector3||M.isColor?(y.boundary=16,y.storage=12):M.isVector4?(y.boundary=16,y.storage=16):M.isMatrix3?(y.boundary=48,y.storage=48):M.isMatrix4?(y.boundary=64,y.storage=64):M.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",M),y}function p(M){const y=M.target;y.removeEventListener("dispose",p);const v=o.indexOf(y.__bindingPointIndex);o.splice(v,1),i.deleteBuffer(s[y.id]),delete s[y.id],delete r[y.id]}function m(){for(const M in s)i.deleteBuffer(s[M]);o=[],s={},r={}}return{bind:c,update:l,dispose:m}}class cv{constructor(t={}){const{canvas:e=Kp(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reverseDepthBuffer:u=!1}=t;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=o;const g=new Uint32Array(4),_=new Int32Array(4);let p=null,m=null;const M=[],y=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=pn,this.toneMapping=Si,this.toneMappingExposure=1;const v=this;let x=!1,w=0,E=0,T=null,S=-1,b=null;const C=new ve,D=new ve;let N=null;const B=new k(0);let Y=0,z=e.width,P=e.height,F=1,j=null,tt=null;const pt=new ve(0,0,z,P),mt=new ve(0,0,z,P);let ut=!1;const H=new wl;let nt=!1,ft=!1;const lt=new re,ct=new re,xt=new L,Z=new ve,st={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let at=!1;function St(){return T===null?F:1}let U=n;function Ft(R,W){return e.getContext(R,W)}try{const R={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${fl}`),e.addEventListener("webglcontextlost",dt,!1),e.addEventListener("webglcontextrestored",It,!1),e.addEventListener("webglcontextcreationerror",Ct,!1),U===null){const W="webgl2";if(U=Ft(W,R),U===null)throw Ft(W)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(R){throw console.error("THREE.WebGLRenderer: "+R.message),R}let Et,Pt,wt,Vt,yt,I,A,q,ot,ht,rt,Bt,At,Dt,le,_t,Ut,Yt,$t,Nt,oe,ie,we,G;function Tt(){Et=new f_(U),Et.init(),ie=new J1(U,Et),Pt=new a_(U,Et,t,ie),wt=new Z1(U,Et),Pt.reverseDepthBuffer&&u&&wt.buffers.depth.setReversed(!0),Vt=new g_(U),yt=new U1,I=new K1(U,Et,wt,yt,Pt,ie,Vt),A=new l_(v),q=new d_(v),ot=new S0(U),we=new r_(U,ot),ht=new p_(U,ot,Vt,we),rt=new v_(U,ht,ot,Vt),$t=new __(U,Pt,I),_t=new c_(yt),Bt=new D1(v,A,q,Et,Pt,we,_t),At=new ov(v,yt),Dt=new F1,le=new G1(Et),Yt=new s_(v,A,q,wt,rt,f,c),Ut=new q1(v,rt,Pt),G=new av(U,Vt,Pt,wt),Nt=new o_(U,Et,Vt),oe=new m_(U,Et,Vt),Vt.programs=Bt.programs,v.capabilities=Pt,v.extensions=Et,v.properties=yt,v.renderLists=Dt,v.shadowMap=Ut,v.state=wt,v.info=Vt}Tt();const it=new sv(v,U);this.xr=it,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){const R=Et.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){const R=Et.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return F},this.setPixelRatio=function(R){R!==void 0&&(F=R,this.setSize(z,P,!1))},this.getSize=function(R){return R.set(z,P)},this.setSize=function(R,W,J=!0){if(it.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}z=R,P=W,e.width=Math.floor(R*F),e.height=Math.floor(W*F),J===!0&&(e.style.width=R+"px",e.style.height=W+"px"),this.setViewport(0,0,R,W)},this.getDrawingBufferSize=function(R){return R.set(z*F,P*F).floor()},this.setDrawingBufferSize=function(R,W,J){z=R,P=W,F=J,e.width=Math.floor(R*J),e.height=Math.floor(W*J),this.setViewport(0,0,R,W)},this.getCurrentViewport=function(R){return R.copy(C)},this.getViewport=function(R){return R.copy(pt)},this.setViewport=function(R,W,J,Q){R.isVector4?pt.set(R.x,R.y,R.z,R.w):pt.set(R,W,J,Q),wt.viewport(C.copy(pt).multiplyScalar(F).round())},this.getScissor=function(R){return R.copy(mt)},this.setScissor=function(R,W,J,Q){R.isVector4?mt.set(R.x,R.y,R.z,R.w):mt.set(R,W,J,Q),wt.scissor(D.copy(mt).multiplyScalar(F).round())},this.getScissorTest=function(){return ut},this.setScissorTest=function(R){wt.setScissorTest(ut=R)},this.setOpaqueSort=function(R){j=R},this.setTransparentSort=function(R){tt=R},this.getClearColor=function(R){return R.copy(Yt.getClearColor())},this.setClearColor=function(){Yt.setClearColor.apply(Yt,arguments)},this.getClearAlpha=function(){return Yt.getClearAlpha()},this.setClearAlpha=function(){Yt.setClearAlpha.apply(Yt,arguments)},this.clear=function(R=!0,W=!0,J=!0){let Q=0;if(R){let X=!1;if(T!==null){const Mt=T.texture.format;X=Mt===yl||Mt===xl||Mt===Ml}if(X){const Mt=T.texture.type,Rt=Mt===hi||Mt===Ki||Mt===wr||Mt===Hs||Mt===gl||Mt===_l,Ot=Yt.getClearColor(),zt=Yt.getClearAlpha(),jt=Ot.r,te=Ot.g,kt=Ot.b;Rt?(g[0]=jt,g[1]=te,g[2]=kt,g[3]=zt,U.clearBufferuiv(U.COLOR,0,g)):(_[0]=jt,_[1]=te,_[2]=kt,_[3]=zt,U.clearBufferiv(U.COLOR,0,_))}else Q|=U.COLOR_BUFFER_BIT}W&&(Q|=U.DEPTH_BUFFER_BIT),J&&(Q|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),U.clear(Q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",dt,!1),e.removeEventListener("webglcontextrestored",It,!1),e.removeEventListener("webglcontextcreationerror",Ct,!1),Dt.dispose(),le.dispose(),yt.dispose(),A.dispose(),q.dispose(),rt.dispose(),we.dispose(),G.dispose(),Bt.dispose(),it.dispose(),it.removeEventListener("sessionstart",Nl),it.removeEventListener("sessionend",Fl),Ri.stop()};function dt(R){R.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),x=!0}function It(){console.log("THREE.WebGLRenderer: Context Restored."),x=!1;const R=Vt.autoReset,W=Ut.enabled,J=Ut.autoUpdate,Q=Ut.needsUpdate,X=Ut.type;Tt(),Vt.autoReset=R,Ut.enabled=W,Ut.autoUpdate=J,Ut.needsUpdate=Q,Ut.type=X}function Ct(R){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function Qt(R){const W=R.target;W.removeEventListener("dispose",Qt),Re(W)}function Re(R){sn(R),yt.remove(R)}function sn(R){const W=yt.get(R).programs;W!==void 0&&(W.forEach(function(J){Bt.releaseProgram(J)}),R.isShaderMaterial&&Bt.releaseShaderCache(R))}this.renderBufferDirect=function(R,W,J,Q,X,Mt){W===null&&(W=st);const Rt=X.isMesh&&X.matrixWorld.determinant()<0,Ot=wf(R,W,J,Q,X);wt.setMaterial(Q,Rt);let zt=J.index,jt=1;if(Q.wireframe===!0){if(zt=ht.getWireframeAttribute(J),zt===void 0)return;jt=2}const te=J.drawRange,kt=J.attributes.position;let he=te.start*jt,Se=(te.start+te.count)*jt;Mt!==null&&(he=Math.max(he,Mt.start*jt),Se=Math.min(Se,(Mt.start+Mt.count)*jt)),zt!==null?(he=Math.max(he,0),Se=Math.min(Se,zt.count)):kt!=null&&(he=Math.max(he,0),Se=Math.min(Se,kt.count));const be=Se-he;if(be<0||be===1/0)return;we.setup(X,Q,Ot,J,zt);let dn,de=Nt;if(zt!==null&&(dn=ot.get(zt),de=oe,de.setIndex(dn)),X.isMesh)Q.wireframe===!0?(wt.setLineWidth(Q.wireframeLinewidth*St()),de.setMode(U.LINES)):de.setMode(U.TRIANGLES);else if(X.isLine){let Ht=Q.linewidth;Ht===void 0&&(Ht=1),wt.setLineWidth(Ht*St()),X.isLineSegments?de.setMode(U.LINES):X.isLineLoop?de.setMode(U.LINE_LOOP):de.setMode(U.LINE_STRIP)}else X.isPoints?de.setMode(U.POINTS):X.isSprite&&de.setMode(U.TRIANGLES);if(X.isBatchedMesh)if(X._multiDrawInstances!==null)de.renderMultiDrawInstances(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount,X._multiDrawInstances);else if(Et.get("WEBGL_multi_draw"))de.renderMultiDraw(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount);else{const Ht=X._multiDrawStarts,$n=X._multiDrawCounts,fe=X._multiDrawCount,Ln=zt?ot.get(zt).bytesPerElement:1,rs=yt.get(Q).currentProgram.getUniforms();for(let gn=0;gn<fe;gn++)rs.setValue(U,"_gl_DrawID",gn),de.render(Ht[gn]/Ln,$n[gn])}else if(X.isInstancedMesh)de.renderInstances(he,be,X.count);else if(J.isInstancedBufferGeometry){const Ht=J._maxInstanceCount!==void 0?J._maxInstanceCount:1/0,$n=Math.min(J.instanceCount,Ht);de.renderInstances(he,be,$n)}else de.render(he,be)};function me(R,W,J){R.transparent===!0&&R.side===Qe&&R.forceSinglePass===!1?(R.side=cn,R.needsUpdate=!0,Ir(R,W,J),R.side=Ti,R.needsUpdate=!0,Ir(R,W,J),R.side=Qe):Ir(R,W,J)}this.compile=function(R,W,J=null){J===null&&(J=R),m=le.get(J),m.init(W),y.push(m),J.traverseVisible(function(X){X.isLight&&X.layers.test(W.layers)&&(m.pushLight(X),X.castShadow&&m.pushShadow(X))}),R!==J&&R.traverseVisible(function(X){X.isLight&&X.layers.test(W.layers)&&(m.pushLight(X),X.castShadow&&m.pushShadow(X))}),m.setupLights();const Q=new Set;return R.traverse(function(X){if(!(X.isMesh||X.isPoints||X.isLine||X.isSprite))return;const Mt=X.material;if(Mt)if(Array.isArray(Mt))for(let Rt=0;Rt<Mt.length;Rt++){const Ot=Mt[Rt];me(Ot,J,X),Q.add(Ot)}else me(Mt,J,X),Q.add(Mt)}),y.pop(),m=null,Q},this.compileAsync=function(R,W,J=null){const Q=this.compile(R,W,J);return new Promise(X=>{function Mt(){if(Q.forEach(function(Rt){yt.get(Rt).currentProgram.isReady()&&Q.delete(Rt)}),Q.size===0){X(R);return}setTimeout(Mt,10)}Et.get("KHR_parallel_shader_compile")!==null?Mt():setTimeout(Mt,10)})};let In=null;function qn(R){In&&In(R)}function Nl(){Ri.stop()}function Fl(){Ri.start()}const Ri=new Xd;Ri.setAnimationLoop(qn),typeof self<"u"&&Ri.setContext(self),this.setAnimationLoop=function(R){In=R,it.setAnimationLoop(R),R===null?Ri.stop():Ri.start()},it.addEventListener("sessionstart",Nl),it.addEventListener("sessionend",Fl),this.render=function(R,W){if(W!==void 0&&W.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(x===!0)return;if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),W.parent===null&&W.matrixWorldAutoUpdate===!0&&W.updateMatrixWorld(),it.enabled===!0&&it.isPresenting===!0&&(it.cameraAutoUpdate===!0&&it.updateCamera(W),W=it.getCamera()),R.isScene===!0&&R.onBeforeRender(v,R,W,T),m=le.get(R,y.length),m.init(W),y.push(m),ct.multiplyMatrices(W.projectionMatrix,W.matrixWorldInverse),H.setFromProjectionMatrix(ct),ft=this.localClippingEnabled,nt=_t.init(this.clippingPlanes,ft),p=Dt.get(R,M.length),p.init(),M.push(p),it.enabled===!0&&it.isPresenting===!0){const Mt=v.xr.getDepthSensingMesh();Mt!==null&&Qo(Mt,W,-1/0,v.sortObjects)}Qo(R,W,0,v.sortObjects),p.finish(),v.sortObjects===!0&&p.sort(j,tt),at=it.enabled===!1||it.isPresenting===!1||it.hasDepthSensing()===!1,at&&Yt.addToRenderList(p,R),this.info.render.frame++,nt===!0&&_t.beginShadows();const J=m.state.shadowsArray;Ut.render(J,R,W),nt===!0&&_t.endShadows(),this.info.autoReset===!0&&this.info.reset();const Q=p.opaque,X=p.transmissive;if(m.setupLights(),W.isArrayCamera){const Mt=W.cameras;if(X.length>0)for(let Rt=0,Ot=Mt.length;Rt<Ot;Rt++){const zt=Mt[Rt];Ol(Q,X,R,zt)}at&&Yt.render(R);for(let Rt=0,Ot=Mt.length;Rt<Ot;Rt++){const zt=Mt[Rt];Bl(p,R,zt,zt.viewport)}}else X.length>0&&Ol(Q,X,R,W),at&&Yt.render(R),Bl(p,R,W);T!==null&&(I.updateMultisampleRenderTarget(T),I.updateRenderTargetMipmap(T)),R.isScene===!0&&R.onAfterRender(v,R,W),we.resetDefaultState(),S=-1,b=null,y.pop(),y.length>0?(m=y[y.length-1],nt===!0&&_t.setGlobalState(v.clippingPlanes,m.state.camera)):m=null,M.pop(),M.length>0?p=M[M.length-1]:p=null};function Qo(R,W,J,Q){if(R.visible===!1)return;if(R.layers.test(W.layers)){if(R.isGroup)J=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(W);else if(R.isLight)m.pushLight(R),R.castShadow&&m.pushShadow(R);else if(R.isSprite){if(!R.frustumCulled||H.intersectsSprite(R)){Q&&Z.setFromMatrixPosition(R.matrixWorld).applyMatrix4(ct);const Rt=rt.update(R),Ot=R.material;Ot.visible&&p.push(R,Rt,Ot,J,Z.z,null)}}else if((R.isMesh||R.isLine||R.isPoints)&&(!R.frustumCulled||H.intersectsObject(R))){const Rt=rt.update(R),Ot=R.material;if(Q&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),Z.copy(R.boundingSphere.center)):(Rt.boundingSphere===null&&Rt.computeBoundingSphere(),Z.copy(Rt.boundingSphere.center)),Z.applyMatrix4(R.matrixWorld).applyMatrix4(ct)),Array.isArray(Ot)){const zt=Rt.groups;for(let jt=0,te=zt.length;jt<te;jt++){const kt=zt[jt],he=Ot[kt.materialIndex];he&&he.visible&&p.push(R,Rt,he,J,Z.z,kt)}}else Ot.visible&&p.push(R,Rt,Ot,J,Z.z,null)}}const Mt=R.children;for(let Rt=0,Ot=Mt.length;Rt<Ot;Rt++)Qo(Mt[Rt],W,J,Q)}function Bl(R,W,J,Q){const X=R.opaque,Mt=R.transmissive,Rt=R.transparent;m.setupLightsView(J),nt===!0&&_t.setGlobalState(v.clippingPlanes,J),Q&&wt.viewport(C.copy(Q)),X.length>0&&Pr(X,W,J),Mt.length>0&&Pr(Mt,W,J),Rt.length>0&&Pr(Rt,W,J),wt.buffers.depth.setTest(!0),wt.buffers.depth.setMask(!0),wt.buffers.color.setMask(!0),wt.setPolygonOffset(!1)}function Ol(R,W,J,Q){if((J.isScene===!0?J.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[Q.id]===void 0&&(m.state.transmissionRenderTarget[Q.id]=new On(1,1,{generateMipmaps:!0,type:Et.has("EXT_color_buffer_half_float")||Et.has("EXT_color_buffer_float")?oi:hi,minFilter:Wi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ae.workingColorSpace}));const Mt=m.state.transmissionRenderTarget[Q.id],Rt=Q.viewport||C;Mt.setSize(Rt.z,Rt.w);const Ot=v.getRenderTarget();v.setRenderTarget(Mt),v.getClearColor(B),Y=v.getClearAlpha(),Y<1&&v.setClearColor(16777215,.5),v.clear(),at&&Yt.render(J);const zt=v.toneMapping;v.toneMapping=Si;const jt=Q.viewport;if(Q.viewport!==void 0&&(Q.viewport=void 0),m.setupLightsView(Q),nt===!0&&_t.setGlobalState(v.clippingPlanes,Q),Pr(R,J,Q),I.updateMultisampleRenderTarget(Mt),I.updateRenderTargetMipmap(Mt),Et.has("WEBGL_multisampled_render_to_texture")===!1){let te=!1;for(let kt=0,he=W.length;kt<he;kt++){const Se=W[kt],be=Se.object,dn=Se.geometry,de=Se.material,Ht=Se.group;if(de.side===Qe&&be.layers.test(Q.layers)){const $n=de.side;de.side=cn,de.needsUpdate=!0,zl(be,J,Q,dn,de,Ht),de.side=$n,de.needsUpdate=!0,te=!0}}te===!0&&(I.updateMultisampleRenderTarget(Mt),I.updateRenderTargetMipmap(Mt))}v.setRenderTarget(Ot),v.setClearColor(B,Y),jt!==void 0&&(Q.viewport=jt),v.toneMapping=zt}function Pr(R,W,J){const Q=W.isScene===!0?W.overrideMaterial:null;for(let X=0,Mt=R.length;X<Mt;X++){const Rt=R[X],Ot=Rt.object,zt=Rt.geometry,jt=Q===null?Rt.material:Q,te=Rt.group;Ot.layers.test(J.layers)&&zl(Ot,W,J,zt,jt,te)}}function zl(R,W,J,Q,X,Mt){R.onBeforeRender(v,W,J,Q,X,Mt),R.modelViewMatrix.multiplyMatrices(J.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),X.onBeforeRender(v,W,J,Q,R,Mt),X.transparent===!0&&X.side===Qe&&X.forceSinglePass===!1?(X.side=cn,X.needsUpdate=!0,v.renderBufferDirect(J,W,Q,X,R,Mt),X.side=Ti,X.needsUpdate=!0,v.renderBufferDirect(J,W,Q,X,R,Mt),X.side=Qe):v.renderBufferDirect(J,W,Q,X,R,Mt),R.onAfterRender(v,W,J,Q,X,Mt)}function Ir(R,W,J){W.isScene!==!0&&(W=st);const Q=yt.get(R),X=m.state.lights,Mt=m.state.shadowsArray,Rt=X.state.version,Ot=Bt.getParameters(R,X.state,Mt,W,J),zt=Bt.getProgramCacheKey(Ot);let jt=Q.programs;Q.environment=R.isMeshStandardMaterial?W.environment:null,Q.fog=W.fog,Q.envMap=(R.isMeshStandardMaterial?q:A).get(R.envMap||Q.environment),Q.envMapRotation=Q.environment!==null&&R.envMap===null?W.environmentRotation:R.envMapRotation,jt===void 0&&(R.addEventListener("dispose",Qt),jt=new Map,Q.programs=jt);let te=jt.get(zt);if(te!==void 0){if(Q.currentProgram===te&&Q.lightsStateVersion===Rt)return Hl(R,Ot),te}else Ot.uniforms=Bt.getUniforms(R),R.onBeforeCompile(Ot,v),te=Bt.acquireProgram(Ot,zt),jt.set(zt,te),Q.uniforms=Ot.uniforms;const kt=Q.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(kt.clippingPlanes=_t.uniform),Hl(R,Ot),Q.needsLights=bf(R),Q.lightsStateVersion=Rt,Q.needsLights&&(kt.ambientLightColor.value=X.state.ambient,kt.lightProbe.value=X.state.probe,kt.directionalLights.value=X.state.directional,kt.directionalLightShadows.value=X.state.directionalShadow,kt.spotLights.value=X.state.spot,kt.spotLightShadows.value=X.state.spotShadow,kt.rectAreaLights.value=X.state.rectArea,kt.ltc_1.value=X.state.rectAreaLTC1,kt.ltc_2.value=X.state.rectAreaLTC2,kt.pointLights.value=X.state.point,kt.pointLightShadows.value=X.state.pointShadow,kt.hemisphereLights.value=X.state.hemi,kt.directionalShadowMap.value=X.state.directionalShadowMap,kt.directionalShadowMatrix.value=X.state.directionalShadowMatrix,kt.spotShadowMap.value=X.state.spotShadowMap,kt.spotLightMatrix.value=X.state.spotLightMatrix,kt.spotLightMap.value=X.state.spotLightMap,kt.pointShadowMap.value=X.state.pointShadowMap,kt.pointShadowMatrix.value=X.state.pointShadowMatrix),Q.currentProgram=te,Q.uniformsList=null,te}function kl(R){if(R.uniformsList===null){const W=R.currentProgram.getUniforms();R.uniformsList=Eo.seqWithValue(W.seq,R.uniforms)}return R.uniformsList}function Hl(R,W){const J=yt.get(R);J.outputColorSpace=W.outputColorSpace,J.batching=W.batching,J.batchingColor=W.batchingColor,J.instancing=W.instancing,J.instancingColor=W.instancingColor,J.instancingMorph=W.instancingMorph,J.skinning=W.skinning,J.morphTargets=W.morphTargets,J.morphNormals=W.morphNormals,J.morphColors=W.morphColors,J.morphTargetsCount=W.morphTargetsCount,J.numClippingPlanes=W.numClippingPlanes,J.numIntersection=W.numClipIntersection,J.vertexAlphas=W.vertexAlphas,J.vertexTangents=W.vertexTangents,J.toneMapping=W.toneMapping}function wf(R,W,J,Q,X){W.isScene!==!0&&(W=st),I.resetTextureUnits();const Mt=W.fog,Rt=Q.isMeshStandardMaterial?W.environment:null,Ot=T===null?v.outputColorSpace:T.isXRRenderTarget===!0?T.texture.colorSpace:qs,zt=(Q.isMeshStandardMaterial?q:A).get(Q.envMap||Rt),jt=Q.vertexColors===!0&&!!J.attributes.color&&J.attributes.color.itemSize===4,te=!!J.attributes.tangent&&(!!Q.normalMap||Q.anisotropy>0),kt=!!J.morphAttributes.position,he=!!J.morphAttributes.normal,Se=!!J.morphAttributes.color;let be=Si;Q.toneMapped&&(T===null||T.isXRRenderTarget===!0)&&(be=v.toneMapping);const dn=J.morphAttributes.position||J.morphAttributes.normal||J.morphAttributes.color,de=dn!==void 0?dn.length:0,Ht=yt.get(Q),$n=m.state.lights;if(nt===!0&&(ft===!0||R!==b)){const Tn=R===b&&Q.id===S;_t.setState(Q,R,Tn)}let fe=!1;Q.version===Ht.__version?(Ht.needsLights&&Ht.lightsStateVersion!==$n.state.version||Ht.outputColorSpace!==Ot||X.isBatchedMesh&&Ht.batching===!1||!X.isBatchedMesh&&Ht.batching===!0||X.isBatchedMesh&&Ht.batchingColor===!0&&X.colorTexture===null||X.isBatchedMesh&&Ht.batchingColor===!1&&X.colorTexture!==null||X.isInstancedMesh&&Ht.instancing===!1||!X.isInstancedMesh&&Ht.instancing===!0||X.isSkinnedMesh&&Ht.skinning===!1||!X.isSkinnedMesh&&Ht.skinning===!0||X.isInstancedMesh&&Ht.instancingColor===!0&&X.instanceColor===null||X.isInstancedMesh&&Ht.instancingColor===!1&&X.instanceColor!==null||X.isInstancedMesh&&Ht.instancingMorph===!0&&X.morphTexture===null||X.isInstancedMesh&&Ht.instancingMorph===!1&&X.morphTexture!==null||Ht.envMap!==zt||Q.fog===!0&&Ht.fog!==Mt||Ht.numClippingPlanes!==void 0&&(Ht.numClippingPlanes!==_t.numPlanes||Ht.numIntersection!==_t.numIntersection)||Ht.vertexAlphas!==jt||Ht.vertexTangents!==te||Ht.morphTargets!==kt||Ht.morphNormals!==he||Ht.morphColors!==Se||Ht.toneMapping!==be||Ht.morphTargetsCount!==de)&&(fe=!0):(fe=!0,Ht.__version=Q.version);let Ln=Ht.currentProgram;fe===!0&&(Ln=Ir(Q,W,X));let rs=!1,gn=!1,tr=!1;const Ee=Ln.getUniforms(),Hn=Ht.uniforms;if(wt.useProgram(Ln.program)&&(rs=!0,gn=!0,tr=!0),Q.id!==S&&(S=Q.id,gn=!0),rs||b!==R){wt.buffers.depth.getReversed()?(lt.copy(R.projectionMatrix),Qp(lt),t0(lt),Ee.setValue(U,"projectionMatrix",lt)):Ee.setValue(U,"projectionMatrix",R.projectionMatrix),Ee.setValue(U,"viewMatrix",R.matrixWorldInverse);const fi=Ee.map.cameraPosition;fi!==void 0&&fi.setValue(U,xt.setFromMatrixPosition(R.matrixWorld)),Pt.logarithmicDepthBuffer&&Ee.setValue(U,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(Q.isMeshPhongMaterial||Q.isMeshToonMaterial||Q.isMeshLambertMaterial||Q.isMeshBasicMaterial||Q.isMeshStandardMaterial||Q.isShaderMaterial)&&Ee.setValue(U,"isOrthographic",R.isOrthographicCamera===!0),b!==R&&(b=R,gn=!0,tr=!0)}if(X.isSkinnedMesh){Ee.setOptional(U,X,"bindMatrix"),Ee.setOptional(U,X,"bindMatrixInverse");const Tn=X.skeleton;Tn&&(Tn.boneTexture===null&&Tn.computeBoneTexture(),Ee.setValue(U,"boneTexture",Tn.boneTexture,I))}X.isBatchedMesh&&(Ee.setOptional(U,X,"batchingTexture"),Ee.setValue(U,"batchingTexture",X._matricesTexture,I),Ee.setOptional(U,X,"batchingIdTexture"),Ee.setValue(U,"batchingIdTexture",X._indirectTexture,I),Ee.setOptional(U,X,"batchingColorTexture"),X._colorsTexture!==null&&Ee.setValue(U,"batchingColorTexture",X._colorsTexture,I));const er=J.morphAttributes;if((er.position!==void 0||er.normal!==void 0||er.color!==void 0)&&$t.update(X,J,Ln),(gn||Ht.receiveShadow!==X.receiveShadow)&&(Ht.receiveShadow=X.receiveShadow,Ee.setValue(U,"receiveShadow",X.receiveShadow)),Q.isMeshGouraudMaterial&&Q.envMap!==null&&(Hn.envMap.value=zt,Hn.flipEnvMap.value=zt.isCubeTexture&&zt.isRenderTargetTexture===!1?-1:1),Q.isMeshStandardMaterial&&Q.envMap===null&&W.environment!==null&&(Hn.envMapIntensity.value=W.environmentIntensity),gn&&(Ee.setValue(U,"toneMappingExposure",v.toneMappingExposure),Ht.needsLights&&Sf(Hn,tr),Mt&&Q.fog===!0&&At.refreshFogUniforms(Hn,Mt),At.refreshMaterialUniforms(Hn,Q,F,P,m.state.transmissionRenderTarget[R.id]),Eo.upload(U,kl(Ht),Hn,I)),Q.isShaderMaterial&&Q.uniformsNeedUpdate===!0&&(Eo.upload(U,kl(Ht),Hn,I),Q.uniformsNeedUpdate=!1),Q.isSpriteMaterial&&Ee.setValue(U,"center",X.center),Ee.setValue(U,"modelViewMatrix",X.modelViewMatrix),Ee.setValue(U,"normalMatrix",X.normalMatrix),Ee.setValue(U,"modelMatrix",X.matrixWorld),Q.isShaderMaterial||Q.isRawShaderMaterial){const Tn=Q.uniformsGroups;for(let fi=0,pi=Tn.length;fi<pi;fi++){const Gl=Tn[fi];G.update(Gl,Ln),G.bind(Gl,Ln)}}return Ln}function Sf(R,W){R.ambientLightColor.needsUpdate=W,R.lightProbe.needsUpdate=W,R.directionalLights.needsUpdate=W,R.directionalLightShadows.needsUpdate=W,R.pointLights.needsUpdate=W,R.pointLightShadows.needsUpdate=W,R.spotLights.needsUpdate=W,R.spotLightShadows.needsUpdate=W,R.rectAreaLights.needsUpdate=W,R.hemisphereLights.needsUpdate=W}function bf(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return w},this.getActiveMipmapLevel=function(){return E},this.getRenderTarget=function(){return T},this.setRenderTargetTextures=function(R,W,J){yt.get(R.texture).__webglTexture=W,yt.get(R.depthTexture).__webglTexture=J;const Q=yt.get(R);Q.__hasExternalTextures=!0,Q.__autoAllocateDepthBuffer=J===void 0,Q.__autoAllocateDepthBuffer||Et.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),Q.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(R,W){const J=yt.get(R);J.__webglFramebuffer=W,J.__useDefaultFramebuffer=W===void 0},this.setRenderTarget=function(R,W=0,J=0){T=R,w=W,E=J;let Q=!0,X=null,Mt=!1,Rt=!1;if(R){const zt=yt.get(R);if(zt.__useDefaultFramebuffer!==void 0)wt.bindFramebuffer(U.FRAMEBUFFER,null),Q=!1;else if(zt.__webglFramebuffer===void 0)I.setupRenderTarget(R);else if(zt.__hasExternalTextures)I.rebindTextures(R,yt.get(R.texture).__webglTexture,yt.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){const kt=R.depthTexture;if(zt.__boundDepthTexture!==kt){if(kt!==null&&yt.has(kt)&&(R.width!==kt.image.width||R.height!==kt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");I.setupDepthRenderbuffer(R)}}const jt=R.texture;(jt.isData3DTexture||jt.isDataArrayTexture||jt.isCompressedArrayTexture)&&(Rt=!0);const te=yt.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(te[W])?X=te[W][J]:X=te[W],Mt=!0):R.samples>0&&I.useMultisampledRTT(R)===!1?X=yt.get(R).__webglMultisampledFramebuffer:Array.isArray(te)?X=te[J]:X=te,C.copy(R.viewport),D.copy(R.scissor),N=R.scissorTest}else C.copy(pt).multiplyScalar(F).floor(),D.copy(mt).multiplyScalar(F).floor(),N=ut;if(wt.bindFramebuffer(U.FRAMEBUFFER,X)&&Q&&wt.drawBuffers(R,X),wt.viewport(C),wt.scissor(D),wt.setScissorTest(N),Mt){const zt=yt.get(R.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+W,zt.__webglTexture,J)}else if(Rt){const zt=yt.get(R.texture),jt=W||0;U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,zt.__webglTexture,J||0,jt)}S=-1},this.readRenderTargetPixels=function(R,W,J,Q,X,Mt,Rt){if(!(R&&R.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ot=yt.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Rt!==void 0&&(Ot=Ot[Rt]),Ot){wt.bindFramebuffer(U.FRAMEBUFFER,Ot);try{const zt=R.texture,jt=zt.format,te=zt.type;if(!Pt.textureFormatReadable(jt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Pt.textureTypeReadable(te)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}W>=0&&W<=R.width-Q&&J>=0&&J<=R.height-X&&U.readPixels(W,J,Q,X,ie.convert(jt),ie.convert(te),Mt)}finally{const zt=T!==null?yt.get(T).__webglFramebuffer:null;wt.bindFramebuffer(U.FRAMEBUFFER,zt)}}},this.readRenderTargetPixelsAsync=async function(R,W,J,Q,X,Mt,Rt){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ot=yt.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Rt!==void 0&&(Ot=Ot[Rt]),Ot){const zt=R.texture,jt=zt.format,te=zt.type;if(!Pt.textureFormatReadable(jt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Pt.textureTypeReadable(te))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(W>=0&&W<=R.width-Q&&J>=0&&J<=R.height-X){wt.bindFramebuffer(U.FRAMEBUFFER,Ot);const kt=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,kt),U.bufferData(U.PIXEL_PACK_BUFFER,Mt.byteLength,U.STREAM_READ),U.readPixels(W,J,Q,X,ie.convert(jt),ie.convert(te),0);const he=T!==null?yt.get(T).__webglFramebuffer:null;wt.bindFramebuffer(U.FRAMEBUFFER,he);const Se=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await Jp(U,Se,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,kt),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,Mt),U.deleteBuffer(kt),U.deleteSync(Se),Mt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(R,W=null,J=0){R.isTexture!==!0&&(fr("WebGLRenderer: copyFramebufferToTexture function signature has changed."),W=arguments[0]||null,R=arguments[1]);const Q=Math.pow(2,-J),X=Math.floor(R.image.width*Q),Mt=Math.floor(R.image.height*Q),Rt=W!==null?W.x:0,Ot=W!==null?W.y:0;I.setTexture2D(R,0),U.copyTexSubImage2D(U.TEXTURE_2D,J,0,0,Rt,Ot,X,Mt),wt.unbindTexture()},this.copyTextureToTexture=function(R,W,J=null,Q=null,X=0){R.isTexture!==!0&&(fr("WebGLRenderer: copyTextureToTexture function signature has changed."),Q=arguments[0]||null,R=arguments[1],W=arguments[2],X=arguments[3]||0,J=null);let Mt,Rt,Ot,zt,jt,te,kt,he,Se;const be=R.isCompressedTexture?R.mipmaps[X]:R.image;J!==null?(Mt=J.max.x-J.min.x,Rt=J.max.y-J.min.y,Ot=J.isBox3?J.max.z-J.min.z:1,zt=J.min.x,jt=J.min.y,te=J.isBox3?J.min.z:0):(Mt=be.width,Rt=be.height,Ot=be.depth||1,zt=0,jt=0,te=0),Q!==null?(kt=Q.x,he=Q.y,Se=Q.z):(kt=0,he=0,Se=0);const dn=ie.convert(W.format),de=ie.convert(W.type);let Ht;W.isData3DTexture?(I.setTexture3D(W,0),Ht=U.TEXTURE_3D):W.isDataArrayTexture||W.isCompressedArrayTexture?(I.setTexture2DArray(W,0),Ht=U.TEXTURE_2D_ARRAY):(I.setTexture2D(W,0),Ht=U.TEXTURE_2D),U.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,W.flipY),U.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,W.premultiplyAlpha),U.pixelStorei(U.UNPACK_ALIGNMENT,W.unpackAlignment);const $n=U.getParameter(U.UNPACK_ROW_LENGTH),fe=U.getParameter(U.UNPACK_IMAGE_HEIGHT),Ln=U.getParameter(U.UNPACK_SKIP_PIXELS),rs=U.getParameter(U.UNPACK_SKIP_ROWS),gn=U.getParameter(U.UNPACK_SKIP_IMAGES);U.pixelStorei(U.UNPACK_ROW_LENGTH,be.width),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,be.height),U.pixelStorei(U.UNPACK_SKIP_PIXELS,zt),U.pixelStorei(U.UNPACK_SKIP_ROWS,jt),U.pixelStorei(U.UNPACK_SKIP_IMAGES,te);const tr=R.isDataArrayTexture||R.isData3DTexture,Ee=W.isDataArrayTexture||W.isData3DTexture;if(R.isRenderTargetTexture||R.isDepthTexture){const Hn=yt.get(R),er=yt.get(W),Tn=yt.get(Hn.__renderTarget),fi=yt.get(er.__renderTarget);wt.bindFramebuffer(U.READ_FRAMEBUFFER,Tn.__webglFramebuffer),wt.bindFramebuffer(U.DRAW_FRAMEBUFFER,fi.__webglFramebuffer);for(let pi=0;pi<Ot;pi++)tr&&U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,yt.get(R).__webglTexture,X,te+pi),R.isDepthTexture?(Ee&&U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,yt.get(W).__webglTexture,X,Se+pi),U.blitFramebuffer(zt,jt,Mt,Rt,kt,he,Mt,Rt,U.DEPTH_BUFFER_BIT,U.NEAREST)):Ee?U.copyTexSubImage3D(Ht,X,kt,he,Se+pi,zt,jt,Mt,Rt):U.copyTexSubImage2D(Ht,X,kt,he,Se+pi,zt,jt,Mt,Rt);wt.bindFramebuffer(U.READ_FRAMEBUFFER,null),wt.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else Ee?R.isDataTexture||R.isData3DTexture?U.texSubImage3D(Ht,X,kt,he,Se,Mt,Rt,Ot,dn,de,be.data):W.isCompressedArrayTexture?U.compressedTexSubImage3D(Ht,X,kt,he,Se,Mt,Rt,Ot,dn,be.data):U.texSubImage3D(Ht,X,kt,he,Se,Mt,Rt,Ot,dn,de,be):R.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,X,kt,he,Mt,Rt,dn,de,be.data):R.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,X,kt,he,be.width,be.height,dn,be.data):U.texSubImage2D(U.TEXTURE_2D,X,kt,he,Mt,Rt,dn,de,be);U.pixelStorei(U.UNPACK_ROW_LENGTH,$n),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,fe),U.pixelStorei(U.UNPACK_SKIP_PIXELS,Ln),U.pixelStorei(U.UNPACK_SKIP_ROWS,rs),U.pixelStorei(U.UNPACK_SKIP_IMAGES,gn),X===0&&W.generateMipmaps&&U.generateMipmap(Ht),wt.unbindTexture()},this.copyTextureToTexture3D=function(R,W,J=null,Q=null,X=0){return R.isTexture!==!0&&(fr("WebGLRenderer: copyTextureToTexture3D function signature has changed."),J=arguments[0]||null,Q=arguments[1]||null,R=arguments[2],W=arguments[3],X=arguments[4]||0),fr('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(R,W,J,Q,X)},this.initRenderTarget=function(R){yt.get(R).__webglFramebuffer===void 0&&I.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?I.setTextureCube(R,0):R.isData3DTexture?I.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?I.setTexture2DArray(R,0):I.setTexture2D(R,0),wt.unbindTexture()},this.resetState=function(){w=0,E=0,T=null,wt.reset(),we.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ii}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorspace=ae._getDrawingBufferColorSpace(t),e.unpackColorSpace=ae._getUnpackColorSpace()}}class El{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new k(t),this.density=e}clone(){return new El(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class Kd extends He{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new En,this.environmentIntensity=1,this.environmentRotation=new En,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class lv extends ln{constructor(t=null,e=1,n=1,s,r,o,a,c,l=Sn,h=Sn,d,u){super(null,o,a,c,l,h,s,r,d,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class zn extends Pe{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const xs=new re,Yh=new re,to=[],qh=new is,hv=new re,ar=new Lt,cr=new Zs;class Yn extends Lt{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new zn(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,hv)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new is),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,xs),qh.copy(t.boundingBox).applyMatrix4(xs),this.boundingBox.union(qh)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Zs),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,xs),cr.copy(t.boundingSphere).applyMatrix4(xs),this.boundingSphere.union(cr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){const n=this.matrixWorld,s=this.count;if(ar.geometry=this.geometry,ar.material=this.material,ar.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),cr.copy(this.boundingSphere),cr.applyMatrix4(n),t.ray.intersectsSphere(cr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,xs),Yh.multiplyMatrices(n,xs),ar.matrixWorld=Yh,ar.raycast(t,to);for(let o=0,a=to.length;o<a;o++){const c=to[o];c.instanceId=r,c.object=this,e.push(c)}to.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new zn(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new lv(new Float32Array(s*this.count),s,this.count,vl,Wn));const r=this.morphTexture.source.data.data;let o=0;for(let l=0;l<n.length;l++)o+=n[l];const a=this.geometry.morphTargetsRelative?1:1-o,c=s*t;r[c]=a,r.set(n,c+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}}class Jd extends js{static get type(){return"LineBasicMaterial"}constructor(t){super(),this.isLineBasicMaterial=!0,this.color=new k(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const Oo=new L,zo=new L,$h=new re,lr=new Bd,eo=new Zs,Na=new L,Zh=new L;class uv extends He{constructor(t=new Le,e=new Jd){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)Oo.fromBufferAttribute(e,s-1),zo.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=Oo.distanceTo(zo);t.setAttribute("lineDistance",new ne(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){const n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),eo.copy(n.boundingSphere),eo.applyMatrix4(s),eo.radius+=r,t.ray.intersectsSphere(eo)===!1)return;$h.copy(s).invert(),lr.copy(t.ray).applyMatrix4($h);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,h=n.index,u=n.attributes.position;if(h!==null){const f=Math.max(0,o.start),g=Math.min(h.count,o.start+o.count);for(let _=f,p=g-1;_<p;_+=l){const m=h.getX(_),M=h.getX(_+1),y=no(this,t,lr,c,m,M);y&&e.push(y)}if(this.isLineLoop){const _=h.getX(g-1),p=h.getX(f),m=no(this,t,lr,c,_,p);m&&e.push(m)}}else{const f=Math.max(0,o.start),g=Math.min(u.count,o.start+o.count);for(let _=f,p=g-1;_<p;_+=l){const m=no(this,t,lr,c,_,_+1);m&&e.push(m)}if(this.isLineLoop){const _=no(this,t,lr,c,g-1,f);_&&e.push(_)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function no(i,t,e,n,s,r){const o=i.geometry.attributes.position;if(Oo.fromBufferAttribute(o,s),zo.fromBufferAttribute(o,r),e.distanceSqToSegment(Oo,zo,Na,Zh)>n)return;Na.applyMatrix4(i.matrixWorld);const c=t.ray.origin.distanceTo(Na);if(!(c<t.near||c>t.far))return{distance:c,point:Zh.clone().applyMatrix4(i.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:i}}const jh=new L,Kh=new L;class dv extends uv{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)jh.fromBufferAttribute(e,s),Kh.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+jh.distanceTo(Kh);t.setAttribute("lineDistance",new ne(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class Tl extends ln{constructor(t,e,n,s,r,o,a,c,l){super(t,e,n,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class fv{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){const n=this.getLengths();let s=0;const r=n.length;let o;e?o=e:o=t*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=n[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===o)return s/(r-1);const h=n[s],u=n[s+1]-h,f=(o-h)/u;return(s+f)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);const o=this.getPoint(s),a=this.getPoint(r),c=e||(o.isVector2?new Xt:new L);return c.copy(a).sub(o).normalize(),c}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){const n=new L,s=[],r=[],o=[],a=new L,c=new re;for(let f=0;f<=t;f++){const g=f/t;s[f]=this.getTangentAt(g,new L)}r[0]=new L,o[0]=new L;let l=Number.MAX_VALUE;const h=Math.abs(s[0].x),d=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=l&&(l=h,n.set(1,0,0)),d<=l&&(l=d,n.set(0,1,0)),u<=l&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(s[f-1],s[f]),a.length()>Number.EPSILON){a.normalize();const g=Math.acos(Je(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(c.makeRotationAxis(a,g))}o[f].crossVectors(s[f],r[f])}if(e===!0){let f=Math.acos(Je(r[0].dot(r[t]),-1,1));f/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(f=-f);for(let g=1;g<=t;g++)r[g].applyMatrix4(c.makeRotationAxis(s[g],f*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}function Al(){let i=0,t=0,e=0,n=0;function s(r,o,a,c){i=r,t=a,e=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,h,d){let u=(o-r)/l-(a-r)/(l+h)+(a-o)/h,f=(a-o)/h-(c-o)/(h+d)+(c-a)/d;u*=h,f*=h,s(o,a,u,f)},calc:function(r){const o=r*r,a=o*r;return i+t*r+e*o+n*a}}}const io=new L,Fa=new Al,Ba=new Al,Oa=new Al;class pv extends fv{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new L){const n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t;let a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,h;this.closed||a>0?l=s[(a-1)%r]:(io.subVectors(s[0],s[1]).add(s[0]),l=io);const d=s[a%r],u=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(io.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=io),this.curveType==="centripetal"||this.curveType==="chordal"){const f=this.curveType==="chordal"?.5:.25;let g=Math.pow(l.distanceToSquared(d),f),_=Math.pow(d.distanceToSquared(u),f),p=Math.pow(u.distanceToSquared(h),f);_<1e-4&&(_=1),g<1e-4&&(g=_),p<1e-4&&(p=_),Fa.initNonuniformCatmullRom(l.x,d.x,u.x,h.x,g,_,p),Ba.initNonuniformCatmullRom(l.y,d.y,u.y,h.y,g,_,p),Oa.initNonuniformCatmullRom(l.z,d.z,u.z,h.z,g,_,p)}else this.curveType==="catmullrom"&&(Fa.initCatmullRom(l.x,d.x,u.x,h.x,this.tension),Ba.initCatmullRom(l.y,d.y,u.y,h.y,this.tension),Oa.initCatmullRom(l.z,d.z,u.z,h.z,this.tension));return n.set(Fa.calc(c),Ba.calc(c),Oa.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new L().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}class ui extends Le{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);const r=[],o=[],a=[],c=[],l=new L,h=new Xt;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let d=0,u=3;d<=e;d++,u+=3){const f=n+d/e*s;l.x=t*Math.cos(f),l.y=t*Math.sin(f),o.push(l.x,l.y,l.z),a.push(0,0,1),h.x=(o[u]/t+1)/2,h.y=(o[u+1]/t+1)/2,c.push(h.x,h.y)}for(let d=1;d<=e;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new ne(o,3)),this.setAttribute("normal",new ne(a,3)),this.setAttribute("uv",new ne(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ui(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class pe extends Le{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};const l=this;s=Math.floor(s),r=Math.floor(r);const h=[],d=[],u=[],f=[];let g=0;const _=[],p=n/2;let m=0;M(),o===!1&&(t>0&&y(!0),e>0&&y(!1)),this.setIndex(h),this.setAttribute("position",new ne(d,3)),this.setAttribute("normal",new ne(u,3)),this.setAttribute("uv",new ne(f,2));function M(){const v=new L,x=new L;let w=0;const E=(e-t)/n;for(let T=0;T<=r;T++){const S=[],b=T/r,C=b*(e-t)+t;for(let D=0;D<=s;D++){const N=D/s,B=N*c+a,Y=Math.sin(B),z=Math.cos(B);x.x=C*Y,x.y=-b*n+p,x.z=C*z,d.push(x.x,x.y,x.z),v.set(Y,E,z).normalize(),u.push(v.x,v.y,v.z),f.push(N,1-b),S.push(g++)}_.push(S)}for(let T=0;T<s;T++)for(let S=0;S<r;S++){const b=_[S][T],C=_[S+1][T],D=_[S+1][T+1],N=_[S][T+1];(t>0||S!==0)&&(h.push(b,C,N),w+=3),(e>0||S!==r-1)&&(h.push(C,D,N),w+=3)}l.addGroup(m,w,0),m+=w}function y(v){const x=g,w=new Xt,E=new L;let T=0;const S=v===!0?t:e,b=v===!0?1:-1;for(let D=1;D<=s;D++)d.push(0,p*b,0),u.push(0,b,0),f.push(.5,.5),g++;const C=g;for(let D=0;D<=s;D++){const B=D/s*c+a,Y=Math.cos(B),z=Math.sin(B);E.x=S*z,E.y=p*b,E.z=S*Y,d.push(E.x,E.y,E.z),u.push(0,b,0),w.x=Y*.5+.5,w.y=z*.5*b+.5,f.push(w.x,w.y),g++}for(let D=0;D<s;D++){const N=x+D,B=C+D;v===!0?h.push(B,B+1,N):h.push(B+1,B,N),T+=3}l.addGroup(m,T,v===!0?1:2),m+=T}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new pe(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Ie extends pe{constructor(t=1,e=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new Ie(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Cr extends Le{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};const r=[],o=[];a(s),l(n),h(),this.setAttribute("position",new ne(r,3)),this.setAttribute("normal",new ne(r.slice(),3)),this.setAttribute("uv",new ne(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(M){const y=new L,v=new L,x=new L;for(let w=0;w<e.length;w+=3)f(e[w+0],y),f(e[w+1],v),f(e[w+2],x),c(y,v,x,M)}function c(M,y,v,x){const w=x+1,E=[];for(let T=0;T<=w;T++){E[T]=[];const S=M.clone().lerp(v,T/w),b=y.clone().lerp(v,T/w),C=w-T;for(let D=0;D<=C;D++)D===0&&T===w?E[T][D]=S:E[T][D]=S.clone().lerp(b,D/C)}for(let T=0;T<w;T++)for(let S=0;S<2*(w-T)-1;S++){const b=Math.floor(S/2);S%2===0?(u(E[T][b+1]),u(E[T+1][b]),u(E[T][b])):(u(E[T][b+1]),u(E[T+1][b+1]),u(E[T+1][b]))}}function l(M){const y=new L;for(let v=0;v<r.length;v+=3)y.x=r[v+0],y.y=r[v+1],y.z=r[v+2],y.normalize().multiplyScalar(M),r[v+0]=y.x,r[v+1]=y.y,r[v+2]=y.z}function h(){const M=new L;for(let y=0;y<r.length;y+=3){M.x=r[y+0],M.y=r[y+1],M.z=r[y+2];const v=p(M)/2/Math.PI+.5,x=m(M)/Math.PI+.5;o.push(v,1-x)}g(),d()}function d(){for(let M=0;M<o.length;M+=6){const y=o[M+0],v=o[M+2],x=o[M+4],w=Math.max(y,v,x),E=Math.min(y,v,x);w>.9&&E<.1&&(y<.2&&(o[M+0]+=1),v<.2&&(o[M+2]+=1),x<.2&&(o[M+4]+=1))}}function u(M){r.push(M.x,M.y,M.z)}function f(M,y){const v=M*3;y.x=t[v+0],y.y=t[v+1],y.z=t[v+2]}function g(){const M=new L,y=new L,v=new L,x=new L,w=new Xt,E=new Xt,T=new Xt;for(let S=0,b=0;S<r.length;S+=9,b+=6){M.set(r[S+0],r[S+1],r[S+2]),y.set(r[S+3],r[S+4],r[S+5]),v.set(r[S+6],r[S+7],r[S+8]),w.set(o[b+0],o[b+1]),E.set(o[b+2],o[b+3]),T.set(o[b+4],o[b+5]),x.copy(M).add(y).add(v).divideScalar(3);const C=p(x);_(w,b+0,M,C),_(E,b+2,y,C),_(T,b+4,v,C)}}function _(M,y,v,x){x<0&&M.x===1&&(o[y]=M.x-1),v.x===0&&v.z===0&&(o[y]=x/2/Math.PI+.5)}function p(M){return Math.atan2(M.z,-M.x)}function m(M){return Math.atan2(-M.y,Math.sqrt(M.x*M.x+M.z*M.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Cr(t.vertices,t.indices,t.radius,t.details)}}class Zi extends Cr{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,s=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,o,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Zi(t.radius,t.detail)}}class en extends Cr{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new en(t.radius,t.detail)}}class bn extends Cr{constructor(t=1,e=0){const n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new bn(t.radius,t.detail)}}class Cl extends Le{constructor(t=.5,e=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);const a=[],c=[],l=[],h=[];let d=t;const u=(e-t)/s,f=new L,g=new Xt;for(let _=0;_<=s;_++){for(let p=0;p<=n;p++){const m=r+p/n*o;f.x=d*Math.cos(m),f.y=d*Math.sin(m),c.push(f.x,f.y,f.z),l.push(0,0,1),g.x=(f.x/e+1)/2,g.y=(f.y/e+1)/2,h.push(g.x,g.y)}d+=u}for(let _=0;_<s;_++){const p=_*(n+1);for(let m=0;m<n;m++){const M=m+p,y=M,v=M+n+1,x=M+n+2,w=M+1;a.push(y,v,w),a.push(v,x,w)}}this.setIndex(a),this.setAttribute("position",new ne(c,3)),this.setAttribute("normal",new ne(l,3)),this.setAttribute("uv",new ne(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Cl(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class di extends Le{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const c=Math.min(o+a,Math.PI);let l=0;const h=[],d=new L,u=new L,f=[],g=[],_=[],p=[];for(let m=0;m<=n;m++){const M=[],y=m/n;let v=0;m===0&&o===0?v=.5/e:m===n&&c===Math.PI&&(v=-.5/e);for(let x=0;x<=e;x++){const w=x/e;d.x=-t*Math.cos(s+w*r)*Math.sin(o+y*a),d.y=t*Math.cos(o+y*a),d.z=t*Math.sin(s+w*r)*Math.sin(o+y*a),g.push(d.x,d.y,d.z),u.copy(d).normalize(),_.push(u.x,u.y,u.z),p.push(w+v,1-y),M.push(l++)}h.push(M)}for(let m=0;m<n;m++)for(let M=0;M<e;M++){const y=h[m][M+1],v=h[m][M],x=h[m+1][M],w=h[m+1][M+1];(m!==0||o>0)&&f.push(y,v,w),(m!==n-1||c<Math.PI)&&f.push(v,x,w)}this.setIndex(f),this.setAttribute("position",new ne(g,3)),this.setAttribute("normal",new ne(_,3)),this.setAttribute("uv",new ne(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new di(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class nn extends Le{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);const o=[],a=[],c=[],l=[],h=new L,d=new L,u=new L;for(let f=0;f<=n;f++)for(let g=0;g<=s;g++){const _=g/s*r,p=f/n*Math.PI*2;d.x=(t+e*Math.cos(p))*Math.cos(_),d.y=(t+e*Math.cos(p))*Math.sin(_),d.z=e*Math.sin(p),a.push(d.x,d.y,d.z),h.x=t*Math.cos(_),h.y=t*Math.sin(_),u.subVectors(d,h).normalize(),c.push(u.x,u.y,u.z),l.push(g/s),l.push(f/n)}for(let f=1;f<=n;f++)for(let g=1;g<=s;g++){const _=(s+1)*f+g-1,p=(s+1)*(f-1)+g-1,m=(s+1)*(f-1)+g,M=(s+1)*f+g;o.push(_,p,M),o.push(p,m,M)}this.setIndex(o),this.setAttribute("position",new ne(a,3)),this.setAttribute("normal",new ne(c,3)),this.setAttribute("uv",new ne(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new nn(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class mv extends tn{static get type(){return"RawShaderMaterial"}constructor(t){super(t),this.isRawShaderMaterial=!0}}class Jt extends js{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new k(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new k(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ld,this.normalScale=new Xt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new En,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Qd extends Jt{static get type(){return"MeshPhysicalMaterial"}constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Xt(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Je(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new k(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new k(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new k(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}}class Rl extends He{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new k(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class gv extends Rl{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(He.DEFAULT_UP),this.updateMatrix(),this.groundColor=new k(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const za=new re,Jh=new L,Qh=new L;class tf{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Xt(512,512),this.map=null,this.mapPass=null,this.matrix=new re,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new wl,this._frameExtents=new Xt(1,1),this._viewportCount=1,this._viewports=[new ve(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;Jh.setFromMatrixPosition(t.matrixWorld),e.position.copy(Jh),Qh.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Qh),e.updateMatrixWorld(),za.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(za),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(za)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const tu=new re,hr=new L,ka=new L;class _v extends tf{constructor(){super(new xn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Xt(4,2),this._viewportCount=6,this._viewports=[new ve(2,1,1,1),new ve(0,1,1,1),new ve(3,1,1,1),new ve(1,1,1,1),new ve(3,0,1,1),new ve(1,0,1,1)],this._cubeDirections=[new L(1,0,0),new L(-1,0,0),new L(0,0,1),new L(0,0,-1),new L(0,1,0),new L(0,-1,0)],this._cubeUps=[new L(0,1,0),new L(0,1,0),new L(0,1,0),new L(0,1,0),new L(0,0,1),new L(0,0,-1)]}updateMatrices(t,e=0){const n=this.camera,s=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),hr.setFromMatrixPosition(t.matrixWorld),n.position.copy(hr),ka.copy(n.position),ka.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(ka),n.updateMatrixWorld(),s.makeTranslation(-hr.x,-hr.y,-hr.z),tu.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(tu)}}class Ji extends Rl{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new _v}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class vv extends tf{constructor(){super(new Sl(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Mv extends Rl{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(He.DEFAULT_UP),this.updateMatrix(),this.target=new He,this.shadow=new vv}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class xv{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=eu(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const e=eu();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}}function eu(){return performance.now()}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:fl}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=fl);const ef={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};class Js{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const yv=new Sl(-1,1,1,-1,0,1);class wv extends Le{constructor(){super(),this.setAttribute("position",new ne([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new ne([0,2,0,0,2,0],2))}}const Sv=new wv;class Pl{constructor(t){this._mesh=new Lt(Sv,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,yv)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}}class bv extends Js{constructor(t,e){super(),this.textureID=e!==void 0?e:"tDiffuse",t instanceof tn?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=Sr.clone(t.uniforms),this.material=new tn({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this.fsQuad=new Pl(this.material)}render(t,e,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this.fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}class nu extends Js{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,n){const s=t.getContext(),r=t.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,o,4294967295),r.buffers.stencil.setClear(a),r.buffers.stencil.setLocked(!0),t.setRenderTarget(n),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}}class Ev extends Js{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}}class Tv{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){const n=t.getSize(new Xt);this._width=n.width,this._height=n.height,e=new On(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:oi}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new bv(ef),this.copyPass.material.blending=ri,this.clock=new xv}swapBuffers(){const t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){const e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){t===void 0&&(t=this.clock.getDelta());const e=this.renderer.getRenderTarget();let n=!1;for(let s=0,r=this.passes.length;s<r;s++){const o=this.passes[s];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),o.render(this.renderer,this.writeBuffer,this.readBuffer,t,n),o.needsSwap){if(n){const a=this.renderer.getContext(),c=this.renderer.state.buffers.stencil;c.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),c.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}nu!==void 0&&(o instanceof nu?n=!0:o instanceof Ev&&(n=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){const e=this.renderer.getSize(new Xt);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;const n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,s)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class Av extends Js{constructor(t,e,n=null,s=null,r=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new k}render(t,e,n){const s=t.autoClear;t.autoClear=!1;let r,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(r=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),t.autoClear=s}}const Cv={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new k(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};class Ws extends Js{constructor(t,e,n,s){super(),this.strength=e!==void 0?e:1,this.radius=n,this.threshold=s,this.resolution=t!==void 0?new Xt(t.x,t.y):new Xt(256,256),this.clearColor=new k(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new On(r,o,{type:oi}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let d=0;d<this.nMips;d++){const u=new On(r,o,{type:oi});u.texture.name="UnrealBloomPass.h"+d,u.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(u);const f=new On(r,o,{type:oi});f.texture.name="UnrealBloomPass.v"+d,f.texture.generateMipmaps=!1,this.renderTargetsVertical.push(f),r=Math.round(r/2),o=Math.round(o/2)}const a=Cv;this.highPassUniforms=Sr.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new tn({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];const c=[3,5,7,9,11];r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let d=0;d<this.nMips;d++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(c[d])),this.separableBlurMaterials[d].uniforms.invSize.value=new Xt(1/r,1/o),r=Math.round(r/2),o=Math.round(o/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;const l=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=l,this.bloomTintColors=[new L(1,1,1),new L(1,1,1),new L(1,1,1),new L(1,1,1),new L(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;const h=ef;this.copyUniforms=Sr.clone(h.uniforms),this.blendMaterial=new tn({uniforms:this.copyUniforms,vertexShader:h.vertexShader,fragmentShader:h.fragmentShader,blending:Ze,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new k,this.oldClearAlpha=1,this.basic=new Ce,this.fsQuad=new Pl(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(t,e){let n=Math.round(t/2),s=Math.round(e/2);this.renderTargetBright.setSize(n,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,s),this.renderTargetsVertical[r].setSize(n,s),this.separableBlurMaterials[r].uniforms.invSize.value=new Xt(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(t,e,n,s,r){t.getClearColor(this._oldClearColor),this.oldClearAlpha=t.getClearAlpha();const o=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),r&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=n.texture,t.setRenderTarget(null),t.clear(),this.fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this.fsQuad.render(t);let a=this.renderTargetBright;for(let c=0;c<this.nMips;c++)this.fsQuad.material=this.separableBlurMaterials[c],this.separableBlurMaterials[c].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[c].uniforms.direction.value=Ws.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[c]),t.clear(),this.fsQuad.render(t),this.separableBlurMaterials[c].uniforms.colorTexture.value=this.renderTargetsHorizontal[c].texture,this.separableBlurMaterials[c].uniforms.direction.value=Ws.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[c]),t.clear(),this.fsQuad.render(t),a=this.renderTargetsVertical[c];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this.fsQuad.render(t),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(n),this.fsQuad.render(t)),t.setClearColor(this._oldClearColor,this.oldClearAlpha),t.autoClear=o}getSeperableBlurMaterial(t){const e=[];for(let n=0;n<t;n++)e.push(.39894*Math.exp(-.5*n*n/(t*t))/t);return new tn({defines:{KERNEL_RADIUS:t},uniforms:{colorTexture:{value:null},invSize:{value:new Xt(.5,.5)},direction:{value:new Xt(.5,.5)},gaussianCoefficients:{value:e}},vertexShader:`varying vec2 vUv;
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
				}`})}}Ws.BlurDirectionX=new Xt(1,0);Ws.BlurDirectionY=new Xt(0,1);const Rv={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};class Pv extends Js{constructor(){super();const t=Rv;this.uniforms=Sr.clone(t.uniforms),this.material=new mv({name:t.name,uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader}),this.fsQuad=new Pl(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},ae.getTransfer(this._outputColorSpace)===_e&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===_d?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===vd?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Md?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===pl?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===xd?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===yd&&(this.material.defines.NEUTRAL_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}function Iv(i){const t=new cv({canvas:i,antialias:!0,powerPreference:"high-performance"});return t.setPixelRatio(Math.min(window.devicePixelRatio,2)),t.shadowMap.enabled=!0,t.shadowMap.type=md,t.outputColorSpace=pn,t.toneMapping=pl,t.toneMappingExposure=1.08,t}function Lv(i,t,e){const n=i.getSize(new Xt),s=Math.max(1,n.x),r=Math.max(1,n.y),o=new Tv(i);o.setPixelRatio(i.getPixelRatio()),o.setSize(s,r);const a=new Av(t,e);o.addPass(a);const c=new Ws(new Xt(Math.max(1,Math.floor(s*.5)),Math.max(1,Math.floor(r*.5))),.23,.28,.84);o.addPass(c);const l=new Pv;return o.addPass(l),{render:()=>o.render(),setSize:(h,d)=>{o.setPixelRatio(i.getPixelRatio()),o.setSize(h,d),c.resolution.set(Math.max(1,Math.floor(h*.5)),Math.max(1,Math.floor(d*.5)))},dispose:()=>o.dispose()}}class Dv extends Kd{constructor(){super();const t=new Zt;t.deleteAttribute("uv");const e=new Jt({side:cn}),n=new Jt,s=new Ji(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);const r=new Lt(t,e);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);const o=new Lt(t,n);o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),this.add(o);const a=new Lt(t,n);a.position.set(-5.607,-.754,-.758),a.rotation.set(0,.994,0),a.scale.set(1.97,1.534,3.955),this.add(a);const c=new Lt(t,n);c.position.set(6.167,.857,7.803),c.rotation.set(0,.561,0),c.scale.set(3.927,6.285,3.687),this.add(c);const l=new Lt(t,n);l.position.set(-2.017,.018,6.124),l.rotation.set(0,.333,0),l.scale.set(2.002,4.566,2.064),this.add(l);const h=new Lt(t,n);h.position.set(2.291,-.756,-2.621),h.rotation.set(0,-.286,0),h.scale.set(1.546,1.552,1.496),this.add(h);const d=new Lt(t,n);d.position.set(-2.193,-.369,-5.547),d.rotation.set(0,.516,0),d.scale.set(3.875,3.487,2.986),this.add(d);const u=new Lt(t,ys(50));u.position.set(-16.116,14.37,8.208),u.scale.set(.1,2.428,2.739),this.add(u);const f=new Lt(t,ys(50));f.position.set(-16.109,18.021,-8.207),f.scale.set(.1,2.425,2.751),this.add(f);const g=new Lt(t,ys(17));g.position.set(14.904,12.198,-1.832),g.scale.set(.15,4.265,6.331),this.add(g);const _=new Lt(t,ys(43));_.position.set(-.462,8.89,14.52),_.scale.set(4.38,5.441,.088),this.add(_);const p=new Lt(t,ys(20));p.position.set(3.235,11.486,-12.541),p.scale.set(2.5,2,.1),this.add(p);const m=new Lt(t,ys(100));m.position.set(0,20,0),m.scale.set(1,.1,1),this.add(m)}dispose(){const t=new Set;this.traverse(e=>{e.isMesh&&(t.add(e.geometry),t.add(e.material))});for(const e of t)e.dispose()}}function ys(i){const t=new Ce;return t.color.setScalar(i),t}function Uv(i,t,e=.35){const n=new Yc(i),s=n.fromScene(new Dv,.04).texture;return t.environment=s,t.environmentIntensity=e,n.dispose(),{texture:s}}function Nv(){let i=1337;return()=>((i=i*16807%2147483647)-1)/2147483646}function ko(i=256,t=40,e=4){const n=document.createElement("canvas");n.width=i,n.height=i;const s=n.getContext("2d"),r=Nv(),o=s.createImageData(i,i);for(let c=0;c<o.data.length;c+=4){const l=128+(r()-.5)*t;o.data[c]=l,o.data[c+1]=l,o.data[c+2]=l,o.data[c+3]=255}s.putImageData(o,0,0);const a=new Tl(n);return a.wrapS=yr,a.wrapT=yr,a.repeat.set(e,e),a.colorSpace=pn,a}function Fv(i){return new Qd({color:i,roughness:.15,metalness:.1,clearcoat:1,clearcoatRoughness:.08,iridescence:.85,iridescenceIOR:1.3,envMapIntensity:1.2})}function ue(i,t=!1){const e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,c=new Le;let l=0;for(let h=0;h<i.length;++h){const d=i[h];let u=0;if(e!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const f in d.attributes){if(!n.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;r[f]===void 0&&(r[f]=[]),r[f].push(d.attributes[f]),u++}if(u!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const f in d.morphAttributes){if(!s.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[f]===void 0&&(o[f]=[]),o[f].push(d.morphAttributes[f])}if(t){let f;if(e)f=d.index.count;else if(d.attributes.position!==void 0)f=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,f,h),l+=f}}if(e){let h=0;const d=[];for(let u=0;u<i.length;++u){const f=i[u].index;for(let g=0;g<f.count;++g)d.push(f.getX(g)+h);h+=i[u].attributes.position.count}c.setIndex(d)}for(const h in r){const d=iu(r[h]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,d)}for(const h in o){const d=o[h][0].length;if(d===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let u=0;u<d;++u){const f=[];for(let _=0;_<o[h].length;++_)f.push(o[h][_][u]);const g=iu(f);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(g)}}return c}function iu(i){let t,e,n,s=-1,r=0;for(let l=0;l<i.length;++l){const h=i[l];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}const o=new t(r),a=new Pe(o,e,n);let c=0;for(let l=0;l<i.length;++l){const h=i[l];if(h.isInterleavedBufferAttribute){const d=c/e;for(let u=0,f=h.count;u<f;u++)for(let g=0;g<e;g++){const _=h.getComponent(u,g);a.setComponent(u+d,g,_)}}else o.set(h.array,c);c+=h.count*e}return s!==void 0&&(a.gpuType=s),a}const Qi=Math.PI*2,Ha=i=>Math.min(1,Math.max(0,i));function Qs(i){const t=i.width,e=i.height;return[{x:t+3.8,z:e*.3,r:2.6,kind:"gate"},{x:3.4,z:e+3.9,r:2.6,kind:"camp"},{x:t+4.8,z:-2.8,r:2.4,kind:"stones"}]}function Bv(i,t,e,n=0){for(const s of i)if(Math.hypot(t-s.x,e-s.z)<s.r+n)return!0;return!1}const Ov=new k(8093834),zv=new k(11186103),kv=new k(5800012),Hv=new k(4160060),Gv=new k(3107381),Ga=new k(5913378),su=new k(7753774),Vv=new k(11569754),Wv=new k(9071170),so=new k;function ci(i,t,e,n,s=1){so.lerpColors(Ov,zv,Ha(t/n)),so.multiplyScalar(.9+Ge(i*4,t*4,e*4)*.2);const r=(Ha(1-t/.55)*.6+(Ge(i*3,t*4,e*3)>.8?.4:0))*s;return so.lerp(kv,Ha(r)*.8),so}function Mr(i,t,e,n,s,r){const o=new pe(s*.86,s,n,8,3),a=o.attributes.position;if(r)for(let l=0;l<a.count;l++){const h=a.getY(l);if(h>n*.1){const d=Ge(a.getX(l),h,a.getZ(l));a.setY(l,h-d*.3*n),a.setX(l,a.getX(l)*(.9+d*.2)),a.setZ(l,a.getZ(l)*(.9+d*.2))}}o.translate(t,n/2,e),i.parts.push(vt(o,(l,h,d)=>ci(l,h,d,n),.09));const c=new Zt(s*2.5,.1,s*2.5);if(c.translate(t,.05,e),i.parts.push(vt(c,(l,h,d)=>ci(l,h,d,n),.08)),!r){const l=new Zt(s*2.4,.1,s*2.4);l.translate(t,n+.05,e),i.parts.push(vt(l,(h,d,u)=>ci(h,d,u,n+.2,.4),.08))}}function Xn(i,t,e,n,s,r,o,a,c=2.2,l=1){const h=new Zt(s,r,o);h.rotateY(a),h.translate(t,e,n),i.parts.push(vt(h,(d,u,f)=>ci(d,u,f,c,l),.09))}function $c(i,t,e,n,s,r,o){for(let a=0;a<s;a++){const c=new en(.06+o()*.07,0);c.scale(1.2,1,1),c.translate(t+(o()-.5)*r,e+(o()-.5)*r*1.6,n+(o()-.5)*r),i.parts.push(vt(c,()=>o()<.5?Hv:Gv,.1))}}function Il(i,t,e,n){for(let s=0;s<e;s++){const r=t()*Qi,o=Math.sqrt(t())*n,a=.18+t()*.14,c=new pe(a,a,.04,6);c.rotateY(t()*Qi),c.translate(Math.cos(r)*o,.02,Math.sin(r)*o),i.parts.push(vt(c,(l,h,d)=>ci(l,h+.1,d,.6,1.4),.1))}}function Ll(i,t,e,n){for(let s=0;s<e;s++){const r=t()*Qi,o=Math.sqrt(t())*n,a=Xs(.3+t()*.45,t);a.translate(Math.cos(r)*o,.02,Math.sin(r)*o),i.parts.push(a)}}function Xv(i,t,e,n,s){const r=(s()-.5)*.25,o=new Zt(.4,.5,.1);o.translate(0,.25,0);const a=new pe(.2,.2,.1,10,1,!1,0,Math.PI);a.rotateX(Math.PI/2),a.translate(0,.5,0);for(const h of[o,a])h.rotateZ(r),h.rotateY(n),h.translate(t,0,e),i.parts.push(vt(h,(d,u,f)=>ci(d,u,f,.7),.1));const c=new k(2895928);for(let h=0;h<3;h++){const d=new Zt(.2-h*.04,.02,.012);d.translate(0,.42-h*.07,.055),d.rotateZ(r),d.rotateY(n),d.translate(t,0,e),i.parts.push(vt(d,()=>c))}const l=new Zt(.02,.2,.012);l.translate(0,.32,.055),l.rotateZ(r),l.rotateY(n),l.translate(t,0,e),i.parts.push(vt(l,()=>c))}function Yv(i,t,e,n,s){let r=0;for(let o=0;o<3;o++){const a=.45+s()*.4,c=new pe(.2,.2,a,8);c.rotateZ(Math.PI/2),c.translate(r+a/2,.2,(s()-.5)*.12),c.rotateY(n),c.translate(t,0,e),i.parts.push(vt(c,(l,h,d)=>ci(l,h,d,.5,1.3),.09)),r+=a+.05+s()*.15}}function qv(i){const t={parts:[],extra:[]},e=5,n=3;for(const s of[-1,1]){const r=s<0?e:n;for(let o=0;o<r;o++)Xn(t,s*.95+(i()-.5)*.04,.19+o*.38,(i()-.5)*.04,.52,.38,.52,(i()-.5)*.1,2.4)}for(let s=0;s<6;s++){const r=Math.PI-s*.17*Math.PI,o=new Zt(.34,.3,.52);o.rotateZ(r-Math.PI/2),o.translate(Math.cos(r)*.95,1.9+Math.sin(r)*.95,0),t.parts.push(vt(o,(a,c,l)=>ci(a,c,l,3,.5),.09))}Xn(t,.3,.15,.9,.34,.3,.5,.7,1),Xn(t,-.4,.15,1.1,.34,.3,.5,-.4,1),Xn(t,1.3,.2,.6,.52,.38,.52,.9,1),$c(t,-.95,1.1,.2,9,.3,i),$c(t,-.7,2.4,.1,5,.5,i),Mr(t,-2.2,-.2,1.7,.22,!1),Mr(t,2.1,.1,1.1,.22,!0),Mr(t,-1.9,1.7,.6,.22,!0),Yv(t,.8,-1.1,.4,i);for(let s=0;s<4;s++)Xv(t,-1.6+s*.75+(i()-.5)*.2,2.2+(i()-.5)*.3,(i()-.5)*.4,i);return Il(t,i,16,2.1),Ll(t,i,7,2.3),t}function $v(i){const t={parts:[],extra:[]};for(let h=0;h<9;h++){const d=h/9*Qi,u=Xs(.3,i);u.translate(Math.cos(d)*.34,.02,Math.sin(d)*.34),t.parts.push(u)}for(let h=0;h<3;h++){const d=new pe(.045,.05,.5,6);d.rotateZ(Math.PI/2-.25),d.rotateY(h/3*Qi+.4),d.translate(0,.07,0),t.parts.push(vt(d,()=>h%2?Ga:su,.1))}const e=new ui(.3,10);e.rotateX(-Math.PI/2),e.translate(0,.012,0),t.parts.push(vt(e,()=>new k(1907482)));const n=new Ie(.62,.8,4);n.rotateY(Math.PI/4),n.scale(1,1,1.35),n.translate(-1.5,.4,-.5),t.parts.push(vt(n,(h,d)=>d>.7?Wv:Vv,.1));const s=new Zt(.28,.5,.02);s.translate(-1.5,.27,.12),t.parts.push(vt(s,()=>new k(1907224)));for(const h of[-1,1]){const d=new pe(.012,.012,.22,4);d.translate(-1.5+h*.65,.11,.55),t.parts.push(vt(d,()=>Ga))}for(const[h,d,u]of[[.8,.5,.5],[-.3,.9,-.3]]){const f=new pe(.1,.1,.55,7);f.rotateZ(Math.PI/2),f.rotateY(u),f.translate(h,.1,d),t.parts.push(vt(f,()=>su,.1))}Xn(t,1.5,.15,-.6,.34,.3,.34,.3,1,0),Xn(t,1.85,.12,-.35,.26,.24,.26,-.2,1,0);const r=new pe(.13,.13,.34,9);r.translate(1.45,.17,-1),t.parts.push(vt(r,(h,d)=>Math.abs(d-.17)>.12?new k(3816e3):Ga,.08));for(let h=0;h<3;h++)Xn(t,.2+h*.5,.18+(h===1?.36:0),-2,.5,.36,.5,(i()-.5)*.15,1.2);Mr(t,-2.5,1.4,1.2,.2,!0),Mr(t,2.4,1,.6,.2,!0),Il(t,i,12,2),Ll(t,i,6,2.3);const o=(h,d)=>new Ce({color:h,transparent:!0,opacity:d,blending:Ze,depthWrite:!1}),a=new Lt(new Ie(.1,.34,6),o(16743199,.85));a.position.y=.22;const c=new Lt(new Ie(.055,.22,5),o(16766814,.95));c.position.y=.17;const l=new Ji(16747066,1.4,3.4,1.6);return l.position.set(0,.45,0),t.extra.push(a,c,l),t.camp={x:0,z:0,flames:[a,c],light:l},t}function Zv(i){const t={parts:[],extra:[]};for(let s=0;s<6;s++){const r=s/6*Qi+.3,o=1.05+i()*.65,a=new pe(.13,.22,o,4);a.rotateY(i()*Qi),a.rotateZ((i()-.5)*.12),a.translate(Math.cos(r)*1.35,o/2,Math.sin(r)*1.35),t.parts.push(vt(a,(c,l,h)=>ci(c,l,h,1.7),.1)),$c(t,Math.cos(r)*1.35,.35,Math.sin(r)*1.35,2,.2,i)}Xn(t,0,.13,0,.8,.26,.8,.2,1,.6),Xn(t,0,.32,0,.55,.12,.55,-.1,1,.3),Xn(t,2,.25,.9,.9,.2,.34,.7,1),Il(t,i,10,1.9),Ll(t,i,5,2.2);const e=new Lt(new bn(.1,0),new Jt({color:10217471,emissive:3718648,emissiveIntensity:2.2,roughness:.2}));e.scale.set(.8,1.4,.8),e.position.set(0,.62,0);const n=new Ji(6015231,.9,3.2,1.6);return n.position.set(0,.7,0),t.extra.push(e,n),t}function jv(i,t){const e=new ke,n=[],s=[],r=i.width,o=i.height,a=(()=>{let c=1357;return()=>((c=c*16807%2147483647)-1)/2147483646})();for(const c of Qs(i)){const l=c.kind==="gate"?qv(a):c.kind==="camp"?$v(a):Zv(a),h=t(c.x,c.z),d=Math.atan2(r/2-c.x,o/2-c.z),u=new re().makeRotationY(d).setPosition(c.x,h,c.z);for(const g of l.parts)g.applyMatrix4(u);const f=new Lt(ue(l.parts,!1),new Jt({vertexColors:!0,roughness:.92}));f.castShadow=!0,f.receiveShadow=!0,e.add(f);for(const g of l.extra)g.position.applyMatrix4(u),g.isMesh&&(g.rotation.y+=d,g.material instanceof Jt&&s.push(g)),e.add(g);l.camp&&n.push({x:c.x,y:h,z:c.z,flames:l.camp.flames,light:l.camp.light})}return{group:e,campfires:n,runes:s}}const Oe=Math.PI*2;function Kv(i=701){let t=i;return()=>((t=t*16807%2147483647)-1)/2147483646}function Ge(i,t,e){let n=Math.imul(Math.round(i*128)|0,374761393)^Math.imul(Math.round(t*128)|0,668265263)^Math.imul(Math.round(e*128)|0,1274126177);return n=Math.imul(n^n>>>13,1274126177),n^=n>>>16,(n>>>0)/4294967295}const Rn=i=>Math.min(1,Math.max(0,i));function vt(i,t,e=0){const n=i.index?i.toNonIndexed():i.clone();n.deleteAttribute("uv"),n.computeVertexNormals();const s=n.attributes.position,r=new Float32Array(s.count*3);for(let o=0;o<s.count;o++){const a=t(s.getX(o),s.getY(o),s.getZ(o));r[o*3+0]=a.r,r[o*3+1]=a.g,r[o*3+2]=a.b}if(e>0)for(let o=0;o+2<s.count;o+=3){const a=(s.getX(o)+s.getX(o+1)+s.getX(o+2))/3,c=(s.getY(o)+s.getY(o+1)+s.getY(o+2))/3,l=(s.getZ(o)+s.getZ(o+1)+s.getZ(o+2))/3,h=1+(Ge(a,c,l)-.5)*2*e;for(let d=0;d<3;d++)r[(o+d)*3+0]*=h,r[(o+d)*3+1]*=h,r[(o+d)*3+2]*=h}return n.setAttribute("color",new Pe(r,3)),n}function ru(i,t,e){const n=i.attributes.position.array;let s=-1/0;for(let r=0;r+8<n.length;r+=9){const o=n[r],a=n[r+1],c=n[r+2],l=n[r+3],h=n[r+4],d=n[r+5],u=n[r+6],f=n[r+7],g=n[r+8],_=(d-g)*(o-u)+(u-l)*(c-g);if(Math.abs(_)<1e-9)continue;const p=((d-g)*(t-u)+(u-l)*(e-g))/_,m=((g-c)*(t-u)+(o-u)*(e-g))/_,M=1-p-m;p<0||m<0||M<0||(s=Math.max(s,p*a+m*h+M*f))}return s}const Jv=new k(3818584),Zc=new k(6714508),Qv=new k(8226972),nf=new k(5075014),tM=new k(5999687),eM=new k(13623541),nM=new k(16317180);function Va(i,t,e,n,s=5){const r=new Ie(i,t,e,s),o=r.attributes.position,a=n()*Oe,c=n()*Oe,l=.1+n()*.08,h=.06+n()*.05,d=n()*50;for(let f=0;f<o.count;f++){const g=o.getX(f),_=o.getY(f),p=o.getZ(f),m=Rn((_+t*.5)/t),M=Math.atan2(p,g),y=Math.sin(m*(Math.PI*.5))*t,v=1+Math.sin(m*Math.PI)*.22,x=1+l*Math.sin(M*2+a)+h*Math.sin(M*4+c),w=.95+Ge(g+d,_,p)*.1,E=v*x*w;o.setX(f,g*E),o.setZ(f,p*E),o.setY(f,y+(m>.05?(Ge(g,_+d,p)-.5)*t*.05:0))}const u=new k;return vt(r,(f,g,_)=>{const p=Rn(g/Math.max(.1,t)),m=Ge(f*.6,g*.8,_*.6);return u.lerpColors(tM,nf,Rn(p*1.15)),p>.42&&m>.62&&u.lerp(Zc,Rn((m-.62)*2.2)*.55),u},.07)}function To(i,t,e,n,s=2.05,r=6){const o=new Ie(i,t,e,r),a=o.attributes.position,c=n()*Oe,l=n()*Oe,h=n()*Oe,d=.14+n()*.1,u=.08+n()*.08,f=n()*Oe,g=n()*50;for(let p=0;p<a.count;p++){const m=a.getX(p),M=a.getY(p),y=a.getZ(p),v=(M+t*.5)/t;if(v<.96){const x=Math.atan2(y,m),w=1+d*Math.sin(x*3+c)+u*Math.sin(x*5+l)+.05*Math.sin(x*8+h),E=v*5,T=1+(E-Math.floor(E)-.5)*.09,S=.93+Ge(m+g,M,y)*.14,b=w*T*S;a.setX(p,m*b),a.setZ(p,y*b),v>.04&&a.setY(p,M+(Ge(m,M+g,y)-.5)*t*.035)}}o.translate(0,t*.5,0);const _=new k;return vt(o,(p,m,M)=>{const y=Math.atan2(M,p),v=s+Math.sin(y*3+f)*.25*(t/4.5),x=Math.min(v,t*.68),w=m/t;if(m<x)_.lerpColors(Jv,Zc,Math.max(0,m/Math.max(.1,x)));else if(m<v)_.lerpColors(Zc,Qv,Rn((m-x)/Math.max(.2,t-x)));else{const E=Math.min(1,(m-v)/(.65*(t/4.5)));return _.lerpColors(eM,nM,E),_}return w<.3&&_.lerp(nf,(1-w/.3)*.85),_.multiplyScalar(.95+.05*Math.sin(m*11+f)),_},.09)}function iM(i,t,e,n){const s=new Ie(i,t,e,1),r=s.attributes.position;for(let o=0;o<r.count;o++){const a=r.getY(o);if(a<0){const c=1+(Ge(r.getX(o),a,r.getZ(o))-.5)*2*n;r.setX(o,r.getX(o)*c),r.setZ(o,r.getZ(o)*c),r.setY(o,a+(Ge(r.getZ(o),a,r.getX(o))-.5)*t*.08)}}return s}function Ko(i,t,e,n=1){const s=new en(i,t),r=s.attributes.position;for(let o=0;o<r.count;o++){const a=r.getX(o),c=r.getY(o),l=r.getZ(o),h=1+(Ge(a,c,l)-.5)*2*e;r.setXYZ(o,a*h,c*h*n,l*h)}return s}function Ho(i,t){const e=[],n=.88+t()*.25,s=new k(6044968),r=new k(4074012),o=new k,a=new pe(.04*i,.075*i,.36*i,5);a.translate(0,.18*i,0),e.push(vt(a,(u,f)=>o.copy(s).lerp(r,1-Rn(f/(.36*i)))));const c=new Ie(.11*i,.09*i,5);c.translate(0,.045*i,0),e.push(vt(c,()=>r));const l=new k(1919537).multiplyScalar(n),h=new k(3963978).multiplyScalar(n),d=[{r:.36,h:.44,y:.4},{r:.29,h:.4,y:.62},{r:.22,h:.36,y:.83},{r:.14,h:.32,y:1.03}];for(const u of d){const f=iM(u.r*i,u.h*i,7,.16);f.rotateY(t()*Math.PI),f.translate((t()-.5)*.03*i,u.y*i,(t()-.5)*.03*i);const g=(u.y-u.h/2)*i;e.push(vt(f,(_,p)=>o.copy(l).lerp(h,Rn((p-g)/(u.h*i))),.07))}return e}function Dl(i,t,e=1){const n=[],s=new k(5914410),r=new k(4402718),o=new k,a=.68*i,c=new pe(.05*i,.105*i,a,6);c.translate(0,a*.5,0),n.push(vt(c,(g,_)=>o.copy(r).lerp(s,Rn(_/(.25*i)))));const l=new Ie(.135*i,.1*i,6);l.translate(0,.05*i,0),n.push(vt(l,()=>r));const h=new k().setHSL(.27+t()*.06,.45,.28+t()*.06),d=h.clone().multiplyScalar(.62),u=h.clone().multiplyScalar(1.3),f=5+Math.floor(t()*2);for(let g=0;g<f;g++){const _=g===0,p=(g-1)/Math.max(1,f-1)*Oe+t()*.45,m=(_?.31:.25+t()*.06)*i,M=Ko(m,e,.14,.84),y=_?.03*i:(.16+t()*.04)*i,v=Math.cos(p)*y,x=Math.sin(p)*y,w=(_?.84:.63+t()*.12)*i;M.translate(v,w,x),n.push(vt(M,(E,T)=>o.copy(d).lerp(u,Rn((T-.42*i)/(.65*i))),.06))}return n}function Jo(i,t,e=1){const n=[],s=new k(15328728),r=new k(2828840),o=new k,a=.86*i,c=new pe(.03*i,.058*i,a,6);c.translate(0,a/2,0),n.push(vt(c,(u,f,g)=>{const _=f*11+g*40;return _-Math.floor(_)<.14?r:s}));const l=new k().setHSL(.19+t()*.06,.55,.42+t()*.06),h=l.clone().multiplyScalar(.7),d=l.clone().multiplyScalar(1.25);for(let u=0;u<4;u++){const f=u/4*Oe+t()*.6,g=(u===3?.18:.21+t()*.05)*i,_=Ko(g,e,.16,1.08),p=u===0||u===3?.03*i:.1*i;_.translate(Math.cos(f)*p,(.65+u*.15)*i,Math.sin(f)*p),n.push(vt(_,(m,M)=>o.copy(h).lerp(d,Rn((M-.5*i)/(.65*i))),.06))}return n}function sf(i,t){const e=[],n=new k().setHSL(.28+t()*.05,.5,.26+t()*.05),s=n.clone().multiplyScalar(.65),r=n.clone().multiplyScalar(1.3),o=new k,a=3;for(let c=0;c<a;c++){const l=c/a*Oe+t(),h=Ko((.13+t()*.05)*i,1,.16,.8);h.translate(Math.cos(l)*.1*i,.1*i,Math.sin(l)*.1*i),e.push(vt(h,(d,u)=>o.copy(s).lerp(r,Rn(u/(.25*i))),.06))}if(t()<.5){const c=new k(t()<.5?12597547:8141549);for(let l=0;l<5;l++){const h=new en(.018*i,0),d=t()*Oe;h.translate(Math.cos(d)*.17*i,(.1+t()*.12)*i,Math.sin(d)*.17*i),e.push(vt(h,()=>c))}}return e}function Xs(i,t){const e=Ko(.22*i,1,.22,.72);e.rotateY(t()*Math.PI*2);const n=.85+t()*.3,s=new k(8027784).multiplyScalar(n),r=new k(5666890),o=new k;return vt(e,(a,c)=>o.copy(s).lerp(r,Rn((c/(.22*i)-.1)*.9)*.6),.1)}function sM(i,t){const e=new ke,n=i.width,s=i.height,r=Kv(4242),o=Qs(i),a=i.waypoints[0],c=i.waypoints[1]??a,l=a%n+.5,h=Math.floor(a/n)+.5,d=c%n+.5,u=Math.floor(c/n)+.5,f=d-l,g=u-h,_=i.waypoints[i.waypoints.length-1],p=_%n+.5,m=Math.floor(_/n)+.5;let M=l,y=h,v=0;Math.abs(f)>=Math.abs(g)?(v=f>=0?Math.PI/2:-Math.PI/2,M=l-Math.sign(f||1)*.25):(v=g>=0?0:Math.PI,y=h-Math.sign(g||1)*.25);const x=[],w=[],E=[],T=(Z,st)=>{const at=Z<0?-Z:Z>n?Z-n:0,St=st<0?-st:st>s?st-s:0;return Math.hypot(at,St)},S=.35,b=(Z,st,at,St=1.32)=>T(Z,st)>=at*St-S,C=(Z,st,at,St=.85)=>{for(const U of o)if(Math.hypot(Z-U.x,st-U.z)<U.r+at+St)return!0;return!1},D=(Z,st,at=0)=>{if(Math.hypot(Z-l,st-h)<1.7+at||Math.hypot(Z-p,st-m)<1.5+at)return!0;if(t){for(const St of t)if(Math.hypot(Z-(St+.5),st-0)<1.5+at)return!0}return!1},N=(Z,st,at,St)=>{if(!b(Z,st,at,1.24)||D(Z,st)||C(Z,st,at*1.15,.95))return;const U=Va(at,St,9,r,5);U.rotateY(r()*Oe),U.translate(Z,-.06,st),x.push(U),w.push({x:Z,z:st,r:at});const Ft=r()*Oe,Et=Z+Math.cos(Ft)*at*.45,Pt=st+Math.sin(Ft)*at*.45,wt=at*.72;if(b(Et,Pt,wt,1.24)&&!D(Et,Pt)&&!C(Et,Pt,wt*1.15,.95)){const Vt=Va(wt,St*.68,7,r,4);Vt.rotateY(r()*Oe),Vt.translate(Et,-.06,Pt),x.push(Vt)}},B=(Z,st,at,St,U,Ft=!0)=>{if(!b(Z,st,at,1.32)||C(Z,st,at*1.1,.7))return;const Et=-.18,Pt=U!==null?St*U:St+10,wt=To(at,St,9,r,Pt,7);wt.rotateY(r()*Oe),wt.translate(Z,Et,st),x.push(wt),E.push({x:Z,z:st,r:at*1.35,height:St,snowLineY:Et+Pt}),Ft&&w.push({x:Z,z:st,r:at});for(let Vt=0;Vt<2;Vt++){const yt=r()*Oe,I=at*(.42+r()*.24),A=Z+Math.cos(yt)*I,q=st+Math.sin(yt)*I,ot=at*(.62+r()*.16);if(!b(A,q,ot,1.32)||C(A,q,ot*1.1,.7))continue;const ht=St*(.56+r()*.22),rt=U!==null?ht*(U+.06):ht+10,Bt=To(ot,ht,8,r,rt,6);Bt.rotateY(r()*Oe),Bt.translate(A,Et,q),x.push(Bt),E.push({x:A,z:q,r:ot*1.35,height:ht,snowLineY:Et+rt})}};for(let Z=-3.8;Z<=n-.6;Z+=1.5){const st=1.35+r()*.32,at=1.35+r()*.7,St=-(st*1.18-.25)-r()*.35;N(Z+(r()-.5)*.32,St,st,at)}for(let Z=-2.2;Z<=s+1.2;Z+=1.5){const st=1.35+r()*.32,at=1.35+r()*.7,St=-(st*1.18-.25)-r()*.35;N(St,Z+(r()-.5)*.32,st,at)}{const Z=n+1.15,st=-1.55,at=1.05,St=1;if(b(Z,st,at,1.2)&&!C(Z,st,.35,.15)){const U=Va(at,St,8,r,4);U.rotateY(r()*Oe),U.translate(Z,-.06,st),x.push(U),w.push({x:Z,z:st,r:at})}}for(let Z=-7.5;Z<=n+1.5;Z+=2.2){const st=2.1+r()*.45,at=3.7+r()*1.5,St=-3.5-r()*1,U=r()<.28&&at>4.4;B(Z+(r()-.5)*.45,St,st,at,U?.78+r()*.08:null)}for(let Z=-4.8;Z<=s+1.5;Z+=2.2){const st=2.1+r()*.45,at=3.7+r()*1.5,St=-3.5-r()*1,U=r()<.28&&at>4.4;B(St,Z+(r()-.5)*.45,st,at,U?.78+r()*.08:null)}for(let Z=-12.5;Z<=n+3.5;Z+=3.1){const st=3.2+r()*.8,at=6.8+r()*2.5,St=-7.4-r()*2.3;B(Z+(r()-.5)*.65,St,st,at,.52,!1)}for(let Z=-9;Z<=s+3;Z+=3.1){const st=3.2+r()*.8,at=6.8+r()*2.5,St=-7.4-r()*2.3;B(St,Z+(r()-.5)*.65,st,at,.52,!1)}B(-7.8,-7.8,4.4,9.8,.48,!1),B(-11.2,-5.2,3.8,8.6,.5,!1),B(-5.2,-11.2,3.8,8.6,.5,!1);for(let st=0;st<7;st++){const at=st/6,St=-3.4-at*10.5-Math.sin(at*Math.PI)*2.2,U=s-.8+at*10.2+Math.sin(at*Math.PI*.8)*1.5,Ft=1-at*.62,Et=2.6*Ft+r()*.35,Pt=5.6*Ft+r()*.8,wt=at<.45&&r()<.55?.68+at*.2:null;B(St+(r()-.5)*.4,U+(r()-.5)*.4,Et,Pt,wt),st%2===0&&N(St+Et*.72,U-Et*.35,1.25*Ft+.4,1.3*Ft+.4)}for(let st=0;st<8;st++){const at=st/7,St=n-.5+at*14.5,U=-4.8+Math.sin(at*Math.PI*.85)*1.4+at*1.5,Ft=1-at*.58,Et=2.75*Ft+r()*.4,Pt=6*Ft+r()*.9,wt=at<.5&&r()<.6?.64+at*.22:null;if(B(St+(r()-.5)*.4,U+(r()-.5)*.4,Et,Pt,wt),st<7){const Vt=3.1*Ft+r()*.45,yt=7.2*Ft+r()*1.1;B(St+.8,U-3.2-r()*1.1,Vt,yt,.56,!1)}st%2===1&&U+Et*.68<=-2.2&&N(St,U+Et*.68,1.2*Ft+.45,1.25*Ft+.4)}for(const Z of[-1,1]){const st=To(1.3,2.7,7,r,10,5),at=new L(Z*1.4,-.08,-1.35).applyAxisAngle(new L(0,1,0),v),St=M+at.x,U=y+at.z;b(St,U,1.3,1.25)&&!C(St,U,1.3,.7)&&(st.translate(St,at.y,U),x.push(st),w.push({x:St,z:U,r:1.3}))}if(x.length>0){const Z=ue(x,!1),st=[],at=(U,Ft,Et)=>{for(const Pt of E)if(Math.hypot(U-Pt.x,Ft-Pt.z)<Pt.r*1.15){const Vt=Pt.snowLineY-.28*(Pt.height/4.5)-.2;if(Et>=Vt)return!1}return!0};for(const U of w){let Ft=0;for(let Et=0;Et<26&&Ft<4;Et++){const Pt=r()*Oe,wt=U.r*(.35+r()*.72),Vt=U.x+Math.cos(Pt)*wt,yt=U.z+Math.sin(Pt)*wt;if(T(Vt,yt)<.3||D(Vt,yt,.1)||C(Vt,yt,.45,.5)||st.some(([ot,ht])=>Math.hypot(Vt-ot,yt-ht)<.56))continue;const I=ru(Z,Vt,yt);if(!Number.isFinite(I)||I<-.04||I>.72)continue;const A=.52+r()*.36;if(!at(Vt,yt,I+1.05*A))continue;const q=r()<.62?Dl(A,r,1):Jo(A*1.05,r,1);for(const ot of q)ot.translate(Vt,I-.03,yt),x.push(ot);st.push([Vt,yt]),Ft++}}for(const U of E){let Ft=0;const Et=U.height>5?4:3;for(let Pt=0;Pt<30&&Ft<Et;Pt++){const wt=r()*Oe,Vt=U.r*(.32+r()*.55),yt=U.x+Math.cos(wt)*Vt,I=U.z+Math.sin(wt)*Vt;if(T(yt,I)<.45||D(yt,I,.25)||C(yt,I,.5,.6)||st.some(([rt,Bt])=>Math.hypot(yt-rt,I-Bt)<.62))continue;const A=ru(Z,yt,I);if(!Number.isFinite(A)||A<.32||A>3.6||A<1.15&&r()<.35)continue;const q=.5+r()*.42,ot=A+1.18*q;if(!at(yt,I,ot))continue;const ht=Ho(q,r);for(const rt of ht)rt.translate(yt,A-.04,I),x.push(rt);st.push([yt,I]),Ft++}}const St=new Lt(ue(x,!1),new Jt({vertexColors:!0,roughness:.88,metalness:.04}));St.castShadow=!0,St.receiveShadow=!0,e.add(St)}const Y=new ke;Y.position.set(M,0,y),Y.rotation.y=v;const z=new k(3621201),P=new k(6583435),F=new k(4862495),j=[],tt=11,pt=.58;for(let Z=0;Z<tt;Z++){const st=Z/(tt-1)*Math.PI,at=new Zi(.22,0);at.scale(1.15,.95,1.5),at.rotateZ(st-Math.PI/2),at.translate(Math.cos(st)*pt,Math.sin(st)*pt+.06,-.05),j.push(vt(at,(St,U)=>U>.45?P:z,.08))}const mt=new Zi(.88,1);mt.scale(1.25,.65,.85),mt.translate(0,.98,-.35),j.push(vt(mt,()=>P,.08));const ut=new Zt(1.6,1.2,.5);ut.translate(0,.55,-1.05),j.push(vt(ut,()=>z));for(const Z of[-1,1]){const st=new Zt(.11,.62,.14);st.translate(Z*.44,.31,-.08),j.push(vt(st,()=>F))}const H=new Zt(1.02,.11,.16);H.translate(0,.63,-.08),j.push(vt(H,()=>F));const nt=new Lt(ue(j,!1),new Jt({vertexColors:!0,roughness:.9}));nt.castShadow=!0,nt.receiveShadow=!0,Y.add(nt);const ft=new Lt(new Zt(.84,.62,.82),new Ce({color:197896}));ft.position.set(0,.31,-.44),Y.add(ft);const lt=new bn(.09,0),ct=new Jt({color:16757575,emissive:16739072,emissiveIntensity:2,roughness:.25});for(const Z of[-1,1]){const st=new Lt(lt,ct);st.position.set(Z*.56,.48,.12),Y.add(st)}const xt=new Ji(16746547,2.2,4,1.5);return xt.position.set(0,.55,.35),Y.add(xt),e.add(Y),e}const jc=-.11,rM=-.4,oM=70;function aM(i=808){let t=i;return()=>((t=t*16807%2147483647)-1)/2147483646}const Kc=(i,t,e)=>{const n=Math.min(1,Math.max(0,(e-i)/(t-i)));return n*n*(3-2*n)};function cM(i){const t=[],e=new k(6583435),n=new k(9132587),s=new k(7620384),r=new k(6043158);for(const a of[-.46,.46]){const c=new Zt(.14,.08,.88);c.translate(a,.03,0),t.push(vt(c,()=>e,.06))}const o=7;for(let a=0;a<o;a++){const c=a/(o-1)-.5,l=.052+(.25-c*c)*.05,h=new Zt(.115,.026,.84);h.translate(c*.86,l,0),t.push(vt(h,()=>a%2===0?n:s,.05))}for(const a of[-.39,.39]){for(const l of[-.36,0,.36]){const h=new Zt(.055,.16,.055);h.translate(l,.12,a),t.push(vt(h,()=>r))}const c=new Zt(.86,.035,.045);c.translate(0,.19,a),t.push(vt(c,()=>r))}if(!i)for(const a of t)a.rotateY(Math.PI/2);return t}function lM(i){const t=new Qd({vertexColors:!0,roughness:.12,metalness:.05,clearcoat:1,clearcoatRoughness:.08});return t.onBeforeCompile=e=>{e.uniforms.uTime=i,e.vertexShader=e.vertexShader.replace("#include <common>",`#include <common>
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
        `)},t}function hM(i,t,e,n,s){const o=Math.ceil(oM/.5),a=[],c=[],l=[],h=new k;for(let u=0;u<=o;u++){const f=i+u*.5,g=t(f),_=.5+.8*Kc(i,i+8,f),p=Kc(i,i+2.2,f),m=.017+(jc-.017)*p,M=Math.max(0,1-Math.abs(f-(i+1.5))/1.1);for(const y of[-1,0,1])a.push(g+y*_,m,f),h.copy(y===0?n:e).lerp(s,M*.8),c.push(h.r,h.g,h.b)}for(let u=0;u<o;u++)for(let f=0;f<2;f++){const g=u*3+f,_=g+1,p=(u+1)*3+f,m=p+1;l.push(g,p,_,_,p,m)}const d=new Le;return d.setAttribute("position",new ne(a,3)),d.setAttribute("color",new ne(c,3)),d.setIndex(l),d.computeVertexNormals(),d.toNonIndexed()}function uM(i){const t=new ke,e=i.width,n=i.height,s=aM(909),r=i.river?i.river.map(C=>[C%e,Math.floor(C/e)]):id(i),o=new Set(r.map(([C,D])=>D*e+C)),a=new Set,c=new Set,l=[],h=[],d=[],u=new k(957144),f=new k(5030896),g=new k(14742270),_=new k(7042696),p=new k(5078087),m=new k(8034876),M=new k(9676362),y=new k(5978658),v=new k(4099918),x=new k(16033480),E=r[r.length-1][0]+.5,T=C=>{const D=Kc(n+1,n+12,C);return E+Math.sin((C-n)*.17+.6)*1.6*D};for(const[C,D]of r){const N=D*e+C;D===0&&c.add(C);const B=i.tiles[N]===1;B&&a.add(N);const Y=new mn(1.02,1.02,2,2);if(Y.rotateX(-Math.PI/2),Y.translate(C+.5,.017,D+.5),l.push(vt(Y,P=>Math.abs(P-(C+.5))>.36?f:u)),D===0){for(const F of[-.45,.45]){const j=new Zi(.24,0);j.scale(.9,1.3,1.2),j.translate(C+.5+F,.2,.05),h.push(vt(j,()=>_,.08))}const P=new Zi(.32,0);P.scale(1.8,.65,1),P.translate(C+.5,.44,.02),h.push(vt(P,()=>_,.08))}if(!B&&s()<.3){const P=C+.5+(s()-.5)*.4,F=D+.5+(s()-.5)*.4,j=new ui(.06+s()*.04,8);if(j.rotateX(-Math.PI/2),j.translate(P,.024,F),l.push(vt(j,()=>v)),s()<.5){const tt=new Ie(.025,.04,5);tt.translate(P,.045,F),l.push(vt(tt,()=>x))}}const z=[[C-1,D,C+.03,D+.5],[C+1,D,C+.97,D+.5],[C,D-1,C+.5,D+.03],[C,D+1,C+.5,D+.97]];for(const[P,F,j,tt]of z){if(P<0||F<0||P>=e||F>=n||o.has(F*e+P)||B&&i.tiles[F*e+P]===1)continue;const pt=P===C;for(let mt=-1;mt<=1;mt++){const ut=new Zi(.085+s()*.04,0);ut.scale(1.2,.65,1.2);const H=j+(pt?mt*.3+(s()-.5)*.08:(s()-.5)*.04),nt=tt+(pt?(s()-.5)*.04:mt*.3+(s()-.5)*.08);ut.rotateY(s()*Math.PI),ut.translate(H,.028,nt),h.push(vt(ut,()=>s()>.35?_:p,.1))}if(!B&&s()<.45){const mt=j+(pt?(s()-.5)*.5:(s()-.5)*.05),ut=tt+(pt?(s()-.5)*.05:(s()-.5)*.5);for(let H=0;H<4;H++){const nt=.28+s()*.22,ft=new Ie(.012,nt,4);if(ft.rotateZ((s()-.5)*.3),ft.rotateX((s()-.5)*.3),ft.translate(mt+(s()-.5)*.08,nt/2,ut+(s()-.5)*.08),h.push(vt(ft,()=>s()<.5?m:M)),H===0){const lt=new pe(.014,.014,.07,5);lt.translate(mt,nt*.85,ut),h.push(vt(lt,()=>y))}}}}if(B){const P=C>0&&i.tiles[D*e+(C-1)]===1||C<e-1&&i.tiles[D*e+(C+1)]===1,F=cM(P);for(const j of F)j.translate(C+.5,0,D+.5),d.push(j)}}l.push(hM(n,T,f,u,g));const S={uTime:{value:0}},b=lM(S.uTime);if(l.length>0){const C=new Lt(ue(l,!1),b);C.receiveShadow=!0,t.add(C)}if(h.length>0){const C=new Lt(ue(h,!1),new Jt({vertexColors:!0,roughness:.9,side:Qe}));C.castShadow=!0,C.receiveShadow=!0,t.add(C)}if(d.length>0){const C=new Lt(ue(d,!1),new Jt({vertexColors:!0,roughness:.82}));C.castShadow=!0,C.receiveShadow=!0,t.add(C)}return{group:t,bridgeTiles:a,riverColsAtNorth:c,riverCells:o,exitX:E,extX:T,update:C=>{S.uTime.value=C}}}function dM(i,t,e,n){const s=Tr(i),r=new Map;for(const u of[s.short,s.mid,s.long]){let f=0;for(let g=0;g<u.length-1;g++){const _=u[g],p=u[g+1];let m=_%t,M=Math.floor(_/t);const y=p%t,v=Math.floor(p/t),x=Math.sign(y-m),w=Math.sign(v-M),E=Math.hypot(x,w)||1,T=x/E,S=w/E;for(;m!==y||M!==v;)r.has(M*t+m)||r.set(M*t+m,{step:f,dx:T,dz:S}),m+=x,M+=w,f++;g===u.length-2&&!r.has(v*t+y)&&r.set(v*t+y,{step:f,dx:T,dz:S})}}const o=Array.from(r.keys());for(let u=0;u<o.length;u++){const f=o[u],g=r.get(f),_=f%t,p=Math.floor(f/t);for(const[m,M]of[[-1,0],[1,0],[0,-1],[0,1]]){const y=_+m,v=p+M;if(y<0||v<0||y>=t||v>=e)continue;const x=v*t+y;i.tiles[x]===1&&!r.has(x)&&(r.set(x,{...g}),o.push(x))}}const a=Math.max(1,n.length),c=new Float32Array(a),l=new Float32Array(a*2);for(let u=0;u<n.length;u++){const[f,g]=n[u],_=Math.floor(f),p=Math.floor(g),m=r.get(p*t+_);c[u]=m?m.step:0,l[u*2+0]=m?m.dx:0,l[u*2+1]=m?m.dz:1}const h={uTime:{value:0},uTelegraph:{value:1}};let d=1;return{attach(u){u.setAttribute("aPathStep",new zn(c,1)),u.setAttribute("aPathDir",new zn(l,2))},patchMaterial(u){u.onBeforeCompile=f=>{f.uniforms.uTime=h.uTime,f.uniforms.uTelegraph=h.uTelegraph,f.vertexShader=f.vertexShader.replace("#include <common>",`#include <common>
            attribute float aPathStep;
            attribute vec2 aPathDir;
            varying float vPathStep;
            varying vec2 vPathDir;
            varying vec2 vTileUV;
            varying float vTopMask;`).replace("#include <begin_vertex>",`#include <begin_vertex>
            vPathStep = aPathStep;
            vPathDir = aPathDir;
            vTileUV = position.xz / 0.97;
            vTopMask = step(0.5, normal.y);`),f.fragmentShader=f.fragmentShader.replace("#include <common>",`#include <common>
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
            }`)},u.customProgramCacheKey=()=>"path-telegraph-v2"},setActive(u){d=u?1:0},update(u,f=1/60){h.uTime.value=u;const g=1-Math.exp(-5*Math.max(0,f));h.uTelegraph.value+=(d-h.uTelegraph.value)*g}}}const rf={deep:[.25,1,.42],bright:[.85,1,.88]},fM={deep:[1,.2,.16],bright:[1,.8,.72]},pM=`
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`,mM=`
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
`,gM=`
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`,_M=`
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
`,Wa=10,ou=1.5,vM=.16,Xa=.95;function au(i=rf){const t=new ke,e=new k(...i.deep),n=new k(...i.bright),s={uTime:{value:0},uIntensity:{value:1},uDeep:{value:e},uBright:{value:n}},r=new tn({uniforms:s,vertexShader:pM,fragmentShader:mM,transparent:!0,blending:Ze,depthWrite:!1,side:Qe}),o=new Lt(new ui(Xa,48),r);o.rotation.x=-Math.PI/2,o.position.y=.06,o.renderOrder=10,t.add(o);const a=[],c=new mn(vM,ou);c.translate(0,ou/2,0);for(let h=0;h<Wa;h++){const d={uTime:{value:0},uIntensity:{value:1},uPhase:{value:h/Wa*Math.PI*2},uDeep:{value:e},uBright:{value:n}};a.push(d);const u=new tn({uniforms:d,vertexShader:gM,fragmentShader:_M,transparent:!0,blending:Ze,depthWrite:!1,side:Qe}),f=new Lt(c,u),g=h/Wa*Math.PI*2;f.position.set(Math.cos(g)*(Xa-.12),.05,Math.sin(g)*(Xa-.12)),f.rotation.y=-g+Math.PI/2,f.renderOrder=11,t.add(f)}let l=1;return{mesh:t,update(h){s.uTime.value=h,s.uIntensity.value=l;for(const u of a)u.uTime.value=h,u.uIntensity.value=l;const d=1+.06*Math.sin(h*1.7);t.scale.set(d,1+.12*Math.sin(h*1.7+1.2),d),t.rotation.y=h*.15,t.visible=l>.01},setIntensity(h){l=Math.max(0,Math.min(1,h))}}}const Ns=Math.PI*2,qt=(i,t)=>i+Math.random()*(t-i);class MM{constructor(){O(this,"dirX",.8);O(this,"dirZ",.6);O(this,"time",0)}update(t){this.time=t;const e=.55+.4*Math.sin(t*.05)+.15*Math.sin(t*.13);this.dirX=Math.cos(e),this.dirZ=Math.sin(e)}strengthAt(t,e){const n=this.time,s=t*this.dirX+e*this.dirZ,r=Math.max(0,Math.sin(s*.22-n*1.25));return .5+.25*Math.sin(n*.37+s*.05)+.65*r*r}}const qe=new MM;class Rs{constructor(t,e,n,s,r=1){O(this,"mesh");O(this,"d");O(this,"n",0);O(this,"frame",0);this.cap=n,this.amp=s,this.slices=r,this.mesh=new Yn(t,e,Math.max(1,n)),this.mesh.instanceMatrix.setUsage(yn),this.mesh.instanceColor=new zn(new Float32Array(Math.max(1,n)*3),3),this.mesh.count=0,this.mesh.frustumCulled=!1,this.d=new Float32Array(Math.max(1,n)*6)}get count(){return this.n}add(t,e,n,s,r,o){if(this.n>=this.cap)return;const a=this.n*6;this.d[a]=t,this.d[a+1]=e,this.d[a+2]=n,this.d[a+3]=s,this.d[a+4]=r,this.d[a+5]=Math.random()*Ns;const c=this.mesh.instanceColor.array;c[this.n*3]=o.r,c[this.n*3+1]=o.g,c[this.n*3+2]=o.b,this.n++}finalize(){this.mesh.count=this.n;for(let t=0;t<this.n;t++)this.write(t);this.mesh.instanceMatrix.needsUpdate=!0,this.mesh.instanceColor.needsUpdate=!0}update(){if(this.n===0)return;const t=this.slices,e=this.frame++%t;for(let n=e;n<this.n;n+=t)this.write(n);this.mesh.instanceMatrix.needsUpdate=!0}write(t){const e=t*6,n=this.d,s=n[e],r=n[e+1],o=n[e+2],a=n[e+3],c=n[e+4],l=n[e+5],h=qe.strengthAt(s,o)*this.amp*(.85+.3*Math.sin(qe.time*2.3+l)),d=qe.dirX*h*c,u=qe.dirZ*h*c,f=Math.cos(a)*c,g=Math.sin(a)*c,_=this.mesh.instanceMatrix.array,p=t*16;_[p]=f,_[p+1]=0,_[p+2]=-g,_[p+3]=0,_[p+4]=d,_[p+5]=c,_[p+6]=u,_[p+7]=0,_[p+8]=g,_[p+9]=0,_[p+10]=f,_[p+11]=0,_[p+12]=s,_[p+13]=r,_[p+14]=o,_[p+15]=1}dispose(){this.mesh.geometry.dispose(),this.mesh.material.dispose(),this.mesh.dispose()}}function xM(){const i=new Ie(.04,.24,5);i.rotateX(Math.PI/2);const t=new k(16053751),e=new k(10133933),n=vt(i,(r,o)=>o>.01?e:t),s=new Le;return s.setAttribute("position",new ne([0,0,-.1,-.05,0,-.23,.05,0,-.23],3)),s.setAttribute("normal",new ne([0,1,0,0,1,0,0,1,0],3)),s.setAttribute("color",new ne([.9,.9,.92,.35,.37,.42,.35,.37,.42],3)),ue([n,s],!1)}function cu(i){const t=[0,0,.07],e=[i*.17,0,.05],n=[i*.31,0,-.13],s=[0,0,-.09],r=[...t,...e,...n,...t,...n,...s],o=[.95,.96,.97,.7,.72,.76,.2,.22,.27,.95,.96,.97,.2,.22,.27,.92,.93,.95],a=new Le;return a.setAttribute("position",new ne(r,3)),a.setAttribute("normal",new ne(new Array(18).fill(0).map((c,l)=>l%3===1?1:0),3)),a.setAttribute("color",new ne(o,3)),a}class yM{constructor(t){O(this,"meshes");O(this,"bodies");O(this,"wings");O(this,"wingsL");O(this,"flocks",[]);O(this,"center");O(this,"body",new re);O(this,"tmp",new re);O(this,"wingM",new re);O(this,"q",new wn);O(this,"e",new En);O(this,"p",new L);O(this,"sc",new L);O(this,"zero",new re().makeScale(0,0,0));this.center=t.clone();const e=[{far:!1,n:5},{far:!1,n:6},{far:!0,n:9}];let n=0;for(const o of e)this.flocks.push({active:!1,delay:qt(1,6),far:o.far,slot:n,n:o.n,size:1,alt:6,speed:5,dirX:1,dirZ:0,x:0,z:0,travelled:0,total:1,seed:Math.random()*100,offs:new Float32Array(o.n*3),phase:new Float32Array(o.n),hz:new Float32Array(o.n)}),n+=o.n;const s=n,r=new Jt({vertexColors:!0,side:Qe,roughness:.85});this.bodies=new Yn(xM(),r,s),this.wings=new Yn(cu(1),r,s),this.wingsL=new Yn(cu(-1),r,s);for(const o of[this.bodies,this.wings,this.wingsL]){o.instanceMatrix.setUsage(yn),o.count=s,o.frustumCulled=!1,o.castShadow=!1,o.receiveShadow=!1;for(let a=0;a<s;a++){o.setMatrixAt(a,this.zero);const c=.78+Math.random()*.22;o.setColorAt(a,new k(c,c,c))}}this.meshes=[this.bodies,this.wings,this.wingsL]}spawn(t){const e=t.far?120:62,n=qt(0,Ns);t.dirX=Math.cos(n),t.dirZ=Math.sin(n);const s=qt(-(t.far?25:9),t.far?25:9);t.x=this.center.x-t.dirX*e-t.dirZ*s,t.z=this.center.z-t.dirZ*e+t.dirX*s,t.travelled=0,t.total=e*2,t.speed=t.far?qt(7,10):qt(4.5,6.5),t.alt=t.far?qt(14,22):qt(5,8.5),t.size=t.far?2.3:1,t.active=!0;for(let r=0;r<t.n;r++){const o=Math.ceil(r/2),a=r===0?0:r%2?1:-1;t.offs[r*3]=o*.9*t.size+qt(-.2,.2),t.offs[r*3+1]=a*o*.7*t.size+qt(-.15,.15),t.offs[r*3+2]=qt(-.25,.25)*t.size,t.phase[r]=qt(0,Ns),t.hz[r]=t.far?qt(5,7):qt(7,10)}}update(t,e){for(const n of this.flocks){if(!n.active)if(n.delay-=e,n.delay<=0)this.spawn(n);else continue;if(n.x+=n.dirX*n.speed*e,n.z+=n.dirZ*n.speed*e,n.travelled+=n.speed*e,n.travelled>n.total){n.active=!1,n.delay=n.far?qt(8,22):qt(5,16);for(let c=0;c<n.n;c++)this.hide(n.slot+c);continue}const s=-n.dirZ,r=n.dirX,o=Math.atan2(n.dirX,n.dirZ),a=Math.sin(t*.35+n.seed)>.72?.12:1;for(let c=0;c<n.n;c++){const l=n.offs[c*3],h=n.offs[c*3+1],d=n.offs[c*3+2];n.phase[c]+=e*Ns*n.hz[c]*(.4+.6*a);const u=Math.sin(t*1.1+n.seed+c)*.18*n.size;this.p.set(n.x-n.dirX*l+s*h,n.alt+d+u+Math.sin(n.phase[c])*.03*n.size,n.z-n.dirZ*l+r*h);const f=Math.sin(t*.7+n.seed+c*1.3)*.14,g=Math.cos(t*.9+n.seed+c)*.05-Math.sin(n.phase[c])*.03;this.e.set(g,o+Math.sin(t*.4+c)*.04,f,"YXZ"),this.q.setFromEuler(this.e),this.sc.setScalar(n.size),this.body.compose(this.p,this.q,this.sc);const _=n.slot+c;this.bodies.setMatrixAt(_,this.body);const p=Math.sin(n.phase[c])*.75*(.35+.65*a);this.wingM.multiplyMatrices(this.body,this.tmp.makeRotationZ(p)),this.wings.setMatrixAt(_,this.wingM),this.wingM.multiplyMatrices(this.body,this.tmp.makeRotationZ(-p)),this.wingsL.setMatrixAt(_,this.wingM)}}for(const n of this.meshes)n.instanceMatrix.needsUpdate=!0}hide(t){for(const e of this.meshes)e.setMatrixAt(t,this.zero)}dispose(){for(const t of this.meshes)t.geometry.dispose(),t.dispose();this.bodies.material.dispose()}}const lu=[1,.7,.2],hu=[.6,.08,0];class wM{constructor(t){O(this,"group",new ke);O(this,"birds");O(this,"fx",null);O(this,"camps",[]);O(this,"tower",null);O(this,"ratio",1);O(this,"lastTime",-1);this.birds=new yM(t);for(const e of this.birds.meshes)this.group.add(e)}attachFx(t){this.fx=t}addCampfire(t){this.camps.push({...t,acc:0,eacc:0})}setTower(t,e,n){this.tower={x:t,y:e,z:n,acc:0,eacc:0}}setShrineRatio(t){this.ratio=t}update(t){var s;const e=this.lastTime<0?0:Math.min(.1,Math.max(0,t-this.lastTime));this.lastTime=t,qe.update(t),this.birds.update(t,e);for(const r of this.camps){const o=.85+.15*Math.sin(t*11+r.x)+.08*Math.sin(t*23+r.z);if((s=r.flames[0])==null||s.scale.set(1,o,1),r.flames[1]&&r.flames[1].scale.set(1,2-o,1),r.light.intensity=1.3+.5*o,!this.fx||e<=0)continue;const a=qe.strengthAt(r.x,r.z);for(r.acc+=e*6;r.acc>=1;)r.acc-=1,this.fx.emitSmoke({x:r.x+qt(-.04,.04),y:r.y+.35,z:r.z+qt(-.04,.04),vx:qe.dirX*a*qt(.5,.9),vy:qt(.55,.85),vz:qe.dirZ*a*qt(.5,.9),life:qt(2.2,3.4),size:.22,size1:qt(.8,1.2),c0:[.5,.5,.52],c1:[.3,.3,.33],drag:.35,gain:.55,fadeIn:.25,fadePow:1.1,rot:qt(0,Ns),spin:qt(-.4,.4)});for(r.eacc+=e*3;r.eacc>=1;)r.eacc-=1,this.fx.emitGlow({x:r.x+qt(-.06,.06),y:r.y+.3,z:r.z+qt(-.06,.06),vx:qe.dirX*a*.8+qt(-.2,.2),vy:qt(.9,1.5),vz:qe.dirZ*a*.8+qt(-.2,.2),life:qt(.8,1.5),size:.05,size1:.01,c0:lu,c1:hu,drag:.3,gravity:.2,fadePow:1})}const n=this.tower;if(n&&this.fx&&e>0){const r=this.ratio,o=qe.strengthAt(n.x,n.z),a=r>0;if(a)for(n.eacc+=e*(3+5*r);n.eacc>=1;)n.eacc-=1,this.fx.emitGlow({x:n.x+qt(-.08,.08),y:n.y,z:n.z+qt(-.08,.08),vx:qe.dirX*o*qt(.6,1.1),vy:qt(.7,1.4),vz:qe.dirZ*o*qt(.6,1.1),life:qt(1.5,2.6),size:.055,size1:.01,c0:lu,c1:hu,drag:.25,gravity:.15,fadePow:1});const c=a?2+(1-r)*9:9;for(n.acc+=e*c;n.acc>=1;){n.acc-=1;const l=a?.25+(1-r)*.6:.9,h=.55-l*.25;this.fx.emitSmoke({x:n.x+qt(-.07,.07),y:n.y+.05,z:n.z+qt(-.07,.07),vx:qe.dirX*o*qt(.7,1.2),vy:qt(.6,1),vz:qe.dirZ*o*qt(.7,1.2),life:a?qt(2.2,3.2):qt(3,4.5),size:a?.14:.2,size1:a?qt(.5,.8):qt(1.1,1.7),c0:[h,h,h+.02],c1:[h*.55,h*.55,h*.6],drag:.3,gain:.3+l*.55,fadeIn:.3,fadePow:1.1,rot:qt(0,Ns),spin:qt(-.4,.4)})}}}dispose(){this.birds.dispose()}}const Ya=Math.PI*2,SM=Math.cos(Math.PI/8),ws=i=>Math.min(1,Math.max(0,i)),uu=(i,t,e)=>i+(t-i)*e,Ss=2.03,du=2.5,bM=2.27,EM=2.64;function TM(i){return i<=1?uu(.52,.44,(i-.2)/.8):uu(.44,.34,(i-1)/.85)}const ro=i=>TM(i)*SM,AM=new k(8224906),fu=new k(11975362),CM=new k(5666890),Fi=new k(12896205),pu=new k(8007463),RM=new k(10897722),PM=new k(5913378),oo=new k(2829619),IM=new k(460811);function LM(){const i=new ke,t=new k,e=(()=>{let ut=4242;return()=>((ut=ut*16807%2147483647)-1)/2147483646})(),n=(ut,H,nt,ft)=>{t.lerpColors(AM,fu,ws(H/ft)),t.multiplyScalar(.92+Ge(ut*4,H*4,nt*4)*.16);const lt=ws(1-H/.6)*.75+(Ge(ut*2,H*3,nt*2)>.88?.3:0);return t.lerp(CM,ws(lt)*.75),t},s=[],r=(ut,H,nt,ft,lt=1,ct)=>{const xt=new pe(ut,H,nt,8,lt);xt.rotateY(Math.PI/8),xt.translate(0,ft,0),s.push(vt(xt,ct?()=>ct:(Z,st,at)=>n(Z,st,at,2.1),.07))};r(.7,.72,.1,.05),r(.62,.64,.1,.15),r(.44,.52,.8,.6,8),r(.5,.5,.06,1,1,Fi),r(.34,.44,.85,1.425,8),r(.52,.36,.13,1.915,2,Fi),r(.55,.55,.05,2.005,1,Fi);for(let ut=0;ut<16;ut++){const H=ut/16*Ya,nt=new Zt(.15,.17,.09);nt.rotateY(H),nt.translate(Math.sin(H)*.5,Ss+.085,Math.cos(H)*.5),s.push(vt(nt,(ft,lt,ct)=>n(ft,lt,ct,2.6),.08))}r(.24,.26,.1,Ss+.05);const o=new pe(.21,.12,.1,10);o.translate(0,Ss+.15,0),s.push(vt(o,()=>oo));const a=new nn(.21,.02,5,10);a.rotateX(Math.PI/2),a.translate(0,Ss+.2,0),s.push(vt(a,()=>oo));for(let ut=0;ut<8;ut++){const H=ut/8*Ya+Math.PI/8,nt=Math.sin(H)*.37,ft=Math.cos(H)*.37,lt=new pe(.03,.036,.8,6);lt.translate(nt,2.43,ft),s.push(vt(lt,(xt,Z,st)=>n(xt,Z,st,3),.06));const ct=new Zt(.09,.05,.09);ct.rotateY(H),ct.translate(nt,Ss+.025,ft),s.push(vt(ct,()=>Fi))}r(.42,.42,.06,2.84,1,Fi);const c=new Ie(.6,.5,8,2);c.rotateY(Math.PI/8),c.translate(0,3.12,0),s.push(vt(c,(ut,H)=>t.lerpColors(pu,RM,ws((H-2.87)/.5)),.13)),r(.6,.62,.05,2.89,1,pu);const l=new en(.05,0);l.translate(0,3.4,0),s.push(vt(l,()=>oo));const h=new pe(.012,.014,.4,5);h.translate(0,3.58,0),s.push(vt(h,()=>oo));{const ut=ro(.4),H=new Zt(.22,.36,.05);H.translate(0,.38,ut),s.push(vt(H,()=>IM));const nt=new Zt(.19,.33,.02);nt.translate(0,.37,ut-.012),s.push(vt(nt,()=>PM,.1));for(const xt of[-1,1]){const Z=new Zt(.05,.4,.075);Z.translate(xt*.15,.4,ut+.01),s.push(vt(Z,()=>Fi,.06))}const ft=new Zt(.36,.07,.08);ft.translate(0,.6,ut+.01),s.push(vt(ft,()=>Fi,.06));const lt=new Zt(.07,.09,.09);lt.translate(0,.65,ut+.012),s.push(vt(lt,()=>fu));const ct=new Zt(.42,.05,.17);ct.translate(0,.225,.6),s.push(vt(ct,(xt,Z,st)=>n(xt,Z,st,2),.08))}const d=new k(4160060),u=new k(3107381);for(let ut=0;ut<7;ut++){const H=.28+e()*.75,nt=-Math.PI/2+(e()-.5)*1.1,ft=ro(H)+.02,lt=new en(.05+e()*.05,0);lt.scale(1.2,1,.7),lt.translate(Math.sin(nt)*ft,H,Math.cos(nt)*ft),s.push(vt(lt,()=>e()<.5?d:u,.1))}for(let ut=0;ut<4;ut++){const H=e()*Ya,nt=Xs(.35+e()*.3,e);nt.translate(Math.sin(H)*(.82+e()*.12),.02,Math.cos(H)*(.82+e()*.12)),s.push(nt)}const f=new Lt(ue(s,!1),new Jt({vertexColors:!0,roughness:.9,metalness:.02}));f.castShadow=!0,f.receiveShadow=!0,i.add(f);const g=new k(1,.6,.2),_=new Ce({color:g.clone()});{const ut=[],H=[[90,.85],[-90,.85],[45,1.3],[-45,1.3],[135,1.3],[-135,1.3],[180,.95]];for(const[nt,ft]of H){const lt=nt*Math.PI/180,ct=new Zt(.06,.15,.03);ct.rotateY(lt);const xt=ro(ft)+.012;ct.translate(Math.sin(lt)*xt,ft,Math.cos(lt)*xt),ut.push(ct);const Z=new Zt(.075,.025,.035);Z.rotateY(lt),Z.translate(Math.sin(lt)*(xt+.001),ft+.085,Math.cos(lt)*(xt+.001)),ut.push(Z)}i.add(new Lt(ue(ut,!1),_))}const p=(ut,H)=>new Ce({color:ut,transparent:!0,opacity:H,blending:Ze,depthWrite:!1}),m=Ss+.2,M=new Lt(new Ie(.1,.38,7),p(16743199,.85));M.position.y=m+.19;const y=new Lt(new Ie(.055,.25,6),p(16766814,.95));y.position.y=m+.125;const v=new Lt(new ui(.16,12),p(16742943,.9));v.rotation.x=-Math.PI/2,v.position.y=m+.012,i.add(M,y,v);const x=new Lt(new bn(.13,0),new Jt({color:16638023,emissive:16096779,emissiveIntensity:1.4,roughness:.25,metalness:.1}));x.scale.set(.85,1.4,.85),x.position.y=du,x.castShadow=!1,i.add(x);const w=new Ji(16754240,1.8,5.5,1.5);w.position.set(0,2.45,0),i.add(w);const E=new ke;E.position.set(0,3.7,0);const T=.4,S=new mn(T,.16,8,1);S.translate(T/2,0,0);const b=new Lt(S,new Jt({color:12131356,side:Qe,roughness:.8}));E.add(b),i.add(E);const C=S.attributes.position,D=Float32Array.from({length:C.count},(ut,H)=>C.getX(H)),N=14,B=[[45,.35,0,.22,.012],[-45,.45,-.05,.26,.012],[0,.75,.12,.3,.013],[90,.55,0,.3,.013],[-90,.9,.06,.34,.013],[135,.5,-.05,.34,.013],[-135,.7,.05,.38,.014],[45,.95,.08,.4,.014],[0,1.15,-.1,.42,.014],[-45,1.2,0,.5,.017],[90,1.1,-.08,.55,.017],[45,1.4,.05,.6,.018],[-90,.3,0,.9,.021],[0,1,.1,.8,.022]],Y=new Ce({vertexColors:!0}),z=new Ce({vertexColors:!0}),P=9,F=(ut,H,nt)=>{const ft=new k(.035,.04,.055),lt=nt?new k(1.7,.55,.12):new k(.09,.1,.13),ct=[],xt=(Ft,Et,Pt,wt,Vt,yt)=>{const I=Math.hypot(Pt-Ft,wt-Et),A=Math.atan2(wt-Et,Pt-Ft),q=new Zt(Vt,I*1.06,yt?.016:.012);q.rotateZ(A-Math.PI/2),q.translate((Ft+Pt)/2,(Et+wt)/2,yt?.003:0),ct.push(vt(q,()=>yt?lt:ft))},Z=[[0,0]];let st=0,at=0,St=Math.PI/2+(e()-.5)*.5;const U=6;for(let Ft=0;Ft<U;Ft++)St=Math.min(Math.PI/2+.9,Math.max(Math.PI/2-.9,St+(e()-.5)*1.1)),st+=Math.cos(St)*(ut/U),at+=Math.sin(St)*(ut/U),Z.push([st,at]);for(let Ft=0;Ft<U;Ft++)xt(Z[Ft][0],Z[Ft][1],Z[Ft+1][0],Z[Ft+1][1],H,!1),xt(Z[Ft][0],Z[Ft][1],Z[Ft+1][0],Z[Ft+1][1],H*.42,!0);for(const Ft of[2,4]){const[Et,Pt]=Z[Ft],wt=e()<.5?-1:1,Vt=Math.PI/2+wt*(.7+e()*.5),yt=ut*.28;xt(Et,Pt,Et+Math.cos(Vt)*yt,Pt+Math.sin(Vt)*yt,H*.7,!1),xt(Et,Pt,Et+Math.cos(Vt)*yt,Pt+Math.sin(Vt)*yt,H*.3,!0)}for(let Ft=0;Ft<2;Ft++){const[Et,Pt]=Z[1+Math.floor(e()*U)],wt=new Zt(H*1.6,H*1.3,.014);wt.rotateZ(e()*3),wt.translate(Et+(e()-.5)*H*3,Pt,.001),ct.push(vt(wt,()=>ft))}return ue(ct,!1)},j=[],tt=new re,pt=.11;return B.forEach(([ut,H,nt,ft,lt],ct)=>{const xt=ut*Math.PI/180,Z=ct>=P,st=new Lt(F(ft,lt,Z),Z?z:Y),at=new L(Math.sin(xt),0,Math.cos(xt)),St=new L(Math.cos(xt),0,-Math.sin(xt)),U=new L(0,1,0),Ft=at.clone().multiplyScalar(Math.cos(pt)).addScaledVector(U,Math.sin(pt)),Et=U.clone().multiplyScalar(Math.cos(pt)).addScaledVector(at,-Math.sin(pt));tt.makeBasis(St,Et,Ft),st.quaternion.setFromRotationMatrix(tt),st.position.copy(at).multiplyScalar(ro(H)+.008).addScaledVector(U,H).addScaledVector(St,nt),st.visible=!1,i.add(st),j.push(st)}),{group:i,crystal:x,light:w,flames:[M,y,v],cracks:j,crystalHomeY:du,crystalBrokenY:bM,topY:EM,setState:(ut,H)=>{const nt=1-ws(ut);for(let Z=0;Z<N;Z++){const st=ws((nt*N-Z)/1.4);j[Z].visible=nt*N>Z,j[Z].scale.setScalar(Math.max(.06,st))}const ft=ut>0,lt=.9+.1*Math.sin(H*9)+.05*Math.sin(H*21);_.color.copy(g).multiplyScalar(ft?(.35+.9*ut)*lt:.02),z.color.setScalar(ft?(.35+.9*nt)*lt:.05),E.rotation.y=Math.atan2(-qe.dirZ,qe.dirX);const ct=qe.strengthAt(i.position.x,i.position.z),xt=.02+.04*ct;for(let Z=0;Z<C.count;Z++){const st=D[Z];C.setZ(Z,Math.sin(st*12-H*(7+3*ct))*xt*(st/T))}C.needsUpdate=!0}}}const of=12178406,DM=6002128,Ao=new L(8,18,8),Xi=Math.PI*2;function ao(i,t,e){let n=Math.imul(i,374761393)^Math.imul(t,668265263)^Math.imul(e,1442695041);return n=Math.imul(n^n>>>13,1274126177),n^=n>>>16,(n>>>0)/4294967295}function UM(i,t,e=0){const n=Math.floor(i),s=Math.floor(t),r=i-n,o=t-s,a=r*r*(3-2*r),c=o*o*(3-2*o),l=ao(n,s,e),h=ao(n+1,s,e),d=ao(n,s+1,e),u=ao(n+1,s+1,e);return l+(h-l)*a+(d-l)*c+(l-h-d+u)*a*c}function si(i,t,e=0,n=4){let s=.5,r=1,o=0,a=0;for(let c=0;c<n;c++)o+=UM(i*r,t*r,e+c*17)*s,a+=s,s*=.5,r*=2.03;return o/a}const De=(i,t,e)=>{const n=Math.min(1,Math.max(0,(e-i)/(t-i)));return n*n*(3-2*n)},NM=new k(4027456),FM=new k(5937736),BM=new k(8830812),OM=new k(10729570),zM=new k(4951893);function Ul(i,t,e){const n=si(i*.35,t*.35,1,3),s=si(i*1.3+9,t*1.3,2,2),r=si(i*.12,t*.12,3,2),o=si(i*.7-5,t*.7+3,4,2);return e.copy(FM),e.lerp(NM,De(.38,.7,n)*.85),e.lerp(BM,De(.52,.8,s)*.55),e.lerp(OM,De(.6,.8,r)*.5),e.lerp(zM,De(.62,.82,o)*.4),e}function mu(i,t){return si(i*.04,t*.04,11,3)}function kM(i,t){const e=i.width,n=i.height,s=e/2,r=n/2;return(o,a)=>{const c=o<0?-o:o>e?o-e:0,l=a<0?-a:a>n?a-n:0,h=Math.hypot(c,l);let d=-.02+Math.min(h,.6)/.6*.02;const u=De(3,42,h),f=(si(o*.045,a*.045,5,4)-.35)*2,g=Math.abs(si(o*.03+50,a*.03,6,3)*2-1),_=1-De(68,92,Math.hypot(o-s,a-r));if(d+=u*u*(Math.max(0,f)*8+g*5)*_,d+=(si(o*.5,a*.5,7,2)-.5)*.08*De(.5,3,h),a>n-.3){const p=Math.abs(o-t.extX(a)),m=De(n-.3,n+1.2,a),M=1-De(1.4,3+Math.max(d,0)*1.2,p);d+=(rM-d)*M*m}return d}}function HM(i){const t=new ke;t.position.copy(i);const e=300,n=new di(e,32,20),s=n.attributes.position,r=new Float32Array(s.count*3),o=new k(of),a=new k(DM),c=Ao.clone().normalize(),l=new k,h=new L;for(let _=0;_<s.count;_++){h.set(s.getX(_),s.getY(_),s.getZ(_)).normalize();const p=Math.pow(Math.max(0,h.y),.55);l.copy(o).lerp(a,p);const m=Math.max(0,h.dot(c)),M=Math.pow(m,28)*.9+Math.pow(m,6)*.22;l.r+=M*1,l.g+=M*.88,l.b+=M*.62,r[_*3]=l.r,r[_*3+1]=l.g,r[_*3+2]=l.b}n.setAttribute("color",new Pe(r,3));const d=new Lt(n,new Ce({vertexColors:!0,side:cn,fog:!1,depthWrite:!1}));d.renderOrder=-10,d.frustumCulled=!1,t.add(d);const u=c.clone().multiplyScalar(e*.88),f=new Lt(new ui(11,28),new Ce({color:16774870,fog:!1,depthWrite:!1}));f.position.copy(u),f.lookAt(0,0,0),f.renderOrder=-9,t.add(f);const g=new Lt(new ui(34,28),new Ce({color:16770728,transparent:!0,opacity:.16,blending:Ze,fog:!1,depthWrite:!1}));return g.position.copy(u).multiplyScalar(.999),g.lookAt(0,0,0),g.renderOrder=-9,t.add(g),t}function GM(i){const t=(()=>{let c=31337;return()=>((c=c*16807%2147483647)-1)/2147483646})(),e=[],n=new k,s=new k(16777215),r=new k(11846876);for(let c=0;c<10;c++){const l=t()*Xi,h=(58+t()*50)*.67*.67,d=Math.cos(l)*h,u=Math.sin(l)*h,f=12+t()*11,g=5+Math.floor(t()*4),_=3+t()*3;for(let p=0;p<g;p++){const m=2.2+t()*2.6,M=new en(m,1);M.scale(1.5,.6,1),M.translate(d+(p-g/2)*_*.5+(t()-.5)*2,f+t()*1.2,u+(t()-.5)*_),e.push(vt(M,(y,v)=>n.copy(r).lerp(s,Math.min(1,Math.max(0,(v-(f-1))/3))),.04))}}const o=new Lt(ue(e,!1),new Jt({vertexColors:!0,roughness:1,flatShading:!0,emissive:8623277,emissiveIntensity:.45}));o.castShadow=!1,o.receiveShadow=!1;const a=new ke;return a.position.copy(i),a.add(o),a}const VM=new k(3104310),gu=new k(7041664),WM=new k(15857145),XM=new k(8022602),YM=new k(11049072),qM=new k(9144954);function $M(i,t){const e=new ke,n=i.width,s=i.height,r=new L(n/2,0,s/2),o=kM(i,t),a=Qs(i),c=(g,_)=>{const p=g<0?-g:g>n?g-n:0,m=_<0?-_:_>s?_-s:0;return Math.hypot(p,m)},l=(()=>{let g=20260;return()=>((g=g*16807%2147483647)-1)/2147483646})();{const m=new Float32Array(43923),M=S=>Math.sign(S)*Math.pow(Math.abs(S),1.8)*(190/2);for(let S=0;S<=120;S++)for(let b=0;b<=120;b++){const C=r.x+M(b/120*2-1),D=r.z+M(S/120*2-1),N=(S*121+b)*3;m[N]=C,m[N+1]=o(C,D),m[N+2]=D}const y=[];for(let S=0;S<120;S++)for(let b=0;b<120;b++){const C=S*121+b,D=C+1,N=C+121,B=N+1;y.push(C,N,D,D,N,B)}const v=new Le;v.setAttribute("position",new Pe(m,3)),v.setIndex(y),v.computeVertexNormals();const x=v.attributes.normal,w=new Float32Array(121*121*3),E=new k;for(let S=0;S<121*121;S++){const b=m[S*3],C=m[S*3+1],D=m[S*3+2],N=c(b,D),B=De(6,40,N);Ul(b,D,E),E.lerp(VM,De(.45,.62,mu(b,D))*B*.8);const Y=1-x.getY(S);E.lerp(gu,De(.16,.36,Y)*Math.max(B,.35)),E.lerp(gu,De(7,12,C)),E.lerp(WM,De(15,20,C));for(const z of a){const P=Math.hypot(b-z.x,D-z.z);P<z.r&&E.lerp(qM,(1-De(z.r*.45,z.r,P))*.55)}C<-.04?E.lerp(XM,De(-.04,-.2,C)):D>s-.5&&C<.05&&E.lerp(YM,.35),w[S*3]=E.r,w[S*3+1]=E.g,w[S*3+2]=E.b}v.setAttribute("color",new Pe(w,3));const T=new Lt(v,new Jt({vertexColors:!0,roughness:.95,metalness:0}));T.receiveShadow=!0,e.add(T)}const h=[];{const g=[];for(let m=0;m<38;m++){const M=m/38*Xi+(l()-.5)*.12,y=56+l()*34,v=r.x+Math.cos(M)*y,x=r.z+Math.sin(M)*y,w=Math.min(1,Math.max(0,.5-(Math.cos(M)+Math.sin(M))*.35)),E=8+l()*8,T=(14+l()*18)*(.5+.5*w),S=To(E,T,9,l,T*.6,7);S.rotateY(l()*Xi),S.translate(v,o(v,x)-1.5,x),g.push(S),h.push({x:v,z:x,r:E})}const p=new Lt(ue(g,!1),new Jt({vertexColors:!0,roughness:.9}));e.add(p)}const d=[];{const g=E=>ue(E,!1),_=[g(Ho(1,l)),g(Ho(1.25,l)),g(Dl(1,l,0)),g(Jo(1,l,0))],p=new Jt({vertexColors:!0,roughness:.88}),m=_.map(E=>new Rs(E,p,400,.03,1)),M=new Set,y=1.5,v=500,x=new k;let w=0;for(let E=0;E<6e3&&w<v;E++){const T=-70+l()*(n+140),S=-70+l()*(s+140),b=c(T,S),C=T<0||S<0;if(b<(C?15:3.4)||Bv(a,T,S,1)||S>s-1&&Math.abs(T-t.extX(S))<4.2||h.some(mt=>Math.hypot(T-mt.x,S-mt.z)<mt.r*1.15))continue;const D=mu(T,S),N=1-De(2.4,30,b)*.55;if(l()>De(.4,.62,D)*N)continue;const B=o(T,S);if(B<-.02||B>4.2||Math.max(Math.abs(o(T+1,S)-B),Math.abs(o(T-1,S)-B),Math.abs(o(T,S+1)-B),Math.abs(o(T,S-1)-B))>.45)continue;const z=Math.floor(T/y)*100003+Math.floor(S/y);if(M.has(z))continue;M.add(z);const P=De(1.5,4.2,B),F=l(),j=P>.55?F<.8?1:0:F<.38?0:F<.5?1:F<.82?2:3,tt=.85+l()*.7+De(10,60,b)*.4,pt=.88+l()*.22;x.setRGB(pt,pt*(.97+l()*.06),pt),m[j].add(T,B-.04,S,l()*Xi,tt,x),w++}for(const E of m)E.finalize(),E.mesh.castShadow=!1,E.mesh.receiveShadow=!1,e.add(E.mesh),d.push(E)}{const g=[],_=new k(7371402),p=new k(5666890),m=new k(8034876);for(let M=s+1.2;M<s+26;M+=.9+l()*.6)for(const y of[-1,1]){const v=.5+.8*De(s,s+8,M),x=t.extX(M)+y*(v+.15+l()*.7),w=o(x,M);if(l()<.6){const E=new en(.1+l()*.14,0);E.scale(1.2,.7,1.1),E.rotateY(l()*Xi),E.translate(x,Math.max(w,jc-.03)+.03,M),g.push(vt(E,()=>l()>.4?_:p,.1))}else for(let E=0;E<4;E++){const T=.3+l()*.25,S=new Ie(.014,T,4);S.translate(x+(l()-.5)*.1,Math.max(w,jc)+T/2-.02,M+(l()-.5)*.1),g.push(vt(S,()=>m))}}if(g.length){const M=new Lt(ue(g,!1),new Jt({vertexColors:!0,roughness:.9,side:Qe}));M.castShadow=!1,e.add(M)}}const u=HM(r),f=GM(r);return e.add(u,f),{group:e,heightAt:o,update:(g,_)=>{f.rotation.y=g*.006;for(const p of d)p.update()}}}function ZM(){const i=[],t=[],e=[],s=(o,a,c,l)=>{i.push(o,a,c),t.push(0,1,0),e.push(l,l,l)};for(let o=0;o<5;o++){const a=o/5*Xi+o*.7,c=Math.cos(a),l=Math.sin(a),h=.015+o%2*.012,d=Math.cos(a*2.1)*h,u=Math.sin(a*2.1)*h,f=.1+o%3*.04,g=.02,_=.035,p=(w,E,T)=>{const S=E*E*_*6;s(d+w*c+S*l,E,u-w*l+S*c,T)},m=[-g,0,.5],M=[g,0,.5],y=[-g*.6,f*.55,.8],v=[g*.6,f*.55,.8],x=[0,f,1];for(const w of[[m,M,y],[M,v,y],[y,v,x]])for(const E of w)p(E[0],E[1],E[2])}const r=new Le;return r.setAttribute("position",new ne(i,3)),r.setAttribute("normal",new ne(t,3)),r.setAttribute("color",new ne(e,3)),r}function jM(i,t,e){const n=new ke,s=Qs(i),r=i.width,o=i.height,a=(()=>{let v=7777;return()=>((v=v*16807%2147483647)-1)/2147483646})(),c=(v,x)=>x>o-1.2&&Math.abs(v-e.extX(x))<2.2,l=[];for(let v=0;v<o;v++)for(let x=0;x<r;x++){const w=i.tiles[v*r+x];if(w===0){const E=6+Math.floor(a()*4);for(let T=0;T<E;T++)l.push([x+.08+a()*.84,v+.08+a()*.84])}else if(w===1){const E=[[-1,0,.02,.5],[1,0,.98,.5],[0,-1,.5,.02],[0,1,.5,.98]];for(const[T,S,b,C]of E){const D=x+T,N=v+S;if(!(D<0||N<0||D>=r||N>=o)&&i.tiles[N*r+D]===0)for(let B=0;B<2;B++)l.push([x+b+(T===0?(a()-.5)*.8:0),v+C+(S===0?(a()-.5)*.8:0)])}}}for(let v=0;v<2600;v++){const x=-9+a()*(r+18),w=-9+a()*(o+18);if(x>=0&&x<=r&&w>=0&&w<=o)continue;const E=x<0?-x:x>r?x-r:0,T=w<0?-w:w>o?w-o:0,S=Math.hypot(E,T);(x<0||w<0)&&S<6.5||c(x,w)||s.some(b=>Math.hypot(x-b.x,w-b.z)<b.r*.6)||a()>1-S/12&&l.push([x,w])}const d=Math.min(4200,l.length),u=new Rs(ZM(),new Jt({vertexColors:!0,roughness:1,side:Qe}),Math.max(1,d),.3,3),f=new k;for(let v=0;v<d;v++){const[x,w]=l[v];Ul(x,w,f).multiplyScalar(1.1+a()*.35),u.add(x,t(x,w)-.005,w,a()*Xi,.8+a()*.7,f)}u.finalize(),u.mesh.castShadow=!1,u.mesh.receiveShadow=!0,n.add(u.mesh);const g=[16315626,16767050,15757466,10976230,16751164].map(v=>new k(v)),_=new k(5212732),p=[],m=(v,x)=>{const w=g[Math.floor(a()*g.length)],E=3+Math.floor(a()*4);for(let T=0;T<E;T++){const S=v+(a()-.5)*.5,b=x+(a()-.5)*.5,C=t(S,b),D=.06+a()*.05,N=new Zt(.008,D,.008);N.translate(S,C+D/2,b),p.push(vt(N,()=>_));const B=new en(.026+a()*.01,0);B.scale(1,.55,1),B.translate(S,C+D+.008,b),p.push(vt(B,()=>w,.08))}};let M=0;for(let v=0;v<400&&M<42;v++){const x=Math.floor(a()*r),w=Math.floor(a()*o);i.tiles[w*r+x]===0&&(m(x+.15+a()*.7,w+.15+a()*.7),M++)}let y=0;for(let v=0;v<400&&y<30;v++){const x=a()<.5,w=x?r+.8+a()*8:a()*r,E=x?a()*(o+8):o+.8+a()*8;c(w,E)||(m(w,E),y++)}if(p.length){const v=new Lt(ue(p,!1),new Jt({vertexColors:!0,roughness:.8}));v.castShadow=!1,n.add(v)}return{group:n,update:()=>u.update()}}function _u(i,t,e=42){const n=Math.sin(i*12.9898+t*78.233+e)*43758.5453;return n-Math.floor(n)}const vu=(i,t,e)=>{const n=Math.min(1,Math.max(0,(e-i)/(t-i)));return n*n*(3-2*n)},KM=new k(10126424),JM=new k(4155963);function QM(i,t,e){const n=i.width,s=i.height,r=4,o=new mn(n,s,n*r,s*r),a=o.attributes.position,c=new Float32Array(a.count*3),l=new k,h=(_,p)=>{if(_<0||p<0||_>=n||p>=s)return!1;const m=p*n+_;return i.tiles[m]===1&&!e.has(m)},d=(_,p)=>_>=0&&p>=0&&_<n&&p<s&&t.riverCells.has(p*n+_),u=(_,p,m,M)=>{const y=Math.max(m-_,0,_-(m+1)),v=Math.max(M-p,0,p-(M+1));return Math.hypot(y,v)};for(let _=0;_<a.count;_++){const p=a.getX(_)+n/2,m=s/2-a.getY(_),M=Math.min(n-1,Math.max(0,Math.floor(p))),y=Math.min(s-1,Math.max(0,Math.floor(m)));Ul(p,m,l),l.multiplyScalar(M+y&1?.97:1.03);let v=9,x=9;for(let E=-1;E<=1;E++)for(let T=-1;T<=1;T++){const S=M+T,b=y+E;h(S,b)&&(v=Math.min(v,u(p,m,S,b))),d(S,b)&&(x=Math.min(x,u(p,m,S,b)))}const w=si(p*3,m*3,21,2);l.lerp(KM,(1-vu(0,.5,v-(w-.5)*.3))*.5),l.lerp(JM,(1-vu(0,.55,x))*.45),c[_*3]=l.r,c[_*3+1]=l.g,c[_*3+2]=l.b}o.setAttribute("color",new Pe(c,3));const f=new Jt({color:16777215,vertexColors:!0,roughness:.88,metalness:.02,roughnessMap:ko(256,35,6),bumpMap:ko(256,35,6),bumpScale:.015}),g=new Lt(o,f);return g.rotation.x=-Math.PI/2,g.position.set(n/2,.005,s/2),g.receiveShadow=!0,g}function tx(i,t,e){const n=i.width,s=i.height,r=(()=>{let d=4711;return()=>((d=d*16807%2147483647)-1)/2147483646})(),o=[9078137,10196100,7828588,11050890,7303288].map(d=>new k(d)),a=new k(5929546),c=[],l=(d,u,f,g,_)=>{const p=new en(g,0);p.scale(1.25,.6,1.1),p.rotateY(r()*Math.PI*2),p.translate(d,u,f);const m=_?a:o[Math.floor(r()*o.length)];c.push(vt(p,()=>m,.1))};for(let d=0;d<s;d++)for(let u=0;u<n;u++){const f=d*n+u;if(i.tiles[f]!==1||t.has(f))continue;for(let _=0;_<5;_++)l(u+.1+r()*.8,.048,d+.1+r()*.8,.025+r()*.03,!1);const g=[[-1,0],[1,0],[0,-1],[0,1]];for(const[_,p]of g){const m=u+_,M=d+p;if(m<0||M<0||m>=n||M>=s)continue;const y=M*n+m;if(!(i.tiles[y]===1||e.has(y)))for(let v=0;v<3;v++){const x=-.38+r()*.76,w=.5+(r()-.5)*.05,E=u+.5+(_!==0?_*w:x),T=d+.5+(p!==0?p*w:x);l(E,.04,T,.05+r()*.05,r()<.2)}}}if(!c.length)return null;const h=new Lt(ue(c,!1),new Jt({vertexColors:!0,roughness:.92}));return h.castShadow=!0,h.receiveShadow=!0,h}function ex(i,t){const e=i.width,n=i.height,s=[],r=new k(8017462),o=new k(6965806),a=new Set,c=(()=>{let g=91;return()=>((g=g*16807%2147483647)-1)/2147483646})(),l=(g,_)=>{const p=_*e+g;return i.tiles[p]===1||t.riverCells.has(p)},h=(g,_)=>{const p=`${g.toFixed(2)},${_.toFixed(2)}`;if(a.has(p))return;a.add(p);const m=new Zt(.06,.3+c()*.04,.06);m.rotateY(c()*.6),m.translate(g,.15,_),s.push(vt(m,()=>c()<.5?r:o,.08))},d=(g,_,p,m)=>{const M=Math.hypot(p-g,m-_),y=Math.abs(p-g)>Math.abs(m-_);for(const v of[.12,.24]){const x=y?new Zt(M,.028,.03):new Zt(.03,.028,M);x.translate((g+p)/2,v,(_+m)/2),s.push(vt(x,()=>o,.08))}},u=.07;for(let g=0;g<e*2;g++){const _=g*.5,p=_+.5;l(Math.min(e-1,Math.floor(_+.25)),n-1)||(h(_,n+u),h(p,n+u),d(_,n+u,p,n+u))}for(let g=0;g<n*2;g++){const _=g*.5,p=_+.5;l(e-1,Math.min(n-1,Math.floor(_+.25)))||(h(e+u,_),h(e+u,p),d(e+u,_,e+u,p))}if(!s.length)return null;const f=new Lt(ue(s,!1),new Jt({vertexColors:!0,roughness:.9}));return f.castShadow=!0,f.receiveShadow=!0,f}function nx(i,t,e=Math.PI*.72){const s=Qs(t).filter(u=>u.x>t.width);if(s.length===0)return;const r=s.reduce((u,f)=>f.z>u.z?f:u),o=Math.cos(e),a=Math.sin(e),c=r.r+2.2,l=(u,f)=>{const g=u-r.x,_=f-r.z;return[r.x+g*o+_*a,r.z-g*a+_*o]},h=new Set(i.runes);for(const u of i.campfires){for(const f of u.flames)h.add(f);h.add(u.light)}i.group.updateMatrixWorld(!0);const d=new L;i.group.traverse(u=>{if(h.has(u)||!(u instanceof Lt)||!u.geometry)return;if(u.getWorldPosition(d),d.lengthSq()>.5){if(Math.hypot(d.x-r.x,d.z-r.z)<=c){const[m,M]=l(u.position.x,u.position.z);u.position.set(m,u.position.y,M),u.rotation.y+=e}return}const f=u.geometry.clone(),g=f.attributes.position,_=f.attributes.normal;if(!g)return;let p=!1;for(let m=0;m+2<g.count;m+=3){const M=(g.getX(m)+g.getX(m+1)+g.getX(m+2))/3,y=(g.getZ(m)+g.getZ(m+1)+g.getZ(m+2))/3;if(!(Math.hypot(M-r.x,y-r.z)>c)){p=!0;for(let v=0;v<3;v++){const x=m+v,[w,E]=l(g.getX(x),g.getZ(x));if(g.setX(x,w),g.setZ(x,E),_){const T=_.getX(x),S=_.getZ(x);_.setX(x,T*o+S*a),_.setZ(x,-T*a+S*o)}}}}p&&(g.needsUpdate=!0,_&&(_.needsUpdate=!0),f.computeBoundingSphere(),u.geometry=f)})}function ix(i,t,e){const n=new ke,s=i.width,r=i.height,o=(()=>{let z=5150;return()=>((z=z*16807%2147483647)-1)/2147483646})(),c=Qs(i).filter(z=>z.x>s).reduce((z,P)=>!z||P.z>z.z?P:z,null),l=e.extX(r+2.2),h=new L(l+1.5,0,r+2.1),d=new L((l+s)*.52,0,r+3.35),u=new L(s+1.55,0,r+1.55),f=c?new L(c.x-1.35,0,c.z+1.35):new L(s+2.2,0,r*.62),g=new pv([h,d,u,f]),_=[],p=[9143931,10196359,7763310,10722443].map(z=>new k(z)),m=new k(5667400),M=new k(6045222),y=new k(5791339),v=26;for(let z=0;z<=v;z++){const P=z/v,F=g.getPoint(P),j=g.getTangent(P),tt=-j.z,pt=j.x,mt=(o()-.5)*.42,ut=F.x+tt*mt,H=F.z+pt*mt,nt=t(ut,H),ft=new en(.24+o()*.09,0);ft.scale(1.35,.24,1.05),ft.rotateY(Math.atan2(j.x,j.z)+(o()-.5)*.45),ft.translate(ut,nt+.025,H);const lt=p[Math.floor(o()*p.length)];if(_.push(vt(ft,(ct,xt)=>xt<nt+.028&&o()<.35?m:lt,.09)),o()<.65){const ct=o()<.5?-1:1,xt=F.x+tt*ct*(.42+o()*.25),Z=F.z+pt*ct*(.42+o()*.25),st=t(xt,Z),at=new en(.06+o()*.05,0);at.scale(1.2,.6,1.1),at.translate(xt,st+.03,Z),_.push(vt(at,()=>o()<.3?m:p[2],.1))}}{const z=h.x-.35,P=h.z-.45,F=t(z,P),j=new Zt(.08,.72,.08);j.translate(z,F+.36,P),_.push(vt(j,()=>M,.08));const tt=new Zt(.28,.06,.06);tt.translate(z+.11,F+.68,P),_.push(vt(tt,()=>M,.08));const pt=new Ie(.11,.1,4);pt.translate(z+.21,F+.61,P),_.push(vt(pt,()=>y,.08));const mt=new Lt(new bn(.065,0),new Jt({color:16765565,emissive:16747556,emissiveIntensity:1.9,roughness:.2}));mt.position.set(z+.21,F+.51,P),n.add(mt);const ut=new Ji(16750899,1.3,4.5,1.6);ut.position.set(z+.21,F+.55,P),n.add(ut)}const x=d.x+.35,w=d.z-.45,E=t(x,w),T=new pe(.72,.84,.11,8);T.translate(x,E+.055,w),_.push(vt(T,(z,P)=>P<E+.07?m:p[0],.12));const S=new pe(.42,.52,.14,8);S.translate(x,E+.17,w),_.push(vt(S,()=>p[1],.1));const b=new Jt({color:8246268,emissive:959977,emissiveIntensity:2.1,roughness:.2});for(let z=0;z<4;z++){const P=z/4*Math.PI*2+.45,F=1.05+z%2*.12,j=x+Math.cos(P)*F,tt=w+Math.sin(P)*F,pt=t(j,tt),mt=.52+z%2*.18,ut=new pe(.08,.13,mt,5);ut.rotateZ((o()-.5)*.18),ut.rotateX((o()-.5)*.18),ut.rotateY(P),ut.translate(j,pt+mt*.48,tt),_.push(vt(ut,(nt,ft)=>ft<pt+.14?m:y,.12));const H=new Lt(new bn(.055,0),b);H.scale.set(.8,1.6,.8),H.position.set(j-Math.cos(P)*.09,pt+mt*.58,tt-Math.sin(P)*.09),n.add(H)}const C=new Lt(new bn(.17,0),new Jt({color:12248829,emissive:3718648,emissiveIntensity:2.2,roughness:.15,metalness:.1}));C.scale.set(.85,1.55,.85),C.position.set(x,E+.62,w),n.add(C);const D=new Ji(3718648,1.6,5.2,1.5);D.position.set(x,E+.68,w),n.add(D);const N=new Jt({vertexColors:!0,roughness:.88}),B=[[-1.45,.55,"rock"],[1.35,-.65,"bush"],[-.95,-1.25,"bush"],[1.65,.85,"birch"]];for(const[z,P,F]of B){const j=x+z,tt=w+P,pt=t(j,tt);if(F==="rock"){const mt=Xs(.75,o);mt.translate(j,pt+.06,tt),_.push(mt)}else if(F==="bush")for(const mt of sf(1.05,o))mt.translate(j,pt,tt),_.push(mt);else for(const mt of Jo(.95,o,1))mt.translate(j,pt,tt),_.push(mt)}const Y=new Lt(ue(_,!1),N);return Y.castShadow=!0,Y.receiveShadow=!0,n.add(Y),{group:n,crystal:C}}function Mu(i,t=new k(4947271),e=new k(14073492)){const n=new ke,s=i.width,r=i.height,o=uM(i),a=$M(i,o);n.add(a.group);const c=QM(i,o,o.bridgeTiles);n.add(c);const l=[];for(let P=0;P<=s;P++)l.push(P,.012,0,P,.012,r);for(let P=0;P<=r;P++)l.push(0,.012,P,s,.012,P);const h=new Le;h.setAttribute("position",new ne(l,3)),n.add(new dv(h,new Jd({color:14482663,transparent:!0,opacity:.1}))),n.add(o.group);const d=[];for(let P=0;P<r;P++)for(let F=0;F<s;F++){const j=P*s+F;i.tiles[j]===1&&!o.bridgeTiles.has(j)&&d.push([F+.5,P+.5])}const u=new Zt(.97,.05,.97),f=new Jt({color:16777215,roughness:.92,bumpMap:ko(128,28,3),bumpScale:.02}),g=dM(i,s,r,d);g.attach(u),g.patchMaterial(f);const _=new Yn(u,f,Math.max(1,d.length));_.receiveShadow=!0;const p=new He,m=new k;d.forEach(([P,F],j)=>{p.position.set(P,.022,F),p.rotation.set(0,(_u(P,F,5)-.5)*.04,0),p.updateMatrix(),_.setMatrixAt(j,p.matrix);const tt=.88+_u(P,F,11)*.22;m.copy(e).multiplyScalar(tt),_.setColorAt(j,m)}),_.instanceMatrix.needsUpdate=!0,_.instanceColor&&(_.instanceColor.needsUpdate=!0),n.add(_);const M=tx(i,o.bridgeTiles,o.riverCells);M&&n.add(M),n.add(sM(i,o.riverColsAtNorth));const y=i.waypoints[i.waypoints.length-1],v=y%s+.5,x=Math.floor(y/s)+.5,w=LM();w.group.position.set(v,0,x);const E=au(rf);E.mesh.position.set(v,.02,x),n.add(E.mesh);const T=au(fM);{const P=i.waypoints[0]%s+.5,F=Math.floor(i.waypoints[0]/s)+.5;T.mesh.position.set(P,.02,F)}n.add(T.mesh);{const P=y%s,F=Math.floor(y/s);let j=Math.PI/2;for(const[tt,pt]of[[1,0],[0,1],[0,-1],[-1,0]]){const mt=P+tt,ut=F+pt;if(!(mt<0||ut<0||mt>=s||ut>=r)&&i.tiles[ut*s+mt]===1){j=Math.atan2(tt,pt);break}}w.group.rotation.y=j}n.add(w.group);const S=[];{const P=i.scatter??[],F=[],j=(()=>{let ct=99;return()=>((ct=ct*16807%2147483647)-1)/2147483646})(),tt=ct=>ue(ct,!1),pt=new Jt({vertexColors:!0,roughness:.85}),mt=Math.max(24,P.length+1),ut=new Rs(tt(Ho(1,j)),pt,mt,.03,1),H=new Rs(tt(Dl(1,j,1)),pt,mt,.03,1),nt=new Rs(tt(Jo(1,j,1)),pt,mt,.035,1),ft=new Rs(tt(sf(1,j)),pt,mt,.06,1),lt=new k(1,1,1);for(const ct of P)if(ct.kind==="rock"){const xt=Xs(ct.scale,j);xt.rotateY(ct.rot),xt.translate(ct.ox,.1*ct.scale,ct.oz),F.push(xt);for(const Z of ct.pebbles){const st=Xs(Z.s,j);st.translate(ct.ox+Z.dx,.02,ct.oz+Z.dz),F.push(st)}}else ct.kind==="bush"?ft.add(ct.ox,0,ct.oz,ct.rot,ct.scale,lt):(ct.kind==="pine"?ut:ct.kind==="oak"?H:nt).add(ct.ox,0,ct.oz,ct.rot,ct.scale,lt);if(F.length>0){const ct=new Lt(ue(F,!1),new Jt({vertexColors:!0,roughness:.92}));ct.castShadow=!0,ct.receiveShadow=!0,n.add(ct)}for(const ct of[ut,H,nt,ft])ct.finalize(),ct.mesh.castShadow=!0,ct.mesh.receiveShadow=!0,n.add(ct.mesh),S.push(ct)}const b=jv(i,a.heightAt);nx(b,i,Math.PI*.72),n.add(b.group);const C=ix(i,a.heightAt,o);n.add(C.group);const D=C.crystal.position.y,N=ex(i,o);N&&n.add(N);const B=jM(i,a.heightAt,o);n.add(B.group);const Y=new wM(new L(s/2,0,r/2));n.add(Y.group);for(const P of b.campfires)Y.addCampfire(P);Y.setTower(v,w.topY,x);let z=1;return{root:n,floor:c,path:_,base:w.crystal,shrine:{group:w.group,crystal:w.crystal,light:w.light,flames:w.flames,cracks:w.cracks,crystalHomeY:w.crystalHomeY,crystalBrokenY:w.crystalBrokenY,topY:w.topY},setShrineState:P=>{z=P,Y.setShrineRatio(P),E.setIntensity(P)},setTelegraphActive:P=>g.setActive(P),attachFx:P=>Y.attachFx(P),update:(P,F=24,j)=>{Y.update(P),g.update(P,j),o.update(P),a.update(P),B.update();for(const tt of S)tt.update();for(const tt of b.runes)tt.rotation.y=P*1.2;C.crystal.rotation.y=P*1.35,C.crystal.position.y=D+Math.sin(P*2.4)*.05,w.setState(z,P),E.update(P),T.update(P)}}}function sx(i=8,t=6){const e=new ke;e.add(new gv(13625087,6126154,.85));const n=new Mv(16773590,1.8);n.position.set(i+Ao.x,Ao.y,t+Ao.z),n.target.position.set(i,0,t),n.castShadow=!0,n.shadow.mapSize.set(2048,2048);const s=15;return n.shadow.camera.left=-s,n.shadow.camera.right=s,n.shadow.camera.top=s,n.shadow.camera.bottom=-s,n.shadow.camera.near=1,n.shadow.camera.far=60,n.shadow.bias=-4e-4,n.shadow.normalBias=.02,e.add(n),e.add(n.target),e}function rx(i){return new El(i,.016)}class ox{constructor(t){O(this,"camera",new xn(40,1,.1,600));O(this,"target",new L(8,0,6));O(this,"distance",24);O(this,"pitch",.7);O(this,"yaw",Math.PI/4);O(this,"last",{x:0,y:0});O(this,"pointers",new Map);O(this,"lastPinch",0);O(this,"onTap");O(this,"onHover");O(this,"onPointerDown",t=>{this.pointers.set(t.pointerId,{x:t.clientX,y:t.clientY}),this.last={x:t.clientX,y:t.clientY}});O(this,"onPointerMove",t=>{var s;if((s=this.onHover)==null||s.call(this,t),!this.pointers.has(t.pointerId)||this.pointers.size!==1)return;const e=t.clientX-this.last.x,n=t.clientY-this.last.y;this.pan(e,n),this.last={x:t.clientX,y:t.clientY}});O(this,"onPointerUp",t=>{var n;const e=this.pointers.get(t.pointerId);if(this.pointers.delete(t.pointerId),e&&Math.hypot(t.clientX-e.x,t.clientY-e.y)<8&&this.pointers.size===0&&((n=this.onTap)==null||n.call(this,t)),this.pointers.size===1){const s=this.pointers.values().next().value;this.last={x:s.x,y:s.y}}});O(this,"onWheel",t=>{t.preventDefault(),this.distance=Math.max(8,Math.min(55,this.distance*(1+t.deltaY*.001))),this.update()});O(this,"onTouchStart",t=>{if(t.preventDefault(),t.touches.length===2){const[e,n]=[t.touches[0],t.touches[1]];this.lastPinch=Math.hypot(e.clientX-n.clientX,e.clientY-n.clientY),this.last={x:(e.clientX+n.clientX)/2,y:(e.clientY+n.clientY)/2}}});O(this,"onTouchMove",t=>{if(t.preventDefault(),t.touches.length===2){const[e,n]=[t.touches[0],t.touches[1]],s=Math.hypot(e.clientX-n.clientX,e.clientY-n.clientY),r={x:(e.clientX+n.clientX)/2,y:(e.clientY+n.clientY)/2};this.lastPinch>0&&s>0&&(this.distance=Math.max(8,Math.min(55,this.distance*(this.lastPinch/s))),this.update()),this.lastPinch=s,this.pan(r.x-this.last.x,r.y-this.last.y),this.last=r}});O(this,"onTouchEnd",t=>{t.touches.length<2&&(this.lastPinch=0)});this.domElement=t,this.update(),this.bind()}focus(t,e){this.target.set(t,0,e),this.update()}bind(){this.domElement.addEventListener("pointerdown",this.onPointerDown),this.domElement.addEventListener("pointermove",this.onPointerMove),window.addEventListener("pointerup",this.onPointerUp),window.addEventListener("pointercancel",this.onPointerUp),this.domElement.addEventListener("wheel",this.onWheel,{passive:!1}),this.domElement.addEventListener("touchstart",this.onTouchStart,{passive:!1}),this.domElement.addEventListener("touchmove",this.onTouchMove,{passive:!1}),this.domElement.addEventListener("touchend",this.onTouchEnd)}pan(t,e){const n=this.distance*.0016,s=new L(Math.cos(this.yaw),0,Math.sin(this.yaw)).normalize(),r=new L(-s.z,0,s.x);this.target.addScaledVector(r,-t*n),this.target.addScaledVector(s,e*n),this.update()}resize(t,e){t<=0||e<=0||(this.camera.aspect=t/e,this.camera.updateProjectionMatrix())}update(){const t=Math.cos(this.pitch);this.camera.position.set(this.target.x+Math.cos(this.yaw)*t*this.distance,Math.sin(this.pitch)*this.distance,this.target.z+Math.sin(this.yaw)*t*this.distance),this.camera.lookAt(this.target)}pickGrid(t,e){const n=this.domElement.getBoundingClientRect();if(n.width<=0||n.height<=0)return null;const s=(t-n.left)/n.width*2-1,r=-((e-n.top)/n.height)*2+1,o=new L(s,r,.5).unproject(this.camera).sub(this.camera.position).normalize();if(Math.abs(o.y)<1e-4)return null;const a=-this.camera.position.y/o.y;return a<0?null:{x:this.camera.position.x+o.x*a,y:this.camera.position.z+o.z*a}}}const ge=Math.PI*2,gt=(i,t)=>i+Math.random()*(t-i),co=(i,t)=>[i[0]*t,i[1]*t,i[2]*t],ax=(i,t,e)=>[i[0]+(t[0]-i[0])*e,i[1]+(t[1]-i[1])*e,i[2]+(t[2]-i[2])*e],xu=[1,1,1],lo=[1,.95,.75],cx=[1,.78,.32],lx=[.75,.14,.02],yu=[1,.7,.2],wu=[.6,.08,0],qa=[1,.9,.55],Su=[.9,.3,.05],ur=[.8,.97,1],bs=[.15,.45,.95],hx=[.35,.65,.85],bu=[.8,.68,.5],ux=[.55,.55,.6],dx=[.3,.3,.34],fx=[.75,.75,.78];function af(i){let t=i>>>0;return()=>{t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}const Go=i=>{const t=Math.round(Math.min(1,Math.max(0,i))*255);return`rgb(${t},${t},${t})`};function Rr(i,t,e){const n=document.createElement("canvas");n.width=n.height=i;const s=n.getContext("2d");s.fillStyle="#000",s.fillRect(0,0,i,i),e(s,i);const r=new Tl(n);return r.colorSpace=ei,r.anisotropy=t,r.needsUpdate=!0,r}function bi(i,t,e,n,s){const r=i.createRadialGradient(t,e,0,t,e,n);for(const[o,a]of s)r.addColorStop(o,Go(a));i.fillStyle=r,i.fillRect(t-n,e-n,n*2,n*2)}const un={};function cf(){return un.glow??(un.glow=Rr(128,1,(i,t)=>bi(i,t/2,t/2,t/2,[[0,1],[.12,.8],[.3,.38],[.55,.12],[.8,.03],[1,0]])))}function px(){return un.ring??(un.ring=Rr(256,4,(i,t)=>bi(i,t/2,t/2,t/2,[[0,.12],[.45,.04],[.68,.3],[.84,.92],[.89,1],[.94,.4],[1,0]])))}function mx(){return un.frost??(un.frost=Rr(256,4,(i,t)=>{bi(i,t/2,t/2,t/2,[[0,.5],[.4,.15],[1,0]]),i.save(),i.translate(t/2,t/2),i.globalCompositeOperation="lighter",i.lineCap="round",i.shadowColor="#fff",i.shadowBlur=t*.03;const e=t*.44;for(let n=0;n<6;n++){i.save(),i.rotate(n*Math.PI/3),i.strokeStyle=Go(.95),i.lineWidth=t*.014,i.beginPath(),i.moveTo(0,0),i.lineTo(0,-e),i.stroke();for(const[s,r]of[[.38,.26],[.62,.18],[.8,.1]]){const o=-e*s;i.lineWidth=t*.009,i.beginPath(),i.moveTo(0,o),i.lineTo(r*e*.75,o-r*e*.55),i.moveTo(0,o),i.lineTo(-r*e*.75,o-r*e*.55),i.stroke()}i.restore()}i.strokeStyle=Go(.4),i.lineWidth=t*.008,i.beginPath(),i.arc(0,0,e*.96,0,ge),i.stroke(),i.restore()}))}function gx(){return un.puff??(un.puff=Rr(128,1,(i,t)=>{const e=af(7);i.globalCompositeOperation="lighter";for(let n=0;n<16;n++){const s=e()*ge,r=e()*.2*t,o=(.14+e()*.12)*t;bi(i,t/2+Math.cos(s)*r,t/2+Math.sin(s)*r,o,[[0,.28],[.5,.14],[1,0]])}i.globalCompositeOperation="multiply",bi(i,t/2,t/2,t/2,[[0,1],[.7,.85],[1,0]])}))}function _x(){return un.decal??(un.decal=Rr(256,4,(i,t)=>{const e=af(11);i.globalCompositeOperation="lighter";for(let n=0;n<12;n++){const s=e()*ge,r=e()*.22*t,o=(.08+e()*.1)*t;bi(i,t/2+Math.cos(s)*r,t/2+Math.sin(s)*r,o,[[0,.5],[.6,.25],[1,0]])}bi(i,t/2,t/2,t*.3,[[0,.9],[.5,.4],[1,0]]),i.strokeStyle=Go(.7),i.lineCap="round";for(let n=0;n<10;n++){let s=n/10*ge+(e()-.5)*.4,r=t/2,o=t/2;i.lineWidth=1.2+e()*1.2,i.beginPath(),i.moveTo(r,o);const a=4,c=(.28+e()*.18)*t;for(let l=0;l<a;l++)s+=(e()-.5)*.7,r+=Math.cos(s)*c/a,o+=Math.sin(s)*c/a,i.lineTo(r,o);i.stroke()}i.globalCompositeOperation="multiply",bi(i,t/2,t/2,t/2,[[0,1],[.8,1],[1,0]])}))}function lf(i,t,e,n,s){let r=1;return i>s&&n!==0&&(r=Math.pow(Math.max(0,(1-i)/(1-s)),n)),e>0&&t<e&&(r*=t/e),r}function hf(i,t,e,n,s,r){const o=new Ce({map:t,transparent:!0,depthWrite:!1,blending:e,fog:!1});r&&(o.polygonOffset=!0,o.polygonOffsetFactor=-2,o.polygonOffsetUnits=-2);const a=new Yn(i,o,n);return a.instanceMatrix.setUsage(yn),a.instanceColor=new zn(new Float32Array(n*3),3),a.instanceColor.setUsage(yn),a.count=0,a.frustumCulled=!1,a.castShadow=!1,a.receiveShadow=!1,a.renderOrder=s,a}const Es=25;class Eu{constructor(t,e,n,s){O(this,"mesh");O(this,"d");O(this,"n",0);this.cap=t,this.mesh=hf(new mn(1,1),e,n,t,s,!1),this.d=new Float32Array(t*Es)}emit(t){if(this.n>=this.cap)return;const e=this.d,n=this.n++*Es,s=t.c1??t.c0;e[n+0]=t.x,e[n+1]=t.y,e[n+2]=t.z,e[n+3]=t.vx??0,e[n+4]=t.vy??0,e[n+5]=t.vz??0,e[n+6]=0,e[n+7]=Math.max(.001,t.life),e[n+8]=t.size,e[n+9]=t.size1??t.size,e[n+10]=t.c0[0],e[n+11]=t.c0[1],e[n+12]=t.c0[2],e[n+13]=s[0],e[n+14]=s[1],e[n+15]=s[2],e[n+16]=t.drag??0,e[n+17]=t.gravity??0,e[n+18]=t.stretch??0,e[n+19]=t.rot??0,e[n+20]=t.spin??0,e[n+21]=t.gain??1,e[n+22]=t.fadeIn??0,e[n+23]=t.fadePow??2,e[n+24]=Math.min(.99,t.hold??0)}update(t,e){const n=e[0],s=e[1],r=e[2],o=e[4],a=e[5],c=e[6],l=e[8],h=e[9],d=e[10],u=this.d,f=this.mesh.instanceMatrix.array,g=this.mesh.instanceColor.array;let _=0;for(;_<this.n;){const p=_*Es,m=u[p+6]+t,M=u[p+7];if(m>=M){const mt=--this.n;_!==mt&&u.copyWithin(p,mt*Es,mt*Es+Es);continue}u[p+6]=m;let y=u[p+3],v=u[p+4],x=u[p+5];const w=u[p+16];if(w>0){const mt=Math.exp(-w*t);y*=mt,v*=mt,x*=mt}const E=u[p+17];v+=E*t;let T=u[p+0]+y*t,S=u[p+1]+v*t,b=u[p+2]+x*t;E<0&&S<.03&&(S=.03,v=-v*.3,y*=.6,x*=.6),u[p+0]=T,u[p+1]=S,u[p+2]=b,u[p+3]=y,u[p+4]=v,u[p+5]=x;const C=m/M,D=1-(1-C)*(1-C),N=u[p+8]+(u[p+9]-u[p+8])*D;let B,Y,z=N,P=N;const F=u[p+18];let j=!1;if(F>0){const mt=y*n+v*s+x*r,ut=y*o+v*a+x*c,H=Math.hypot(mt,ut);H>.05&&(B=mt/H,Y=ut/H,z=N*(1+F*H),P=N*.5,j=!0)}if(!j){const mt=u[p+19]+u[p+20]*m;B=Math.cos(mt),Y=Math.sin(mt)}const tt=_*16;f[tt]=(n*B+o*Y)*z,f[tt+1]=(s*B+a*Y)*z,f[tt+2]=(r*B+c*Y)*z,f[tt+3]=0,f[tt+4]=(-n*Y+o*B)*P,f[tt+5]=(-s*Y+a*B)*P,f[tt+6]=(-r*Y+c*B)*P,f[tt+7]=0,f[tt+8]=l,f[tt+9]=h,f[tt+10]=d,f[tt+11]=0,f[tt+12]=T,f[tt+13]=S,f[tt+14]=b,f[tt+15]=1;const pt=lf(C,m,u[p+22],u[p+23],u[p+24])*u[p+21];g[_*3]=(u[p+10]+(u[p+13]-u[p+10])*C)*pt,g[_*3+1]=(u[p+11]+(u[p+14]-u[p+11])*C)*pt,g[_*3+2]=(u[p+12]+(u[p+15]-u[p+12])*C)*pt,_++}this.mesh.count=this.n,this.mesh.instanceMatrix.needsUpdate=!0,this.mesh.instanceColor.needsUpdate=!0}clear(){this.n=0,this.mesh.count=0}dispose(){this.mesh.geometry.dispose(),this.mesh.material.dispose(),this.mesh.dispose()}}const Ts=20;class $a{constructor(t,e,n,s){O(this,"mesh");O(this,"d");O(this,"n",0);this.cap=t;const r=new mn(2,2);r.rotateX(-Math.PI/2),this.mesh=hf(r,e,n,t,s,!0),this.d=new Float32Array(t*Ts)}emit(t){if(this.n>=this.cap)return;const e=this.d,n=this.n++*Ts,s=t.c1??t.c0;e[n+0]=t.x,e[n+1]=t.y??.08,e[n+2]=t.z,e[n+3]=0,e[n+4]=Math.max(.001,t.life),e[n+5]=t.size,e[n+6]=t.size1??t.size,e[n+7]=t.c0[0],e[n+8]=t.c0[1],e[n+9]=t.c0[2],e[n+10]=s[0],e[n+11]=s[1],e[n+12]=s[2],e[n+13]=t.rot??0,e[n+14]=t.spin??0,e[n+15]=t.gain??1,e[n+16]=t.fadeIn??0,e[n+17]=t.fadePow??1.5,e[n+18]=Math.min(.99,t.hold??0)}update(t){const e=this.d,n=this.mesh.instanceMatrix.array,s=this.mesh.instanceColor.array;let r=0;for(;r<this.n;){const o=r*Ts,a=e[o+3]+t,c=e[o+4];if(a>=c){const m=--this.n;r!==m&&e.copyWithin(o,m*Ts,m*Ts+Ts);continue}e[o+3]=a;const l=a/c,h=1-(1-l)*(1-l),d=e[o+5]+(e[o+6]-e[o+5])*h,u=e[o+13]+e[o+14]*a,f=Math.cos(u)*d,g=Math.sin(u)*d,_=r*16;n[_]=f,n[_+1]=0,n[_+2]=-g,n[_+3]=0,n[_+4]=0,n[_+5]=1,n[_+6]=0,n[_+7]=0,n[_+8]=g,n[_+9]=0,n[_+10]=f,n[_+11]=0,n[_+12]=e[o+0],n[_+13]=e[o+1],n[_+14]=e[o+2],n[_+15]=1;const p=lf(l,a,e[o+16],e[o+17],e[o+18])*e[o+15];s[r*3]=(e[o+7]+(e[o+10]-e[o+7])*l)*p,s[r*3+1]=(e[o+8]+(e[o+11]-e[o+8])*l)*p,s[r*3+2]=(e[o+9]+(e[o+12]-e[o+9])*l)*p,r++}this.mesh.count=this.n,this.mesh.instanceMatrix.needsUpdate=!0,this.mesh.instanceColor.needsUpdate=!0}clear(){this.n=0,this.mesh.count=0}dispose(){this.mesh.geometry.dispose(),this.mesh.material.dispose(),this.mesh.dispose()}}const vx={bomb:.5,bullet:.45,frost:.55},Mx={bomb:.1,bullet:.08,frost:.1};class xx{constructor(){O(this,"meshes");O(this,"glow");O(this,"smoke");O(this,"rings");O(this,"frost");O(this,"decals");O(this,"trails",new Map);O(this,"lastDt",1/60);this.decals=new $a(48,_x(),No,1),this.smoke=new Eu(512,gx(),No,2),this.rings=new $a(64,px(),Ze,3),this.frost=new $a(32,mx(),Ze,3),this.glow=new Eu(2048,cf(),Ze,4),this.meshes=[this.decals.mesh,this.smoke.mesh,this.rings.mesh,this.frost.mesh,this.glow.mesh]}emitGlow(t){this.glow.emit(t)}emitSmoke(t){this.smoke.emit(t)}update(t,e){this.lastDt=Math.max(.001,t),e.updateMatrixWorld();const n=e.matrixWorld.elements;this.glow.update(t,n),this.smoke.update(t,n),this.rings.update(t),this.frost.update(t),this.decals.update(t)}burst(t,e,n,s,r,o,a,c,l=10,h=1){for(let d=0;d<l;d++){const u=gt(0,ge),f=gt(.4,1),g=s*gt(.5,1);this.glow.emit({x:t,y:e,z:n,vx:Math.cos(u)*g,vy:f*g,vz:Math.sin(u)*g,life:r*gt(.6,1),size:.16*h*gt(.75,1.25),size1:.03*h,c0:[o,a,c],c1:[o*.3,a*.3,c*.3],drag:1.2,gravity:-6,stretch:.5,fadePow:1.5})}}spawn(t,e,n,s,r,o,a,c,l,h,d=1){this.glow.emit({x:t,y:e,z:n,vx:s,vy:r,vz:o,life:a,size:.16*d,size1:.03*d,c0:[c,l,h],c1:[c*.6,l*.5,h*.4],fadePow:1})}ring(t,e,n,s,r,o,a,c){this.rings.emit({x:t,y:e,z:n,life:r,size:s*.15,size1:s,c0:[o,a,c],fadePow:1.5,fadeIn:.02})}projectile(t,e,n,s){const r=vx[t]??.45,o=this.glow,a=this.lastDt*1.6;switch(t){case"bomb":o.emit({x:n,y:r+.1,z:s,life:a,size:.34,c0:[1,.55,.15],gain:.8,fadePow:0});break;case"frost":o.emit({x:n,y:r,z:s,life:a,size:.5,c0:[.5,.85,1],gain:.7,fadePow:0});break;case"bullet":o.emit({x:n,y:r,z:s,life:a,size:.42,c0:[1,.35,.12],gain:1,fadePow:0}),o.emit({x:n,y:r,z:s,life:a,size:.22,c0:lo,gain:1.1,fadePow:0});break}let c=this.trails.get(e);if(!c){c={x:n,y:r,z:s,acc:0},this.trails.set(e,c);return}const l=n-c.x,h=s-c.z,d=Math.hypot(l,h),u=Mx[t]??.16;if(d>1e-4){let f=u-c.acc,g=0;for(;f<=d&&g<8;){const _=f/d;this.trailPuff(t,c.x+l*_,r,c.z+h*_),f+=u,g++}c.acc=(c.acc+d)%u}c.x=n,c.z=s}trailPuff(t,e,n,s){switch(t){case"bomb":this.glow.emit({x:e,y:n+gt(-.02,.06),z:s,vx:gt(-.3,.3),vy:gt(.2,.7),vz:gt(-.3,.3),life:gt(.25,.45),size:.12,size1:.02,c0:yu,c1:wu,gravity:-2,drag:1}),Math.random()<.5&&this.smoke.emit({x:e,y:n,z:s,vy:.4,life:.5,size:.12,size1:.36,c0:[.3,.3,.33],gain:.6,fadePow:1,rot:gt(0,ge),spin:gt(-1,1)});break;case"frost":this.glow.emit({x:e,y:n,z:s,vx:gt(-.25,.25),vy:gt(0,.3),vz:gt(-.25,.25),life:gt(.35,.55),size:.08,size1:.01,c0:[.9,1,1],c1:bs,drag:1});break;case"bullet":this.glow.emit({x:e,y:n,z:s,life:.16,size:.24,size1:.04,c0:[1,.28,.08],c1:[.85,.08,.02],gain:.95,fadePow:1.2}),this.glow.emit({x:e,y:n,z:s,life:.12,size:.11,size1:.02,c0:lo,c1:qa,gain:1,fadePow:1.3});break;default:this.smoke.emit({x:e,y:n,z:s,life:.35,size:.1,size1:.28,c0:[.3,.3,.32],gain:.5,fadePow:1,rot:gt(0,ge)})}}syncProjectiles(t){for(const e of this.trails.keys())t.has(e)||this.trails.delete(e)}impact(t,e,n,s=0){switch(t){case"bomb":return this.explosion(e,n,Math.max(1,s));case"frost":return this.frostNova(e,n);case"bullet":return this.bulletHit(e,n);default:return this.cannonHit(e,n,s>0?s:.8)}}explosion(t,e,n){const s=this.glow;s.emit({x:t,y:.45,z:e,life:.16,size:n*1.4,size1:n*2.3,c0:lo,c1:[1,.55,.15],fadePow:1.6}),s.emit({x:t,y:.4,z:e,life:.1,size:n*.8,size1:n*1.2,c0:xu,fadePow:1});for(let r=0;r<9;r++){const o=gt(0,ge),a=gt(0,n*.3),c=gt(.4,1.6);s.emit({x:t+Math.cos(o)*a,y:gt(.2,.45),z:e+Math.sin(o)*a,vx:Math.cos(o)*c,vy:gt(.8,2.2),vz:Math.sin(o)*c,life:gt(.45,.8),size:gt(.35,.5),size1:gt(.8,1.2)*n*.6,c0:cx,c1:lx,drag:2.6,gravity:1.4,rot:gt(0,ge),spin:gt(-2,2),gain:.85,fadePow:1.5})}for(let r=0;r<16;r++){const o=gt(0,ge),a=gt(3,6.5);s.emit({x:t,y:.4,z:e,vx:Math.cos(o)*a,vy:gt(1.5,4.5),vz:Math.sin(o)*a,life:gt(.5,.95),size:.12,size1:.04,c0:yu,c1:wu,drag:1,gravity:-7,stretch:.7,fadePow:1.3})}for(let r=0;r<6;r++){const o=gt(0,ge),a=gt(0,n*.4),c=gt(.2,.7);this.smoke.emit({x:t+Math.cos(o)*a,y:.3,z:e+Math.sin(o)*a,vx:Math.cos(o)*c,vy:gt(.5,1.1),vz:Math.sin(o)*c,life:gt(1,1.6),size:.5,size1:gt(1.1,1.7)*n*.8,c0:ux,c1:dx,drag:1.4,gain:.75,fadeIn:.15,fadePow:1.2,rot:gt(0,ge),spin:gt(-.8,.8)})}this.ring(t,.09,e,n*.95,.42,1,.62,.25),this.ring(t,.1,e,n*.55,.26,1,.9,.6),this.decals.emit({x:t,y:.04,z:e,life:4.5,size:n*.85,size1:n*.95,c0:fx,rot:gt(0,ge),fadeIn:.04,fadePow:1,hold:.45})}frostNova(t,e,n=1.2){const s=this.glow;s.emit({x:t,y:.45,z:e,life:.16,size:n*1.1,size1:n*1.5,c0:ur,c1:[.3,.7,1],fadePow:1.6});for(let r=0;r<14;r++){const o=gt(0,ge),a=gt(2.5,4.5);s.emit({x:t,y:.4,z:e,vx:Math.cos(o)*a,vy:gt(.6,2.5),vz:Math.sin(o)*a,life:gt(.45,.8),size:.12,size1:.04,c0:ur,c1:bs,drag:1.3,gravity:-4,stretch:.7,fadePow:1.3})}for(let r=0;r<10;r++){const o=gt(0,ge),a=gt(0,n*.9);s.emit({x:t+Math.cos(o)*a,y:gt(.1,.4),z:e+Math.sin(o)*a,vx:gt(-.1,.1),vy:gt(.2,.6),vz:gt(-.1,.1),life:gt(.7,1.2),size:.1,size1:.02,c0:[.9,1,1],c1:bs,drag:.5,fadeIn:.05,fadePow:1})}for(let r=0;r<5;r++){const o=gt(0,ge),a=gt(0,n*.5);s.emit({x:t+Math.cos(o)*a,y:.25,z:e+Math.sin(o)*a,vy:.3,life:.8,size:.5,size1:1.1,c0:hx,gain:.35,drag:1.5,rot:gt(0,ge),spin:gt(-.5,.5),fadeIn:.05})}this.frost.emit({x:t,y:.07,z:e,life:1.3,size:.35,size1:n*1.7,c0:ur,c1:bs,rot:gt(0,ge),spin:.5,fadeIn:.03,fadePow:1.4,hold:.15}),this.ring(t,.09,e,n,.38,.5,.9,1),this.ring(t,.1,e,n*.45,.2,.8,.97,1)}frostAura(t,e,n){if(Math.random()<n*7){const s=gt(0,ge),r=gt(.08,.36);this.glow.emit({x:t+Math.cos(s)*r,y:gt(.12,.55),z:e+Math.sin(s)*r,vx:gt(-.08,.08),vy:gt(.25,.55),vz:gt(-.08,.08),life:gt(.45,.75),size:.11,size1:.02,c0:ur,c1:bs,gain:.85,fadeIn:.06,fadePow:1.2})}Math.random()<n*2.2&&this.frost.emit({x:t,y:.06,z:e,life:.55,size:.42,size1:.56,c0:ur,c1:bs,rot:gt(0,ge),spin:.4,gain:.55,fadeIn:.05,fadePow:1.3})}bulletHit(t,e){const n=this.glow;n.emit({x:t,y:.45,z:e,life:.09,size:.5,size1:.85,c0:[1,.97,.8],c1:[1,.7,.3],fadePow:1.5});for(let s=0;s<7;s++){const r=gt(0,ge),o=gt(3,6.5);n.emit({x:t,y:.45,z:e,vx:Math.cos(r)*o,vy:gt(.5,3),vz:Math.sin(r)*o,life:gt(.14,.28),size:.1,size1:.03,c0:qa,c1:Su,drag:1,gravity:-7,stretch:.8,fadePow:1})}this.ring(t,.09,e,.38,.16,1,.85,.5),this.smoke.emit({x:t,y:.4,z:e,vy:.5,life:.45,size:.15,size1:.38,c0:[.35,.35,.38],gain:.6,fadePow:1,rot:gt(0,ge)})}cannonHit(t,e,n){const s=this.glow;s.emit({x:t,y:.35,z:e,life:.12,size:n*1.1,size1:n*1.5,c0:[1,.85,.55],c1:[1,.55,.2],fadePow:1.5});for(let r=0;r<6;r++){const o=gt(0,ge),a=gt(.8,1.8);s.emit({x:t,y:.2,z:e,vx:Math.cos(o)*a,vy:gt(.2,.6),vz:Math.sin(o)*a,life:gt(.45,.7),size:.3,size1:.7,c0:bu,c1:co(bu,.5),drag:2.5,gain:.35,fadePow:1.2,rot:gt(0,ge),spin:gt(-1,1)})}for(let r=0;r<8;r++){const o=gt(0,ge),a=gt(2.5,5);s.emit({x:t,y:.3,z:e,vx:Math.cos(o)*a,vy:gt(1,3.5),vz:Math.sin(o)*a,life:gt(.22,.4),size:.1,size1:.03,c0:qa,c1:Su,drag:1,gravity:-9,stretch:.7,fadePow:1})}this.ring(t,.08,e,n*1.05,.28,.95,.8,.55),this.decals.emit({x:t,y:.04,z:e,life:3,size:n*.7,size1:n*.75,c0:[.6,.6,.62],rot:gt(0,ge),fadeIn:.03,fadePow:1,hold:.4})}enemyDeath(t,e,n,s,r,o=1){const a=[Math.min(1,n*1.4+.15),Math.min(1,s*1.4+.15),Math.min(1,r*1.4+.15)],c=this.glow;c.emit({x:t,y:.35*o,z:e,life:.12,size:.8*o,size1:1.3*o,c0:ax(xu,a,.4),c1:a,fadePow:1.5});const l=Math.round(10+6*(o-1));for(let h=0;h<l;h++){const d=gt(0,ge),u=gt(1.6,3.4)*Math.sqrt(o);c.emit({x:t,y:.3*o,z:e,vx:Math.cos(d)*u,vy:gt(.8,3)*Math.sqrt(o),vz:Math.sin(d)*u,life:gt(.35,.6),size:gt(.14,.2)*o,size1:.02,c0:a,c1:co(a,.25),drag:1.4,gravity:-7,stretch:.5,fadePow:1.3})}for(let h=0;h<6;h++){const d=gt(0,ge),u=gt(3,5.5);c.emit({x:t,y:.35*o,z:e,vx:Math.cos(d)*u,vy:gt(1,3),vz:Math.sin(d)*u,life:gt(.2,.35),size:.1,size1:.03,c0:lo,c1:a,drag:1,gravity:-7,stretch:.8})}c.emit({x:t,y:.4*o,z:e,vy:1,life:.5,size:.4*o,size1:.9*o,c0:co(a,.8),c1:co(a,.2),gain:.5,drag:2,fadePow:1.5}),this.ring(t,.08,e,.55*o,.3,a[0]*.9,a[1]*.9,a[2]*.9);for(let h=0;h<2;h++)this.smoke.emit({x:t,y:.3,z:e,vy:gt(.4,.8),life:.7,size:.3*o,size1:.7*o,c0:[.35,.35,.4],gain:.5,drag:1,fadeIn:.05,fadePow:1,rot:gt(0,ge)})}clear(){this.glow.clear(),this.smoke.clear(),this.rings.clear(),this.frost.clear(),this.decals.clear(),this.trails.clear()}dispose(){this.glow.dispose(),this.smoke.dispose(),this.rings.dispose(),this.frost.dispose(),this.decals.dispose()}}class yx{constructor(t,e,n,s){O(this,"tileMesh");O(this,"rangeRing");O(this,"hoverCol",-1);O(this,"hoverRow",-1);O(this,"hoverValid",!0);O(this,"buildTarget",null);O(this,"blockerPreview");this.scene=t,this.camera=e,this.sim=n,this.ctxProvider=s,this.tileMesh=new Lt(new Zt(.95,.06,.95),new Jt({color:16777215,transparent:!0,opacity:.6,emissive:16777215,emissiveIntensity:.35})),this.tileMesh.position.y=.03,this.scene.add(this.tileMesh),this.rangeRing=new Lt(new mn(2,2),new Ce({map:this.makeRangeRingTexture(),color:8246268,transparent:!0,opacity:.85,blending:Ze,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2})),this.rangeRing.rotation.x=-Math.PI/2,this.scene.add(this.rangeRing),this.blockerPreview=new Lt(new Cl(.16,.3,20),new Ce({color:3900150,transparent:!0,opacity:.9,blending:Ze,depthWrite:!1,side:Qe,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2})),this.blockerPreview.rotation.x=-Math.PI/2,this.blockerPreview.position.y=.06,this.blockerPreview.visible=!1,this.scene.add(this.blockerPreview)}makeRangeRingTexture(){const e=document.createElement("canvas");e.width=e.height=256;const n=e.getContext("2d"),s=n.createRadialGradient(256/2,256/2,0,256/2,256/2,256/2);s.addColorStop(0,"rgba(255,255,255,0.03)"),s.addColorStop(.78,"rgba(255,255,255,0.08)"),s.addColorStop(.92,"rgba(255,255,255,0.35)"),s.addColorStop(.965,"rgba(255,255,255,0.95)"),s.addColorStop(.99,"rgba(255,255,255,0.4)"),s.addColorStop(1,"rgba(255,255,255,0.0)"),n.fillStyle=s,n.fillRect(0,0,256,256);const r=new Tl(e);return r.needsUpdate=!0,r}updateHover(t,e){const n=this.camera.pickGrid(t,e);if(!n){this.hoverCol=this.hoverRow=-1,this.hoverValid=!0;return}const s=Math.floor(n.x),r=Math.floor(n.y);this.hoverCol=s,this.hoverRow=r,this.buildTarget&&this.buildTarget.kind==="building"?this.hoverValid=sc(this.sim,this.ctxProvider(),s,r,this.buildTarget.defId):this.hoverValid=hl(this.sim,this.ctxProvider(),s,r)}clearHover(){this.hoverCol=this.hoverRow=-1}setBuildTarget(t){this.buildTarget=t,t||(this.blockerPreview.visible=!1)}clearBuildMode(){this.buildTarget=null,this.blockerPreview.visible=!1}update(t){var a;if(this.hoverCol>=0){this.tileMesh.visible=!0,this.tileMesh.position.set(this.hoverCol+.5,.03,this.hoverRow+.5);const c=this.hoverValid?new k(4513126):new k(14500915),l=this.tileMesh.material;l.color.copy(c),l.emissive.copy(c)}else this.tileMesh.visible=!1;let e=!1,n=0,s=0,r=0;if(t?(e=!t.noRing,n=t.col+.5,s=t.row+.5,r=t.range):this.buildTarget&&this.buildTarget.kind==="tower"&&this.hoverCol>=0&&(e=!0,n=this.hoverCol+.5,s=this.hoverRow+.5,r=je[this.buildTarget.defId].range),this.rangeRing.visible=e,e){this.rangeRing.position.set(n,.05,s);const c=Math.max(.5,r);this.rangeRing.scale.set(c,c,c)}let o=!1;if(this.buildTarget&&this.buildTarget.kind==="building"&&((a=$e[this.buildTarget.defId])!=null&&a.needsAdjacentPath)){const c=t?t.col:this.hoverCol,l=t?t.row:this.hoverRow;if(c>=0){const h=this.ctxProvider(),u=sc(this.sim,h,c,l,this.buildTarget.defId)?ll(h.map,this.sim.blockers,c,l):null;if(u!=null){const f=h.map.width;this.blockerPreview.position.set(u%f+.5,.06,Math.floor(u/f)+.5),o=!0}}}this.blockerPreview.visible=o}}class wx{constructor(t,e,n,s){O(this,"selected",null);O(this,"tierBadges",new Map);O(this,"tmpVec",new L);this.camera=t,this.canvas=e,this.fx=n,this.sim=s}setSelected(t,e,n,s=!1){this.selected={col:t,row:e,range:n,noRing:s}}clearSelected(){this.selected=null}getSelected(){return this.selected}updateFloatPanel(){const t=document.getElementById("floatpanel");if(!t||!this.selected)return;const{col:e,row:n}=this.selected;this.tmpVec.set(e+.5,1.15,n+.5).project(this.camera.camera);const s=this.canvas.clientWidth||window.innerWidth,r=this.canvas.clientHeight||window.innerHeight,o=(this.tmpVec.x*.5+.5)*s,a=(-this.tmpVec.y*.5+.5)*r,c=(t.offsetWidth||230)*.5+10,l=Math.max(c,Math.min(s-c,o)),h=a<(t.offsetHeight||190)+56;t.classList.toggle("flipped",h);const d=h?"18px":"-100%";t.style.transform=`translate(${l.toFixed(1)}px, ${a.toFixed(1)}px) translate(-50%, ${d})`}updateTierBadges(){const t=document.getElementById("hud");if(!t)return;const e=this.canvas.clientWidth||window.innerWidth,n=this.canvas.clientHeight||window.innerHeight,s=new Set,{Tower:r,Position:o}=this.sim.comps;for(const a of this.sim.world.query(r,o)){const c=a.get(r);if(c.tier<=0)continue;s.add(a.id);let l=this.tierBadges.get(a.id);l||(l=document.createElement("div"),l.className="tower-lvl-badge",t.appendChild(l),this.tierBadges.set(a.id,l));const h=`Lv ${c.tier+1}`;l.textContent!==h&&(l.textContent=h);const d=a.get(o);this.tmpVec.set(d.x,1.48,d.z??d.y).project(this.camera.camera);const u=(this.tmpVec.x*.5+.5)*e,f=(-this.tmpVec.y*.5+.5)*n;l.style.transform=`translate3d(${u.toFixed(1)}px, ${f.toFixed(1)}px, 0) translate(-50%, -100%)`}for(const[a,c]of this.tierBadges)s.has(a)||(c.remove(),this.tierBadges.delete(a))}spawnLevelPop(t,e){this.fx.burst(t+.5,.7,e+.5,2.8,.7,1,.85,.35);const n=document.getElementById("hud");if(!n)return;const s=document.createElement("div");s.className="tierpop",s.textContent="+1",this.tmpVec.set(t+.5,1.1,e+.5).project(this.camera.camera);const r=this.canvas.clientWidth||window.innerWidth,o=this.canvas.clientHeight||window.innerHeight;s.style.setProperty("--tx",`${((this.tmpVec.x*.5+.5)*r).toFixed(1)}px`),s.style.setProperty("--ty",`${((-this.tmpVec.y*.5+.5)*o).toFixed(1)}px`),n.appendChild(s),setTimeout(()=>s.remove(),1050)}}class Mn{constructor(t,e,n){O(this,"mesh");O(this,"indexById",new Map);O(this,"freeList",[]);this.geometry=t,this.maxInstances=n,this.mesh=new Yn(t,e,n),this.mesh.instanceMatrix.setUsage(yn),this.mesh.count=0,this.mesh.frustumCulled=!1,this.mesh.castShadow=!0,this.mesh.receiveShadow=!0}get instanceCount(){return this.mesh.count}upsert(t,e,n,s=1){let r=this.indexById.get(t);if(r===void 0){if(r=this.freeList.length?this.freeList.pop():this.mesh.count,r>=this.maxInstances)throw new Error("InstancedManager overflow");this.indexById.set(t,r),this.mesh.count=Math.max(this.mesh.count,r+1)}const o=this.mesh.instanceMatrix.array,a=r*16;return o[a+0]=s,o[a+1]=0,o[a+2]=0,o[a+3]=0,o[a+4]=0,o[a+5]=s,o[a+6]=0,o[a+7]=0,o[a+8]=0,o[a+9]=0,o[a+10]=s,o[a+11]=0,o[a+12]=e.x,o[a+13]=e.y,o[a+14]=e.z??0,o[a+15]=1,this.mesh.instanceMatrix.needsUpdate=!0,this.mesh.setColorAt(r,n),this.mesh.instanceColor&&(this.mesh.instanceColor.needsUpdate=!0),r}place(t,e,n,s){let r=this.indexById.get(t);if(r===void 0){if(r=this.freeList.length?this.freeList.pop():this.mesh.count,r>=this.maxInstances)throw new Error("InstancedManager overflow");this.indexById.set(t,r),this.mesh.count=Math.max(this.mesh.count,r+1)}const o=this.mesh.instanceMatrix.array,a=r*16,c=n.elements;for(let l=0;l<16;l++)o[a+l]=c[l];return this.mesh.instanceMatrix.needsUpdate=!0,this.mesh.setColorAt(r,s),this.mesh.instanceColor&&(this.mesh.instanceColor.needsUpdate=!0),r}remove(t){const e=this.indexById.get(t);if(e===void 0)return;this.indexById.delete(t),this.freeList.push(e);const n=this.mesh.instanceMatrix.array,s=e*16;n[s+0]=0,n[s+1]=0,n[s+2]=0,n[s+4]=0,n[s+5]=0,n[s+6]=0,n[s+8]=0,n[s+9]=0,n[s+10]=0,this.mesh.instanceMatrix.needsUpdate=!0}syncActive(t){for(const e of this.indexById.keys())t.has(e)||this.remove(e)}clear(){this.indexById.clear(),this.freeList=[],this.mesh.count=0,this.mesh.instanceMatrix.needsUpdate=!0}dispose(){this.geometry.dispose(),this.mesh.material.dispose(),this.mesh.dispose()}}function Sx(i=.35){return new en(i,0)}function bx(i=.5){return new pe(.012,.03,i,5)}function ho(i,t){const e=i.toNonIndexed(),n=e.attributes.position.count,s=new Float32Array(n*3),r=new k(t);for(let o=0;o<n;o++)s[o*3+0]=r.r,s[o*3+1]=r.g,s[o*3+2]=r.b;return e.setAttribute("color",new Pe(s,3)),e}function Ex(){const i=new di(.13,10,8),t=new nn(.128,.018,5,12);t.rotateX(Math.PI/2);const e=new pe(.018,.026,.09,5);e.translate(0,.16,0);const n=new di(.032,6,4);return n.translate(0,.215,0),ue([ho(i,2829877),ho(t,4867128),ho(e,9080728),ho(n,16754240)],!1)}function Tx(i=.6,t=5){let e=777;const n=()=>((e=e*16807%2147483647)-1)/2147483646,s=[];for(let u=0;u<=t;u++){const f=u/t,g=u===0||u===t?0:(n()-.5)*.14,_=u===0||u===t?0:(n()-.5)*.14;s.push(new L(g,-i/2+f*i,_))}const r=new L(0,1,0),o=[],a=new L,c=new L,l=new wn,h=new L(1,1,1),d=new re;for(let u=0;u<t;u++){c.subVectors(s[u+1],s[u]);const f=c.length();c.normalize();const g=u===t-1?.012:.02,_=new pe(g,g*1.2,f,4);l.setFromUnitVectors(r,c),a.addVectors(s[u],s[u+1]).multiplyScalar(.5),d.compose(a,l,h),_.applyMatrix4(d),o.push(_)}return ue(o,!1)}const ce=Math.PI,an=ce*2,Co=i=>Math.min(1,Math.max(0,i)),Tu=new Map,ts=i=>{let t=Tu.get(i);return t||(t=new k(i),Tu.set(i,t)),t};function V(i,t,e=.08){const n=typeof t=="number"?(s=>()=>s)(ts(t)):t;return vt(i,n,e)}function kn(i,t,e=1.8){const n=ts(t).clone().multiplyScalar(e);return vt(i,()=>n,0)}const Ax=ts(5800012);function Ue(i,t=.7,e=8357263,n=12107206){const s=ts(e),r=ts(n),o=new k;return(a,c,l)=>{o.lerpColors(s,r,Co(c/i)),o.multiplyScalar(.92+Ge(a*5,c*5,l*5)*.16);const h=(Co(1-c/.2)*.55+(Ge(a*3,c*4,l*3)>.9?.25:0))*t;return o.lerp(Ax,Co(h)*.7),o}}function Za(i,t,e,n){const s=ts(e),r=ts(n),o=new k;return(a,c)=>o.lerpColors(s,r,Co((c-i)/(t-i)))}const $=(i,t=0,e=0,n=0)=>(i.translate(t,e,n),i),Gt=(i,t,e,n=8,s=1)=>new pe(i,t,e,n,s),Wt=(i,t,e)=>new Zt(i,t,e),Fe=(i,t=8,e=6)=>new di(i,t,e),Ke=(i,t,e=5)=>new Ie(i,t,e),Yi=(i,t=1,e=1,n=1)=>{const s=new bn(i);return s.scale(t,e,n),s};function dr(i,t,e,n=0,s=0,r=0,o=0,a=0,c=6){const l=new pe(i*.8,i,t,c);l.translate(0,t/2,0);const h=new Ie(i*.8,e,c);h.translate(0,t+e/2,0);const d=ue([l,h],!1);return d.rotateZ(n),d.rotateY(s),d.translate(r,o,a),d}const Cn=(i,t,e=14)=>{const n=new nn(i,t,5,e);return n.rotateX(ce/2),n};function mr(i,t,e,n=0,s=8){const r=Gt(t,i,e,s);return r.rotateX(ce/2-n),r}const Cx=i=>[0,Math.sin(i),Math.cos(i)];function Ys(i,t,e,n){const s=Cx(e);return $(i,t[0]+s[0]*n,t[1]+s[1]*n,t[2]+s[2]*n)}const ji=(i,t,e,n,s,r,o)=>Ys(mr(i,t,e,n,s),r,n,o),uf=(i,t,e,n,s,r=12)=>{const o=new nn(i,t,5,r);return o.rotateX(-e),Ys(o,n,e,s)},df=(i,t,e,n)=>{const s=new ui(i,10);return s.rotateX(-t),Ys(s,e,t,n)},et={iron:3817290,ironLt:5988976,ironDk:2303533,wood:7031342,wood2:9069112,bronze:11564090,bronzeLt:13142346,brass:14263882,blue:3895254,red:12071482,redDk:8134439,sandLo:11770472,sandHi:14271374,sandBag:13482378,hoop:4867128,ice:13627135,iceMid:8308978,iceDeep:3901142,snow:15989247,gold:16764766,goldLo:13210158,plat:15330805,platDim:11186880,core:16771504},ss=()=>({base:[],turret:[],barrel:[],lit:[]}),ff=i=>i.length?ue(i,!1):null;function Rx(){const i=ss(),t=.06,e=[0,.76,0];i.base.push(V($(Gt(.52,.54,.08,8),0,.04),Ue(.7,1),.1)),i.base.push(V($(Gt(.47,.5,.08,8),0,.12),Ue(.7,1),.1)),i.base.push(V($(Gt(.4,.46,.34,8,5),0,.33),Ue(.6,.8),.11)),i.base.push(V($(Gt(.47,.41,.07,8),0,.535),12107206,.08)),i.base.push(V($(Gt(.44,.44,.04,8),0,.585),7041145,.06));for(let r=0;r<8;r++){const o=r/8*an+ce/8,a=Wt(.15,.12,.09);a.rotateY(o),a.translate(Math.sin(o)*.435,.665,Math.cos(o)*.435),i.base.push(V(a,Ue(.9,.2),.1))}i.base.push(V($(Wt(.15,.17,.05),0,.27,.408),460811,0));for(const r of[-1,1])i.base.push(V($(Wt(.04,.19,.06),r*.095,.27,.41),12107206,.06));i.base.push(V($(Wt(.22,.04,.06),0,.375,.41),12107206,.06));for(const[r,o]of[[-.36,-.28],[-.25,-.28],[-.305,-.37]])i.base.push(V($(Fe(.055),r,.055,o),et.iron,.08));i.base.push(V($(Fe(.055),-.305,.13,-.31),et.iron,.08)),i.base.push(V($(Gt(.06,.06,.14,8),.3,.07,-.36),et.wood,.1));for(const r of[.04,.1])i.base.push(V($(Gt(.064,.064,.02,8),.3,r,-.36),et.iron,.05));i.turret.push(V($(Gt(.3,.32,.04,10),0,.625),et.iron,.06));for(const r of[-1,1]){i.turret.push(V($(Wt(.06,.16,.52),r*.13,.725,-.02),et.wood,.1));const o=Gt(.1,.1,.045,8);o.rotateZ(ce/2),i.turret.push(V($(o,r*.25,.69,-.08),et.wood2,.1)),i.turret.push(V($(Fe(.03),r*.275,.69,-.08),et.iron,.05)),i.turret.push(V($(Fe(.03),r*.17,.76,.05),et.brass,.05));for(const[a,c]of[[.74,-.18],[.7,.1]])i.turret.push(V($(Fe(.015,6,4),r*.165,a,c),et.brass,0))}i.turret.push(V($(Wt(.32,.05,.06),0,.7,-.2),et.wood2,.1));const n=Gt(.022,.022,.52,6);n.rotateZ(ce/2),i.turret.push(V($(n,0,.69,-.08),et.iron,.05));const s=Wt(.04,.04,.3);s.rotateX(.5),i.turret.push(V($(s,0,.68,-.34),et.wood,.1)),i.turret.push(V($(Gt(.01,.01,.4,4),-.2,.9,-.2),et.wood,0)),i.turret.push(V($(Wt(.18,.11,.01),-.11,1,-.2),et.blue,.1)),i.turret.push(V($(Wt(.18,.025,.012),-.11,.958,-.2),15791359,0)),i.barrel.push(V(ji(.125,.082,.66,t,10,e,.2),et.bronze,.07)),i.barrel.push(V(Ys(Fe(.135,10,8),e,t,-.1),9263660,.07)),i.barrel.push(V(ji(.04,.04,.1,t,6,e,-.2),et.bronze,.07)),i.barrel.push(V(Ys(Fe(.055,8,6),e,t,-.29),et.bronze,.07));for(const[r,o]of[[-.02,.143],[.17,.123],[.33,.108]])i.barrel.push(V(uf(o,.02,t,e,r),et.brass,.05));i.barrel.push(V(ji(.092,.115,.1,t,10,e,.54),et.bronzeLt,.06)),i.barrel.push(V(df(.07,t,e,.592),1382172,0));for(const r of[-1,1])i.lit.push(kn($(Fe(.03,6,4),r*.13,.82,-.2),4891647,1.8));return i}function Px(){const i=ss(),t=[0,.98,0];i.base.push(V($(Gt(.36,.4,.08,6),0,.04),Ue(.7,1),.1)),i.base.push(V($(Gt(.3,.34,.08,6),0,.12),Ue(.7,1),.1));for(let a=0;a<3;a++){const c=a/3*an+ce/6,l=Wt(.05,.3,.14);l.rotateX(.3),l.rotateY(ce/2-c),l.translate(Math.cos(c)*.2,.31,Math.sin(c)*.2),i.base.push(V(l,Ue(.6,.5),.1))}i.base.push(V($(Gt(.15,.21,.58,6,4),0,.45),Ue(.8,.6),.11)),i.base.push(V($(Gt(.225,.225,.035,6),0,.22),4936028,.06)),i.base.push(V($(Gt(.165,.165,.035,6),0,.68),4936028,.06));for(let a=0;a<3;a++){const c=ce/6+a*(ce*2/3),l=Wt(.05,.12,.02);l.rotateY(c),l.translate(Math.sin(c)*.158,.45,Math.cos(c)*.158),i.base.push(V(l,et.redDk,.05))}i.base.push(V($(Gt(.27,.2,.06,6),0,.75),Ue(.9,.2),.08));for(let a=0;a<6;a++){const c=a/6*an;i.base.push(V($(Ke(.03,.17,4),Math.sin(c)*.23,.865,Math.cos(c)*.23),Ue(1,.1,10133674,13620186),.08))}i.turret.push(V($(Gt(.06,.08,.14,6),0,.85),et.iron,.06));for(const a of[-1,1])i.turret.push(V($(Wt(.03,.2,.07),a*.14,.93,0),et.ironLt,.06));const e=new nn(.18,.02,5,16);e.rotateY(ce/2),i.turret.push(V($(e,0,.98,0),et.brass,.06));for(let a=0;a<6;a++){const c=a/6*an,l=Ke(.018,.1,4);l.rotateX(c),l.translate(0,.98+Math.cos(c)*.22,Math.sin(c)*.22),i.turret.push(V(l,et.brass,.06))}const n=Gt(.095,.105,.1,8);n.rotateX(ce/2),i.turret.push(V($(n,0,.98,-.1),et.ironDk,.06));const s=Gt(.085,.095,.1,8);s.rotateX(ce/2),i.turret.push(V($(s,0,.98,.1),et.bronze,.06)),i.turret.push(V($(Wt(.05,.055,.2),0,1.12,.03),et.iron,.06));for(const a of[-1,1]){const c=Wt(.02,.12,.22);c.rotateZ(-a*.3),i.turret.push(V($(c,a*.13,.98,-.1),et.red,.08))}i.turret.push(V($(Fe(.07),0,.98,-.2),et.iron,.06));const r=Ke(.012,.26,4);r.rotateX(-.35),i.turret.push(V($(r,0,1.12,-.17),4870496,0)),i.barrel.push(V(ji(.042,.03,.9,0,8,t,.58),5264991,.05)),i.barrel.push(V(ji(.058,.058,.1,0,8,t,.99),et.ironDk,.06));for(const a of[.3,.5,.7])i.barrel.push(V($(new nn(.046,.009,4,10),0,.98,a),et.brass,.05));i.barrel.push(V($(Wt(.15,.012,.07),0,.98,.99),et.ironDk,0)),i.barrel.push(V($(Wt(.012,.15,.07),0,.98,.99),et.ironDk,0)),i.lit.push(kn($(new en(.08,1),0,.98,0),16726597,2));const o=Gt(.02,.02,.02,8);return o.rotateX(ce/2),i.lit.push(kn($(o,0,1.12,.14),7327999,1.8)),i}function Ix(){const i=ss(),t=.8,e=[0,.88,-.02],n=Ue(.7,.4,et.sandLo,et.sandHi);i.base.push(V($(Gt(.55,.57,.08,12),0,.04),n,.06)),i.base.push(V($(Gt(.5,.54,.08,12),0,.12),n,.06)),i.base.push(V($(Gt(.44,.5,.3,12,6),0,.31),Ue(.6,.3,et.sandLo,et.sandHi),.07));for(const r of[.24,.38])i.base.push(V($(Gt(.488,.488,.018,12),0,r),et.hoop,.04));i.base.push(V($(Gt(.5,.45,.07,12),0,.5),14931110,.05)),i.base.push(V($(Gt(.45,.45,.04,12),0,.555),8022600,.05));for(let r=0;r<12;r++){const o=r/12*an+ce/12,a=Wt(.14,.13,.08);a.rotateY(o),a.translate(Math.sin(o)*.465,.64,Math.cos(o)*.465),i.base.push(V(a,Ue(.8,.1,et.sandLo,14931110),.07))}i.base.push(V($(Wt(.17,.2,.05),0,.25,.47),460811,0));for(const r of[-1,1])i.base.push(V($(Wt(.045,.22,.07),r*.105,.25,.475),14931110,.05));i.base.push(V($(Wt(.26,.045,.07),0,.365,.475),14931110,.05)),i.base.push(V($(Wt(.36,.06,.14),0,.03,.62),n,.06)),i.base.push(V($(Wt(.3,.06,.12),0,.09,.56),n,.06)),i.base.push(V($(Gt(.008,.008,.3,4),-.34,.8,.3),et.wood,0)),i.base.push(V($(Wt(.012,.1,.16),-.34,.9,.23),et.red,.08)),i.turret.push(V($(Gt(.26,.3,.05,12),0,.625),et.iron,.06));for(const r of[-1,1]){const o=Wt(.05,.28,.05);o.rotateZ(r*.25),i.turret.push(V($(o,r*.16,.78,0),et.wood,.1)),i.turret.push(V($(Wt(.05,.05,.14),r*.2,.9,-.02),et.wood2,.1))}i.turret.push(V($(Wt(.4,.05,.07),0,.88,-.02),et.iron,.06));for(const[r,o,a]of[[-.12,.73,-.3],[.06,.73,-.32],[-.03,.835,-.27]])i.turret.push(V($(Fe(.08,8,6),r,o,a),et.ironDk,.08)),i.turret.push(V($(Cn(.082,.01,10),r,o,a),et.brass,.05)),i.turret.push(V($(Ke(.012,.06,4),r,o+.095,a),et.wood2,0));const s=Gt(.012,.012,.55,4);s.rotateX(ce/2-.4),i.turret.push(V($(s,.22,.74,-.1),et.wood,.06)),i.barrel.push(V(ji(.19,.13,.46,t,10,e,.18),et.hoop,.07)),i.barrel.push(V(Ys(Fe(.17,10,8),e,t,-.05),3617066,.07));for(const[r,o]of[[0,.2],[.2,.17],[.36,.15]])i.barrel.push(V(uf(o+.006,.02,t,e,r,12),et.brass,.05));i.barrel.push(V(ji(.135,.17,.1,t,10,e,.46),6969914,.06)),i.barrel.push(V(df(.12,t,e,.515),1382172,0));for(const[r,o,a]of[[-.12,.73,-.3],[.06,.73,-.32],[-.03,.835,-.27]])i.lit.push(kn($(Fe(.022,6,4),r,o+.13,a),16747050,2.2));for(const r of[-1,1])i.lit.push(kn($(Fe(.03,6,4),r*.2,.96,-.02),16757575,1.8));return i}function Lx(){const i=ss();i.base.push(V($(Gt(.44,.48,.08,6),0,.04),Ue(.6,.2,8226966,11450822),.1)),i.base.push(V($(Gt(.38,.44,.1,6),0,.13),Ue(.6,.1,9213861,12766424),.1)),i.base.push(V($(Gt(.36,.37,.04,6),0,.2),et.snow,.05));for(let n=0;n<6;n++){const s=n/6*an+.25,r=Fe(.09,6,4);r.scale(1.3,.6,1),r.translate(Math.sin(s)*.3,.225,Math.cos(s)*.3),i.base.push(V(r,et.snow,.05))}for(let n=0;n<12;n++){const s=n/12*an,r=Ke(.026,.1+Ge(n,1,2)*.08,4);r.rotateX(ce),r.translate(Math.sin(s)*.405,.1,Math.cos(s)*.405),i.base.push(V(r,Za(0,.2,et.iceMid,et.snow),.08))}for(let n=0;n<6;n++){const s=n/6*an;i.base.push(V(dr(.035,.07+Ge(n,5,1)*.06,.09,.25,s+ce,Math.sin(s)*.33,.22,Math.cos(s)*.33),Za(.2,.45,et.iceDeep,et.ice),.12))}i.base.push(V($(Gt(.12,.17,.16,6),0,.28),Ue(.5,0,6121592,8885156),.1)),i.base.push(V($(Gt(.175,.175,.025,6),0,.25),et.iceDeep,.05));const t=Za(.3,1.2,et.iceDeep,et.ice);i.turret.push(V(dr(.13,.5,.3,0,.3,0,.4,0),t,.12));for(const n of[-1,1])i.turret.push(V(dr(.085,.3,.2,-n*.38,.5*n,n*.14,.36,.03*n),t,.12));for(let n=0;n<4;n++){const s=n/4*an+.5;i.turret.push(V(dr(.06,.16+n%2*.08,.14,.55,s,Math.sin(s)*.12,.34,Math.cos(s)*.12),t,.12))}i.turret.push(V(dr(.07,.22,.16,.2,2.2,.03,.42,-.1),t,.12)),i.lit.push(kn($(Yi(.045,1,1.9,1),0,1.19),10479871,2));const e=new nn(.27,.014,5,24);e.rotateX(ce/2-.3),i.lit.push(kn($(e,0,.78),8378623,1.6));for(let n=0;n<3;n++){const s=n/3*an;i.lit.push(kn($(Yi(.05,1,1.7,1),Math.sin(s)*.36,.78+(n-1)*.07,Math.cos(s)*.36),12579583,1.8))}return i}function Dx(){const i=ss();i.base.push(V($(Gt(.5,.54,.07,8),0,.035),Ue(.6,.9),.1)),i.base.push(V($(Gt(.44,.5,.09,8),0,.115),Ue(.6,.7),.1)),i.base.push(V($(Gt(.4,.42,.05,8),0,.185),13616294,.06));for(let e=0;e<9;e++){const n=ce*.25+e/8*ce*1.5,s=Math.sin(n)*.36,r=Math.cos(n)*.36,o=.5+Ge(e,2,7)*.1;i.base.push(V($(Gt(.045,.055,o,5),s,.21+o/2,r),et.wood,.12)),i.base.push(V($(Ke(.045,.09,5),s,.21+o+.045,r),et.wood2,.08))}for(const e of[.34,.52]){const n=new nn(.36,.02,4,14,ce*1.5);n.rotateX(ce/2),n.rotateY(ce*.75),i.base.push(V($(n,0,e,0),et.wood2,.1))}for(const e of[-1,1])for(const[n,s,r]of[[0,0,0],[e*.11,0,.05],[e*.05,.09,-.02]]){const o=Fe(.07,6,5);o.scale(1.3,.75,1),i.base.push(V($(o,e*.3+n,.25+s,.3+r),et.sandBag,.09))}i.base.push(V($(Wt(.05,.3,.05),-.2,.36,.12),et.wood,.08));const t=Gt(.14,.14,.035,10);t.rotateX(ce/2),i.base.push(V($(t,-.2,.42,.16),et.blue,.1)),i.base.push(V($(Fe(.045,6,5),-.2,.42,.185),et.ironLt,.05));for(const e of[-.03,.03]){const n=Gt(.012,.012,.62,4);n.rotateX(.12),i.base.push(V($(n,.22,.5,.1+e),et.wood2,.06)),i.base.push(V($(Ke(.025,.08,4),.22,.82,.075+e),et.ironLt,.05))}return i.base.push(V($(Gt(.012,.012,.62,4),.05,.72,-.3),et.wood,0)),i.base.push(V($(Wt(.2,.14,.012),.16,.86,-.3),et.blue,.1)),i.base.push(V($(Wt(.2,.028,.014),.16,.8,-.3),15791359,0)),i.base.push(V($(Ke(.03,.07,4),.05,1.06,-.3),et.ironLt,0)),i.base.push(V($(Gt(.014,.018,.44,4),-.3,.42,.28),et.wood,0)),i.base.push(V($(Wt(.07,.09,.07),-.3,.68,.28),et.ironDk,.05)),i.lit.push(kn($(Fe(.045,6,5),-.3,.66,.28),16757575,2)),i}function Ux(){const i=ss(),t=Ue(.7,.4,et.sandLo,et.sandHi);i.base.push(V($(Gt(.52,.56,.08,10),0,.04),t,.06)),i.base.push(V($(Gt(.46,.52,.26,10,4),0,.21),Ue(.6,.3,et.sandLo,et.sandHi),.07));for(const s of[.16,.3])i.base.push(V($(Gt(.505,.505,.016,10),0,s),et.hoop,.04));i.base.push(V($(Gt(.5,.46,.06,10),0,.37),14931110,.05)),i.base.push(V($(Gt(.46,.46,.035,10),0,.415),8022600,.05));for(let s=0;s<10;s++){const r=s/10*an+ce/10,o=Wt(.13,.12,.075);o.rotateY(r),o.translate(Math.sin(r)*.42,.49,Math.cos(r)*.42),i.base.push(V(o,Ue(.8,.1,et.sandLo,14931110),.07))}i.base.push(V($(Wt(.16,.19,.05),0,.2,.45),460811,0));for(const s of[-1,1])i.base.push(V($(Wt(.04,.21,.06),s*.1,.2,.455),14931110,.05));i.base.push(V($(Wt(.24,.04,.06),0,.31,.455),14931110,.05));for(const[s,r]of[[-.62,-.1],[-.34,-.1],[-.62,.22],[-.34,.22]])i.base.push(V($(Gt(.02,.025,.42,4),s,.21,r),et.wood,.08));const e=Wt(.42,.035,.48);e.rotateX(-.18),i.base.push(V($(e,-.48,.46,.06),et.wood2,.1));for(let s=0;s<5;s++){const r=s/5*an,o=Gt(.025,.025,.16,4);o.rotateZ(ce/2),o.rotateY(r),i.base.push(V($(o,-.48+Math.cos(r)*.07,.035,.06+Math.sin(r)*.07),et.wood,.1))}i.lit.push(kn($(Fe(.07,6,5),-.48,.07,.06),16734751,2.4)),i.lit.push(kn($(Yi(.045,1,1.6,1),-.48,.14,.06),16757575,1.8)),i.base.push(V($(Gt(.01,.01,.42,4),.3,.62,.24),et.wood,0)),i.base.push(V($(Wt(.18,.12,.012),.4,.72,.24),et.red,.1)),i.base.push(V($(Wt(.18,.024,.014),.4,.67,.24),1709072,0)),i.base.push(V($(Wt(.05,.26,.05),.52,.13,-.18),et.wood,.08));for(const s of[-.05,.02]){const r=Gt(.011,.011,.56,4);r.rotateX(-.2),i.base.push(V($(r,.55,.3,-.18+s),et.wood2,.06)),i.base.push(V($(Ke(.022,.07,4),.55,.58,-.235+s),et.ironLt,.05))}const n=Wt(.2,.13,.14);return i.base.push(V($(n,.42,.065,.3),et.wood,.1)),i.base.push(V($(Wt(.21,.03,.15),.42,.14,.3),et.wood2,.08)),i.base.push(V($(Wt(.03,.05,.02),.42,.1,.375),et.brass,0)),i}const Au=new Map;function Nx(i){let t=Au.get(i);return t||(t=i==="cannon"?Rx():i==="sniper"?Px():i==="bomber"?Ix():i==="frost"?Lx():i==="guardPost"?Dx():i==="outpost"?Ux():ss(),!t.base.length&&!t.turret.length&&t.base.push(V($(Wt(.65,.65,.65),0,.325),16777215,0)),Au.set(i,t)),t}function ja(i,t){return ff(Nx(i)[t])}const Fx={cannon:{lift:.06,recoilBack:.14,spin:!1},sniper:{lift:0,recoilBack:.1,spin:!1},bomber:{lift:.8,recoilBack:.12,spin:!1},frost:{lift:0,recoilBack:0,spin:!0}};function Cu(i,t,e,n,s,r,o){for(let a=0;a<t;a++){const c=a/t*an+.3;i.push(V($(Ke(s,r,4),Math.cos(c)*e,n,Math.sin(c)*e),o,.06))}}function Ru(i,t){if(t<=0)return null;const e=[];switch(i){case"cannon":if(t===1){e.push(V($(Cn(.32,.03,20),0,.65),et.gold,.08));for(const n of[-1,1]){const s=Wt(.08,.13,.22);s.rotateZ(-n*.3),e.push(V($(s,n*.19,.78,-.02),et.goldLo,.1)),e.push(V($(Fe(.042),n*.2,.76,.05),et.gold,.05))}e.push(V($(Wt(.2,.012,.012),-.11,1.04,-.2),et.gold,0))}else{for(const n of[-1,1]){const s=mr(.055,.04,.46,.05,6);s.translate(n*.22,.83,.28),e.push(V(s,et.plat,.05)),e.push(V($(Fe(.06,6,5),n*.22,.83,.05),et.platDim,.05))}Cu(e,3,.1,.96,.03,.16,et.plat),e.push(V($(Ke(.04,.22,4),0,1.04,0),et.core,0)),e.push(V($(Cn(.33,.03,20),0,.65),et.plat,.06))}break;case"sniper":if(t===1){e.push(V($(Gt(.27,.27,.03,6),0,.735),et.gold,.06));for(const s of[-1,1]){const r=Ke(.013,.32,4);r.rotateZ(-s*.16),e.push(V($(r,s*.08,1.24,-.12),et.goldLo,0))}const n=mr(.062,.062,.04,0,8);e.push(V($(n,0,.98,.9),et.gold,0))}else{for(const s of[-1,1]){const r=mr(.028,.022,.55,0,6);r.translate(s*.1,1.03,.5),e.push(V(r,et.plat,.04))}const n=new nn(.26,.016,5,24);n.rotateX(ce/2-.35),e.push(V($(n,0,1.12,0),et.plat,0)),e.push(V($(Ke(.035,.2,4),0,1.3,0),et.core,0)),e.push(V($(Gt(.28,.28,.03,6),0,.735),et.plat,.06))}break;case"bomber":if(t===1){e.push(V($(Cn(.47,.035,22),0,.605),et.gold,.08));for(const n of[-1,1]){const s=Wt(.14,.12,.2);s.rotateY(n*.3),e.push(V($(s,n*.34,.71,-.05),et.goldLo,.1));const r=Wt(.155,.03,.215);r.rotateY(n*.3),e.push(V($(r,n*.34,.785,-.05),et.gold,0))}}else{for(const n of[-1,1]){const s=mr(.095,.075,.34,.8,8);s.translate(n*.22,.88,.1),e.push(V(s,et.plat,.05))}Cu(e,4,.12,1,.028,.16,et.plat),e.push(V($(Ke(.036,.22,4),0,1.04,-.1),et.core,0)),e.push(V($(Cn(.48,.035,22),0,.605),et.plat,.06))}break;case"frost":if(t===1){for(let n=0;n<3;n++){const s=n/3*an+.5;e.push(V($(Yi(.055,1,1.7,1),Math.cos(s)*.34,.98,Math.sin(s)*.34),et.gold,0))}e.push(V($(Cn(.31,.026,14),0,.2),et.goldLo,.08))}else{e.push(V($(Yi(.09,1,1.9,1),0,1.42),et.core,0));const n=new nn(.15,.016,5,18);n.rotateX(ce/2+.4),e.push(V($(n,0,1.3),et.plat,0)),e.push(V($(Cn(.31,.028,14),0,.2),et.platDim,.08));for(let s=0;s<4;s++){const r=s/4*an;e.push(V($(Yi(.045,1,1.8,1),Math.cos(r)*.26,1.02,Math.sin(r)*.26),et.plat,0))}}break;case"guardPost":if(t===1){e.push(V($(Cn(.42,.03,18),0,.21),et.gold,.08));for(let n=0;n<9;n++){const s=ce*.25+n/8*ce*1.5;e.push(V($(Ke(.032,.07,4),Math.sin(s)*.36,.75,Math.cos(s)*.36),et.goldLo,0))}e.push(V($(Wt(.2,.02,.014),.16,.93,-.3),et.gold,0))}else{e.push(V($(Cn(.42,.032,18),0,.21),et.plat,.06));for(let n=0;n<5;n++){const s=ce*.3+n/4*ce*1.4;e.push(V($(Ke(.03,.14,4),Math.sin(s)*.36,.78,Math.cos(s)*.36),et.plat,0))}for(const n of[-1,1])e.push(V($(Gt(.008,.008,.3,4),n*.14,.86,.05),et.plat,0)),e.push(V($(Wt(.12,.08,.01),n*.2,.94,.05),n>0?et.plat:et.blue,.08));e.push(V($(Cn(.2,.014,12),0,.235),et.core,0))}break;case"outpost":if(t===1){e.push(V($(Cn(.46,.032,20),0,.44),et.gold,.08));for(const n of[-1,1])e.push(V($(Wt(.13,.09,.012),n*.36,.62,.3),et.goldLo,.08));e.push(V($(Wt(.21,.026,.15),.42,.155,.3),et.gold,0))}else{for(let n=0;n<4;n++){const s=n/4*an+ce/4;e.push(V($(Ke(.03,.15,4),Math.sin(s)*.42,.6,Math.cos(s)*.42),et.plat,0))}e.push(V($(Wt(.18,.12,.012),.4,.72,.24),et.plat,.08)),e.push(V($(Cn(.46,.034,20),0,.44),et.plat,.06)),e.push(V($(Yi(.05,1,1.6,1),-.48,.2,.06),et.core,0))}break;default:return null}return ff(e)}const Bx={cannon:[0,.8,.62],sniper:[0,.98,1.07],bomber:[0,1.24,.33],frost:[0,.78,0]},Ox=new re,Pu=new wn,Iu=new En,Lu=new L,Ka=new L;function Me(i,t=[0,0,0],e=1,n=[0,0,0]){return Iu.set(n[0],n[1],n[2]),Pu.setFromEuler(Iu),typeof e=="number"?Ka.set(e,e,e):Ka.set(e[0],e[1],e[2]),Lu.set(t[0],t[1],t[2]),i.applyMatrix4(Ox.compose(Lu,Pu,Ka)),i}function xe(i,t){const e=i.index?i.toNonIndexed():i;e.getAttribute("uv")&&e.deleteAttribute("uv");const n=e.getAttribute("position"),s=n.count,r=new Float32Array(s*3),o=new Float32Array(s*4);for(let a=0;a<s;a++){r[a*3]=t.color.r,r[a*3+1]=t.color.g,r[a*3+2]=t.color.b;let c=0;if(typeof t.sway=="number")c=t.sway;else if(t.sway){const l=(n.getY(a)-t.sway[0])/(t.sway[1]-t.sway[0]);c=Math.min(1,Math.max(0,l))}o[a*4]=t.swing??0,o[a*4+1]=c,o[a*4+2]=t.glow??0,o[a*4+3]=t.orbit??0}return e.setAttribute("color",new Pe(r,3)),e.setAttribute("aRig",new Pe(o,4)),e}const Pn=(i,t=10,e=8)=>new di(i,t,e),es=(i,t,e=5)=>new Ie(i,t,e),zx=(i,t,e,n=6)=>new pe(i,t,e,n),Ai=i=>new k(i),li=(i,t)=>i.clone().multiplyScalar(t),br=(i,t,e)=>i.clone().lerp(t,e),Vo=Ai(15260864),Er=Ai(16777215),kx=Ai(1315354),Hx=Ai(7041144);function Gx(i,t,e,n,s,r,o,a=0,c=0){for(const l of[-1,1])i.push(xe(Me(Pn(s,8,6),[l*t,e,n],[1,1,.8]),{color:r,sway:c,glow:a*.3})),i.push(xe(Me(Pn(s*.55,6,5),[l*t*1.05,e,n+s*.62]),{color:o,sway:c,glow:a}))}function Vx(i){const t=[],e=[.1,.65];t.push(xe(Me(Pn(.3,10,8),[0,.32,0],[1,.95,1]),{color:i,sway:e})),t.push(xe(Me(Pn(.2,8,6),[0,.25,.15],[1,1,.55]),{color:br(i,Er,.4),sway:e}));for(const n of[-1,1])t.push(xe(Me(Pn(.09,6,5),[n*.14,.06,.05],[1,.6,1.4]),{color:li(i,.55),swing:n})),t.push(xe(Me(es(.05,.17),[n*.16,.64,-.02],1,[0,0,-n*.4]),{color:Vo,sway:e}));return Gx(t,.1,.43,.23,.075,Er,kx,.2,e),t.push(xe(Me(new Zt(.3,.035,.05),[0,.52,.25],1,[.35,0,0]),{color:li(i,.5),sway:e})),ue(t,!1)}function Wx(i){const t=[],e=[.1,.5];t.push(xe(Me(Pn(.2,10,8),[0,.27,0],[.85,.8,1.5]),{color:i,sway:e})),t.push(xe(Me(new nn(.19,.022,5,12),[0,.27,.04],[.88,.84,1]),{color:li(i,.5),sway:e})),t.push(xe(Me(es(.07,.34),[0,.27,-.4],1,[-Math.PI/2,0,0]),{color:li(i,.75),sway:3}));for(const s of[-.08,.08])t.push(xe(Me(es(.045,.16,4),[0,.45,s],1,[-.5,0,0]),{color:br(i,Er,.35),sway:e}));for(const s of[-1,1])t.push(xe(Me(Pn(.06,6,5),[s*.08,.34,.33],[1,.55,.8]),{color:Ai(16726830),glow:1,sway:e}));const n=[[-1,.15,1],[1,.15,-1],[-1,-.14,-1],[1,-.14,1]];for(const[s,r,o]of n)t.push(xe(Me(Pn(.055,6,5),[s*.12,.07,r],[1,1.5,1]),{color:li(i,.55),swing:o}));return ue(t,!1)}function Xx(i){const t=[],e=[.2,.8];t.push(xe(Me(Pn(.36,10,7),[0,.3,0],[1.1,.65,1.15]),{color:li(i,.9),sway:e}));const n=new di(.4,10,6,0,Math.PI*2,0,Math.PI/2);t.push(xe(Me(n,[0,.33,-.02],[1.05,.9,1.1]),{color:li(i,.55),sway:e})),t.push(xe(Me(new nn(.4,.04,5,16),[0,.33,-.02],[1.05,1.1,1],[Math.PI/2,0,0]),{color:Hx,sway:e}));const s=[[0,.7,.02],[-.19,.6,-.1],[.19,.6,-.1],[-.2,.56,.16],[.2,.56,.16]];for(const o of s)t.push(xe(Me(es(.06,.2,5),o),{color:Vo,sway:e}));t.push(xe(Me(Pn(.17,8,6),[0,.28,.4],[1,.9,1]),{color:br(i,Er,.2),sway:e}));for(const o of[-1,1])t.push(xe(Me(Pn(.04,5,4),[o*.08,.34,.54]),{color:Ai(16762938),glow:1,sway:e})),t.push(xe(Me(es(.03,.14,4),[o*.07,.2,.55],1,[Math.PI/2,0,o*.3]),{color:Vo,sway:e}));return[-.22,0,.22].forEach((o,a)=>{for(const c of[-1,1]){const l=(a%2===0?1:-1)*c;t.push(xe(Me(zx(.055,.07,.16),[c*.31,.09,o]),{color:li(i,.4),swing:l}))}}),ue(t,!1)}const pf=[{n:3,radius:.8,y:.75,orbit:1,off:0},{n:3,radius:.65,y:1.3,orbit:-1.4,off:.6}];function Yx(i){const t=[],e=br(i,Ai(16743423),.6),n=[.3,1.6];t.push(xe(Me(new bn(.46,0),[0,.95,0],[1,1.45,1]),{color:i,sway:n,glow:.12})),t.push(xe(Me(new en(.2,0),[0,1.62,.02]),{color:br(i,Er,.15),sway:n})),t.push(xe(Me(new bn(.1,0),[0,1.02,.28],[1,1.3,.8]),{color:e,glow:1.2,sway:n}));for(const s of[-1,1])t.push(xe(Me(Pn(.045,6,5),[s*.08,1.64,.2]),{color:Ai(16769354),glow:1.3,sway:n}));for(let s=0;s<5;s++){const r=s/5*Math.PI*2+.3,o=Math.cos(r)*.16,a=Math.sin(r)*.16;t.push(xe(Me(es(.045,.22,4),[o,1.8,a],1,[a*2.2,0,-o*2.2]),{color:Vo,glow:.25,sway:n}))}for(const s of[-1,1])t.push(xe(Me(es(.1,.46,5),[s*.55,1.2,0],1,[0,0,-s*(Math.PI/2-.55)]),{color:li(i,.7),sway:n}));for(const s of pf)for(let r=0;r<s.n;r++){const o=r/s.n*Math.PI*2+s.off;t.push(xe(Me(new bn(.1,0),[Math.cos(o)*s.radius,s.y,Math.sin(o)*s.radius],[.6,1.5,.6]),{color:e,glow:.8,orbit:s.orbit}))}return ue(t,!1)}const Wo={grunt:{build:Vx,height:.72,anim:[.04,.08,.05,0],stride:6,idle:1.5,glow:1,y:0},runner:{build:Wx,height:.52,anim:[.03,.1,.04,0],stride:4.5,idle:1.5,glow:1,y:0},tank:{build:Xx,height:.8,anim:[.025,.06,.02,0],stride:6,idle:1,glow:1,y:0},boss:{build:Yx,height:2.05,anim:[.12,0,.03,1],stride:0,idle:2,glow:1.2,y:.12,cap:24,shards:pf}};Wo.blob=Wo.grunt;const qx=`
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
`,$x=`
#include <beginnormal_vertex>
if (aRig.w != 0.0) objectNormal.xz = orbitRot(aRig.w, aPhase) * objectNormal.xz;
`,Zx=`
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
`,jx=`
varying float vGlow;
varying float vPh;
uniform float uGlow;
`,Kx=`
#include <emissivemap_fragment>
totalEmissiveRadiance += diffuseColor.rgb * vGlow * uGlow * (0.8 + 0.25 * sin(vPh * 1.7));
`;function Jx(i){const t=new Jt({vertexColors:!0,roughness:.55,metalness:.05}),e={value:new ve(...i.anim)},n={value:i.glow};return t.onBeforeCompile=s=>{s.uniforms.uAnim=e,s.uniforms.uGlow=n,s.vertexShader=s.vertexShader.replace("#include <common>",`#include <common>
`+qx).replace("#include <beginnormal_vertex>",$x).replace("#include <begin_vertex>",Zx),s.fragmentShader=s.fragmentShader.replace("#include <common>",`#include <common>
`+jx).replace("#include <emissivemap_fragment>",Kx)},t.customProgramCacheKey=()=>"enemyfleet-v1",t}class Qx{constructor(t,e,n,s){O(this,"mesh");O(this,"recipe");O(this,"indexById",new Map);O(this,"freeList",[]);O(this,"phaseAttr");O(this,"lastX");O(this,"lastZ");O(this,"yaw");O(this,"speed");O(this,"hasYaw");O(this,"capacity");O(this,"glowMesh");O(this,"glowPer",0);O(this,"glowColor",new k);this.defId=t;const r=n.cap??s;this.capacity=r,this.recipe=n;const o=n.build(new k(e.color[0],e.color[1],e.color[2]));this.phaseAttr=new zn(new Float32Array(r),1),this.phaseAttr.setUsage(yn),o.setAttribute("aPhase",this.phaseAttr);const a=Jx(n);this.mesh=new Yn(o,a,r),this.mesh.instanceMatrix.setUsage(yn);const c=new Float32Array(r*3).fill(1);if(this.mesh.instanceColor=new zn(c,3),this.mesh.instanceColor.setUsage(yn),this.mesh.count=0,this.mesh.frustumCulled=!1,this.mesh.castShadow=!0,this.mesh.receiveShadow=!1,this.lastX=new Float32Array(r),this.lastZ=new Float32Array(r),this.yaw=new Float32Array(r),this.speed=new Float32Array(r),this.hasYaw=new Uint8Array(r),n.shards){let l=0;for(const g of n.shards)l+=g.n;this.glowPer=l+1,this.glowColor.setRGB(e.color[0],e.color[1],e.color[2]).lerp(new k(16743423),.6);const h=new mn(2,2);h.rotateX(-Math.PI/2);const d=new Ce({map:cf(),transparent:!0,depthWrite:!1,blending:Ze,fog:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),u=r*this.glowPer,f=new Yn(h,d,u);f.instanceMatrix.setUsage(yn),f.instanceColor=new zn(new Float32Array(u*3),3),f.instanceColor.setUsage(yn),f.count=0,f.frustumCulled=!1,f.castShadow=!1,f.receiveShadow=!1,f.renderOrder=3,this.glowMesh=f}}writeGlow(t,e,n,s,r){const o=this.glowMesh,a=this.recipe.shards;if(!o||!a)return;const c=this.glowPer,l=o.instanceMatrix.array,h=o.instanceColor.array,d=Math.cos(s),u=Math.sin(s),f=this.glowColor;let g=0;const _=(m,M,y,v)=>{const x=t*c+g++,w=x*16;l[w]=y,l[w+1]=0,l[w+2]=0,l[w+3]=0,l[w+4]=0,l[w+5]=1,l[w+6]=0,l[w+7]=0,l[w+8]=0,l[w+9]=0,l[w+10]=y,l[w+11]=0,l[w+12]=m,l[w+13]=.05,l[w+14]=M,l[w+15]=1,h[x*3]=f.r*v,h[x*3+1]=f.g*v,h[x*3+2]=f.b*v},p=.85+.15*Math.sin(r*1.3);_(e,n,1.15*p,.55);for(const m of a){const M=m.orbit*r*.45,y=Math.cos(M),v=Math.sin(M),x=1-Math.min(1,Math.max(0,(m.y-.75)/.8))*.45;for(let w=0;w<m.n;w++){const E=w/m.n*Math.PI*2+m.off,T=Math.cos(E)*m.radius,S=Math.sin(E)*m.radius,b=y*T+v*S,C=-v*T+y*S,D=e+d*b+u*C,N=n-u*b+d*C,B=.85+.15*Math.sin(r*2.1+g*1.7);_(D,N,.42*x*B,.95*x)}}o.count=Math.max(o.count,(t+1)*c),o.instanceMatrix.needsUpdate=!0,o.instanceColor.needsUpdate=!0}get ids(){return this.indexById.keys()}has(t){return this.indexById.has(t)}upsert(t,e,n,s,r,o,a){let c=this.indexById.get(t);if(c===void 0){if(c=this.freeList.length?this.freeList.pop():this.mesh.count,c>=this.capacity)return!1;this.indexById.set(t,c),this.mesh.count=Math.max(this.mesh.count,c+1),this.lastX[c]=e,this.lastZ[c]=n,this.yaw[c]=0,this.hasYaw[c]=0,this.speed[c]=1,this.phaseAttr.array[c]=t*.6180339887%1*Math.PI*2}const l=e-this.lastX[c],h=n-this.lastZ[c];this.lastX[c]=e,this.lastZ[c]=n;const d=Math.sqrt(l*l+h*h);if(d>1e-5&&s>1e-4){const w=Math.atan2(l,h);if(!this.hasYaw[c])this.yaw[c]=w,this.hasYaw[c]=1;else{let E=w-this.yaw[c];E=Math.atan2(Math.sin(E),Math.cos(E)),this.yaw[c]+=E*Math.min(1,s*12)}}if(s>1e-4){const w=Math.min(1.5,d/s/Math.max(.01,r));this.speed[c]+=(w-this.speed[c])*Math.min(1,s*8)}const u=this.recipe,f=this.speed[c];this.phaseAttr.array[c]+=d*u.stride+s*u.idle*(.4+.6*Math.min(1,f)),this.phaseAttr.needsUpdate=!0;const g=this.yaw[c],_=Math.cos(g),p=Math.sin(g),m=1+.12*a,M=1-.18*a,y=this.mesh.instanceMatrix.array,v=c*16;y[v]=_*m,y[v+1]=0,y[v+2]=-p*m,y[v+3]=0,y[v+4]=0,y[v+5]=M,y[v+6]=0,y[v+7]=0,y[v+8]=p*m,y[v+9]=0,y[v+10]=_*m,y[v+11]=0,y[v+12]=e,y[v+13]=u.y,y[v+14]=n,y[v+15]=1,this.mesh.instanceMatrix.needsUpdate=!0,this.glowMesh&&this.writeGlow(c,e,n,g,this.phaseAttr.array[c]);const x=this.mesh.instanceColor.array;return x[c*3]=o.r,x[c*3+1]=o.g,x[c*3+2]=o.b,this.mesh.instanceColor.needsUpdate=!0,!0}remove(t){const e=this.indexById.get(t);if(e===void 0)return;this.indexById.delete(t),this.freeList.push(e);const n=this.mesh.instanceMatrix.array,s=e*16;if(n[s]=0,n[s+1]=0,n[s+2]=0,n[s+4]=0,n[s+5]=0,n[s+6]=0,n[s+8]=0,n[s+9]=0,n[s+10]=0,this.mesh.instanceMatrix.needsUpdate=!0,this.glowMesh){const r=this.glowMesh,o=r.instanceMatrix.array;for(let a=0;a<this.glowPer;a++){const c=(e*this.glowPer+a)*16;o[c]=0,o[c+5]=0,o[c+10]=0}r.instanceMatrix.needsUpdate=!0}}clear(){this.indexById.clear(),this.freeList.length=0,this.mesh.count=0,this.mesh.instanceMatrix.needsUpdate=!0,this.glowMesh&&(this.glowMesh.count=0)}dispose(){this.mesh.geometry.dispose(),this.mesh.material.dispose(),this.mesh.dispose(),this.glowMesh&&(this.glowMesh.geometry.dispose(),this.glowMesh.material.dispose(),this.glowMesh.dispose())}}class ty{constructor(t,e=1024){O(this,"meshes",[]);O(this,"batches",new Map);O(this,"idToBatch",new Map);O(this,"dt",0);for(const n of Object.values(t)){const s=Wo[n.meshRecipe]??Wo.grunt,r=new Qx(n.id,n,s,e);this.batches.set(n.id,r),this.meshes.push(r.mesh),r.glowMesh&&this.meshes.push(r.glowMesh)}}update(t){this.dt=t}setShadows(t){for(const e of this.batches.values())e.mesh.castShadow=t}hpBarY(t){const e=this.batches.get(t);return(e?e.recipe.height+e.recipe.y:.7)+.12}upsert(t,e,n,s,r,o=0){const a=this.batches.get(e.id);a&&a.upsert(t,n,s,this.dt,e.speed,r,o)&&this.idToBatch.set(t,a)}syncActive(t){for(const[e,n]of this.idToBatch)t.has(e)||(n.remove(e),this.idToBatch.delete(e))}clear(){for(const t of this.batches.values())t.clear();this.idToBatch.clear()}dispose(){for(const t of this.batches.values())t.dispose();this.batches.clear(),this.idToBatch.clear(),this.meshes.length=0}}const ey=new re,Du=new wn,Uu=new En,Nu=new L,Ja=new L;function Te(i,t=[0,0,0],e=1,n=[0,0,0]){return Uu.set(n[0],n[1],n[2]),Du.setFromEuler(Uu),typeof e=="number"?Ja.set(e,e,e):Ja.set(e[0],e[1],e[2]),Nu.set(t[0],t[1],t[2]),i.applyMatrix4(ey.compose(Nu,Du,Ja)),i}function Ae(i,t,e=0){const n=i.index?i.toNonIndexed():i;n.getAttribute("uv")&&n.deleteAttribute("uv");const r=n.getAttribute("position").count,o=new Float32Array(r*3),a=new Float32Array(r);for(let c=0;c<r;c++)o[c*3]=t.r,o[c*3+1]=t.g,o[c*3+2]=t.b,a[c]=e;return n.setAttribute("color",new Pe(o,3)),n.setAttribute("aGlow",new Pe(a,1)),n}const gr=(i,t=8,e=6)=>new di(i,t,e),ni=(i,t,e,n=6)=>new pe(i,t,e,n),qi=(i,t,e)=>new Zt(i,t,e),mf=(i,t,e=5)=>new Ie(i,t,e),ns=i=>new k(i),Ps=(i,t)=>i.clone().multiplyScalar(t),ny=ns(14262374),Is=ns(7041144),gf=ns(3817290),Qa=ns(6046503);function iy(i){const t=[],e=Ps(i,.95);for(const s of[-1,1])t.push(Ae(Te(qi(.09,.07,.14),[s*.07,.035,.02]),Qa)),t.push(Ae(Te(ni(.045,.05,.16),[s*.07,.14,0]),Ps(i,.5)));t.push(Ae(Te(ni(.13,.16,.3,7),[0,.36,0]),e)),t.push(Ae(Te(ni(.165,.165,.045,7),[0,.24,0]),Qa)),t.push(Ae(Te(qi(.07,.24,.02),[0,.36,.15]),Ps(i,.6)));for(const s of[-1,1])t.push(Ae(Te(gr(.07,6,5),[s*.16,.5,0],[1.2,.8,1]),Is));t.push(Ae(Te(gr(.095,8,6),[0,.6,0]),ny)),t.push(Ae(Te(gr(.105,8,6),[0,.63,0],[1,.75,1]),Is)),t.push(Ae(Te(qi(.11,.025,.03),[0,.6,.085]),ns(8308991),1.4));const n=ni(.16,.16,.03,10);return n.rotateX(Math.PI/2),t.push(Ae(Te(n,[-.19,.38,.1]),Ps(i,.75))),t.push(Ae(Te(gr(.045,6,5),[-.19,.38,.125]),Is)),t.push(Ae(Te(new nn(.16,.016,4,12),[-.19,.38,.1]),gf)),t.push(Ae(Te(ni(.013,.013,.72,4),[.19,.42,.04],1,[.12,0,0]),Qa)),t.push(Ae(Te(mf(.03,.1,4),[.19,.8,.085]),Is)),ue(t,!1)}function sy(i){const t=[],e=Ps(i,.4);for(const n of[-1,1])t.push(Ae(Te(qi(.08,.06,.13),[n*.06,.03,.02]),gf)),t.push(Ae(Te(ni(.04,.045,.18),[n*.06,.14,0]),e));t.push(Ae(Te(ni(.1,.13,.32,7),[0,.38,0],[.9,1,.75]),e)),t.push(Ae(Te(ni(.125,.13,.035,7),[0,.3,0]),Ps(i,.65))),t.push(Ae(Te(new nn(.095,.032,5,10),[0,.55,0],[1,.7,1],[Math.PI/2,0,0]),i)),t.push(Ae(Te(qi(.05,.14,.02),[.05,.47,-.09],1,[.25,0,.1]),i)),t.push(Ae(Te(gr(.085,8,6),[0,.64,0]),ns(2762032))),t.push(Ae(Te(qi(.1,.02,.025),[0,.645,.075]),ns(16726830),1.5));for(const n of[-1,1]){t.push(Ae(Te(ni(.03,.035,.16),[n*.15,.42,.03],1,[.3,0,-n*.5]),e));const s=qi(.02,.24,.008);t.push(Ae(Te(s,[n*.21,.42,.14],1,[-.9,0,-n*.35]),Is)),t.push(Ae(Te(mf(.018,.05,4),[n*.235,.5,.185],1,[-.9,0,-n*.35]),Is))}return ue(t,!1)}const Fu={guardNpc:{build:iy,height:.82,bob:.02,swing:.16,idle:2.2,glow:1.1},raiderNpc:{build:sy,height:.76,bob:.025,swing:.2,idle:2.6,glow:1.1}},ry=`
attribute vec4 aState;
attribute float aGlow;
uniform float uBob;
uniform float uSwing;
varying float vGlow;
`,oy=`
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
`,ay=`
varying float vGlow;
uniform float uGlow;
`,cy=`
#include <emissivemap_fragment>
totalEmissiveRadiance += diffuseColor.rgb * vGlow * uGlow;
`;function ly(i){const t=new Jt({vertexColors:!0,roughness:.55,metalness:.08}),e={value:i.bob},n={value:i.swing},s={value:i.glow};return t.onBeforeCompile=r=>{r.uniforms.uBob=e,r.uniforms.uSwing=n,r.uniforms.uGlow=s,r.vertexShader=r.vertexShader.replace("#include <common>",`#include <common>
`+ry).replace("#include <begin_vertex>",oy),r.fragmentShader=r.fragmentShader.replace("#include <common>",`#include <common>
`+ay).replace("#include <emissivemap_fragment>",cy)},t.customProgramCacheKey=()=>"allyfleet-v1",t}const hy=.45,uy=.2,dy=.3;class fy{constructor(t,e,n,s){O(this,"mesh");O(this,"recipe");O(this,"indexById",new Map);O(this,"freeList",[]);O(this,"stateAttr");O(this,"phase");O(this,"swing");O(this,"die");O(this,"spawn");O(this,"dyingById",new Map);O(this,"dyingSlots",[]);O(this,"yaw");O(this,"lastX");O(this,"lastZ");O(this,"capacity");this.recipe=n,this.capacity=s;const r=n.build(new k(e.color[0],e.color[1],e.color[2]));this.stateAttr=new zn(new Float32Array(s*4),4),this.stateAttr.setUsage(yn),r.setAttribute("aState",this.stateAttr);const o=ly(n);this.mesh=new Yn(r,o,s),this.mesh.instanceMatrix.setUsage(yn),this.mesh.instanceColor=new zn(new Float32Array(s*3).fill(1),3),this.mesh.instanceColor.setUsage(yn),this.mesh.count=0,this.mesh.frustumCulled=!1,this.mesh.castShadow=!0,this.mesh.receiveShadow=!1,this.phase=new Float32Array(s),this.swing=new Float32Array(s),this.die=new Float32Array(s),this.spawn=new Float32Array(s),this.yaw=new Float32Array(s),this.lastX=new Float32Array(s),this.lastZ=new Float32Array(s)}hpBarY(){return this.recipe.height+.1}writeMatrix(t,e,n){const s=this.yaw[t],r=Math.cos(s),o=Math.sin(s),a=this.mesh.instanceMatrix.array,c=t*16;a[c]=r,a[c+1]=0,a[c+2]=-o,a[c+3]=0,a[c+4]=0,a[c+5]=1,a[c+6]=0,a[c+7]=0,a[c+8]=o,a[c+9]=0,a[c+10]=r,a[c+11]=0,a[c+12]=e,a[c+13]=0,a[c+14]=n,a[c+15]=1,this.mesh.instanceMatrix.needsUpdate=!0}writeState(t){const e=this.stateAttr.array;e[t*4]=this.phase[t],e[t*4+1]=this.swing[t],e[t*4+2]=this.die[t],e[t*4+3]=this.spawn[t],this.stateAttr.needsUpdate=!0}writeColor(t,e,n,s){const r=this.mesh.instanceColor.array;r[t*3]=e,r[t*3+1]=n,r[t*3+2]=s,this.mesh.instanceColor.needsUpdate=!0}upsert(t,e,n,s,r,o,a){let c=this.indexById.get(t);if(c===void 0){const f=this.dyingById.get(t);if(f!==void 0)c=f,this.dyingById.delete(t),this.dyingSlots=this.dyingSlots.filter(g=>g!==c),this.die[c]=0;else{if(c=this.freeList.length?this.freeList.pop():this.mesh.count,c>=this.capacity)return;this.indexById.set(t,c),this.mesh.count=Math.max(this.mesh.count,c+1),this.phase[c]=t*.6180339887%1*Math.PI*2}this.spawn[c]=.001,this.yaw[c]=Math.atan2(s,r),this.lastX[c]=e,this.lastZ[c]=n}const l=this.lastX[c]+(e-this.lastX[c])*Math.min(1,o*14),h=this.lastZ[c]+(n-this.lastZ[c])*Math.min(1,o*14);this.lastX[c]=e,this.lastZ[c]=n;let u=Math.atan2(s,r)-this.yaw[c];u=Math.atan2(Math.sin(u),Math.cos(u)),this.yaw[c]+=u*Math.min(1,o*10),this.phase[c]+=o*this.recipe.idle,this.swing[c]=Math.max(0,this.swing[c]-o/dy),this.spawn[c]=Math.min(1,this.spawn[c]+o/uy),this.writeMatrix(c,l,h),this.writeState(c),this.writeColor(c,a.r,a.g,a.b)}attack(t){const e=this.indexById.get(t);e!==void 0&&(this.swing[e]=1,this.writeState(e))}markDead(t){const e=this.indexById.get(t);e!==void 0&&(this.indexById.delete(t),this.dyingById.set(t,e),this.dyingSlots.push(e),this.die[e]=.001,this.writeState(e))}update(t){for(let e=this.dyingSlots.length-1;e>=0;e--){const n=this.dyingSlots[e];this.die[n]=Math.min(1,this.die[n]+t/hy),this.writeState(n);const s=.5-this.die[n]*.25;if(this.writeColor(n,s,s,s*1.05),this.die[n]>=1){this.dyingSlots.splice(e,1);for(const[a,c]of this.dyingById)c===n&&this.dyingById.delete(a);const r=this.mesh.instanceMatrix.array,o=n*16;r[o]=0,r[o+1]=0,r[o+2]=0,r[o+4]=0,r[o+5]=0,r[o+6]=0,r[o+8]=0,r[o+9]=0,r[o+10]=0,this.mesh.instanceMatrix.needsUpdate=!0,this.freeList.push(n)}}}syncActive(t){for(const[e,n]of this.indexById)if(!t.has(e)){this.indexById.delete(e),this.freeList.push(n);const s=this.mesh.instanceMatrix.array,r=n*16;s[r]=0,s[r+1]=0,s[r+2]=0,s[r+4]=0,s[r+5]=0,s[r+6]=0,s[r+8]=0,s[r+9]=0,s[r+10]=0,this.mesh.instanceMatrix.needsUpdate=!0}}clear(){this.indexById.clear(),this.dyingById.clear(),this.dyingSlots.length=0,this.freeList.length=0,this.mesh.count=0,this.mesh.instanceMatrix.needsUpdate=!0}}class py{constructor(t,e=64){O(this,"meshes",[]);O(this,"batches",new Map);O(this,"idToBatch",new Map);for(const n of Object.values(t)){const s=Fu[n.meshRecipe]??Fu.guardNpc,r=new fy(n.id,n,s,e);this.batches.set(n.id,r),this.meshes.push(r.mesh)}}hpBarY(t){const e=this.batches.get(t);return e?e.hpBarY():.8}upsert(t,e,n,s,r,o,a,c){const l=this.batches.get(e);l&&(l.upsert(t,n,s,r,o,a,c),this.idToBatch.set(t,l))}attack(t){const e=this.idToBatch.get(t);e==null||e.attack(t)}markDead(t){const e=this.idToBatch.get(t);e&&(e.markDead(t),this.idToBatch.delete(t))}update(t){for(const e of this.batches.values())e.update(t)}syncActive(t){for(const[e,n]of this.idToBatch)t.has(e)||n.syncActive(t);for(const[e]of this.idToBatch)t.has(e)||this.idToBatch.delete(e)}clear(){for(const t of this.batches.values())t.clear();this.idToBatch.clear()}}function my(i,t){const{world:e}=i,{Position:n,Enemy:s,Projectile:r,Tower:o,Movable:a,Dead:c,Status:l,Health:h,Velocity:d,Building:u,Npc:f}=i.comps,g=[];for(const y of e.query(s,a,n)){if(y.has(c))continue;const v=y.get(n),x=y.get(h),w=y.has(l)?y.get(l):null;g.push({id:y.id,defId:y.get(s).defId,x:v.x,z:v.z??v.y,hp:x.current,hpMax:x.max,status:w?{kind:w.kind,factor:w.factor}:null})}const _=[];for(const y of e.query(r,a,n)){const v=y.get(n),x=y.get(d),w=y.get(r);_.push({id:y.id,x:v.x,z:v.z??v.y,dx:x.dx,dy:x.dy,visual:w.visual,radius:w.radius})}const p=[];for(const y of e.query(o,n)){const v=y.get(o),x=y.get(n);let w=null,E=null;if(v.targetId!=null){const T=e.getEntity(v.targetId);if(T&&T.has(n)&&!T.has(c)){const S=T.get(n);w=S.x,E=S.z??S.y}}p.push({id:y.id,defId:v.defId,x:x.x,z:x.z??x.y,tier:v.tier,recoil:v.recoil,targetX:w,targetZ:E})}const m=[],M=[];for(const y of e.query(u,n)){if(y.has(c))continue;const v=y.get(u),x=y.get(n);let w=null,E=null,T=0,S=1;if(v.blockerTileIdx!=null){w=t.tileCenterX[v.blockerTileIdx],E=t.tileCenterY[v.blockerTileIdx];const B=w-x.x,Y=E-x.y,z=Math.hypot(B,Y);z>1e-4&&(T=B/z,S=Y/z)}else{const B=Math.floor(x.x),Y=Math.floor(x.y),z=[[B,Y-1],[B+1,Y],[B,Y+1],[B-1,Y]];for(const[P,F]of z){if(P<0||F<0||P>=t.map.width||F>=t.map.height||t.map.tiles[F*t.map.width+P]!==1)continue;const j=t.tileCenterX[F*t.map.width+P]-x.x,tt=t.tileCenterY[F*t.map.width+P]-x.y,pt=Math.hypot(j,tt);pt>1e-4&&(T=j/pt,S=tt/pt);break}}const b=Bs(v.defId,v.tier);let C=0,D=!1;const N=v.npcIds.length;for(let B=0;B<N;B++){const Y=e.getEntity(v.npcIds[B]);if(!Y||Y.has(c)||!Y.has(f))continue;const z=Y.get(f),P=Y.get(n),F=Y.get(h);C++,z.engaged>0&&(D=!0),M.push({id:Y.id,defId:z.defId,x:P.x,z:P.z??P.y,hp:F.current,hpMax:F.max,facingX:z.facingX,facingZ:z.facingY,attacking:z.attackTimer>b.attackCooldown-.15,slotIndex:B,slotCount:N,blockerX:w,blockerZ:E})}m.push({id:y.id,defId:v.defId,x:x.x,z:x.y??x.z,tier:v.tier,blockerX:w,blockerZ:E,facingX:T,facingZ:S,npcAlive:C,npcMax:Ci(v.defId,v.tier).garrisonSize,engagedAny:D})}return{generation:e.generation,enemies:g,projectiles:_,towers:p,buildings:m,npcs:M}}const Hi=class Hi{constructor(t,e,n,s,r){O(this,"fleet");O(this,"allyFleet");O(this,"buildings",new Map);O(this,"blockerDecals");O(this,"activeDecalIds",new Set);O(this,"activeBuildingIds",new Map);O(this,"activeNpcIds",new Set);O(this,"barIds",new Set);O(this,"hpBg");O(this,"hpFg");O(this,"projectiles");O(this,"bombs");O(this,"tracers");O(this,"frostBolts");O(this,"towers",new Map);O(this,"sharedTowerMaterial");O(this,"buildingBaseMats",new Map);O(this,"waveTime",{value:0});O(this,"frostMaterial");O(this,"tierGoldMaterial");O(this,"tierRadiantMaterial");O(this,"glowMaterial");O(this,"towerMetalMaterial");O(this,"towerLitMaterial");O(this,"tmpQuatId",new wn);O(this,"tmpColor",new k);O(this,"tmpMat4",new re);O(this,"tmpQuat",new wn);O(this,"tmpScale",new L);O(this,"tmpVec",new L);O(this,"tmpVec2",new L);O(this,"tmpVec3",new L);O(this,"UP_Y",new L(0,1,0));O(this,"hpStops",[[1,new k(3858015)],[.6,new k(16436245)],[.3,new k(16486972)],[0,new k(15680580)]]);O(this,"WHITE",new k(1,1,1));O(this,"EMPTY_IDS",new Set);O(this,"towerYaw",new Map);O(this,"towerHoldYaw",new Map);O(this,"towerIdleT",new Map);O(this,"activeTowerEnts",new Set);O(this,"activeEnemyIds",new Set);O(this,"activeProjIds",new Set);O(this,"activeTowerIds",new Map);O(this,"prevEnemyMeta",new Map);O(this,"prevEnemyHealth",new Map);O(this,"prevProjMeta",new Map);O(this,"enemyFlash",new Map);O(this,"prevNpcAttacking",new Map);O(this,"prevNpcHealth",new Map);O(this,"prevNpcMeta",new Map);O(this,"npcFlash",new Map);O(this,"npcSeen",new Set);O(this,"simTime",0);O(this,"lastGeneration",-1);this.camera=e,this.particles=n,this.sim=s,this.getCtx=r,this.fleet=new ty(Lo,1024),this.allyFleet=new py(Do,64);const o=new mn(1,1);o.translate(.5,0,0),this.hpFg=new Mn(o,new Ce({color:16777215}),2048),this.hpBg=new Mn(new mn(1,1),new Ce({color:725024,transparent:!0,opacity:.85}),2048);for(const h of[this.hpFg,this.hpBg])h.mesh.castShadow=!1,h.mesh.receiveShadow=!1;this.projectiles=new Mn(Sx(.09),new Jt({color:4869719,metalness:.85,roughness:.35}),1024),this.bombs=new Mn(Ex(),new Jt({vertexColors:!0,roughness:.5,metalness:.4}),1024),this.tracers=new Mn(bx(.65),new Jt({emissive:16731418,emissiveIntensity:2.2,color:16769202,blending:Ze,transparent:!0,depthWrite:!1}),512),this.tracers.mesh.frustumCulled=!1,this.tracers.mesh.castShadow=!1,this.frostBolts=new Mn(Tx(.6),new Ce({color:16777215,transparent:!0,opacity:.95,blending:Ze,depthWrite:!1}),512),this.frostBolts.mesh.frustumCulled=!1,this.frostBolts.mesh.castShadow=!1,this.sharedTowerMaterial=new Jt({vertexColors:!0,roughness:.6,metalness:.18,flatShading:!0,envMapIntensity:1.1,bumpMap:ko(128,22,2),bumpScale:.008}),this.frostMaterial=Fv(10147071),this.frostMaterial.vertexColors=!0,this.frostMaterial.flatShading=!0,this.tierGoldMaterial=new Jt({vertexColors:!0,metalness:.85,roughness:.32,flatShading:!0,envMapIntensity:1.4}),this.tierRadiantMaterial=new Jt({vertexColors:!0,metalness:.65,roughness:.28,flatShading:!0,envMapIntensity:1.2,emissive:16734751,emissiveIntensity:.45}),this.towerMetalMaterial=new Jt({vertexColors:!0,roughness:.38,metalness:.55,flatShading:!0,envMapIntensity:1.3}),this.towerLitMaterial=new Ce({vertexColors:!0});for(const h of["cannon","sniper","bomber","frost"]){for(const d of["base","turret","barrel","lit"]){const u=ja(h,d);if(!u)continue;const f=d==="turret"?h:`${h}|${d}`,g=d==="lit"?this.towerLitMaterial:d==="barrel"?this.towerMetalMaterial:d==="turret"&&h==="frost"?this.frostMaterial:this.sharedTowerMaterial,_=new Mn(u,g,256);d==="lit"&&(_.mesh.castShadow=!1,_.mesh.receiveShadow=!1),this.towers.set(f,_)}for(let d=1;d<=2;d++){const u=Ru(h,d);u&&this.towers.set(`${h}|${d}`,new Mn(u,d===1?this.tierGoldMaterial:this.tierRadiantMaterial,256))}}this.glowMaterial=new Ce({color:16777215,transparent:!0,opacity:.85,blending:Ze,depthWrite:!1}),this.towers.set("glow",new Mn(new en(.085,1),this.glowMaterial,256));const a=this.towers.get("glow");a.mesh.castShadow=!1,a.mesh.receiveShadow=!1;for(const h of Object.values($e)){const d=h.meshRecipe,u=h.id==="guard"?new L(.16,.86,-.3):new L(.4,.72,.24),f=this.sharedTowerMaterial.clone();f.onBeforeCompile=p=>{p.uniforms.uTime=this.waveTime,p.uniforms.uBanner={value:u},p.vertexShader=p.vertexShader.replace("#include <common>",`#include <common>
uniform float uTime;
uniform vec3 uBanner;`).replace("#include <begin_vertex>",`#include <begin_vertex>
            float bw = 1.0 - smoothstep(0.05, 0.3, distance(transformed, uBanner));
            float bph = uTime * 2.6 + transformed.y * 7.0 + instanceMatrix[3][0] * 1.7 + instanceMatrix[3][2] * 2.3;
            transformed.x += sin(bph) * 0.028 * bw;
            transformed.z += cos(bph * 0.83) * 0.02 * bw;`)},f.customProgramCacheKey=()=>`tdg-building-wave-${d}`,this.buildingBaseMats.set(d,f);const g=ja(d,"base");g&&this.buildings.set(`${d}|base`,new Mn(g,f,64));const _=ja(d,"lit");if(_){const p=new Mn(_,this.towerLitMaterial,64);p.mesh.castShadow=!1,p.mesh.receiveShadow=!1,this.buildings.set(`${d}|lit`,p)}for(let p=1;p<=2;p++){const m=Ru(d,p);m&&this.buildings.set(`${d}|${p}`,new Mn(m,p===1?this.tierGoldMaterial:this.tierRadiantMaterial,64))}}const c=new nn(.26,.028,4,18).toNonIndexed();c.rotateX(Math.PI/2);const l=new bn(.09);l.scale(1,.25,1),this.blockerDecals=new Mn(ue([c,l],!1),new Ce({color:16777215,transparent:!0,opacity:.9,blending:Ze,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),64),this.blockerDecals.mesh.castShadow=!1,this.blockerDecals.mesh.receiveShadow=!1,this.blockerDecals.mesh.renderOrder=2,t.add(...this.fleet.meshes,...this.allyFleet.meshes,this.hpBg.mesh,this.hpFg.mesh,this.projectiles.mesh,this.bombs.mesh,this.tracers.mesh,this.frostBolts.mesh,this.blockerDecals.mesh,...[...this.towers.values()].map(h=>h.mesh),...[...this.buildings.values()].map(h=>h.mesh))}hpColor(t){const e=this.hpStops;for(let n=0;n<e.length-1;n++){const s=e[n][0],r=e[n+1][0];if(t<=s&&t>=r){const o=s===r?0:(s-t)/(s-r);return this.tmpColor.copy(e[n][1]).lerp(e[n+1][1],o)}}return this.tmpColor.set(15680580)}turnToward(t,e,n){let s=e-t;return s=Math.atan2(Math.sin(s),Math.cos(s)),t+Math.max(-n,Math.min(n,s))}enemyColor(t,e){const n=new k(1,1,1);if(t.status){const r=t.status;if(r.kind==="slow")n.lerp(new k(.45,.85,1),Math.min(1,r.factor*.8));else if(r.kind==="burn"){const o=.5+.5*Math.sin(this.simTime*12+t.id);n.lerp(new k(1,.45,.15),.55*o)}}const s=this.enemyFlash.get(t.id)??0;return s>0&&n.lerp(new k(2,2,2),Math.min(1,s/.07)),n}renderBolt(t,e,n,s,r,o,a,c,l=!1){const h=this.tmpVec.set(s.dx,0,s.dy),d=h.length(),u=new L(n.x,r,n.z);let f=this.tmpQuat.identity(),g=.35;if(d>1e-4){h.normalize();const m=new L().crossVectors(this.UP_Y,h);m.lengthSq()>1e-6&&(m.normalize(),f=new wn().setFromAxisAngle(m,Math.acos(Math.max(-1,Math.min(1,this.UP_Y.dot(h)))))),g=Math.min(1,Math.max(.3,d*.06))}let _=1,p=1;if(l){const m=Math.sin(this.simTime*41+e*3.7)*.5+.5;_=.75+m*.5,p=.7+m*.6}this.tmpScale.set(_,g,_),this.tmpMat4.compose(u,f,this.tmpScale),t.place(e,u,this.tmpMat4,this.tmpColor.setRGB(o*p,a*p,c*p))}resetBookkeeping(){this.prevEnemyMeta.clear(),this.prevEnemyHealth.clear(),this.prevProjMeta.clear(),this.enemyFlash.clear(),this.towerYaw.clear(),this.towerHoldYaw.clear(),this.towerIdleT.clear(),this.activeTowerEnts.clear(),this.prevNpcAttacking.clear(),this.prevNpcHealth.clear(),this.prevNpcMeta.clear(),this.npcFlash.clear(),this.npcSeen.clear(),this.activeNpcIds.clear(),this.activeDecalIds.clear();for(const t of this.activeBuildingIds.values())t.clear();this.allyFleet.clear()}update(t,e){this.simTime=e;const n=my(this.sim,this.getCtx());n.generation!==this.lastGeneration&&(this.lastGeneration=n.generation,this.resetBookkeeping());for(const[s,r]of this.enemyFlash){const o=r-t;o<=0?this.enemyFlash.delete(s):this.enemyFlash.set(s,o)}this.syncEnemies(n,t),this.syncProjectiles(n),this.syncTowers(n,t),this.waveTime.value=this.simTime,this.syncBuildings(n),this.syncNpcs(n,t),this.barIds.clear();for(const s of this.activeEnemyIds)this.barIds.add(s);for(const s of this.activeNpcIds)this.barIds.add(s);this.hpBg.syncActive(this.barIds),this.hpFg.syncActive(this.barIds)}syncEnemies(t,e){var o;const n=this.camera.camera.quaternion,s=this.tmpVec2.set(1,0,0).applyQuaternion(n),r=this.tmpVec3.set(0,0,-1).applyQuaternion(n);this.fleet.update(e),this.activeEnemyIds.clear();for(const a of t.enemies){this.activeEnemyIds.add(a.id);const c=Lo[a.defId],l=a.hp,h=this.prevEnemyHealth.get(a.id);h!==void 0&&l<h&&this.enemyFlash.set(a.id,.07),this.prevEnemyMeta.set(a.id,{x:a.x,z:a.z,r:c.color[0],g:c.color[1],b:c.color[2]}),this.prevEnemyHealth.set(a.id,l),this.fleet.upsert(a.id,c,a.x,a.z,this.enemyColor(a,c),(this.enemyFlash.get(a.id)??0)/.07);const d=Math.max(0,Math.min(1,l/Math.max(1,a.hpMax)));this.tmpVec.set(a.x,this.fleet.hpBarY(c.id),a.z).addScaledVector(r,.015),this.tmpScale.set(.64,.15,1),this.tmpMat4.compose(this.tmpVec,n,this.tmpScale),this.hpBg.place(a.id,this.tmpVec,this.tmpMat4,this.WHITE),this.tmpVec.addScaledVector(r,-.015).addScaledVector(s,-.25),this.tmpScale.set(Math.max(1e-4,.5*d),.07,1),this.tmpMat4.compose(this.tmpVec,n,this.tmpScale),this.hpFg.place(a.id,this.tmpVec,this.tmpMat4,this.hpColor(d)),((o=a.status)==null?void 0:o.kind)==="slow"&&this.particles.frostAura(a.x,a.z,e)}this.fleet.syncActive(this.activeEnemyIds);for(const[a,c]of this.prevEnemyMeta)this.activeEnemyIds.has(a)||(this.particles.enemyDeath(c.x,c.z,c.r,c.g,c.b),this.prevEnemyMeta.delete(a),this.prevEnemyHealth.delete(a),this.enemyFlash.delete(a))}syncProjectiles(t){this.activeProjIds.clear();for(const e of t.projectiles){this.activeProjIds.add(e.id);const n=e.z;switch(this.prevProjMeta.set(e.id,{x:e.x,z:n,visual:e.visual,radius:e.radius}),e.visual){case"bomb":{const s=this.simTime*6+e.id;this.tmpQuat.setFromAxisAngle(this.UP_Y,s);const r=new wn().setFromAxisAngle(new L(0,0,1),Math.sin(s*.7)*.9);this.tmpQuat.premultiply(r),this.tmpScale.set(1,1,1),this.tmpVec.set(e.x,.5,n),this.tmpMat4.compose(this.tmpVec,this.tmpQuat,this.tmpScale),this.bombs.place(e.id,this.tmpVec,this.tmpMat4,this.WHITE);break}case"bullet":this.renderBolt(this.tracers,e.id,{x:e.x,z:n},{dx:e.dx,dy:e.dy},.55,1.8,.38,.14);break;case"frost":this.renderBolt(this.frostBolts,e.id,{x:e.x,z:n},{dx:e.dx,dy:e.dy},.55,.55,.85,1,!0);break;default:this.projectiles.upsert(e.id,{x:e.x,y:.45,z:n},this.WHITE);break}this.particles.projectile(e.visual,e.id,e.x,n)}this.projectiles.syncActive(this.activeProjIds),this.bombs.syncActive(this.activeProjIds),this.tracers.syncActive(this.activeProjIds),this.frostBolts.syncActive(this.activeProjIds),this.particles.syncProjectiles(this.activeProjIds);for(const[e,n]of this.prevProjMeta)this.activeProjIds.has(e)||(this.particles.impact(n.visual,n.x,n.z,n.radius),this.prevProjMeta.delete(e))}syncTowers(t,e){for(const n of this.activeTowerIds.values())n.clear();this.activeTowerEnts.clear();for(const n of t.towers){const s=je[n.defId],r=s.meshRecipe,o=this.towers.get(r);if(!o)continue;const a=Fx[r],c=T=>{let S=this.activeTowerIds.get(T);S||(S=new Set,this.activeTowerIds.set(T,S)),S.add(n.id)};c(r);const l=n.x,h=n.z,d=1+n.tier*.06,u=1+n.tier*.1;this.activeTowerEnts.add(n.id);let f,g=0;if(a!=null&&a.spin)f=this.simTime*.55+n.id%9*.7,g=.03+Math.sin(this.simTime*1.7+n.id%7)*.035+n.recoil*.04;else{let T=this.towerYaw.get(n.id);if(n.targetX!=null){const S=Math.atan2(n.targetX-l,n.targetZ-h);T===void 0&&(T=S),T=this.turnToward(T,S,Hi.TURN_RATE*e),this.towerHoldYaw.set(n.id,T),this.towerIdleT.set(n.id,0)}else{const S=(this.towerIdleT.get(n.id)??0)+e;this.towerIdleT.set(n.id,S);const b=this.towerHoldYaw.get(n.id)??0,C=Math.min(1,Math.max(0,(S-Hi.IDLE_HOLD)/.8)),D=b+Math.sin(this.simTime*1.25+n.id%10*.73)*.13*C;T=T===void 0?D:this.turnToward(T,D,Hi.TURN_RATE*e),this.towerHoldYaw.set(n.id,b)}f=T}this.towerYaw.set(n.id,f),this.tmpQuat.setFromAxisAngle(this.UP_Y,f),this.tmpQuatId.identity(),this.tmpVec.set(l,.02,h),this.tmpScale.set(d,d,d),this.tmpMat4.compose(this.tmpVec,this.tmpQuatId,this.tmpScale),this.tmpColor.setRGB(u,u,u);const _=this.towers.get(`${r}|base`);_&&(_.place(n.id,{x:l,y:.02,z:h},this.tmpMat4,this.tmpColor),c(`${r}|base`));const p=n.recoil*.03*d,m=l-Math.sin(f)*p,M=h-Math.cos(f)*p,y=.02+g;if(this.tmpVec.set(m,y,M),this.tmpMat4.compose(this.tmpVec,this.tmpQuat,this.tmpScale),o.place(n.id,{x:m,y,z:M},this.tmpMat4,this.tmpColor),n.tier>0){const T=`${r}|${n.tier}`,S=this.towers.get(T);S&&(S.place(n.id,{x:m,y,z:M},this.tmpMat4,this.WHITE),c(T))}const v=this.towers.get(`${r}|lit`);if(v){const T=(.8+.2*Math.sin(this.simTime*3.1+n.id%7))*(1+n.recoil*.9);this.tmpColor.setRGB(T,T,T),v.place(n.id,{x:m,y,z:M},this.tmpMat4,this.tmpColor),c(`${r}|lit`)}const x=this.towers.get(`${r}|barrel`);if(x&&a){const T=n.recoil*a.recoilBack*d;this.tmpVec2.set(0,-Math.sin(a.lift)*T,-Math.cos(a.lift)*T).applyQuaternion(this.tmpQuat),this.tmpVec.set(m+this.tmpVec2.x,y+this.tmpVec2.y,M+this.tmpVec2.z),this.tmpMat4.compose(this.tmpVec,this.tmpQuat,this.tmpScale),this.tmpColor.setRGB(u,u,u),x.place(n.id,{x:m,y,z:M},this.tmpMat4,this.tmpColor),c(`${r}|barrel`)}const w=Bx[r],E=this.towers.get("glow");if(w&&E){const T=.75+.25*Math.sin(this.simTime*3.1+n.id%7),S=1+n.recoil*1.6;this.tmpVec.set(w[0],w[1],w[2]).applyQuaternion(this.tmpQuat).multiplyScalar(d),this.tmpVec.x+=m,this.tmpVec.y+=y,this.tmpVec.z+=M;const b=T*(1+n.recoil*1.2);this.tmpScale.set(b,b,b),this.tmpMat4.compose(this.tmpVec,this.tmpQuat,this.tmpScale),this.tmpColor.setRGB(Math.min(2,s.color[0]*1.6*S),Math.min(2,s.color[1]*1.6*S),Math.min(2,s.color[2]*1.6*S)),E.place(n.id,{x:l,y:.02,z:h},this.tmpMat4,this.tmpColor),c("glow")}}for(const[n,s]of this.towers)s.syncActive(this.activeTowerIds.get(n)??this.EMPTY_IDS);for(const n of[...this.towerYaw.keys()])this.activeTowerEnts.has(n)||(this.towerYaw.delete(n),this.towerHoldYaw.delete(n),this.towerIdleT.delete(n))}syncBuildings(t){for(const e of this.activeBuildingIds.values())e.clear();this.activeDecalIds.clear();for(const e of t.buildings){const n=$e[e.defId],s=n.meshRecipe,r=1+e.tier*.06,o=1+e.tier*.1,a=d=>{let u=this.activeBuildingIds.get(d);u||(u=new Set,this.activeBuildingIds.set(d,u)),u.add(e.id)},c=Math.round(Math.atan2(e.facingX,e.facingZ)/(Math.PI/2))*(Math.PI/2);this.tmpQuat.setFromAxisAngle(this.UP_Y,c),this.tmpVec.set(e.x,.02,e.z),this.tmpScale.set(r,r,r),this.tmpMat4.compose(this.tmpVec,this.tmpQuat,this.tmpScale),this.tmpColor.setRGB(o,o,o);const l=this.buildings.get(`${s}|base`);if(l&&(l.place(e.id,{x:e.x,y:.02,z:e.z},this.tmpMat4,this.tmpColor),a(`${s}|base`)),e.tier>0){const d=this.buildings.get(`${s}|${e.tier}`);d&&(d.place(e.id,{x:e.x,y:.02,z:e.z},this.tmpMat4,this.WHITE),a(`${s}|${e.tier}`))}const h=this.buildings.get(`${s}|lit`);if(h){const d=this.simTime,u=.06*Math.sin(d*12.7+e.id*3.1)*Math.sin(d*7.9+e.id),f=Math.max(.55,.82+.12*Math.sin(d*3.1+e.id%7)+u);this.tmpColor.setRGB(f,f,f),h.place(e.id,{x:e.x,y:.02,z:e.z},this.tmpMat4,this.tmpColor),a(`${s}|lit`)}if(e.blockerX!=null&&e.blockerZ!=null){const u=e.engagedAny?1.4+.5*Math.sin(this.simTime*9+e.id):.55+.1*Math.sin(this.simTime*2+e.id);this.tmpQuat.identity(),this.tmpVec.set(e.blockerX,.05,e.blockerZ),this.tmpScale.set(1,1,1),this.tmpMat4.compose(this.tmpVec,this.tmpQuat,this.tmpScale),this.tmpColor.setRGB(Math.min(2,n.color[0]*u),Math.min(2,n.color[1]*u),Math.min(2,n.color[2]*u)),this.blockerDecals.place(e.id,{x:e.blockerX,y:.05,z:e.blockerZ},this.tmpMat4,this.tmpColor),this.activeDecalIds.add(e.id)}}for(const[e,n]of this.buildings)n.syncActive(this.activeBuildingIds.get(e)??this.EMPTY_IDS);this.blockerDecals.syncActive(this.activeDecalIds)}syncNpcs(t,e){this.allyFleet.update(e),this.activeNpcIds.clear();const n=this.camera.camera.quaternion,s=this.tmpVec2.set(1,0,0).applyQuaternion(n),r=this.tmpVec3.set(0,0,-1).applyQuaternion(n);for(const[o,a]of this.npcFlash){const c=a-e;c<=0?this.npcFlash.delete(o):this.npcFlash.set(o,c)}for(const o of t.npcs){this.activeNpcIds.add(o.id);const a=Do[o.defId],c=this.prevNpcAttacking.get(o.id)??!1;o.attacking&&!c&&this.allyFleet.attack(o.id),this.prevNpcAttacking.set(o.id,o.attacking);const l=this.prevNpcHealth.get(o.id);l!==void 0&&o.hp<l&&this.npcFlash.set(o.id,.07),this.prevNpcHealth.set(o.id,o.hp),this.prevNpcMeta.set(o.id,{x:o.x,z:o.z,r:a.color[0],g:a.color[1],b:a.color[2]});const h=this.npcFlash.get(o.id)??0,d=this.tmpColor.setRGB(1,1,1);h>0&&d.lerp(this.WHITE,Math.min(1,h/.07)*.8),this.allyFleet.upsert(o.id,o.defId,o.x,o.z,o.facingX,o.facingZ,e,d);const u=Math.max(0,Math.min(1,o.hp/Math.max(1,o.hpMax))),f=this.hpColor(u),g=a.color[0],_=a.color[1],p=a.color[2],m=this.allyFleet.hpBarY(o.defId);this.tmpVec.set(o.x,m,o.z).addScaledVector(r,.015),this.tmpScale.set(.5,.12,1),this.tmpMat4.compose(this.tmpVec,n,this.tmpScale),this.hpBg.place(o.id,this.tmpVec,this.tmpMat4,this.tmpColor.setRGB(g*.4,_*.4,p*.4)),this.tmpVec.addScaledVector(r,-.015).addScaledVector(s,-.2),this.tmpScale.set(Math.max(1e-4,.4*u),.06,1),this.tmpMat4.compose(this.tmpVec,n,this.tmpScale),this.hpFg.place(o.id,this.tmpVec,this.tmpMat4,this.tmpColor.setRGB(g,_,p).lerp(f,.25))}this.allyFleet.syncActive(this.activeNpcIds);for(const[o,a]of this.prevNpcMeta)this.activeNpcIds.has(o)||(this.allyFleet.markDead(o),this.particles.enemyDeath(a.x,a.z,a.r*.7,a.g*.7,a.b*.7,.6),this.prevNpcMeta.delete(o),this.prevNpcHealth.delete(o),this.prevNpcAttacking.delete(o),this.npcFlash.delete(o));for(const o of this.activeNpcIds)if(!this.npcSeen.has(o)){const a=t.npcs.find(c=>c.id===o);a&&(this.particles.burst(a.x,.4,a.z,1.6,.5,1.6,1.2,.45,10,.8),this.particles.ring(a.x,.06,a.z,.7,.45,1.4,1.1,.5))}this.npcSeen.clear();for(const o of this.activeNpcIds)this.npcSeen.add(o)}};O(Hi,"IDLE_HOLD",2.5),O(Hi,"TURN_RATE",9);let Jc=Hi;class gy{constructor(t){O(this,"scene");O(this,"sim");O(this,"ctx");O(this,"renderer");O(this,"pipeline");O(this,"threeScene");O(this,"camera");O(this,"particles");O(this,"mapId","");O(this,"bg",new k(of));O(this,"simTime",0);O(this,"lastFrame",0);O(this,"maxLives",20);O(this,"prevLives",20);O(this,"flameOut",!1);O(this,"placement");O(this,"selection");O(this,"entitySync");this.canvas=t,this.camera=new ox(this.canvas)}async start(t,e,n){this.sim=e,this.ctx=n,this.mapId=Fs[t]?t:n.map.id,this.renderer=Iv(this.canvas),this.threeScene=new Kd,this.threeScene.background=this.bg,this.threeScene.fog=rx(this.bg);const s=this.ctx.map;this.threeScene.add(sx(s.width/2,s.height/2)),Uv(this.renderer,this.threeScene,.35),this.pipeline=Lv(this.renderer,this.threeScene,this.camera.camera),this.scene=Mu(s),this.threeScene.add(this.scene.root),this.camera.focus(s.width/2,s.height/2),this.maxLives=Math.max(1,this.ctx.lives),this.prevLives=this.maxLives,this.flameOut=!1,this.particles=new xx,this.scene.attachFx(this.particles),this.threeScene.add(...this.particles.meshes),this.entitySync=new Jc(this.threeScene,this.camera,this.particles,this.sim,()=>this.ctx),this.placement=new yx(this.threeScene,this.camera,this.sim,()=>this.ctx),this.selection=new wx(this.camera,this.canvas,this.particles,this.sim),this.bindResize()}setContext(t){this.ctx=t}getMapId(){return this.mapId}loadMap(t,e){this.ctx=e;const n=e.map;this.mapId=n.id,this.scene&&(this.threeScene.remove(this.scene.root),this.scene.root.traverse(s=>{const r=s;r.geometry&&r.geometry.dispose();const o=r.material;Array.isArray(o)?o.forEach(a=>a.dispose()):o&&o.dispose()})),this.scene=Mu(n),this.threeScene.add(this.scene.root),this.scene.attachFx(this.particles),this.camera.focus(n.width/2,n.height/2),this.maxLives=Math.max(1,e.lives),this.prevLives=this.maxLives,this.flameOut=!1}setHover(t,e){this.placement.updateHover(t,e)}clearHover(){this.placement.clearHover()}setPlacement(t){this.placement.setBuildTarget(t)}clearPlacement(){this.placement.clearBuildMode()}setSelectedTile(t,e,n,s=!1){this.selection.setSelected(t,e,n,s)}clearSelected(){this.selection.clearSelected()}spawnLevelPop(t,e){this.selection.spawnLevelPop(t,e)}bindResize(){const t=()=>{var s;const e=this.canvas.clientWidth||window.innerWidth,n=this.canvas.clientHeight||window.innerHeight;e<=0||n<=0||(this.camera.resize(e,n),this.renderer.setSize(e,n,!1),(s=this.pipeline)==null||s.setSize(e,n))};t(),new ResizeObserver(t).observe(this.canvas),window.addEventListener("resize",t)}renderFrame(){var h,d,u,f;const t=performance.now();this.lastFrame===0&&(this.lastFrame=t);const e=Math.min(.05,(t-this.lastFrame)/1e3);this.lastFrame=t,this.simTime+=e,this.entitySync.update(e,this.simTime),this.particles.update(e,this.camera.camera),this.placement.update(this.selection.getSelected()),this.selection.updateFloatPanel();const n=this.ctx,s=Math.max(0,Math.min(1,n.lives/this.maxLives)),r=this.scene.shrine,o=(h=this.scene.base.parent)==null?void 0:h.position;n.lives<this.prevLives&&o&&this.particles.burst(o.x,.5,o.z,2.5,.4,.35,.33,.38,8),this.prevLives=n.lives;const a=s>0,c=.85+.15*Math.sin(this.simTime*13)+.06*Math.sin(this.simTime*29);for(const g of r.flames)g.visible=a;if(a){const g=.35+.65*s;r.flames[0].scale.set(g,g*c,g),r.flames[1].scale.set(g,g*(2-c),g)}r.light.intensity=a?(1.6+.5*c)*(.25+.75*s):0;const l=r.crystal.material;if(l.emissiveIntensity=a?.25+1.15*s:0,this.scene.setShrineState(s),a?(this.flameOut=!1,r.crystal.rotation.z=0,r.crystal.position.y=r.crystalHomeY):this.flameOut||(this.flameOut=!0,r.crystal.rotation.z=.5,r.crystal.position.y=r.crystalBrokenY,o&&this.particles.burst(o.x,r.topY,o.z,4,.8,.6,.62,.7,24)),this.scene.base.rotation.y=this.simTime*1.4,a&&(this.scene.base.position.y=r.crystalHomeY+Math.sin(this.simTime*3)*.04),a&&Math.random()<e*4){const g=(d=this.scene.base.parent)==null?void 0:d.position;if(g){const _=Math.random()*Math.PI*2,p=.06+Math.random()*.14;this.particles.spawn(g.x+Math.cos(_)*p,r.topY-.3,g.z+Math.sin(_)*p,0,.65,0,.7,1,.85,.3)}}this.scene.setTelegraphActive(this.ctx.betweenWaves),(f=(u=this.scene).update)==null||f.call(u,this.simTime,void 0,e),this.selection.updateTierBadges(),this.pipeline.render()}}const Bu=i=>{let t;const e=new Set,n=(l,h)=>{const d=typeof l=="function"?l(t):l;if(!Object.is(d,t)){const u=t;t=h??(typeof d!="object"||d===null)?d:Object.assign({},t,d),e.forEach(f=>f(t,u))}},s=()=>t,a={setState:n,getState:s,getInitialState:()=>c,subscribe:l=>(e.add(l),()=>e.delete(l))},c=t=i(n,s,a);return a},_y=i=>i?Bu(i):Bu;function _f(){let i=new URLSearchParams(window.location.search).get("seed");if((i==null||i==="")&&(i=window.location.hash.replace(/^#\/?/,"")),!i)return{value:"default",source:"default"};if(/^\d+$/.test(i))return{value:i,source:"url",seed:Number(i)>>>0};let t=2166136261;for(let e=0;e<i.length;e++)t^=i.charCodeAt(e),t=Math.imul(t,16777619);return{value:i,source:"url",seed:t>>>0}}let uo=null;const vy={onStartWave:()=>{},onSelectWorld:()=>{},onStartGame:()=>{},onSelectBuildTower:()=>{},onSelectBuildBuilding:()=>{},onConfirmBuild:()=>{},onCloseFloat:()=>{},onSpeed:()=>{},onUpgrade:()=>{},onSell:()=>{},onUpgradeBuilding:()=>{},onSellBuilding:()=>{},onCycleTarget:()=>{},onUpgradeHover:()=>{},onRestart:()=>{}},Kt=_y((i,t)=>({menuOpen:!0,selectedWorldId:Object.keys(Fs)[0],seedInfo:typeof window<"u"?_f():{value:"default",source:"default"},savedRun:null,gold:200,lives:20,waveIndex:0,betweenWaves:!0,gameOver:!1,speed:1,buildMenu:null,selected:null,selectedBuilding:null,message:"",handlers:vy,bindHandlers:e=>i({handlers:e}),setStats:(e,n,s,r,o)=>i({gold:e,lives:n,waveIndex:s,betweenWaves:r,gameOver:o}),setSpeed:e=>{i({speed:e}),t().handlers.onSpeed(e)},setBuildMenu:e=>i({buildMenu:e}),setSelected:e=>i({selected:e}),setSelectedBuilding:e=>i({selectedBuilding:e}),setMessage:e=>{uo&&clearTimeout(uo),i({message:e}),e&&(uo=setTimeout(()=>{uo=null,i({message:""})},1600))},startWave:()=>t().handlers.onStartWave(),selectWorld:e=>{Fs[e]&&(i({selectedWorldId:e}),t().handlers.onSelectWorld(e))},startGame:()=>{i({menuOpen:!1}),t().handlers.onStartGame()},selectBuildTower:e=>t().handlers.onSelectBuildTower(e),selectBuildBuilding:e=>t().handlers.onSelectBuildBuilding(e),confirmBuild:()=>t().handlers.onConfirmBuild(),closeFloat:()=>t().handlers.onCloseFloat(),upgrade:()=>t().handlers.onUpgrade(),sell:()=>t().handlers.onSell(),cycleTarget:()=>t().handlers.onCycleTarget(),upgradeBuilding:()=>t().handlers.onUpgradeBuilding(),sellBuilding:()=>t().handlers.onSellBuilding(),restart:()=>t().handlers.onRestart()}));var Xo,ze,tc,Ou,Qc=Object.is,tl=0,vf=[],el=[],Be=ye,zu=Be.__b,ku=Be.__r,Hu=Be.diffed,Gu=Be.__c,Vu=Be.unmount,Wu=Be.__;function Mf(i,t){Be.__h&&Be.__h(ze,i,tl||t),tl=0;var e=ze.__H||(ze.__H={__:[],__h:[]});return i>=e.__.length&&e.__.push({}),e.__[i]}function xf(i){return tl=1,My(yf,i)}function My(i,t,e){var n=Mf(Xo++,2);if(n.t=i,!n.__c&&(n.__=[yf(void 0,t),function(r){var o=(n.__N||n.__)[0],a=n.t(o,r);Qc(o,a)||(n.__N=[a,n.__[1]],n.__c.setState({}))}],n.__c=ze,!ze.__f)){ze.__f=!0;var s=ze.shouldComponentUpdate;ze.shouldComponentUpdate=function(r,o,a){var c=this.__H;if(!c)return!0;var l=!1,h=this.props!=r;if(c.__.some(function(u){u.__N&&(l=!0,Qc(u.__[0],u.__N[0])||(h=!0))}),s){var d=s.call(this,r,o,a);return l?d||h:d}return!l||h}}return n.__}function nl(i,t){var e=Mf(Xo++,3);!Be.__s&&wy(e.__H,t)&&(e.__P=!0,e.__=i,e.u=t,ze.__H.__h.push(e))}function xy(){var i;do{for(;i=el.shift();)try{xr(i)}catch(e){Be.__e(e,{__:(i=i.__P)&&i.__v})}for(;i=vf.shift();){var t=i.__H;if(i.__P&&t)try{t.__h.some(xr),t.__h.some(il),t.__h=[]}catch(e){t.__h=[],Be.__e(e,i.__v)}}}while(el.length)}Be.__b=function(i){ze=null,zu&&zu(i)},Be.__=function(i,t){i&&t.__k&&t.__k.__m&&(i.__m=t.__k.__m),Wu&&Wu(i,t)},Be.__r=function(i){ku&&ku(i),Xo=0;var t=(ze=i.__c).__H;t&&(tc==ze?ze.__h=[]:(t.__h.some(xr),t.__h.some(il),Xo=0),t.__h=[],t.__.some(function(e){e.__N&&(e.__=e.__N),e.u=e.__N=void 0})),tc=ze},Be.diffed=function(i){Hu&&Hu(i);var t=i.__c;t&&t.__H&&(t.__H.__h.length&&Yu(vf.push(t)),t.__H.__.some(function(e){e.u&&(e.__H=e.u)})),tc=ze=null},Be.__c=function(i,t){t.some(function(e){try{e.__h.some(xr),e.__h=e.__h.filter(function(n){return!n.__||il(n)})}catch(n){e.__h=[function(){throw n}]}}),Gu&&Gu(i,t)},Be.unmount=function(i){Vu&&Vu(i);var t,e,n=i.__c;n&&n.__H&&(n.__H.__.some(function(s){try{if(s.__P&&s.__c){if(e===void 0){for(e=i.__;e&&(!e.__c||!e.__c.__P);)e=e.__;e=e&&e.__c}s.__P=e,Yu(el.push(s))}else xr(s)}catch(r){t=r}}),n.__H=void 0,t&&Be.__e(t,n.__v))};var Xu=typeof requestAnimationFrame=="function";function yy(i){var t,e=function(){clearTimeout(n),Xu&&cancelAnimationFrame(t),setTimeout(i)},n=setTimeout(e,35);Xu&&(t=requestAnimationFrame(e))}function Yu(i){i!=1&&Ou==Be.requestAnimationFrame||((Ou=Be.requestAnimationFrame)||yy)(xy)}function xr(i){var t=ze,e=i.__c;typeof e=="function"&&(i.__c=void 0,e()),ze=t}function il(i){var t=ze;i.__c=i.__(),ze=t}function wy(i,t){return!i||i.length!=t.length||t.some(function(e,n){return!Qc(e,i[n])})}function yf(i,t){return typeof t=="function"?t(i):t}function Sy(i,t){if(Object.is(i,t))return!0;if(typeof i!="object"||i===null||typeof t!="object"||t===null)return!1;const e=Object.keys(i),n=Object.keys(t);if(e.length!==n.length)return!1;for(let s=0;s<e.length;s++){const r=e[s];if(!Object.is(i[r],t[r]))return!1}return!0}function Ye(i){const[t,e]=xf(()=>i(Kt.getState()));return nl(()=>Kt.subscribe(()=>{const s=i(Kt.getState());e(r=>Sy(r,s)?r:s)}),[]),t}function fo(i){return`rgb(${Math.round(i[0]*255)}, ${Math.round(i[1]*255)}, ${Math.round(i[2]*255)})`}function by(){var B,Y,z;const[i,t]=xf(!1),e=Ye(P=>({gold:P.gold,lives:P.lives,waveIndex:P.waveIndex,betweenWaves:P.betweenWaves,gameOver:P.gameOver})),n=Ye(P=>({speed:P.speed,buildMenu:P.buildMenu,selected:P.selected,selectedBuilding:P.selectedBuilding,message:P.message})),s=Ye(P=>P.startWave),r=Ye(P=>P.selectBuildTower),o=Ye(P=>P.selectBuildBuilding),a=Ye(P=>P.confirmBuild),c=Ye(P=>P.closeFloat),l=Ye(P=>P.setSpeed),h=Ye(P=>P.upgrade),d=Ye(P=>P.sell),u=Ye(P=>P.upgradeBuilding),f=Ye(P=>P.sellBuilding),g=Ye(P=>P.cycleTarget),_=Ye(P=>P.handlers.onUpgradeHover),p=Ye(P=>P.restart),m=Ye(P=>({menuOpen:P.menuOpen,selectedWorldId:P.selectedWorldId,seedInfo:P.seedInfo,savedRun:P.savedRun})),M=Ye(P=>P.selectWorld),y=Ye(P=>P.startGame),v=Object.values(Fs),x=n.selected,w=n.selectedBuilding,E=n.buildMenu,T=!!(x||w||E),S=e.betweenWaves&&!e.gameOver,b=Object.values(je),C=zf,D=E?E.target.kind==="tower"?je[E.target.defId]:$e[E.target.defId]:null,N=D?e.gold>=D.cost:!1;return nl(()=>{const P=F=>{if(F.target instanceof HTMLInputElement||F.target instanceof HTMLTextAreaElement)return;const j=Kt.getState();if(!j.menuOpen)if(F.key>="1"&&F.key<="9"&&j.buildMenu){const tt=Number(F.key)-1;tt<b.length?(F.preventDefault(),r(b[tt].id)):tt>=b.length&&tt<b.length+C.length&&(F.preventDefault(),o(C[tt-b.length].id))}else F.key==="Enter"&&j.buildMenu?(F.preventDefault(),a()):F.key===" "||F.code==="Space"?j.betweenWaves&&!j.gameOver&&(F.preventDefault(),s()):(F.key==="t"||F.key==="T")&&j.selected?(F.preventDefault(),g()):F.key==="Escape"&&(j.buildMenu||j.selected||j.selectedBuilding)&&(F.preventDefault(),c())};return window.addEventListener("keydown",P),()=>window.removeEventListener("keydown",P)},[]),nl(()=>{if(!i)return;const P=F=>{F.key==="Escape"&&(F.preventDefault(),t(!1))};return window.addEventListener("keydown",P),()=>window.removeEventListener("keydown",P)},[i]),K(wi,{children:[K("div",{className:`hud-shell ${m.menuOpen?"hidden":""}`,children:[K("div",{className:"hud-top",children:[K("div",{id:"stats",className:"glass-pill",children:[K("div",{className:"stat-item stat-gold",title:"Gold",children:[K("svg",{className:"stat-icon",viewBox:"0 0 24 24",fill:"currentColor",children:[K("circle",{cx:"12",cy:"12",r:"9",opacity:"0.25"}),K("circle",{cx:"12",cy:"12",r:"7",fill:"none",stroke:"currentColor",strokeWidth:"2.2"}),K("path",{d:"M12 8v8M9.5 10.5c0-1 1.1-1.5 2.5-1.5s2.5.5 2.5 1.5-1.1 1.5-2.5 1.5-2.5.5-2.5 1.5 1.1 1.5 2.5 1.5 2.5-.5 2.5-1.5",fill:"none",stroke:"currentColor",strokeWidth:"1.6",strokeLinecap:"round"})]}),K("span",{children:e.gold})]}),K("div",{className:"stat-divider"}),K("div",{className:`stat-item stat-lives ${e.lives<=5?"low":""}`,title:"Lives",children:[K("svg",{className:"stat-icon",viewBox:"0 0 24 24",fill:"currentColor",children:K("path",{d:"M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"})}),K("span",{children:e.lives})]}),K("div",{className:"stat-divider"}),K("div",{className:"stat-item stat-wave",title:"Wave",children:[K("svg",{className:"stat-icon",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2.2",strokeLinecap:"round",strokeLinejoin:"round",children:K("path",{d:"M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"})}),K("span",{children:["Wave ",e.waveIndex]})]})]}),K("div",{id:"speedcontrols",className:"glass-pill","aria-label":"Simulation speed",children:[1,2,3].map(P=>K("button",{type:"button",className:`speed-btn ${P===n.speed?"selected":""}`,onClick:()=>l(P),children:[P,"x"]},P))})]}),K("div",{id:"status",children:n.message}),K("div",{className:"hud-bottom",children:K("button",{id:"nextwave",type:"button",className:S?"":"hidden",onClick:()=>s(),children:[K("svg",{width:"16",height:"16",viewBox:"0 0 24 24",fill:"currentColor",children:K("path",{d:"M8 5v14l11-7z"})}),K("span",{children:e.waveIndex===0?"Start Wave 1":`Next Wave (${e.waveIndex+1})`})]})})]}),K("div",{id:"floatpanel",className:T?"":"hidden",children:[x&&K(wi,{children:[K("div",{className:"fp-card",children:[K("div",{className:"fp-header",children:[K("span",{className:"fp-title",children:((B=je[x.defId])==null?void 0:B.displayName)??x.defId}),K("div",{className:"fp-header-right",children:[K("span",{className:"fp-tier",children:x.nextCost!=null?`LV ${x.tier+1}`:"MAX"}),K("button",{type:"button",className:"fp-close","aria-label":"Close",onClick:()=>c(),children:"✕"})]})]}),x.nextCost!=null?K("div",{className:"fp-stats-grid",children:[K("span",{className:"fp-stat-label",children:"Range"}),K("span",{className:"fp-stat-cur",children:x.range.toFixed(1)}),K("span",{className:"fp-stat-arrow",children:"→"}),K("span",{className:"fp-stat-next",children:x.nextRange.toFixed(1)}),K("span",{className:"fp-stat-label",children:"Damage"}),K("span",{className:"fp-stat-cur",children:Math.round(x.damage)}),K("span",{className:"fp-stat-arrow",children:"→"}),K("span",{className:"fp-stat-next",children:Math.round(x.nextDamage)})]}):K("div",{className:"fp-stats-grid is-max",children:[K("span",{className:"fp-stat-label",children:"Range"}),K("span",{className:"fp-stat-cur",children:x.range.toFixed(1)}),K("span",{className:"fp-stat-label",children:"Damage"}),K("span",{className:"fp-stat-cur",children:Math.round(x.damage)})]}),K("button",{type:"button",className:"fp-target",onClick:()=>g(),children:["Target: ",K("strong",{children:x.targeting})]}),K("div",{className:"fp-buttons",children:[x.nextCost!=null?K("button",{type:"button",className:`upgrade ${e.gold>=x.nextCost?"can":"cant"}`,onMouseEnter:()=>_(!0),onMouseLeave:()=>_(!1),onClick:()=>h(),children:["Upgrade (",x.nextCost,"g)"]}):K("button",{type:"button",className:"max",disabled:!0,children:"Max Tier"}),K("button",{type:"button",className:"sell",onClick:()=>d(),children:["Sell (+",x.refund,"g)"]})]})]}),K("div",{className:"fp-arrow"})]}),!x&&!w&&E&&D&&K(wi,{children:[K("div",{className:"fp-card",children:[K("div",{className:"fp-header",children:[K("span",{className:"fp-title",children:"Build Tower"}),K("button",{type:"button",className:"fp-close","aria-label":"Close",onClick:()=>c(),children:"✕"})]}),K("div",{className:"fp-build-grid",children:b.map((P,F)=>{const j=e.gold>=P.cost,tt=E.target.kind==="tower"&&E.target.defId===P.id;return K("button",{type:"button",className:`fp-tower-opt ${tt?"selected":""} ${j?"":"unaffordable"}`,onClick:()=>r(P.id),children:[K("span",{className:"hotkey-badge",children:F+1}),K("span",{className:"fp-opt-top",children:[K("span",{className:"tower-swatch",style:{color:fo(P.color),backgroundColor:fo(P.color)}}),K("span",{children:P.displayName})]}),K("span",{className:"fp-opt-cost",children:[P.cost,"g"]})]},P.id)})}),K("div",{className:"fp-section-label",children:"Buildings"}),K("div",{className:"fp-build-grid",children:C.map((P,F)=>{const j=e.gold>=P.cost,tt=E.target.kind==="building"&&E.target.defId===P.id;return K("button",{type:"button",className:`fp-tower-opt ${tt?"selected":""} ${j?"":"unaffordable"}`,onClick:()=>o(P.id),children:[K("span",{className:"hotkey-badge",children:b.length+F+1}),K("span",{className:"fp-opt-top",children:[K("span",{className:"tower-swatch",style:{color:fo(P.color),backgroundColor:fo(P.color)}}),K("span",{children:P.displayName})]}),K("span",{className:"fp-opt-cost",children:[P.cost,"g"]})]},P.id)})}),K("div",{className:"fp-buttons",children:K("button",{type:"button",className:`confirm-build ${N?"can":"cant"}`,disabled:!N,onClick:()=>a(),children:N?`Build ${D.displayName} (${D.cost}g)`:`Need ${D.cost}g`})})]}),K("div",{className:"fp-arrow"})]}),w&&!x&&!E&&K(wi,{children:[K("div",{className:"fp-card",children:[K("div",{className:"fp-header",children:[K("span",{className:"fp-title",children:((Y=$e[w.defId])==null?void 0:Y.displayName)??w.defId}),K("div",{className:"fp-header-right",children:[K("span",{className:"fp-tier",children:w.nextCost!=null?`LV ${w.tier+1}`:"MAX"}),K("button",{type:"button",className:"fp-close","aria-label":"Close",onClick:()=>c(),children:"✕"})]})]}),K("div",{className:"fp-stats-grid",children:[K("span",{className:"fp-stat-label",children:"Garrison"}),K("span",{className:"fp-stat-cur",children:[w.npcAlive," / ",w.npcMax]})]}),K("div",{className:"fp-buttons",children:[w.nextCost!=null?K("button",{type:"button",className:`upgrade ${e.gold>=w.nextCost?"can":"cant"}`,onClick:()=>u(),children:["Upgrade (",w.nextCost,"g)"]}):K("button",{type:"button",className:"max",disabled:!0,children:"Max Tier"}),K("button",{type:"button",className:"sell",onClick:()=>f(),children:["Sell (+",w.refund,"g)"]})]})]}),K("div",{className:"fp-arrow"})]})]}),m.menuOpen&&K("div",{id:"mainmenu-overlay",children:K("div",{className:"menu-card",role:"dialog","aria-modal":"true","aria-label":"Main Menu",children:[K("div",{className:"menu-header",children:K("div",{children:[K("div",{className:"menu-title",children:"TDG — Tower Defense"}),K("div",{className:"menu-subtitle",children:"Main Menu"})]})}),K("div",{className:"menu-body",children:[K("div",{className:"menu-section",children:[K("span",{className:"menu-label",children:"Saved Run"}),K("div",{className:"menu-save-box",children:[K("span",{children:m.savedRun?`Wave ${m.savedRun.waveIndex} · ${m.savedRun.gold}g · ${((z=Fs[m.savedRun.mapId])==null?void 0:z.displayName)??m.savedRun.mapId}`:"No saved game"}),m.savedRun&&K("button",{type:"button",disabled:!0,children:"Continue"})]})]}),K("div",{className:"menu-section",children:[K("label",{className:"menu-label",htmlFor:"menu-world",children:"Select World"}),K("select",{id:"menu-world",className:"menu-select",value:m.selectedWorldId,onChange:P=>M(P.target.value),children:v.map(P=>K("option",{value:P.id,children:P.displayName},P.id))})]}),K("div",{className:"menu-section",children:[K("span",{className:"menu-label",children:"Current Seed"}),K("div",{className:"menu-seed-box",children:[K("span",{className:"menu-seed-value",children:m.seedInfo.value}),K("span",{className:`menu-seed-badge ${m.seedInfo.source==="default"?"is-default":""}`,children:m.seedInfo.source==="url"?"URL (?seed=)":"Default"})]})]}),K("button",{id:"menu-start",type:"button",onClick:()=>y(),children:"Start Game"})]}),K("div",{className:"menu-footer",children:K("button",{type:"button",className:"menu-privacy-btn",onClick:()=>t(!0),children:"Privacy Policy"})})]})}),i&&K("div",{id:"privacy-overlay",onClick:()=>t(!1),children:K("div",{className:"privacy-card",role:"dialog","aria-modal":"true","aria-label":"Privacy Policy",onClick:P=>P.stopPropagation(),children:[K("div",{className:"privacy-header",children:[K("span",{className:"privacy-title",children:"Privacy Policy"}),K("button",{type:"button",className:"fp-close","aria-label":"Close",onClick:()=>t(!1),children:"✕"})]}),K("div",{className:"privacy-body",children:[K("h3",{children:"1. General Information & Controller"}),K("p",{children:"Protecting your personal data is a top priority for us. This browser game is a purely private hobby project with no commercial intent. The operator does not actively collect any personal data such as names or email addresses."}),K("p",{children:["Responsible for this website: Chrizz",K("br",{}),"Email: ",K("a",{href:"mailto:trsatoshi@gmail.com",children:"trsatoshi@gmail.com"})]}),K("h3",{children:"2. Hosting (Vercel)"}),K("p",{children:"This website is hosted via the service provider Vercel Inc. (440 N Barranca Ave #4133, Covina, CA 91723, USA)."}),K("p",{children:"When you access this game, Vercel's web server automatically collects technically necessary connection data (server log files), including your IP address, the time of access, and information about your browser and operating system. This processing is technically required to deliver the game to you safely and reliably (legal basis: Art. 6(1)(f) GDPR – legitimate interest in the secure provision of the website)."}),K("p",{children:["Vercel also processes data in the USA and is certified under the EU-US Data Privacy Framework, ensuring an adequate level of data protection. Further information can be found in the"," ",K("a",{href:"https://vercel.com/legal/privacy-policy",target:"_blank",rel:"noopener noreferrer",children:"Vercel Privacy Policy"}),"."]}),K("h3",{children:"3. Web Analytics (Vercel Web Analytics)"}),K("p",{children:"To understand how often the game is accessed and on which devices it is played, this website uses Vercel Web Analytics (provided by Vercel Inc.)."}),K("p",{children:["Vercel Web Analytics does not use cookies and does not store persistent identifiers on your device. Instead, an anonymous hash is generated from the technical data of your request (such as IP address and browser information), which is automatically discarded after 24 hours. As a result, visitors cannot be recognized or tracked across multiple days or across different websites. Only aggregated, anonymous statistics are collected (e.g., page views, approximate location at the country level, device type, and browser). This processing is based on our legitimate interest in the statistical analysis and improvement of this hobby project (Art. 6(1)(f) GDPR). More details can be found in the"," ",K("a",{href:"https://vercel.com/legal/privacy-policy#web-analytics",target:"_blank",rel:"noopener noreferrer",children:"Vercel Analytics Privacy Documentation"}),"."]}),K("h3",{children:"4. Local Storage"}),K("p",{children:"If game progress or settings are saved, this happens exclusively locally in your own browser (Local Storage). This data never leaves your device and cannot be viewed by us."}),K("h3",{children:"5. Your Rights"}),K("p",{children:["In principle, you have the right to access, rectification, erasure, restriction of processing, data portability, withdrawal of consent, and objection. If you believe that the processing of your data violates data protection law, you can lodge a complaint with the Austrian Data Protection Authority (Österreichische Datenschutzbehörde, Barichgasse 40–42, 1030 Vienna,"," ",K("a",{href:"mailto:dsb@dsb.gv.at",children:"dsb@dsb.gv.at"}),")."]})]})]})}),e.gameOver&&K("div",{id:"gameover",children:K("div",{className:"gameover-card",children:[K("div",{className:"gameover-title",children:"Defeat"}),K("div",{className:"gameover-sub",children:["Your shrine fell on Wave ",e.waveIndex]}),K("button",{id:"restart",type:"button",onClick:()=>p(),children:"Play Again"})]})})]})}async function Ey(){const i=document.createElement("canvas");document.getElementById("app").appendChild(i);const t=pp(),e=t.comps.Tower,n=_f();let s=Yl(Kt.getState().selectedWorldId,{gold:200,lives:20,seed:n.seed});const r=new gy(i);await r.start(s.map.id,t,s);let o=null,a=null,c=null,l=null,h=null,d="cannon";function u(){const x=je[d];if(x&&s.gold>=x.cost)return x.id;const w=Object.values(je).find(E=>s.gold>=E.cost);return w?w.id:"cannon"}function f(){o=null,a=null,c=null,l=null,h=null,r.clearPlacement(),r.clearSelected(),r.clearHover(),Kt.getState().setSelected(null),Kt.getState().setSelectedBuilding(null),Kt.getState().setBuildMenu(null)}function g(x){fd(),t.world.clear(),s=Yl(x,{gold:200,lives:20,seed:n.seed}),s.map.id!==r.getMapId()?r.loadMap(s.map.id,s):r.setContext(s),M(s),d="cannon",f(),Kt.getState().setMessage(""),Kt.getState().setStats(s.gold,s.lives,s.waveIndex,s.betweenWaves,!1),jl(t,s,()=>r.renderFrame())}const _={onStartWave:()=>{s.betweenWaves&&(ql(s),p(),m())},onSelectBuildTower:x=>{!h||!je[x]||(d=x,h={...h,target:{kind:"tower",defId:x}},Kt.getState().setBuildMenu(h),r.setPlacement(h.target),r.setSelectedTile(h.col,h.row,je[x].range))},onSelectBuildBuilding:x=>{if(!h||!$e[x])return;h={...h,target:{kind:"building",defId:x}},Kt.getState().setBuildMenu(h),r.setPlacement(h.target);const w=Bs(x,0).leashRange;r.setSelectedTile(h.col,h.row,w,w<=0)},onConfirmBuild:()=>{if(!h)return;const{col:x,row:w,target:E}=h,T=E.kind==="tower"?Jf(t,s,x,w,E.defId):ep(t,s,x,w,E.defId);if(!T.ok){Kt.getState().setMessage(ec(T.reason));return}E.kind==="tower"&&(d=E.defId);const S=E.kind==="tower"?je[E.defId].displayName:$e[E.defId].displayName;f(),Kt.getState().setMessage(`${S} built.`)},onCloseFloat:()=>{f(),Kt.getState().setMessage("")},onSpeed:x=>mp(x),onSelectWorld:x=>g(x),onStartGame:()=>g(Kt.getState().selectedWorldId),onRestart:y,onUpgrade:()=>{if(o){const x=Qf(t,s,o);if(!x.ok)Kt.getState().setMessage(ec(x.reason));else{p();const w=o.get(e);a&&r.spawnLevelPop(a.col,a.row),Kt.getState().setMessage(`Upgraded to Lv ${w.tier+1}!`)}}},onSell:()=>{o&&(tp(t,s,o),f(),Kt.getState().setMessage("Tower sold."))},onUpgradeBuilding:()=>{if(c){const x=np(t,s,c);if(!x.ok)Kt.getState().setMessage(ec(x.reason));else{m();const w=c.get(t.comps.Building);l&&r.spawnLevelPop(l.col,l.row),Kt.getState().setMessage(`Upgraded to Lv ${w.tier+1}!`)}}},onSellBuilding:()=>{c&&(ip(t,s,c),f(),Kt.getState().setMessage("Building sold."))},onCycleTarget:()=>{o&&(Kf(t,o),p())},onUpgradeHover:x=>{var w;if(a&&o){const E=o.get(e),T=(w=Kt.getState().selected)==null?void 0:w.nextRange;r.setSelectedTile(a.col,a.row,x&&T!=null?T:E.range)}}};function p(){var N,B,Y;if(!o||!o.has(e))return;const x=o.get(e),w=je[x.defId],E=(N=w.upgradeTiers)==null?void 0:N[x.tier],T=E?E.cost:null,S=E?x.range*E.rangeMultiplier:null,b=E?x.damage*E.damageMultiplier:null;let C=w.cost;for(let z=0;z<x.tier;z++)C+=((Y=(B=w.upgradeTiers)==null?void 0:B[z])==null?void 0:Y.cost)??0;const D=Math.floor(C*(s.betweenWaves?1:.7));Kt.getState().setSelected({defId:x.defId,tier:x.tier,targeting:x.targeting??"first",range:x.range,damage:x.damage,nextCost:T,nextRange:S,nextDamage:b,refund:D}),a&&r.setSelectedTile(a.col,a.row,x.range)}function m(){if(!c||!c.has(t.comps.Building))return;const x=c.get(t.comps.Building),w=$e[x.defId];if(!w)return;let E=0;for(const b of x.npcIds){const C=t.world.getEntity(b);C&&!C.has(t.comps.Dead)&&E++}const T=w.upgradeTiers[x.tier],S=Math.floor(x.totalInvested*(s.betweenWaves?1:.7));if(Kt.getState().setSelectedBuilding({defId:x.defId,tier:x.tier,npcAlive:E,npcMax:Ci(x.defId,x.tier).garrisonSize,nextCost:T?T.cost:null,refund:S}),l){const b=Bs(x.defId,x.tier).leashRange;r.setSelectedTile(l.col,l.row,b,b<=0)}}Kt.getState().bindHandlers(_),Uf(K(by,{}),document.getElementById("hud")),n.source==="url"&&Kt.getState().setMessage(`Seed: ${n.value}`),r.camera.onHover=x=>{h||r.setHover(x.clientX,x.clientY)};function M(x){x.onWaveCleared=()=>{const w=Vf(x);x.gold+=w,x.onGoldChange(x.gold),p(),Kt.getState().setMessage(`Wave ${x.waveIndex} cleared! +${w}g bonus.`)}}M(s),r.camera.onTap=x=>{var D;const w=r.camera.pickGrid(x.clientX,x.clientY);if(!w){f();return}const E=Math.floor(w.x),T=Math.floor(w.y),S=qo(t,E,T);if(S){h=null,Kt.getState().setBuildMenu(null),r.clearPlacement(),r.clearHover(),c=null,l=null,Kt.getState().setSelectedBuilding(null),o=S,a={col:E,row:T};const N=S.get(e);p(),Kt.getState().setMessage(`${((D=je[N.defId])==null?void 0:D.displayName)??N.defId} (Lv ${N.tier+1}) selected.`);return}const b=ld(t,E,T);if(b){h=null,Kt.getState().setBuildMenu(null),r.clearPlacement(),r.clearHover(),o=null,a=null,Kt.getState().setSelected(null),c=b,l={col:E,row:T},m();const N=b.get(t.comps.Building),B=$e[N.defId];Kt.getState().setMessage(`${(B==null?void 0:B.displayName)??N.defId} (Lv ${N.tier+1}) selected.`);return}if(hl(t,s,E,T)){if(h&&h.col===E&&h.row===T){f(),Kt.getState().setMessage("");return}o=null,a=null,c=null,l=null,Kt.getState().setSelected(null),Kt.getState().setSelectedBuilding(null);const N=u();h={col:E,row:T,target:{kind:"tower",defId:N}},Kt.getState().setBuildMenu(h),r.setPlacement(h.target),r.setHover(x.clientX,x.clientY),r.setSelectedTile(E,T,je[N].range),Kt.getState().setMessage("");return}const C=!!(o||h);f(),Kt.getState().setMessage(C?"":"Cannot build there."),r.setHover(x.clientX,x.clientY)};function y(){g(Kt.getState().selectedWorldId)}jl(t,s,()=>r.renderFrame());const v=()=>{const x=Kt.getState(),w=s.lives<=0;(x.gold!==s.gold||x.lives!==s.lives||x.waveIndex!==s.waveIndex||x.betweenWaves!==s.betweenWaves||x.gameOver!==w)&&x.setStats(s.gold,s.lives,s.waveIndex,s.betweenWaves,w),requestAnimationFrame(v)};v(),window.tdg={ctx:s,sim:t,game:r,startWave:ql,getCtx:()=>s,useUI:Kt}}Ey();function ec(i){switch(i){case"not-enough-gold":return"Not enough gold.";case"invalid-tile":return"Cannot build there.";case"occupied":return"Tile occupied.";case"max-tier":return"Already at max tier.";case"unknown-building":return"Unknown building.";case"no-adjacent-path":return"Guard posts need a free path tile next to them.";default:return""}}
