function t(t,e,i,n,s,o){function a(t){if(void 0!==t&&"function"!=typeof t)throw new TypeError("Function expected");return t}for(var r,c=n.kind,l="getter"===c?"get":"setter"===c?"set":"value",h=!e&&t?n.static?t:t.prototype:null,d=e||(h?Object.getOwnPropertyDescriptor(h,n.name):{}),u=!1,p=i.length-1;p>=0;p--){var g={};for(var m in n)g[m]="access"===m?{}:n[m];for(var m in n.access)g.access[m]=n.access[m];g.addInitializer=function(t){if(u)throw new TypeError("Cannot add initializers after decoration has completed");o.push(a(t||null))};var f=(0,i[p])("accessor"===c?{get:d.get,set:d.set}:d[l],g);if("accessor"===c){if(void 0===f)continue;if(null===f||"object"!=typeof f)throw new TypeError("Object expected");(r=a(f.get))&&(d.get=r),(r=a(f.set))&&(d.set=r),(r=a(f.init))&&s.unshift(r)}else(r=a(f))&&("field"===c?s.unshift(r):d[l]=r)}h&&Object.defineProperty(h,n.name,d),u=!0}function e(t,e,i){for(var n=arguments.length>2,s=0;s<e.length;s++)i=n?e[s].call(t,i):e[s].call(t);return n?i:void 0}function i(...t){const e=t=>t&&"object"==typeof t;return t.reduce(((t,n)=>(Object.keys(n).forEach((s=>{const o=t[s],a=n[s];Array.isArray(o)&&Array.isArray(a)?t[s]=o.concat(...a):e(o)&&e(a)?t[s]=i(o,a):t[s]=a})),t)),{})}function n(t,e){if("number"==typeof e)return e;if(void 0===t)return 0;if("string"==typeof e){const t=parseFloat(e);if(!isNaN(t))return t}if(t.states[e]){const i=parseFloat(t.states[e].state);return isNaN(i)?0:i}return 0}function s(t,e,i){if(e.has("config")||i)return!0;for(const i of t._configArray)if(i.entity){const n=e.get("hass");if(n){if(n.states[i.entity]!==t.hass.states[i.entity])return!0;continue}return!0}return!1}function o(t,e,i){const n=t[e],s=t.slice();return s.splice(e,1),s.splice(i,0,n),s}var a,r;function c(t){return t.substr(0,t.indexOf("."))}"function"==typeof SuppressedError&&SuppressedError,function(t){t.language="language",t.system="system",t.comma_decimal="comma_decimal",t.decimal_comma="decimal_comma",t.space_comma="space_comma",t.none="none"}(a||(a={})),function(t){t.language="language",t.system="system",t.am_pm="12",t.twenty_four="24"}(r||(r={}));var l=["closed","locked","off"],h=function(t,e,i,n){n=n||{},i=null==i?{}:i;var s=new Event(e,{bubbles:void 0===n.bubbles||n.bubbles,cancelable:Boolean(n.cancelable),composed:void 0===n.composed||n.composed});return s.detail=i,t.dispatchEvent(s),s},d={alert:"mdi:alert",automation:"mdi:playlist-play",calendar:"mdi:calendar",camera:"mdi:video",climate:"mdi:thermostat",configurator:"mdi:settings",conversation:"mdi:text-to-speech",device_tracker:"mdi:account",fan:"mdi:fan",group:"mdi:google-circles-communities",history_graph:"mdi:chart-line",homeassistant:"mdi:home-assistant",homekit:"mdi:home-automation",image_processing:"mdi:image-filter-frames",input_boolean:"mdi:drawing",input_datetime:"mdi:calendar-clock",input_number:"mdi:ray-vertex",input_select:"mdi:format-list-bulleted",input_text:"mdi:textbox",light:"mdi:lightbulb",mailbox:"mdi:mailbox",notify:"mdi:comment-alert",person:"mdi:account",plant:"mdi:flower",proximity:"mdi:apple-safari",remote:"mdi:remote",scene:"mdi:google-pages",script:"mdi:file-document",sensor:"mdi:eye",simple_alarm:"mdi:bell",sun:"mdi:white-balance-sunny",switch:"mdi:flash",timer:"mdi:timer",updater:"mdi:cloud-upload",vacuum:"mdi:robot-vacuum",water_heater:"mdi:thermometer",weblink:"mdi:open-in-new"};function u(t,e){if(t in d)return d[t];switch(t){case"alarm_control_panel":switch(e){case"armed_home":return"mdi:bell-plus";case"armed_night":return"mdi:bell-sleep";case"disarmed":return"mdi:bell-outline";case"triggered":return"mdi:bell-ring";default:return"mdi:bell"}case"binary_sensor":return e&&"off"===e?"mdi:radiobox-blank":"mdi:checkbox-marked-circle";case"cover":return"closed"===e?"mdi:window-closed":"mdi:window-open";case"lock":return e&&"unlocked"===e?"mdi:lock-open":"mdi:lock";case"media_player":return e&&"off"!==e&&"idle"!==e?"mdi:cast-connected":"mdi:cast";case"zwave":switch(e){case"dead":return"mdi:emoticon-dead";case"sleeping":return"mdi:sleep";case"initializing":return"mdi:timer-sand";default:return"mdi:z-wave"}default:return console.warn("Unable to find icon for domain "+t+" ("+e+")"),"mdi:bookmark"}}var p=function(t){h(window,"haptic",t)},g=function(t,e){return function(t,e,i){void 0===i&&(i=!0);var n,s=c(e),o="group"===s?"homeassistant":s;switch(s){case"lock":n=i?"unlock":"lock";break;case"cover":n=i?"open_cover":"close_cover";break;default:n=i?"turn_on":"turn_off"}return t.callService(o,n,{entity_id:e})}(t,e,l.includes(t.states[e].state))},m=function(t,e,i,n){if(n||(n={action:"more-info"}),!n.confirmation||n.confirmation.exemptions&&n.confirmation.exemptions.some((function(t){return t.user===e.user.id}))||(p("warning"),confirm(n.confirmation.text||"Are you sure you want to "+n.action+"?")))switch(n.action){case"more-info":(i.entity||i.camera_image)&&h(t,"hass-more-info",{entityId:i.entity?i.entity:i.camera_image});break;case"navigate":n.navigation_path&&function(t,e,i){void 0===i&&(i=!1),i?history.replaceState(null,"",e):history.pushState(null,"",e),h(window,"location-changed",{replace:i})}(0,n.navigation_path);break;case"url":n.url_path&&window.open(n.url_path);break;case"toggle":i.entity&&(g(e,i.entity),p("success"));break;case"call-service":if(!n.service)return void p("failure");var s=n.service.split(".",2);e.callService(s[0],s[1],n.service_data,n.target),p("success");break;case"fire-dom-event":h(t,"ll-custom",n)}};
/**
 * @license
 * Copyright 2019 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const f=globalThis,_=f.ShadowRoot&&(void 0===f.ShadyCSS||f.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,v=Symbol(),b=new WeakMap;let $=class{constructor(t,e,i){if(this._$cssResult$=!0,i!==v)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=t,this.t=e}get styleSheet(){let t=this.o;const e=this.t;if(_&&void 0===t){const i=void 0!==e&&1===e.length;i&&(t=b.get(e)),void 0===t&&((this.o=t=new CSSStyleSheet).replaceSync(this.cssText),i&&b.set(e,t))}return t}toString(){return this.cssText}};const y=_?t=>t:t=>t instanceof CSSStyleSheet?(t=>{let e="";for(const i of t.cssRules)e+=i.cssText;return(t=>new $("string"==typeof t?t:t+"",void 0,v))(e)})(t):t
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */,{is:A,defineProperty:w,getOwnPropertyDescriptor:x,getOwnPropertyNames:E,getOwnPropertySymbols:S,getPrototypeOf:C}=Object,k=globalThis,O=k.trustedTypes,T=O?O.emptyScript:"",P=k.reactiveElementPolyfillSupport,N=(t,e)=>t,U={toAttribute(t,e){switch(e){case Boolean:t=t?T:null;break;case Object:case Array:t=null==t?t:JSON.stringify(t)}return t},fromAttribute(t,e){let i=t;switch(e){case Boolean:i=null!==t;break;case Number:i=null===t?null:Number(t);break;case Object:case Array:try{i=JSON.parse(t)}catch(t){i=null}}return i}},R=(t,e)=>!A(t,e),M={attribute:!0,type:String,converter:U,reflect:!1,useDefault:!1,hasChanged:R};Symbol.metadata??=Symbol("metadata"),k.litPropertyMetadata??=new WeakMap;let j=class extends HTMLElement{static addInitializer(t){this._$Ei(),(this.l??=[]).push(t)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(t,e=M){if(e.state&&(e.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(t)&&((e=Object.create(e)).wrapped=!0),this.elementProperties.set(t,e),!e.noAccessor){const i=Symbol(),n=this.getPropertyDescriptor(t,i,e);void 0!==n&&w(this.prototype,t,n)}}static getPropertyDescriptor(t,e,i){const{get:n,set:s}=x(this.prototype,t)??{get(){return this[e]},set(t){this[e]=t}};return{get:n,set(e){const o=n?.call(this);s?.call(this,e),this.requestUpdate(t,o,i)},configurable:!0,enumerable:!0}}static getPropertyOptions(t){return this.elementProperties.get(t)??M}static _$Ei(){if(this.hasOwnProperty(N("elementProperties")))return;const t=C(this);t.finalize(),void 0!==t.l&&(this.l=[...t.l]),this.elementProperties=new Map(t.elementProperties)}static finalize(){if(this.hasOwnProperty(N("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(N("properties"))){const t=this.properties,e=[...E(t),...S(t)];for(const i of e)this.createProperty(i,t[i])}const t=this[Symbol.metadata];if(null!==t){const e=litPropertyMetadata.get(t);if(void 0!==e)for(const[t,i]of e)this.elementProperties.set(t,i)}this._$Eh=new Map;for(const[t,e]of this.elementProperties){const i=this._$Eu(t,e);void 0!==i&&this._$Eh.set(i,t)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(t){const e=[];if(Array.isArray(t)){const i=new Set(t.flat(1/0).reverse());for(const t of i)e.unshift(y(t))}else void 0!==t&&e.push(y(t));return e}static _$Eu(t,e){const i=e.attribute;return!1===i?void 0:"string"==typeof i?i:"string"==typeof t?t.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise((t=>this.enableUpdating=t)),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach((t=>t(this)))}addController(t){(this._$EO??=new Set).add(t),void 0!==this.renderRoot&&this.isConnected&&t.hostConnected?.()}removeController(t){this._$EO?.delete(t)}_$E_(){const t=new Map,e=this.constructor.elementProperties;for(const i of e.keys())this.hasOwnProperty(i)&&(t.set(i,this[i]),delete this[i]);t.size>0&&(this._$Ep=t)}createRenderRoot(){const t=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return((t,e)=>{if(_)t.adoptedStyleSheets=e.map((t=>t instanceof CSSStyleSheet?t:t.styleSheet));else for(const i of e){const e=document.createElement("style"),n=f.litNonce;void 0!==n&&e.setAttribute("nonce",n),e.textContent=i.cssText,t.appendChild(e)}})(t,this.constructor.elementStyles),t}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach((t=>t.hostConnected?.()))}enableUpdating(t){}disconnectedCallback(){this._$EO?.forEach((t=>t.hostDisconnected?.()))}attributeChangedCallback(t,e,i){this._$AK(t,i)}_$ET(t,e){const i=this.constructor.elementProperties.get(t),n=this.constructor._$Eu(t,i);if(void 0!==n&&!0===i.reflect){const s=(void 0!==i.converter?.toAttribute?i.converter:U).toAttribute(e,i.type);this._$Em=t,null==s?this.removeAttribute(n):this.setAttribute(n,s),this._$Em=null}}_$AK(t,e){const i=this.constructor,n=i._$Eh.get(t);if(void 0!==n&&this._$Em!==n){const t=i.getPropertyOptions(n),s="function"==typeof t.converter?{fromAttribute:t.converter}:void 0!==t.converter?.fromAttribute?t.converter:U;this._$Em=n,this[n]=s.fromAttribute(e,t.type)??this._$Ej?.get(n)??null,this._$Em=null}}requestUpdate(t,e,i){if(void 0!==t){const n=this.constructor,s=this[t];if(i??=n.getPropertyOptions(t),!((i.hasChanged??R)(s,e)||i.useDefault&&i.reflect&&s===this._$Ej?.get(t)&&!this.hasAttribute(n._$Eu(t,i))))return;this.C(t,e,i)}!1===this.isUpdatePending&&(this._$ES=this._$EP())}C(t,e,{useDefault:i,reflect:n,wrapped:s},o){i&&!(this._$Ej??=new Map).has(t)&&(this._$Ej.set(t,o??e??this[t]),!0!==s||void 0!==o)||(this._$AL.has(t)||(this.hasUpdated||i||(e=void 0),this._$AL.set(t,e)),!0===n&&this._$Em!==t&&(this._$Eq??=new Set).add(t))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(t){Promise.reject(t)}const t=this.scheduleUpdate();return null!=t&&await t,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(const[t,e]of this._$Ep)this[t]=e;this._$Ep=void 0}const t=this.constructor.elementProperties;if(t.size>0)for(const[e,i]of t){const{wrapped:t}=i,n=this[e];!0!==t||this._$AL.has(e)||void 0===n||this.C(e,void 0,i,n)}}let t=!1;const e=this._$AL;try{t=this.shouldUpdate(e),t?(this.willUpdate(e),this._$EO?.forEach((t=>t.hostUpdate?.())),this.update(e)):this._$EM()}catch(e){throw t=!1,this._$EM(),e}t&&this._$AE(e)}willUpdate(t){}_$AE(t){this._$EO?.forEach((t=>t.hostUpdated?.())),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(t)),this.updated(t)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(t){return!0}update(t){this._$Eq&&=this._$Eq.forEach((t=>this._$ET(t,this[t]))),this._$EM()}updated(t){}firstUpdated(t){}};j.elementStyles=[],j.shadowRootOptions={mode:"open"},j[N("elementProperties")]=new Map,j[N("finalized")]=new Map,P?.({ReactiveElement:j}),(k.reactiveElementVersions??=[]).push("2.1.0");
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const H=globalThis,I=H.trustedTypes,D=I?I.createPolicy("lit-html",{createHTML:t=>t}):void 0,z="$lit$",L=`lit$${Math.random().toFixed(9).slice(2)}$`,V="?"+L,B=`<${V}>`,q=document,F=()=>q.createComment(""),W=t=>null===t||"object"!=typeof t&&"function"!=typeof t,Y=Array.isArray,J="[ \t\n\f\r]",K=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,Z=/-->/g,X=/>/g,G=RegExp(`>|${J}(?:([^\\s"'>=/]+)(${J}*=${J}*(?:[^ \t\n\f\r"'\`<>=]|("|')|))|$)`,"g"),Q=/'/g,tt=/"/g,et=/^(?:script|style|textarea|title)$/i,it=Symbol.for("lit-noChange"),nt=Symbol.for("lit-nothing"),st=new WeakMap,ot=q.createTreeWalker(q,129);function at(t,e){if(!Y(t)||!t.hasOwnProperty("raw"))throw Error("invalid template strings array");return void 0!==D?D.createHTML(e):e}let rt=class t{constructor({strings:e,_$litType$:i},n){let s;this.parts=[];let o=0,a=0;const r=e.length-1,c=this.parts,[l,h]=((t,e)=>{const i=t.length-1,n=[];let s,o=2===e?"<svg>":3===e?"<math>":"",a=K;for(let e=0;e<i;e++){const i=t[e];let r,c,l=-1,h=0;for(;h<i.length&&(a.lastIndex=h,c=a.exec(i),null!==c);)h=a.lastIndex,a===K?"!--"===c[1]?a=Z:void 0!==c[1]?a=X:void 0!==c[2]?(et.test(c[2])&&(s=RegExp("</"+c[2],"g")),a=G):void 0!==c[3]&&(a=G):a===G?">"===c[0]?(a=s??K,l=-1):void 0===c[1]?l=-2:(l=a.lastIndex-c[2].length,r=c[1],a=void 0===c[3]?G:'"'===c[3]?tt:Q):a===tt||a===Q?a=G:a===Z||a===X?a=K:(a=G,s=void 0);const d=a===G&&t[e+1].startsWith("/>")?" ":"";o+=a===K?i+B:l>=0?(n.push(r),i.slice(0,l)+z+i.slice(l)+L+d):i+L+(-2===l?e:d)}return[at(t,o+(t[i]||"<?>")+(2===e?"</svg>":3===e?"</math>":"")),n]})(e,i);if(this.el=t.createElement(l,n),ot.currentNode=this.el.content,2===i||3===i){const t=this.el.content.firstChild;t.replaceWith(...t.childNodes)}for(;null!==(s=ot.nextNode())&&c.length<r;){if(1===s.nodeType){if(s.hasAttributes())for(const t of s.getAttributeNames())if(t.endsWith(z)){const e=h[a++],i=s.getAttribute(t).split(L),n=/([.?@])?(.*)/.exec(e);c.push({type:1,index:o,name:n[2],strings:i,ctor:"."===n[1]?ut:"?"===n[1]?pt:"@"===n[1]?gt:dt}),s.removeAttribute(t)}else t.startsWith(L)&&(c.push({type:6,index:o}),s.removeAttribute(t));if(et.test(s.tagName)){const t=s.textContent.split(L),e=t.length-1;if(e>0){s.textContent=I?I.emptyScript:"";for(let i=0;i<e;i++)s.append(t[i],F()),ot.nextNode(),c.push({type:2,index:++o});s.append(t[e],F())}}}else if(8===s.nodeType)if(s.data===V)c.push({type:2,index:o});else{let t=-1;for(;-1!==(t=s.data.indexOf(L,t+1));)c.push({type:7,index:o}),t+=L.length-1}o++}}static createElement(t,e){const i=q.createElement("template");return i.innerHTML=t,i}};function ct(t,e,i=t,n){if(e===it)return e;let s=void 0!==n?i._$Co?.[n]:i._$Cl;const o=W(e)?void 0:e._$litDirective$;return s?.constructor!==o&&(s?._$AO?.(!1),void 0===o?s=void 0:(s=new o(t),s._$AT(t,i,n)),void 0!==n?(i._$Co??=[])[n]=s:i._$Cl=s),void 0!==s&&(e=ct(t,s._$AS(t,e.values),s,n)),e}let lt=class{constructor(t,e){this._$AV=[],this._$AN=void 0,this._$AD=t,this._$AM=e}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(t){const{el:{content:e},parts:i}=this._$AD,n=(t?.creationScope??q).importNode(e,!0);ot.currentNode=n;let s=ot.nextNode(),o=0,a=0,r=i[0];for(;void 0!==r;){if(o===r.index){let e;2===r.type?e=new ht(s,s.nextSibling,this,t):1===r.type?e=new r.ctor(s,r.name,r.strings,this,t):6===r.type&&(e=new mt(s,this,t)),this._$AV.push(e),r=i[++a]}o!==r?.index&&(s=ot.nextNode(),o++)}return ot.currentNode=q,n}p(t){let e=0;for(const i of this._$AV)void 0!==i&&(void 0!==i.strings?(i._$AI(t,i,e),e+=i.strings.length-2):i._$AI(t[e])),e++}},ht=class t{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(t,e,i,n){this.type=2,this._$AH=nt,this._$AN=void 0,this._$AA=t,this._$AB=e,this._$AM=i,this.options=n,this._$Cv=n?.isConnected??!0}get parentNode(){let t=this._$AA.parentNode;const e=this._$AM;return void 0!==e&&11===t?.nodeType&&(t=e.parentNode),t}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(t,e=this){t=ct(this,t,e),W(t)?t===nt||null==t||""===t?(this._$AH!==nt&&this._$AR(),this._$AH=nt):t!==this._$AH&&t!==it&&this._(t):void 0!==t._$litType$?this.$(t):void 0!==t.nodeType?this.T(t):(t=>Y(t)||"function"==typeof t?.[Symbol.iterator])(t)?this.k(t):this._(t)}O(t){return this._$AA.parentNode.insertBefore(t,this._$AB)}T(t){this._$AH!==t&&(this._$AR(),this._$AH=this.O(t))}_(t){this._$AH!==nt&&W(this._$AH)?this._$AA.nextSibling.data=t:this.T(q.createTextNode(t)),this._$AH=t}$(t){const{values:e,_$litType$:i}=t,n="number"==typeof i?this._$AC(t):(void 0===i.el&&(i.el=rt.createElement(at(i.h,i.h[0]),this.options)),i);if(this._$AH?._$AD===n)this._$AH.p(e);else{const t=new lt(n,this),i=t.u(this.options);t.p(e),this.T(i),this._$AH=t}}_$AC(t){let e=st.get(t.strings);return void 0===e&&st.set(t.strings,e=new rt(t)),e}k(e){Y(this._$AH)||(this._$AH=[],this._$AR());const i=this._$AH;let n,s=0;for(const o of e)s===i.length?i.push(n=new t(this.O(F()),this.O(F()),this,this.options)):n=i[s],n._$AI(o),s++;s<i.length&&(this._$AR(n&&n._$AB.nextSibling,s),i.length=s)}_$AR(t=this._$AA.nextSibling,e){for(this._$AP?.(!1,!0,e);t&&t!==this._$AB;){const e=t.nextSibling;t.remove(),t=e}}setConnected(t){void 0===this._$AM&&(this._$Cv=t,this._$AP?.(t))}},dt=class{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(t,e,i,n,s){this.type=1,this._$AH=nt,this._$AN=void 0,this.element=t,this.name=e,this._$AM=n,this.options=s,i.length>2||""!==i[0]||""!==i[1]?(this._$AH=Array(i.length-1).fill(new String),this.strings=i):this._$AH=nt}_$AI(t,e=this,i,n){const s=this.strings;let o=!1;if(void 0===s)t=ct(this,t,e,0),o=!W(t)||t!==this._$AH&&t!==it,o&&(this._$AH=t);else{const n=t;let a,r;for(t=s[0],a=0;a<s.length-1;a++)r=ct(this,n[i+a],e,a),r===it&&(r=this._$AH[a]),o||=!W(r)||r!==this._$AH[a],r===nt?t=nt:t!==nt&&(t+=(r??"")+s[a+1]),this._$AH[a]=r}o&&!n&&this.j(t)}j(t){t===nt?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,t??"")}},ut=class extends dt{constructor(){super(...arguments),this.type=3}j(t){this.element[this.name]=t===nt?void 0:t}},pt=class extends dt{constructor(){super(...arguments),this.type=4}j(t){this.element.toggleAttribute(this.name,!!t&&t!==nt)}},gt=class extends dt{constructor(t,e,i,n,s){super(t,e,i,n,s),this.type=5}_$AI(t,e=this){if((t=ct(this,t,e,0)??nt)===it)return;const i=this._$AH,n=t===nt&&i!==nt||t.capture!==i.capture||t.once!==i.once||t.passive!==i.passive,s=t!==nt&&(i===nt||n);n&&this.element.removeEventListener(this.name,this,i),s&&this.element.addEventListener(this.name,this,t),this._$AH=t}handleEvent(t){"function"==typeof this._$AH?this._$AH.call(this.options?.host??this.element,t):this._$AH.handleEvent(t)}},mt=class{constructor(t,e,i){this.element=t,this.type=6,this._$AN=void 0,this._$AM=e,this.options=i}get _$AU(){return this._$AM._$AU}_$AI(t){ct(this,t)}};const ft=H.litHtmlPolyfillSupport;ft?.(rt,ht),(H.litHtmlVersions??=[]).push("3.3.0");
/**
 * @license
 * Copyright 2019 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const _t=globalThis,vt=_t.ShadowRoot&&(void 0===_t.ShadyCSS||_t.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,bt=Symbol(),$t=new WeakMap;let yt=class{constructor(t,e,i){if(this._$cssResult$=!0,i!==bt)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=t,this.t=e}get styleSheet(){let t=this.o;const e=this.t;if(vt&&void 0===t){const i=void 0!==e&&1===e.length;i&&(t=$t.get(e)),void 0===t&&((this.o=t=new CSSStyleSheet).replaceSync(this.cssText),i&&$t.set(e,t))}return t}toString(){return this.cssText}};const At=(t,...e)=>{const i=1===t.length?t[0]:e.reduce(((e,i,n)=>e+(t=>{if(!0===t._$cssResult$)return t.cssText;if("number"==typeof t)return t;throw Error("Value passed to 'css' function must be a 'css' function result: "+t+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(i)+t[n+1]),t[0]);return new yt(i,t,bt)},wt=vt?t=>t:t=>t instanceof CSSStyleSheet?(t=>{let e="";for(const i of t.cssRules)e+=i.cssText;return(t=>new yt("string"==typeof t?t:t+"",void 0,bt))(e)})(t):t
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */,{is:xt,defineProperty:Et,getOwnPropertyDescriptor:St,getOwnPropertyNames:Ct,getOwnPropertySymbols:kt,getPrototypeOf:Ot}=Object,Tt=globalThis,Pt=Tt.trustedTypes,Nt=Pt?Pt.emptyScript:"",Ut=Tt.reactiveElementPolyfillSupport,Rt=(t,e)=>t,Mt={toAttribute(t,e){switch(e){case Boolean:t=t?Nt:null;break;case Object:case Array:t=null==t?t:JSON.stringify(t)}return t},fromAttribute(t,e){let i=t;switch(e){case Boolean:i=null!==t;break;case Number:i=null===t?null:Number(t);break;case Object:case Array:try{i=JSON.parse(t)}catch(t){i=null}}return i}},jt=(t,e)=>!xt(t,e),Ht={attribute:!0,type:String,converter:Mt,reflect:!1,useDefault:!1,hasChanged:jt};Symbol.metadata??=Symbol("metadata"),Tt.litPropertyMetadata??=new WeakMap;let It=class extends HTMLElement{static addInitializer(t){this._$Ei(),(this.l??=[]).push(t)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(t,e=Ht){if(e.state&&(e.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(t)&&((e=Object.create(e)).wrapped=!0),this.elementProperties.set(t,e),!e.noAccessor){const i=Symbol(),n=this.getPropertyDescriptor(t,i,e);void 0!==n&&Et(this.prototype,t,n)}}static getPropertyDescriptor(t,e,i){const{get:n,set:s}=St(this.prototype,t)??{get(){return this[e]},set(t){this[e]=t}};return{get:n,set(e){const o=n?.call(this);s?.call(this,e),this.requestUpdate(t,o,i)},configurable:!0,enumerable:!0}}static getPropertyOptions(t){return this.elementProperties.get(t)??Ht}static _$Ei(){if(this.hasOwnProperty(Rt("elementProperties")))return;const t=Ot(this);t.finalize(),void 0!==t.l&&(this.l=[...t.l]),this.elementProperties=new Map(t.elementProperties)}static finalize(){if(this.hasOwnProperty(Rt("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(Rt("properties"))){const t=this.properties,e=[...Ct(t),...kt(t)];for(const i of e)this.createProperty(i,t[i])}const t=this[Symbol.metadata];if(null!==t){const e=litPropertyMetadata.get(t);if(void 0!==e)for(const[t,i]of e)this.elementProperties.set(t,i)}this._$Eh=new Map;for(const[t,e]of this.elementProperties){const i=this._$Eu(t,e);void 0!==i&&this._$Eh.set(i,t)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(t){const e=[];if(Array.isArray(t)){const i=new Set(t.flat(1/0).reverse());for(const t of i)e.unshift(wt(t))}else void 0!==t&&e.push(wt(t));return e}static _$Eu(t,e){const i=e.attribute;return!1===i?void 0:"string"==typeof i?i:"string"==typeof t?t.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise((t=>this.enableUpdating=t)),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach((t=>t(this)))}addController(t){(this._$EO??=new Set).add(t),void 0!==this.renderRoot&&this.isConnected&&t.hostConnected?.()}removeController(t){this._$EO?.delete(t)}_$E_(){const t=new Map,e=this.constructor.elementProperties;for(const i of e.keys())this.hasOwnProperty(i)&&(t.set(i,this[i]),delete this[i]);t.size>0&&(this._$Ep=t)}createRenderRoot(){const t=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return((t,e)=>{if(vt)t.adoptedStyleSheets=e.map((t=>t instanceof CSSStyleSheet?t:t.styleSheet));else for(const i of e){const e=document.createElement("style"),n=_t.litNonce;void 0!==n&&e.setAttribute("nonce",n),e.textContent=i.cssText,t.appendChild(e)}})(t,this.constructor.elementStyles),t}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach((t=>t.hostConnected?.()))}enableUpdating(t){}disconnectedCallback(){this._$EO?.forEach((t=>t.hostDisconnected?.()))}attributeChangedCallback(t,e,i){this._$AK(t,i)}_$ET(t,e){const i=this.constructor.elementProperties.get(t),n=this.constructor._$Eu(t,i);if(void 0!==n&&!0===i.reflect){const s=(void 0!==i.converter?.toAttribute?i.converter:Mt).toAttribute(e,i.type);this._$Em=t,null==s?this.removeAttribute(n):this.setAttribute(n,s),this._$Em=null}}_$AK(t,e){const i=this.constructor,n=i._$Eh.get(t);if(void 0!==n&&this._$Em!==n){const t=i.getPropertyOptions(n),s="function"==typeof t.converter?{fromAttribute:t.converter}:void 0!==t.converter?.fromAttribute?t.converter:Mt;this._$Em=n,this[n]=s.fromAttribute(e,t.type)??this._$Ej?.get(n)??null,this._$Em=null}}requestUpdate(t,e,i){if(void 0!==t){const n=this.constructor,s=this[t];if(i??=n.getPropertyOptions(t),!((i.hasChanged??jt)(s,e)||i.useDefault&&i.reflect&&s===this._$Ej?.get(t)&&!this.hasAttribute(n._$Eu(t,i))))return;this.C(t,e,i)}!1===this.isUpdatePending&&(this._$ES=this._$EP())}C(t,e,{useDefault:i,reflect:n,wrapped:s},o){i&&!(this._$Ej??=new Map).has(t)&&(this._$Ej.set(t,o??e??this[t]),!0!==s||void 0!==o)||(this._$AL.has(t)||(this.hasUpdated||i||(e=void 0),this._$AL.set(t,e)),!0===n&&this._$Em!==t&&(this._$Eq??=new Set).add(t))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(t){Promise.reject(t)}const t=this.scheduleUpdate();return null!=t&&await t,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(const[t,e]of this._$Ep)this[t]=e;this._$Ep=void 0}const t=this.constructor.elementProperties;if(t.size>0)for(const[e,i]of t){const{wrapped:t}=i,n=this[e];!0!==t||this._$AL.has(e)||void 0===n||this.C(e,void 0,i,n)}}let t=!1;const e=this._$AL;try{t=this.shouldUpdate(e),t?(this.willUpdate(e),this._$EO?.forEach((t=>t.hostUpdate?.())),this.update(e)):this._$EM()}catch(e){throw t=!1,this._$EM(),e}t&&this._$AE(e)}willUpdate(t){}_$AE(t){this._$EO?.forEach((t=>t.hostUpdated?.())),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(t)),this.updated(t)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(t){return!0}update(t){this._$Eq&&=this._$Eq.forEach((t=>this._$ET(t,this[t]))),this._$EM()}updated(t){}firstUpdated(t){}};It.elementStyles=[],It.shadowRootOptions={mode:"open"},It[Rt("elementProperties")]=new Map,It[Rt("finalized")]=new Map,Ut?.({ReactiveElement:It}),(Tt.reactiveElementVersions??=[]).push("2.1.0");
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const Dt=globalThis,zt=Dt.trustedTypes,Lt=zt?zt.createPolicy("lit-html",{createHTML:t=>t}):void 0,Vt="$lit$",Bt=`lit$${Math.random().toFixed(9).slice(2)}$`,qt="?"+Bt,Ft=`<${qt}>`,Wt=document,Yt=()=>Wt.createComment(""),Jt=t=>null===t||"object"!=typeof t&&"function"!=typeof t,Kt=Array.isArray,Zt="[ \t\n\f\r]",Xt=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,Gt=/-->/g,Qt=/>/g,te=RegExp(`>|${Zt}(?:([^\\s"'>=/]+)(${Zt}*=${Zt}*(?:[^ \t\n\f\r"'\`<>=]|("|')|))|$)`,"g"),ee=/'/g,ie=/"/g,ne=/^(?:script|style|textarea|title)$/i,se=(t=>(e,...i)=>({_$litType$:t,strings:e,values:i}))(1),oe=Symbol.for("lit-noChange"),ae=Symbol.for("lit-nothing"),re=new WeakMap,ce=Wt.createTreeWalker(Wt,129);function le(t,e){if(!Kt(t)||!t.hasOwnProperty("raw"))throw Error("invalid template strings array");return void 0!==Lt?Lt.createHTML(e):e}const he=(t,e)=>{const i=t.length-1,n=[];let s,o=2===e?"<svg>":3===e?"<math>":"",a=Xt;for(let e=0;e<i;e++){const i=t[e];let r,c,l=-1,h=0;for(;h<i.length&&(a.lastIndex=h,c=a.exec(i),null!==c);)h=a.lastIndex,a===Xt?"!--"===c[1]?a=Gt:void 0!==c[1]?a=Qt:void 0!==c[2]?(ne.test(c[2])&&(s=RegExp("</"+c[2],"g")),a=te):void 0!==c[3]&&(a=te):a===te?">"===c[0]?(a=s??Xt,l=-1):void 0===c[1]?l=-2:(l=a.lastIndex-c[2].length,r=c[1],a=void 0===c[3]?te:'"'===c[3]?ie:ee):a===ie||a===ee?a=te:a===Gt||a===Qt?a=Xt:(a=te,s=void 0);const d=a===te&&t[e+1].startsWith("/>")?" ":"";o+=a===Xt?i+Ft:l>=0?(n.push(r),i.slice(0,l)+Vt+i.slice(l)+Bt+d):i+Bt+(-2===l?e:d)}return[le(t,o+(t[i]||"<?>")+(2===e?"</svg>":3===e?"</math>":"")),n]};class de{constructor({strings:t,_$litType$:e},i){let n;this.parts=[];let s=0,o=0;const a=t.length-1,r=this.parts,[c,l]=he(t,e);if(this.el=de.createElement(c,i),ce.currentNode=this.el.content,2===e||3===e){const t=this.el.content.firstChild;t.replaceWith(...t.childNodes)}for(;null!==(n=ce.nextNode())&&r.length<a;){if(1===n.nodeType){if(n.hasAttributes())for(const t of n.getAttributeNames())if(t.endsWith(Vt)){const e=l[o++],i=n.getAttribute(t).split(Bt),a=/([.?@])?(.*)/.exec(e);r.push({type:1,index:s,name:a[2],strings:i,ctor:"."===a[1]?fe:"?"===a[1]?_e:"@"===a[1]?ve:me}),n.removeAttribute(t)}else t.startsWith(Bt)&&(r.push({type:6,index:s}),n.removeAttribute(t));if(ne.test(n.tagName)){const t=n.textContent.split(Bt),e=t.length-1;if(e>0){n.textContent=zt?zt.emptyScript:"";for(let i=0;i<e;i++)n.append(t[i],Yt()),ce.nextNode(),r.push({type:2,index:++s});n.append(t[e],Yt())}}}else if(8===n.nodeType)if(n.data===qt)r.push({type:2,index:s});else{let t=-1;for(;-1!==(t=n.data.indexOf(Bt,t+1));)r.push({type:7,index:s}),t+=Bt.length-1}s++}}static createElement(t,e){const i=Wt.createElement("template");return i.innerHTML=t,i}}function ue(t,e,i=t,n){if(e===oe)return e;let s=void 0!==n?i._$Co?.[n]:i._$Cl;const o=Jt(e)?void 0:e._$litDirective$;return s?.constructor!==o&&(s?._$AO?.(!1),void 0===o?s=void 0:(s=new o(t),s._$AT(t,i,n)),void 0!==n?(i._$Co??=[])[n]=s:i._$Cl=s),void 0!==s&&(e=ue(t,s._$AS(t,e.values),s,n)),e}class pe{constructor(t,e){this._$AV=[],this._$AN=void 0,this._$AD=t,this._$AM=e}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(t){const{el:{content:e},parts:i}=this._$AD,n=(t?.creationScope??Wt).importNode(e,!0);ce.currentNode=n;let s=ce.nextNode(),o=0,a=0,r=i[0];for(;void 0!==r;){if(o===r.index){let e;2===r.type?e=new ge(s,s.nextSibling,this,t):1===r.type?e=new r.ctor(s,r.name,r.strings,this,t):6===r.type&&(e=new be(s,this,t)),this._$AV.push(e),r=i[++a]}o!==r?.index&&(s=ce.nextNode(),o++)}return ce.currentNode=Wt,n}p(t){let e=0;for(const i of this._$AV)void 0!==i&&(void 0!==i.strings?(i._$AI(t,i,e),e+=i.strings.length-2):i._$AI(t[e])),e++}}class ge{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(t,e,i,n){this.type=2,this._$AH=ae,this._$AN=void 0,this._$AA=t,this._$AB=e,this._$AM=i,this.options=n,this._$Cv=n?.isConnected??!0}get parentNode(){let t=this._$AA.parentNode;const e=this._$AM;return void 0!==e&&11===t?.nodeType&&(t=e.parentNode),t}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(t,e=this){t=ue(this,t,e),Jt(t)?t===ae||null==t||""===t?(this._$AH!==ae&&this._$AR(),this._$AH=ae):t!==this._$AH&&t!==oe&&this._(t):void 0!==t._$litType$?this.$(t):void 0!==t.nodeType?this.T(t):(t=>Kt(t)||"function"==typeof t?.[Symbol.iterator])(t)?this.k(t):this._(t)}O(t){return this._$AA.parentNode.insertBefore(t,this._$AB)}T(t){this._$AH!==t&&(this._$AR(),this._$AH=this.O(t))}_(t){this._$AH!==ae&&Jt(this._$AH)?this._$AA.nextSibling.data=t:this.T(Wt.createTextNode(t)),this._$AH=t}$(t){const{values:e,_$litType$:i}=t,n="number"==typeof i?this._$AC(t):(void 0===i.el&&(i.el=de.createElement(le(i.h,i.h[0]),this.options)),i);if(this._$AH?._$AD===n)this._$AH.p(e);else{const t=new pe(n,this),i=t.u(this.options);t.p(e),this.T(i),this._$AH=t}}_$AC(t){let e=re.get(t.strings);return void 0===e&&re.set(t.strings,e=new de(t)),e}k(t){Kt(this._$AH)||(this._$AH=[],this._$AR());const e=this._$AH;let i,n=0;for(const s of t)n===e.length?e.push(i=new ge(this.O(Yt()),this.O(Yt()),this,this.options)):i=e[n],i._$AI(s),n++;n<e.length&&(this._$AR(i&&i._$AB.nextSibling,n),e.length=n)}_$AR(t=this._$AA.nextSibling,e){for(this._$AP?.(!1,!0,e);t&&t!==this._$AB;){const e=t.nextSibling;t.remove(),t=e}}setConnected(t){void 0===this._$AM&&(this._$Cv=t,this._$AP?.(t))}}class me{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(t,e,i,n,s){this.type=1,this._$AH=ae,this._$AN=void 0,this.element=t,this.name=e,this._$AM=n,this.options=s,i.length>2||""!==i[0]||""!==i[1]?(this._$AH=Array(i.length-1).fill(new String),this.strings=i):this._$AH=ae}_$AI(t,e=this,i,n){const s=this.strings;let o=!1;if(void 0===s)t=ue(this,t,e,0),o=!Jt(t)||t!==this._$AH&&t!==oe,o&&(this._$AH=t);else{const n=t;let a,r;for(t=s[0],a=0;a<s.length-1;a++)r=ue(this,n[i+a],e,a),r===oe&&(r=this._$AH[a]),o||=!Jt(r)||r!==this._$AH[a],r===ae?t=ae:t!==ae&&(t+=(r??"")+s[a+1]),this._$AH[a]=r}o&&!n&&this.j(t)}j(t){t===ae?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,t??"")}}class fe extends me{constructor(){super(...arguments),this.type=3}j(t){this.element[this.name]=t===ae?void 0:t}}class _e extends me{constructor(){super(...arguments),this.type=4}j(t){this.element.toggleAttribute(this.name,!!t&&t!==ae)}}class ve extends me{constructor(t,e,i,n,s){super(t,e,i,n,s),this.type=5}_$AI(t,e=this){if((t=ue(this,t,e,0)??ae)===oe)return;const i=this._$AH,n=t===ae&&i!==ae||t.capture!==i.capture||t.once!==i.once||t.passive!==i.passive,s=t!==ae&&(i===ae||n);n&&this.element.removeEventListener(this.name,this,i),s&&this.element.addEventListener(this.name,this,t),this._$AH=t}handleEvent(t){"function"==typeof this._$AH?this._$AH.call(this.options?.host??this.element,t):this._$AH.handleEvent(t)}}class be{constructor(t,e,i){this.element=t,this.type=6,this._$AN=void 0,this._$AM=e,this.options=i}get _$AU(){return this._$AM._$AU}_$AI(t){ue(this,t)}}const $e=Dt.litHtmlPolyfillSupport;$e?.(de,ge),(Dt.litHtmlVersions??=[]).push("3.3.0");const ye=globalThis;
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */let Ae=class extends It{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){const t=super.createRenderRoot();return this.renderOptions.renderBefore??=t.firstChild,t}update(t){const e=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(t),this._$Do=((t,e,i)=>{const n=i?.renderBefore??e;let s=n._$litPart$;if(void 0===s){const t=i?.renderBefore??null;n._$litPart$=s=new ge(e.insertBefore(Yt(),t),t,void 0,i??{})}return s._$AI(t),s})(e,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return oe}};Ae._$litElement$=!0,Ae.finalized=!0,ye.litElementHydrateSupport?.({LitElement:Ae});const we=ye.litElementPolyfillSupport;we?.({LitElement:Ae}),(ye.litElementVersions??=[]).push("4.2.0");
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const xe=t=>(e,i)=>{void 0!==i?i.addInitializer((()=>{customElements.define(t,e)})):customElements.define(t,e)};(()=>{let n,a,r=[xe("bar-card-editor")],c=[],l=Ae;(class extends l{static{a=this}static{const i="function"==typeof Symbol&&Symbol.metadata?Object.create(l[Symbol.metadata]??null):void 0;t(null,n={value:a},r,{kind:"class",name:a.name,metadata:i},null,c),a=n.value,i&&Object.defineProperty(a,Symbol.metadata,{enumerable:!0,configurable:!0,writable:!0,value:i}),e(a,c)}hass;_config={animation:void 0,attribute:void 0,color:"",columns:0,complementary:!1,decimal:void 0,direction:"",entities:void 0,entity_row:!1,entity:"",height:"",icon:void 0,limit_value:!1,max:"",min:"",name:"",positions:void 0,severity:void 0,sort:"",stack:"",target:void 0,title:"",type:"",unit_of_measurement:"",width:""};_toggle;_dragEntityIndex=null;_dragOriginalIndex=null;_dragRowElement=null;_dragStartClientY=0;_dragLastDeltaY=0;_dragRowOriginalRects=[];_configArray=[];_entityOptionsArray=[];_options;shouldUpdate(t){return s(this,t,!0)}setConfig(t){this._config=JSON.parse(JSON.stringify(t)),t.entity||t.entities||(this._config.entity="none"),this._config.entity&&!this._config.entities&&(this._configArray.push({entity:t.entity}),this._config.entities=[{entity:t.entity}]),this._configArray=function(t){const e=[];if(t.entities){for(const n of t.entities)if("string"==typeof n){const t=i({},{entity:n});e.push(t)}else if("object"==typeof n){const t=i({},n);e.push(t)}}else e.push(t);return e}(this._config),this._config.animation&&0===Object.entries(this._config.animation).length&&delete this._config.animation,this._config.positions&&0===Object.entries(this._config.positions).length&&delete this._config.positions;for(const t of this._configArray)t.animation&&0===Object.entries(t.animation).length&&delete t.animation,t.positions&&0===Object.entries(t.positions).length&&delete t.positions;this._config.entities=this._configArray;const e={icon:"format-list-numbered",name:"Bar",secondary:"Direction, name, icon, color and size.",show:!1},n={icon:"numeric",name:"Value",secondary:"Range, decimals, unit and how the value is shown.",show:!1},s={icon:"card-bulleted",name:"Card",secondary:"Title, layout, sorting and update rate.",show:!1},o={icon:"arrow-expand-horizontal",name:"Positions",secondary:"Where the icon, name, value and indicator appear.",show:!1},a={icon:"exclamation-thick",name:"Severity",secondary:"Define bar colors based on value.",show:!1},r={icon:"animation",name:"Animation",secondary:"Animate the bar when the value changes.",show:!1},c={show:!1,options:{positions:{...o},bar:{...e},value:{...n},severity:{...a},actions:{icon:"gesture-tap",name:"Actions",secondary:"Coming soon... Use code editor for Actions.",show:!1},animation:{...r}}};for(;this._entityOptionsArray.length<this._configArray.length;)this._entityOptionsArray.push({...c});this._options||(this._options={entities:{icon:"tune",name:"Entities",secondary:"Manage card entities.",show:!0,options:{entities:this._entityOptionsArray}},appearance:{icon:"palette",name:"Appearance",secondary:"Customize the global name, icon, etc.",show:!1,options:{positions:o,bar:e,value:n,card:s,severity:a,animation:r}}}),this.requestUpdate()}render(){return this.hass&&this._config&&this._options?se`
      ${this._createAppearanceElement()} ${this._createEntitiesElement()}
    `:se``}_createActionsElement(t){const e=this._options?.entities.options.entities[t].options.actions;return se`
      <div class="sub-category" style="opacity: 0.5;">
        <div>
          <div class="row">
            <ha-icon .icon=${`mdi:${e.icon}`}></ha-icon>
            <div class="title">${e.name}</div>
          </div>
          <div class="secondary">${e.secondary}</div>
        </div>
      </div>
    `}_createEntitiesValues(){if(!this.hass||!this._config)return[se``];const t=this._options.entities,e=[];for(const i of this._configArray){const n=this._configArray.indexOf(i);e.push(se`
        <div class="sub-category entity-row" style="display: flex; flex-direction: row; align-items: center;">
          <ha-icon
            class="ha-icon-large drag-handle"
            icon="mdi:drag-horizontal-variant"
            @pointerdown=${this._entityDragStart}
            @pointermove=${this._entityDragMove}
            @pointerup=${this._entityDragEnd}
            @pointercancel=${this._entityDragEnd}
            .index=${n}
          ></ha-icon>
          <div class="value" style="flex-grow: 1;">
            <ha-entity-picker
              allow-custom-entity
              @value-changed=${this._valueChanged}
              .configAttribute=${"entity"}
              .configObject=${this._configArray[n]}
              .hass=${this.hass}
              .value=${i.entity}
            >
            </ha-entity-picker>
          </div>
          <ha-icon
            class="ha-icon-large"
            icon="mdi:close"
            @click=${this._removeEntity}
            .configAttribute=${"entity"}
            .configArray=${"entities"}
            .configIndex=${n}
          ></ha-icon>
          <ha-icon
            class="ha-icon-large"
            icon="mdi:pencil"
            @click=${this._toggleThing}
            .options=${t.options.entities[n]}
            .optionsTarget=${t.options.entities}
            .index=${n}
          ></ha-icon>
        </div>
        ${t.options.entities[n].show?se`
              <div class="options">
                ${this._createBarElement(n)} ${this._createValueElement(n)}
                ${this._createPositionsElement(n)} ${this._createSeverityElement(n)}
                ${this._createAnimationElement(n)} ${this._createActionsElement(n)}
              </div>
            `:""}
      `)}return e}_createEntitiesElement(){if(!this.hass||!this._config)return se``;const t=this._options.entities;return se`
      <div class="card-config">
        <div class="option" @click=${this._toggleThing} .options=${t} .optionsTarget=${this._options}>
          <div class="row">
            <ha-icon .icon=${`mdi:${t.icon}`}></ha-icon>
            <div class="title">${t.name}</div>
            <ha-icon .icon=${t.show?"mdi:chevron-up":"mdi:chevron-down"} style="margin-left: auto;"></ha-icon>
          </div>
          <div class="secondary">${t.secondary}</div>
        </div>
        ${t.show?se`
              <div class="card-background" style="max-height: 400px; overflow: auto;">
                ${this._createEntitiesValues()}
                <div class="sub-category" style="display: flex; flex-direction: column; align-items: flex-end;">
                  <ha-icon
                    class="ha-icon-large"
                    icon="mdi:plus-circle"
                    @click=${this._addEntity}
                    .configArray=${this._configArray}
                    .configAddValue=${"entity"}
                    .sourceArray=${this._config.entities}
                  ></ha-icon>
                </div>
              </div>
            `:""}
      </div>
    `}_createAppearanceElement(){if(!this.hass)return se``;const t=this._options.appearance;return se`
        <div class="option" @click=${this._toggleThing} .options=${t} .optionsTarget=${this._options}>
          <div class="row">
            <ha-icon .icon=${`mdi:${t.icon}`}></ha-icon>
            <div class="title">${t.name}</div>
            <ha-icon
              .icon=${t.show?"mdi:chevron-up":"mdi:chevron-down"}
              style="margin-left: auto;"
            ></ha-icon>
          </div>
          <div class="secondary">${t.secondary}</div>
        </div>
        ${t.show?se`
                <div class="card-background">
                  ${this._createCardElement()} ${this._createBarElement(null)} ${this._createValueElement(null)}
                  ${this._createPositionsElement(null)} ${this._createSeverityElement(null)}
                  ${this._createAnimationElement(null)}
                </div>
              `:""}
      </div>`}_help(t){return se`<span class="field-help">${t}</span>`}_globalValue(t){return t.split(".").reduce(((t,e)=>null==t?void 0:t[e]),this._config)}_createBarElement(t){let e,i;return null!==t?(e=this._options.entities.options.entities[t].options.bar,i=this._configArray[t]):(e=this._options.appearance.options.bar,i=this._config),se`
      <div class="category" id="bar">
        <div
          class="sub-category"
          @click=${this._toggleThing}
          .options=${e}
          .optionsTarget=${this._options.appearance.options}
        >
          <div class="row">
            <ha-icon .icon=${`mdi:${e.icon}`}></ha-icon>
            <div class="title">${e.name}</div>
            <ha-icon .icon=${e.show?"mdi:chevron-up":"mdi:chevron-down"} style="margin-left: auto;"></ha-icon>
          </div>
          <div class="secondary">${e.secondary}</div>
        </div>
        ${e.show?se`
              <div class="value">
                <div>
                  <label class="field-label"
                    >Direction
                    <select
                      .value=${i.direction?i.direction:""}
                      @change=${this._valueChanged}
                      .configObject=${i}
                      .configAttribute=${"direction"}
                      .ignoreNull=${!0}
                    >
                      <option value="">-</option>
                      <option value="right">right</option>
                      <option value="up">up</option>
                    </select>
                    ${this._help("Fill direction: right = horizontal bar, up = vertical bar. More directions (left, down, -reverse) are available in YAML.")}
                  </label>
                  ${i.direction?se`
                        <ha-icon
                          class="ha-icon-large"
                          icon="mdi:close"
                          @click=${this._valueChanged}
                          .value=${""}
                          .configAttribute=${"direction"}
                          .configObject=${i}
                        ></ha-icon>
                      `:""}
                  ${null!==t&&!i.direction&&this._globalValue("direction")?se`<span class="global-hint">(inherited: ${this._globalValue("direction")})</span>`:""}
                </div>
                ${null!==t?se`
                      <label class="field-label"
                        >Name
                        <input
                          type="text"
                          .value="${i.name?i.name:""}"
                          .configAttribute=${"name"}
                          .configObject=${i}
                          @input=${this._valueChanged}
                        />
                        ${this._help("Custom name. Empty = the entity's friendly name.")}
                      </label>
                    `:""}
                <div class="value-row">
                  <label class="field-label"
                    >Icon
                    <input
                      type="text"
                      placeholder="${null!==t?this._globalValue("icon")??"":""}"
                      .value="${i.icon?i.icon:""}"
                      .configAttribute=${"icon"}
                      .configObject=${i}
                      @input=${this._valueChanged}
                    />
                    ${this._help("For example mdi:flash. Empty = the entity's icon.")}
                  </label>
                  <label class="field-label"
                    >Color
                    <input
                      type="text"
                      placeholder="${null!==t?this._globalValue("color")??"":""}"
                      .value="${i.color?i.color:""}"
                      .configAttribute=${"color"}
                      .configObject=${i}
                      @input=${this._valueChanged}
                    />
                    ${this._help("Any CSS color, e.g. #3498db or red. Severity rules override it.")}
                  </label>
                </div>
                <div class="value-row">
                  <label class="field-label"
                    >Height
                    <input
                      type="text"
                      placeholder="${null!==t?this._globalValue("height")??"":""}"
                      .value="${i.height?i.height:""}"
                      .configAttribute=${"height"}
                      .configObject=${i}
                      @input=${this._valueChanged}
                    />
                    ${this._help("Bar height including unit, e.g. 40px (default).")}
                  </label>
                  <label class="field-label"
                    >Width
                    <input
                      type="text"
                      placeholder="${null!==t?this._globalValue("width")??"":""}"
                      .value="${i.width?i.width:""}"
                      .configAttribute=${"width"}
                      .configObject=${i}
                      @input=${this._valueChanged}
                    />
                    ${this._help("Bar width, e.g. 80% or 200px (default 100%).")}
                  </label>
                </div>
              </div>
            `:""}
      </div>
    `}_createAnimationElement(t){let e,i;return null!==t?(e=this._options.entities.options.entities[t].options.animation,i=this._configArray[t]):(e=this._options.appearance.options.animation,i=this._config),i.animation={...i.animation},se`
      <div class="category" id="bar">
        <div
          class="sub-category"
          @click=${this._toggleThing}
          .options=${e}
          .optionsTarget=${this._options.appearance.options}
        >
          <div class="row">
            <ha-icon .icon=${`mdi:${e.icon}`}></ha-icon>
            <div class="title">${e.name}</div>
            <ha-icon .icon=${e.show?"mdi:chevron-up":"mdi:chevron-down"} style="margin-left: auto;"></ha-icon>
          </div>
          <div class="secondary">${e.secondary}</div>
        </div>
        ${e.show?se`
                <div class="value">
                  <div>
                    <label class="field-label"
                      >State
                      <select
                        .value=${i.animation.state?i.animation.state:""}
                        @change=${this._valueChanged}
                        .configAttribute=${"state"}
                        .configObject=${i.animation}
                        .index=${t}
                        .ignoreNull=${!0}
                      >
                        <option value="">-</option>
                        <option value="on">on</option>
                        <option value="off">off</option>
                      </select>
                      ${this._help("on = a moving stripe shows the direction of the last change, like a charging battery.")}
                    </label>
                    ${i.animation.state?se`
                          <ha-icon
                            class="ha-icon-large"
                            icon="mdi:close"
                            @click=${this._valueChanged}
                            .value=${""}
                            .configAttribute=${"state"}
                            .configObject=${i.animation}
                            .index=${t}
                          ></ha-icon>
                        `:""}
                    ${null!==t&&!i.animation.state&&this._globalValue("animation.state")?se`<span class="global-hint">(inherited: ${this._globalValue("animation.state")})</span>`:""}
                  </div>
                  <label class="field-label"
                    >Speed
                    <input
                      type="number"
                      class="field-number"
                      placeholder="${null!==t?this._globalValue("animation.speed")??"":""}"
                      .value="${i.animation.speed?i.animation.speed:""}"
                      @input=${this._valueChanged}
                      .configAttribute=${"speed"}
                      .configObject=${i.animation}
                      .index=${t}
                    />
                    ${this._help("Duration of one animation cycle in seconds (default 5). Higher is slower.")}
                  </label>
                </div>
              `:""}
      </div>
    `}_createSeverityElement(t){let e,i;null!==t?(e=this._options.entities.options.entities[t].options.severity,i=this._configArray[t]):(e=this._options.appearance.options.severity,i=this._config);const n=i.severity?i.severity.length:0;return se`
      <div class="category" id="bar">
        <div
          class="sub-category"
          @click=${this._toggleThing}
          .options=${e}
          .optionsTarget=${this._options.appearance.options}
        >
          <div class="row">
            <ha-icon .icon=${`mdi:${e.icon}`}></ha-icon>
            <div class="title">${e.name}</div>
            <ha-icon .icon=${e.show?"mdi:chevron-up":"mdi:chevron-down"} style="margin-left: auto;"></ha-icon>
          </div>
          <div class="secondary">${e.secondary}</div>
        </div>
        ${e.show?se`
              <div class="card-background" style="overflow: auto; max-height: 420px;">
                <div class="section-help">
                  Each rule colors the bar when the value is between From and To (both included). If rules overlap,
                  the last one wins. The optional icon replaces the bar's icon.
                </div>
                ${null!==t&&this._config.severity?.length?se`<div class="secondary">Global severity rules also apply (merged, not replaced).</div>`:""}
                ${n>0?se`
                      ${this._createSeverityValues(t)}
                    `:""}
                <div class="sub-category" style="display: flex; flex-direction: column; align-items: flex-end;">
                  <ha-icon class="ha-icon-large" icon="mdi:plus-circle" @click=${this._addSeverity} .index=${t}></ha-icon>
                </div>
              </div>
            `:""}
      </div>
    `}_createSeverityValues(t){let e;e=null===t?this._config:this._configArray[t];const i=[];for(const n of e.severity){const s=e.severity.indexOf(n);i.push(se`
        <div class="sub-category" style="display: flex; flex-direction: row; align-items: center;">
          <div class="value">
            <div style="display:flex;">
              <label class="field-label"
                >From
                <input
                  type="number"
                  class="field-number"
                  .value="${n.from||0===n.from?n.from:""}"
                  .severityAttribute=${"from"}
                  .index=${t}
                  .severityIndex=${s}
                  @input=${this._updateSeverity}
                />
              </label>
              <label class="field-label"
                >To
                <input
                  type="number"
                  class="field-number"
                  .value="${n.to?n.to:""}"
                  .severityAttribute=${"to"}
                  .index=${t}
                  .severityIndex=${s}
                  @input=${this._updateSeverity}
                />
              </label>
            </div>
            <div style="display:flex;">
              <label class="field-label"
                >Color
                <div style="display: flex; align-items: center; gap: 4px;">
                  <input
                    type="text"
                    .value="${n.color?n.color:""}"
                    .severityAttribute=${"color"}
                    .index=${t}
                    .severityIndex=${s}
                    @input=${this._updateSeverity}
                  />
                  <input
                    type="color"
                    class="color-swatch"
                    title="Pick a color"
                    .value="${/^#[0-9a-fA-F]{6}$/.test(n.color)?n.color:"#ffffff"}"
                    .severityAttribute=${"color"}
                    .index=${t}
                    .severityIndex=${s}
                    @input=${this._updateSeverity}
                  />
                </div>
              </label>
              <label class="field-label"
                >Icon
                <input
                  type="text"
                  .value="${n.icon?n.icon:""}"
                  .severityAttribute=${"icon"}
                  .index=${t}
                  .severityIndex=${s}
                  @input=${this._updateSeverity}
                />
              </label>
            </div>
            <ha-switch
              .checked=${!!n.hide}
              .severityAttribute=${"hide"}
              .index=${t}
              .severityIndex=${s}
              .value=${!n.hide}
              @change=${this._updateSeverity}
              >Hide</ha-switch
            >
          </div>
          <div style="display: flex;">
            ${0!==s?se`
                  <ha-icon
                    class="ha-icon-large"
                    icon="mdi:arrow-up"
                    @click=${this._moveSeverity}
                    .configDirection=${"up"}
                    .index=${t}
                    .severityIndex=${s}
                  ></ha-icon>
                `:se`
                  <ha-icon icon="mdi:arrow-up" style="opacity: 25%;" class="ha-icon-large"></ha-icon>
                `}
            ${s!==e.severity.length-1?se`
                  <ha-icon
                    class="ha-icon-large"
                    icon="mdi:arrow-down"
                    @click=${this._moveSeverity}
                    .configDirection=${"down"}
                    .index=${t}
                    .severityIndex=${s}
                  ></ha-icon>
                `:se`
                  <ha-icon icon="mdi:arrow-down" style="opacity: 25%;" class="ha-icon-large"></ha-icon>
                `}
            <ha-icon
              class="ha-icon-large"
              icon="mdi:close"
              @click=${this._removeSeverity}
              .index=${t}
              .severityIndex=${s}
            ></ha-icon>
          </div>
        </div>
      `)}return i}_createCardElement(){if(!this.hass)return se``;const t=this._config,e=this._options.appearance.options.card;return se`
      <div class="category" id="card">
        <div
          class="sub-category"
          @click=${this._toggleThing}
          .options=${e}
          .optionsTarget=${this._options.appearance.options}
        >
          <div class="row">
            <ha-icon .icon=${`mdi:${e.icon}`}></ha-icon>
            <div class="title">${e.name}</div>
            <ha-icon .icon=${e.show?"mdi:chevron-up":"mdi:chevron-down"} style="margin-left: auto;"></ha-icon>
          </div>
          <div class="secondary">${e.secondary}</div>
        </div>
        ${e.show?se`
              <div class="value-container">
                <label class="field-label"
                  >Header Title
                  <input
                    type="text"
                    .value="${t.title?t.title:""}"
                    .configObject=${t}
                    .configAttribute=${"title"}
                    @input=${this._valueChanged}
                  />
                  ${this._help("Title shown at the top of the card. Leave empty for no header.")}
                </label>
                <label class="field-label"
                  >Columns
                  <input
                    type="number"
                    class="field-number"
                    .value=${t.columns?t.columns:""}
                    .configObject=${t}
                    .configAttribute=${"columns"}
                    @input=${this._valueChanged}
                  />
                  ${this._help("Number of bars side by side per row (default 1).")}
                </label>
                <div>
                  <div class="switch-field">
                    <ha-switch
                    .checked=${!!t.entity_row}
                    .configAttribute=${"entity_row"}
                    .configObject=${t}
                    .value=${!t.entity_row}
                    @change=${this._valueChanged}
                    >Entity Row</ha-switch
                  >
                    ${this._help("Removes the card background, for use inside an Entities card.")}
                  </div>
                </div>
                <label class="field-label"
                  >Sort
                  <select
                    .value=${t.sort?t.sort:""}
                    @change=${this._valueChanged}
                    .configObject=${t}
                    .configAttribute=${"sort"}
                  >
                    <option value="">-</option>
                    <option value="asc">asc</option>
                    <option value="desc">desc</option>
                  </select>
                  ${this._help("Order bars by how full they are: asc = emptiest first, desc = fullest first. Empty keeps the entity order.")}
                </label>
                <label class="field-label"
                  >Sort Limit
                  <input
                    type="number"
                    class="field-number"
                    min="0"
                    .value=${t.sort_limit?t.sort_limit:""}
                    @input=${this._valueChanged}
                    .configObject=${t}
                    .configAttribute=${"sort_limit"}
                  />
                  ${this._help("Only show the first N bars after sorting. Requires Sort.")}
                </label>
                <label class="field-label"
                  >Min Update Interval (s)
                  <input
                    type="number"
                    class="field-number"
                    min="0"
                    .value=${t.min_update_interval?t.min_update_interval:""}
                    @input=${this._valueChanged}
                    .configObject=${t}
                    .configAttribute=${"min_update_interval"}
                  />
                  ${this._help("Minimum seconds between two redraws, so fast-changing sensors don't make the card jump around. Empty = redraw on every change.")}
                </label>
              </div>
            `:""}
      </div>
    `}_createPositionsValues(t){let e;e=null===t?this._config:this._configArray[t],e.positions={...e.positions};const i=[],n={icon:"The entity icon.",indicator:"▲ / ▼ arrow showing whether the value went up or down.",name:"The entity name.",minmax:"The min and max values at the ends of the bar.",value:"The current value."},s=Object.keys({icon:"outside",indicator:"outside",name:"inside",minmax:"off",value:"inside"});for(const o of s)i.push(se`
          <div class="value">
            <label class="field-label"
              >${o}
              <select
                .value=${e.positions[o]?e.positions[o]:""}
                @change=${this._valueChanged}
                .configAttribute=${o}
                .configObject=${e.positions}
                .ignoreNull=${!0}
              >
                <option value="">-</option>
                <option value="inside">inside</option>
                <option value="outside">outside</option>
                <option value="off">off</option>
              </select>
              ${this._help(n[o])}
            </label>
            ${e.positions[o]?se`
                  <ha-icon
                    class="ha-icon-large"
                    icon="mdi:close"
                    @click=${this._valueChanged}
                    .value=${""}
                    .configAttribute=${o}
                    .configObject=${e.positions}
                  ></ha-icon>
                `:""}
            ${null!==t&&!e.positions[o]&&this._globalValue(`positions.${o}`)?se`<span class="global-hint">(inherited: ${this._globalValue(`positions.${o}`)})</span>`:""}
          </div>
        `);return i}_createPositionsElement(t){if(!this.hass)return se``;let e;return e=null===t?this._options.appearance.options.positions:this._options.entities.options.entities[t].options.positions,se`
      <div class="category">
        <div
          class="sub-category"
          @click=${this._toggleThing}
          .options=${e}
          .optionsTarget=${this._options.appearance.options}
        >
          <div class="row">
            <ha-icon .icon=${`mdi:${e.icon}`}></ha-icon>
            <div class="title">${e.name}</div>
            <ha-icon .icon=${e.show?"mdi:chevron-up":"mdi:chevron-down"} style="margin-left: auto;"></ha-icon>
          </div>
          <div class="secondary">${e.secondary}</div>
        </div>
        ${e.show?se`
              <div class="section-help">inside = on the bar, outside = next to the bar, off = hidden.</div>
              <div class="positions-grid">${this._createPositionsValues(t)}</div>
            `:""}
      </div>
    `}_createValueElement(t){if(!this.hass)return se``;let e,i;return null!==t?(e=this._options.entities.options.entities[t].options.value,i=this._configArray[t]):(e=this._options.appearance.options.value,i=this._config),se`
      <div class="category" id="value">
        <div
          class="sub-category"
          @click=${this._toggleThing}
          .options=${e}
          .optionsTarget=${this._options.appearance.options}
        >
          <div class="row">
            <ha-icon .icon=${`mdi:${e.icon}`}></ha-icon>
            <div class="title">${e.name}</div>
            <ha-icon .icon=${e.show?"mdi:chevron-up":"mdi:chevron-down"} style="margin-left: auto;"></ha-icon>
          </div>
          <div class="secondary">${e.secondary}</div>
        </div>
        ${e.show?se`
              <div class="value">
                <div class="value-row">
                  <div class="switch-field">
                    <ha-switch
                    .checked=${!!i.limit_value}
                    .configAttribute=${"limit_value"}
                    .configObject=${i}
                    .value=${!i.limit_value}
                    @change=${this._valueChanged}
                    >Limit Value</ha-switch
                  >
                  ${null!==t&&!i.limit_value&&this._globalValue("limit_value")?se`<span class="global-hint">(inherited: on)</span>`:""}
                    ${this._help("Clamp the displayed value to the min–max range.")}
                  </div>
                  <div class="switch-field">
                    <ha-switch
                    .checked=${!!i.complementary}
                    .configAttribute=${"complementary"}
                    .configObject=${i}
                    .value=${!i.complementary}
                    @change=${this._valueChanged}
                    >Complementary</ha-switch
                  >
                  ${null!==t&&!i.complementary&&this._globalValue("complementary")?se`<span class="global-hint">(inherited: on)</span>`:""}
                    ${this._help("Show the remaining amount (max − value) instead of the value.")}
                  </div>
                </div>
                <div class="value-row">
                  <label class="field-label"
                    >Decimal
                    <input
                      type="number"
                      class="field-number"
                      placeholder="${null!==t?this._globalValue("decimal")??"":""}"
                      .value="${i.decimal?i.decimal:""}"
                      .configAttribute=${"decimal"}
                      .configObject=${i}
                      @input=${this._valueChanged}
                    />
                    ${this._help("Number of decimals to display.")}
                  </label>
                  <label class="field-label"
                    >Min
                    <input
                      type="number"
                      class="field-number"
                      placeholder="${null!==t?this._globalValue("min")??"":""}"
                      .value="${i.min?i.min:""}"
                      .configAttribute=${"min"}
                      .configObject=${i}
                      @input=${this._valueChanged}
                    />
                    ${this._help("Value of an empty bar (default 0).")}
                  </label>
                  <label class="field-label"
                    >Max
                    <input
                      type="number"
                      class="field-number"
                      placeholder="${null!==t?this._globalValue("max")??"":""}"
                      .value="${i.max?i.max:""}"
                      .configAttribute=${"max"}
                      .configObject=${i}
                      @input=${this._valueChanged}
                    />
                    ${this._help("Value of a full bar (default 100).")}
                  </label>
                  <label class="field-label"
                    >Target
                    <input
                      type="number"
                      class="field-number"
                      placeholder="${null!==t?this._globalValue("target")??"":""}"
                      .value="${i.target?i.target:""}"
                      .configAttribute=${"target"}
                      .configObject=${i}
                      @input=${this._valueChanged}
                    />
                    ${this._help("Draws a marker on the bar at this value.")}
                  </label>
                </div>
                <div class="value-row">
                  <label class="field-label"
                    >Unit of Measurement
                    <input
                      type="text"
                      placeholder="${null!==t?this._globalValue("unit_of_measurement")??"":""}"
                      .value="${i.unit_of_measurement?i.unit_of_measurement:""}"
                      .configAttribute=${"unit_of_measurement"}
                      .configObject=${i}
                      @input=${this._valueChanged}
                    />
                    ${this._help("Unit shown after the value. Empty = the entity's unit.")}
                  </label>
                  <label class="field-label"
                    >Attribute
                    <input
                      type="text"
                      placeholder="${null!==t?this._globalValue("attribute")??"":""}"
                      .value="${i.attribute?i.attribute:""}"
                      .configAttribute=${"attribute"}
                      .configObject=${i}
                      @input=${this._valueChanged}
                    />
                    ${this._help("Use this attribute of the entity instead of its state, e.g. battery_level.")}
                  </label>
                </div>
              </div>
            `:""}
      </div>
    `}_toggleThing(t){const e=t.target.options,i=!e.show;if(t.target.optionsTarget)if(Array.isArray(t.target.optionsTarget))for(const e of t.target.optionsTarget)e.show=!1;else for(const[e]of Object.entries(t.target.optionsTarget))t.target.optionsTarget[e].show=!1;e.show=i,this._toggle=!this._toggle,this.requestUpdate()}_addEntity(t){if(!this._config||!this.hass)return;const e=t.target;let i;i=e.configAddObject?e.configAddObject:{[e.configAddValue]:""};const n=e.configArray.slice();n.push(i),this._config.entities=n,h(this,"config-changed",{config:this._config})}_getEntityRowElements(){return Array.from(this.shadowRoot?.querySelectorAll(".entity-row")??[])}_entityDragStart(t){const e=t.currentTarget,i=e.closest(".entity-row");!i||void 0!==t.button&&0!==t.button||(t.preventDefault(),this._dragEntityIndex=e.index,this._dragOriginalIndex=e.index,this._dragRowElement=i,this._dragStartClientY=t.clientY,this._dragLastDeltaY=0,this._dragRowOriginalRects=this._getEntityRowElements().map((t=>t.getBoundingClientRect())),e.setPointerCapture(t.pointerId),i.classList.add("dragging"))}_applyDragTransform(){if(null===this._dragEntityIndex||null===this._dragOriginalIndex||!this._dragRowElement)return;const t=this._dragRowOriginalRects[this._dragOriginalIndex]?.top,e=this._dragRowOriginalRects[this._dragEntityIndex]?.top;void 0!==t&&void 0!==e&&(this._dragRowElement.style.transform=`translateY(${t+this._dragLastDeltaY-e}px)`)}_entityDragMove(t){if(null===this._dragEntityIndex||null===this._dragOriginalIndex||!this._dragRowElement)return;this._dragLastDeltaY=t.clientY-this._dragStartClientY,this._applyDragTransform();const e=this._dragRowOriginalRects[this._dragOriginalIndex];if(!e)return;const i=e.top+e.height/2+this._dragLastDeltaY;let n=0;this._dragRowOriginalRects.forEach(((t,e)=>{const s=t.top+t.height/2,o=this._dragRowOriginalRects[n].top+this._dragRowOriginalRects[n].height/2;Math.abs(s-i)<Math.abs(o-i)&&(n=e)})),n!==this._dragEntityIndex&&(this._reorderEntities(this._dragEntityIndex,n),this._dragEntityIndex=n)}_reorderEntities(t,e){if(!this._config)return;const i=new Map;this._getEntityRowElements().forEach(((t,e)=>{const n=this._configArray[e];n&&i.set(n,t.getBoundingClientRect())})),this._configArray=o(this._configArray,t,e),this._config.entities=this._configArray,this.requestUpdate(),this.updateComplete.then((()=>{const t=this._configArray[e];this._getEntityRowElements().forEach(((e,n)=>{const s=this._configArray[n];if(s===t)return this._dragRowElement=e,e.classList.add("dragging"),e.style.transition="none",void this._applyDragTransform();const o=s&&i.get(s);if(!o)return;const a=e.getBoundingClientRect(),r=o.top-a.top;r&&(e.style.transition="none",e.style.transform=`translateY(${r}px)`,requestAnimationFrame((()=>{e.style.transition="transform 150ms ease",e.style.transform=""})))}))}))}_entityDragEnd(t){const e=t.currentTarget;null!==this._dragEntityIndex&&(e.hasPointerCapture?.(t.pointerId)&&e.releasePointerCapture(t.pointerId),this._getEntityRowElements().forEach((t=>{t.style.transition="",t.style.transform="",t.classList.remove("dragging")})),this._dragEntityIndex=null,this._dragOriginalIndex=null,this._dragRowElement=null,this._dragRowOriginalRects=[],h(this,"config-changed",{config:this._config}))}_removeEntity(t){if(!this._config||!this.hass)return;const e=t.target,i=[];let n=0;for(const t of this._configArray)e.configIndex!==n&&i.push(t),n++;const s={[e.configArray]:i};this._config=Object.assign(this._config,s),h(this,"config-changed",{config:this._config})}_addSeverity(t){if(!this._config||!this.hass)return;const e=t.target;let i;i=null===e.index?this._config.severity:this._config.entities[e.index].severity,i||(i=[]);const n=i.slice();n.push({from:"",to:"",color:""}),null===e.index?this._config.severity=n:this._configArray[e.index].severity=n,this._config.entities=this._configArray,h(this,"config-changed",{config:this._config})}_moveSeverity(t){if(!this._config||!this.hass)return;const e=t.target;let i;i=null===e.index?this._config.severity:this._config.entities[e.index].severity;let n=i.slice();"up"==e.configDirection?n=o(n,e.severityIndex,e.severityIndex-1):"down"==e.configDirection&&(n=o(n,e.severityIndex,e.severityIndex+1)),null===e.index?this._config.severity=n:this._configArray[e.index].severity=n,this._config.entities=this._configArray,h(this,"config-changed",{config:this._config})}_removeSeverity(t){if(!this._config||!this.hass)return;const e=t.target;let i;i=null===e.index?this._config.severity:this._configArray[e.index].severity;const n=i.slice(),s=[];let o=0;for(const{}of n)e.severityIndex!==o&&s.push(n[o]),o++;null===e.index?0===s.length?delete this._config.severity:this._config.severity=s:0===s.length?delete this._configArray[e.index].severity:this._configArray[e.index].severity=s,this._config.entities=this._configArray,h(this,"config-changed",{config:this._config})}_updateSeverity(t){const e=t.target;let i;i=null===e.index?this._config.severity:this._configArray[e.index].severity;const n=[];for(const t in i)if(e.severityIndex==t){const s={...i[t]},o={[e.severityAttribute]:e.value},a=Object.assign(s,o);""==e.value&&delete a[e.severityAttribute],n.push(a)}else n.push(i[t]);null===e.index?this._config.severity=n:this._configArray[e.index].severity=n,this._config.entities=this._configArray,h(this,"config-changed",{config:this._config})}_valueChanged(t){if(!this._config||!this.hass)return;const e=t.target;if(e.configObject[e.configAttribute]!=e.value){if(e.configAdd&&""!==e.value&&(e.configObject=Object.assign(e.configObject,{[e.configAdd]:{[e.configAttribute]:e.value}})),e.configAttribute&&e.configObject&&!e.configAdd)if(""==e.value||!1===e.value){if(1==e.ignoreNull)return;delete e.configObject[e.configAttribute]}else console.log(e.configObject),e.configObject[e.configAttribute]=e.value;this._config.entities=this._configArray,h(this,"config-changed",{config:this._config})}}static get styles(){return At`
      .option {
        padding: 4px 0px;
        cursor: pointer;
      }
      .options {
        background: var(--primary-background-color);
        border-radius: var(--ha-card-border-radius);
        cursor: pointer;
        padding: 8px;
      }
      .sub-category {
        cursor: pointer;
      }
      .row {
        display: flex;
        margin-bottom: -14px;
        pointer-events: none;
        margin-top: 14px;
      }
      .title {
        padding-left: 16px;
        margin-top: -6px;
        pointer-events: none;
      }
      .secondary {
        padding-left: 40px;
        color: var(--secondary-text-color);
        pointer-events: none;
      }
      .value {
        padding: 0px 8px;
      }
      .value-container {
        padding: 0px 8px;
        transition: all 0.5s ease-in-out;
      }
      .value-container:target {
        height: 50px;
      }
      .value-number {
        width: 100px;
      }
      .global-hint {
        color: var(--secondary-text-color);
        font-size: 12px;
        margin-left: 8px;
      }
      .field-help {
        display: block;
        width: 200px;
        margin-top: 4px;
        font-size: 11px;
        line-height: 1.35;
        white-space: normal;
        color: var(--secondary-text-color);
      }
      .switch-field {
        display: inline-flex;
        flex-direction: column;
        margin-right: 16px;
      }
      .switch-field ha-switch {
        padding-bottom: 0;
      }
      .section-help {
        padding: 4px 8px 0;
        font-size: 12px;
        line-height: 1.4;
        color: var(--secondary-text-color);
      }
      .field-label {
        display: inline-flex;
        flex-direction: column;
        font-size: 12px;
        color: var(--secondary-text-color);
        margin: 8px 4px 8px 0px;
      }
      .field-label select,
      .field-label input {
        font-size: 14px;
        padding: 8px 12px;
        margin-top: 4px;
        background: var(--ha-color-form-background, rgba(var(--rgb-primary-text-color, 0, 0, 0), 0.08));
        color: var(--primary-text-color);
        border: none;
        border-radius: 12px;
        box-sizing: border-box;
      }
      .field-label input {
        width: 140px;
      }
      .field-label input.field-number {
        width: 80px;
      }
      .field-label input.color-swatch {
        width: 36px;
        padding: 2px;
        cursor: pointer;
      }
      .value-row {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
      }
      .positions-grid {
        display: grid;
        grid-template-columns: repeat(2, 1fr);
        gap: 0px 16px;
      }
      ha-switch {
        padding: 16px 0;
      }
      .card-background {
        background: var(--ha-card-background);
        border-radius: var(--ha-card-border-radius);
        padding: 8px;
      }
      .category {
        background: #0000;
      }
      .ha-icon-large {
        cursor: pointer;
        margin: 0px 4px;
      }
      .drag-handle {
        cursor: grab;
        align-self: center;
        margin-top: auto;
        margin-bottom: auto;
        touch-action: none;
      }
      .drag-handle:active {
        cursor: grabbing;
      }
      .entity-row.dragging {
        position: relative;
        z-index: 2;
        box-shadow: 0 4px 12px rgba(0, 0, 0, 0.3);
        background: var(--card-background-color);
      }
      .entity-row {
        margin-bottom: 8px;
      }
    `}})})(),window.customCards=window.customCards||[],window.customCards.push({type:"bar-card",name:"Bar Card",preview:!1,description:"A customizable bar card.",getEntitySuggestion:(t,e)=>{const i=e.split(".")[0];if(!["sensor","number","input_number"].includes(i))return null;const n=t.states[e];return!n||isNaN(Number(n.state))?null:{config:{type:"custom:bar-card",entity:e}}}});const Ee={en:{common:{version:"Version",invalid_configuration:"Invalid configuration",show_warning:"Show Warning",entity_not_available:"Entity not available"}},nb:{common:{version:"Versjon",invalid_configuration:"Ikke gyldig konfiguration",show_warning:"Vis advarsel"}}};function Se(t,e="",i=""){const n=t.split(".")[0],s=t.split(".")[1],o=(localStorage.getItem("selectedLanguage")||"en").replace(/['"]+/g,"").replace("-","_");let a;try{a=Ee[o][n][s]}catch(t){a=Ee.en[n][s]}return void 0===a&&(a=Ee.en[n][s]),""!==e&&""!==i&&(a=a.replace(e,i)),a}const Ce=se`
  <style>
    .warning {
      display: block;
      color: black;
      background-color: #fce588;
      padding: 8px;
    }
    #states {
      display: flex;
      flex-direction: column;
      flex-grow: 1;
    }
    #states > * {
      margin-bottom: 8px;
    }
    #states > :last-child {
      margin-top: 0px;
      margin-bottom: 0px;
    }
    #states > :first-child {
      margin-top: 0px;
    }
    ha-card {
      display: flex;
      flex-direction: column;
      height: 100%;
    }
    bar-card-row {
      display: flex;
      flex-grow: 1;
    }
    bar-card-row > div {
      flex-basis: 100%;
    }
    bar-card-row:empty {
      display: none;
    }
    bar-card-card {
      display: flex;
      flex-basis: 100%;
      flex-direction: row;
      margin-right: 8px;
    }
    bar-card-card:last-child {
      margin-right: 0px;
    }
    bar-card-background {
      cursor: pointer;
      flex-grow: 1;
      position: relative;
    }
    bar-card-iconbar {
      color: var(--ha-icon-color);
      align-items: center;
      align-self: center;
      display: flex;
      height: 40px;
      justify-content: center;
      position: relative;
      width: 40px;
    }
    bar-card-currentbar,
    bar-card-backgroundbar,
    bar-card-contentbar,
    bar-card-targetbar,
    bar-card-animationbar {
      position: absolute;
      height: 100%;
      width: 100%;
      border-radius: var(--bar-card-border-radius, var(--ha-card-border-radius));
    }
    bar-card-contentbar {
      align-items: center;
      color: var(--primary-text-color);
      display: flex;
      justify-content: flex-start;
    }
    .contentbar-direction-right {
      flex-direction: row;
    }
    .contentbar-direction-up {
      flex-direction: column;
    }
    bar-card-backgroundbar {
      background: var(--bar-color);
      filter: brightness(0.5);
      opacity: 0.25;
    }
    bar-card-currentbar {
      background: linear-gradient(
        to var(--bar-direction),
        var(--bar-color) var(--bar-percent),
        #0000 var(--bar-percent),
        #0000 var(--bar-percent)
      );
    }
    bar-card-targetbar {
      background: linear-gradient(
        to var(--bar-direction),
        #0000 var(--bar-percent),
        var(--bar-color) var(--bar-percent),
        var(--bar-color) var(--bar-target-percent),
        #0000 var(--bar-target-percent)
      );
      display: var(--target-display);
      filter: brightness(0.66);
      opacity: 0.33;
    }
    bar-card-markerbar {
      background: var(--bar-color);
      filter: brightness(0.75);
      opacity: 50%;
      position: absolute;
    }
    bar-card-animationbar {
      background-repeat: no-repeat;
      filter: brightness(0.75);
      opacity: 0%;
    }
    .animationbar-horizontal {
      background: linear-gradient(to var(--animation-direction), var(--bar-color) 0%, var(--bar-color) 1%, #0000 1%);
    }
    .animationbar-vertical {
      background: linear-gradient(to var(--animation-direction), #0000 0%, #0000 1%, var(--bar-color) 1%);
    }
    @keyframes animation-increase {
      0% {
        opacity: 50%;
        background-size: var(--bar-percent) 100%;
      }
      100% {
        opacity: 0%;
        background-size: 10000% 100%;
      }
    }
    @keyframes animation-decrease {
      0% {
        opacity: 0%;
        background-size: 10000%;
      }
      100% {
        opacity: 50%;
        background-size: var(--bar-percent);
      }
    }
    @keyframes animation-increase-vertical {
      0% {
        opacity: 50%;
        background-size: 100% var(--bar-percent);
      }
      100% {
        background-size: 100% 0%;
        opacity: 0%;
      }
    }
    @keyframes animation-decrease-vertical {
      0% {
        background-size: 100% 100%;
        opacity: 0%;
      }
      100% {
        opacity: 50%;
        background-size: 100% var(--bar-percent);
      }
    }
    bar-card-indicator {
      align-self: center;
      color: var(--bar-color);
      filter: brightness(0.75);
      height: 16px;
      width: 16px;
      position: relative;
      text-align: center;
      opacity: 0;
    }
    .indicator-direction-right {
      margin-right: -16px;
      left: -6px;
    }
    .indicator-direction-up {
      margin: 4px;
    }
    .indicator-show {
      animation: bar-card-indicator-fade 2s forwards;
    }
    @keyframes bar-card-indicator-fade-a {
      0% { opacity: 1; }
      100% { opacity: 0; }
    }
    @keyframes bar-card-indicator-fade-b {
      0% { opacity: 1; }
      100% { opacity: 0; }
    }
    bar-card-name {
      align-items: center;
      align-self: center;
      justify-content: center;
      margin: 4px;
      overflow: hidden;
      position: relative;
      text-align: left;
      text-overflow: ellipsis;
    }
    bar-card-name,
    bar-card-value {
      line-height: 1;      /* makes line-height = font-size */
    }
    .name-outside {
      margin-left: 16px;
    }
    bar-card-value,
    bar-card-min,
    bar-card-max,
    bar-card-divider {
      align-self: center;
      position: relative;
    }
    bar-card-min,
    bar-card-max,
    bar-card-divider {
      font-size: 10px;
      margin: 2px;
      opacity: 0.5;
    }
    .min-direction-up {
      margin-top: auto;
    }
    .min-direction-right {
      margin-left: auto;
    }
    bar-card-divider {
      margin-left: 0px;
      margin-right: 0px;
    }
    bar-card-value {
      white-space: nowrap;
      margin: 4px;
    }
    .value-direction-right {
      margin-left: auto;
    }
    .value-direction-up {
      margin-top: auto;
    }
  </style>
`,ke=6;class Oe{constructor(t){}get _$AU(){return this._$AM._$AU}_$AT(t,e,i){this._$Ct=t,this._$AM=e,this._$Ci=i}_$AS(t,e){return this.update(t,e)}update(t,e){return this.render(...e)}}const Te="ontouchstart"in window||navigator.maxTouchPoints>0;class Pe extends HTMLElement{holdTime;timer;held;cooldownStart;cooldownEnd;dblClickTimeout;constructor(){super(),this.holdTime=500,this.timer=void 0,this.held=!1,this.cooldownStart=!1,this.cooldownEnd=!1}connectedCallback(){Object.assign(this.style,{position:"absolute",width:Te?"100px":"50px",height:Te?"100px":"50px",transform:"translate(-50%, -50%)",pointerEvents:"none"});["touchcancel","mouseout","mouseup","touchmove","mousewheel","wheel","scroll"].forEach((t=>{document.addEventListener(t,(()=>{clearTimeout(this.timer),this.stopAnimation(),this.timer=void 0}),{passive:!0})}))}bind(t,e){if(t.actionHandler)return;t.actionHandler=!0,t.addEventListener("contextmenu",(t=>{const e=t||window.event;e.preventDefault&&e.preventDefault(),e.stopPropagation&&e.stopPropagation(),e.cancelBubble=!0,e.returnValue=!1}));const i=t=>{if(this.cooldownStart)return;let e,i;this.held=!1,t.touches?(e=t.touches[0].pageX,i=t.touches[0].pageY):(e=t.pageX,i=t.pageY),this.timer=window.setTimeout((()=>{this.startAnimation(e,i),this.held=!0}),this.holdTime),this.cooldownStart=!0,window.setTimeout((()=>this.cooldownStart=!1),100)},n=i=>{this.cooldownEnd||["touchend","touchcancel"].includes(i.type)&&void 0===this.timer||(clearTimeout(this.timer),this.stopAnimation(),this.timer=void 0,this.held?h(t,"action",{action:"hold"}):e.hasDoubleClick?1===i.detail||"keyup"===i.type?this.dblClickTimeout=window.setTimeout((()=>{h(t,"action",{action:"tap"})}),250):(clearTimeout(this.dblClickTimeout),h(t,"action",{action:"double_tap"})):h(t,"action",{action:"tap"}),this.cooldownEnd=!0,window.setTimeout((()=>this.cooldownEnd=!1),100))};t.addEventListener("touchstart",i,{passive:!0}),t.addEventListener("touchend",n),t.addEventListener("touchcancel",n),t.addEventListener("keyup",(t=>{if(13===t.keyCode)return n(t)}));/iPhone OS 13_/.test(window.navigator.userAgent)||(t.addEventListener("mousedown",i,{passive:!0}),t.addEventListener("click",n))}startAnimation(t,e){Object.assign(this.style,{left:`${t}px`,top:`${e}px`,display:null})}stopAnimation(){this.style.display="none"}}customElements.define("action-handler-bar",Pe);const Ne=(t,e)=>{const i=(()=>{const t=document.body;if(t.querySelector("action-handler-bar"))return t.querySelector("action-handler-bar");const e=document.createElement("action-handler-bar");return t.appendChild(e),e})();i&&i.bind(t,e)};const Ue=(t=>(...e)=>({_$litDirective$:t,values:e}))(class extends Oe{update(t,[e,i]){t.type===ke&&Ne(t.element,i)}render(t,e){}});console.info("%c BAR-CARD %c v5.1.0 ","color: white; font-weight: bold; background: dimgray;","color: dimgray; font-weight: bold; background: white;");let Re=(()=>{let o,a,r=[xe("bar-card")],l=[],h=Ae;return class extends h{static{a=this}static{const i="function"==typeof Symbol&&Symbol.metadata?Object.create(h[Symbol.metadata]??null):void 0;t(null,o={value:a},r,{kind:"class",name:a.name,metadata:i},null,l),a=o.value,i&&Object.defineProperty(a,Symbol.metadata,{enumerable:!0,configurable:!0,writable:!0,value:i}),e(a,l)}static async getConfigElement(){return document.createElement("bar-card-editor")}static getStubConfig(){return{}}_hass;_config;_configArray=[];_stateArray=[];_animationState=[];_indicatorToggle=[];_rowAmount=1;_lastRenderTime=0;_pendingUpdateTimer;_forceNextUpdate=!1;_configDirty=!1;shouldUpdate(t){if(!this._forceNextUpdate&&!s(this,t,!1))return!1;const e=this._minUpdateIntervalMs();if(e>0&&!this._forceNextUpdate&&!this._configDirty&&this._lastRenderTime>0){const t=this._lastRenderTime+e-Date.now();if(t>0)return void 0===this._pendingUpdateTimer&&(this._pendingUpdateTimer=window.setTimeout((()=>{this._pendingUpdateTimer=void 0,this._forceNextUpdate=!0,this.requestUpdate()}),t)),!1}return this._clearPendingUpdate(),this._forceNextUpdate=!1,this._configDirty=!1,this._lastRenderTime=Date.now(),!0}connectedCallback(){super.connectedCallback(),this._forceNextUpdate&&this.requestUpdate()}disconnectedCallback(){void 0!==this._pendingUpdateTimer&&(this._clearPendingUpdate(),this._forceNextUpdate=!0),super.disconnectedCallback()}_clearPendingUpdate(){void 0!==this._pendingUpdateTimer&&(window.clearTimeout(this._pendingUpdateTimer),this._pendingUpdateTimer=void 0)}setConfig(t){if(!t)throw new Error(Se("common.invalid_configuration"));this._config=i({animation:{state:"off",speed:5},color:"var(--bar-card-color, var(--primary-color))",columns:1,direction:"right",max:100,min:0,positions:{icon:"outside",indicator:"outside",name:"inside",minmax:"off",value:"inside"}},t),"horizontal"==this._config.stack&&(this._config.columns=this._config.entities.length),this._configArray=function(t){const e=[];if(t.entities){for(const n of t.entities)if("string"==typeof n){const s=i({},t);delete s.entities;const o=i(s,{entity:n});e.push(o)}else if("object"==typeof n){const s=i({},t);delete s.entities;const o=i(s,n);e.push(o)}}else e.push(t);return e}(this._config);const e=this._isSorted()&&this._sortLimit()>0?Math.min(this._sortLimit(),this._configArray.length):this._configArray.length;this._rowAmount=e/this._config.columns,this._configDirty=!0}_showMoreInfo(t){this.dispatchEvent(new CustomEvent("hass-more-info",{bubbles:!0,composed:!0,detail:{entityId:t}}))}_handleAction(t){if(this._hass&&t.detail&&t.detail.action){const e=parseInt(t.target.dataset.configIndex||"0"),i=this._configArray[e]||this._config;!function(t,e,i,n){var s;"double_tap"===n&&i.double_tap_action?s=i.double_tap_action:"hold"===n&&i.hold_action?s=i.hold_action:"tap"===n&&i.tap_action&&(s=i.tap_action),m(t,e,i,s)}(t.target,this._hass,i,t.detail.action)}}render(){return this._config&&this._hass?se`
      <ha-card
        .header=${this._config.title?this._config.title:null}
        style="${this._config.entity_row?"background: #0000; box-shadow: none;":""}"
      >
        <div
          id="states"
          class="card-content"
          style="${this._config.entity_row?"padding: 0px;":""} ${["up","up-reverse","down","down-reverse"].includes(this._config.direction)?"":"flex-grow: 0;"}"
        >
          ${this._createBarArray()}
        </div>
      </ha-card>
      ${Ce}
    `:se``}_createBarArray(){let t=this._configArray.map(((t,e)=>e));if(this._isSorted()){t.sort(((t,e)=>{const i=this._computeSortPercent(t)-this._computeSortPercent(e);return 0!==i?"asc"===this._config.sort?i:-i:t-e}));const e=this._sortLimit();e>0&&(t=t.slice(0,e))}const e=[];for(let i=0;i<t.length;i++)(e.length+1)*this._config.columns==i&&e.push(this._config.columns),t.length==i+1&&e.push(t.length-e.length*this._config.columns);const i=[];for(let s=0;s<e.length;s++){const o=[];for(let i=0;i<e[s];i++){const e=t[s*this._config.columns+i],a=this._configArray[e],r=this._hass.states[a.entity];if(!r){o.push(se`
            <div class="warning" style="margin-bottom: 8px;">
              ${Se("common.entity_not_available")}: ${a.entity}
            </div>
          `);continue}let l;if(l=a.attribute?r.attributes[a.attribute]:r.state,a.severity&&this._computeSeverityVisibility(l,e))continue;let h=n(this._hass,a.max),d=n(this._hass,a.min);h<=d&&(0===h&&0===d?(d=0,h=100):h=d+Math.max(1,.1*Math.abs(d))),a.limit_value&&(l=Math.min(l,h),l=Math.max(l,d)),isNaN(Number(l))||(0==a.decimal?l=Number(l).toFixed(0):a.decimal&&(l=Number(l).toFixed(a.decimal)));const p=Math.round(2*this._getLineHeightPx()),g=a.height??p,m=["up","up-reverse","down","down-reverse"].includes(a.direction);let f,_,v,b="stretch",$="0px 0px 0px 13px",y="right",A="row",w="left",x="height: 100%; width: 2px;";switch(a.direction){case"right":case"right-reverse":y="right",w="left";break;case"left":case"left-reverse":y="left",w="right";break;case"up":case"up-reverse":$="0px",y="top",A="column-reverse",w="bottom",x="height: 2px; width: 100%;";break;case"down":case"down-reverse":$="0px",y="bottom",A="column",w="top",x="height: 2px; width: 100%;"}switch(v=this._computeSeverityIcon(l,e)?this._computeSeverityIcon(l,e):a.icon?a.icon:r.attributes.icon?r.attributes.icon:u(c(a.entity),l),a.positions.icon){case"outside":f=se`
              <bar-card-iconbar>
                <ha-icon icon="${v}"></ha-icon>
              </bar-card-iconbar>
            `;break;case"inside":_=se`
              <bar-card-iconbar>
                <ha-icon icon="${v}"></ha-icon>
              </bar-card-iconbar>
            `,$="0px";break;case"off":$="0px"}const E=a.name?a.name:r.attributes.friendly_name;let S,C,k,O,T,P,N;switch(a.positions.name){case"outside":S=se`
              <bar-card-name
                class="${a.entity_row?"name-outside":""}"
                style="${m?"":a.width?`width: calc(100% - ${a.width});`:""}"
                >${E}</bar-card-name
              >
            `,$="0px";break;case"inside":C=se`
              <bar-card-name>${E}</bar-card-name>
            `}switch(k=isNaN(Number(l))?"":a.unit_of_measurement?a.unit_of_measurement:r.attributes.unit_of_measurement,a.positions.minmax){case"outside":O=se`
              <bar-card-min>${h}${k}</bar-card-min>
              <bar-card-divider>/</bar-card-divider>
              <bar-card-max>${h}${k}</bar-card-max>
            `;break;case"inside":T=se`
              <bar-card-min class="${m?"min-direction-up":"min-direction-right"}"
                >${d}${k}</bar-card-min
              >
              <bar-card-divider>/</bar-card-divider>
              <bar-card-max> ${h}${k}</bar-card-max>
            `}switch(a.positions.value){case"outside":P=se`
              <bar-card-value class="${m?"value-direction-up":"value-direction-right"}"
                >${a.complementary?h-l:l} ${k}</bar-card-value
              >
            `;break;case"inside":N=se`
              <bar-card-value
                class="${"inside"==a.positions.minmax?"":"up"==a.direction?"value-direction-up":"value-direction-right"}"
                >${a.complementary?h-l:l} ${k}</bar-card-value
              >
            `;break;case"off":$="0px"}let U="";l>this._stateArray[e]?(U="▲","up"==a.direction?this._animationState[e]="animation-increase-vertical":this._animationState[e]="animation-increase"):l<this._stateArray[e]?(U="▼","up"==a.direction?this._animationState[e]="animation-decrease-vertical":this._animationState[e]="animation-decrease"):this._animationState[e]=this._animationState[e],isNaN(Number(l))&&(U="");const R=this._computeBarColor(l,e);let M,j;const H=this._indicatorToggle[e]?"bar-card-indicator-fade-a":"bar-card-indicator-fade-b",I=U?`opacity:1; animation: ${H} 2s forwards;`:"";switch(a.positions.indicator){case"outside":M=se`
              <bar-card-indicator
                class="${"up"==a.direction?"":"indicator-direction-right"}"
                style="--bar-color: ${R}; ${I}"
                >${U}</bar-card-indicator
              >
            `;break;case"inside":j=se`
              <bar-card-indicator style="--bar-color: ${R}; ${I}">${U}</bar-card-indicator>
            `}const D=this._computePercent(l,e,h,d),z=this._computePercent(a.target,e,h,d);let L=D,V=this._computePercent(a.target,e,h,d);V<L&&(L=V,V=D);let B="";a.width&&(b="center",B=`width: ${a.width}; flex-grow: 0;`);const q=this._animationState[e];let F="right",W=100*D,Y="animationbar-horizontal";"animation-increase-vertical"!=q&&"animation-decrease-vertical"!=q||(F="bottom",Y="animationbar-vertical",W=100*(100-D)),o.push(se`
          <bar-card-card
            style="flex-direction: ${A}; align-items: ${b};"
          >
            ${f} ${M} ${S}
            <bar-card-background
              style="margin: ${$}; height: ${g}${"number"==typeof g?"px":""}; ${B}"
              data-config-index="${e}"
              ${Ue(this,{hasDoubleClick:void 0!==a.double_tap_action})}
              @action=${this._handleAction}
            >
              <bar-card-backgroundbar style="--bar-color: ${R};"></bar-card-backgroundbar>
              ${"on"===a.animation.state?se`
                    <bar-card-animationbar
                      style="animation: ${q} ${a.animation.speed}s infinite ease-out;
                             --bar-percent: ${W}%;
                             --bar-color: ${R};
                             --animation-direction: ${F};"
                      class="${Y}"
                    ></bar-card-animationbar>
                  `:""}
              <bar-card-currentbar
                style="--bar-color: ${R};
                       --bar-percent: ${D}%;
                       --bar-direction: ${y}"
              ></bar-card-currentbar>
              ${a.target?se`
                    <bar-card-targetbar
                      style="--bar-color: ${R};
                             --bar-percent: ${L}%;
                             --bar-target-percent: ${V}%;
                             --bar-direction: ${y};"
                    ></bar-card-targetbar>
                    <bar-card-markerbar
                      style="--bar-color: ${R};
                             --bar-target-percent: ${z}%;
                             ${w}: calc(${z}% - 1px);
                             ${x}"
                    ></bar-card-markerbar>
                  `:""}
              <bar-card-contentbar
                class="${"up"===a.direction?"contentbar-direction-up":"contentbar-direction-right"}"
              >
                ${_} ${j} ${C} ${T} ${N}
              </bar-card-contentbar>
            </bar-card-background>
            ${O} ${P}
          </bar-card-card>
        `),l!==this._stateArray[e]&&(this._stateArray[e]=l),this._indicatorToggle[e]=!this._indicatorToggle[e]}i.push(o)}let s="column";(this._config.columns||this._config.stack)&&(s="row");const o=[];for(const t of i)o.push(se`
        <bar-card-row style="flex-direction: ${s};">${t}</bar-card-row>
      `);return o}_computeBarColor(t,e){const i=this._configArray[e];let n;return n=i.severity?this._computeSeverityColor(t,e):"unavailable"==t?`var(--bar-card-disabled-color, ${i.color})`:i.color,n}_computeSeverityColor(t,e){const i=this._configArray[e],n=Number(t),s=i.severity;let o;return isNaN(n)?s.forEach((e=>{t==e.text&&(o=e.color)})):s.forEach((t=>{this._inSeverityRange(n,t)&&(o=t.color)})),null==o&&(o=i.color),o}_inSeverityRange(t,e){const i=Number(e.from),n=Number(e.to);return t>=Math.min(i,n)&&t<=Math.max(i,n)}_computeSeverityVisibility(t,e){const i=this._configArray[e],n=Number(t),s=i.severity;let o=!1;return isNaN(n)?s.forEach((e=>{t==e.text&&(o=e.hide)})):s.forEach((t=>{this._inSeverityRange(n,t)&&(o=t.hide)})),o}_computeSeverityIcon(t,e){const i=this._configArray[e],n=Number(t),s=i.severity;let o=!1;return!!s&&(isNaN(n)?s.forEach((e=>{t==e.text&&(o=e.icon)})):s.forEach((t=>{this._inSeverityRange(n,t)&&(o=t.icon)})),o)}_computePercent(t,e,i,n){const s=this._configArray[e],o=Number(t);if("unavailable"==t)return 0;if(isNaN(o))return 100;if(i===n)return o>=i?100:0;switch(s.direction){case"right-reverse":case"left-reverse":case"up-reverse":case"down-reverse":return 100-100*(o-n)/(i-n);default:return 100*(o-n)/(i-n)}}_computeSortPercent(t){const e=this._configArray[t],i=this._hass.states[e.entity];if(!i)return 0;const s=e.attribute?i.attributes[e.attribute]:i.state;let o=n(this._hass,e.max),a=n(this._hass,e.min);o<=a&&(0===o&&0===a?(a=0,o=100):o=a+Math.max(1,.1*Math.abs(a)));const r=this._computePercent(s,t,o,a);return Number.isFinite(r)?r:0}_isSorted(){return"asc"===this._config.sort||"desc"===this._config.sort}_sortLimit(){const t=Math.floor(Number(this._config.sort_limit));return Number.isFinite(t)&&t>0?t:0}_minUpdateIntervalMs(){const t=Number(this._config.min_update_interval);return Number.isFinite(t)&&t>0?1e3*t:0}_getLineHeightPx(){try{const t=getComputedStyle(document.body),e=parseFloat(t.lineHeight);if(!isNaN(e)&&isFinite(e))return e;const i=parseFloat(t.fontSize)||14,n=parseFloat(t.getPropertyValue("--ha-line-height-normal"));if(!isNaN(n)&&isFinite(n))return i*n}catch{}return 20}getCardSize(){if(this._config.height){const t=this._config.height.toString();return Math.trunc(Number(t.replace("px",""))/50*this._rowAmount)+1}return this._rowAmount+1}set hass(t){const e=this._hass;this._hass=t,this.requestUpdate("hass",e)}get hass(){return this._hass}},a})();export{Re as BarCard};
