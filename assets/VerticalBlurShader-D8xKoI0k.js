import{a as T,g as $,R as c,b as X,r as S}from"./index-BjSk17aH.js";var O={exports:{}},_={},j={exports:{}},L={};var M;function Y(){if(M)return L;M=1;var e=T();function t(u,v){return u===v&&(u!==0||1/u===1/v)||u!==u&&v!==v}var r=typeof Object.is=="function"?Object.is:t,o=e.useState,a=e.useEffect,d=e.useLayoutEffect,y=e.useDebugValue;function n(u,v){var f=v(),p=o({inst:{value:f,getSnapshot:v}}),m=p[0].inst,x=p[1];return d(function(){m.value=f,m.getSnapshot=v,s(m)&&x({inst:m})},[u,f,v]),a(function(){return s(m)&&x({inst:m}),u(function(){s(m)&&x({inst:m})})},[u]),y(f),f}function s(u){var v=u.getSnapshot;u=u.value;try{var f=v();return!r(u,f)}catch{return!0}}function i(u,v){return v()}var l=typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"?i:n;return L.useSyncExternalStore=e.useSyncExternalStore!==void 0?e.useSyncExternalStore:l,L}var F;function J(){return F||(F=1,j.exports=Y()),j.exports}var H;function K(){if(H)return _;H=1;var e=T(),t=J();function r(i,l){return i===l&&(i!==0||1/i===1/l)||i!==i&&l!==l}var o=typeof Object.is=="function"?Object.is:r,a=t.useSyncExternalStore,d=e.useRef,y=e.useEffect,n=e.useMemo,s=e.useDebugValue;return _.useSyncExternalStoreWithSelector=function(i,l,u,v,f){var p=d(null);if(p.current===null){var m={hasValue:!1,value:null};p.current=m}else m=p.current;p=n(function(){function h(w){if(!U){if(U=!0,g=w,w=v(w),f!==void 0&&m.hasValue){var b=m.value;if(f(b,w))return E=b}return E=w}if(b=E,o(g,w))return b;var z=v(w);return f!==void 0&&f(b,z)?(g=w,b):(g=w,E=z)}var U=!1,g,E,R=u===void 0?null:u;return[function(){return h(l())},R===null?void 0:function(){return h(R())}]},[l,u,v,f]);var x=a(i,p[0],p[1]);return y(function(){m.hasValue=!0,m.value=x},[x]),s(x),x},_}var V;function Q(){return V||(V=1,O.exports=K()),O.exports}var Z=Q();const ee=$(Z),W=e=>{let t;const r=new Set,o=(i,l)=>{const u=typeof i=="function"?i(t):i;if(!Object.is(u,t)){const v=t;t=l??(typeof u!="object"||u===null)?u:Object.assign({},t,u),r.forEach(f=>f(t,v))}},a=()=>t,n={setState:o,getState:a,getInitialState:()=>s,subscribe:i=>(r.add(i),()=>r.delete(i))},s=t=e(o,a,n);return n},te=(e=>e?W(e):W),{useSyncExternalStoreWithSelector:re}=ee,ne=e=>e;function oe(e,t=ne,r){const o=re(e.subscribe,e.getState,e.getInitialState,t,r);return c.useDebugValue(o),o}const B=(e,t)=>{const r=te(e),o=(a,d=t)=>oe(r,a,d);return Object.assign(o,r),o},ye=((e,t)=>e?B(e,t):B);(()=>{var e,t;return typeof window<"u"&&(((e=window.document)==null?void 0:e.createElement)||((t=window.navigator)==null?void 0:t.product)==="ReactNative")})()?c.useLayoutEffect:c.useEffect;function C(e,t,r){if(!e)return;if(r(e)===!0)return e;let o=t?e.return:e.child;for(;o;){const a=C(o,t,r);if(a)return a;o=t?null:o.sibling}}function P(e){try{return Object.defineProperties(e,{_currentRenderer:{get(){return null},set(){}},_currentRenderer2:{get(){return null},set(){}}})}catch{return e}}const q=P(c.createContext(null));class ue extends c.Component{render(){return c.createElement(q.Provider,{value:this._reactInternals},this.props.children)}}function k(){const e=c.useContext(q);if(e===null)throw new Error("its-fine: useFiber must be called within a <FiberProvider />!");const t=c.useId();return c.useMemo(()=>{for(const r of[e,e?.alternate]){if(!r)continue;const o=C(r,!1,a=>{let d=a.memoizedState;for(;d;){if(d.memoizedState===t)return!0;d=d.next}});if(o)return o}},[e,t])}const ie=Symbol.for("react.context"),se=e=>e!==null&&typeof e=="object"&&"$$typeof"in e&&e.$$typeof===ie;function ce(){const e=k(),[t]=c.useState(()=>new Map);t.clear();let r=e;for(;r;){const o=r.type;se(o)&&o!==q&&!t.has(o)&&t.set(o,c.use(P(o))),r=r.return}return t}function pe(){const e=ce();return c.useMemo(()=>Array.from(e.keys()).reduce((t,r)=>o=>c.createElement(t,null,c.createElement(r.Provider,{...o,value:e.get(r)})),t=>c.createElement(ue,{...t})),[e])}function ae(e){if(typeof requestAnimationFrame=="function"){const r=requestAnimationFrame(e);return()=>cancelAnimationFrame(r)}const t=setTimeout(e,16);return()=>clearTimeout(t)}function we(){if(!c.Activity)throw new Error("its-fine: useActivityBridge requires React 19.2 or later!");const e=k(),[t]=c.useState(()=>{const r=[];let o=!1;C(e,!0,s=>{var i,l;if(s.elementType===c.Activity){const u=((i=s.child)==null?void 0:i.tag)===22?s.child.stateNode:null;if(typeof u?._visibility!="number")throw new Error("its-fine: unsupported React Activity internals!");r.push(u)}else s.tag===22&&((l=s.return)==null?void 0:l.elementType)!==c.Activity&&(o=!0)});let a="hidden";const d=new Set;let y;const n={mounted:!1,connected:!1,subscribe(s){return d.add(s),()=>{d.delete(s)}},sync(s){n.mounted&&!n.connected&&o&&r.length>0?y||(y=ae(()=>{y=void 0,n.sync(!0)})):(y?.(),y=void 0);let i=a;if(n.mounted?n.connected?i="visible":s&&(i=r.every(l=>(l._visibility&1)!==0)?"visible":"hidden"):i="hidden",a!==i){a=i;for(const l of d)l()}},Bridge({children:s}){return c.createElement(c.Activity,{mode:c.useSyncExternalStore(n.subscribe,()=>a,()=>"hidden")},s)}};return n});return c.useInsertionEffect(()=>(t.mounted=!0,queueMicrotask(()=>t.sync(!1)),()=>{t.mounted=!1,queueMicrotask(()=>t.sync(!1))}),[t]),c.useLayoutEffect(()=>(t.connected=!0,t.sync(!1),()=>{t.connected=!1,t.sync(!0)}),[t]),t.Bridge}var le=X();const xe=$(le);function I(e,t){let r;return(...o)=>{window.clearTimeout(r),r=window.setTimeout(()=>e(...o),t)}}function Se({debounce:e,scroll:t,polyfill:r,offsetSize:o}={debounce:0,scroll:!1,offsetSize:!1}){const a=r||(typeof window>"u"?class{}:window.ResizeObserver);if(!a)throw new Error("This browser does not support ResizeObserver out of the box. See: https://github.com/react-spring/react-use-measure/#resize-observer-polyfills");const[d,y]=S.useState({left:0,top:0,width:0,height:0,bottom:0,right:0,x:0,y:0}),n=S.useRef({element:null,scrollContainers:null,resizeObserver:null,lastBounds:d,orientationHandler:null}),s=e?typeof e=="number"?e:e.scroll:null,i=e?typeof e=="number"?e:e.resize:null,l=S.useRef(!1);S.useEffect(()=>(l.current=!0,()=>{l.current=!1}));const[u,v,f]=S.useMemo(()=>{const h=()=>{if(!n.current.element)return;const{left:U,top:g,width:E,height:R,bottom:w,right:b,x:z,y:G}=n.current.element.getBoundingClientRect(),D={left:U,top:g,width:E,height:R,bottom:w,right:b,x:z,y:G};n.current.element instanceof HTMLElement&&o&&(D.height=n.current.element.offsetHeight,D.width=n.current.element.offsetWidth),Object.freeze(D),l.current&&!me(n.current.lastBounds,D)&&y(n.current.lastBounds=D)};return[h,i?I(h,i):h,s?I(h,s):h]},[y,o,s,i]);function p(){n.current.scrollContainers&&(n.current.scrollContainers.forEach(h=>h.removeEventListener("scroll",f,!0)),n.current.scrollContainers=null),n.current.resizeObserver&&(n.current.resizeObserver.disconnect(),n.current.resizeObserver=null),n.current.orientationHandler&&("orientation"in screen&&"removeEventListener"in screen.orientation?screen.orientation.removeEventListener("change",n.current.orientationHandler):"onorientationchange"in window&&window.removeEventListener("orientationchange",n.current.orientationHandler))}function m(){n.current.element&&(n.current.resizeObserver=new a(f),n.current.resizeObserver.observe(n.current.element),t&&n.current.scrollContainers&&n.current.scrollContainers.forEach(h=>h.addEventListener("scroll",f,{capture:!0,passive:!0})),n.current.orientationHandler=()=>{f()},"orientation"in screen&&"addEventListener"in screen.orientation?screen.orientation.addEventListener("change",n.current.orientationHandler):"onorientationchange"in window&&window.addEventListener("orientationchange",n.current.orientationHandler))}const x=h=>{!h||h===n.current.element||(p(),n.current.element=h,n.current.scrollContainers=N(h),m())};return fe(f,!!t),ve(v),S.useEffect(()=>{p(),m()},[t,f,v]),S.useEffect(()=>p,[]),[x,d,u]}function ve(e){S.useEffect(()=>{const t=e;return window.addEventListener("resize",t),()=>{window.removeEventListener("resize",t)}},[e])}function fe(e,t){S.useEffect(()=>{if(t){const r=e;return window.addEventListener("scroll",r,{capture:!0,passive:!0}),()=>{window.removeEventListener("scroll",r,!0)}}},[e,t])}function N(e){const t=[];if(!e||e===document.body)return t;const{overflow:r,overflowX:o,overflowY:a}=window.getComputedStyle(e);return[r,o,a].some(d=>d==="auto"||d==="scroll")&&t.push(e),[...t,...N(e.parentElement)]}const de=["x","y","top","bottom","left","right","width","height"],me=(e,t)=>de.every(r=>e[r]===t[r]);function A(){return A=Object.assign?Object.assign.bind():function(e){for(var t=1;t<arguments.length;t++){var r=arguments[t];for(var o in r)({}).hasOwnProperty.call(r,o)&&(e[o]=r[o])}return e},A.apply(null,arguments)}const be={uniforms:{tDiffuse:{value:null},h:{value:1/512}},vertexShader:`
      varying vec2 vUv;

      void main() {

        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

      }
  `,fragmentShader:`
    uniform sampler2D tDiffuse;
    uniform float h;

    varying vec2 vUv;

    void main() {

    	vec4 sum = vec4( 0.0 );

    	sum += texture2D( tDiffuse, vec2( vUv.x - 4.0 * h, vUv.y ) ) * 0.051;
    	sum += texture2D( tDiffuse, vec2( vUv.x - 3.0 * h, vUv.y ) ) * 0.0918;
    	sum += texture2D( tDiffuse, vec2( vUv.x - 2.0 * h, vUv.y ) ) * 0.12245;
    	sum += texture2D( tDiffuse, vec2( vUv.x - 1.0 * h, vUv.y ) ) * 0.1531;
    	sum += texture2D( tDiffuse, vec2( vUv.x, vUv.y ) ) * 0.1633;
    	sum += texture2D( tDiffuse, vec2( vUv.x + 1.0 * h, vUv.y ) ) * 0.1531;
    	sum += texture2D( tDiffuse, vec2( vUv.x + 2.0 * h, vUv.y ) ) * 0.12245;
    	sum += texture2D( tDiffuse, vec2( vUv.x + 3.0 * h, vUv.y ) ) * 0.0918;
    	sum += texture2D( tDiffuse, vec2( vUv.x + 4.0 * h, vUv.y ) ) * 0.051;

    	gl_FragColor = sum;

    }
  `},ge={uniforms:{tDiffuse:{value:null},v:{value:1/512}},vertexShader:`
    varying vec2 vUv;

    void main() {

      vUv = uv;
      gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

    }
  `,fragmentShader:`

  uniform sampler2D tDiffuse;
  uniform float v;

  varying vec2 vUv;

  void main() {

    vec4 sum = vec4( 0.0 );

    sum += texture2D( tDiffuse, vec2( vUv.x, vUv.y - 4.0 * v ) ) * 0.051;
    sum += texture2D( tDiffuse, vec2( vUv.x, vUv.y - 3.0 * v ) ) * 0.0918;
    sum += texture2D( tDiffuse, vec2( vUv.x, vUv.y - 2.0 * v ) ) * 0.12245;
    sum += texture2D( tDiffuse, vec2( vUv.x, vUv.y - 1.0 * v ) ) * 0.1531;
    sum += texture2D( tDiffuse, vec2( vUv.x, vUv.y ) ) * 0.1633;
    sum += texture2D( tDiffuse, vec2( vUv.x, vUv.y + 1.0 * v ) ) * 0.1531;
    sum += texture2D( tDiffuse, vec2( vUv.x, vUv.y + 2.0 * v ) ) * 0.12245;
    sum += texture2D( tDiffuse, vec2( vUv.x, vUv.y + 3.0 * v ) ) * 0.0918;
    sum += texture2D( tDiffuse, vec2( vUv.x, vUv.y + 4.0 * v ) ) * 0.051;

    gl_FragColor = sum;

  }
  `};export{be as H,pe as M,we as N,ge as V,A as _,ye as c,ue as h,Se as j,C as l,k as m,le as s,xe as w};
