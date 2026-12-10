(function dartProgram(){function copyProperties(a,b){var s=Object.keys(a)
for(var r=0;r<s.length;r++){var q=s[r]
b[q]=a[q]}}function mixinPropertiesHard(a,b){var s=Object.keys(a)
for(var r=0;r<s.length;r++){var q=s[r]
if(!b.hasOwnProperty(q)){b[q]=a[q]}}}function mixinPropertiesEasy(a,b){Object.assign(b,a)}var z=function(){var s=function(){}
s.prototype={p:{}}
var r=new s()
if(!(Object.getPrototypeOf(r)&&Object.getPrototypeOf(r).p===s.prototype.p))return false
try{if(typeof navigator!="undefined"&&typeof navigator.userAgent=="string"&&navigator.userAgent.indexOf("Chrome/")>=0)return true
if(typeof version=="function"&&version.length==0){var q=version()
if(/^\d+\.\d+\.\d+\.\d+$/.test(q))return true}}catch(p){}return false}()
function inherit(a,b){a.prototype.constructor=a
a.prototype["$i"+a.name]=a
if(b!=null){if(z){Object.setPrototypeOf(a.prototype,b.prototype)
return}var s=Object.create(b.prototype)
copyProperties(a.prototype,s)
a.prototype=s}}function inheritMany(a,b){for(var s=0;s<b.length;s++){inherit(b[s],a)}}function mixinEasy(a,b){mixinPropertiesEasy(b.prototype,a.prototype)
a.prototype.constructor=a}function mixinHard(a,b){mixinPropertiesHard(b.prototype,a.prototype)
a.prototype.constructor=a}function lazy(a,b,c,d){var s=a
a[b]=s
a[c]=function(){if(a[b]===s){a[b]=d()}a[c]=function(){return this[b]}
return a[b]}}function lazyFinal(a,b,c,d){var s=a
a[b]=s
a[c]=function(){if(a[b]===s){var r=d()
if(a[b]!==s){A.mt(b)}a[b]=r}var q=a[b]
a[c]=function(){return q}
return q}}function makeConstList(a,b){if(b!=null)A.m(a,b)
a.$flags=7
return a}function convertToFastObject(a){function t(){}t.prototype=a
new t()
return a}function convertAllToFastObject(a){for(var s=0;s<a.length;++s){convertToFastObject(a[s])}}var y=0
function instanceTearOffGetter(a,b){var s=null
return a?function(c){if(s===null)s=A.i7(b)
return new s(c,this)}:function(){if(s===null)s=A.i7(b)
return new s(this,null)}}function staticTearOffGetter(a){var s=null
return function(){if(s===null)s=A.i7(a).prototype
return s}}var x=0
function tearOffParameters(a,b,c,d,e,f,g,h,i,j){if(typeof h=="number"){h+=x}return{co:a,iS:b,iI:c,rC:d,dV:e,cs:f,fs:g,fT:h,aI:i||0,nDA:j}}function installStaticTearOff(a,b,c,d,e,f,g,h){var s=tearOffParameters(a,true,false,c,d,e,f,g,h,false)
var r=staticTearOffGetter(s)
a[b]=r}function installInstanceTearOff(a,b,c,d,e,f,g,h,i,j){c=!!c
var s=tearOffParameters(a,false,c,d,e,f,g,h,i,!!j)
var r=instanceTearOffGetter(c,s)
a[b]=r}function setOrUpdateInterceptorsByTag(a){var s=v.interceptorsByTag
if(!s){v.interceptorsByTag=a
return}copyProperties(a,s)}function setOrUpdateLeafTags(a){var s=v.leafTags
if(!s){v.leafTags=a
return}copyProperties(a,s)}function updateTypes(a){var s=v.types
var r=s.length
s.push.apply(s,a)
return r}function updateHolder(a,b){copyProperties(b,a)
return a}var hunkHelpers=function(){var s=function(a,b,c,d,e){return function(f,g,h,i){return installInstanceTearOff(f,g,a,b,c,d,[h],i,e,false)}},r=function(a,b,c,d){return function(e,f,g,h){return installStaticTearOff(e,f,a,b,c,[g],h,d)}}
return{inherit:inherit,inheritMany:inheritMany,mixin:mixinEasy,mixinHard:mixinHard,installStaticTearOff:installStaticTearOff,installInstanceTearOff:installInstanceTearOff,_instance_0u:s(0,0,null,["$0"],0),_instance_1u:s(0,1,null,["$1"],0),_instance_2u:s(0,2,null,["$2"],0),_instance_0i:s(1,0,null,["$0"],0),_instance_1i:s(1,1,null,["$1"],0),_instance_2i:s(1,2,null,["$2"],0),_static_0:r(0,null,["$0"],0),_static_1:r(1,null,["$1"],0),_static_2:r(2,null,["$2"],0),makeConstList:makeConstList,lazy:lazy,lazyFinal:lazyFinal,updateHolder:updateHolder,convertToFastObject:convertToFastObject,updateTypes:updateTypes,setOrUpdateInterceptorsByTag:setOrUpdateInterceptorsByTag,setOrUpdateLeafTags:setOrUpdateLeafTags}}()
function initializeDeferredHunk(a){x=v.types.length
a(hunkHelpers,v,w,$)}var J={
ic(a,b,c,d){return{i:a,p:b,e:c,x:d}},
i9(a){var s,r,q,p,o,n="_$dart_js",m=a[v.dispatchPropertyName]
if(m==null)if($.ia==null){A.mg()
m=a[v.dispatchPropertyName]}if(m!=null){s=m.p
if(!1===s)return m.i
if(!0===s)return a
r=Object.getPrototypeOf(a)
if(s===r)return m.i
if(m.e===r)throw A.k(A.hT("Return interceptor for "+A.z(s(a,m))))}q=a.constructor
if(q==null)p=null
else{o=$.fO
if(o==null)o=$.fO=A.hi(n)
p=q[o]}if(p!=null)return p
p=A.mm(a)
if(p!=null)return p
if(typeof a=="function")return B.cB
s=Object.getPrototypeOf(a)
if(s==null)return B.al
if(s===Object.prototype)return B.al
if(typeof q=="function"){o=$.fO
if(o==null)o=$.fO=A.hi(n)
Object.defineProperty(q,o,{value:B.S,enumerable:false,writable:true,configurable:true})
return B.S}return B.S},
ki(a,b){if(a<0||a>4294967295)throw A.k(A.cb(a,0,4294967295,"length",null))
return J.kk(new Array(a),b)},
kj(a,b){if(a<0)throw A.k(A.cI("Length must be a non-negative integer: "+a,null))
return A.m(new Array(a),b.h("D<0>"))},
kk(a,b){var s=A.m(a,b.h("D<0>"))
s.$flags=1
return s},
iv(a){if(a<256)switch(a){case 9:case 10:case 11:case 12:case 13:case 32:case 133:case 160:return!0
default:return!1}switch(a){case 5760:case 8192:case 8193:case 8194:case 8195:case 8196:case 8197:case 8198:case 8199:case 8200:case 8201:case 8202:case 8232:case 8233:case 8239:case 8287:case 12288:case 65279:return!0
default:return!1}},
kl(a,b){var s,r
for(s=a.length;b<s;){r=a.charCodeAt(b)
if(r!==32&&r!==13&&!J.iv(r))break;++b}return b},
km(a,b){var s,r,q
for(s=a.length;b>0;b=r){r=b-1
if(!(r<s))return A.F(a,r)
q=a.charCodeAt(r)
if(q!==32&&q!==13&&!J.iv(q))break}return b},
ah(a){if(typeof a=="number"){if(Math.floor(a)==a)return J.bS.prototype
return J.d7.prototype}if(typeof a=="string")return J.b5.prototype
if(a==null)return J.bT.prototype
if(typeof a=="boolean")return J.d6.prototype
if(Array.isArray(a))return J.D.prototype
if(typeof a!="object"){if(typeof a=="function")return J.aP.prototype
if(typeof a=="symbol")return J.bY.prototype
if(typeof a=="bigint")return J.bW.prototype
return a}if(a instanceof A.o)return a
return J.i9(a)},
e0(a){if(typeof a=="string")return J.b5.prototype
if(a==null)return a
if(Array.isArray(a))return J.D.prototype
if(typeof a!="object"){if(typeof a=="function")return J.aP.prototype
if(typeof a=="symbol")return J.bY.prototype
if(typeof a=="bigint")return J.bW.prototype
return a}if(a instanceof A.o)return a
return J.i9(a)},
e1(a){if(a==null)return a
if(Array.isArray(a))return J.D.prototype
if(typeof a!="object"){if(typeof a=="function")return J.aP.prototype
if(typeof a=="symbol")return J.bY.prototype
if(typeof a=="bigint")return J.bW.prototype
return a}if(a instanceof A.o)return a
return J.i9(a)},
mc(a){if(typeof a=="string")return J.b5.prototype
if(a==null)return a
if(!(a instanceof A.o))return J.ba.prototype
return a},
md(a){if(a==null)return a
if(!(a instanceof A.o))return J.ba.prototype
return a},
W(a,b){if(a==null)return b==null
if(typeof a!="object")return b!=null&&a===b
return J.ah(a).G(a,b)},
jS(a,b){if(typeof b==="number")if(Array.isArray(a)||typeof a=="string"||A.mj(a,a[v.dispatchPropertyName]))if(b>>>0===b&&b<a.length)return a[b]
return J.e0(a).k(a,b)},
jT(a,b){return J.mc(a).bS(a,b)},
jU(a,b){return J.e1(a).O(a,b)},
aw(a){return J.ah(a).gF(a)},
jV(a){return J.e0(a).gD(a)},
bp(a){return J.e1(a).gt(a)},
e3(a){return J.e0(a).gn(a)},
jW(a){return J.ah(a).gI(a)},
jX(a,b,c){return J.e1(a).X(a,b,c)},
jY(a,b){return J.md(a).V(a,b)},
B(a){return J.ah(a).j(a)},
jZ(a,b){return J.e1(a).cd(a,b)},
d4:function d4(){},
d6:function d6(){},
bT:function bT(){},
bX:function bX(){},
aQ:function aQ(){},
dq:function dq(){},
ba:function ba(){},
aP:function aP(){},
bW:function bW(){},
bY:function bY(){},
D:function D(a){this.$ti=a},
d5:function d5(){},
eE:function eE(a){this.$ti=a},
aY:function aY(a,b,c){var _=this
_.a=a
_.b=b
_.c=0
_.d=null
_.$ti=c},
bU:function bU(){},
bS:function bS(){},
d7:function d7(){},
b5:function b5(){}},A={hI:function hI(){},
k1(a,b,c){if(t.V.b(a))return new A.cn(a,b.h("@<0>").v(c).h("cn<1,2>"))
return new A.b_(a,b.h("@<0>").v(c).h("b_<1,2>"))},
kn(a){return new A.da("Field '"+a+"' has been assigned during initialization.")},
aV(a,b){a=a+b&536870911
a=a+((a&524287)<<10)&536870911
return a^a>>>6},
hR(a){a=a+((a&67108863)<<3)&536870911
a^=a>>>11
return a+((a&16383)<<15)&536870911},
i6(a,b,c){return a},
ib(a){var s,r
for(s=$.an.length,r=0;r<s;++r)if(a===$.an[r])return!0
return!1},
dd(a,b,c,d){if(t.V.b(a))return new A.b2(a,b,c.h("@<0>").v(d).h("b2<1,2>"))
return new A.a2(a,b,c.h("@<0>").v(d).h("a2<1,2>"))},
kg(){return new A.b9("No element")},
bB:function bB(){},
bM:function bM(a,b){this.a=a
this.$ti=b},
b_:function b_(a,b){this.a=a
this.$ti=b},
cn:function cn(a,b){this.a=a
this.$ti=b},
b0:function b0(a,b){this.a=a
this.$ti=b},
ec:function ec(a,b){this.a=a
this.b=b},
eb:function eb(a){this.a=a},
da:function da(a){this.a=a},
bN:function bN(a){this.a=a},
fd:function fd(){},
n:function n(){},
ab:function ab(){},
aF:function aF(a,b,c){var _=this
_.a=a
_.b=b
_.c=0
_.d=null
_.$ti=c},
a2:function a2(a,b,c){this.a=a
this.b=b
this.$ti=c},
b2:function b2(a,b,c){this.a=a
this.b=b
this.$ti=c},
c3:function c3(a,b,c){var _=this
_.a=null
_.b=a
_.c=b
_.$ti=c},
O:function O(a,b,c){this.a=a
this.b=b
this.$ti=c},
ac:function ac(a,b,c){this.a=a
this.b=b
this.$ti=c},
cj:function cj(a,b,c){this.a=a
this.b=b
this.$ti=c},
bb:function bb(a,b){this.a=a
this.$ti=b},
ck:function ck(a,b){this.a=a
this.$ti=b},
ae:function ae(){},
ch:function ch(){},
bA:function bA(){},
iq(){throw A.k(A.dJ("Cannot modify unmodifiable Map"))},
jz(a){var s=A.jy(a)
if(s!=null)return s
return"minified:"+a},
mj(a,b){var s
if(b!=null){s=b.x
if(s!=null)return s}return t.aU.b(a)},
z(a){var s
if(typeof a=="string")return a
if(typeof a=="number"){if(a!==0)return""+a}else if(!0===a)return"true"
else if(!1===a)return"false"
else if(a==null)return"null"
s=J.B(a)
return s},
dr(a){var s,r=$.iE
if(r==null)r=$.iE=Symbol("identityHashCode")
s=a[r]
if(s==null){s=Math.random()*0x3fffffff|0
a[r]=s}return s},
ds(a){var s,r,q,p
if(a instanceof A.o)return A.am(A.bl(a),null)
s=J.ah(a)
if(s===B.cA||s===B.cC||t.ak.b(a)){r=B.T(a)
if(r!=="Object"&&r!=="")return r
q=a.constructor
if(typeof q=="function"){p=q.name
if(typeof p=="string"&&p!=="Object"&&p!=="")return p}}return A.am(A.bl(a),null)},
iF(a){var s,r,q
if(a==null||typeof a=="number"||A.i1(a))return J.B(a)
if(typeof a=="string")return JSON.stringify(a)
if(a instanceof A.aL)return a.j(0)
if(a instanceof A.aJ)return a.bP(!0)
s=$.jM()
for(r=0;r<1;++r){q=s[r].dK(a)
if(q!=null)return q}return"Instance of '"+A.ds(a)+"'"},
a7(a){var s
if(a<=65535)return String.fromCharCode(a)
if(a<=1114111){s=a-65536
return String.fromCharCode((B.q.bM(s,10)|55296)>>>0,s&1023|56320)}throw A.k(A.cb(a,0,1114111,null,null))},
kq(a){var s=a.$thrownJsError
if(s==null)return null
return A.bk(s)},
iG(a,b){var s
if(a.$thrownJsError==null){s=new Error()
A.a3(a,s)
a.$thrownJsError=s
s.stack=b.j(0)}},
F(a,b){if(a==null)J.e3(a)
throw A.k(A.hg(a,b))},
hg(a,b){var s,r="index"
if(!A.ja(b))return new A.az(!0,b,r,null)
s=A.L(J.e3(a))
if(b<0||b>=s)return A.iu(b,s,a,r)
return A.kr(b,r)},
k(a){return A.a3(a,new Error())},
a3(a,b){var s
if(a==null)a=new A.aH()
b.dartException=a
s=A.mv
if("defineProperty" in Object){Object.defineProperty(b,"message",{get:s})
b.name=""}else b.toString=s
return b},
mv(){return J.B(this.dartException)},
bo(a,b){throw A.a3(a,b==null?new Error():b)},
e2(a,b,c){var s
if(b==null)b=0
if(c==null)c=0
s=Error()
A.bo(A.lc(a,b,c),s)},
lc(a,b,c){var s,r,q,p,o,n,m,l,k
if(typeof b=="string")s=b
else{r="[]=;add;removeWhere;retainWhere;removeRange;setRange;setInt8;setInt16;setInt32;setUint8;setUint16;setUint32;setFloat32;setFloat64".split(";")
q=r.length
p=b
if(p>q){c=p/q|0
p%=q}s=r[p]}o=typeof c=="string"?c:"modify;remove from;add to".split(";")[c]
n=t.b.b(a)?"list":"ByteData"
m=a.$flags|0
l="a "
if((m&4)!==0)k="constant "
else if((m&2)!==0){k="unmodifiable "
l="an "}else k=(m&1)!==0?"fixed-length ":""
return new A.ci("'"+s+"': Cannot "+o+" "+l+k+n)},
hz(a){throw A.k(A.ad(a))},
aI(a){var s,r,q,p,o,n
a=A.jt(a.replace(String({}),"$receiver$"))
s=a.match(/\\\$[a-zA-Z]+\\\$/g)
if(s==null)s=A.m([],t.s)
r=s.indexOf("\\$arguments\\$")
q=s.indexOf("\\$argumentsExpr\\$")
p=s.indexOf("\\$expr\\$")
o=s.indexOf("\\$method\\$")
n=s.indexOf("\\$receiver\\$")
return new A.fr(a.replace(new RegExp("\\\\\\$arguments\\\\\\$","g"),"((?:x|[^x])*)").replace(new RegExp("\\\\\\$argumentsExpr\\\\\\$","g"),"((?:x|[^x])*)").replace(new RegExp("\\\\\\$expr\\\\\\$","g"),"((?:x|[^x])*)").replace(new RegExp("\\\\\\$method\\\\\\$","g"),"((?:x|[^x])*)").replace(new RegExp("\\\\\\$receiver\\\\\\$","g"),"((?:x|[^x])*)"),r,q,p,o,n)},
fs(a){return function($expr$){var $argumentsExpr$="$arguments$"
try{$expr$.$method$($argumentsExpr$)}catch(s){return s.message}}(a)},
iM(a){return function($expr$){try{$expr$.$method$}catch(s){return s.message}}(a)},
hJ(a,b){var s=b==null,r=s?null:b.method
return new A.d8(a,r,s?null:b.receiver)},
aK(a){var s
if(a==null)return new A.f7(a)
if(a instanceof A.bQ){s=a.a
return A.aX(a,s==null?A.ag(s):s)}if(typeof a!=="object")return a
if("dartException" in a)return A.aX(a,a.dartException)
return A.lX(a)},
aX(a,b){if(t.C.b(b))if(b.$thrownJsError==null)b.$thrownJsError=a
return b},
lX(a){var s,r,q,p,o,n,m,l,k,j,i,h,g
if(!("message" in a))return a
s=a.message
if("number" in a&&typeof a.number=="number"){r=a.number
q=r&65535
if((B.q.bM(r,16)&8191)===10)switch(q){case 438:return A.aX(a,A.hJ(A.z(s)+" (Error "+q+")",null))
case 445:case 5007:A.z(s)
return A.aX(a,new A.c8())}}if(a instanceof TypeError){p=$.jB()
o=$.jC()
n=$.jD()
m=$.jE()
l=$.jH()
k=$.jI()
j=$.jG()
$.jF()
i=$.jK()
h=$.jJ()
g=p.T(s)
if(g!=null)return A.aX(a,A.hJ(A.q(s),g))
else{g=o.T(s)
if(g!=null){g.method="call"
return A.aX(a,A.hJ(A.q(s),g))}else if(n.T(s)!=null||m.T(s)!=null||l.T(s)!=null||k.T(s)!=null||j.T(s)!=null||m.T(s)!=null||i.T(s)!=null||h.T(s)!=null){A.q(s)
return A.aX(a,new A.c8())}}return A.aX(a,new A.dI(typeof s=="string"?s:""))}if(a instanceof RangeError){if(typeof s=="string"&&s.indexOf("call stack")!==-1)return new A.cg()
s=function(b){try{return String(b)}catch(f){}return null}(a)
return A.aX(a,new A.az(!1,null,null,typeof s=="string"?s.replace(/^RangeError:\s*/,""):s))}if(typeof InternalError=="function"&&a instanceof InternalError)if(typeof s=="string"&&s==="too much recursion")return new A.cg()
return a},
bk(a){var s
if(a instanceof A.bQ)return a.b
if(a==null)return new A.cy(a)
s=a.$cachedTrace
if(s!=null)return s
s=new A.cy(a)
if(typeof a==="object")a.$cachedTrace=s
return s},
jq(a){if(a==null)return J.aw(a)
if(typeof a=="object")return A.dr(a)
return J.aw(a)},
ma(a,b){var s,r,q,p=a.length
for(s=0;s<p;s=q){r=s+1
q=r+1
b.i(0,a[s],a[r])}return b},
mb(a,b){var s,r=a.length
for(s=0;s<r;++s)b.B(0,a[s])
return b},
lq(a,b,c,d,e,f){t.Z.a(a)
switch(A.L(b)){case 0:return a.$0()
case 1:return a.$1(c)
case 2:return a.$2(c,d)
case 3:return a.$3(c,d,e)
case 4:return a.$4(c,d,e,f)}throw A.k(new A.fD("Unsupported number of arguments for wrapped closure"))},
hb(a,b){var s=a.$identity
if(!!s)return s
s=A.m5(a,b)
a.$identity=s
return s},
m5(a,b){var s
switch(b){case 0:s=a.$0
break
case 1:s=a.$1
break
case 2:s=a.$2
break
case 3:s=a.$3
break
case 4:s=a.$4
break
default:s=null}if(s!=null)return s.bind(a)
return function(c,d,e){return function(f,g,h,i){return e(c,d,f,g,h,i)}}(a,b,A.lq)},
k6(a2){var s,r,q,p,o,n,m,l,k,j,i=a2.co,h=a2.iS,g=a2.iI,f=a2.nDA,e=a2.aI,d=a2.fs,c=a2.cs,b=d[0],a=c[0],a0=i[b],a1=a2.fT
a1.toString
s=h?Object.create(new A.dx().constructor.prototype):Object.create(new A.bq(null,null).constructor.prototype)
s.$initialize=s.constructor
r=h?function static_tear_off(){this.$initialize()}:function tear_off(a3,a4){this.$initialize(a3,a4)}
s.constructor=r
r.prototype=s
s.$_name=b
s.$_target=a0
q=!h
if(q)p=A.ip(b,a0,g,f)
else{s.$static_name=b
p=a0}s.$S=A.k2(a1,h,g)
s[a]=p
for(o=p,n=1;n<d.length;++n){m=d[n]
if(typeof m=="string"){l=i[m]
k=m
m=l}else k=""
j=c[n]
if(j!=null){if(q)m=A.ip(k,m,g,f)
s[j]=m}if(n===e)o=m}s.$C=o
s.$R=a2.rC
s.$D=a2.dV
return r},
k2(a,b,c){if(typeof a=="number")return a
if(typeof a=="string"){if(b)throw A.k("Cannot compute signature for static tearoff.")
return function(d,e){return function(){return e(this,d)}}(a,A.k_)}throw A.k("Error in functionType of tearoff")},
k3(a,b,c,d){var s=A.io
switch(b?-1:a){case 0:return function(e,f){return function(){return f(this)[e]()}}(c,s)
case 1:return function(e,f){return function(g){return f(this)[e](g)}}(c,s)
case 2:return function(e,f){return function(g,h){return f(this)[e](g,h)}}(c,s)
case 3:return function(e,f){return function(g,h,i){return f(this)[e](g,h,i)}}(c,s)
case 4:return function(e,f){return function(g,h,i,j){return f(this)[e](g,h,i,j)}}(c,s)
case 5:return function(e,f){return function(g,h,i,j,k){return f(this)[e](g,h,i,j,k)}}(c,s)
default:return function(e,f){return function(){return e.apply(f(this),arguments)}}(d,s)}},
ip(a,b,c,d){if(c)return A.k5(a,b,d)
return A.k3(b.length,d,a,b)},
k4(a,b,c,d){var s=A.io,r=A.k0
switch(b?-1:a){case 0:throw A.k(new A.dv("Intercepted function with no arguments."))
case 1:return function(e,f,g){return function(){return f(this)[e](g(this))}}(c,r,s)
case 2:return function(e,f,g){return function(h){return f(this)[e](g(this),h)}}(c,r,s)
case 3:return function(e,f,g){return function(h,i){return f(this)[e](g(this),h,i)}}(c,r,s)
case 4:return function(e,f,g){return function(h,i,j){return f(this)[e](g(this),h,i,j)}}(c,r,s)
case 5:return function(e,f,g){return function(h,i,j,k){return f(this)[e](g(this),h,i,j,k)}}(c,r,s)
case 6:return function(e,f,g){return function(h,i,j,k,l){return f(this)[e](g(this),h,i,j,k,l)}}(c,r,s)
default:return function(e,f,g){return function(){var q=[g(this)]
Array.prototype.push.apply(q,arguments)
return e.apply(f(this),q)}}(d,r,s)}},
k5(a,b,c){var s,r
if($.il==null)$.il=A.ik("interceptor")
if($.im==null)$.im=A.ik("receiver")
s=b.length
r=A.k4(s,c,a,b)
return r},
i7(a){return A.k6(a)},
k_(a,b){return A.cD(v.typeUniverse,A.bl(a.a),b)},
io(a){return a.a},
k0(a){return a.b},
ik(a){var s,r,q,p=new A.bq("receiver","interceptor"),o=Object.getOwnPropertyNames(p)
o.$flags=1
s=o
for(o=s.length,r=0;r<o;++r){q=s[r]
if(p[q]===a)return q}throw A.k(A.cI("Field name "+a+" not found.",null))},
hi(a){return v.getIsolateTag(a)},
mm(a){var s,r,q,p,o,n=A.q($.jo.$1(a)),m=$.hh[n]
if(m!=null){Object.defineProperty(a,v.dispatchPropertyName,{value:m,enumerable:false,writable:true,configurable:true})
return m.i}s=$.hn[n]
if(s!=null)return s
r=v.interceptorsByTag[n]
if(r==null){q=A.ar($.jj.$2(a,n))
if(q!=null){m=$.hh[q]
if(m!=null){Object.defineProperty(a,v.dispatchPropertyName,{value:m,enumerable:false,writable:true,configurable:true})
return m.i}s=$.hn[q]
if(s!=null)return s
r=v.interceptorsByTag[q]
n=q}}if(r==null)return null
s=r.prototype
p=n[0]
if(p==="!"){m=A.hr(s)
$.hh[n]=m
Object.defineProperty(a,v.dispatchPropertyName,{value:m,enumerable:false,writable:true,configurable:true})
return m.i}if(p==="~"){$.hn[n]=s
return s}if(p==="-"){o=A.hr(s)
Object.defineProperty(Object.getPrototypeOf(a),v.dispatchPropertyName,{value:o,enumerable:false,writable:true,configurable:true})
return o.i}if(p==="+")return A.jr(a,s)
if(p==="*")throw A.k(A.hT(n))
if(v.leafTags[n]===true){o=A.hr(s)
Object.defineProperty(Object.getPrototypeOf(a),v.dispatchPropertyName,{value:o,enumerable:false,writable:true,configurable:true})
return o.i}else return A.jr(a,s)},
jr(a,b){var s=Object.getPrototypeOf(a)
Object.defineProperty(s,v.dispatchPropertyName,{value:J.ic(b,s,null,null),enumerable:false,writable:true,configurable:true})
return b},
hr(a){return J.ic(a,!1,null,!!a.$iak)},
mo(a,b,c){var s=b.prototype
if(v.leafTags[a]===true)return A.hr(s)
else return J.ic(s,c,null,null)},
mg(){if(!0===$.ia)return
$.ia=!0
A.mh()},
mh(){var s,r,q,p,o,n,m,l
$.hh=Object.create(null)
$.hn=Object.create(null)
A.mf()
s=v.interceptorsByTag
r=Object.getOwnPropertyNames(s)
if(typeof window!="undefined"){window
q=function(){}
for(p=0;p<r.length;++p){o=r[p]
n=$.js.$1(o)
if(n!=null){m=A.mo(o,s[o],n)
if(m!=null){Object.defineProperty(n,v.dispatchPropertyName,{value:m,enumerable:false,writable:true,configurable:true})
q.prototype=n}}}}for(p=0;p<r.length;++p){o=r[p]
if(/^[A-Za-z_]/.test(o)){l=s[o]
s["!"+o]=l
s["~"+o]=l
s["-"+o]=l
s["+"+o]=l
s["*"+o]=l}}},
mf(){var s,r,q,p,o,n,m=B.ax()
m=A.bH(B.ay,A.bH(B.az,A.bH(B.U,A.bH(B.U,A.bH(B.aA,A.bH(B.aB,A.bH(B.aC(B.T),m)))))))
if(typeof dartNativeDispatchHooksTransformer!="undefined"){s=dartNativeDispatchHooksTransformer
if(typeof s=="function")s=[s]
if(Array.isArray(s))for(r=0;r<s.length;++r){q=s[r]
if(typeof q=="function")m=q(m)||m}}p=m.getTag
o=m.getUnknownTag
n=m.prototypeForTag
$.jo=new A.hk(p)
$.jj=new A.hl(o)
$.js=new A.hm(n)},
bH(a,b){return a(b)||b},
m8(a,b){var s=b.length,r=v.rttc[""+s+";"+a]
if(r==null)return null
if(s===0)return r
if(s===r.length)return r.apply(null,b)
return r(b)},
iw(a,b,c,d,e,f){var s=b?"m":"",r=c?"":"i",q=d?"u":"",p=e?"s":"",o=function(g,h){try{return new RegExp(g,h)}catch(n){return n}}(a,s+r+q+p+f)
if(o instanceof RegExp)return o
throw A.k(A.is("Illegal RegExp pattern ("+String(o)+")",a))},
jn(a){if(a.indexOf("$",0)>=0)return a.replace(/\$/g,"$$$$")
return a},
jt(a){if(/[[\]{}()*+?.\\^$|]/.test(a))return a.replace(/[[\]{}()*+?.\\^$|]/g,"\\$&")
return a},
cG(a,b,c){var s
if(typeof b=="string")return A.mr(a,b,c)
if(b instanceof A.bV){s=b.gbB()
s.lastIndex=0
return a.replace(s,A.jn(c))}return A.mq(a,b,c)},
mq(a,b,c){var s,r,q,p
for(s=J.jT(b,a),s=s.gt(s),r=0,q="";s.m();){p=s.gq()
q=q+a.substring(r,p.gbj())+c
r=p.gb7()}s=q+a.substring(r)
return s.charCodeAt(0)==0?s:s},
mr(a,b,c){var s,r,q
if(b===""){if(a==="")return c
s=a.length
for(r=c,q=0;q<s;++q)r=r+a[q]+c
return r.charCodeAt(0)==0?r:r}if(a.indexOf(b,0)<0)return a
if(a.length<500||c.indexOf("$",0)>=0)return a.split(b).join(c)
return a.replace(new RegExp(A.jt(b),"g"),A.jn(c))},
j:function j(a,b){this.a=a
this.b=b},
E:function E(a,b,c){this.a=a
this.b=b
this.c=c},
bO:function bO(){},
eh:function eh(a,b,c){this.a=a
this.b=b
this.c=c},
x:function x(a,b,c){this.a=a
this.b=b
this.$ti=c},
cq:function cq(a,b){this.a=a
this.$ti=b},
be:function be(a,b,c){var _=this
_.a=a
_.b=b
_.c=0
_.d=null
_.$ti=c},
bP:function bP(){},
bt:function bt(a,b,c){this.a=a
this.b=b
this.$ti=c},
cd:function cd(){},
fr:function fr(a,b,c,d,e,f){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f},
c8:function c8(){},
d8:function d8(a,b,c){this.a=a
this.b=b
this.c=c},
dI:function dI(a){this.a=a},
f7:function f7(a){this.a=a},
bQ:function bQ(a,b){this.a=a
this.b=b},
cy:function cy(a){this.a=a
this.b=null},
aL:function aL(){},
cM:function cM(){},
cN:function cN(){},
dD:function dD(){},
dx:function dx(){},
bq:function bq(a,b){this.a=a
this.b=b},
dv:function dv(a){this.a=a},
aC:function aC(a){var _=this
_.a=0
_.f=_.e=_.d=_.c=_.b=null
_.r=0
_.$ti=a},
eF:function eF(a){this.a=a},
eJ:function eJ(a,b){var _=this
_.a=a
_.b=b
_.d=_.c=null},
b6:function b6(a,b){this.a=a
this.$ti=b},
c2:function c2(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=null
_.$ti=d},
eK:function eK(a,b){this.a=a
this.$ti=b},
b7:function b7(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=null
_.$ti=d},
K:function K(a,b){this.a=a
this.$ti=b},
c1:function c1(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=null
_.$ti=d},
hk:function hk(a){this.a=a},
hl:function hl(a){this.a=a},
hm:function hm(a){this.a=a},
aJ:function aJ(){},
bC:function bC(){},
bD:function bD(){},
bV:function bV(a,b){var _=this
_.a=a
_.b=b
_.e=_.d=_.c=null},
cs:function cs(a){this.b=a},
dM:function dM(a,b,c){this.a=a
this.b=b
this.c=c},
dN:function dN(a,b,c){var _=this
_.a=a
_.b=b
_.c=c
_.d=null},
dz:function dz(a,b){this.a=a
this.c=b},
dX:function dX(a,b,c){this.a=a
this.b=b
this.c=c},
dY:function dY(a,b,c){var _=this
_.a=a
_.b=b
_.c=c
_.d=null},
bh(a,b,c){if(a>>>0!==a||a>=c)throw A.k(A.hg(b,a))},
bw:function bw(){},
c6:function c6(){},
de:function de(){},
bx:function bx(){},
c4:function c4(){},
c5:function c5(){},
df:function df(){},
dg:function dg(){},
dh:function dh(){},
di:function di(){},
dj:function dj(){},
dk:function dk(){},
dl:function dl(){},
c7:function c7(){},
dm:function dm(){},
ct:function ct(){},
cu:function cu(){},
cv:function cv(){},
cw:function cw(){},
hN(a,b){var s=b.c
return s==null?b.c=A.cB(a,"as",[b.x]):s},
iI(a){var s=a.w
if(s===6||s===7)return A.iI(a.x)
return s===11||s===12},
kv(a){return a.as},
af(a){return A.fW(v.typeUniverse,a,!1)},
bi(a1,a2,a3,a4){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0=a2.w
switch(a0){case 5:case 1:case 2:case 3:case 4:return a2
case 6:s=a2.x
r=A.bi(a1,s,a3,a4)
if(r===s)return a2
return A.iW(a1,r,!0)
case 7:s=a2.x
r=A.bi(a1,s,a3,a4)
if(r===s)return a2
return A.iV(a1,r,!0)
case 8:q=a2.y
p=A.bG(a1,q,a3,a4)
if(p===q)return a2
return A.cB(a1,a2.x,p)
case 9:o=a2.x
n=A.bi(a1,o,a3,a4)
m=a2.y
l=A.bG(a1,m,a3,a4)
if(n===o&&l===m)return a2
return A.hX(a1,n,l)
case 10:k=a2.x
j=a2.y
i=A.bG(a1,j,a3,a4)
if(i===j)return a2
return A.iX(a1,k,i)
case 11:h=a2.x
g=A.bi(a1,h,a3,a4)
f=a2.y
e=A.lS(a1,f,a3,a4)
if(g===h&&e===f)return a2
return A.iU(a1,g,e)
case 12:d=a2.y
a4+=d.length
c=A.bG(a1,d,a3,a4)
o=a2.x
n=A.bi(a1,o,a3,a4)
if(c===d&&n===o)return a2
return A.hY(a1,n,c,!0)
case 13:b=a2.x
if(b<a4)return a2
a=a3[b-a4]
if(a==null)return a2
return a
default:throw A.k(A.cL("Attempted to substitute unexpected RTI kind "+a0))}},
bG(a,b,c,d){var s,r,q,p,o=b.length,n=A.fX(o)
for(s=!1,r=0;r<o;++r){q=b[r]
p=A.bi(a,q,c,d)
if(p!==q)s=!0
n[r]=p}return s?n:b},
lT(a,b,c,d){var s,r,q,p,o,n,m=b.length,l=A.fX(m)
for(s=!1,r=0;r<m;r+=3){q=b[r]
p=b[r+1]
o=b[r+2]
n=A.bi(a,o,c,d)
if(n!==o)s=!0
l.splice(r,3,q,p,n)}return s?l:b},
lS(a,b,c,d){var s,r=b.a,q=A.bG(a,r,c,d),p=b.b,o=A.bG(a,p,c,d),n=b.c,m=A.lT(a,n,c,d)
if(q===r&&o===p&&m===n)return b
s=new A.dS()
s.a=q
s.b=o
s.c=m
return s},
m(a,b){a[v.arrayRti]=b
return a},
jm(a){var s=a.$S
if(s!=null){if(typeof s=="number")return A.me(s)
return a.$S()}return null},
mi(a,b){var s
if(A.iI(b))if(a instanceof A.aL){s=A.jm(a)
if(s!=null)return s}return A.bl(a)},
bl(a){if(a instanceof A.o)return A.p(a)
if(Array.isArray(a))return A.Z(a)
return A.i0(J.ah(a))},
Z(a){var s=a[v.arrayRti],r=t.r
if(s==null)return r
if(s.constructor!==r.constructor)return r
return s},
p(a){var s=a.$ti
return s!=null?s:A.i0(a)},
i0(a){var s=a.constructor,r=s.$ccache
if(r!=null)return r
return A.ln(a,s)},
ln(a,b){var s=a instanceof A.aL?Object.getPrototypeOf(Object.getPrototypeOf(a)).constructor:b,r=A.l0(v.typeUniverse,s.name)
b.$ccache=r
return r},
me(a){var s,r=v.types,q=r[a]
if(typeof q=="string"){s=A.fW(v.typeUniverse,q,!1)
r[a]=s
return s}return q},
bI(a){return A.bj(A.p(a))},
i4(a){var s
if(a instanceof A.aJ)return A.m9(a.$r,a.aR())
s=a instanceof A.aL?A.jm(a):null
if(s!=null)return s
if(t.dm.b(a))return J.jW(a).a
if(Array.isArray(a))return A.Z(a)
return A.bl(a)},
bj(a){var s=a.r
return s==null?a.r=new A.fV(a):s},
m9(a,b){var s,r,q=b,p=q.length
if(p===0)return t.bQ
if(0>=p)return A.F(q,0)
s=A.cD(v.typeUniverse,A.i4(q[0]),"@<0>")
for(r=1;r<p;++r){if(!(r<q.length))return A.F(q,r)
s=A.iZ(v.typeUniverse,s,A.i4(q[r]))}return A.cD(v.typeUniverse,s,a)},
av(a){return A.bj(A.fW(v.typeUniverse,a,!1))},
lm(a){var s=this
s.b=A.lP(s)
return s.b(a)},
lP(a){var s,r,q,p,o
if(a===t.K)return A.lw
if(A.bm(a))return A.lA
s=a.w
if(s===6)return A.lh
if(s===1)return A.jc
if(s===7)return A.lr
r=A.lO(a)
if(r!=null)return r
if(s===8){q=a.x
if(a.y.every(A.bm)){a.f="$i"+q
if(q==="A")return A.lu
if(a===t.m)return A.lt
return A.lz}}else if(s===10){p=A.m8(a.x,a.y)
o=p==null?A.jc:p
return o==null?A.ag(o):o}return A.lf},
lO(a){if(a.w===8){if(a===t.S)return A.ja
if(a===t.i||a===t.o)return A.lv
if(a===t.N)return A.ly
if(a===t.y)return A.i1}return null},
ll(a){var s=this,r=A.le
if(A.bm(s))r=A.l8
else if(s===t.K)r=A.ag
else if(A.bJ(s)){r=A.lg
if(s===t.h6)r=A.hZ
else if(s===t.dk)r=A.ar
else if(s===t.u)r=A.l3
else if(s===t.cg)r=A.j1
else if(s===t.cD)r=A.l5
else if(s===t.an)r=A.T}else if(s===t.S)r=A.L
else if(s===t.N)r=A.q
else if(s===t.y)r=A.e_
else if(s===t.o)r=A.l6
else if(s===t.i)r=A.l4
else if(s===t.m)r=A.d
s.a=r
return s.a(a)},
lf(a){var s=this
if(a==null)return A.bJ(s)
return A.mk(v.typeUniverse,A.mi(a,s),s)},
lh(a){if(a==null)return!0
return this.x.b(a)},
lz(a){var s,r=this
if(a==null)return A.bJ(r)
s=r.f
if(a instanceof A.o)return!!a[s]
return!!J.ah(a)[s]},
lu(a){var s,r=this
if(a==null)return A.bJ(r)
if(typeof a!="object")return!1
if(Array.isArray(a))return!0
s=r.f
if(a instanceof A.o)return!!a[s]
return!!J.ah(a)[s]},
lt(a){var s=this
if(a==null)return!1
if(typeof a=="object"){if(a instanceof A.o)return!!a[s.f]
return!0}if(typeof a=="function")return!0
return!1},
jb(a){if(typeof a=="object"){if(a instanceof A.o)return t.m.b(a)
return!0}if(typeof a=="function")return!0
return!1},
le(a){var s=this
if(a==null){if(A.bJ(s))return a}else if(s.b(a))return a
throw A.a3(A.j6(a,s),new Error())},
lg(a){var s=this
if(a==null||s.b(a))return a
throw A.a3(A.j6(a,s),new Error())},
j6(a,b){return new A.cz("TypeError: "+A.iP(a,A.am(b,null)))},
iP(a,b){return A.cR(a)+": type '"+A.am(A.i4(a),null)+"' is not a subtype of type '"+b+"'"},
aq(a,b){return new A.cz("TypeError: "+A.iP(a,b))},
lr(a){var s=this
return s.x.b(a)||A.hN(v.typeUniverse,s).b(a)},
lw(a){return a!=null},
ag(a){if(a!=null)return a
throw A.a3(A.aq(a,"Object"),new Error())},
lA(a){return!0},
l8(a){return a},
jc(a){return!1},
i1(a){return!0===a||!1===a},
e_(a){if(!0===a)return!0
if(!1===a)return!1
throw A.a3(A.aq(a,"bool"),new Error())},
l3(a){if(!0===a)return!0
if(!1===a)return!1
if(a==null)return a
throw A.a3(A.aq(a,"bool?"),new Error())},
l4(a){if(typeof a=="number")return a
throw A.a3(A.aq(a,"double"),new Error())},
l5(a){if(typeof a=="number")return a
if(a==null)return a
throw A.a3(A.aq(a,"double?"),new Error())},
ja(a){return typeof a=="number"&&Math.floor(a)===a},
L(a){if(typeof a=="number"&&Math.floor(a)===a)return a
throw A.a3(A.aq(a,"int"),new Error())},
hZ(a){if(typeof a=="number"&&Math.floor(a)===a)return a
if(a==null)return a
throw A.a3(A.aq(a,"int?"),new Error())},
lv(a){return typeof a=="number"},
l6(a){if(typeof a=="number")return a
throw A.a3(A.aq(a,"num"),new Error())},
j1(a){if(typeof a=="number")return a
if(a==null)return a
throw A.a3(A.aq(a,"num?"),new Error())},
ly(a){return typeof a=="string"},
q(a){if(typeof a=="string")return a
throw A.a3(A.aq(a,"String"),new Error())},
ar(a){if(typeof a=="string")return a
if(a==null)return a
throw A.a3(A.aq(a,"String?"),new Error())},
d(a){if(A.jb(a))return a
throw A.a3(A.aq(a,"JSObject"),new Error())},
T(a){if(a==null)return a
if(A.jb(a))return a
throw A.a3(A.aq(a,"JSObject?"),new Error())},
jg(a,b){var s,r,q
for(s="",r="",q=0;q<a.length;++q,r=", ")s+=r+A.am(a[q],b)
return s},
lF(a,b){var s,r,q,p,o,n,m=a.x,l=a.y
if(""===m)return"("+A.jg(l,b)+")"
s=l.length
r=m.split(",")
q=r.length-s
for(p="(",o="",n=0;n<s;++n,o=", "){p+=o
if(q===0)p+="{"
p+=A.am(l[n],b)
if(q>=0)p+=" "+r[q];++q}return p+"})"},
j7(a3,a4,a5){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1=", ",a2=null
if(a5!=null){s=a5.length
if(a4==null)a4=A.m([],t.s)
else a2=a4.length
r=a4.length
for(q=s;q>0;--q)B.b.B(a4,"T"+(r+q))
for(p=t.X,o="<",n="",q=0;q<s;++q,n=a1){m=a4.length
l=m-1-q
if(!(l>=0))return A.F(a4,l)
o=o+n+a4[l]
k=a5[q]
j=k.w
if(!(j===2||j===3||j===4||j===5||k===p))o+=" extends "+A.am(k,a4)}o+=">"}else o=""
p=a3.x
i=a3.y
h=i.a
g=h.length
f=i.b
e=f.length
d=i.c
c=d.length
b=A.am(p,a4)
for(a="",a0="",q=0;q<g;++q,a0=a1)a+=a0+A.am(h[q],a4)
if(e>0){a+=a0+"["
for(a0="",q=0;q<e;++q,a0=a1)a+=a0+A.am(f[q],a4)
a+="]"}if(c>0){a+=a0+"{"
for(a0="",q=0;q<c;q+=3,a0=a1){a+=a0
if(d[q+1])a+="required "
a+=A.am(d[q+2],a4)+" "+d[q]}a+="}"}if(a2!=null){a4.toString
a4.length=a2}return o+"("+a+") => "+b},
am(a,b){var s,r,q,p,o,n,m,l=a.w
if(l===5)return"erased"
if(l===2)return"dynamic"
if(l===3)return"void"
if(l===1)return"Never"
if(l===4)return"any"
if(l===6){s=a.x
r=A.am(s,b)
q=s.w
return(q===11||q===12?"("+r+")":r)+"?"}if(l===7)return"FutureOr<"+A.am(a.x,b)+">"
if(l===8){p=A.lW(a.x)
o=a.y
return o.length>0?p+("<"+A.jg(o,b)+">"):p}if(l===10)return A.lF(a,b)
if(l===11)return A.j7(a,b,null)
if(l===12)return A.j7(a.x,b,a.y)
if(l===13){n=a.x
m=b.length
n=m-1-n
if(!(n>=0&&n<m))return A.F(b,n)
return b[n]}return"?"},
lW(a){var s=A.jy(a)
if(s!=null)return s
return"minified:"+a},
l1(a,b){var s=a.tR[b]
while(typeof s=="string")s=a.tR[s]
return s},
l0(a,b){var s,r,q,p,o,n=a.eT,m=n[b]
if(m==null)return A.fW(a,b,!1)
else if(typeof m=="number"){s=m
r=A.cC(a,5,"#")
q=A.fX(s)
for(p=0;p<s;++p)q[p]=r
o=A.cB(a,b,q)
n[b]=o
return o}else return m},
l_(a,b){return A.j_(a.tR,b)},
kZ(a,b){return A.j_(a.eT,b)},
fW(a,b,c){var s,r=a.eC,q=r.get(b)
if(q!=null)return q
s=A.iY(a,null,b,!1)
r.set(b,s)
return s},
cD(a,b,c){var s,r,q=b.z
if(q==null)q=b.z=new Map()
s=q.get(c)
if(s!=null)return s
r=A.iY(a,b,c,!0)
q.set(c,r)
return r},
iZ(a,b,c){var s,r,q,p=b.Q
if(p==null)p=b.Q=new Map()
s=c.as
r=p.get(s)
if(r!=null)return r
q=A.hX(a,b,c.w===9?c.y:[c])
p.set(s,q)
return q},
iY(a,b,c,d){return A.kR(A.kL(a,b,c,d))},
aW(a,b){b.a=A.ll
b.b=A.lm
return b},
cC(a,b,c){var s,r,q=a.eC.get(c)
if(q!=null)return q
s=new A.at(null,null)
s.w=b
s.as=c
r=A.aW(a,s)
a.eC.set(c,r)
return r},
iW(a,b,c){var s,r=b.as+"?",q=a.eC.get(r)
if(q!=null)return q
s=A.kX(a,b,r,c)
a.eC.set(r,s)
return s},
kX(a,b,c,d){var s,r,q
if(d){s=b.w
r=!0
if(!A.bm(b))if(!(b===t.a||b===t.T))if(s!==6)r=s===7&&A.bJ(b.x)
if(r)return b
else if(s===1)return t.a}q=new A.at(null,null)
q.w=6
q.x=b
q.as=c
return A.aW(a,q)},
iV(a,b,c){var s,r=b.as+"/",q=a.eC.get(r)
if(q!=null)return q
s=A.kV(a,b,r,c)
a.eC.set(r,s)
return s},
kV(a,b,c,d){var s,r
if(d){s=b.w
if(A.bm(b)||b===t.K)return b
else if(s===1)return A.cB(a,"as",[b])
else if(b===t.a||b===t.T)return t.eH}r=new A.at(null,null)
r.w=7
r.x=b
r.as=c
return A.aW(a,r)},
kY(a,b){var s,r,q=""+b+"^",p=a.eC.get(q)
if(p!=null)return p
s=new A.at(null,null)
s.w=13
s.x=b
s.as=q
r=A.aW(a,s)
a.eC.set(q,r)
return r},
cA(a){var s,r,q,p=a.length
for(s="",r="",q=0;q<p;++q,r=",")s+=r+a[q].as
return s},
kU(a){var s,r,q,p,o,n=a.length
for(s="",r="",q=0;q<n;q+=3,r=","){p=a[q]
o=a[q+1]?"!":":"
s+=r+p+o+a[q+2].as}return s},
cB(a,b,c){var s,r,q,p=b
if(c.length>0)p+="<"+A.cA(c)+">"
s=a.eC.get(p)
if(s!=null)return s
r=new A.at(null,null)
r.w=8
r.x=b
r.y=c
if(c.length>0)r.c=c[0]
r.as=p
q=A.aW(a,r)
a.eC.set(p,q)
return q},
hX(a,b,c){var s,r,q,p,o,n
if(b.w===9){s=b.x
r=b.y.concat(c)}else{r=c
s=b}q=s.as+(";<"+A.cA(r)+">")
p=a.eC.get(q)
if(p!=null)return p
o=new A.at(null,null)
o.w=9
o.x=s
o.y=r
o.as=q
n=A.aW(a,o)
a.eC.set(q,n)
return n},
iX(a,b,c){var s,r,q="+"+(b+"("+A.cA(c)+")"),p=a.eC.get(q)
if(p!=null)return p
s=new A.at(null,null)
s.w=10
s.x=b
s.y=c
s.as=q
r=A.aW(a,s)
a.eC.set(q,r)
return r},
iU(a,b,c){var s,r,q,p,o,n=b.as,m=c.a,l=m.length,k=c.b,j=k.length,i=c.c,h=i.length,g="("+A.cA(m)
if(j>0){s=l>0?",":""
g+=s+"["+A.cA(k)+"]"}if(h>0){s=l>0?",":""
g+=s+"{"+A.kU(i)+"}"}r=n+(g+")")
q=a.eC.get(r)
if(q!=null)return q
p=new A.at(null,null)
p.w=11
p.x=b
p.y=c
p.as=r
o=A.aW(a,p)
a.eC.set(r,o)
return o},
hY(a,b,c,d){var s,r=b.as+("<"+A.cA(c)+">"),q=a.eC.get(r)
if(q!=null)return q
s=A.kW(a,b,c,r,d)
a.eC.set(r,s)
return s},
kW(a,b,c,d,e){var s,r,q,p,o,n,m,l
if(e){s=c.length
r=A.fX(s)
for(q=0,p=0;p<s;++p){o=c[p]
if(o.w===1){r[p]=o;++q}}if(q>0){n=A.bi(a,b,r,0)
m=A.bG(a,c,r,0)
return A.hY(a,n,m,c!==m)}}l=new A.at(null,null)
l.w=12
l.x=b
l.y=c
l.as=d
return A.aW(a,l)},
kL(a,b,c,d){return{u:a,e:b,r:c,s:[],p:0,n:d}},
kR(a){var s,r,q,p,o,n,m,l=a.r,k=a.s
for(s=l.length,r=0;r<s;){q=l.charCodeAt(r)
if(q>=48&&q<=57)r=A.kN(r+1,q,l,k)
else if((((q|32)>>>0)-97&65535)<26||q===95||q===36||q===124)r=A.iR(a,r,l,k,!1)
else if(q===46)r=A.iR(a,r,l,k,!0)
else{++r
switch(q){case 44:break
case 58:k.push(!1)
break
case 33:k.push(!0)
break
case 59:k.push(A.bg(a.u,a.e,k.pop()))
break
case 94:k.push(A.kY(a.u,k.pop()))
break
case 35:k.push(A.cC(a.u,5,"#"))
break
case 64:k.push(A.cC(a.u,2,"@"))
break
case 126:k.push(A.cC(a.u,3,"~"))
break
case 60:k.push(a.p)
a.p=k.length
break
case 62:A.kP(a,k)
break
case 38:A.kO(a,k)
break
case 63:p=a.u
k.push(A.iW(p,A.bg(p,a.e,k.pop()),a.n))
break
case 47:p=a.u
k.push(A.iV(p,A.bg(p,a.e,k.pop()),a.n))
break
case 40:k.push(-3)
k.push(a.p)
a.p=k.length
break
case 41:A.kM(a,k)
break
case 91:k.push(a.p)
a.p=k.length
break
case 93:o=k.splice(a.p)
A.iS(a.u,a.e,o)
a.p=k.pop()
k.push(o)
k.push(-1)
break
case 123:k.push(a.p)
a.p=k.length
break
case 125:o=k.splice(a.p)
A.kS(a.u,a.e,o)
a.p=k.pop()
k.push(o)
k.push(-2)
break
case 43:n=l.indexOf("(",r)
k.push(l.substring(r,n))
k.push(-4)
k.push(a.p)
a.p=k.length
r=n+1
break
default:throw"Bad character "+q}}}m=k.pop()
return A.bg(a.u,a.e,m)},
kN(a,b,c,d){var s,r,q=b-48
for(s=c.length;a<s;++a){r=c.charCodeAt(a)
if(!(r>=48&&r<=57))break
q=q*10+(r-48)}d.push(q)
return a},
iR(a,b,c,d,e){var s,r,q,p,o,n,m=b+1
for(s=c.length;m<s;++m){r=c.charCodeAt(m)
if(r===46){if(e)break
e=!0}else{if(!((((r|32)>>>0)-97&65535)<26||r===95||r===36||r===124))q=r>=48&&r<=57
else q=!0
if(!q)break}}p=c.substring(b,m)
if(e){s=a.u
o=a.e
if(o.w===9)o=o.x
n=A.l1(s,o.x)[p]
if(n==null)A.bo('No "'+p+'" in "'+A.kv(o)+'"')
d.push(A.cD(s,o,n))}else d.push(p)
return m},
kP(a,b){var s,r=a.u,q=A.iQ(a,b),p=b.pop()
if(typeof p=="string")b.push(A.cB(r,p,q))
else{s=A.bg(r,a.e,p)
switch(s.w){case 11:b.push(A.hY(r,s,q,a.n))
break
default:b.push(A.hX(r,s,q))
break}}},
kM(a,b){var s,r,q,p=a.u,o=b.pop(),n=null,m=null
if(typeof o=="number")switch(o){case-1:n=b.pop()
break
case-2:m=b.pop()
break
default:b.push(o)
break}else b.push(o)
s=A.iQ(a,b)
o=b.pop()
switch(o){case-3:o=b.pop()
if(n==null)n=p.sEA
if(m==null)m=p.sEA
r=A.bg(p,a.e,o)
q=new A.dS()
q.a=s
q.b=n
q.c=m
b.push(A.iU(p,r,q))
return
case-4:b.push(A.iX(p,b.pop(),s))
return
default:throw A.k(A.cL("Unexpected state under `()`: "+A.z(o)))}},
kO(a,b){var s=b.pop()
if(0===s){b.push(A.cC(a.u,1,"0&"))
return}if(1===s){b.push(A.cC(a.u,4,"1&"))
return}throw A.k(A.cL("Unexpected extended operation "+A.z(s)))},
iQ(a,b){var s=b.splice(a.p)
A.iS(a.u,a.e,s)
a.p=b.pop()
return s},
bg(a,b,c){if(typeof c=="string")return A.cB(a,c,a.sEA)
else if(typeof c=="number"){b.toString
return A.kQ(a,b,c)}else return c},
iS(a,b,c){var s,r=c.length
for(s=0;s<r;++s)c[s]=A.bg(a,b,c[s])},
kS(a,b,c){var s,r=c.length
for(s=2;s<r;s+=3)c[s]=A.bg(a,b,c[s])},
kQ(a,b,c){var s,r,q=b.w
if(q===9){if(c===0)return b.x
s=b.y
r=s.length
if(c<=r)return s[c-1]
c-=r
b=b.x
q=b.w}else if(c===0)return b
if(q!==8)throw A.k(A.cL("Indexed base must be an interface type"))
s=b.y
if(c<=s.length)return s[c-1]
throw A.k(A.cL("Bad index "+c+" for "+b.j(0)))},
mk(a,b,c){var s,r=b.d
if(r==null)r=b.d=new Map()
s=r.get(c)
if(s==null){s=A.a_(a,b,null,c,null)
r.set(c,s)}return s},
a_(a,b,c,d,e){var s,r,q,p,o,n,m,l,k,j,i
if(b===d)return!0
if(A.bm(d))return!0
s=b.w
if(s===4)return!0
if(A.bm(b))return!1
if(b.w===1)return!0
r=s===13
if(r)if(A.a_(a,c[b.x],c,d,e))return!0
q=d.w
p=t.a
if(b===p||b===t.T){if(q===7)return A.a_(a,b,c,d.x,e)
return d===p||d===t.T||q===6}if(d===t.K){if(s===7)return A.a_(a,b.x,c,d,e)
return s!==6}if(s===7){if(!A.a_(a,b.x,c,d,e))return!1
return A.a_(a,A.hN(a,b),c,d,e)}if(s===6)return A.a_(a,p,c,d,e)&&A.a_(a,b.x,c,d,e)
if(q===7){if(A.a_(a,b,c,d.x,e))return!0
return A.a_(a,b,c,A.hN(a,d),e)}if(q===6)return A.a_(a,b,c,p,e)||A.a_(a,b,c,d.x,e)
if(r)return!1
p=s!==11
if((!p||s===12)&&d===t.Z)return!0
o=s===10
if(o&&d===t.gT)return!0
if(q===12){if(b===t.g)return!0
if(s!==12)return!1
n=b.y
m=d.y
l=n.length
if(l!==m.length)return!1
c=c==null?n:n.concat(c)
e=e==null?m:m.concat(e)
for(k=0;k<l;++k){j=n[k]
i=m[k]
if(!A.a_(a,j,c,i,e)||!A.a_(a,i,e,j,c))return!1}return A.j9(a,b.x,c,d.x,e)}if(q===11){if(b===t.g)return!0
if(p)return!1
return A.j9(a,b,c,d,e)}if(s===8){if(q!==8)return!1
return A.ls(a,b,c,d,e)}if(o&&q===10)return A.lx(a,b,c,d,e)
return!1},
j9(a3,a4,a5,a6,a7){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2
if(!A.a_(a3,a4.x,a5,a6.x,a7))return!1
s=a4.y
r=a6.y
q=s.a
p=r.a
o=q.length
n=p.length
if(o>n)return!1
m=n-o
l=s.b
k=r.b
j=l.length
i=k.length
if(o+j<n+i)return!1
for(h=0;h<o;++h){g=q[h]
if(!A.a_(a3,p[h],a7,g,a5))return!1}for(h=0;h<m;++h){g=l[h]
if(!A.a_(a3,p[o+h],a7,g,a5))return!1}for(h=0;h<i;++h){g=l[m+h]
if(!A.a_(a3,k[h],a7,g,a5))return!1}f=s.c
e=r.c
d=f.length
c=e.length
for(b=0,a=0;a<c;a+=3){a0=e[a]
for(;;){if(b>=d)return!1
a1=f[b]
b+=3
if(a0<a1)return!1
a2=f[b-2]
if(a1<a0){if(a2)return!1
continue}g=e[a+1]
if(a2&&!g)return!1
g=f[b-1]
if(!A.a_(a3,e[a+2],a7,g,a5))return!1
break}}while(b<d){if(f[b+1])return!1
b+=3}return!0},
ls(a,b,c,d,e){var s,r,q,p,o,n=b.x,m=d.x
while(n!==m){s=a.tR[n]
if(s==null)return!1
if(typeof s=="string"){n=s
continue}r=s[m]
if(r==null)return!1
q=r.length
p=q>0?new Array(q):v.typeUniverse.sEA
for(o=0;o<q;++o)p[o]=A.cD(a,b,r[o])
return A.j0(a,p,null,c,d.y,e)}return A.j0(a,b.y,null,c,d.y,e)},
j0(a,b,c,d,e,f){var s,r=b.length
for(s=0;s<r;++s)if(!A.a_(a,b[s],d,e[s],f))return!1
return!0},
lx(a,b,c,d,e){var s,r=b.y,q=d.y,p=r.length
if(p!==q.length)return!1
if(b.x!==d.x)return!1
for(s=0;s<p;++s)if(!A.a_(a,r[s],c,q[s],e))return!1
return!0},
bJ(a){var s=a.w,r=!0
if(!(a===t.a||a===t.T))if(!A.bm(a))if(s!==6)r=s===7&&A.bJ(a.x)
return r},
bm(a){var s=a.w
return s===2||s===3||s===4||s===5||a===t.X},
j_(a,b){var s,r,q=Object.keys(b),p=q.length
for(s=0;s<p;++s){r=q[s]
a[r]=b[r]}},
fX(a){return a>0?new Array(a):v.typeUniverse.sEA},
at:function at(a,b){var _=this
_.a=a
_.b=b
_.r=_.f=_.d=_.c=null
_.w=0
_.as=_.Q=_.z=_.y=_.x=null},
dS:function dS(){this.c=this.b=this.a=null},
fV:function fV(a){this.a=a},
dR:function dR(){},
cz:function cz(a){this.a=a},
kF(){var s,r,q
if(self.scheduleImmediate!=null)return A.m_()
if(self.MutationObserver!=null&&self.document!=null){s={}
r=self.document.createElement("div")
q=self.document.createElement("span")
s.a=null
new self.MutationObserver(A.hb(new A.fx(s),1)).observe(r,{childList:true})
return new A.fw(s,r,q)}else if(self.setImmediate!=null)return A.m0()
return A.m1()},
kG(a){self.scheduleImmediate(A.hb(new A.fy(t.M.a(a)),0))},
kH(a){self.setImmediate(A.hb(new A.fz(t.M.a(a)),0))},
kI(a){t.M.a(a)
A.kT(0,a)},
kT(a,b){var s=new A.fT()
s.cn(a,b)
return s},
jd(a){return new A.dO(new A.V($.P,a.h("V<0>")),a.h("dO<0>"))},
j4(a,b){a.$2(0,null)
b.b=!0
return b.a},
i_(a,b){A.l9(a,b)},
j3(a,b){b.b2(a)},
j2(a,b){b.b4(A.aK(a),A.bk(a))},
l9(a,b){var s,r,q=new A.fZ(b),p=new A.h_(b)
if(a instanceof A.V)a.bO(q,p,t.z)
else{s=t.z
if(a instanceof A.V)a.cb(q,p,s)
else{r=new A.V($.P,t._)
r.a=8
r.c=a
r.bO(q,p,s)}}},
ji(a){var s=function(b,c){return function(d,e){while(true){try{b(d,e)
break}catch(q){e=q
d=c}}}}(a,1),r=$.P
return r.bG(r,t.as.a(new A.ha(s)),t.H,t.S,t.z)},
iT(a,b,c){return 0},
e5(a){var s
if(t.C.b(a)){s=a.ga2()
if(s!=null)return s}return B.D},
lo(a,b){var s=$.P
if(s===B.n)return null
s.cH(s,a,b)
return null},
lp(a,b){if($.P!==B.n)A.lo(a,b)
if(b==null)if(t.C.b(a)){b=a.ga2()
if(b==null){A.iG(a,B.D)
b=B.D}}else b=B.D
else if(t.C.b(a))A.iG(a,b)
return new A.ao(a,b)},
hV(a,b,c){var s,r,q,p,o,n={},m=n.a=a
for(s=t._;r=m.a,(r&4)!==0;m=a){a=s.a(m.c)
n.a=a}if(m===b){s=A.kw()
b.aJ(new A.ao(new A.az(!0,m,null,"Cannot complete a future with itself"),s))
return}q=b.a&1
s=m.a=r|q
if((s&24)===0){p=t.F.a(b.c)
b.a=b.a&1|4
b.c=m
m.bE(p)
return}if(!c)if(b.c==null)m=(s&16)===0||q!==0
else m=!1
else m=!0
if(m){p=b.a6()
b.af(n.a)
A.bd(b,p)
return}b.a^=2
o=b.b
o.a7(o,new A.fH(n,b))},
bd(a,b){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e={},d=e.a=a
for(s=t.n,r=t.F;;){q={}
p=d.a
o=(p&16)===0
n=!o
if(b==null){if(n&&(p&1)===0){m=s.a(d.c)
d=d.b
d.aS(d,m.a,m.b)}return}q.a=b
l=b.a
for(d=b;l!=null;d=l,l=k){d.a=null
A.bd(e.a,d)
q.a=l
k=l.a}j=e.a.c
q.b=n
q.c=j
if(o){p=d.c
p=(p&1)!==0||(p&15)===8}else p=!0
if(p){i=d.b.b
h=$.P
if(h!==i)$.P=i
else h=null
d=d.c
if((d&15)===8)new A.fL(q,e,n).$0()
else if(o){if((d&1)!==0)new A.fK(q,j).$0()}else if((d&2)!==0)new A.fJ(e,q).$0()
if(h!=null)$.P=h
d=q.c
if(d instanceof A.V){p=q.a.$ti
p=p.h("as<2>").b(d)||!p.y[1].b(d)}else p=!1
if(p){g=q.a.b
if((d.a&24)!==0){f=r.a(g.c)
g.c=null
b=g.ai(f)
g.a=d.a&30|g.a&1
g.c=d.c
e.a=d
continue}else A.hV(d,g,!0)
return}}g=q.a.b
f=r.a(g.c)
g.c=null
b=g.ai(f)
d=q.b
p=q.c
if(!d){g.$ti.c.a(p)
g.a=8
g.c=p}else{s.a(p)
g.a=g.a&1|16
g.c=p}e.a=g
d=g}},
lG(a,b){var s=t.Q
if(s.b(a))return b.bG(b,s.a(a),t.z,t.K,t.j)
s=t.v
if(s.b(a))return b.aY(b,s.a(a),t.z,t.K)
throw A.k(A.cJ(a,"onError",u.c))},
lC(){var s,r
for(s=$.bF;s!=null;s=$.bF){$.cF=null
r=s.b
$.bF=r
if(r==null)$.cE=null
s.a.$0()}},
lR(){$.i2=!0
try{A.lC()}finally{$.cF=null
$.i2=!1
if($.bF!=null)$.ii().$1(A.jk())}},
jh(a){var s=new A.dP(a),r=$.cE
if(r==null){$.bF=$.cE=s
if(!$.i2)$.ii().$1(A.jk())}else $.cE=r.b=s},
lJ(a){var s,r,q,p=$.bF
if(p==null){A.jh(a)
$.cF=$.cE
return}s=new A.dP(a)
r=$.cF
if(r==null){s.b=p
$.bF=$.cF=s}else{q=r.b
s.b=q
$.cF=r.b=s
if(q==null)$.cE=s}},
hv(a){var s=$.P
if(B.n===s){A.i3(B.n,a)
return}A.i3(s,s.bH(s,a,t.H))
return},
mE(a,b){A.i6(a,"stream",t.K)
return new A.dW(b.h("dW<0>"))},
lH(a,b){A.lJ(new A.h4(a,b))},
i3(a,b){if(B.n!==a)b=a.da(b,t.H)
A.jh(b)},
fx:function fx(a){this.a=a},
fw:function fw(a,b,c){this.a=a
this.b=b
this.c=c},
fy:function fy(a){this.a=a},
fz:function fz(a){this.a=a},
fT:function fT(){},
fU:function fU(a,b){this.a=a
this.b=b},
dO:function dO(a,b){this.a=a
this.b=!1
this.$ti=b},
fZ:function fZ(a){this.a=a},
h_:function h_(a){this.a=a},
ha:function ha(a){this.a=a},
a9:function a9(a,b){var _=this
_.a=a
_.e=_.d=_.c=_.b=null
_.$ti=b},
bE:function bE(a,b){this.a=a
this.$ti=b},
ao:function ao(a,b){this.a=a
this.b=b},
dQ:function dQ(){},
cl:function cl(a,b){this.a=a
this.$ti=b},
bc:function bc(a,b,c,d,e){var _=this
_.a=null
_.b=a
_.c=b
_.d=c
_.e=d
_.$ti=e},
V:function V(a,b){var _=this
_.a=0
_.b=a
_.c=null
_.$ti=b},
fE:function fE(a,b){this.a=a
this.b=b},
fI:function fI(a,b){this.a=a
this.b=b},
fH:function fH(a,b){this.a=a
this.b=b},
fG:function fG(a,b){this.a=a
this.b=b},
fF:function fF(a,b){this.a=a
this.b=b},
fL:function fL(a,b,c){this.a=a
this.b=b
this.c=c},
fM:function fM(a,b){this.a=a
this.b=b},
fN:function fN(a){this.a=a},
fK:function fK(a,b){this.a=a
this.b=b},
fJ:function fJ(a,b){this.a=a
this.b=b},
dP:function dP(a){this.a=a
this.b=null},
dy:function dy(){},
fi:function fi(a,b){this.a=a
this.b=b},
fj:function fj(a,b){this.a=a
this.b=b},
dW:function dW(a){this.$ti=a},
ft:function ft(){},
fu:function fu(a,b,c){this.a=a
this.b=b
this.c=c},
fv:function fv(a,b,c){this.a=a
this.b=b
this.c=c},
h4:function h4(a,b){this.a=a
this.b=b},
ko(a,b){return new A.aC(a.h("@<0>").v(b).h("aC<1,2>"))},
aE(a,b,c){return b.h("@<0>").v(c).h("iy<1,2>").a(A.ma(a,new A.aC(b.h("@<0>").v(c).h("aC<1,2>"))))},
a4(a,b){return new A.aC(a.h("@<0>").v(b).h("aC<1,2>"))},
eL(a){return new A.bf(a.h("bf<0>"))},
kp(a,b){return b.h("iz<0>").a(A.mb(a,new A.bf(b.h("bf<0>"))))},
hW(){var s=Object.create(null)
s["<non-identifier-key>"]=s
delete s["<non-identifier-key>"]
return s},
aR(a,b,c){var s=A.ko(b,c)
s.H(0,a)
return s},
hM(a){var s,r
if(A.ib(a))return"{...}"
s=new A.bz("")
try{r={}
B.b.B($.an,a)
s.a+="{"
r.a=!0
a.P(0,new A.eN(r,s))
s.a+="}"}finally{if(0>=$.an.length)return A.F($.an,-1)
$.an.pop()}r=s.a
return r.charCodeAt(0)==0?r:r},
bf:function bf(a){var _=this
_.a=0
_.f=_.e=_.d=_.c=_.b=null
_.r=0
_.$ti=a},
dV:function dV(a){this.a=a
this.c=this.b=null},
cr:function cr(a,b,c){var _=this
_.a=a
_.b=b
_.d=_.c=null
_.$ti=c},
C:function C(){},
I:function I(){},
eM:function eM(a){this.a=a},
eN:function eN(a,b){this.a=a
this.b=b},
aS:function aS(){},
cx:function cx(){},
lE(a,b){var s,r,q,p=null
try{p=JSON.parse(a)}catch(r){s=A.aK(r)
q=A.is(String(s),null)
throw A.k(q)}q=A.h0(p)
return q},
h0(a){var s
if(a==null)return null
if(typeof a!="object")return a
if(!Array.isArray(a))return new A.dT(a,Object.create(null))
for(s=0;s<a.length;++s)a[s]=A.h0(a[s])
return a},
ix(a,b,c){return new A.bZ(a,b)},
lb(a){return a.dU()},
kJ(a,b){return new A.fP(a,[],A.m6())},
kK(a,b,c){var s,r=new A.bz(""),q=A.kJ(r,b)
q.aG(a)
s=r.a
return s.charCodeAt(0)==0?s:s},
dT:function dT(a,b){this.a=a
this.b=b
this.c=null},
dU:function dU(a){this.a=a},
cO:function cO(){},
cQ:function cQ(){},
bZ:function bZ(a,b){this.a=a
this.b=b},
d9:function d9(a,b){this.a=a
this.b=b},
eG:function eG(){},
eI:function eI(a){this.b=a},
eH:function eH(a){this.a=a},
fQ:function fQ(){},
fR:function fR(a,b){this.a=a
this.b=b},
fP:function fP(a,b,c){this.c=a
this.a=b
this.b=c},
hG(a){},
k9(a,b){a=A.a3(a,new Error())
if(a==null)a=A.ag(a)
a.stack=b.j(0)
throw a},
iA(a,b,c,d){var s,r=c?J.kj(a,d):J.ki(a,d)
if(a!==0&&b!=null)for(s=0;s<r.length;++s)r[s]=b
return r},
iB(a,b,c){var s,r=A.m([],c.h("D<0>"))
for(s=J.bp(a);s.m();)B.b.B(r,c.a(s.gq()))
if(b)return r
r.$flags=1
return r},
b8(a,b){var s,r=A.m([],b.h("D<0>"))
for(s=a.gt(a);s.m();)B.b.B(r,s.gq())
return r},
dt(a,b,c){return new A.bV(a,A.iw(a,!1,b,!1,c,""))},
iK(a,b,c){var s=J.bp(b)
if(!s.m())return a
if(c.length===0){do a+=A.z(s.gq())
while(s.m())}else{a+=A.z(s.gq())
while(s.m())a=a+c+A.z(s.gq())}return a},
kw(){return A.bk(new Error())},
cR(a){if(typeof a=="number"||A.i1(a)||a==null)return J.B(a)
if(typeof a=="string")return JSON.stringify(a)
return A.iF(a)},
ka(a,b){A.i6(a,"error",t.K)
A.i6(b,"stackTrace",t.j)
A.k9(a,b)},
cL(a){return new A.cK(a)},
cI(a,b){return new A.az(!1,null,b,a)},
cJ(a,b,c){return new A.az(!0,a,b,c)},
kr(a,b){return new A.ca(null,null,!0,a,b,"Value not in range")},
cb(a,b,c,d,e){return new A.ca(b,c,!0,a,d,"Invalid value")},
kt(a,b,c){if(0>a||a>c)throw A.k(A.cb(a,0,c,"start",null))
if(b!=null){if(a>b||b>c)throw A.k(A.cb(b,a,c,"end",null))
return b}return c},
ks(a,b){if(a<0)throw A.k(A.cb(a,0,null,b,null))
return a},
iu(a,b,c,d){return new A.d3(b,!0,a,d,"Index out of range")},
dJ(a){return new A.ci(a)},
hT(a){return new A.dH(a)},
aU(a){return new A.b9(a)},
ad(a){return new A.cP(a)},
is(a,b){return new A.ey(a,b)},
kh(a,b,c){var s,r
if(A.ib(a)){if(b==="("&&c===")")return"(...)"
return b+"..."+c}s=A.m([],t.s)
B.b.B($.an,a)
try{A.lB(a,s)}finally{if(0>=$.an.length)return A.F($.an,-1)
$.an.pop()}r=A.iK(b,t.c.a(s),", ")+c
return r.charCodeAt(0)==0?r:r},
hH(a,b,c){var s,r
if(A.ib(a))return b+"..."+c
s=new A.bz(b)
B.b.B($.an,a)
try{r=s
r.a=A.iK(r.a,a,", ")}finally{if(0>=$.an.length)return A.F($.an,-1)
$.an.pop()}s.a+=c
r=s.a
return r.charCodeAt(0)==0?r:r},
lB(a,b){var s,r,q,p,o,n,m,l=a.gt(a),k=0,j=0
for(;;){if(!(k<80||j<3))break
if(!l.m())return
s=A.z(l.gq())
B.b.B(b,s)
k+=s.length+2;++j}if(!l.m()){if(j<=5)return
if(0>=b.length)return A.F(b,-1)
r=b.pop()
if(0>=b.length)return A.F(b,-1)
q=b.pop()}else{p=l.gq();++j
if(!l.m()){if(j<=4){B.b.B(b,A.z(p))
return}r=A.z(p)
if(0>=b.length)return A.F(b,-1)
q=b.pop()
k+=r.length+2}else{o=l.gq();++j
for(;l.m();p=o,o=n){n=l.gq();++j
if(j>100){for(;;){if(!(k>75&&j>3))break
if(0>=b.length)return A.F(b,-1)
k-=b.pop().length+2;--j}B.b.B(b,"...")
return}}q=A.z(p)
r=A.z(o)
k+=r.length+q.length+4}}if(j>b.length+2){k+=5
m="..."}else m=null
for(;;){if(!(k>80&&b.length>3))break
if(0>=b.length)return A.F(b,-1)
k-=b.pop().length+2
if(m==null){k+=5
m="..."}}if(m!=null)B.b.B(b,m)
B.b.B(b,q)
B.b.B(b,r)},
iC(a,b,c,d,e){return new A.b0(a,b.h("@<0>").v(c).v(d).v(e).h("b0<1,2,3,4>"))},
iD(a,b,c,d){var s
if(B.I===c){s=B.q.gF(a)
b=J.aw(b)
return A.hR(A.aV(A.aV($.hB(),s),b))}if(B.I===d){s=B.q.gF(a)
b=J.aw(b)
c=J.aw(c)
return A.hR(A.aV(A.aV(A.aV($.hB(),s),b),c))}s=B.q.gF(a)
b=J.aw(b)
c=J.aw(c)
d=J.aw(d)
d=A.hR(A.aV(A.aV(A.aV(A.aV($.hB(),s),b),c),d))
return d},
fA:function fA(){},
M:function M(){},
cK:function cK(a){this.a=a},
aH:function aH(){},
az:function az(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
ca:function ca(a,b,c,d,e,f){var _=this
_.e=a
_.f=b
_.a=c
_.b=d
_.c=e
_.d=f},
d3:function d3(a,b,c,d,e){var _=this
_.f=a
_.a=b
_.b=c
_.c=d
_.d=e},
ci:function ci(a){this.a=a},
dH:function dH(a){this.a=a},
b9:function b9(a){this.a=a},
cP:function cP(a){this.a=a},
dp:function dp(){},
cg:function cg(){},
fD:function fD(a){this.a=a},
ey:function ey(a,b){this.a=a
this.b=b},
e:function e(){},
t:function t(a,b,c){this.a=a
this.b=b
this.$ti=c},
a6:function a6(){},
o:function o(){},
dZ:function dZ(){},
bz:function bz(a){this.a=a},
cS:function cS(a,b){this.a=a
this.$ti=b},
e6:function e6(){},
iO(a){var s,r,q,p,o,n=null,m=A.T(A.d(v.G.document).activeElement)
if(m==null||!A.e_(a.contains(m)))return n
s=A.q(m.tagName).toLowerCase()
if(s==="input"){r=A.q(m.value)
q=A.q(m.id).length===0?n:A.q(m.id)
p=A.q(m.name).length===0?n:A.q(m.name)
o=A.q(m.type).length===0?n:A.q(m.type)
return new A.dL("input",r,q,p,o,A.iN(a,m),A.hZ(m.selectionStart),A.hZ(m.selectionEnd))}if(s==="textarea"){r=A.q(m.value)
q=A.q(m.id).length===0?n:A.q(m.id)
p=A.q(m.name).length===0?n:A.q(m.name)
return new A.dL("textarea",r,q,p,n,A.iN(a,m),A.L(m.selectionStart),A.L(m.selectionEnd))}return n},
iN(a,b){var s,r,q,p,o,n=A.m([],t.dC),m=n.$flags|0,l=b
for(;;){s=l!==a
if(!s)break
r=A.T(l.parentNode)
if(r==null)return null
q=A.d(r.childNodes)
o=0
for(;;){if(!(o<A.L(q.length))){p=-1
break}if(A.T(q.item(o))===l){p=o
break}++o}if(p===-1)return null
m&1&&A.e2(n,"insert",2)
n.splice(0,0,p)
l=r}if(s)return null
return n},
el:function el(a,b,c){var _=this
_.a=a
_.c=_.b=null
_.d=b
_.e=c
_.r=_.f=!1},
ev:function ev(a){this.a=a},
ep:function ep(a,b){this.a=a
this.b=b},
eu:function eu(a,b){this.a=a
this.b=b},
er:function er(a){this.a=a},
es:function es(a){this.a=a},
em:function em(a,b){this.a=a
this.b=b},
et:function et(a,b){this.a=a
this.b=b},
en:function en(){},
eo:function eo(){},
eq:function eq(a,b){this.a=a
this.b=b},
cm:function cm(a,b,c){var _=this
_.a=a
_.b=b
_.c=null
_.d=c
_.f=_.e=!1},
dL:function dL(a,b,c,d,e,f,g,h){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f
_.r=g
_.w=h},
U:function U(){},
Y:function Y(){},
r(a,b,c,d,e){var s,r,q,p,o,n,m,l="className",k=null,j="style",i=a.k(0,l),h=i==null?k:J.B(i),g=a.k(0,j)
i=c==null
s=i?k:c.U()
if(s==null)s=B.a
A:{if(t.G.b(g)){r=g
break A}if(typeof g=="string"){r=A.aE(["_cssText",g],t.N,t.X)
break A}r=B.a
break A}q=A.jp(d,B.a,s,e,r)
r=t.N
s=t.X
p=A.aR(a,r,s)
p.V(0,j)
if(i)o=k
else o=c.aa!=null||c.ab!=null||c.ac!=null||c.ad!=null||c.a9!=null||c.az!=null||c.aA!=null||c.aB!=null||c.aC!=null||c.aD!=null
if(o===!0){c.toString
n="flint-s-"+B.q.dI(A.lQ(A.lL(c)),36)}else n=k
m=A.ml(A.m([h,b,n],t.d4))
s=A.aR(p,r,s)
if(m.length!==0)s.i(0,l,m)
if(n!=null){c.toString
s.i(0,"_flintStyleCss",A.lK(n,c))}if(q.a!==0){if(typeof g=="string"){i=i?k:c.U()
i=new A.ac(A.m([A.hw(A.jp(d,B.a,i==null?B.a:i,e,B.a)),g],t.s),t.h.a(new A.hs()),t.B).E(0,"; ")}else i=q
s.i(0,j,i)}return s},
jp(a,b,c,d,e){var s,r,q,p,o,n,m=A.a4(t.N,t.X)
for(s=[a,b,c,d,e],r=s.length,q=0;q<r;++q)for(p=s[q].gJ(),p=p.gt(p);p.m();){o=p.gq()
n=o.b
if(n!=null&&o.a!=="_cssText")m.i(0,o.a,n)}return m},
u(a,b){var s,r,q=[]
if(a!=null)q.push(a)
B.b.H(q,b)
s=A.Z(q)
r=s.h("O<1,y>")
q=A.b8(new A.O(q,s.h("y(1)").a(A.i8()),r),r.h("ab.E"))
q.$flags=1
return q},
mu(a){var s
if(a instanceof A.y)return a
if(a instanceof A.U)return new A.b3(a)
if(t.c.b(a))return new A.b4(J.jX(a,A.i8(),t.w).cc(0,!1))
s=a==null?null:J.B(a)
return new A.aM(s==null?"":s)},
ml(a){var s=A.Z(a)
return new A.a2(new A.ac(a,s.h("J(1)").a(new A.ho()),s.h("ac<1>")),s.h("c(1)").a(new A.hp()),s.h("a2<1,c>")).E(0," ")},
hw(a){var s=A.p(a).h("K<1,2>")
return new A.a2(new A.ac(new A.K(a,s),s.h("J(e.E)").a(new A.hx()),s.h("ac<e.E>")),s.h("c(e.E)").a(new A.hy()),s.h("a2<e.E,c>")).E(0,"; ")},
lK(a,b){var s,r,q,p,o,n=A.m([],t.s)
for(s=b.gbk(),s=new A.K(s,A.p(s).h("K<1,2>")).gt(0),r="."+a;s.m();){q=s.d
p=A.i5(q.b.U())
if(p.length===0)continue
B.b.B(n,r+q.a+" { "+p+"; }")}for(s=b.gca(),s=new A.K(s,A.p(s).h("K<1,2>")).gt(0);s.m();){q=s.d
p=A.i5(q.b.U())
if(p.length===0)continue
o=q.a.c
B.b.B(n,'[data-theme="'+o+'"] .'+a+", ."+a+'[data-theme="'+o+'"] { '+p+"; }")}for(s=b.gbT(),s=new A.K(s,A.p(s).h("K<1,2>")).gt(0);s.m();){q=s.d
p=A.i5(q.b.U())
if(p.length===0)continue
B.b.B(n,"@media (min-width: "+q.a.c+"px) { ."+a+" { "+p+"; } }")}return B.b.E(n,"\n")},
lL(a){var s,r=a.gbk(),q=A.p(r).h("K<1,2>"),p=t.N
r=A.b8(A.dd(new A.K(r,q),q.h("c(e.E)").a(new A.h5()),q.h("e.E"),p),p)
q=a.gca()
s=A.p(q).h("K<1,2>")
B.b.H(r,A.dd(new A.K(q,s),s.h("c(e.E)").a(new A.h6()),s.h("e.E"),p))
s=a.gbT()
q=A.p(s).h("K<1,2>")
B.b.H(r,A.dd(new A.K(s,q),q.h("c(e.E)").a(new A.h7()),q.h("e.E"),p))
return B.b.E(r,"|")},
i5(a){var s=A.p(a).h("K<1,2>")
return new A.a2(new A.ac(new A.K(a,s),s.h("J(e.E)").a(new A.h8()),s.h("ac<e.E>")),s.h("c(e.E)").a(new A.h9()),s.h("a2<e.E,c>")).E(0,"; ")},
lQ(a){var s,r,q,p
for(s=new A.bN(a),r=t.e8,s=new A.aF(s,s.gn(0),r.h("aF<C.E>")),r=r.h("C.E"),q=2166136261;s.m();){p=s.d
q=((q^(p==null?r.a(p):p))>>>0)*16777619>>>0}return q},
hs:function hs(){},
ho:function ho(){},
hp:function hp(){},
hx:function hx(){},
hy:function hy(){},
h5:function h5(){},
h6:function h6(){},
h7:function h7(){},
h8:function h8(){},
h9:function h9(){},
y:function y(){},
aM:function aM(a){this.a=a},
b4:function b4(a){this.a=a},
ai:function ai(a,b,c){this.a=a
this.b=b
this.c=c},
b3:function b3(a){this.a=a},
ir(a){var s,r,q=a.k(0,"component")
q=q==null?null:J.B(q)
if(q==null)q=""
s=A.l7(a.k(0,"props"))
r=a.k(0,"url")
if(r!=null)J.B(r)
r=a.k(0,"version")
if(r!=null)J.B(r)
return new A.bR(q,s)},
m7(a,b,a0){var s,r,q,p,o,n,m,l,k,j,i,h,g,f=null,e="from",d="to",c={}
c.a=s
c.a=null
r=v.G
q=A.T(A.d(r.document).querySelector(a))
if(q==null)throw A.k(A.aU('No element found for selector "'+a+'".'))
p=A.ar(q.getAttribute("data-flint-flavor"))
if(p==null){p=A.T(A.d(r.document).querySelector('meta[name="flint-flavor"]'))
p=p==null?f:A.ar(p.getAttribute("content"))
o=p}else o=p
if(o==null)o=""
if(o.length!==0)B.c.K(o.toLowerCase())
n=A.lk(a0,f,f)
p=n!=null
if(p&&A.ar(q.getAttribute("data-theme"))==null)q.setAttribute("data-theme",n.c)
if(p){p=$.hC()
p.b=B.C
p.c="flint.theme.mode"
p.d=q
m=p.a
l=p.d6()
if(l==null)l=p.d7()
if(l==null)l=n
m.a=m.$ti.c.a(l)
m.c8()
p.bq(m.a)}p=t.q
A.id(A.iH(f,f,f,A.m([new A.aG("flint-spin",A.m([new A.a1(e,A.a(f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,new A.al("rotate("+A.i(0,!1)+")"),f,f,f,f,f,f,f,f)),new A.a1(d,A.a(f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,new A.al("rotate("+A.i("360deg",!1)+")"),f,f,f,f,f,f,f,f))],p)),new A.aG("flint-fade-in",A.m([new A.a1(e,B.b9),new A.a1(d,B.bm)],p)),new A.aG("flint-slide-up",A.m([new A.a1(e,B.bl),new A.a1(d,B.a4)],p)),new A.aG("flint-slide-down",A.m([new A.a1(e,B.bA),new A.a1(d,B.a4)],p)),new A.aG("flint-scale-in",A.m([new A.a1(e,B.bw),new A.a1(d,B.bf)],p))],t.O),f,"flint-animations",f,f))
k=A.l2(f,f,f)
if(k!=null)A.id(k)
A.id(a0)
for(j=0;!1;++j)A.mp(B.cX[j])
i=A.ar(q.getAttribute("data-flint-page"))
if(i==null||B.c.K(i).length===0)A.bo(A.aU("Missing data-flint-page payload on Flint app root."))
h=B.B.b6(i,f)
if(!t.P.b(h))A.bo(A.aU("Invalid Flint page payload."))
g=A.ir(h)
p=t.N
c.b=0
p=new A.hf(c,q,B.cY,b,f,f,new A.el(q,A.a4(p,t.k),A.eL(p)))
m=new A.he(c,a,q,p)
p.$2(g,0)
A.d(r.window).addEventListener("flint:navigate",A.h3(new A.hc(m)))
A.d(r.window).addEventListener("popstate",A.h3(new A.hd(m)))},
l2(a,b,c){return null},
lk(a,b,c){var s=a.c
s=s==null?null:s.c
return s},
l7(a){if(t.P.b(a))return a
if(t.I.b(a))return a.bd(0,new A.fY(),t.N,t.z)
return B.ah},
ld(a){var s,r=v.G,q=A.q(A.d(A.d(r.window).location).pathname),p=A.q(A.d(A.d(r.window).location).search),o=A.d(new r.XMLHttpRequest())
r=new A.V($.P,t.bJ)
s=new A.cl(r,t.cp)
o.open("GET",q+p,!0)
o.setRequestHeader("Accept","text/html")
p=t.bX
q=t.m
A.hU(o,"load",p.a(new A.h1(o,s,a)),!1,q)
A.hU(o,"error",p.a(new A.h2(s)),!1,q)
o.send()
return r},
lV(a){var s,r,q,p=A.dt("<title[^>]*>(.*?)</title>",!1,!0).dv(a)
if(p==null)return null
s=p.b
if(1>=s.length)return A.F(s,1)
r=s[1]
if(r==null)r=""
q=A.d(A.d(v.G.document).createElement("textarea"))
q.innerHTML=r
s=A.ar(q.textContent)
return B.c.K(s==null?r:s)},
bR:function bR(a,b){this.a=a
this.b=b},
cV:function cV(){},
hf:function hf(a,b,c,d,e,f,g){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f
_.r=g},
he:function he(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
hc:function hc(a){this.a=a},
hd:function hd(a){this.a=a},
fY:function fY(){},
h1:function h1(a,b,c){this.a=a
this.b=b
this.c=c},
h2:function h2(a){this.a=a},
cp:function cp(a,b){this.a=a
this.b=b},
dw:function dw(a,b,c){this.a=a
this.b=b
this.$ti=c},
fh:function fh(a,b){this.a=a
this.b=b},
by:function by(a,b,c,d){var _=this
_.y=a
_.z=b
_.e=_.d=_.as=_.Q=null
_.f=!1
_.a=c
_.b=null
_.c=!1
_.$ti=d},
fg:function fg(a){this.a=a},
ff:function ff(){},
bK:function bK(){},
ea:function ea(){},
dc:function dc(){},
dK:function dK(){},
hD(a){return new A.h(a)},
ef(a,b,c,d){return new A.h("rgba("+a+", "+b+", "+c+", "+A.z(d)+")")},
a(a,b,c,d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,s,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7,c8,c9,d0,d1,d2,d3,d4,d5,d6,d7,d8,d9,e0,e1,e2,e3,e4,e5,e6,e7,e8,e9,f0,f1,f2,f3,f4,f5,f6,f7,f8,f9,g0,g1,g2,g3,g4,g5,g6,g7){return new A.l(e4,d0,g3,c0,d6,d3,d5,d2,a3,b6,b,c4,c3,a5,a7,b0,a8,a9,a6,b8,b9,e5,f8,e8,o,c5,g7,e0,e2,e3,p,e9,f0,d,d7,f9,e,d1,b3,b4,b5,c9,c6,r,f4,f7,f5,f6,g2,g5,e1,s,e7,f,e6,l,h,n,m,i,k,j,d9,f2,d8,b7,g,g1,g0,c,g4,c1,b1,b2,a,a2,q,f1,a4,c2,c8,a1,f3,d4,c7,g6,a0)},
lN(a){return null},
lD(a){return null},
it(a,b){var s=A.Z(b)
return new A.cZ("linear-gradient("+a+"deg, "+new A.O(b,s.h("c(1)").a(A.ju()),s.h("O<1,c>")).E(0,", ")+")")},
ez(a,b){var s=A.i(a,!1),r=A.Z(b)
return new A.cZ("radial-gradient("+("circle at "+s)+", "+new A.O(b,r.h("c(1)").a(A.ju()),r.h("O<1,c>")).E(0,", ")+")")},
e8(a){var s
if(a.length===0)throw A.k(A.cJ(a,"layers","Must not be empty."))
s=A.Z(a)
return new A.e7(new A.O(a,s.h("c(1)").a(A.ms()),s.h("O<1,c>")).E(0,", "))},
lj(a){A.ag(a)
if(a instanceof A.aa)return a.p()
return A.i(a,!1)},
li(a){var s
if(typeof a=="number"){B.q.cg(a,1)
s=B.q.dH(a)
return""+s+"%"}return A.i(a,!1)},
kA(a,b){return new A.b(a,b)},
dE(a,b){return new A.b("color."+a,b)},
hK(a){return new A.a1("from",a)},
hL(a){return new A.a1("to",a)},
c0(a,b){return new A.a1(a,b)},
dA(a,b){return new A.aG(a,b)},
iH(a,b,c,d,e,f,g,h){return new A.fa(f,g,h,c,b,a,e,d)},
ie(a){var s=A.p(a).h("K<1,2>")
return new A.a2(new A.ac(new A.K(a,s),s.h("J(e.E)").a(new A.ht()),s.h("ac<e.E>")),s.h("c(e.E)").a(new A.hu()),s.h("a2<e.E,c>")).E(0,"; ")},
lM(a,b){if((b==null?null:B.c.K(J.B(b)).toLowerCase())!=="none")return""
return B.b.E(A.m([a+"::-webkit-scrollbar { width: 0; height: 0; display: none; }",a+"::-webkit-scrollbar-track { background: transparent; }",a+"::-webkit-scrollbar-thumb { background: transparent; }"],t.s),"\n")},
k8(a,b,c){return new A.w(c,null,a,b)},
k7(a){return new A.w(a,a,a,a)},
hE(a,b){return new A.w(b,a,b,a)},
iJ(a){return new A.a8(""+a+"%")},
aA(a,b,c){return new A.ax(c,a,b)},
a0(a){return new A.ax(1,a,"solid")},
dC(a){return new A.al("translate3d("+A.i(0,!1)+", "+A.i(a,!1)+", "+A.i(0,!1)+")")},
iL(a){return new A.al("translateX("+A.i(a,!1)+")")},
dB(a){return new A.al("rotate("+A.i(a,!1)+")")},
hP(a){var s
if(a.length===0)throw A.k(A.cJ(a,"transforms","Must not be empty."))
s=A.Z(a)
return new A.al(new A.O(a,s.h("c(1)").a(new A.fn()),s.h("O<1,c>")).E(0," "))},
hQ(a,b,c){return new A.au(a+" "+b+"ms "+c.a)},
kz(a){var s
if(a.length===0)throw A.k(A.cJ(a,"transitions","Must not be empty."))
s=A.Z(a)
return new A.au(new A.O(a,s.h("c(1)").a(new A.fo()),s.h("O<1,c>")).E(0,", "))},
i(a,b){A.e_(b)
if(a==null)return""
if(a instanceof A.b)return a.p()
if(a instanceof A.a8)return a.a
if(a instanceof A.ax)return a.p()
if(a instanceof A.a5)return a.p()
if(typeof a=="number")return b?B.ad.j(a):A.z(a)+"px"
return J.B(a)},
lY(a){var s,r,q,p=A.a4(t.N,t.X)
for(s=new A.K(a,A.p(a).h("K<1,2>")).gt(0);s.m();){r=s.d
q=r.b
if(q!=null&&!J.W(q,""))p.i(0,r.a,q)}return p},
lI(a){var s,r=B.c.K(a),q=A.dt("[^a-zA-Z0-9_-]+",!0,!1)
r=A.cG(r,q,"-")
q=A.dt("^-+|-+$",!0,!1)
s=A.cG(r,q,"")
return s.length===0?"style":s},
h:function h(a){this.a=a},
l:function l(a,b,c,d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,s,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7,c8,c9,d0,d1,d2,d3,d4,d5,d6,d7,d8,d9,e0,e1,e2,e3,e4,e5,e6,e7,e8,e9,f0,f1,f2,f3,f4,f5,f6,f7,f8,f9,g0,g1,g2,g3,g4,g5,g6,g7){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f
_.r=g
_.w=h
_.x=i
_.y=j
_.z=k
_.Q=l
_.as=m
_.at=n
_.ax=o
_.ay=p
_.ch=q
_.CW=r
_.cx=s
_.cy=a0
_.db=a1
_.dx=a2
_.dy=a3
_.fr=a4
_.fx=a5
_.fy=a6
_.go=a7
_.id=a8
_.k1=a9
_.k2=b0
_.k3=b1
_.k4=b2
_.ok=b3
_.p1=b4
_.p2=b5
_.p3=b6
_.p4=b7
_.R8=b8
_.RG=b9
_.rx=c0
_.ry=c1
_.to=c2
_.x1=c3
_.x2=c4
_.xr=c5
_.y1=c6
_.y2=c7
_.bU=c8
_.bV=c9
_.bW=d0
_.bX=d1
_.ao=d2
_.bY=d3
_.ap=d4
_.aq=d5
_.dk=d6
_.ar=d7
_.b9=d8
_.dl=d9
_.ba=e0
_.dm=e1
_.bZ=e2
_.bb=e3
_.au=e4
_.av=e5
_.dn=e6
_.c_=e7
_.c0=e8
_.aw=e9
_.c1=f0
_.c2=f1
_.a9=f2
_.az=f3
_.aA=f4
_.aB=f5
_.dq=f6
_.dr=f7
_.ds=f8
_.dt=f9
_.du=g0
_.aC=g1
_.aD=g2
_.aa=g3
_.ab=g4
_.ac=g5
_.ad=g6
_.aE=g7},
cZ:function cZ(a){this.a=a},
e7:function e7(a){this.a=a},
d_:function d_(a){this.a=a},
aa:function aa(a,b){this.a=a
this.b=b},
ay:function ay(a,b,c){this.c=a
this.a=b
this.b=c},
dF:function dF(a){this.a=a},
aj:function aj(a,b,c){this.c=a
this.a=b
this.b=c},
b:function b(a,b){this.a=a
this.b=b},
cW:function cW(a,b,c,d){var _=this
_.b=a
_.c=b
_.d=c
_.e=d},
ex:function ex(a,b,c){this.a=a
this.b=b
this.c=c},
a1:function a1(a,b){this.a=a
this.b=b},
aG:function aG(a,b){this.a=a
this.b=b},
fl:function fl(){},
fm:function fm(){},
fa:function fa(a,b,c,d,e,f,g,h){var _=this
_.a=a
_.b=b
_.c=c
_.e=d
_.f=e
_.r=f
_.w=g
_.y=h},
fb:function fb(){},
ht:function ht(){},
hu:function hu(){},
w:function w(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
ej:function ej(a){this.a=a},
a8:function a8(a){this.a=a},
ax:function ax(a,b,c){this.a=a
this.b=b
this.c=c},
a5:function a5(a,b,c,d){var _=this
_.b=a
_.c=b
_.d=c
_.e=d},
al:function al(a){this.a=a},
fn:function fn(){},
fk:function fk(a){this.a=a},
cX:function cX(a){this.a=a},
e9:function e9(){},
fc:function fc(){},
ei:function ei(a){this.a=a},
f8:function f8(){},
fp:function fp(){},
ek:function ek(){},
fq:function fq(a){this.a=a},
au:function au(a){this.a=a},
fo:function fo(){},
hO:function hO(a){this.a=a},
b1:function b1(a,b,c){this.c=a
this.a=b
this.b=c},
cU:function cU(a,b,c){this.c=a
this.a=b
this.b=c},
e4:function e4(a,b){this.a=a
this.b=b},
c_:function c_(a,b,c){this.c=a
this.a=b
this.b=c},
c9:function c9(a,b,c){this.c=a
this.a=b
this.b=c},
aZ(a,b,c,d,e,f,g){var s=A.aR(e,t.N,t.X),r=e.k(0,"type")
s.i(0,"type",r==null?"button":r)
s.i(0,"onClick",d)
s=A.r(s,null,A.m2(!1,!1,B.b6,f,g).a_(c),B.a,B.a)
r=A.m([],t.Y)
B.b.H(r,A.u(a==null?null:a,b))
return new A.br("button",s,r)},
br:function br(a,b,c){this.a=a
this.b=b
this.c=c},
bu:function bu(a,b,c,d){var _=this
_.y=a
_.z=b
_.at=_.as=_.Q=null
_.ax=c
_.ay=!0
_.ch=$
_.e=_.d=null
_.f=!1
_.a=d
_.b=null
_.c=!1},
fe:function fe(a,b,c){this.a=a
this.b=b
this.c=c},
aO(a,b,c){var s,r,q="currentColor",p=t.N,o=t.X,n=A.aR(B.a,p,o)
n.i(0,"xmlns","http://www.w3.org/2000/svg")
n.i(0,"viewBox","0 0 24 24")
n.i(0,"fill","none")
n.i(0,"stroke",q)
n.i(0,"stroke-width",2)
n.i(0,"stroke-linecap","round")
n.i(0,"stroke-linejoin","round")
n.i(0,"focusable","false")
n.i(0,"aria-hidden","true")
s=A.j8(c)
r=A.j8(c)
p=A.r(n,null,null,A.aE(["display","inline-block","width",s,"height",r,"color",b==null?q:b,"vertical-align","middle","flex-shrink",0],p,o),B.a)
o=A.m([],t.Y)
n=a.c
s=A.Z(n)
B.b.H(o,new A.O(n,s.h("y(1)").a(new A.eD()),s.h("O<1,y>")))
return new A.d1("svg",p,o)},
j8(a){return""+a+"px"},
aB:function aB(a,b){this.a=a
this.c=b},
X:function X(a){this.b=a},
d1:function d1(a,b,c){this.a=a
this.b=b
this.c=c},
eD:function eD(){},
v:function v(a,b,c){this.a=a
this.b=b
this.c=c},
d2:function d2(a,b,c){this.a=a
this.b=b
this.c=c},
aD(a,b,c,d,e){var s=A.aR(B.a,t.N,t.X)
s.i(0,"href",d)
if(e!=null)s.i(0,"target",e)
return new A.db("a",A.r(s,null,c,B.a,B.a),A.u(a,b))},
db:function db(a,b,c){this.a=a
this.b=b
this.c=c},
ap(a,b){var s=null,r=b.x
if(r===B.i)r=B.f
else if(r==null)r=B.f
return new A.du("div",A.r(B.a,s,A.a(s,b.z,s,s,b.p4,b.ap,s,b.ar,s,s,s,s,s,s,b.fx,s,s,b.x2,b.ao,s,s,s,r,s,s,s,B.bY,s,s,b.ay,s,s,s,b.rx,b.ry,b.y,s,s,s,b.d,s,s,b.as,s,b.fy,s,b.ac,s,s,b.b,s,s,b.f,b.ab,b.r,b.e,s,b.av,s,b.id,s,s,s,b.a,b.dx,b.aq,s,b.fr,s,s,s,b.au,b.aa,b.xr,s,s,s,b.dy,b.p3,b.aw,s,s,b.c,s,s,b.ad,b.go),B.di,B.a),A.u(s,a))},
du:function du(a,b,c){this.a=a
this.b=b
this.c=c},
m2(a,b,c,d,e){var s=null,r=$.jQ().a_(A.m3(c)).a_(A.m4(e,d)),q=A.a(A.a(s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,new A.al("scale(0.98)"),s,s,s,s,s,s,s,s),s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,A.a(s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,"none",s,s,s,s,s,s,s,s,s,s,s,s,new A.a5(0,0,3,A.jv(d)),s,s,s,s,s,s,s,s,s,s,s,s,s,s,s),A.a(s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,"none",s,s,s,s,s,s,s,s,s,s,s,s,new A.a5(0,0,3,A.jv(d)),s,s,s,s,s,s,s,s,s,s,s,s,s,s,s),s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s)
return r.a_(q)},
m3(a){var s
switch(a.a){case 0:s=B.bs
break
case 1:s=B.bk
break
case 2:s=B.bz
break
case 3:s=B.by
break
default:s=null}return s},
m4(a,b){var s,r=null
switch(a.a){case 0:s=A.a(r,r,r,r,r,A.jx(b),r,A.a0(A.jx(b)),r,r,r,r,r,r,r,r,r,A.mx(b),r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r)
break
case 1:s=A.a(r,r,r,r,r,A.jw(b),r,A.a0(A.jw(b)),r,r,r,r,r,r,r,r,r,A.ig(b),r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r)
break
case 2:s=A.a(r,r,r,r,r,B.k,r,A.a0(A.mw(b)),r,r,r,r,r,r,r,r,r,A.ig(b),r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r)
break
case 3:s=A.a(r,r,r,r,r,B.k,r,B.am,r,r,r,r,r,r,r,r,r,A.ig(b),r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r)
break
default:s=r}return s},
jx(a){var s
switch(a.a){case 0:s=new A.b("color.neutralSolid","#111827").p()
break
case 1:s=new A.b("color.primarySolid","#155eef").p()
break
case 2:s=new A.b("color.successSolid","#079455").p()
break
case 3:s=new A.b("color.warningSolid","#dc6803").p()
break
case 4:s=new A.b("color.dangerSolid","#d92d20").p()
break
case 5:s=new A.b("color.infoSolid","#1570ef").p()
break
default:s=null}return s},
jw(a){var s
switch(a.a){case 0:s=new A.b("color.neutralSoft","#f3f4f6").p()
break
case 1:s=new A.b("color.primarySoft","#eff4ff").p()
break
case 2:s=new A.b("color.successSoft","#ecfdf3").p()
break
case 3:s=new A.b("color.warningSoft","#fffaeb").p()
break
case 4:s=new A.b("color.dangerSoft","#fef3f2").p()
break
case 5:s=new A.b("color.infoSoft","#eff8ff").p()
break
default:s=null}return s},
mw(a){var s
switch(a.a){case 0:s=new A.b("color.neutralBorder","#d1d5db").p()
break
case 1:s=new A.b("color.primaryBorder","#b2ccff").p()
break
case 2:s=new A.b("color.successBorder","#abefc6").p()
break
case 3:s=new A.b("color.warningBorder","#fedf89").p()
break
case 4:s=new A.b("color.dangerBorder","#fecdca").p()
break
case 5:s=new A.b("color.infoBorder","#b2ddff").p()
break
default:s=null}return s},
ig(a){var s
switch(a.a){case 0:s=new A.b("color.neutralText","#374151").p()
break
case 1:s=new A.b("color.primaryText","#1849a9").p()
break
case 2:s=new A.b("color.successText","#067647").p()
break
case 3:s=new A.b("color.warningText","#b54708").p()
break
case 4:s=new A.b("color.dangerText","#b42318").p()
break
case 5:s=new A.b("color.infoText","#175cd3").p()
break
default:s=null}return s},
mx(a){var s
switch(a.a){case 3:s=new A.b("color.warningOnSolid","#111827").p()
break
default:s=new A.b("color.onSolid","#ffffff").p()
break}return s},
jv(a){var s
switch(a.a){case 0:s=new A.b("color.neutralFocus","#9ca3af").p()
break
case 1:s=new A.b("color.primaryFocus","#155eef").p()
break
case 2:s=new A.b("color.successFocus","#079455").p()
break
case 3:s=new A.b("color.warningFocus","#dc6803").p()
break
case 4:s=new A.b("color.dangerFocus","#d92d20").p()
break
case 5:s=new A.b("color.infoFocus","#1570ef").p()
break
default:s=null}return s},
dG:function dG(a,b){this.a=a
this.b=b},
eg:function eg(a,b){this.a=a
this.b=b},
bL:function bL(a,b){this.a=a
this.b=b},
lU(a){var s
switch(a){case"light":s=B.A
break
case"dark":s=B.p
break
default:s=null
break}return s},
ew:function ew(a){var _=this
_.a=a
_.d=_.c=_.b=null},
cH:function cH(a,b,c){var _=this
_.y=a
_.z=b
_.e=_.d=null
_.f=!1
_.a=c
_.b=null
_.c=!1},
d0:function d0(a,b,c,d){var _=this
_.y=a
_.z=b
_.Q=c
_.e=_.d=null
_.f=!1
_.a=d
_.b=null
_.c=!1},
eB:function eB(a){this.a=a},
eC:function eC(a,b,c){this.a=a
this.b=b
this.c=c},
eA:function eA(a,b,c){this.a=a
this.b=b
this.c=c},
bs:function bs(a,b){var _=this
_.d=a
_.a=b
_.b=null
_.c=!1},
ed:function ed(){},
ee:function ee(){},
cT:function cT(a,b){var _=this
_.d=a
_.a=b
_.b=null
_.c=!1},
cY:function cY(a){var _=this
_.e=_.d=null
_.f=!1
_.a=a
_.b=null
_.c=!1},
dn:function dn(a,b){var _=this
_.d=a
_.r=_.f=_.e=!1
_.a=b
_.b=null
_.c=!1},
eZ:function eZ(a){this.a=a},
eY:function eY(a){this.a=a},
eT:function eT(a){this.a=a},
eS:function eS(a){this.a=a},
f0:function f0(a){this.a=a},
f_:function f_(a){this.a=a},
f6:function f6(a){this.a=a},
f5:function f5(){},
f3:function f3(a){this.a=a},
f2:function f2(a){this.a=a},
f4:function f4(a){this.a=a},
f1:function f1(a){this.a=a},
eW:function eW(a){this.a=a},
eV:function eV(a){this.a=a},
eX:function eX(a){this.a=a},
eU:function eU(a){this.a=a},
eQ:function eQ(a){this.a=a},
eP:function eP(a){this.a=a},
eR:function eR(a){this.a=a},
eO:function eO(a){this.a=a},
cf:function cf(a,b,c){var _=this
_.y=a
_.z=b
_.e=_.d=null
_.f=!1
_.a=c
_.b=null
_.c=!1},
hU(a,b,c,d,e){var s=A.lZ(new A.fC(c),t.m)
s=s==null?null:A.h3(s)
if(s!=null)a.addEventListener(b,s,!1)
return new A.co(a,b,s,!1,e.h("co<0>"))},
lZ(a,b){var s=$.P
if(s===B.n)return a
return s.dc(a,b)},
hF:function hF(a,b){this.a=a
this.$ti=b},
fB:function fB(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.$ti=d},
co:function co(a,b,c,d,e){var _=this
_.b=a
_.c=b
_.d=c
_.e=d
_.$ti=e},
fC:function fC(a){this.a=a},
mn(){A.m7("#app",A.aE(["Changelog",new A.hq()],t.N,t.ex),$.jR())},
hq:function hq(){},
jy(a){return v.mangledGlobalNames[a]},
mt(a){throw A.a3(A.kn(a),new Error())},
h3(a){var s
if(typeof a=="function")throw A.k(A.cI("Attempting to rewrap a JS function.",null))
s=function(b,c){return function(d){return b(c,d,arguments.length)}}(A.la,a)
s[$.ih()]=a
return s},
la(a,b,c){t.Z.a(a)
if(A.L(c)>=1)return a.$1(b)
return a.$0()},
hj(a,b,c){var s=A.Z(b),r=s.h("O<1,y>")
s=A.b8(new A.O(b,s.h("y(1)").a(A.i8()),r),r.h("ab.E"))
s.$flags=1
return new A.ai(a,c,s)},
id(a){var s,r,q,p,o=a.a
if($.je.C(0,o))return
s=a.gam()
if(B.c.K(s).length===0)return
r=v.G
q=A.T(A.d(r.document).querySelector("head"))
if(q==null)return
p=A.d(A.d(r.document).createElement("style"))
p.setAttribute("data-flint-root-design",o)
p.textContent=s
A.d(q.appendChild(p))
$.je.B(0,o)},
mp(a){var s,r,q
if($.jf.C(0,a.gc7()))return
s=v.G
r=A.T(A.d(s.document).querySelector("head"))
if(r==null)return
q=A.d(A.d(s.document).createElement("style"))
q.setAttribute("data-flint-stylesheet",a.gc7())
q.textContent=a.gam()
A.d(r.appendChild(q))
$.jf.B(0,a.gc7())},
hS(a,b){return A.j5("p",a,null,B.a,B.a,b)},
S(a,b){return A.j5("span",a,null,B.a,B.a,b)},
j5(a,b,c,d,e,f){return new A.ai(a,A.r(d,c,f,B.a,e),A.u(b,B.e))},
jl(a){var s=null,r=A.a(s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,a,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,"contain",s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,a,s,s,s,s),q=A.aR(B.a,t.N,t.X)
q.i(0,"src","/logo-icon.png")
q.i(0,"alt","Flint Dart logo")
q.i(0,"width",A.i(a,!1))
q.i(0,"height",A.i(a,!1))
q.i(0,"loading","lazy")
q.i(0,"decoding","async")
return new A.d2("img",A.r(q,s,r,B.de,B.a),B.ae)}},B={}
var w=[A,J,B]
var $={}
A.hI.prototype={}
J.d4.prototype={
G(a,b){return a===b},
gF(a){return A.dr(a)},
j(a){return"Instance of '"+A.ds(a)+"'"},
gI(a){return A.bj(A.i0(this))}}
J.d6.prototype={
j(a){return String(a)},
gF(a){return a?519018:218159},
gI(a){return A.bj(t.y)},
$iH:1,
$iJ:1}
J.bT.prototype={
G(a,b){return null==b},
j(a){return"null"},
gF(a){return 0},
$iH:1}
J.bX.prototype={$iN:1}
J.aQ.prototype={
gF(a){return 0},
j(a){return String(a)}}
J.dq.prototype={}
J.ba.prototype={}
J.aP.prototype={
j(a){var s=a[$.jA()]
if(s==null)s=a[$.ih()]
if(s==null)return this.cm(a)
return"JavaScript function for "+J.B(s)},
$iaN:1}
J.bW.prototype={
gF(a){return 0},
j(a){return String(a)}}
J.bY.prototype={
gF(a){return 0},
j(a){return String(a)}}
J.D.prototype={
B(a,b){A.Z(a).c.a(b)
a.$flags&1&&A.e2(a,29)
a.push(b)},
H(a,b){var s
A.Z(a).h("e<1>").a(b)
a.$flags&1&&A.e2(a,"addAll",2)
if(Array.isArray(b)){this.cp(a,b)
return}for(s=J.bp(b);s.m();)a.push(s.gq())},
cp(a,b){var s,r
t.r.a(b)
s=b.length
if(s===0)return
if(a===b)throw A.k(A.ad(a))
for(r=0;r<s;++r)a.push(b[r])},
de(a){a.$flags&1&&A.e2(a,"clear","clear")
a.length=0},
X(a,b,c){var s=A.Z(a)
return new A.O(a,s.v(c).h("1(2)").a(b),s.h("@<1>").v(c).h("O<1,2>"))},
E(a,b){var s,r=A.iA(a.length,"",!1,t.N)
for(s=0;s<a.length;++s)this.i(r,s,A.z(a[s]))
return r.join(b)},
O(a,b){if(!(b>=0&&b<a.length))return A.F(a,b)
return a[b]},
gc3(a){if(a.length>0)return a[0]
throw A.k(A.kg())},
al(a,b){var s,r
A.Z(a).h("J(1)").a(b)
s=a.length
for(r=0;r<s;++r){if(b.$1(a[r]))return!0
if(a.length!==s)throw A.k(A.ad(a))}return!1},
dj(a,b){var s,r
A.Z(a).h("J(1)").a(b)
s=a.length
for(r=0;r<s;++r){if(!b.$1(a[r]))return!1
if(a.length!==s)throw A.k(A.ad(a))}return!0},
C(a,b){var s
for(s=0;s<a.length;++s)if(J.W(a[s],b))return!0
return!1},
gD(a){return a.length===0},
gc6(a){return a.length!==0},
j(a){return A.hH(a,"[","]")},
gt(a){return new J.aY(a,a.length,A.Z(a).h("aY<1>"))},
gF(a){return A.dr(a)},
gn(a){return a.length},
k(a,b){if(!(b>=0&&b<a.length))throw A.k(A.hg(a,b))
return a[b]},
i(a,b,c){A.Z(a).c.a(c)
a.$flags&2&&A.e2(a)
if(!(b>=0&&b<a.length))throw A.k(A.hg(a,b))
a[b]=c},
cd(a,b){return new A.bb(a,b.h("bb<0>"))},
dA(a,b){var s
A.Z(a).h("J(1)").a(b)
if(0>=a.length)return-1
for(s=0;s<a.length;++s)if(b.$1(a[s]))return s
return-1},
$in:1,
$ie:1,
$iA:1}
J.d5.prototype={
dK(a){var s,r,q
if(!Array.isArray(a))return null
s=a.$flags|0
if((s&4)!==0)r="const, "
else if((s&2)!==0)r="unmodifiable, "
else r=(s&1)!==0?"fixed, ":""
q="Instance of '"+A.ds(a)+"'"
if(r==="")return q
return q+" ("+r+"length: "+a.length+")"}}
J.eE.prototype={}
J.aY.prototype={
gq(){var s=this.d
return s==null?this.$ti.c.a(s):s},
m(){var s,r=this,q=r.a,p=q.length
if(r.b!==p){q=A.hz(q)
throw A.k(q)}s=r.c
if(s>=p){r.d=null
return!1}r.d=q[s]
r.c=s+1
return!0},
$iQ:1}
J.bU.prototype={
dH(a){var s
if(a>=-2147483648&&a<=2147483647)return a|0
if(isFinite(a)){s=a<0?Math.ceil(a):Math.floor(a)
return s+0}throw A.k(A.dJ(""+a+".toInt()"))},
dI(a,b){var s,r,q,p,o
if(b<2||b>36)throw A.k(A.cb(b,2,36,"radix",null))
s=a.toString(b)
r=s.length
q=r-1
if(!(q>=0))return A.F(s,q)
if(s.charCodeAt(q)!==41)return s
p=/^([\da-z]+)(?:\.([\da-z]+))?\(e\+(\d+)\)$/.exec(s)
if(p==null)A.bo(A.dJ("Unexpected toString result: "+s))
r=p.length
if(1>=r)return A.F(p,1)
s=p[1]
if(3>=r)return A.F(p,3)
o=+p[3]
r=p[2]
if(r!=null){s+=r
o-=r.length}return s+B.c.ci("0",o)},
j(a){if(a===0&&1/a<0)return"-0.0"
else return""+a},
gF(a){var s,r,q,p,o=a|0
if(a===o)return o&536870911
s=Math.abs(a)
r=Math.log(s)/0.6931471805599453|0
q=Math.pow(2,r)
p=s<1?s/q:q/s
return((p*9007199254740992|0)+(p*3542243181176521|0))*599197+r*1259&536870911},
cg(a,b){var s=a%b
if(s===0)return 0
if(s>0)return s
return s+b},
bM(a,b){var s
if(a>0)s=this.d4(a,b)
else{s=b>31?31:b
s=a>>s>>>0}return s},
d4(a,b){return b>31?0:a>>>b},
gI(a){return A.bj(t.o)},
$iG:1,
$ibn:1}
J.bS.prototype={
gI(a){return A.bj(t.S)},
$iH:1,
$if:1}
J.d7.prototype={
gI(a){return A.bj(t.i)},
$iH:1}
J.b5.prototype={
bS(a,b){return new A.dX(b,a,0)},
L(a,b){var s=b.length
if(s>a.length)return!1
return b===a.substring(0,s)},
a0(a,b,c){return a.substring(b,A.kt(b,c,a.length))},
bl(a,b){return this.a0(a,b,null)},
K(a){var s,r,q,p=a.trim(),o=p.length
if(o===0)return p
if(0>=o)return A.F(p,0)
if(p.charCodeAt(0)===133){s=J.kl(p,1)
if(s===o)return""}else s=0
r=o-1
if(!(r>=0))return A.F(p,r)
q=p.charCodeAt(r)===133?J.km(p,r):o
if(s===0&&q===o)return p
return p.substring(s,q)},
ci(a,b){var s,r
if(0>=b)return""
if(b===1||a.length===0)return a
if(b!==b>>>0)throw A.k(B.aD)
for(s=a,r="";;){if((b&1)===1)r=s+r
b=b>>>1
if(b===0)break
s+=s}return r},
j(a){return a},
gF(a){var s,r,q
for(s=a.length,r=0,q=0;q<s;++q){r=r+a.charCodeAt(q)&536870911
r=r+((r&524287)<<10)&536870911
r^=r>>6}r=r+((r&67108863)<<3)&536870911
r^=r>>11
return r+((r&16383)<<15)&536870911},
gI(a){return A.bj(t.N)},
gn(a){return a.length},
$iH:1,
$if9:1,
$ic:1}
A.bB.prototype={
gt(a){var s=this.a
return new A.bM(s.gt(s),A.p(this).h("bM<1,2>"))},
gn(a){var s=this.a
return s.gn(s)},
gD(a){var s=this.a
return s.gD(s)},
C(a,b){return this.a.C(0,b)},
j(a){return this.a.j(0)}}
A.bM.prototype={
m(){return this.a.m()},
gq(){return this.$ti.y[1].a(this.a.gq())},
$iQ:1}
A.b_.prototype={}
A.cn.prototype={$in:1}
A.b0.prototype={
b1(a,b,c){return new A.b0(this.a,this.$ti.h("@<1,2>").v(b).v(c).h("b0<1,2,3,4>"))},
A(a){return this.a.A(a)},
k(a,b){return this.$ti.h("4?").a(this.a.k(0,b))},
i(a,b,c){var s=this.$ti
s.y[2].a(b)
s.y[3].a(c)
this.a.i(0,s.c.a(b),s.y[1].a(c))},
V(a,b){return this.$ti.h("4?").a(this.a.V(0,b))},
P(a,b){this.a.P(0,new A.ec(this,this.$ti.h("~(3,4)").a(b)))},
gM(){var s=this.$ti
return A.k1(this.a.gM(),s.c,s.y[2])},
gn(a){var s=this.a
return s.gn(s)},
gD(a){var s=this.a
return s.gD(s)},
gJ(){return this.a.gJ().X(0,new A.eb(this),this.$ti.h("t<3,4>"))}}
A.ec.prototype={
$2(a,b){var s=this.a.$ti
s.c.a(a)
s.y[1].a(b)
this.b.$2(s.y[2].a(a),s.y[3].a(b))},
$S(){return this.a.$ti.h("~(1,2)")}}
A.eb.prototype={
$1(a){var s=this.a.$ti
s.h("t<1,2>").a(a)
return new A.t(s.y[2].a(a.a),s.y[3].a(a.b),s.h("t<3,4>"))},
$S(){return this.a.$ti.h("t<3,4>(t<1,2>)")}}
A.da.prototype={
j(a){return"LateInitializationError: "+this.a}}
A.bN.prototype={
gn(a){return this.a.length},
k(a,b){var s=this.a
if(!(b>=0&&b<s.length))return A.F(s,b)
return s.charCodeAt(b)}}
A.fd.prototype={}
A.n.prototype={}
A.ab.prototype={
gt(a){var s=this
return new A.aF(s,s.gn(s),A.p(s).h("aF<ab.E>"))},
gD(a){return this.gn(this)===0},
C(a,b){var s,r=this,q=r.gn(r)
for(s=0;s<q;++s){if(J.W(r.O(0,s),b))return!0
if(q!==r.gn(r))throw A.k(A.ad(r))}return!1},
E(a,b){var s,r,q,p=this,o=p.gn(p)
if(b.length!==0){if(o===0)return""
s=A.z(p.O(0,0))
if(o!==p.gn(p))throw A.k(A.ad(p))
for(r=s,q=1;q<o;++q){r=r+b+A.z(p.O(0,q))
if(o!==p.gn(p))throw A.k(A.ad(p))}return r.charCodeAt(0)==0?r:r}else{for(q=0,r="";q<o;++q){r+=A.z(p.O(0,q))
if(o!==p.gn(p))throw A.k(A.ad(p))}return r.charCodeAt(0)==0?r:r}},
bg(a,b){return this.bm(0,A.p(this).h("J(ab.E)").a(b))},
X(a,b,c){var s=A.p(this)
return new A.O(this,s.v(c).h("1(ab.E)").a(b),s.h("@<ab.E>").v(c).h("O<1,2>"))},
cc(a,b){var s=A.p(this).h("ab.E")
if(b)s=A.b8(this,s)
else{s=A.b8(this,s)
s.$flags=1
s=s}return s}}
A.aF.prototype={
gq(){var s=this.d
return s==null?this.$ti.c.a(s):s},
m(){var s,r=this,q=r.a,p=J.e0(q),o=p.gn(q)
if(r.b!==o)throw A.k(A.ad(q))
s=r.c
if(s>=o){r.d=null
return!1}r.d=p.O(q,s);++r.c
return!0},
$iQ:1}
A.a2.prototype={
gt(a){return new A.c3(J.bp(this.a),this.b,A.p(this).h("c3<1,2>"))},
gn(a){return J.e3(this.a)},
gD(a){return J.jV(this.a)}}
A.b2.prototype={$in:1}
A.c3.prototype={
m(){var s=this,r=s.b
if(r.m()){s.a=s.c.$1(r.gq())
return!0}s.a=null
return!1},
gq(){var s=this.a
return s==null?this.$ti.y[1].a(s):s},
$iQ:1}
A.O.prototype={
gn(a){return J.e3(this.a)},
O(a,b){return this.b.$1(J.jU(this.a,b))}}
A.ac.prototype={
gt(a){return new A.cj(J.bp(this.a),this.b,this.$ti.h("cj<1>"))},
X(a,b,c){var s=this.$ti
return new A.a2(this,s.v(c).h("1(2)").a(b),s.h("@<1>").v(c).h("a2<1,2>"))}}
A.cj.prototype={
m(){var s,r
for(s=this.a,r=this.b;s.m();)if(r.$1(s.gq()))return!0
return!1},
gq(){return this.a.gq()},
$iQ:1}
A.bb.prototype={
gt(a){return new A.ck(J.bp(this.a),this.$ti.h("ck<1>"))}}
A.ck.prototype={
m(){var s,r
for(s=this.a,r=this.$ti.c;s.m();)if(r.b(s.gq()))return!0
return!1},
gq(){return this.$ti.c.a(this.a.gq())},
$iQ:1}
A.ae.prototype={}
A.ch.prototype={}
A.bA.prototype={}
A.j.prototype={$r:"+(1,2)",$s:1}
A.E.prototype={$r:"+(1,2,3)",$s:2}
A.bO.prototype={
b1(a,b,c){var s=A.p(this)
return A.iC(this,s.c,s.y[1],b,c)},
gD(a){return this.gn(this)===0},
j(a){return A.hM(this)},
i(a,b,c){var s=A.p(this)
s.c.a(b)
s.y[1].a(c)
A.iq()},
V(a,b){A.iq()},
gJ(){return new A.bE(this.di(),A.p(this).h("bE<t<1,2>>"))},
di(){var s=this
return function(){var r=0,q=1,p=[],o,n,m,l,k
return function $async$gJ(a,b,c){if(b===1){p.push(c)
r=q}for(;;)switch(r){case 0:o=s.gM(),o=o.gt(o),n=A.p(s),m=n.y[1],n=n.h("t<1,2>")
case 2:if(!o.m()){r=3
break}l=o.gq()
k=s.k(0,l)
r=4
return a.b=new A.t(l,k==null?m.a(k):k,n),1
case 4:r=2
break
case 3:return 0
case 1:return a.c=p.at(-1),3}}}},
bd(a,b,c,d){var s=A.a4(c,d)
this.P(0,new A.eh(this,A.p(this).v(c).v(d).h("t<1,2>(3,4)").a(b),s))
return s},
$iR:1}
A.eh.prototype={
$2(a,b){var s=A.p(this.a),r=this.b.$2(s.c.a(a),s.y[1].a(b))
this.c.i(0,r.a,r.b)},
$S(){return A.p(this.a).h("~(1,2)")}}
A.x.prototype={
gn(a){return this.b.length},
gbx(){var s=this.$keys
if(s==null){s=Object.keys(this.a)
this.$keys=s}return s},
A(a){if(typeof a!="string")return!1
if("__proto__"===a)return!1
return this.a.hasOwnProperty(a)},
k(a,b){if(!this.A(b))return null
return this.b[this.a[b]]},
P(a,b){var s,r,q,p
this.$ti.h("~(1,2)").a(b)
s=this.gbx()
r=this.b
for(q=s.length,p=0;p<q;++p)b.$2(s[p],r[p])},
gM(){return new A.cq(this.gbx(),this.$ti.h("cq<1>"))}}
A.cq.prototype={
gn(a){return this.a.length},
gD(a){return 0===this.a.length},
gt(a){var s=this.a
return new A.be(s,s.length,this.$ti.h("be<1>"))}}
A.be.prototype={
gq(){var s=this.d
return s==null?this.$ti.c.a(s):s},
m(){var s=this,r=s.c
if(r>=s.b){s.d=null
return!1}s.d=s.a[r]
s.c=r+1
return!0},
$iQ:1}
A.bP.prototype={}
A.bt.prototype={
gn(a){return this.b},
gD(a){return this.b===0},
gt(a){var s,r=this,q=r.$keys
if(q==null){q=Object.keys(r.a)
r.$keys=q}s=q
return new A.be(s,s.length,r.$ti.h("be<1>"))},
C(a,b){if("__proto__"===b)return!1
return this.a.hasOwnProperty(b)}}
A.cd.prototype={}
A.fr.prototype={
T(a){var s,r,q=this,p=new RegExp(q.a).exec(a)
if(p==null)return null
s=Object.create(null)
r=q.b
if(r!==-1)s.arguments=p[r+1]
r=q.c
if(r!==-1)s.argumentsExpr=p[r+1]
r=q.d
if(r!==-1)s.expr=p[r+1]
r=q.e
if(r!==-1)s.method=p[r+1]
r=q.f
if(r!==-1)s.receiver=p[r+1]
return s}}
A.c8.prototype={
j(a){return"Null check operator used on a null value"}}
A.d8.prototype={
j(a){var s,r=this,q="NoSuchMethodError: method not found: '",p=r.b
if(p==null)return"NoSuchMethodError: "+r.a
s=r.c
if(s==null)return q+p+"' ("+r.a+")"
return q+p+"' on '"+s+"' ("+r.a+")"}}
A.dI.prototype={
j(a){var s=this.a
return s.length===0?"Error":"Error: "+s}}
A.f7.prototype={
j(a){return"Throw of null ('"+(this.a===null?"null":"undefined")+"' from JavaScript)"}}
A.bQ.prototype={}
A.cy.prototype={
j(a){var s,r=this.b
if(r!=null)return r
r=this.a
s=r!==null&&typeof r==="object"?r.stack:null
return this.b=s==null?"":s},
$iaT:1}
A.aL.prototype={
j(a){var s=this.constructor,r=s==null?null:s.name
return"Closure '"+A.jz(r==null?"unknown":r)+"'"},
$iaN:1,
gdN(){return this},
$C:"$1",
$R:1,
$D:null}
A.cM.prototype={$C:"$0",$R:0}
A.cN.prototype={$C:"$2",$R:2}
A.dD.prototype={}
A.dx.prototype={
j(a){var s=this.$static_name
if(s==null)return"Closure of unknown static method"
return"Closure '"+A.jz(s)+"'"}}
A.bq.prototype={
G(a,b){if(b==null)return!1
if(this===b)return!0
if(!(b instanceof A.bq))return!1
return this.$_target===b.$_target&&this.a===b.a},
gF(a){return(A.jq(this.a)^A.dr(this.$_target))>>>0},
j(a){return"Closure '"+this.$_name+"' of "+("Instance of '"+A.ds(this.a)+"'")}}
A.dv.prototype={
j(a){return"RuntimeError: "+this.a}}
A.aC.prototype={
gn(a){return this.a},
gD(a){return this.a===0},
gM(){return new A.b6(this,A.p(this).h("b6<1>"))},
gJ(){return new A.K(this,A.p(this).h("K<1,2>"))},
A(a){var s=this.b
if(s==null)return!1
return s[a]!=null},
H(a,b){A.p(this).h("R<1,2>").a(b).P(0,new A.eF(this))},
k(a,b){var s,r,q,p,o=null
if(typeof b=="string"){s=this.b
if(s==null)return o
r=s[b]
q=r==null?o:r.b
return q}else if(typeof b=="number"&&(b&0x3fffffff)===b){p=this.c
if(p==null)return o
r=p[b]
q=r==null?o:r.b
return q}else return this.dB(b)},
dB(a){var s,r,q=this.d
if(q==null)return null
s=this.cM(q,a)
r=this.c5(s,a)
if(r<0)return null
return s[r].b},
i(a,b,c){var s,r,q=this,p=A.p(q)
p.c.a(b)
p.y[1].a(c)
if(typeof b=="string"){s=q.b
q.bn(s==null?q.b=q.aU():s,b,c)}else if(typeof b=="number"&&(b&0x3fffffff)===b){r=q.c
q.bn(r==null?q.c=q.aU():r,b,c)}else q.dC(b,c)},
dC(a,b){var s,r,q,p,o=this,n=A.p(o)
n.c.a(a)
n.y[1].a(b)
s=o.d
if(s==null)s=o.d=o.aU()
r=o.c4(a)
q=s[r]
if(q==null)s[r]=[o.aH(a,b)]
else{p=o.c5(q,a)
if(p>=0)q[p].b=b
else q.push(o.aH(a,b))}},
V(a,b){var s=this.cY(this.b,b)
return s},
P(a,b){var s,r,q=this
A.p(q).h("~(1,2)").a(b)
s=q.e
r=q.r
while(s!=null){b.$2(s.a,s.b)
if(r!==q.r)throw A.k(A.ad(q))
s=s.c}},
bn(a,b,c){var s,r=A.p(this)
r.c.a(b)
r.y[1].a(c)
s=a[b]
if(s==null)a[b]=this.aH(b,c)
else s.b=c},
cY(a,b){var s
if(a==null)return null
s=a[b]
if(s==null)return null
this.d9(s)
delete a[b]
return s.b},
bo(){this.r=this.r+1&1073741823},
aH(a,b){var s=this,r=A.p(s),q=new A.eJ(r.c.a(a),r.y[1].a(b))
if(s.e==null)s.e=s.f=q
else{r=s.f
r.toString
q.d=r
s.f=r.c=q}++s.a
s.bo()
return q},
d9(a){var s=this,r=a.d,q=a.c
if(r==null)s.e=q
else r.c=q
if(q==null)s.f=r
else q.d=r;--s.a
s.bo()},
c4(a){return J.aw(a)&1073741823},
cM(a,b){return a[this.c4(b)]},
c5(a,b){var s,r
if(a==null)return-1
s=a.length
for(r=0;r<s;++r)if(J.W(a[r].a,b))return r
return-1},
j(a){return A.hM(this)},
aU(){var s=Object.create(null)
s["<non-identifier-key>"]=s
delete s["<non-identifier-key>"]
return s},
$iiy:1}
A.eF.prototype={
$2(a,b){var s=this.a,r=A.p(s)
s.i(0,r.c.a(a),r.y[1].a(b))},
$S(){return A.p(this.a).h("~(1,2)")}}
A.eJ.prototype={}
A.b6.prototype={
gn(a){return this.a.a},
gD(a){return this.a.a===0},
gt(a){var s=this.a
return new A.c2(s,s.r,s.e,this.$ti.h("c2<1>"))},
C(a,b){return this.a.A(b)}}
A.c2.prototype={
gq(){return this.d},
m(){var s,r=this,q=r.a
if(r.b!==q.r)throw A.k(A.ad(q))
s=r.c
if(s==null){r.d=null
return!1}else{r.d=s.a
r.c=s.c
return!0}},
$iQ:1}
A.eK.prototype={
gn(a){return this.a.a},
gD(a){return this.a.a===0},
gt(a){var s=this.a
return new A.b7(s,s.r,s.e,this.$ti.h("b7<1>"))}}
A.b7.prototype={
gq(){return this.d},
m(){var s,r=this,q=r.a
if(r.b!==q.r)throw A.k(A.ad(q))
s=r.c
if(s==null){r.d=null
return!1}else{r.d=s.b
r.c=s.c
return!0}},
$iQ:1}
A.K.prototype={
gn(a){return this.a.a},
gD(a){return this.a.a===0},
gt(a){var s=this.a
return new A.c1(s,s.r,s.e,this.$ti.h("c1<1,2>"))}}
A.c1.prototype={
gq(){var s=this.d
s.toString
return s},
m(){var s,r=this,q=r.a
if(r.b!==q.r)throw A.k(A.ad(q))
s=r.c
if(s==null){r.d=null
return!1}else{r.d=new A.t(s.a,s.b,r.$ti.h("t<1,2>"))
r.c=s.c
return!0}},
$iQ:1}
A.hk.prototype={
$1(a){return this.a(a)},
$S:14}
A.hl.prototype={
$2(a,b){return this.a(a,b)},
$S:25}
A.hm.prototype={
$1(a){return this.a(A.q(a))},
$S:32}
A.aJ.prototype={
j(a){return this.bP(!1)},
bP(a){var s,r,q,p,o,n=this.cJ(),m=this.aR(),l=(a?"Record ":"")+"("
for(s=n.length,r="",q=0;q<s;++q,r=", "){l+=r
p=n[q]
if(typeof p=="string")l=l+p+": "
if(!(q<m.length))return A.F(m,q)
o=m[q]
l=a?l+A.iF(o):l+A.z(o)}l+=")"
return l.charCodeAt(0)==0?l:l},
cJ(){var s,r=this.$s
while($.fS.length<=r)B.b.B($.fS,null)
s=$.fS[r]
if(s==null){s=this.cC()
B.b.i($.fS,r,s)}return s},
cC(){var s,r,q,p=this.$r,o=p.indexOf("("),n=p.substring(1,o),m=p.substring(o),l=m==="()"?0:m.replace(/[^,]/g,"").length+1,k=A.m(new Array(l),t.f)
for(s=0;s<l;++s)k[s]=s
if(n!==""){r=n.split(",")
s=r.length
for(q=l;s>0;){--q;--s
B.b.i(k,q,r[s])}}k=A.iB(k,!1,t.K)
k.$flags=3
return k}}
A.bC.prototype={
aR(){return[this.a,this.b]},
G(a,b){if(b==null)return!1
return b instanceof A.bC&&this.$s===b.$s&&J.W(this.a,b.a)&&J.W(this.b,b.b)},
gF(a){return A.iD(this.$s,this.a,this.b,B.I)}}
A.bD.prototype={
aR(){return[this.a,this.b,this.c]},
G(a,b){var s=this
if(b==null)return!1
return b instanceof A.bD&&s.$s===b.$s&&J.W(s.a,b.a)&&J.W(s.b,b.b)&&J.W(s.c,b.c)},
gF(a){var s=this
return A.iD(s.$s,s.a,s.b,s.c)}}
A.bV.prototype={
j(a){return"RegExp/"+this.a+"/"+this.b.flags},
gbB(){var s=this,r=s.c
if(r!=null)return r
r=s.b
return s.c=A.iw(s.a,r.multiline,!r.ignoreCase,r.unicode,r.dotAll,"g")},
dv(a){var s=this.b.exec(a)
if(s==null)return null
return new A.cs(s)},
bS(a,b){return new A.dM(this,b,0)},
cI(a,b){var s,r=this.gbB()
if(r==null)r=A.ag(r)
r.lastIndex=b
s=r.exec(a)
if(s==null)return null
return new A.cs(s)},
$if9:1,
$iku:1}
A.cs.prototype={
gbj(){return this.b.index},
gb7(){var s=this.b
return s.index+s[0].length},
$ibv:1,
$icc:1}
A.dM.prototype={
gt(a){return new A.dN(this.a,this.b,this.c)}}
A.dN.prototype={
gq(){var s=this.d
return s==null?t.cz.a(s):s},
m(){var s,r,q,p,o,n,m=this,l=m.b
if(l==null)return!1
s=m.c
r=l.length
if(s<=r){q=m.a
p=q.cI(l,s)
if(p!=null){m.d=p
o=p.gb7()
if(p.b.index===o){s=!1
if(q.b.unicode){q=m.c
n=q+1
if(n<r){if(!(q>=0&&q<r))return A.F(l,q)
q=l.charCodeAt(q)
if(q>=55296&&q<=56319){if(!(n>=0))return A.F(l,n)
s=l.charCodeAt(n)
s=s>=56320&&s<=57343}}}o=(s?o+1:o)+1}m.c=o
return!0}}m.b=m.d=null
return!1},
$iQ:1}
A.dz.prototype={
gb7(){return this.a+this.c.length},
$ibv:1,
gbj(){return this.a}}
A.dX.prototype={
gt(a){return new A.dY(this.a,this.b,this.c)}}
A.dY.prototype={
m(){var s,r,q=this,p=q.c,o=q.b,n=o.length,m=q.a,l=m.length
if(p+n>l){q.d=null
return!1}s=m.indexOf(o,p)
if(s<0){q.c=l+1
q.d=null
return!1}r=s+n
q.d=new A.dz(s,o)
q.c=r===q.c?r+1:r
return!0},
gq(){var s=this.d
s.toString
return s},
$iQ:1}
A.bw.prototype={
gI(a){return B.fC},
$iH:1}
A.c6.prototype={}
A.de.prototype={
gI(a){return B.fD},
$iH:1}
A.bx.prototype={
gn(a){return a.length},
$iak:1}
A.c4.prototype={
k(a,b){A.bh(b,a,a.length)
return a[b]},
$in:1,
$ie:1,
$iA:1}
A.c5.prototype={$in:1,$ie:1,$iA:1}
A.df.prototype={
gI(a){return B.fE},
$iH:1}
A.dg.prototype={
gI(a){return B.fF},
$iH:1}
A.dh.prototype={
gI(a){return B.fG},
k(a,b){A.bh(b,a,a.length)
return a[b]},
$iH:1}
A.di.prototype={
gI(a){return B.fH},
k(a,b){A.bh(b,a,a.length)
return a[b]},
$iH:1}
A.dj.prototype={
gI(a){return B.fI},
k(a,b){A.bh(b,a,a.length)
return a[b]},
$iH:1}
A.dk.prototype={
gI(a){return B.fK},
k(a,b){A.bh(b,a,a.length)
return a[b]},
$iH:1}
A.dl.prototype={
gI(a){return B.fL},
k(a,b){A.bh(b,a,a.length)
return a[b]},
$iH:1}
A.c7.prototype={
gI(a){return B.fM},
gn(a){return a.length},
k(a,b){A.bh(b,a,a.length)
return a[b]},
$iH:1}
A.dm.prototype={
gI(a){return B.fN},
gn(a){return a.length},
k(a,b){A.bh(b,a,a.length)
return a[b]},
$iH:1}
A.ct.prototype={}
A.cu.prototype={}
A.cv.prototype={}
A.cw.prototype={}
A.at.prototype={
h(a){return A.cD(v.typeUniverse,this,a)},
v(a){return A.iZ(v.typeUniverse,this,a)}}
A.dS.prototype={}
A.fV.prototype={
j(a){return A.am(this.a,null)}}
A.dR.prototype={
j(a){return this.a}}
A.cz.prototype={$iaH:1}
A.fx.prototype={
$1(a){var s=this.a,r=s.a
s.a=null
r.$0()},
$S:11}
A.fw.prototype={
$1(a){var s,r
this.a.a=t.M.a(a)
s=this.b
r=this.c
s.firstChild?s.removeChild(r):s.appendChild(r)},
$S:37}
A.fy.prototype={
$0(){this.a.$0()},
$S:9}
A.fz.prototype={
$0(){this.a.$0()},
$S:9}
A.fT.prototype={
cn(a,b){if(self.setTimeout!=null)self.setTimeout(A.hb(new A.fU(this,b),0),a)
else throw A.k(A.dJ("`setTimeout()` not found."))}}
A.fU.prototype={
$0(){this.b.$0()},
$S:0}
A.dO.prototype={
b2(a){var s,r=this,q=r.$ti
q.h("1/?").a(a)
if(a==null)a=q.c.a(a)
if(!r.b)r.a.bs(a)
else{s=r.a
if(q.h("as<1>").b(a))s.bv(a)
else s.bw(a)}},
b4(a,b){var s
if(b==null)b=A.e5(a)
s=this.a
if(this.b)s.aM(new A.ao(a,b))
else s.aJ(new A.ao(a,b))}}
A.fZ.prototype={
$1(a){return this.a.$2(0,a)},
$S:3}
A.h_.prototype={
$2(a,b){this.a.$2(1,new A.bQ(a,t.j.a(b)))},
$S:20}
A.ha.prototype={
$2(a,b){this.a(A.L(a),b)},
$S:17}
A.a9.prototype={
gq(){var s=this.b
return s==null?this.$ti.c.a(s):s},
d_(a,b){var s,r,q
a=A.L(a)
b=b
s=this.a
for(;;)try{r=s(this,a,b)
return r}catch(q){b=q
a=1}},
m(){var s,r,q,p,o=this,n=null,m=0
for(;;){s=o.d
if(s!=null)try{if(s.m()){o.b=s.gq()
return!0}else o.d=null}catch(r){n=r
m=1
o.d=null}q=o.d_(m,n)
if(1===q)return!0
if(0===q){o.b=null
p=o.e
if(p==null||p.length===0){o.a=A.iT
return!1}if(0>=p.length)return A.F(p,-1)
o.a=p.pop()
m=0
n=null
continue}if(2===q){m=0
n=null
continue}if(3===q){n=o.c
o.c=null
p=o.e
if(p==null||p.length===0){o.b=null
o.a=A.iT
throw n
return!1}if(0>=p.length)return A.F(p,-1)
o.a=p.pop()
m=1
continue}throw A.k(A.aU("sync*"))}return!1},
dP(a){var s,r,q=this
if(a instanceof A.bE){s=a.a()
r=q.e
if(r==null)r=q.e=[]
B.b.B(r,q.a)
q.a=s
return 2}else{q.d=J.bp(a)
return 2}},
$iQ:1}
A.bE.prototype={
gt(a){return new A.a9(this.a(),this.$ti.h("a9<1>"))}}
A.ao.prototype={
j(a){return A.z(this.a)},
$iM:1,
ga2(){return this.b}}
A.dQ.prototype={
b4(a,b){var s=this.a
if((s.a&30)!==0)throw A.k(A.aU("Future already completed"))
s.aJ(A.lp(a,b))},
b3(a){return this.b4(a,null)}}
A.cl.prototype={
b2(a){var s,r=this.$ti
r.h("1/?").a(a)
s=this.a
if((s.a&30)!==0)throw A.k(A.aU("Future already completed"))
s.bs(r.h("1/").a(a))}}
A.bc.prototype={
dE(a){var s
if((this.c&15)!==6)return!0
s=this.b.b
return s.aj(s,t.al.a(this.d),a.a,t.y,t.K)},
dz(a){var s,r=this,q=r.e,p=null,o=t.z,n=t.K,m=a.a,l=r.b.b
if(t.Q.b(q))p=l.d0(l,q,m,a.b,o,n,t.j)
else p=l.aj(l,t.v.a(q),m,o,n)
try{o=r.$ti.h("2/").a(p)
return o}catch(s){if(t.eK.b(A.aK(s))){if((r.c&1)!==0)throw A.k(A.cI("The error handler of Future.then must return a value of the returned future's type","onError"))
throw A.k(A.cI("The error handler of Future.catchError must return a value of the future's type","onError"))}else throw s}}}
A.V.prototype={
cb(a,b,c){var s,r,q,p=this.$ti
p.v(c).h("1/(2)").a(a)
s=$.P
if(s===B.n){if(b!=null&&!t.Q.b(b)&&!t.v.b(b))throw A.k(A.cJ(b,"onError",u.c))}else{r=p.c
a=s.aY(s,c.h("@<0/>").v(r).h("1(2)").a(a),c.h("0/"),r)
if(b!=null)b=A.lG(b,s)}q=new A.V(s,c.h("V<0>"))
r=b==null?1:3
this.aI(new A.bc(q,r,a,b,p.h("@<1>").v(c).h("bc<1,2>")))
return q},
bO(a,b,c){var s,r=this.$ti
r.v(c).h("1/(2)").a(a)
s=new A.V($.P,c.h("V<0>"))
this.aI(new A.bc(s,19,a,b,r.h("@<1>").v(c).h("bc<1,2>")))
return s},
d3(a){this.a=this.a&1|16
this.c=a},
af(a){this.a=a.a&30|this.a&1
this.c=a.c},
aI(a){var s,r=this,q=r.a
if(q<=3){a.a=t.F.a(r.c)
r.c=a}else{if((q&4)!==0){s=t._.a(r.c)
if((s.a&24)===0){s.aI(a)
return}r.af(s)}q=r.b
q.a7(q,new A.fE(r,a))}},
bE(a){var s,r,q,p,o,n,m=this,l={}
l.a=a
if(a==null)return
s=m.a
if(s<=3){r=t.F.a(m.c)
m.c=a
if(r!=null){q=a.a
for(p=a;q!=null;p=q,q=o)o=q.a
p.a=r}}else{if((s&4)!==0){n=t._.a(m.c)
if((n.a&24)===0){n.bE(a)
return}m.af(n)}l.a=m.ai(a)
s=m.b
s.a7(s,new A.fI(l,m))}},
a6(){var s=t.F.a(this.c)
this.c=null
return this.ai(s)},
ai(a){var s,r,q
for(s=a,r=null;s!=null;r=s,s=q){q=s.a
s.a=r}return r},
bw(a){var s,r=this
r.$ti.c.a(a)
s=r.a6()
r.a=8
r.c=a
A.bd(r,s)},
cA(a){var s=this.a6()
this.af(a)
A.bd(this,s)},
aM(a){var s=this.a6()
this.d3(a)
A.bd(this,s)},
bs(a){var s=this.$ti
s.h("1/").a(a)
if(s.h("as<1>").b(a)){this.bv(a)
return}this.cw(a)},
cw(a){var s,r=this
r.$ti.c.a(a)
r.a^=2
s=r.b
s.a7(s,new A.fG(r,a))},
bv(a){A.hV(this.$ti.h("as<1>").a(a),this,!1)
return},
aJ(a){var s
this.a^=2
s=this.b
s.a7(s,new A.fF(this,a))},
$ias:1}
A.fE.prototype={
$0(){A.bd(this.a,this.b)},
$S:0}
A.fI.prototype={
$0(){A.bd(this.b,this.a.a)},
$S:0}
A.fH.prototype={
$0(){A.hV(this.a.a,this.b,!0)},
$S:0}
A.fG.prototype={
$0(){this.a.bw(this.b)},
$S:0}
A.fF.prototype={
$0(){this.a.aM(this.b)},
$S:0}
A.fL.prototype={
$0(){var s,r,q,p,o,n,m,l,k=this,j=null
try{q=k.a.a
p=q.b.b
j=p.bL(p,t.fO.a(q.d),t.z)}catch(o){s=A.aK(o)
r=A.bk(o)
if(k.c&&t.n.a(k.b.a.c).a===s){q=k.a
q.c=t.n.a(k.b.a.c)}else{q=s
p=r
if(p==null)p=A.e5(q)
n=k.a
n.c=new A.ao(q,p)
q=n}q.b=!0
return}if(j instanceof A.V&&(j.a&24)!==0){if((j.a&16)!==0){q=k.a
q.c=t.n.a(j.c)
q.b=!0}return}if(j instanceof A.V){m=k.b.a
l=new A.V(m.b,m.$ti)
j.cb(new A.fM(l,m),new A.fN(l),t.H)
q=k.a
q.c=l
q.b=!1}},
$S:0}
A.fM.prototype={
$1(a){this.a.cA(this.b)},
$S:11}
A.fN.prototype={
$2(a,b){A.ag(a)
t.j.a(b)
this.a.aM(new A.ao(a,b))},
$S:16}
A.fK.prototype={
$0(){var s,r,q,p,o,n,m,l,k
try{q=this.a
p=q.a
o=p.$ti
n=o.c
m=n.a(this.b)
l=p.b.b
q.c=l.aj(l,o.h("2/(1)").a(p.d),m,o.h("2/"),n)}catch(k){s=A.aK(k)
r=A.bk(k)
q=s
p=r
if(p==null)p=A.e5(q)
o=this.a
o.c=new A.ao(q,p)
o.b=!0}},
$S:0}
A.fJ.prototype={
$0(){var s,r,q,p,o,n,m,l=this
try{s=t.n.a(l.a.a.c)
p=l.b
if(p.a.dE(s)&&p.a.e!=null){p.c=p.a.dz(s)
p.b=!1}}catch(o){r=A.aK(o)
q=A.bk(o)
p=t.n.a(l.a.a.c)
if(p.a===r){n=l.b
n.c=p
p=n}else{p=r
n=q
if(n==null)n=A.e5(p)
m=l.b
m.c=new A.ao(p,n)
p=m}p.b=!0}},
$S:0}
A.dP.prototype={}
A.dy.prototype={
gn(a){var s,r,q=this,p={},o=new A.V($.P,t.fJ)
p.a=0
s=q.$ti
r=s.h("~(1)?").a(new A.fi(p,q))
t.g5.a(new A.fj(p,o))
A.hU(q.a,q.b,r,!1,s.c)
return o}}
A.fi.prototype={
$1(a){this.b.$ti.c.a(a);++this.a.a},
$S(){return this.b.$ti.h("~(1)")}}
A.fj.prototype={
$0(){var s=this.b,r=s.$ti,q=r.h("1/").a(this.a.a),p=s.a6()
r.c.a(q)
s.a=8
s.c=q
A.bd(s,p)},
$S:0}
A.dW.prototype={}
A.ft.prototype={
dG(a,b,c){var s,r,q,p,o=this
c.h("~(0)").a(a)
c.a(b)
try{q=o.aj(o,a,b,t.H,c)
return q}catch(p){s=A.aK(p)
r=A.bk(p)
o.aS(o,s,r)}},
da(a,b){return new A.fu(this,this.bH(this,b.h("0()").a(a),b),b)},
dc(a,b){return new A.fv(this,this.aY(this,b.h("~(0)").a(a),t.H,b),b)},
aS(a,b,c){var s,r,q,p,o,n,m,l
t.j.a(c)
s=null
if(s==null){A.lH(b,c)
return}r=s.gbi()
q=r.gdO()
p=$.P
try{$.P=q
s.dw(r,r.gaW(),a,b,c)
$.P=p}catch(m){o=A.aK(m)
n=A.bk(m)
$.P=p
l=b===o?c:n
q.aS(r,o,l)}},
bL(a,b,c){var s,r,q
c.h("0()").a(b)
r=$.P
if(r===a)return b.$0()
s=r
$.P=a
try{r=b.$0()
return r}finally{$.P=s}q=null.gbi()
return null.dR(q,q.gaW(),a,b)},
aj(a,b,c,d,e){var s,r,q
d.h("@<0>").v(e).h("1(2)").a(b)
e.a(c)
r=$.P
if(r===a)return b.$1(c)
s=r
$.P=a
try{r=b.$1(c)
return r}finally{$.P=s}q=null.gbi()
return null.dw(q,q.gaW(),a,b,c)},
d0(a,b,c,d,e,f,g){var s,r,q
e.h("@<0>").v(f).v(g).h("1(2,3)").a(b)
f.a(c)
g.a(d)
r=$.P
if(r===a)return b.$2(c,d)
s=r
$.P=a
try{r=b.$2(c,d)
return r}finally{$.P=s}q=null.gbi()
return null.dS(q,q.gaW(),a,b,c,d)},
bH(a,b,c){c.h("0()").a(b)
return b},
aY(a,b,c,d){c.h("@<0>").v(d).h("1(2)").a(b)
return b},
bG(a,b,c,d,e){c.h("@<0>").v(d).v(e).h("1(2,3)").a(b)
return b},
cH(a,b,c){return null},
a7(a,b){A.i3(a,t.M.a(b))
return}}
A.fu.prototype={
$0(){var s=this.a
return s.bL(s,this.b,this.c)},
$S(){return this.c.h("0()")}}
A.fv.prototype={
$1(a){var s=this.c
return this.a.dG(this.b,s.a(a),s)},
$S(){return this.c.h("~(0)")}}
A.h4.prototype={
$0(){A.ka(this.a,this.b)},
$S:0}
A.bf.prototype={
gt(a){var s=this,r=new A.cr(s,s.r,s.$ti.h("cr<1>"))
r.c=s.e
return r},
gn(a){return this.a},
gD(a){return this.a===0},
C(a,b){var s,r
if(b!=="__proto__"){s=this.b
if(s==null)return!1
return t.e.a(s[b])!=null}else{r=this.cD(b)
return r}},
cD(a){var s=this.d
if(s==null)return!1
return this.aQ(s[B.c.gF(a)&1073741823],a)>=0},
B(a,b){var s,r,q=this
q.$ti.c.a(b)
if(typeof b=="string"&&b!=="__proto__"){s=q.b
return q.bp(s==null?q.b=A.hW():s,b)}else if(typeof b=="number"&&(b&1073741823)===b){r=q.c
return q.bp(r==null?q.c=A.hW():r,b)}else return q.co(b)},
co(a){var s,r,q,p=this
p.$ti.c.a(a)
s=p.d
if(s==null)s=p.d=A.hW()
r=J.aw(a)&1073741823
q=s[r]
if(q==null)s[r]=[p.aV(a)]
else{if(p.aQ(q,a)>=0)return!1
q.push(p.aV(a))}return!0},
V(a,b){var s=this.cX(b)
return s},
cX(a){var s,r,q,p,o=this.d
if(o==null)return!1
s=J.aw(a)&1073741823
r=o[s]
q=this.aQ(r,a)
if(q<0)return!1
p=r.splice(q,1)[0]
if(0===r.length)delete o[s]
this.cz(p)
return!0},
bp(a,b){this.$ti.c.a(b)
if(t.e.a(a[b])!=null)return!1
a[b]=this.aV(b)
return!0},
bA(){this.r=this.r+1&1073741823},
aV(a){var s,r=this,q=new A.dV(r.$ti.c.a(a))
if(r.e==null)r.e=r.f=q
else{s=r.f
s.toString
q.c=s
r.f=s.b=q}++r.a
r.bA()
return q},
cz(a){var s=this,r=a.c,q=a.b
if(r==null)s.e=q
else r.b=q
if(q==null)s.f=r
else q.c=r;--s.a
s.bA()},
aQ(a,b){var s,r
if(a==null)return-1
s=a.length
for(r=0;r<s;++r)if(J.W(a[r].a,b))return r
return-1},
$iiz:1}
A.dV.prototype={}
A.cr.prototype={
gq(){var s=this.d
return s==null?this.$ti.c.a(s):s},
m(){var s=this,r=s.c,q=s.a
if(s.b!==q.r)throw A.k(A.ad(q))
else if(r==null){s.d=null
return!1}else{s.d=s.$ti.h("1?").a(r.a)
s.c=r.b
return!0}},
$iQ:1}
A.C.prototype={
gt(a){return new A.aF(a,this.gn(a),A.bl(a).h("aF<C.E>"))},
O(a,b){return this.k(a,b)},
gD(a){return this.gn(a)===0},
gc6(a){return this.gn(a)!==0},
al(a,b){var s,r
A.bl(a).h("J(C.E)").a(b)
s=this.gn(a)
for(r=0;r<s;++r){if(b.$1(this.k(a,r)))return!0
if(s!==this.gn(a))throw A.k(A.ad(a))}return!1},
cd(a,b){return new A.bb(a,b.h("bb<0>"))},
X(a,b,c){var s=A.bl(a)
return new A.O(a,s.v(c).h("1(C.E)").a(b),s.h("@<C.E>").v(c).h("O<1,2>"))},
j(a){return A.hH(a,"[","]")},
$in:1,
$ie:1,
$iA:1}
A.I.prototype={
b1(a,b,c){var s=A.p(this)
return A.iC(this,s.h("I.K"),s.h("I.V"),b,c)},
P(a,b){var s,r,q,p=A.p(this)
p.h("~(I.K,I.V)").a(b)
for(s=this.gM(),s=s.gt(s),p=p.h("I.V");s.m();){r=s.gq()
q=this.k(0,r)
b.$2(r,q==null?p.a(q):q)}},
gJ(){return this.gM().X(0,new A.eM(this),A.p(this).h("t<I.K,I.V>"))},
bd(a,b,c,d){var s,r,q,p,o,n=A.p(this)
n.v(c).v(d).h("t<1,2>(I.K,I.V)").a(b)
s=A.a4(c,d)
for(r=this.gM(),r=r.gt(r),n=n.h("I.V");r.m();){q=r.gq()
p=this.k(0,q)
o=b.$2(q,p==null?n.a(p):p)
s.i(0,o.a,o.b)}return s},
A(a){return this.gM().C(0,a)},
gn(a){var s=this.gM()
return s.gn(s)},
gD(a){var s=this.gM()
return s.gD(s)},
j(a){return A.hM(this)},
$iR:1}
A.eM.prototype={
$1(a){var s=this.a,r=A.p(s)
r.h("I.K").a(a)
s=s.k(0,a)
if(s==null)s=r.h("I.V").a(s)
return new A.t(a,s,r.h("t<I.K,I.V>"))},
$S(){return A.p(this.a).h("t<I.K,I.V>(I.K)")}}
A.eN.prototype={
$2(a,b){var s,r=this.a
if(!r.a)this.b.a+=", "
r.a=!1
r=this.b
s=A.z(a)
r.a=(r.a+=s)+": "
s=A.z(b)
r.a+=s},
$S:12}
A.aS.prototype={
gD(a){return this.gn(this)===0},
X(a,b,c){var s=A.p(this)
return new A.b2(this,s.v(c).h("1(2)").a(b),s.h("@<1>").v(c).h("b2<1,2>"))},
j(a){return A.hH(this,"{","}")},
$in:1,
$ie:1,
$ice:1}
A.cx.prototype={}
A.dT.prototype={
k(a,b){var s,r=this.b
if(r==null)return this.c.k(0,b)
else if(typeof b!="string")return null
else{s=r[b]
return typeof s=="undefined"?this.cU(b):s}},
gn(a){return this.b==null?this.c.a:this.a4().length},
gD(a){return this.gn(0)===0},
gM(){if(this.b==null){var s=this.c
return new A.b6(s,A.p(s).h("b6<1>"))}return new A.dU(this)},
i(a,b,c){var s,r,q=this
A.q(b)
if(q.b==null)q.c.i(0,b,c)
else if(q.A(b)){s=q.b
s[b]=c
r=q.a
if(r==null?s!=null:r!==s)r[b]=null}else q.bQ().i(0,b,c)},
A(a){if(this.b==null)return this.c.A(a)
return Object.prototype.hasOwnProperty.call(this.a,a)},
V(a,b){if(this.b!=null&&!this.A(b))return null
return this.bQ().V(0,b)},
P(a,b){var s,r,q,p,o=this
t.cA.a(b)
if(o.b==null)return o.c.P(0,b)
s=o.a4()
for(r=0;r<s.length;++r){q=s[r]
p=o.b[q]
if(typeof p=="undefined"){p=A.h0(o.a[q])
o.b[q]=p}b.$2(q,p)
if(s!==o.c)throw A.k(A.ad(o))}},
a4(){var s=t.bM.a(this.c)
if(s==null)s=this.c=A.m(Object.keys(this.a),t.s)
return s},
bQ(){var s,r,q,p,o,n=this
if(n.b==null)return n.c
s=A.a4(t.N,t.z)
r=n.a4()
for(q=0;p=r.length,q<p;++q){o=r[q]
s.i(0,o,n.k(0,o))}if(p===0)B.b.B(r,"")
else B.b.de(r)
n.a=n.b=null
return n.c=s},
cU(a){var s
if(!Object.prototype.hasOwnProperty.call(this.a,a))return null
s=A.h0(this.a[a])
return this.b[a]=s}}
A.dU.prototype={
gn(a){return this.a.gn(0)},
O(a,b){var s=this.a
if(s.b==null)s=s.gM().O(0,b)
else{s=s.a4()
if(!(b>=0&&b<s.length))return A.F(s,b)
s=s[b]}return s},
gt(a){var s=this.a
if(s.b==null){s=s.gM()
s=s.gt(s)}else{s=s.a4()
s=new J.aY(s,s.length,A.Z(s).h("aY<1>"))}return s},
C(a,b){return this.a.A(b)}}
A.cO.prototype={}
A.cQ.prototype={}
A.bZ.prototype={
j(a){var s=A.cR(this.a)
return(this.b!=null?"Converting object to an encodable object failed:":"Converting object did not return an encodable object:")+" "+s}}
A.d9.prototype={
j(a){return"Cyclic error in JSON stringify"}}
A.eG.prototype={
b6(a,b){var s=A.lE(a,this.gdf().a)
return s},
dg(a,b){var s=A.kK(a,this.gdh().b,null)
return s},
gdh(){return B.cE},
gdf(){return B.cD}}
A.eI.prototype={}
A.eH.prototype={}
A.fQ.prototype={
cf(a){var s,r,q,p,o,n,m=a.length
for(s=this.c,r=0,q=0;q<m;++q){p=a.charCodeAt(q)
if(p>92){if(p>=55296){o=p&64512
if(o===55296){n=q+1
n=!(n<m&&(a.charCodeAt(n)&64512)===56320)}else n=!1
if(!n)if(o===56320){o=q-1
o=!(o>=0&&(a.charCodeAt(o)&64512)===55296)}else o=!1
else o=!0
if(o){if(q>r)s.a+=B.c.a0(a,r,q)
r=q+1
o=A.a7(92)
s.a+=o
o=A.a7(117)
s.a+=o
o=A.a7(100)
s.a+=o
o=p>>>8&15
o=A.a7(o<10?48+o:87+o)
s.a+=o
o=p>>>4&15
o=A.a7(o<10?48+o:87+o)
s.a+=o
o=p&15
o=A.a7(o<10?48+o:87+o)
s.a+=o}}continue}if(p<32){if(q>r)s.a+=B.c.a0(a,r,q)
r=q+1
o=A.a7(92)
s.a+=o
switch(p){case 8:o=A.a7(98)
s.a+=o
break
case 9:o=A.a7(116)
s.a+=o
break
case 10:o=A.a7(110)
s.a+=o
break
case 12:o=A.a7(102)
s.a+=o
break
case 13:o=A.a7(114)
s.a+=o
break
default:o=A.a7(117)
s.a+=o
o=A.a7(48)
s.a=(s.a+=o)+o
o=p>>>4&15
o=A.a7(o<10?48+o:87+o)
s.a+=o
o=p&15
o=A.a7(o<10?48+o:87+o)
s.a+=o
break}}else if(p===34||p===92){if(q>r)s.a+=B.c.a0(a,r,q)
r=q+1
o=A.a7(92)
s.a+=o
o=A.a7(p)
s.a+=o}}if(r===0)s.a+=a
else if(r<m)s.a+=B.c.a0(a,r,m)},
aK(a){var s,r,q,p
for(s=this.a,r=s.length,q=0;q<r;++q){p=s[q]
if(a==null?p==null:a===p)throw A.k(new A.d9(a,null))}B.b.B(s,a)},
aG(a){var s,r,q,p,o=this
if(o.ce(a))return
o.aK(a)
try{s=o.b.$1(a)
if(!o.ce(s)){q=A.ix(a,null,o.gbD())
throw A.k(q)}q=o.a
if(0>=q.length)return A.F(q,-1)
q.pop()}catch(p){r=A.aK(p)
q=A.ix(a,r,o.gbD())
throw A.k(q)}},
ce(a){var s,r,q=this
if(typeof a=="number"){if(!isFinite(a))return!1
q.c.a+=B.ad.j(a)
return!0}else if(a===!0){q.c.a+="true"
return!0}else if(a===!1){q.c.a+="false"
return!0}else if(a==null){q.c.a+="null"
return!0}else if(typeof a=="string"){s=q.c
s.a+='"'
q.cf(a)
s.a+='"'
return!0}else if(t.b.b(a)){q.aK(a)
q.dL(a)
s=q.a
if(0>=s.length)return A.F(s,-1)
s.pop()
return!0}else if(t.I.b(a)){q.aK(a)
r=q.dM(a)
s=q.a
if(0>=s.length)return A.F(s,-1)
s.pop()
return r}else return!1},
dL(a){var s,r,q=this.c
q.a+="["
s=J.e0(a)
if(s.gc6(a)){this.aG(s.k(a,0))
for(r=1;r<s.gn(a);++r){q.a+=","
this.aG(s.k(a,r))}}q.a+="]"},
dM(a){var s,r,q,p,o,n,m=this,l={}
if(a.gD(a)){m.c.a+="{}"
return!0}s=a.gn(a)*2
r=A.iA(s,null,!1,t.X)
q=l.a=0
l.b=!0
a.P(0,new A.fR(l,r))
if(!l.b)return!1
p=m.c
p.a+="{"
for(o='"';q<s;q+=2,o=',"'){p.a+=o
m.cf(A.q(r[q]))
p.a+='":'
n=q+1
if(!(n<s))return A.F(r,n)
m.aG(r[n])}p.a+="}"
return!0}}
A.fR.prototype={
$2(a,b){var s,r
if(typeof a!="string")this.a.b=!1
s=this.b
r=this.a
B.b.i(s,r.a++,a)
B.b.i(s,r.a++,b)},
$S:12}
A.fP.prototype={
gbD(){var s=this.c.a
return s.charCodeAt(0)==0?s:s}}
A.fA.prototype={
j(a){return this.R()}}
A.M.prototype={
ga2(){return A.kq(this)}}
A.cK.prototype={
j(a){var s=this.a
if(s!=null)return"Assertion failed: "+A.cR(s)
return"Assertion failed"}}
A.aH.prototype={}
A.az.prototype={
gaP(){return"Invalid argument"+(!this.a?"(s)":"")},
gaO(){return""},
j(a){var s=this,r=s.c,q=r==null?"":" ("+r+")",p=s.d,o=p==null?"":": "+A.z(p),n=s.gaP()+q+o
if(!s.a)return n
return n+s.gaO()+": "+A.cR(s.gbc())},
gbc(){return this.b}}
A.ca.prototype={
gbc(){return A.j1(this.b)},
gaP(){return"RangeError"},
gaO(){var s,r=this.e,q=this.f
if(r==null)s=q!=null?": Not less than or equal to "+A.z(q):""
else if(q==null)s=": Not greater than or equal to "+A.z(r)
else if(q>r)s=": Not in inclusive range "+A.z(r)+".."+A.z(q)
else s=q<r?": Valid value range is empty":": Only valid value is "+A.z(r)
return s}}
A.d3.prototype={
gbc(){return A.L(this.b)},
gaP(){return"RangeError"},
gaO(){if(A.L(this.b)<0)return": index must not be negative"
var s=this.f
if(s===0)return": no indices are valid"
return": index should be less than "+s},
gn(a){return this.f}}
A.ci.prototype={
j(a){return"Unsupported operation: "+this.a}}
A.dH.prototype={
j(a){return"UnimplementedError: "+this.a}}
A.b9.prototype={
j(a){return"Bad state: "+this.a}}
A.cP.prototype={
j(a){var s=this.a
if(s==null)return"Concurrent modification during iteration."
return"Concurrent modification during iteration: "+A.cR(s)+"."}}
A.dp.prototype={
j(a){return"Out of Memory"},
ga2(){return null},
$iM:1}
A.cg.prototype={
j(a){return"Stack Overflow"},
ga2(){return null},
$iM:1}
A.fD.prototype={
j(a){return"Exception: "+this.a}}
A.ey.prototype={
j(a){var s=this.a,r=""!==s?"FormatException: "+s:"FormatException",q=this.b
if(typeof q=="string"){if(q.length>78)q=B.c.a0(q,0,75)+"..."
return r+"\n"+q}else return r}}
A.e.prototype={
X(a,b,c){var s=A.p(this)
return A.dd(this,s.v(c).h("1(e.E)").a(b),s.h("e.E"),c)},
bg(a,b){var s=A.p(this)
return new A.ac(this,s.h("J(e.E)").a(b),s.h("ac<e.E>"))},
C(a,b){var s
for(s=this.gt(this);s.m();)if(J.W(s.gq(),b))return!0
return!1},
E(a,b){var s,r,q=this.gt(this)
if(!q.m())return""
s=J.B(q.gq())
if(!q.m())return s
if(b.length===0){r=s
do r+=J.B(q.gq())
while(q.m())}else{r=s
do r=r+b+J.B(q.gq())
while(q.m())}return r.charCodeAt(0)==0?r:r},
cc(a,b){var s=A.p(this).h("e.E")
if(b)s=A.b8(this,s)
else{s=A.b8(this,s)
s.$flags=1
s=s}return s},
gn(a){var s,r=this.gt(this)
for(s=0;r.m();)++s
return s},
gD(a){return!this.gt(this).m()},
O(a,b){var s,r
A.ks(b,"index")
s=this.gt(this)
for(r=b;s.m();){if(r===0)return s.gq();--r}throw A.k(A.iu(b,b-r,this,"index"))},
j(a){return A.kh(this,"(",")")}}
A.t.prototype={
j(a){return"MapEntry("+A.z(this.a)+": "+A.z(this.b)+")"}}
A.a6.prototype={
gF(a){return A.o.prototype.gF.call(this,0)},
j(a){return"null"}}
A.o.prototype={$io:1,
G(a,b){return this===b},
gF(a){return A.dr(this)},
j(a){return"Instance of '"+A.ds(this)+"'"},
gI(a){return A.bI(this)},
toString(){return this.j(this)}}
A.dZ.prototype={
j(a){return""},
$iaT:1}
A.bz.prototype={
gn(a){return this.a.length},
j(a){var s=this.a
return s.charCodeAt(0)==0?s:s},
$iky:1}
A.cS.prototype={
j(a){return"Expando:null"}}
A.e6.prototype={
gdJ(){var s=A.ar(A.d(A.d(v.G.window).localStorage).getItem("auth.token"))
if(s==null||s.length===0)return null
return s}}
A.el.prototype={
d2(){if(this.f)return
this.f=!0
A.hv(new A.ev(this))},
cS(){var s,r,q,p,o,n,m,l,k,j=this,i=j.b
if(i==null)return
s=j.a
r=A.iO(s)
q=j.d
p=A.a4(t.N,t.k)
o=j.c
n=A.L(A.d(s.childNodes).length)>0?A.T(A.d(s.childNodes).item(0)):null
if(o!=null&&n!=null&&j.r){j.aX(n,i,p,o,s,"0",q)
while(A.L(A.d(s.childNodes).length)>1){m=A.T(A.d(s.childNodes).item(A.L(A.d(s.childNodes).length)-1))
if(m!=null)A.d(s.removeChild(m))
else break}}else{l=j.W(i,"0",q,p)
if(n!=null){A.d(s.replaceChild(l,n))
while(A.L(A.d(s.childNodes).length)>1){m=A.T(A.d(s.childNodes).item(A.L(A.d(s.childNodes).length)-1))
if(m!=null)A.d(s.removeChild(m))
else break}}else A.d(s.appendChild(l))}j.c=i
j.bJ(r,s)
for(s=new A.K(q,A.p(q).h("K<1,2>")).gt(0);s.m();){k=s.d
if(!p.A(k.a))j.ak(k.b)}j.d=p
j.r=!0},
W(a,b,c,d){var s=this,r=t.A
r.a(c)
r.a(d)
A:{if(a instanceof A.aM){r=A.d(A.d(v.G.document).createTextNode(a.a))
break A}if(a instanceof A.b4){r=s.cG(a.a,b,c,d)
break A}if(a instanceof A.ai){r=s.cF(a.a,a.b,a.c,b,c,d)
break A}if(a instanceof A.U){r=s.ag(a,b,c,d)
break A}if(a instanceof A.b3){r=s.ag(a.a,b,c,d)
break A}r=A.bo(A.dJ("Unsupported FlintNode type: "+A.bI(a).j(0)))}return r},
cG(a,b,c,d){var s,r,q
t.U.a(a)
s=t.A
s.a(c)
s.a(d)
r=A.d(A.d(v.G.document).createElement("flint-fragment"))
r.setAttribute("style","display: contents;")
for(s=b+".",q=0;q<a.length;++q)A.d(r.appendChild(this.W(a[q],s+q,c,d)))
return r},
cF(a,b,c,d,e,f){var s,r,q,p
t.G.a(b)
t.U.a(c)
s=t.A
s.a(e)
s.a(f)
r=this.cE(a)
if(a==="select"){s=b.k(0,"value")
q=s==null?null:J.B(s)}else q=null
this.cu(r,b)
for(s=d+".",p=0;p<c.length;++p)A.d(r.appendChild(this.W(c[p],s+p,e,f)))
if(q!=null)r.value=q
return r},
cE(a){if(B.fu.C(0,a))return A.d(A.d(v.G.document).createElementNS("http://www.w3.org/2000/svg",a))
return A.d(A.d(v.G.document).createElement(a))},
cB(a,b){return b},
ag(a,b,c,d){var s,r,q,p,o,n,m=this
t.dH.a(a)
s=t.A
s.a(c)
s.a(d)
r=m.cB(a,b)
q=c.k(0,r)
s=q!=null
if(s){p=q.a
if(p instanceof A.Y)if(a instanceof A.Y)if(A.bI(p)===A.bI(a))t.eh.a(q.a).ga1()}o=s&&A.bI(q.a)===A.bI(a)&&q.a.gaF()&&a.gaF()
n=o?q:new A.cm(a,A.d(A.d(v.G.document).createElement("flint-component")),A.a4(t.N,t.k))
if(s&&!o)m.ak(q)
d.i(0,r,n)
if(o)n.a.ae(a)
n.a.b0(new A.ep(m,n))
m.bI(n)
s=m.r&&o
p=n.a
if(s)p.a8()
else A.hv(p.gan())
return n.b},
d1(a){if(a.e)return
a.e=!0
A.hv(new A.eu(this,a))},
bI(a){var s,r,q,p,o,n=this,m=a.d,l=A.a4(t.N,t.k),k=a.b,j=A.iO(k)
a.a.b8()
k.setAttribute("style","display: contents;")
s=n.bC(a.a.S())
r=a.c
q=A.L(A.d(k.childNodes).length)>0?A.T(A.d(k.childNodes).item(0)):null
if(r!=null&&q!=null&&a.f){n.aX(q,s,l,r,k,"c",m)
while(A.L(A.d(k.childNodes).length)>1){p=A.T(A.d(k.childNodes).item(A.L(A.d(k.childNodes).length)-1))
if(p!=null)A.d(k.removeChild(p))
else break}}else{k.textContent=""
A.d(k.appendChild(n.W(s,"c",m,l)))}a.c=s
n.bJ(j,k)
for(k=new A.K(m,A.p(m).h("K<1,2>")).gt(0);k.m();){o=k.d
if(!l.A(o.a))n.ak(o.b)}a.sdd(l)
a.f=!0},
aX(a,b,c,d,e,f,g){var s,r,q,p,o,n,m=this,l=t.A
l.a(g)
l.a(c)
if(d instanceof A.aM&&b instanceof A.aM){l=b.a
if(d.a!==l)a.textContent=l
return a}if(d instanceof A.b4&&b instanceof A.b4){l=A.q(a.tagName)
if(l.toLowerCase()==="flint-fragment"){m.bF(a,d.a,b.a,f,g,c)
return a}}if(d instanceof A.ai&&b instanceof A.ai){l=A.q(a.tagName)
s=b.a
if(l.toLowerCase()===s.toLowerCase()){l=b.b
m.cT(a,d.b,l)
m.bF(a,d.c,b.c,f,g,c)
if(s==="select"){l=l.k(0,"value")
r=l==null?null:J.B(l)
if(r!=null&&A.q(a.value)!==r)a.value=r}return a}}q=m.a5(d)
p=m.a5(b)
if(q!=null&&p!=null){o=m.ag(p,f,g,c)
if(o!==a)A.d(e.replaceChild(o,a))
return o}n=m.W(b,f,g,c)
A.d(e.replaceChild(n,a))
return n},
a5(a){if(a instanceof A.U)return a
if(a instanceof A.b3)return a.a
return null},
bF(a,b,c,d,e,f){var s,r,q,p,o,n,m,l=this,k=t.U
k.a(b)
k.a(c)
k=t.A
k.a(e)
k.a(f)
if(B.b.al(b,new A.er(l))||B.b.al(c,new A.es(l))){l.cV(a,b,c,d,e,f)
return}s=Math.min(b.length,c.length)
r=A.L(A.d(a.childNodes).length)
for(k=d+".",q=0;q<s;++q){p=k+q
if(q<r){o=A.T(A.d(a.childNodes).item(q))
if(o!=null){if(!(q<b.length))return A.F(b,q)
n=b[q]
if(!(q<c.length))return A.F(c,q)
l.aX(o,c[q],f,n,a,p,e)}}else{if(!(q<c.length))return A.F(c,q)
A.d(a.appendChild(l.W(c[q],p,e,f)))}}n=c.length
q=b.length
if(n>q)for(;q<c.length;++q)A.d(a.appendChild(l.W(c[q],k+q,e,f)))
else if(q>n)while(A.L(A.d(a.childNodes).length)>c.length){m=A.T(A.d(a.childNodes).item(A.L(A.d(a.childNodes).length)-1))
if(m!=null)A.d(a.removeChild(m))
else break}},
cV(a,b,c,d,e,f){var s,r,q,p,o,n,m,l,k=t.U
k.a(b)
k.a(c)
k=t.A
k.a(e)
k.a(f)
s=A.m([],t.eO)
for(k=d+".",r=0;r<c.length;++r){q=k+r
p=c[r]
o=this.a5(p)
if(o!=null)B.b.B(s,this.ag(o,q,e,f))
else B.b.B(s,this.W(p,q,e,f))}for(r=0;r<s.length;++r){n=s[r]
m=r<A.L(A.d(a.childNodes).length)?A.T(A.d(a.childNodes).item(r)):null
if(m!==n)if(m!=null)A.d(a.insertBefore(n,m))
else A.d(a.appendChild(n))}while(A.L(A.d(a.childNodes).length)>s.length){l=A.T(A.d(a.childNodes).item(A.L(A.d(a.childNodes).length)-1))
if(l!=null)A.d(a.removeChild(l))
else break}},
cT(a,b,c){var s,r,q,p,o=t.G
o.a(b)
o.a(c)
for(o=b.gJ(),o=o.gt(o);o.m();){s=o.gq()
r=s.a
q=s.b
if(q==null||J.W(q,!1))continue
if(!c.A(r)||c.k(0,r)==null||J.W(c.k(0,r),!1))this.cZ(a,r,q)}for(o=c.gJ(),o=o.gt(o);o.m();){s=o.gq()
r=s.a
p=s.b
if(p==null||J.W(p,!1))continue
if(!J.W(b.k(0,r),p))this.br(a,r,p)}},
cZ(a,b,c){var s
if(b==="_flintStyleCss"||b==="_flintMediaController"||b==="_flintCanvasController"||b==="_flintThreeSceneController")return
if(b==="className"){a.className=""
return}if(b==="style"){a.removeAttribute("style")
return}if(B.c.L(b,"on")){s=$.hA()
A.hG(a)
s=s.a.get(a)
if(s!=null)J.jY(s,B.c.bl(b,2).toLowerCase())
return}if(b==="value"){a.value=""
a.value=""
a.value=""
return}if(b==="checked"){a.checked=!1
a.removeAttribute("checked")
return}a.removeAttribute(b)},
br(a,b,c){var s,r=this
if(b==="_flintStyleCss"){r.cW(J.B(c))
return}if(b==="_flintMediaController")return
if(b==="_flintCanvasController")return
if(b==="_flintThreeSceneController")return
if(b==="className"){a.className=J.B(c)
return}if(b==="style"){r.cv(a,c)
return}if(r.cs(a,b,c))return
if(r.ct(a,b,c))return
if(B.c.L(b,"on")&&t.Z.b(c)){r.cP(a,B.c.bl(b,2).toLowerCase(),c)
return}s=J.ah(c)
if(s.G(c,!0)){a.setAttribute(b,"")
return}a.setAttribute(b,s.j(c))},
cu(a,b){t.G.a(b).P(0,new A.em(this,a))},
bJ(a,b){if(a==null)return
if(!a.c9(b))A.hv(new A.et(a,b))},
ak(a){var s
for(s=a.d,s=new A.b7(s,s.r,s.e,A.p(s).h("b7<2>"));s.m();)this.ak(s.d)
a.a.bh()},
cs(a,b,c){var s,r
if(b==="value"){s=J.B(c)
if(A.q(a.value)!==s)a.value=s
return!0}if(b==="checked"){r=J.ah(c)
a.checked=r.G(c,!0)
if(r.G(c,!0))a.setAttribute(b,"")
return!0}return!1},
ct(a,b,c){var s
if(b==="muted"){s=J.ah(c)
a.muted=s.G(c,!0)
if(s.G(c,!0))a.setAttribute(b,"")
return!0}if(b==="controls"){s=J.ah(c)
a.controls=s.G(c,!0)
if(s.G(c,!0))a.setAttribute(b,"")
return!0}if(b==="autoplay"){s=J.ah(c)
a.autoplay=s.G(c,!0)
if(s.G(c,!0))a.setAttribute(b,"")
return!0}if(b==="loop"){s=J.ah(c)
a.loop=s.G(c,!0)
if(s.G(c,!0))a.setAttribute(b,"")
return!0}if(b==="playsinline"){s=J.ah(c)
a.playsInline=s.G(c,!0)
if(s.G(c,!0))a.setAttribute(b,"")
return!0}return!1},
cW(a){var s,r,q,p
if(B.c.K(a).length===0)return
s="flint-style-"+B.c.gF(a)
r=this.e
if(r.C(0,s))return
r.B(0,s)
r=v.G
q=A.T(A.d(r.document).querySelector("head"))
if(q==null)return
p=A.d(A.d(r.document).createElement("style"))
p.setAttribute("data-flint-style-id",s)
p.textContent=a
A.d(q.appendChild(p))},
cv(a,b){var s,r
if(typeof b=="string"){a.setAttribute("style",b)
return}if(t.G.b(b)){s=b.gJ().bg(0,new A.en())
r=s.$ti
a.setAttribute("style",new A.a2(s,r.h("c(1)").a(new A.eo()),r.h("a2<1,c>")).E(0,"; "))}},
cP(a,b,c){var s,r,q,p=$.hA()
A.hG(a)
s=p.a
r=s.get(a)
if(r==null){r=A.a4(t.N,t.Z)
p.$ti.h("1?").a(r)
s.set(a,r)}q=r.A(b)
r.i(0,b,c)
if(!q)a.addEventListener(b,A.h3(new A.eq(a,b)))},
bC(a){var s
if(a instanceof A.y)return a
if(a instanceof A.U)return new A.b3(a)
s=a==null?null:J.B(a)
return new A.aM(s==null?"":s)}}
A.ev.prototype={
$0(){var s=this.a
s.f=!1
s.cS()},
$S:0}
A.ep.prototype={
$0(){return this.a.d1(this.b)},
$S:0}
A.eu.prototype={
$0(){var s=this.b
s.e=!1
this.a.bI(s)
if(s.f)s.a.a8()},
$S:0}
A.er.prototype={
$1(a){this.a.a5(t.w.a(a))
return!1},
$S:13}
A.es.prototype={
$1(a){this.a.a5(t.w.a(a))
return!1},
$S:13}
A.em.prototype={
$2(a,b){A.q(a)
if(b==null||J.W(b,!1))return
this.a.br(this.b,a,b)},
$S:15}
A.et.prototype={
$0(){return this.a.c9(this.b)},
$S:0}
A.en.prototype={
$1(a){return t.d.a(a).b!=null},
$S:2}
A.eo.prototype={
$1(a){t.d.a(a)
return a.a+": "+A.z(a.b)},
$S:5}
A.eq.prototype={
$1(a){var s,r,q
A.d(a)
s=$.hA()
r=this.a
A.hG(r)
r=s.a.get(r)
q=r==null?null:J.jS(r,this.b)
if(q!=null)if(t.M.b(q))q.$0()
else q.$1(a)},
$S:8}
A.cm.prototype={
sdd(a){this.d=t.A.a(a)}}
A.dL.prototype={
c9(a){var s,r,q=this,p=q.cK(a)
if(p==null)return!1
s=A.q(p.tagName).toLowerCase()
if(s==="input"){r=q.b
if(A.q(p.value)!==r)p.value=r
p.focus()
q.bK(p)
return!0}if(s==="textarea"){r=q.b
if(A.q(p.value)!==r)p.value=r
p.focus()
q.bK(p)
return!0}return!1},
cK(a){var s,r,q,p,o,n=this,m=n.cL(a)
if(m!=null)return m
s=n.c
if(s!=null){r=A.T(A.d(v.G.document).getElementById(s))
if(r!=null&&A.e_(a.contains(r))&&n.by(r))return r}q=A.d(a.querySelectorAll(n.a))
for(s=t.m,p=0;p<A.L(q.length);++p){o=A.T(q.item(p))
if(s.b(o)&&n.by(o))return o}return null},
cL(a){var s,r,q,p,o,n,m=null,l=this.f
if(l==null||l.length===0)return m
for(s=l.length,r=a,q=0;q<l.length;l.length===s||(0,A.hz)(l),++q,r=n){p=l[q]
o=A.d(r.childNodes)
if(p<0||p>=A.L(o.length))return m
n=A.T(o.item(p))
if(n==null)return m}s=this.bz(r,!0)
if(s)return r
return m},
bz(a,b){var s,r,q,p=this,o=A.q(a.tagName).toLowerCase()
if(o!==p.a)return!1
if(o==="input"){s=p.e
if(s!=null&&A.q(a.type)!==s)return!1
s=p.d
r=s==null
if(!r&&A.q(a.name)===s)return!0
s=p.c
q=s==null
if(!q&&A.q(a.id)===s)return!0
return b&&r&&q}if(o==="textarea"){s=p.d
r=s==null
if(!r&&A.q(a.name)===s)return!0
s=p.c
q=s==null
if(!q&&A.q(a.id)===s)return!0
return b&&r&&q}return!1},
by(a){return this.bz(a,!1)},
bK(a){var s,r,q=this.r,p=this.w
if(q==null||p==null)return
try{s=A.q(a.tagName).toLowerCase()
if(J.W(s,"input"))a.setSelectionRange(q,p)
else if(J.W(s,"textarea"))a.setSelectionRange(q,p)}catch(r){}}}
A.U.prototype={
gaF(){return!1},
N(a){var s
t.M.a(a).$0()
s=this.b
if(s!=null)s.$0()},
b8(){if(this.c)return
this.c=!0},
Z(){},
a8(){},
ae(a){},
bh(){},
b0(a){this.b=t.M.a(a)}}
A.Y.prototype={
ga1(){if(!this.f)this.f=!0
return this.e},
gaF(){return!0},
b0(a){this.ck(t.M.a(a))
this.ga1()},
b8(){this.ga1()
this.cl()},
S(){this.ga1()
throw A.k(A.hT(A.bI(this).j(0)+" must override either build() or createState()."))},
Z(){this.ga1()},
a8(){this.ga1()},
bh(){},
ae(a){this.d=A.p(this).h("Y<Y.0>").a(a).d}}
A.hs.prototype={
$1(a){return B.c.K(A.q(a)).length!==0},
$S:4}
A.ho.prototype={
$1(a){A.ar(a)
return a!=null&&B.c.K(a).length!==0},
$S:18}
A.hp.prototype={
$1(a){A.ar(a)
a.toString
return B.c.K(a)},
$S:19}
A.hx.prototype={
$1(a){t.d.a(a)
return a.b!=null&&a.a!=="_cssText"},
$S:2}
A.hy.prototype={
$1(a){t.d.a(a)
return a.a+": "+A.z(a.b)},
$S:5}
A.h5.prototype={
$1(a){t.dv.a(a)
return a.a+":"+A.hw(a.b.U())},
$S:40}
A.h6.prototype={
$1(a){t.ce.a(a)
return a.a.c+":"+A.hw(a.b.U())},
$S:21}
A.h7.prototype={
$1(a){t.ah.a(a)
return a.a.b+":"+A.hw(a.b.U())},
$S:22}
A.h8.prototype={
$1(a){t.d.a(a)
return a.b!=null&&a.a!=="_cssText"},
$S:2}
A.h9.prototype={
$1(a){t.d.a(a)
return a.a+": "+A.z(a.b)+" !important"},
$S:5}
A.y.prototype={}
A.aM.prototype={}
A.b4.prototype={}
A.ai.prototype={}
A.b3.prototype={}
A.bR.prototype={}
A.cV.prototype={}
A.hf.prototype={
$2(a,b){var s=0,r=A.jd(t.H),q,p=this,o,n,m,l,k,j
var $async$$2=A.ji(function(c,d){if(c===1)return A.j2(d,r)
for(;;)switch(s){case 0:j=new A.cV()
for(o=p.c,n=0;!1;++n)o[n].$1(j)
o=p.a
m=o.a
m=m==null?null:m.dT(a.a,m.gdQ())
if(m==null){m=p.d.k(0,a.a)
l=m}else l=m
s=l==null?3:4
break
case 3:m=new A.V($.P,t.fl)
m.a=8
s=5
return A.i_(m,$async$$2)
case 5:l=d
case 4:if(b!==o.b){s=1
break}if(l==null)throw A.k(A.aU('Flint page "'+a.a+'" was not registered.'))
k=l.$1(a.b)
if(k==null)k=p.f.$1(a.a)
o=p.r
o.b=o.bC(k)
o.d2()
case 1:return A.j3(q,r)}})
return A.j4($async$$2,r)},
$S:23}
A.he.prototype={
$0(){var s=0,r=A.jd(t.H),q,p=2,o=[],n=this,m,l,k,j,i,h
var $async$$0=A.ji(function(a,b){if(a===1){o.push(b)
s=p}for(;;)switch(s){case 0:j=n.a
i=++j.b
p=4
s=7
return A.i_(A.ld(n.b),$async$$0)
case 7:m=b
if(!J.W(i,j.b)){s=1
break}n.c.setAttribute("data-flint-page",B.B.dg(m.a,null))
if(m.b!=null&&m.b.length!==0){j=A.d(v.G.document)
l=m.b
l.toString
j.title=l}s=8
return A.i_(n.d.$2(A.ir(m.a),i),$async$$0)
case 8:p=2
s=6
break
case 4:p=3
h=o.pop()
j=v.G
A.d(A.d(j.window).location).assign(A.q(A.d(A.d(j.window).location).pathname)+A.q(A.d(A.d(j.window).location).search))
s=6
break
case 3:s=2
break
case 6:case 1:return A.j3(q,r)
case 2:return A.j2(o.at(-1),r)}})
return A.j4($async$$0,r)},
$S:24}
A.hc.prototype={
$1(a){A.d(a)
this.a.$0()},
$S:8}
A.hd.prototype={
$1(a){A.d(a)
this.a.$0()},
$S:8}
A.fY.prototype={
$2(a,b){return new A.t(J.B(a),b,t.t)},
$S:10}
A.h1.prototype={
$1(a){var s,r,q,p,o,n,m,l=this,k=l.a
if(A.L(k.status)<200||A.L(k.status)>=300){l.b.b3(new A.b9("HTTP "+A.L(k.status)))
return}try{r=A.q(k.responseText)
q=A.d(A.d(v.G.document).createElement("div"))
q.innerHTML=r
p=A.T(q.querySelector(l.c))
if(p==null)p=A.T(q.querySelector("[data-flint-page]"))
o=p==null?null:A.ar(p.getAttribute("data-flint-page"))
if(o==null||B.c.K(o).length===0)A.bo(A.aU("Missing data-flint-page payload in fetched page."))
n=B.B.b6(o,null)
if(!t.P.b(n))A.bo(A.aU("Invalid fetched Flint page payload."))
l.b.b2(new A.cp(n,A.lV(r)))}catch(m){s=A.aK(m)
l.b.b3(s)}},
$S:7}
A.h2.prototype={
$1(a){this.a.b3(new A.b9("Navigation request failed."))},
$S:7}
A.cp.prototype={}
A.dw.prototype={
dD(a){this.$ti.h("~(1)").a(a)
this.b.B(0,a)
return new A.fh(this,a)},
c8(){var s,r,q
for(s=A.iB(this.b,!0,this.$ti.h("~(1)")),r=s.length,q=0;q<r;++q)s[q].$1(this.a)}}
A.fh.prototype={
$0(){return this.a.b.V(0,this.b)},
$S:0}
A.by.prototype={
gaF(){return!0},
S(){var s=this.y.a
return this.z.$1(s)},
Z(){this.bt()},
a8(){this.bt()},
ae(a){var s=this.$ti
s.a(a)
this.y=a.y
this.z=s.h("o?(1)").a(a.z)},
bh(){var s=this.as
if(s!=null)s.$0()
this.Q=this.as=null},
bt(){var s,r=this
if(r.Q===r.y)return
s=r.as
if(s!=null)s.$0()
s=r.y
r.Q=s
r.as=s.dD(new A.fg(r))}}
A.fg.prototype={
$1(a){var s=this.a
s.$ti.c.a(a)
s.N(new A.ff())},
$S(){return this.a.$ti.h("~(1)")}}
A.ff.prototype={
$0(){},
$S:0}
A.bK.prototype={
dF(a){var s=A.ar(A.d(A.d(v.G.window).localStorage).getItem(a))
if(s==null||s.length===0)return null
return B.B.b6(s,null)},
bf(a){var s=this.dF(a)
if(t.P.b(s))return s
if(t.I.b(s))return s.bd(0,new A.ea(),t.N,t.z)
return B.ah}}
A.ea.prototype={
$2(a,b){return new A.t(J.B(a),b,t.t)},
$S:10}
A.dc.prototype={}
A.dK.prototype={}
A.h.prototype={
j(a){return this.a}}
A.l.prototype={
U(){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7,c8,c9,d0,d1,d2,d3,d4,d5,d6,d7,d8,d9,e0,e1,e2,e3,e4,e5=this,e6=null,e7=e5.a
e7=e7==null?e6:e7.p()
s=e5.b
s=s==null?e6:s.p()
r=A.i(e5.c,!1)
q=A.i(e5.d,!1)
p=A.i(e5.e,!1)
o=A.i(e5.f,!1)
n=A.i(e5.r,!1)
m=A.i(e5.w,!1)
l=e5.x
l=l==null?e6:l.c
k=A.i(e5.y,!1)
j=e5.z==null?e6:"center"
i=A.i(e5.Q,!0)
h=e5.as
h=h==null?e6:h.c
g=A.i(e5.at,!0)
f=e5.ax
f=f==null?e6:f.c
e=A.i(e5.ay,!0)
d=A.i(e5.ch,!0)
c=A.i(e5.CW,!0)
b=A.i(e5.cx,!1)
a=A.i(e5.cy,!0)
a0=A.i(e5.db,!0)
a1=e5.dx
a1=a1==null?e6:a1.c
a2=A.i(e5.dy,!1)
a3=A.i(e5.fr,!1)
a4=A.i(e5.fx,!1)
a5=A.i(e5.fy,!1)
a6=A.i(e5.id,!0)
a7=A.i(e5.k1,!0)
a8=A.i(e5.k2,!0)
a9=A.i(e5.k3,!0)
b0=A.i(e5.k4,!0)
b1=e5.ok
b2=A.i(b1,!0)
b3=A.lN(b1)
b1=A.lD(b1)
b4=A.i(e5.p1,!0)
b5=A.i(e5.p2,!0)
b6=A.i(e5.p3,!0)
b7=A.i(e5.p4,!0)
b8=A.i(e5.R8,!0)
b9=A.i(e5.RG,!0)
c0=A.i(e5.rx,!1)
c1=A.i(e5.ry,!0)
c2=A.i(e5.to,!0)
c3=A.i(e5.x1,!1)
c4=A.i(e5.x2,!1)
c5=A.i(e5.y1,!0)
c6=A.i(e5.y2,!0)
c7=A.i(e5.bU,!0)
c8=A.i(e5.bV,!0)
c9=A.i(e5.bW,!0)
d0=A.i(e5.bX,!0)
d1=A.i(e5.ao,!0)
d2=A.i(e5.bY,!0)
d3=A.i(e5.ap,!1)
d4=A.i(e5.c_,!0)
d5=A.i(e5.c0,!0)
d6=A.i(e5.aq,!1)
d7=e5.ar
if(d7!=null)d7=d7.p()
else d7=e6
d8=e5.b9
d8=d8==null?e6:d8.p()
if(d8==null)d8=e6
d9=e5.ba
d9=d9==null?e6:d9.p()
if(d9==null)d9=e6
e0=A.i(e5.bZ,!0)
e1=A.i(e5.bb,!0)
e2=e5.au
e2=e2 instanceof A.a5?e2.p():A.i(e2,!1)
e3=t.N
e4=t.X
e4=A.aR(A.lY(A.aE(["padding",e7,"margin",s,"width",r,"height",q,"min-width",p,"max-width",o,"min-height",n,"max-height",m,"display",l,"gap",k,"align-items",j,"justify-items",i,"justify-content",h,"flex",g,"flex-direction",f,"flex-wrap",e,"flex-grow",d,"flex-shrink",c,"flex-basis",b,"grid-template-columns",a,"grid-template-rows",a0,"position",a1,"top",a2,"right",a3,"bottom",a4,"left",a5,"z-index",e5.go,"overflow",a6,"overflow-x",a7,"overflow-y",a8,"box-sizing",a9,"scroll-behavior",b0,"scrollbar-display",b2,"scrollbar-width",b3,"-ms-overflow-style",b1,"aspect-ratio",b4,"object-fit",b5,"transform",b6,"backdrop-filter",b7,"mask-image",b8,"font-family",b9,"font-size",c0,"font-weight",c1,"line-height",c2,"letter-spacing",c3,"color",c4,"text-align",null,"text-transform",c5,"text-decoration",c6,"text-overflow",c7,"white-space",c8,"word-break",c9,"overflow-wrap",d0,"cursor",d1,"resize",d2,"background",d3,"background-clip",d4,"-webkit-background-clip",d5,"border-radius",d6,"border",d7,"border-top",d8,"border-right",null,"border-bottom",d9,"border-left",null,"border-collapse",e0,"outline",e1,"box-shadow",e2,"opacity",e5.av,"transition",A.i(e5.aw,!0),"animation",A.i(e5.c1,!0),"will-change",A.i(e5.c2,!0)],e3,e4)),e3,e4)
e3=e5.aE
if(e3!=null)e4.H(0,e3)
return e4},
gbT(){var s=this,r=A.a4(t.E,t.x),q=s.aa
if(q!=null)r.i(0,B.as,q)
q=s.ab
if(q!=null)r.i(0,B.at,q)
q=s.ac
if(q!=null)r.i(0,B.aq,q)
q=s.ad
if(q!=null)r.i(0,B.ar,q)
return r},
gbk(){var s=this,r=A.a4(t.N,t.x),q=s.a9
if(q!=null)r.i(0,":hover",q)
q=s.az
if(q!=null)r.i(0,":focus",q)
q=s.aA
if(q!=null)r.i(0,":focus-visible",q)
q=s.aB
if(q!=null)r.i(0,":active",q)
return r},
gca(){var s=A.a4(t.W,t.x),r=this.aC
if(r!=null)s.i(0,B.A,r)
r=this.aD
if(r!=null)s.i(0,B.p,r)
return s},
a_(d8){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7,c8,c9,d0,d1,d2,d3,d4,d5,d6,d7=this
if(d8==null)return d7
s=d8.a
if(s==null)s=d7.a
r=d8.b
if(r==null)r=d7.b
q=d8.c
if(q==null)q=d7.c
p=d8.d
if(p==null)p=d7.d
o=d8.e
if(o==null)o=d7.e
n=d8.f
if(n==null)n=d7.f
m=d8.r
if(m==null)m=d7.r
l=d8.w
if(l==null)l=d7.w
k=d8.x
if(k==null)k=d7.x
j=d8.y
if(j==null)j=d7.y
i=d8.z
if(i==null)i=d7.z
h=d8.as
if(h==null)h=d7.as
g=d8.ax
if(g==null)g=d7.ax
f=d8.ay
if(f==null)f=d7.ay
e=d8.dx
if(e==null)e=d7.dx
d=d8.dy
if(d==null)d=d7.dy
c=d8.fr
if(c==null)c=d7.fr
b=d8.fx
if(b==null)b=d7.fx
a=d8.fy
if(a==null)a=d7.fy
a0=d8.go
if(a0==null)a0=d7.go
a1=d8.id
if(a1==null)a1=d7.id
a2=d8.k3
if(a2==null)a2=d7.k3
a3=d8.k4
if(a3==null)a3=d7.k4
a4=d8.p2
if(a4==null)a4=d7.p2
a5=d8.p3
if(a5==null)a5=d7.p3
a6=d8.p4
if(a6==null)a6=d7.p4
a7=d8.RG
if(a7==null)a7=d7.RG
a8=d8.rx
if(a8==null)a8=d7.rx
a9=d8.ry
if(a9==null)a9=d7.ry
b0=d8.to
if(b0==null)b0=d7.to
b1=d8.x1
if(b1==null)b1=d7.x1
b2=d8.x2
if(b2==null)b2=d7.x2
b3=d8.y2
if(b3==null)b3=d7.y2
b4=d8.ao
if(b4==null)b4=d7.ao
b5=d8.ap
if(b5==null)b5=d7.ap
b6=d8.aq
if(b6==null)b6=d7.aq
b7=d8.ar
if(b7==null)b7=d7.ar
b8=d8.b9
if(b8==null)b8=d7.b9
b9=d8.ba
if(b9==null)b9=d7.ba
c0=d8.bb
if(c0==null)c0=d7.bb
c1=d8.au
if(c1==null)c1=d7.au
c2=d8.av
if(c2==null)c2=d7.av
c3=d8.aw
if(c3==null)c3=d7.aw
c4=d8.a9
if(c4!=null){c5=d7.a9
if(c5!=null)c4=c5.a_(c4)}else c4=d7.a9
c5=d8.az
if(c5==null)c5=d7.az
c6=d8.aA
if(c6==null)c6=d7.aA
c7=d8.aB
if(c7==null)c7=d7.aB
c8=d8.aC
if(c8==null)c8=d7.aC
c9=d8.aD
if(c9==null)c9=d7.aD
d0=d8.aa
if(d0==null)d0=d7.aa
d1=d8.ab
if(d1==null)d1=d7.ab
d2=d8.ac
if(d2==null)d2=d7.ac
d3=d8.ad
if(d3==null)d3=d7.ad
d4=d7.aE
d5=d4==null
if(d5&&d8.aE==null)d4=null
else{d6=t.N
d6=A.a4(d6,d6)
if(!d5)d6.H(0,d4)
d4=d8.aE
if(d4!=null)d6.H(0,d4)
d4=d6}return A.a(c7,i,d7.c1,d7.p1,a6,b5,d7.c_,b7,b9,d7.bZ,d7.dm,d7.dk,d7.dl,b8,b,a2,d7.dr,b2,b4,d4,c9,d7.dq,k,d7.dt,d7.at,d7.cx,g,d7.ch,d7.CW,f,c5,c6,a7,a8,a9,j,d7.dn,d7.cy,d7.db,p,c4,d7.du,h,d7.Q,a,b1,d2,c8,b0,r,d7.R8,l,n,d1,m,o,a4,c2,c0,a1,d7.bX,d7.k1,d7.k2,s,e,b6,d7.bY,c,a3,d7.ok,d7.ds,c1,d0,d7.xr,b3,d7.bU,d7.y1,d,a5,c3,d7.c0,d7.bV,q,d7.c2,d7.bW,d3,a0)}}
A.cZ.prototype={
j(a){return this.a}}
A.e7.prototype={
j(a){return this.a}}
A.d_.prototype={
j(a){return this.a}}
A.aa.prototype={
p(){var s=A.i(this.a,!1),r=this.b
if(r==null)return s
return s+" "+A.li(r)}}
A.ay.prototype={
R(){return"Breakpoint."+this.b}}
A.dF.prototype={
gb5(){var s,r,q,p,o,n=A.a4(t.N,t.X)
for(s=this.a.gJ(),s=s.gt(s);s.m();){r=s.gq()
q=r.a
q=B.c.K(A.cG(q,".","-"))
p=A.dt("[^a-zA-Z0-9_-]+",!0,!1)
q=A.cG(q,p,"-")
p=A.dt("^-+|-+$",!0,!1)
o=A.cG(q,p,"")
q=o.length===0?"style":o
n.i(0,"--"+q,r.b)}return n}}
A.aj.prototype={
R(){return"FlintThemeMode."+this.b}}
A.b.prototype={
p(){var s="var(--"+A.lI(A.cG(this.a,".","-")),r=this.b
if(r==null)return s+")"
return s+", "+A.i(r,!1)+")"},
j(a){return this.p()}}
A.cW.prototype={
gb_(){var s,r,q,p,o,n=this,m="surface",l="flint-color.surface",k="surfaceMuted",j="flint-color.surfaceMuted",i="surfaceBorder",h="flint-color.surfaceBorder",g="text",f="flint-color.text",e="muted",d="color.mutedText",c="color.navText",b="color.docsText",a="color.surfaceInverse",a0="color.textInverse",a1=t.N,a2=t.X,a3=A.a4(a1,a2)
for(s=n.b,r=s.gJ(),q=r.$ti,r=new A.a9(r.a(),q.h("a9<1>")),q=q.c;r.m();){p=r.b
if(p==null)p=q.a(p)
a3.i(0,"color."+p.a,p.b)}for(r=n.c.gJ(),q=r.$ti,r=new A.a9(r.a(),q.h("a9<1>")),q=q.c;r.m();){p=r.b
if(p==null)p=q.a(p)
a3.i(0,"space."+p.a,p.b)}for(r=n.d.gJ(),q=r.$ti,r=new A.a9(r.a(),q.h("a9<1>")),q=q.c;r.m();){p=r.b
if(p==null)p=q.a(p)
a3.i(0,"radius."+p.a,p.b)}for(r=n.e.gJ(),q=r.$ti,r=new A.a9(r.a(),q.h("a9<1>")),q=q.c;r.m();){p=r.b
if(p==null)p=q.a(p)
a3.i(0,"shadow."+p.a,p.b)}for(r=B.df.gJ(),q=r.$ti,r=new A.a9(r.a(),q.h("a9<1>")),q=q.c;r.m();){p=r.b
if(p==null)p=q.a(p)
a3.i(0,"font."+p.a,p.b)}a3.H(0,B.a)
o=A.a4(a1,a2)
if(s.A(m)&&!a3.A(l)){o.i(0,l,s.k(0,m))
o.i(0,"flint-color.panel",s.k(0,m))}if(s.A(k)&&!a3.A(j)){o.i(0,j,s.k(0,k))
o.i(0,"flint-color.panelMuted",s.k(0,k))}if(s.A(i)&&!a3.A(h)){o.i(0,h,s.k(0,i))
o.i(0,"flint-color.line",s.k(0,i))}if(s.A(g)&&!a3.A(f)){o.i(0,f,s.k(0,g))
o.i(0,"flint-color.ink",s.k(0,g))}if(s.A(e)){if(!a3.A(d))o.i(0,d,s.k(0,e))
if(!a3.A(c))o.i(0,c,s.k(0,e))}if(s.A(g)&&!a3.A(b))o.i(0,b,s.k(0,g))
if(s.A(g)&&!a3.A(a)){o.i(0,a,s.k(0,g))
o.i(0,"color.tooltipBackground",s.k(0,g))}if(s.A(m)&&!a3.A(a0)){o.i(0,a0,s.k(0,m))
o.i(0,"color.tooltipText",s.k(0,m))}a1=A.aR(a3,a1,a2)
a1.H(0,o)
return new A.dF(a1)}}
A.ex.prototype={}
A.a1.prototype={
gcj(){var s=this.a
if(typeof s=="number")return A.z(s)+"%"
return J.B(s)}}
A.aG.prototype={
gam(){var s=this.b,r=A.Z(s),q=r.h("O<1,c>"),p=new A.O(s,r.h("c(1)").a(new A.fl()),q).bm(0,q.h("J(ab.E)").a(new A.fm())).E(0,"\n")
if(p.length===0)return""
return"@keyframes "+this.a+" {\n"+p+"\n}"}}
A.fl.prototype={
$1(a){var s
t.fo.a(a)
s=A.ie(a.b.U())
if(s.length===0)return""
return"  "+a.gcj()+" { "+s+"; }"},
$S:27}
A.fm.prototype={
$1(a){return A.q(a).length!==0},
$S:4}
A.fa.prototype={
gam(){var s,r,q,p,o=this,n=o.b,m=o.c
if(m==null)n=null
else{s=m.c===B.p?m.b:m.a
n=s}s=A.m([],t.s)
if(n!=null)s.push(o.aL(":root",n.gb_().gb5()))
r=m!=null
if(r)s.push(o.aL(':root[data-theme="light"], [data-theme="light"]',m.a.gb_().gb5()))
if(r)s.push(o.aL(':root[data-theme="dark"], [data-theme="dark"]',m.b.gb_().gb5()))
m=o.r
if(m!=null)s.push(o.a3("*",m))
m=o.e
if(m!=null)s.push(o.a3("html",m))
m=o.f
if(m!=null)s.push(o.a3("body",m))
m=o.w
if(m!=null)s.push(o.a3("a",m))
for(m=B.dA.gJ(),r=m.$ti,m=new A.a9(m.a(),r.h("a9<1>")),r=r.c;m.m();){q=m.b
if(q==null)q=r.a(q)
s.push(o.a3(q.a,q.b))}for(m=o.y,r=m.length,p=0;p<m.length;m.length===r||(0,A.hz)(m),++p)s.push(m[p].gam())
return new A.ac(s,t.h.a(new A.fb()),t.B).E(0,"\n")},
a3(a,b){var s,r=b.U(),q=A.ie(t.G.a(r)),p=A.lM(a,r.k(0,"scrollbar-display"))
if(B.c.K(q).length===0)return p
s=A.m([a+" { "+q+"; }"],t.s)
if(p.length!==0)s.push(p)
return B.b.E(s,"\n")},
aL(a,b){var s=A.ie(t.G.a(b))
if(B.c.K(s).length===0)return""
return a+" { "+s+"; }"}}
A.fb.prototype={
$1(a){return B.c.K(A.q(a)).length!==0},
$S:4}
A.ht.prototype={
$1(a){var s
t.d.a(a)
if(a.b!=null){s=a.a
s=s!=="_cssText"&&s!=="scrollbar-display"}else s=!1
return s},
$S:2}
A.hu.prototype={
$1(a){var s
t.d.a(a)
s=a.a
return s+": "+A.i(a.b,B.ft.C(0,s))},
$S:5}
A.w.prototype={
p(){var s,r,q,p,o=this,n=o.a
n=A.i(n==null?0:n,!1)
s=o.b
s=A.i(s==null?0:s,!1)
r=o.c
r=A.i(r==null?0:r,!1)
q=o.d
p=A.m([n,s,r,A.i(q==null?0:q,!1)],t.s)
if(B.b.dj(p,new A.ej(p)))return B.b.gc3(p)
n=p[0]
s=p[2]
if(n===s&&p[1]===p[3])return n+" "+p[1]
r=p[1]
if(r===p[3])return n+" "+r+" "+s
return B.b.E(p," ")}}
A.ej.prototype={
$1(a){return A.q(a)===B.b.gc3(this.a)},
$S:4}
A.a8.prototype={
j(a){return this.a}}
A.ax.prototype={
p(){var s=this.c
if(s==="none")return"none"
return A.i(this.a,!1)+" "+s+" "+A.i(this.b,!1)},
j(a){return this.p()}}
A.a5.prototype={
p(){var s,r=this
if(r===B.fv)return"none"
s=A.m([],t.s)
s.push(A.i(0,!1))
s.push(A.i(r.b,!1))
s.push(A.i(r.c,!1))
s.push(A.i(r.d,!1))
s.push(A.i(r.e,!1))
return B.b.E(s," ")}}
A.al.prototype={
j(a){return this.a}}
A.fn.prototype={
$1(a){return t.dl.a(a).a},
$S:28}
A.fk.prototype={
j(a){return this.a}}
A.cX.prototype={
j(a){return this.a}}
A.e9.prototype={
j(a){return"border-box"}}
A.fc.prototype={
j(a){return"smooth"}}
A.ei.prototype={
j(a){return this.a}}
A.f8.prototype={
j(a){return"auto"}}
A.fp.prototype={
j(a){return"none"}}
A.ek.prototype={
j(a){return"wrap"}}
A.fq.prototype={
j(a){return this.a}}
A.au.prototype={
j(a){return this.a}}
A.fo.prototype={
$1(a){return t.bc.a(a).a},
$S:29}
A.hO.prototype={
j(a){return this.a}}
A.b1.prototype={
R(){return"Display."+this.b}}
A.cU.prototype={
R(){return"FlexDirection."+this.b}}
A.e4.prototype={
R(){return"AlignItems."+this.b}}
A.c_.prototype={
R(){return"JustifyContent."+this.b}}
A.c9.prototype={
R(){return"Position."+this.b}}
A.br.prototype={}
A.bu.prototype={
ae(a){var s=this
t.gB.a(a)
s.y=a.y
s.z=a.z
s.Q=a.Q
s.as=a.as
s.at=a.at
s.sbe(a.ax)
s.ay=!0},
Z(){this.bR()},
a8(){this.bR()},
bR(){var s=A.d(v.G.document),r=this.z,q=A.T(s.getElementById(r))
if(q==null)return
q.innerHTML=this.y},
S(){var s=this,r=A.aR(s.ax,t.N,t.X),q=s.z
r.i(0,"id",q)
return new A.v("div",A.r(r,s.as,s.at,B.a,B.a),A.u(null,B.e))},
sbe(a){this.ax=t.G.a(a)}}
A.fe.prototype={}
A.aB.prototype={}
A.X.prototype={}
A.d1.prototype={}
A.eD.prototype={
$1(a){return new A.ai("path",t.fd.a(a).b,B.ae)},
$S:30}
A.v.prototype={}
A.d2.prototype={}
A.db.prototype={}
A.du.prototype={}
A.dG.prototype={
R(){return"Tone."+this.b}}
A.eg.prototype={
R(){return"ComponentSize."+this.b}}
A.bL.prototype={
R(){return"ButtonVariant."+this.b}}
A.ew.prototype={
d6(){var s=this.c
if(this.b==null||s==null||s.length===0)return null
return A.lU(A.ar(A.d(A.d(v.G.window).localStorage).getItem(s)))},
d7(){var s,r
try{s=A.e_(A.d(A.d(v.G.window).matchMedia("(prefers-color-scheme: dark)")).matches)?B.p:B.A
return s}catch(r){return null}},
bq(a){var s,r=A.T(A.d(v.G.document).documentElement)
if(r!=null)r.setAttribute("data-theme",a.c)
s=this.d
if(s!=null)s.setAttribute("data-theme",a.c)}}
A.cH.prototype={
S(){var s,r,q,p,o,n,m,l=null,k="color.muted",j=[]
for(s=this.y,r=l,q=0;q<20;++q){p=B.cU[q]
o=p.a
n=p.c
if(n!==r){j.push(new A.ai("p",A.r(B.a,l,new A.l(B.a6,B.bE,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,10,700,l,l,new A.b(k,l),l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l),B.a,B.a),A.u(n,B.e)))
r=n}m=o===s?new A.l(new A.w(8,12,8,12),l,l,l,l,l,l,l,B.j,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,13,600,l,l,new A.b("color.primary",l),l,l,l,l,l,l,l,l,l,new A.h("rgba(5, 150, 105, 0.08)"),8,l,new A.ax(1,new A.h("rgba(5, 150, 105, 0.2)"),"solid"),l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,B.a5,l,l,l,l,l):new A.l(B.y,l,l,l,l,l,l,l,B.j,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,13,l,l,l,new A.b(k,l),l,l,l,l,l,l,l,l,l,l,8,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l)
j.push(A.aD(p.b,B.e,m,"/fullstack/api/"+o,l))}s=A.a(l,l,l,l,l,new A.b("color.panel",l),l,A.aA(new A.b("color.line",l),"solid",1),l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,2,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,0,l,l,l,l,l,l,l,B.a7,l,12,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,new A.a8("100%"),l,l,l,l)
p=A.a(l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,B.i,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l)
return new A.v("div",A.r(B.a,l,s.a_(p),B.a,B.a),A.u(l,j))}}
A.d0.prototype={
S(){var s,r=null,q=A.a(r,r,r,r,r,new A.b("color.panel",r),r,A.aA(new A.b("color.line",r),"solid",1),r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,2,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,0,r,r,r,r,r,r,r,B.a7,r,12,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,new A.a8("100%"),r,r,r,r),p=A.a(r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,B.i,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r)
q=q.a_(p)
p=[]
for(s=0;s<10;++s)p.push(this.d5(B.cI[s]))
return new A.v("div",A.r(B.a,r,q,B.a,B.a),A.u(r,p))},
d5(a1){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=this,d=null,c="/fullstack/guides/",b="color.primary",a="rgba(5, 150, 105, 0.08)",a0="color.muted"
t.g4.a(a1)
s=a1.a
r=a1.b
q=a1.c
if(q==null){p=s===e.y?A.a(d,d,d,d,d,new A.h(a),d,A.aA(new A.h("rgba(5, 150, 105, 0.2)"),"solid",1),d,d,d,d,d,d,d,d,d,new A.b(b,d),d,d,B.a5,d,B.j,d,d,d,d,d,d,d,d,d,d,13,600,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,new A.w(8,12,8,12),d,8,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d):A.a(d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,new A.b(a0,d),d,d,d,d,B.j,d,d,d,d,d,d,d,d,d,d,13,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,B.y,d,8,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d)
return A.aD(r,B.e,p,c+s,d)}o=e.Q.k(0,s)===!0
p=J.e1(q)
n=p.al(q,new A.eB(e))
m=A.a(d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,B.i,d,d,d,d,d,d,d,d,d,d,d,d,2,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d)
l=n?600:500
k=n?new A.b(b,d):new A.b(a0,d)
l=A.a(d,B.d,d,d,d,new A.h("rgba(0, 0, 0, 0)"),d,B.an,d,d,d,d,d,d,d,d,d,k,d,d,d,d,B.f,d,d,d,d,d,d,d,d,d,d,13,l,6,d,d,d,d,d,d,B.cF,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,B.y,d,8,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,new A.a8("100%"),d,d,d,d)
k=A.S(r,A.a(d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,B.j,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d))
l=[A.aZ(d,[k,A.aO(B.ci,n?new A.b(b,d):new A.b(a0,d),14)],l,new A.eC(e,o,s),B.a,B.t,B.au)]
if(o){k=A.a(d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,B.i,d,d,d,d,d,d,d,d,d,d,d,d,1,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,new A.w(d,d,d,12),d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d)
j=[]
for(p=p.gt(q),i=e.y;p.m();){h=p.gq()
g=h.a
f=g===i?new A.l(new A.w(6,12,6,12),d,d,d,d,d,d,d,B.j,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,12,600,d,d,new A.b(b,d),d,d,d,d,d,d,d,d,d,new A.h(a),6,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,B.bq,d,d,d,d,d):new A.l(B.bP,d,d,d,d,d,d,d,B.j,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,12,d,d,d,new A.b(a0,d),d,d,d,d,d,d,d,d,d,d,6,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d)
j.push(A.aD(h.b,B.e,f,c+g,d))}l.push(new A.v("div",A.r(B.a,d,k,B.a,B.a),A.u(d,j)))}return new A.v("div",A.r(B.a,d,m,B.a,B.a),A.u(d,l))}}
A.eB.prototype={
$1(a){return t.fz.a(a).a===this.a.y},
$S:31}
A.eC.prototype={
$1(a){var s
A.ag(a)
s=this.a
return s.N(new A.eA(s,this.b,this.c))},
$S:1}
A.eA.prototype={
$0(){var s=!this.b
this.a.Q.i(0,this.c,s)
return s},
$S:0}
A.bs.prototype={
gah(){var s,r,q=this.d.k(0,"entries")
if(t.b.b(q)){s=J.jZ(q,t.I)
r=s.$ti
r=A.dd(s,r.h("R<c,@>(e.E)").a(new A.ed()),r.h("e.E"),t.P)
s=A.b8(r,A.p(r).h("e.E"))
return s}return B.cZ},
S(){var s,r,q,p,o,n,m,l,k,j,i,h,g=this,f=null
if(g.gah().length===0)s='<style>\n  #changelog-root, #changelog-root * { box-sizing: border-box; }\n  #changelog-root { width: 100%; max-width: 100%; overflow-x: hidden; }\n  .changelog-shell { width: 100%; max-width: 1152px; padding: 48px 16px; color: #e2e8f0; margin: 0 auto; overflow: hidden; }\n  .changelog-hero { padding: 40px; border-radius: 24px; border: 1px solid rgba(52, 211, 153, 0.3); background: rgba(15, 23, 42, 0.7); }\n  .changelog-card { margin-top: 24px; padding: 24px; border-radius: 16px; border: 1px solid rgba(30, 41, 59, 1); background: rgba(15, 23, 42, 0.6); }\n  .changelog-card.latest { border-color: rgba(52, 211, 153, 0.35); background: rgba(52, 211, 153, 0.06); }\n  .changelog-card.pending { border-color: rgba(56, 189, 248, 0.35); background: rgba(56, 189, 248, 0.06); }\n  .cl-md h2, .cl-md h3, .cl-md h4 { color: #fff; margin: 16px 0 8px; }\n  .cl-md p { color: #94a3b8; line-height: 1.7; margin: 0 0 12px; }\n  .cl-md ul { list-style: disc; padding-left: 20px; color: #cbd5e1; line-height: 1.7; }\n  .cl-md li { margin-bottom: 6px; }\n  .cl-md code { background: rgba(30, 41, 59, 0.8); color: #38bdf8; padding: 2px 6px; border-radius: 4px; font-size: 13px; }\n  .cl-md pre { background: rgba(15, 23, 42, 0.8); border: 1px solid rgba(30, 41, 59, 0.8); padding: 16px; border-radius: 12px; overflow-x: auto; max-width: 100%; }\n  @media (max-width: 640px) {\n    .changelog-shell { padding: 34px 16px !important; }\n    .changelog-hero { padding: 24px !important; border-radius: 18px !important; }\n  }\n</style>\n<div class="changelog-shell">\n  <div class="changelog-hero">\n    <div style="display:flex;flex-wrap:wrap;align-items:center;gap:12px;margin-bottom:18px;">\n      <span style="padding:4px 12px;border-radius:9999px;border:1px solid rgba(52,211,153,0.32);background:rgba(52,211,153,0.1);font-size:11px;font-weight:700;color:#34d399;">Release Notes</span>\n      <span style="padding:4px 12px;border-radius:9999px;border:1px solid rgba(52,211,153,0.32);background:rgba(52,211,153,0.1);font-size:11px;font-weight:700;color:#34d399;">Changelog</span>\n    </div>\n    <h1 style="font-size:38px;font-weight:700;line-height:1.12;color:#fff;margin:0 0 12px;">Flint Dart Changelog</h1>\n    <p style="font-size:15px;line-height:1.7;color:#94a3b8;margin:0;max-width:720px;">A version-by-version history of features, fixes, and behavior changes across the Flint ecosystem.</p>\n  </div>\n\n  <div style="margin-top:28px;padding:24px;border-radius:14px;border:1px solid rgba(30,41,59,1);background:rgba(15,23,42,0.6);">\n    <p style="color:#94a3b8;margin:0;">No changelog entries are available yet.</p>\n  </div>\n\n'
else{r=B.b.dA(g.gah(),new A.ee())
for(q=0,s='<style>\n  #changelog-root, #changelog-root * { box-sizing: border-box; }\n  #changelog-root { width: 100%; max-width: 100%; overflow-x: hidden; }\n  .changelog-shell { width: 100%; max-width: 1152px; padding: 48px 16px; color: #e2e8f0; margin: 0 auto; overflow: hidden; }\n  .changelog-hero { padding: 40px; border-radius: 24px; border: 1px solid rgba(52, 211, 153, 0.3); background: rgba(15, 23, 42, 0.7); }\n  .changelog-card { margin-top: 24px; padding: 24px; border-radius: 16px; border: 1px solid rgba(30, 41, 59, 1); background: rgba(15, 23, 42, 0.6); }\n  .changelog-card.latest { border-color: rgba(52, 211, 153, 0.35); background: rgba(52, 211, 153, 0.06); }\n  .changelog-card.pending { border-color: rgba(56, 189, 248, 0.35); background: rgba(56, 189, 248, 0.06); }\n  .cl-md h2, .cl-md h3, .cl-md h4 { color: #fff; margin: 16px 0 8px; }\n  .cl-md p { color: #94a3b8; line-height: 1.7; margin: 0 0 12px; }\n  .cl-md ul { list-style: disc; padding-left: 20px; color: #cbd5e1; line-height: 1.7; }\n  .cl-md li { margin-bottom: 6px; }\n  .cl-md code { background: rgba(30, 41, 59, 0.8); color: #38bdf8; padding: 2px 6px; border-radius: 4px; font-size: 13px; }\n  .cl-md pre { background: rgba(15, 23, 42, 0.8); border: 1px solid rgba(30, 41, 59, 0.8); padding: 16px; border-radius: 12px; overflow-x: auto; max-width: 100%; }\n  @media (max-width: 640px) {\n    .changelog-shell { padding: 34px 16px !important; }\n    .changelog-hero { padding: 24px !important; border-radius: 18px !important; }\n  }\n</style>\n<div class="changelog-shell">\n  <div class="changelog-hero">\n    <div style="display:flex;flex-wrap:wrap;align-items:center;gap:12px;margin-bottom:18px;">\n      <span style="padding:4px 12px;border-radius:9999px;border:1px solid rgba(52,211,153,0.32);background:rgba(52,211,153,0.1);font-size:11px;font-weight:700;color:#34d399;">Release Notes</span>\n      <span style="padding:4px 12px;border-radius:9999px;border:1px solid rgba(52,211,153,0.32);background:rgba(52,211,153,0.1);font-size:11px;font-weight:700;color:#34d399;">Changelog</span>\n    </div>\n    <h1 style="font-size:38px;font-weight:700;line-height:1.12;color:#fff;margin:0 0 12px;">Flint Dart Changelog</h1>\n    <p style="font-size:15px;line-height:1.7;color:#94a3b8;margin:0;max-width:720px;">A version-by-version history of features, fixes, and behavior changes across the Flint ecosystem.</p>\n  </div>\n\n';q<g.gah().length;++q,s=h){p=g.gah()
if(!(q<p.length))return A.F(p,q)
o=p[q]
p=o.k(0,"version")
n=p==null?f:J.B(p)
if(n==null)n=""
m=n==="Unreleased"
l=q===r
p=o.k(0,"contentHtml")
k=p==null?f:J.B(p)
if(k==null)k=""
if(m)p="pending"
else p=l?"latest":""
j=m?n:"v"+n
i=m?'<span style="padding:3px 10px;border-radius:9999px;border:1px solid rgba(56,189,248,0.4);background:rgba(56,189,248,0.1);font-size:10px;font-weight:700;color:#38bdf8;">Pending</span>':""
h=l?'<span style="padding:3px 10px;border-radius:9999px;border:1px solid rgba(52,211,153,0.4);background:rgba(52,211,153,0.1);font-size:10px;font-weight:700;color:#34d399;">Latest</span>':""
h=s+('  <div class="changelog-card '+p+'">\n    <div style="display:flex;flex-wrap:wrap;align-items:center;gap:12px;margin-bottom:14px;">\n      <h2 style="font-size:21px;font-weight:700;color:#fff;margin:0;">'+j+"</h2>\n      "+i+"\n      "+h+'\n    </div>\n    <div class="cl-md">\n      '+k+"\n    </div>\n  </div>\n\n")}}s+="</div>\n"
return new A.cf(g.d,new A.bu(s.charCodeAt(0)==0?s:s,"changelog-root",B.dD,f),f)}}
A.ed.prototype={
$1(a){return t.I.a(a).b1(0,t.N,t.z)},
$S:33}
A.ee.prototype={
$1(a){var s=t.P.a(a).k(0,"version")
return(s==null?null:J.B(s))!=="Unreleased"},
$S:34}
A.cT.prototype={
gaZ(){var s=this.d.k(0,"flashSuccess")
s=s==null?null:J.B(s)
return s==null?"":s},
gaN(){var s=this.d.k(0,"flashError")
s=s==null?null:J.B(s)
return s==null?"":s},
S(){var s,r,q,p,o=this,n=null
if(o.gaZ().length===0&&o.gaN().length===0)return A.hj("span",[],A.a4(t.N,t.X))
s=$.jP()
r=[]
if(o.gaZ().length!==0){q=$.jO()
p=A.hS(o.gaZ(),$.ij())
r.push(new A.v("div",A.r(B.a,n,q,B.a,B.a),A.u(n,[p])))}if(o.gaN().length!==0){q=$.jL()
p=A.hS(o.gaN(),$.ij())
r.push(new A.v("div",A.r(B.a,n,q,B.a,B.a),A.u(n,[p])))}return new A.v("div",A.r(B.a,n,s,B.a,B.a),A.u(n,r))}}
A.cY.prototype={
S(){var s,r,q=null,p="div",o="100%",n="color.line",m="color.muted",l=A.a(q,q,q,q,q,new A.b("color.panel",q),q,q,q,q,q,q,q,A.aA(new A.b(n,q),"solid",1),q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,B.bN,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,new A.a8(o),q,q,q,q),k=A.a(q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,B.f,q,q,q,B.L,q,q,q,q,q,q,q,q,36,q,q,q,q,q,q,q,q,q,q,q,q,q,B.bS,q,q,1152,q,q,q,q,q,q,q,q,q,q,B.bW,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,new A.a8(o),q,q,q,q),j=A.a(q,B.d,q,q,q,new A.h("rgba(16, 185, 129, 0.12)"),q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,B.f,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,38,q,q,B.r,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,8,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,38,q,q,q,q),i=A.jl(26)
j=A.r(B.a,q,j,B.a,B.a)
i=A.u(q,[i])
s=A.S("Flint Dart",A.a(q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,new A.b("color.text",q),q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,16,900,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q))
r=A.S("Full-Stack Dart Framework & Ecosystem",A.a(q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,new A.b(m,q),q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,11,700,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q))
r=A.ap([new A.v(p,j,i),new A.v(p,A.r(B.a,q,B.bC,B.a,B.a),A.u(q,[s,r]))],B.bj)
s=A.hS("Build production backends, reactive Web UI, typed Dart/Flutter clients, AI agents, and native MCP servers in one unified Dart stack.",A.a(q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,new A.b(m,q),q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,13,q,q,q,q,q,q,q,q,q,q,q,q,q,q,1.6,B.m,q,q,380,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q))
i=t.L
i=A.ap([new A.v(p,A.r(B.a,q,B.bB,B.a,B.a),A.u(q,[r,s])),this.aT("Flint Packages",A.m([B.e1,B.ee,B.dX,B.e0,B.eh,B.el,B.eE],i)),this.aT("Updates & Resources",A.m([B.e3,B.ed,B.eW,B.ev,B.eP],i)),this.aT("Community",A.m([B.et,B.eU,B.ek,B.e9,B.em],i))],B.br)
s=A.a(q,B.d,q,q,q,q,q,q,q,q,q,q,q,A.aA(new A.b(n,q),"solid",1),q,q,q,q,q,q,q,q,B.f,q,q,q,q,q,q,B.H,q,q,q,q,q,14,q,q,q,q,q,q,B.w,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,B.bM,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,new A.a8(o),q,q,q,q)
r=A.S("Copyright 2026 Flint Dart. Maintained by Eulogia Technologies.",A.a(q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,new A.b(m,q),q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,12,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q))
j=A.ap([A.S("v1.6.8",A.a(q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,new A.b(m,q),q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,12,600,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q)),A.S("\u2022",A.a(q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,new A.b(m,q),q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,10,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q)),A.S("MIT License",A.a(q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,new A.b(m,q),q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,12,600,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q)),A.S("\u2022",A.a(q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,new A.b(m,q),q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,10,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q)),A.S("Built with Dart",A.a(q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,new A.b(m,q),q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,12,600,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q))],B.bo)
s=A.r(B.a,q,s,B.a,B.a)
j=A.u(q,[r,j])
k=A.r(B.a,q,k,B.a,B.a)
j=A.u(q,[i,new A.v(p,s,j)])
return new A.v(p,A.r(B.a,q,l,B.a,B.a),A.u(q,[new A.v(p,k,j)]))},
aT(a,b){var s,r,q,p,o=null
t.gk.a(b)
s=[A.S(a,A.a(o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,new A.b("color.text",o),o,o,o,o,B.j,o,o,o,o,o,o,o,o,o,o,12,800,o,o,o,o,o,o,o,o,o,o,o,o,o,o,B.v,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o))]
for(r=b.length,q=0;q<b.length;b.length===r||(0,A.hz)(b),++q){p=b[q]
s.push(A.aD(p.b,B.e,new A.l(o,o,o,o,o,o,o,o,B.j,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,13,o,o,o,new A.b("color.muted",o),o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o),p.a,o))}return new A.v("div",A.r(B.a,o,B.be,B.a,B.a),A.u(o,s))}}
A.dn.prototype={
gbu(){var s,r,q
if(!J.W(this.d.k(0,"canWriteBlog"),!0)){s=t.cq.a(A.kp(["admin","contributor"],t.N))
r=B.C.bf("auth.user").k(0,"role")
q=r==null?null:J.B(r)
s=q!=null&&s.C(0,q)}else s=!0
return s},
S(){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=this,c=null,b="/",a="flintDartVersion",a0="Fullstack",a1="/fullstack",a2="/mcp",a3="/client",a4="/hardware",a5="div",a6="Overview",a7="Features",a8="pub.dev \u2197",a9="Flint Dart \u2197",b0="color.line",b1="color.panel",b2="color.text",b3="color.muted",b4=A.aA(new A.b(b0,c),"solid",1),b5=A.i(18,!1),b6=A.a(c,c,c,c,c,new A.h("rgba(255, 255, 255, 0.9)"),c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c),b7=t.f
b6=A.a(c,c,c,c,new A.fk("blur("+b5+")"),new A.b(b1,c),c,c,b4,c,c,c,c,c,c,c,c,c,c,c,A.a(c,c,c,c,c,A.e8(A.m([A.it(90,B.cR),B.X],b7)),c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c),c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,b6,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,B.dR,c,c,c,c,c,c,c,c,c,c,c,c,0,c,c,c,c,c,c,c,c,50)
s=d.gY()
r=s!=="ecosystem"
b4=d.d
b5=b4.k(0,a)
q="v"+A.z(b5==null?"1.6.8":b5)
if(s==="fullstack"){b5=b4.k(0,a)
q="v"+A.z(b5==null?"1.6.8":b5)
p=a1
o=a0
n=B.x}else if(s==="mcp"){b5=b4.k(0,"flintMcpVersion")
q="v"+A.z(b5==null?"0.3.0":b5)
p=a2
o="MCP Server"
n=B.a2}else if(s==="client"){b5=b4.k(0,"flintClientVersion")
q="v"+A.z(b5==null?"0.1.0":b5)
p=a3
o="Client SDK"
n=B.K}else{m="v0.1.0"
if(s==="ai"){q=m
o="AI Engine"
p="/ai"
n=B.a1}else if(s==="hardware"){q=m
p=a4
o="Hardware (R&D)"
n=B.Y}else{p=b
o="Dart Framework"
n=B.x}}b5=A.a(c,B.d,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,B.f,c,c,c,c,c,c,c,c,c,c,c,c,10,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,0,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c)
l=A.a(c,B.d,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,B.f,c,c,c,c,c,c,c,c,c,c,c,c,12,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c)
k=A.a0(new A.h("rgba(56, 189, 248, 0.34)"))
k=A.a(c,B.d,c,c,c,A.e8(A.m([A.it(135,B.d5),new A.b(b1,c)],b7)),c,k,c,c,c,c,c,c,c,c,c,c,c,c,c,c,B.f,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,38,c,c,B.r,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,new A.b("radius.md",c),c,c,c,c,c,new A.b("shadow.glow",c),c,c,c,c,c,c,c,c,c,c,38,c,c,c,c)
b7=A.jl(30)
k=A.r(B.a,c,k,B.a,B.a)
b7=A.u(c,[b7])
j=A.a(c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,B.i,c,c,c,c,c,c,c,c,c,c,c,c,2,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c)
i=A.a(c,B.d,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,B.f,c,c,c,c,c,c,c,c,c,c,c,c,6,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c)
h=A.S("Flint",A.a(c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,new A.b(b2,c),c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,15,800,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c))
g=A.a(c,c,c,c,c,new A.h("rgba(52, 211, 153, 0.12)"),c,A.a0(new A.h("rgba(52, 211, 153, 0.3)")),c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,B.bL,c,999,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c)
f=A.S(q,B.bn)
i=A.ap([h,new A.v(a5,A.r(B.a,c,g,B.a,B.a),A.u(c,[f]))],i)
h=A.S(o,A.a(c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,r?n:new A.b(b3,c),c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,11,800,c,c,c,c,c,c,c,c,c,c,0.3,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c))
l=[A.aD(c,[new A.v(a5,k,b7),new A.v(a5,A.r(B.a,c,j,B.a,B.a),A.u(c,[i,h]))],l,p,c)]
if(r){b7=A.a(c,B.d,c,c,c,new A.h("rgba(255, 255, 255, 0.05)"),c,A.a0(new A.b(b0,c)),c,c,c,c,c,c,c,c,c,new A.b(b3,c),c,c,c,c,B.l,c,c,c,c,c,c,c,c,c,c,11,700,4,c,c,c,c,A.a(c,c,c,c,c,new A.h("rgba(255, 255, 255, 0.1)"),c,c,c,c,c,c,c,c,c,c,c,new A.b(b2,c),c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c),c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,B.bO,c,999,c,c,c,c,c,c,A.a(c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,B.o,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c),c,c,c,c,c,c,c,c,c,c,c,c,c,c)
l.push(A.aD(c,[A.aO(B.cj,c,12),A.S("Flint Dart",c)],b7,b,c))}if(J.W(b4.k(0,"showGuideMenu"),!0))l.push(d.cO())
if(J.W(b4.k(0,"showApiMenu"),!0))l.push(d.cr())
b4=A.ap(l,b5)
s=d.gY()
if(s==="fullstack")e=A.m([d.u(a1,a6),d.u("/fullstack#features",a7),d.u("/fullstack/guides","Guides"),d.u("/fullstack/api","API"),d.u("/fullstack/whats-new","What's New"),d.u("/fullstack/changelog","Changelog"),d.u(a2,"Flint MCP"),d.u(b,"Home \u2197")],t.Y)
else if(s==="mcp")e=A.m([d.u(a2,a6),d.u("/mcp#quickstart","Quick Start"),d.u("/mcp#oauth","OAuth 2.1"),d.u("/mcp#tools","Tools & OpenAPI"),d.u("https://pub.dev/packages/flint_mcp",a8),d.u(b,a9)],t.Y)
else if(s==="client")e=A.m([d.u(a3,a6),d.u("/client#features",a7),d.u("/client#caching","Caching"),d.u("/client#channels","Real-Time"),d.u("https://pub.dev/packages/flint_client",a8),d.u(b,a9)],t.Y)
else if(s==="ai")e=A.m([d.u("/ai",a6),d.u("/ai#agents","Agents"),d.u("/ai#tools","Tool Policies"),d.u("/ai#chat","Streaming"),d.u("https://pub.dev/packages/flint_ai",a8),d.u(b,a9)],t.Y)
else{b5=t.Y
e=s==="hardware"?A.m([d.u(a4,a6),d.u("/hardware#sensors","Sensors"),d.u("/hardware#statemachine","State Machine"),d.u("/hardware#wokwi","Wokwi Simulator"),d.u("https://pub.dev/packages/flint_hardware",a8),d.u(b,a9)],b5):A.m([d.u(a1,a0),d.u("/guides","Guides"),d.u("/api","API"),d.u(a2,"MCP"),d.u(a3,"Client"),d.u("/ai","AI"),d.u("/examples","Examples"),d.u("/blog","Blog")],b5)}b5=A.ap(e,A.a(c,B.d,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,B.l,c,c,c,c,c,c,c,c,c,c,c,c,6,c,c,c,c,c,c,c,c,c,c,A.a(c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,B.f,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c),c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c))
b7=d.cQ()
b7=[new A.v(a5,A.r(B.a,c,B.b8,B.a,B.a),A.u(c,[b4,b5,b7]))]
if(d.e)b7.push(d.cR())
if(d.f)b7.push(d.cN())
if(d.r)b7.push(d.cq())
return new A.v(a5,A.r(B.a,c,b6,B.a,B.a),A.u(c,b7))},
gY(){var s,r="ecosystem",q=this.d,p=q.k(0,"activePillar"),o=p==null?null:J.B(p)
if(o!=null&&o.length!==0)return o
q=q.k(0,"currentPath")
s=q==null?null:J.B(q)
if(s==null)s=""
if(s==="/examples"||B.c.L(s,"/examples/"))return r
if(B.c.L(s,"/fullstack")||B.c.L(s,"/guides")||B.c.L(s,"/api")||B.c.L(s,"/whats-new")||B.c.L(s,"/changelog")||B.c.L(s,"/ui"))return"fullstack"
if(B.c.L(s,"/client"))return"client"
if(B.c.L(s,"/mcp"))return"mcp"
if(B.c.L(s,"/ai"))return"ai"
if(B.c.L(s,"/hardware"))return"hardware"
return r},
cO(){var s=null,r=A.aE(["aria-label",this.f?"Close guide navigation":"Open guide navigation"],t.N,t.X),q=A.a0(new A.h("rgba(52, 211, 153, 0.34)")),p=this.f,o=p?new A.h("rgba(52, 211, 153, 0.16)"):new A.b("color.panel",s)
q=A.a(s,B.d,s,s,s,o,s,q,s,s,s,s,s,s,s,s,s,new A.b("color.primary",s),s,s,B.bx,s,B.o,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,38,s,s,B.r,s,s,s,s,s,s,s,s,s,s,A.a(s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,B.l,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s),s,s,s,s,s,s,s,s,s,B.m,s,new A.b("radius.md",s),s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,38,s,s,s,s)
return A.aZ(A.aO(p?B.F:B.ac,s,17),B.e,q,new A.eZ(this),r,B.t,B.u)},
cr(){var s=null,r=A.aE(["aria-label",this.r?"Close API navigation":"Open API navigation"],t.N,t.X),q=A.a0(new A.h("rgba(56, 189, 248, 0.34)")),p=this.r,o=p?new A.h("rgba(14, 165, 233, 0.18)"):new A.b("color.panel",s)
q=A.a(s,B.d,s,s,s,o,s,q,s,s,s,s,s,s,s,s,s,new A.b("color.accent",s),s,s,B.bu,s,B.o,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,38,s,s,B.r,s,s,s,s,s,s,s,s,s,s,A.a(s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,B.l,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s),s,s,s,s,s,s,s,s,s,B.m,s,new A.b("radius.md",s),s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,38,s,s,s,s)
return A.aZ(A.aO(p?B.F:B.ab,s,17),B.e,q,new A.eT(this),r,B.t,B.u)},
u(a,b){var s=null,r=A.a(s,s,s,s,s,new A.h("rgba(255, 255, 255, 0.06)"),s,s,s,s,s,s,s,s,s,s,s,new A.b("color.text",s),s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s)
return A.aD(b,B.e,A.a(s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,new A.b("color.muted",s),s,s,s,s,s,s,s,s,s,s,s,s,s,A.a(s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,new A.a5(0,0,3,new A.h("rgba(56, 189, 248, 0.28)")),s,s,s,s,s,s,s,s,s,s,s,s,s,s,s),s,13,700,s,s,s,s,s,r,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,B.bR,s,new A.b("radius.md",s),s,s,s,s,s,s,s,s,s,s,s,s,s,new A.au("all 160ms ease"),s,s,s,s,s,s,s),a,s)},
cQ(){var s,r,q,p,o=this,n=null,m="radius.md",l="rgba(52, 211, 153, 0.34)",k="rgba(52, 211, 153, 0.1)",j="color.primary",i="auth.user",h=A.a(n,B.d,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,B.f,n,n,n,n,n,n,n,n,n,n,n,n,10,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n),g=[]
if(o.gbu())g.push(A.aD("Write",B.e,A.a(n,n,n,n,n,new A.h(k),n,A.a0(new A.h(l)),n,n,n,n,n,n,n,n,n,new A.b(j,n),n,n,n,n,B.l,n,n,n,n,n,n,n,n,n,n,13,800,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,A.a(n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,B.o,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n),n,n,n,n,n,n,n,n,n,B.y,n,new A.b(m,n),n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n),"/blog/write",n))
g.push(o.d8())
s=o.d
if(J.W(s.k(0,"isAuthenticated"),!0)||B.av.gdJ()!=null){r=A.a(n,B.d,n,n,n,new A.h(k),n,A.a0(new A.h(l)),n,n,n,n,n,n,n,n,n,n,n,n,n,n,B.l,n,n,n,n,n,n,n,n,n,n,n,n,8,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,A.a(n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,B.f,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n),n,n,n,n,n,n,n,n,n,B.a8,n,new A.b("radius.pill",n),n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n)
q=A.r(B.a,n,A.a(n,n,n,n,n,new A.h("#6ee7b7"),n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,8,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,9999,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,8,n,n,n,n),B.a,B.a)
p=A.u(n,B.e)
s=s.k(0,"currentUserLabel")
s=s==null?n:J.B(s)
if(s==null){s=B.C.bf(i).k(0,"name")
s=s==null?n:J.B(s)}if(s==null){s=B.C.bf(i).k(0,"email")
s=s==null?n:J.B(s)}if(s==null)s="Signed in"
s=A.S(s,A.a(n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,new A.b(j,n),n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,12,800,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n))
g.push(new A.v("div",A.r(B.a,n,r,B.a,B.a),A.u(n,[new A.v("div",q,p),s])))}g.push(A.aD("GitHub",B.e,A.a(n,n,n,n,n,new A.h("rgba(2, 132, 199, 0.08)"),n,A.a0(new A.h("rgba(2, 132, 199, 0.28)")),n,n,n,n,n,n,n,n,n,new A.b("color.accent",n),n,n,B.bv,n,n,n,n,n,n,n,n,n,n,n,n,13,800,n,n,n,n,n,A.a(n,n,n,n,n,new A.h("rgba(2, 132, 199, 0.14)"),n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n),n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,B.y,n,new A.b(m,n),n,n,n,n,n,n,n,n,n,n,n,n,n,new A.au("all 160ms ease"),n,n,n,n,n,n,n),"https://github.com/flint-dart/flint_dart","_blank"))
g.push(A.aZ("Menu",B.e,A.a(n,n,n,n,n,new A.b("color.panel",n),n,A.a0(new A.h("rgba(51, 65, 85, 0.95)")),n,n,n,n,n,n,n,n,n,new A.b("color.muted",n),n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,12,800,n,n,n,n,n,n,n,n,n,n,n,A.a(n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,B.l,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n),n,n,n,n,n,n,n,n,56,n,n,n,n,n,n,n,B.a8,n,new A.b(m,n),n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n),new A.f0(o),B.a,B.t,B.u))
return A.ap(g,h)},
bN(a){return new A.by($.hC().a,new A.f6(a),null,t.ch)},
d8(){return this.bN(!1)},
cR(){var s,r,q,p=this,o=null,n="/fullstack",m="Overview",l="Features",k="Examples",j="div",i="/",h="Flint Dart Home",g="/mcp",f="Flint MCP",e="/client",d="Client SDK",c="/ai",b="AI Engine",a="/questions",a0="Questions",a1="pub.dev Package",a2="Fullstack Framework",a3="radius.md",a4="color.panel",a5="color.muted",a6="color.line",a7=A.a(o,o,o,o,o,o,o,o,o,o,o,o,o,o,0,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,0,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,B.P,o,o,0,o,o,o,o,o,o,o,o,o,0,o,o,o,o,o,o,o,o,100),a8=A.hj("button",B.e,A.aE(["type","button","aria-label","Close navigation","onClick",new A.f3(p),"style",B.M],t.N,t.X)),a9=A.a0(new A.h("rgba(71, 85, 105, 0.8)")),b0=A.a(o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,new A.a5(18,44,-28,new A.h("rgba(15, 23, 42, 0.22)")),o,o,o,o,o,o,o,o,o,o,o,o,o,o,o)
b0=A.a(o,o,o,o,o,new A.b(a4,o),o,a9,o,o,o,o,o,o,o,o,o,o,o,o,A.a(o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,new A.a5(18,54,-24,new A.h("rgba(0, 0, 0, 0.58)")),o,o,o,o,o,o,o,o,o,o,o,o,o,o,o),o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,b0,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,B.bJ,B.O,new A.b(a3,o),o,12,o,o,o,o,o,o,o,o,o,12,o,o,o,o,new A.a8("min(360px, calc(100% - 24px))"),o,o,o,o)
a9=A.a(o,B.d,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,B.f,o,o,o,o,o,o,o,o,o,o,o,o,12,o,o,o,o,o,o,B.w,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o)
s=A.S("Navigation",A.a(o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,new A.b("color.text",o),o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,14,900,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o))
r=A.a(o,B.d,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,B.f,o,o,o,o,o,o,o,o,o,o,o,o,8,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o)
a9=A.ap([s,A.ap([p.bN(!0),A.aZ("Close",B.e,A.a(o,o,o,o,o,new A.b(a4,o),o,A.a0(new A.h("rgba(51, 65, 85, 0.95)")),o,o,o,o,o,o,o,o,o,new A.b(a5,o),o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,12,800,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,58,o,o,o,o,o,o,o,B.bQ,o,new A.b(a3,o),o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o),new A.f4(p),B.a,B.t,B.u)],r)],a9)
r=A.a(o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,B.i,o,o,o,o,o,o,o,o,o,o,o,o,6,o,o,o,o,o,o,o,o,o,o,o,o,o,B.bK,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o)
s=[]
if(p.gY()==="fullstack")B.b.H(s,[A.S("FLINT FULLSTACK",B.bi),p.l(n,m),p.l("/fullstack#features",l),p.l("/fullstack/guides","Guides"),p.l("/fullstack/api","API Reference"),p.l("/fullstack/whats-new","What's New"),p.l("/fullstack/changelog","Changelog"),p.l("/fullstack/examples",k),new A.v(j,A.r(B.a,o,A.a(o,o,o,o,o,new A.b(a6,o),o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,1,o,o,o,o,o,o,o,o,o,B.z,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o),B.a,B.a),A.u(o,B.e)),A.S("PACKAGES",A.a(o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,new A.b(a5,o),o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,11,800,o,o,o,o,o,o,o,o,o,o,0.5,o,o,o,B.v,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o)),p.l(i,h),p.l(g,f),p.l(e,d),p.l(c,b),p.l("/blog","Blog"),p.l(a,a0)])
else if(p.gY()==="mcp")B.b.H(s,[A.S("FLINT MCP SERVER",B.bp),p.l(g,m),p.l("/mcp#quickstart","Quick Start"),p.l("/mcp#oauth","OAuth 2.1 & PKCE"),p.l("/mcp#tools","Tools & OpenAPI Actions"),p.l("https://pub.dev/packages/flint_mcp",a1),new A.v(j,A.r(B.a,o,A.a(o,o,o,o,o,new A.b(a6,o),o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,1,o,o,o,o,o,o,o,o,o,B.z,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o),B.a,B.a),A.u(o,B.e)),p.l(i,h),p.l(n,a2),p.l(e,d),p.l(c,b)])
else if(p.gY()==="client")B.b.H(s,[A.S("FLINT CLIENT SDK",B.bc),p.l(e,m),p.l("/client#features",l),p.l("/client#caching","Caching"),p.l("/client#channels","Real-Time Channels"),p.l("https://pub.dev/packages/flint_client",a1),new A.v(j,A.r(B.a,o,A.a(o,o,o,o,o,new A.b(a6,o),o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,1,o,o,o,o,o,o,o,o,o,B.z,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o),B.a,B.a),A.u(o,B.e)),p.l(i,h),p.l(n,a2),p.l(g,f),p.l(c,b)])
else if(p.gY()==="ai")B.b.H(s,[A.S("FLINT AI ENGINE",B.bh),p.l(c,m),p.l("/ai#agents","Agents & Workflows"),p.l("/ai#tools","Tool Policies"),p.l("/ai#chat","Streaming Chat"),p.l("https://pub.dev/packages/flint_ai",a1),new A.v(j,A.r(B.a,o,A.a(o,o,o,o,o,new A.b(a6,o),o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,1,o,o,o,o,o,o,o,o,o,B.z,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o),B.a,B.a),A.u(o,B.e)),p.l(i,h),p.l(n,a2),p.l(g,f),p.l(e,d)])
else if(p.gY()==="hardware")B.b.H(s,[A.S("FLINT HARDWARE (R&D)",B.bg),p.l("/hardware",m),p.l("/hardware#sensors","Sensors & IMU"),p.l("/hardware#statemachine","State Machine"),p.l("/hardware#wokwi","Wokwi Simulator"),p.l("https://pub.dev/packages/flint_hardware",a1),new A.v(j,A.r(B.a,o,A.a(o,o,o,o,o,new A.b(a6,o),o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,1,o,o,o,o,o,o,o,o,o,B.z,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o),B.a,B.a),A.u(o,B.e)),p.l(i,h),p.l(n,a2),p.l(g,f),p.l(e,d),p.l(c,b)])
else{q=[p.l(i,"Flint Dart"),p.l(n,"Fullstack"),p.l("/guides","Guides"),p.l("/api","API"),p.l(g,"MCP"),p.l(e,"Client"),p.l(c,"AI"),p.l("/examples",k),p.l("/blog","Blog"),p.l(a,a0)]
if(p.gbu())q.push(p.l("/blog/write","Write Blog Post"))
B.b.H(s,q)}r=A.r(B.a,o,r,B.a,B.a)
s=A.u(o,s)
b0=A.r(B.a,o,b0,B.a,B.a)
s=A.u(o,[a9,new A.v(j,r,s)])
return new A.v(j,A.r(B.a,o,a7,B.a,B.a),A.u(o,[a8,new A.v(j,b0,s)]))},
cN(){var s,r,q=null,p="radius.md",o="color.panel",n=A.a(q,q,q,q,q,q,q,q,q,q,q,q,q,q,0,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,0,q,q,q,q,q,q,q,q,A.a(q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,B.l,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q),q,q,q,q,q,q,q,q,q,q,B.P,q,q,0,q,q,q,q,q,q,q,q,q,0,q,q,q,q,q,q,q,q,100),m=t.N,l=A.hj("button",B.e,A.aE(["type","button","aria-label","Close guide navigation","onClick",new A.eW(this),"style",B.M],m,t.X)),k=A.a0(new A.h("rgba(71, 85, 105, 0.8)")),j=A.a(q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,new A.a5(18,44,-28,new A.h("rgba(15, 23, 42, 0.22)")),q,q,q,q,q,q,q,q,q,q,q,q,q,q,q)
j=A.a(q,q,q,q,q,new A.b(o,q),q,k,q,q,q,q,q,q,q,q,q,q,q,q,A.a(q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,new A.a5(18,54,-24,new A.h("rgba(0, 0, 0, 0.58)")),q,q,q,q,q,q,q,q,q,q,q,q,q,q,q),q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,16,q,q,j,q,q,q,new A.a8("calc(100vh - 104px)"),q,q,q,q,q,q,q,B.V,q,q,q,B.m,B.O,new A.b(p,q),q,16,q,q,q,q,q,q,q,q,q,82,q,q,q,q,q,q,q,q,q)
k=A.a(q,B.d,q,q,q,q,q,q,A.aA(new A.h("rgba(30, 41, 59, 1)"),"solid",1),q,q,q,q,q,q,q,q,q,q,q,q,q,B.f,q,q,q,q,q,q,q,q,q,q,q,q,12,q,q,q,q,q,q,B.w,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,new A.w(14,14,14,14),q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q)
s=A.a(q,B.d,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,B.f,q,q,q,q,q,q,q,q,q,q,q,q,8,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q)
s=A.ap([A.aO(B.ac,B.E,16),A.S("Guides",A.a(q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,new A.b("color.text",q),q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,14,900,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q))],s)
r=A.a(q,B.d,q,q,q,new A.b(o,q),q,A.a0(new A.h("rgba(51, 65, 85, 0.95)")),q,q,q,q,q,q,q,q,q,new A.b("color.muted",q),q,q,q,q,B.o,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,34,q,q,B.r,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,B.m,q,new A.b(p,q),q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,34,q,q,q,q)
k=A.ap([s,A.aZ(A.aO(B.F,q,16),B.e,r,new A.eX(this),B.dG,B.t,B.u)],k)
r=A.a(q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,new A.w(14,14,14,14),q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q)
s=this.d.k(0,"initialSection")
s=s==null?q:J.B(s)
if(s==null)s="introduction"
m=A.a4(m,t.y)
if(B.b.C(B.d1,s))m.i(0,"start",!0)
if(B.b.C(B.d8,s))m.i(0,"routing",!0)
if(B.b.C(B.d4,s))m.i(0,"middleware",!0)
if(B.b.C(B.cS,s))m.i(0,"auth",!0)
if(B.b.C(B.cG,s))m.i(0,"data",!0)
if(B.b.C(B.cT,s))m.i(0,"ui",!0)
if(B.b.C(B.cH,s))m.i(0,"background",!0)
if(B.b.C(B.cM,s))m.i(0,"reference",!0)
r=A.r(B.a,q,r,B.a,B.a)
m=A.u(q,[new A.d0(s,!0,m,q)])
j=A.r(B.a,q,j,B.a,B.a)
m=A.u(q,[k,new A.v("div",r,m)])
return new A.v("div",A.r(B.a,q,n,B.a,B.a),A.u(q,[l,new A.v("div",j,m)]))},
cq(){var s,r,q=null,p="radius.md",o="color.panel",n=A.a(q,q,q,q,q,q,q,q,q,q,q,q,q,q,0,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,0,q,q,q,q,q,q,q,q,A.a(q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,B.l,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q),q,q,q,q,q,q,q,q,q,q,B.P,q,q,0,q,q,q,q,q,q,q,q,q,0,q,q,q,q,q,q,q,q,100),m=A.hj("button",B.e,A.aE(["type","button","aria-label","Close API navigation","onClick",new A.eQ(this),"style",B.M],t.N,t.X)),l=A.a0(new A.h("rgba(71, 85, 105, 0.8)")),k=A.a(q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,new A.a5(18,44,-28,new A.h("rgba(15, 23, 42, 0.22)")),q,q,q,q,q,q,q,q,q,q,q,q,q,q,q)
k=A.a(q,q,q,q,q,new A.b(o,q),q,l,q,q,q,q,q,q,q,q,q,q,q,q,A.a(q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,new A.a5(18,54,-24,new A.h("rgba(0, 0, 0, 0.58)")),q,q,q,q,q,q,q,q,q,q,q,q,q,q,q),q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,16,q,q,k,q,q,q,new A.a8("calc(100vh - 104px)"),q,q,q,q,q,q,q,B.V,q,q,q,B.m,B.O,new A.b(p,q),q,16,q,q,q,q,q,q,q,q,q,82,q,q,q,q,q,q,q,q,q)
l=A.a(q,B.d,q,q,q,q,q,q,A.aA(new A.h("rgba(30, 41, 59, 1)"),"solid",1),q,q,q,q,q,q,q,q,q,q,q,q,q,B.f,q,q,q,q,q,q,q,q,q,q,q,q,12,q,q,q,q,q,q,B.w,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,new A.w(14,14,14,14),q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q)
s=A.a(q,B.d,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,B.f,q,q,q,q,q,q,q,q,q,q,q,q,8,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q)
s=A.ap([A.aO(B.ab,B.J,16),A.S("API",A.a(q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,new A.b("color.text",q),q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,14,900,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q))],s)
r=A.a(q,B.d,q,q,q,new A.b(o,q),q,A.a0(new A.h("rgba(51, 65, 85, 0.95)")),q,q,q,q,q,q,q,q,q,new A.b("color.muted",q),q,q,q,q,B.o,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,34,q,q,B.r,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,B.m,q,new A.b(p,q),q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,34,q,q,q,q)
l=A.ap([s,A.aZ(A.aO(B.F,q,16),B.e,r,new A.eR(this),B.dF,B.t,B.u)],l)
r=A.a(q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,new A.w(14,14,14,14),q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q)
s=this.d.k(0,"initialSection")
s=s==null?q:J.B(s)
if(s==null)s="flint-class"
r=A.r(B.a,q,r,B.a,B.a)
s=A.u(q,[new A.cH(s,!0,q)])
k=A.r(B.a,q,k,B.a,B.a)
s=A.u(q,[l,new A.v("div",r,s)])
return new A.v("div",A.r(B.a,q,n,B.a,B.a),A.u(q,[m,new A.v("div",k,s)]))},
l(a,b){var s=null
return A.aD(b,B.e,A.a(s,s,s,s,s,new A.b("color.panel",s),s,s,s,s,s,s,s,s,s,s,s,new A.b("color.muted",s),s,s,s,s,B.j,s,s,s,s,s,s,s,s,s,s,14,800,s,s,s,s,s,A.a(s,s,s,s,s,new A.h("rgba(255, 255, 255, 0.07)"),s,s,s,s,s,s,s,s,s,s,s,new A.b("color.text",s),s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s),s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,B.bD,s,new A.b("radius.md",s),s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s),a,s)}}
A.eZ.prototype={
$1(a){var s
A.ag(a)
s=this.a
return s.N(new A.eY(s))},
$S:1}
A.eY.prototype={
$0(){var s=this.a
s.e=!1
s.f=!s.f},
$S:0}
A.eT.prototype={
$1(a){var s
A.ag(a)
s=this.a
return s.N(new A.eS(s))},
$S:1}
A.eS.prototype={
$0(){var s=this.a
s.f=s.e=!1
s.r=!s.r},
$S:0}
A.f0.prototype={
$1(a){var s
A.ag(a)
s=this.a
return s.N(new A.f_(s))},
$S:1}
A.f_.prototype={
$0(){var s=this.a
s.r=s.f=!1
s.e=!0},
$S:0}
A.f6.prototype={
$1(a){var s=null,r=t.W.a(a)===B.p,q=r?"Switch to light mode":"Switch to dark mode",p=A.aE(["aria-label",q,"title",q],t.N,t.X),o=this.a,n=o?B.Q:38,m=o?B.a6:B.m,l=A.a0(new A.b("color.line",s)),k=o?8:s
n=A.a(s,B.d,s,s,s,new A.b("color.panel",s),s,l,s,s,s,s,s,s,s,s,s,new A.b("color.text",s),s,s,s,s,B.o,s,s,s,s,s,s,s,s,s,s,s,s,k,s,s,s,38,A.a(s,s,s,s,s,new A.b("color.panelStrong",s),s,s,s,s,s,s,s,s,s,s,s,new A.b("color.primary",s),s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s),s,B.r,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,m,s,new A.b("radius.md",s),s,s,s,s,s,s,s,s,s,s,s,s,s,new A.au("all 160ms ease"),s,s,n,s,s,s,s)
m=[A.aO(r?B.cg:B.ch,s,17)]
if(o){o=r?"Light mode":"Dark mode"
m.push(A.S(o,A.a(s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,12,800,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s)))}return A.aZ(s,m,n,new A.f5(),p,B.t,B.u)},
$S:35}
A.f5.prototype={
$1(a){var s,r,q,p
A.ag(a)
s=$.hC()
r=s.a
q=r.a===B.p?B.A:B.p
r.a=r.$ti.c.a(q)
r.c8()
p=s.c
if(s.b!=null&&p!=null&&p.length!==0)A.d(A.d(v.G.window).localStorage).setItem(p,q.c)
s.bq(q)
return q},
$S:1}
A.f3.prototype={
$1(a){var s=this.a
return s.N(new A.f2(s))},
$S:3}
A.f2.prototype={
$0(){return this.a.e=!1},
$S:0}
A.f4.prototype={
$1(a){var s
A.ag(a)
s=this.a
return s.N(new A.f1(s))},
$S:1}
A.f1.prototype={
$0(){return this.a.e=!1},
$S:0}
A.eW.prototype={
$1(a){var s=this.a
return s.N(new A.eV(s))},
$S:3}
A.eV.prototype={
$0(){return this.a.f=!1},
$S:0}
A.eX.prototype={
$1(a){var s
A.ag(a)
s=this.a
return s.N(new A.eU(s))},
$S:1}
A.eU.prototype={
$0(){return this.a.f=!1},
$S:0}
A.eQ.prototype={
$1(a){var s=this.a
return s.N(new A.eP(s))},
$S:3}
A.eP.prototype={
$0(){return this.a.r=!1},
$S:0}
A.eR.prototype={
$1(a){var s
A.ag(a)
s=this.a
return s.N(new A.eO(s))},
$S:1}
A.eO.prototype={
$0(){return this.a.r=!1},
$S:0}
A.cf.prototype={
ae(a){t.D.a(a)
this.sbe(a.y)
this.z=a.z},
S(){var s=null,r=$.jN(),q=this.y,p=this.z,o=A.r(B.a,s,B.ba,B.a,B.a)
p=A.u(s,[p])
return new A.v("div",A.r(B.a,s,r,B.a,B.a),A.u(s,[new A.dn(q,s),new A.cT(q,s),new A.v("div",o,p),new A.cY(s)]))},
sbe(a){this.y=t.P.a(a)}}
A.hF.prototype={}
A.fB.prototype={}
A.co.prototype={$ikx:1}
A.fC.prototype={
$1(a){return this.a.$1(A.d(a))},
$S:7}
A.hq.prototype={
$1(a){return new A.bs(t.P.a(a),null)},
$S:36};(function aliases(){var s=J.aQ.prototype
s.cm=s.j
s=A.e.prototype
s.bm=s.bg
s=A.U.prototype
s.cl=s.b8
s.ck=s.b0})();(function installTearOffs(){var s=hunkHelpers._static_1,r=hunkHelpers._static_0,q=hunkHelpers._instance_0u,p=hunkHelpers.installStaticTearOff
s(A,"m_","kG",6)
s(A,"m0","kH",6)
s(A,"m1","kI",6)
r(A,"jk","lR",0)
s(A,"m6","lb",14)
q(A.U.prototype,"gan","Z",0)
q(A.Y.prototype,"gan","Z",0)
s(A,"i8","mu",38)
q(A.by.prototype,"gan","Z",0)
s(A,"ju","lj",39)
p(A,"ms",1,null,["$2$unitlessNumber","$1"],["i",function(a){return A.i(a,!1)}],26,0)
q(A.bu.prototype,"gan","Z",0)})();(function inheritance(){var s=hunkHelpers.mixin,r=hunkHelpers.inherit,q=hunkHelpers.inheritMany
r(A.o,null)
q(A.o,[A.hI,J.d4,A.cd,J.aY,A.e,A.bM,A.I,A.aL,A.M,A.C,A.fd,A.aF,A.c3,A.cj,A.ck,A.ae,A.ch,A.aJ,A.bO,A.be,A.aS,A.fr,A.f7,A.bQ,A.cy,A.eJ,A.c2,A.b7,A.c1,A.bV,A.cs,A.dN,A.dz,A.dY,A.at,A.dS,A.fV,A.fT,A.dO,A.a9,A.ao,A.dQ,A.bc,A.V,A.dP,A.dy,A.dW,A.ft,A.dV,A.cr,A.cO,A.cQ,A.fQ,A.fA,A.dp,A.cg,A.fD,A.ey,A.t,A.a6,A.dZ,A.bz,A.cS,A.e6,A.el,A.cm,A.dL,A.y,A.bR,A.cV,A.cp,A.dw,A.bK,A.h,A.l,A.cZ,A.e7,A.d_,A.aa,A.dF,A.b,A.cW,A.ex,A.a1,A.aG,A.fa,A.w,A.a8,A.ax,A.a5,A.al,A.fk,A.cX,A.e9,A.fc,A.ei,A.f8,A.fp,A.ek,A.fq,A.au,A.hO,A.aB,A.X,A.ew,A.hF,A.co])
q(J.d4,[J.d6,J.bT,J.bX,J.bW,J.bY,J.bU,J.b5])
q(J.bX,[J.aQ,J.D,A.bw,A.c6])
q(J.aQ,[J.dq,J.ba,J.aP])
r(J.d5,A.cd)
r(J.eE,J.D)
q(J.bU,[J.bS,J.d7])
q(A.e,[A.bB,A.n,A.a2,A.ac,A.bb,A.cq,A.dM,A.dX,A.bE])
r(A.b_,A.bB)
r(A.cn,A.b_)
q(A.I,[A.b0,A.aC,A.dT])
q(A.aL,[A.cN,A.eb,A.cM,A.dD,A.hk,A.hm,A.fx,A.fw,A.fZ,A.fM,A.fi,A.fv,A.eM,A.er,A.es,A.en,A.eo,A.eq,A.hs,A.ho,A.hp,A.hx,A.hy,A.h5,A.h6,A.h7,A.h8,A.h9,A.hc,A.hd,A.h1,A.h2,A.fg,A.fl,A.fm,A.fb,A.ht,A.hu,A.ej,A.fn,A.fo,A.eD,A.eB,A.eC,A.ed,A.ee,A.eZ,A.eT,A.f0,A.f6,A.f5,A.f3,A.f4,A.eW,A.eX,A.eQ,A.eR,A.fC,A.hq])
q(A.cN,[A.ec,A.eh,A.eF,A.hl,A.h_,A.ha,A.fN,A.eN,A.fR,A.em,A.hf,A.fY,A.ea])
q(A.M,[A.da,A.aH,A.d8,A.dI,A.dv,A.dR,A.bZ,A.cK,A.az,A.ci,A.dH,A.b9,A.cP])
r(A.bA,A.C)
r(A.bN,A.bA)
q(A.n,[A.ab,A.b6,A.eK,A.K])
r(A.b2,A.a2)
q(A.ab,[A.O,A.dU])
q(A.aJ,[A.bC,A.bD])
r(A.j,A.bC)
r(A.E,A.bD)
r(A.x,A.bO)
q(A.aS,[A.bP,A.cx])
r(A.bt,A.bP)
r(A.c8,A.aH)
q(A.dD,[A.dx,A.bq])
q(A.c6,[A.de,A.bx])
q(A.bx,[A.ct,A.cv])
r(A.cu,A.ct)
r(A.c4,A.cu)
r(A.cw,A.cv)
r(A.c5,A.cw)
q(A.c4,[A.df,A.dg])
q(A.c5,[A.dh,A.di,A.dj,A.dk,A.dl,A.c7,A.dm])
r(A.cz,A.dR)
q(A.cM,[A.fy,A.fz,A.fU,A.fE,A.fI,A.fH,A.fG,A.fF,A.fL,A.fK,A.fJ,A.fj,A.fu,A.h4,A.ev,A.ep,A.eu,A.et,A.he,A.fh,A.ff,A.eA,A.eY,A.eS,A.f_,A.f2,A.f1,A.eV,A.eU,A.eP,A.eO])
r(A.cl,A.dQ)
r(A.bf,A.cx)
r(A.d9,A.bZ)
r(A.eG,A.cO)
q(A.cQ,[A.eI,A.eH])
r(A.fP,A.fQ)
q(A.az,[A.ca,A.d3])
q(A.y,[A.U,A.aM,A.b4,A.ai,A.b3])
q(A.U,[A.Y,A.bs,A.cT,A.dn])
q(A.Y,[A.by,A.bu,A.cH,A.d0,A.cY,A.cf])
r(A.dK,A.bK)
r(A.dc,A.dK)
q(A.fA,[A.ay,A.aj,A.b1,A.cU,A.e4,A.c_,A.c9,A.dG,A.eg,A.bL])
q(A.ai,[A.br,A.fe,A.d1,A.v,A.d2,A.db,A.du])
r(A.fB,A.dy)
s(A.bA,A.ch)
s(A.ct,A.C)
s(A.cu,A.ae)
s(A.cv,A.C)
s(A.cw,A.ae)})()
var v={G:typeof self!="undefined"?self:globalThis,typeUniverse:{eC:new Map(),tR:{},eT:{},tPV:{},sEA:[]},mangledGlobalNames:{f:"int",G:"double",bn:"num",c:"String",J:"bool",a6:"Null",A:"List",o:"Object",R:"Map",N:"JSObject"},mangledNames:{},types:["~()","~(o)","J(t<c,o?>)","~(@)","J(c)","c(t<c,o?>)","~(~())","~(N)","a6(N)","a6()","t<c,@>(@,@)","a6(@)","~(o?,o?)","J(y)","@(@)","~(c,o?)","a6(o,aT)","~(f,@)","J(c?)","c(c?)","a6(@,aT)","c(t<aj,l>)","c(t<ay,l>)","as<~>(bR,f)","as<~>()","@(@,c)","c(o?{unitlessNumber:J})","c(a1)","c(al)","c(au)","ai(X)","J(+(c,c))","@(c)","R<c,@>(R<@,@>)","J(R<c,@>)","br(aj)","bs(R<c,@>)","a6(~())","y(o?)","c(o)","c(t<c,l>)"],interceptorsByTag:null,leafTags:null,arrayRti:Symbol("$ti"),rttc:{"2;":(a,b)=>c=>c instanceof A.j&&a.b(c.a)&&b.b(c.b),"3;":(a,b,c)=>d=>d instanceof A.E&&a.b(d.a)&&b.b(d.b)&&c.b(d.c)}}
A.l_(v.typeUniverse,JSON.parse('{"dq":"aQ","ba":"aQ","aP":"aQ","mC":"bw","d6":{"J":[],"H":[]},"bT":{"H":[]},"bX":{"N":[]},"aQ":{"N":[]},"D":{"A":["1"],"n":["1"],"N":[],"e":["1"]},"d5":{"cd":[]},"eE":{"D":["1"],"A":["1"],"n":["1"],"N":[],"e":["1"]},"aY":{"Q":["1"]},"bU":{"G":[],"bn":[]},"bS":{"G":[],"f":[],"bn":[],"H":[]},"d7":{"G":[],"bn":[],"H":[]},"b5":{"c":[],"f9":[],"H":[]},"bB":{"e":["2"]},"bM":{"Q":["2"]},"b_":{"bB":["1","2"],"e":["2"],"e.E":"2"},"cn":{"b_":["1","2"],"bB":["1","2"],"n":["2"],"e":["2"],"e.E":"2"},"b0":{"I":["3","4"],"R":["3","4"],"I.K":"3","I.V":"4"},"da":{"M":[]},"bN":{"C":["f"],"ch":["f"],"A":["f"],"n":["f"],"e":["f"],"C.E":"f"},"n":{"e":["1"]},"ab":{"n":["1"],"e":["1"]},"aF":{"Q":["1"]},"a2":{"e":["2"],"e.E":"2"},"b2":{"a2":["1","2"],"n":["2"],"e":["2"],"e.E":"2"},"c3":{"Q":["2"]},"O":{"ab":["2"],"n":["2"],"e":["2"],"e.E":"2","ab.E":"2"},"ac":{"e":["1"],"e.E":"1"},"cj":{"Q":["1"]},"bb":{"e":["1"],"e.E":"1"},"ck":{"Q":["1"]},"bA":{"C":["1"],"ch":["1"],"A":["1"],"n":["1"],"e":["1"]},"j":{"bC":[],"aJ":[]},"E":{"bD":[],"aJ":[]},"bO":{"R":["1","2"]},"x":{"bO":["1","2"],"R":["1","2"]},"cq":{"e":["1"],"e.E":"1"},"be":{"Q":["1"]},"bP":{"aS":["1"],"ce":["1"],"n":["1"],"e":["1"]},"bt":{"bP":["1"],"aS":["1"],"ce":["1"],"n":["1"],"e":["1"]},"c8":{"aH":[],"M":[]},"d8":{"M":[]},"dI":{"M":[]},"cy":{"aT":[]},"aL":{"aN":[]},"cM":{"aN":[]},"cN":{"aN":[]},"dD":{"aN":[]},"dx":{"aN":[]},"bq":{"aN":[]},"dv":{"M":[]},"aC":{"I":["1","2"],"iy":["1","2"],"R":["1","2"],"I.K":"1","I.V":"2"},"b6":{"n":["1"],"e":["1"],"e.E":"1"},"c2":{"Q":["1"]},"eK":{"n":["1"],"e":["1"],"e.E":"1"},"b7":{"Q":["1"]},"K":{"n":["t<1,2>"],"e":["t<1,2>"],"e.E":"t<1,2>"},"c1":{"Q":["t<1,2>"]},"bC":{"aJ":[]},"bD":{"aJ":[]},"bV":{"ku":[],"f9":[]},"cs":{"cc":[],"bv":[]},"dM":{"e":["cc"],"e.E":"cc"},"dN":{"Q":["cc"]},"dz":{"bv":[]},"dX":{"e":["bv"],"e.E":"bv"},"dY":{"Q":["bv"]},"bw":{"N":[],"H":[]},"c6":{"N":[]},"de":{"N":[],"H":[]},"bx":{"ak":["1"],"N":[]},"c4":{"C":["G"],"A":["G"],"ak":["G"],"n":["G"],"N":[],"e":["G"],"ae":["G"]},"c5":{"C":["f"],"A":["f"],"ak":["f"],"n":["f"],"N":[],"e":["f"],"ae":["f"]},"df":{"C":["G"],"A":["G"],"ak":["G"],"n":["G"],"N":[],"e":["G"],"ae":["G"],"H":[],"C.E":"G"},"dg":{"C":["G"],"A":["G"],"ak":["G"],"n":["G"],"N":[],"e":["G"],"ae":["G"],"H":[],"C.E":"G"},"dh":{"C":["f"],"A":["f"],"ak":["f"],"n":["f"],"N":[],"e":["f"],"ae":["f"],"H":[],"C.E":"f"},"di":{"C":["f"],"A":["f"],"ak":["f"],"n":["f"],"N":[],"e":["f"],"ae":["f"],"H":[],"C.E":"f"},"dj":{"C":["f"],"A":["f"],"ak":["f"],"n":["f"],"N":[],"e":["f"],"ae":["f"],"H":[],"C.E":"f"},"dk":{"C":["f"],"A":["f"],"ak":["f"],"n":["f"],"N":[],"e":["f"],"ae":["f"],"H":[],"C.E":"f"},"dl":{"C":["f"],"A":["f"],"ak":["f"],"n":["f"],"N":[],"e":["f"],"ae":["f"],"H":[],"C.E":"f"},"c7":{"C":["f"],"A":["f"],"ak":["f"],"n":["f"],"N":[],"e":["f"],"ae":["f"],"H":[],"C.E":"f"},"dm":{"C":["f"],"A":["f"],"ak":["f"],"n":["f"],"N":[],"e":["f"],"ae":["f"],"H":[],"C.E":"f"},"dR":{"M":[]},"cz":{"aH":[],"M":[]},"a9":{"Q":["1"]},"bE":{"e":["1"],"e.E":"1"},"ao":{"M":[]},"cl":{"dQ":["1"]},"V":{"as":["1"]},"bf":{"aS":["1"],"iz":["1"],"ce":["1"],"n":["1"],"e":["1"]},"cr":{"Q":["1"]},"C":{"A":["1"],"n":["1"],"e":["1"]},"I":{"R":["1","2"]},"aS":{"ce":["1"],"n":["1"],"e":["1"]},"cx":{"aS":["1"],"ce":["1"],"n":["1"],"e":["1"]},"dT":{"I":["c","@"],"R":["c","@"],"I.K":"c","I.V":"@"},"dU":{"ab":["c"],"n":["c"],"e":["c"],"e.E":"c","ab.E":"c"},"bZ":{"M":[]},"d9":{"M":[]},"G":{"bn":[]},"f":{"bn":[]},"A":{"n":["1"],"e":["1"]},"cc":{"bv":[]},"c":{"f9":[]},"cK":{"M":[]},"aH":{"M":[]},"az":{"M":[]},"ca":{"M":[]},"d3":{"M":[]},"ci":{"M":[]},"dH":{"M":[]},"b9":{"M":[]},"cP":{"M":[]},"dp":{"M":[]},"cg":{"M":[]},"dZ":{"aT":[]},"bz":{"ky":[]},"U":{"y":[]},"Y":{"U":[],"y":[]},"ai":{"y":[]},"aM":{"y":[]},"b4":{"y":[]},"b3":{"y":[]},"by":{"Y":["@"],"U":[],"y":[],"Y.0":"@"},"dc":{"bK":[]},"dK":{"bK":[]},"br":{"y":[]},"bu":{"Y":["@"],"U":[],"y":[],"Y.0":"@"},"fe":{"y":[]},"d1":{"y":[]},"v":{"y":[]},"d2":{"y":[]},"db":{"y":[]},"du":{"y":[]},"cH":{"Y":["@"],"U":[],"y":[],"Y.0":"@"},"d0":{"Y":["@"],"U":[],"y":[],"Y.0":"@"},"bs":{"U":[],"y":[]},"cT":{"U":[],"y":[]},"cY":{"Y":["@"],"U":[],"y":[],"Y.0":"@"},"dn":{"U":[],"y":[]},"cf":{"Y":["@"],"U":[],"y":[],"Y.0":"@"},"fB":{"dy":["1"]},"co":{"kx":["1"]},"kf":{"A":["f"],"n":["f"],"e":["f"]},"kE":{"A":["f"],"n":["f"],"e":["f"]},"kD":{"A":["f"],"n":["f"],"e":["f"]},"kd":{"A":["f"],"n":["f"],"e":["f"]},"kB":{"A":["f"],"n":["f"],"e":["f"]},"ke":{"A":["f"],"n":["f"],"e":["f"]},"kC":{"A":["f"],"n":["f"],"e":["f"]},"kb":{"A":["G"],"n":["G"],"e":["G"]},"kc":{"A":["G"],"n":["G"],"e":["G"]}}'))
A.kZ(v.typeUniverse,JSON.parse('{"bA":1,"bx":1,"cx":1,"cO":2,"cQ":2}'))
var u={c:"Error handler must accept one Object or one Object and a StackTrace as arguments, and return a value of the returned future's type"}
var t=(function rtii(){var s=A.af
return{n:s("ao"),E:s("ay"),e8:s("bN"),p:s("x<c,c>"),J:s("x<c,o?>"),R:s("bt<c>"),x:s("l"),V:s("n<@>"),C:s("M"),dH:s("U"),ex:s("U(R<c,@>)"),w:s("y"),W:s("aj"),Z:s("aN"),gB:s("bu"),fd:s("X"),c:s("e<@>"),Y:s("D<y>"),l:s("D<X>"),eO:s("D<N>"),q:s("D<a1>"),f:s("D<o>"),L:s("D<+(c,c)>"),s:s("D<c>"),O:s("D<aG>"),r:s("D<@>"),dC:s("D<f>"),d4:s("D<c?>"),T:s("bT"),m:s("N"),g:s("aP"),aU:s("ak<@>"),fo:s("a1"),U:s("A<y>"),gk:s("A<+(c,c)>"),b:s("A<@>"),ah:s("t<ay,l>"),ce:s("t<aj,l>"),dv:s("t<c,l>"),t:s("t<c,@>"),d:s("t<c,o?>"),A:s("R<c,cm>"),P:s("R<c,@>"),I:s("R<@,@>"),G:s("R<c,o?>"),a:s("a6"),K:s("o"),gT:s("mD"),bQ:s("+()"),fz:s("+(c,c)"),g4:s("+(c,c,A<+(c,c)>?)"),cz:s("cc"),cq:s("ce<c>"),D:s("cf"),j:s("aT"),ch:s("by<aj>"),eh:s("Y<@>"),N:s("c"),dl:s("al"),bc:s("au"),dm:s("H"),eK:s("aH"),ak:s("ba"),B:s("ac<c>"),cp:s("cl<cp>"),k:s("cm"),bJ:s("V<cp>"),_:s("V<@>"),fJ:s("V<f>"),fl:s("V<U(R<c,@>)?>"),y:s("J"),al:s("J(o)"),h:s("J(c)"),i:s("G"),z:s("@"),fO:s("@()"),v:s("@(o)"),Q:s("@(o,aT)"),S:s("f"),eH:s("as<a6>?"),an:s("N?"),bM:s("A<@>?"),X:s("o?"),dk:s("c?"),F:s("bc<@,@>?"),e:s("dV?"),u:s("J?"),cD:s("G?"),h6:s("f?"),cg:s("bn?"),g5:s("~()?"),bX:s("~(N)?"),o:s("bn"),H:s("~"),M:s("~()"),cA:s("~(c,@)"),as:s("~(f,@)")}})();(function constants(){var s=hunkHelpers.makeConstList
B.cA=J.d4.prototype
B.b=J.D.prototype
B.q=J.bS.prototype
B.ad=J.bU.prototype
B.c=J.b5.prototype
B.cB=J.aP.prototype
B.cC=J.bX.prototype
B.al=J.dq.prototype
B.S=J.ba.prototype
B.d=new A.e4(2,"center")
B.k=new A.h("transparent")
B.am=new A.ax(1,B.k,"solid")
B.aG=new A.h("rgba(0, 0, 0, 0)")
B.an=new A.ax(0,B.aG,"solid")
B.aq=new A.ay(1024,2,"lg")
B.ar=new A.ay(1280,3,"xl")
B.as=new A.ay(640,0,"sm")
B.at=new A.ay(768,1,"md")
B.fO=new A.bL(0,"solid")
B.u=new A.bL(2,"outline")
B.au=new A.bL(3,"ghost")
B.C=new A.dc()
B.av=new A.e6()
B.aw=new A.e9()
B.H=new A.ek()
B.T=function getTagFallback(o) {
  var s = Object.prototype.toString.call(o);
  return s.substring(8, s.length - 1);
}
B.ax=function() {
  var toStringFunction = Object.prototype.toString;
  function getTag(o) {
    var s = toStringFunction.call(o);
    return s.substring(8, s.length - 1);
  }
  function getUnknownTag(object, tag) {
    if (/^HTML[A-Z].*Element$/.test(tag)) {
      var name = toStringFunction.call(object);
      if (name == "[object Object]") return null;
      return "HTMLElement";
    }
  }
  function getUnknownTagGenericBrowser(object, tag) {
    if (object instanceof HTMLElement) return "HTMLElement";
    return getUnknownTag(object, tag);
  }
  function prototypeForTag(tag) {
    if (typeof window == "undefined") return null;
    if (typeof window[tag] == "undefined") return null;
    var constructor = window[tag];
    if (typeof constructor != "function") return null;
    return constructor.prototype;
  }
  function discriminator(tag) { return null; }
  var isBrowser = typeof HTMLElement == "function";
  return {
    getTag: getTag,
    getUnknownTag: isBrowser ? getUnknownTagGenericBrowser : getUnknownTag,
    prototypeForTag: prototypeForTag,
    discriminator: discriminator };
}
B.aC=function(getTagFallback) {
  return function(hooks) {
    if (typeof navigator != "object") return hooks;
    var userAgent = navigator.userAgent;
    if (typeof userAgent != "string") return hooks;
    if (userAgent.indexOf("DumpRenderTree") >= 0) return hooks;
    if (userAgent.indexOf("Chrome") >= 0) {
      function confirm(p) {
        return typeof window == "object" && window[p] && window[p].name == p;
      }
      if (confirm("Window") && confirm("HTMLElement")) return hooks;
    }
    hooks.getTag = getTagFallback;
  };
}
B.ay=function(hooks) {
  if (typeof dartExperimentalFixupGetTag != "function") return hooks;
  hooks.getTag = dartExperimentalFixupGetTag(hooks.getTag);
}
B.aB=function(hooks) {
  if (typeof navigator != "object") return hooks;
  var userAgent = navigator.userAgent;
  if (typeof userAgent != "string") return hooks;
  if (userAgent.indexOf("Firefox") == -1) return hooks;
  var getTag = hooks.getTag;
  var quickMap = {
    "BeforeUnloadEvent": "Event",
    "DataTransfer": "Clipboard",
    "GeoGeolocation": "Geolocation",
    "Location": "!Location",
    "WorkerMessageEvent": "MessageEvent",
    "XMLDocument": "!Document"};
  function getTagFirefox(o) {
    var tag = getTag(o);
    return quickMap[tag] || tag;
  }
  hooks.getTag = getTagFirefox;
}
B.aA=function(hooks) {
  if (typeof navigator != "object") return hooks;
  var userAgent = navigator.userAgent;
  if (typeof userAgent != "string") return hooks;
  if (userAgent.indexOf("Trident/") == -1) return hooks;
  var getTag = hooks.getTag;
  var quickMap = {
    "BeforeUnloadEvent": "Event",
    "DataTransfer": "Clipboard",
    "HTMLDDElement": "HTMLElement",
    "HTMLDTElement": "HTMLElement",
    "HTMLPhraseElement": "HTMLElement",
    "Position": "Geoposition"
  };
  function getTagIE(o) {
    var tag = getTag(o);
    var newTag = quickMap[tag];
    if (newTag) return newTag;
    if (tag == "Object") {
      if (window.DataView && (o instanceof window.DataView)) return "DataView";
    }
    return tag;
  }
  function prototypeForTagIE(tag) {
    var constructor = window[tag];
    if (constructor == null) return null;
    return constructor.prototype;
  }
  hooks.getTag = getTagIE;
  hooks.prototypeForTag = prototypeForTagIE;
}
B.az=function(hooks) {
  var getTag = hooks.getTag;
  var prototypeForTag = hooks.prototypeForTag;
  function getTagFixed(o) {
    var tag = getTag(o);
    if (tag == "Document") {
      if (!!o.xmlVersion) return "!Document";
      return "!HTMLDocument";
    }
    return tag;
  }
  function prototypeForTagFixed(tag) {
    if (tag == "Document") return null;
    return prototypeForTag(tag);
  }
  hooks.getTag = getTagFixed;
  hooks.prototypeForTag = prototypeForTagFixed;
}
B.U=function(hooks) { return hooks; }

B.B=new A.eG()
B.aD=new A.dp()
B.V=new A.f8()
B.aE=new A.fc()
B.I=new A.fd()
B.W=new A.fp()
B.n=new A.ft()
B.D=new A.dZ()
B.x=new A.h("#34d399")
B.X=new A.h("rgba(5, 7, 13, 0.94)")
B.Y=new A.h("#f97316")
B.E=new A.h("#a7f3d0")
B.J=new A.h("#bae6fd")
B.a1=new A.h("#a78bfa")
B.K=new A.h("#38bdf8")
B.a2=new A.h("#10b981")
B.b6=new A.eg(2,"md")
B.b7=new A.ei("pointer")
B.bF=new A.w(14,20,14,20)
B.G=new A.a8("100%")
B.f=new A.b1("flex",3,"flex")
B.w=new A.c_("space-between",5,"between")
B.bG=new A.w(14,36,14,36)
B.bt=new A.l(B.bG,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.bH=new A.w(14,56,14,56)
B.bd=new A.l(B.bH,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.bI=new A.w(14,80,14,80)
B.bb=new A.l(B.bI,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.b8=new A.l(B.bF,null,B.G,null,null,B.G,null,null,B.f,16,B.d,null,B.w,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,B.bt,B.bd,B.bb,null)
B.b9=new A.l(null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,0,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.L=new A.cU("column",2,"column")
B.ba=new A.l(null,null,B.G,null,null,null,null,null,B.f,null,B.d,null,null,null,B.L,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.v=new A.w(null,null,4,null)
B.bc=new A.l(null,B.v,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,11,800,null,0.5,B.K,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.i=new A.b1("grid",5,"grid")
B.be=new A.l(null,null,null,null,150,null,null,null,B.i,10,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.bf=new A.l(null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,"scale(1)",null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.bg=new A.l(null,B.v,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,11,800,null,0.5,B.Y,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.bh=new A.l(null,B.v,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,11,800,null,0.5,B.a1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.bi=new A.l(null,B.v,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,11,800,null,0.5,B.x,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.bj=new A.l(null,null,null,null,null,null,null,null,B.f,12,B.d,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.bT=new A.w(null,12,null,12)
B.bk=new A.l(B.bT,null,null,null,null,null,34,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,13,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.bl=new A.l(null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,"translateY(16px)",null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,0,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.bm=new A.l(null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.bn=new A.l(null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,10,800,null,null,B.x,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.bo=new A.l(null,null,null,null,null,null,null,null,B.f,12,B.d,null,null,null,null,B.H,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.bp=new A.l(null,B.v,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,11,800,null,0.5,B.a2,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.a3=new A.h("rgba(52, 211, 153, 0.08)")
B.bq=new A.l(null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,B.E,null,null,null,null,null,null,null,null,null,B.a3,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.br=new A.l(null,null,null,null,null,null,null,null,B.f,36,null,null,B.w,null,null,B.H,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.bX=new A.w(null,8,null,8)
B.bs=new A.l(B.bX,null,null,null,null,null,28,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,12,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.a4=new A.l(null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,"translateY(0)",null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.Z=new A.h("rgba(15, 23, 42, 0.72)")
B.bu=new A.l(null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,B.J,null,null,null,null,null,null,null,null,null,B.Z,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.aN=new A.h("rgba(52, 211, 153, 0.1)")
B.aO=new A.h("rgba(52, 211, 153, 0.2)")
B.ap=new A.ax(1,B.aO,"solid")
B.a5=new A.l(null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,B.E,null,null,null,null,null,null,null,null,null,B.aN,null,null,B.ap,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.aR=new A.h("rgba(14, 165, 233, 0.1)")
B.aW=new A.h("rgba(56, 189, 248, 0.32)")
B.ao=new A.ax(1,B.aW,"solid")
B.bv=new A.l(null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,B.J,null,null,null,null,null,null,null,null,null,B.aR,null,null,B.ao,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.bw=new A.l(null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,"scale(0.95)",null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,0,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.bx=new A.l(null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,B.E,null,null,null,null,null,null,null,null,null,B.Z,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.bV=new A.w(null,18,null,18)
B.by=new A.l(B.bV,null,null,null,null,null,46,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,15,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.bU=new A.w(null,14,null,14)
B.bz=new A.l(B.bU,null,null,null,null,null,40,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,14,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.bA=new A.l(null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,"translateY(-16px)",null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,0,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.bB=new A.l(null,null,null,null,260,380,null,null,B.i,14,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.bC=new A.l(null,null,null,null,null,null,null,null,B.i,2,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.j=new A.b1("block",0,"block")
B.o=new A.b1("inline-flex",4,"inlineFlex")
B.l=new A.b1("none",6,"none")
B.m=new A.w(0,0,0,0)
B.a6=new A.w(0,12,0,12)
B.bD=new A.w(11,12,11,12)
B.bE=new A.w(12,null,4,null)
B.a7=new A.w(16,16,16,16)
B.bJ=new A.w(18,18,18,18)
B.bK=new A.w(18,null,null,null)
B.bL=new A.w(1,5,1,5)
B.bM=new A.w(20,null,20,null)
B.bN=new A.w(48,null,0,null)
B.bO=new A.w(4,8,4,8)
B.bP=new A.w(6,12,6,12)
B.bQ=new A.w(6,8,6,8)
B.a8=new A.w(7,10,7,10)
B.bR=new A.w(8,10,8,10)
B.y=new A.w(8,12,8,12)
B.z=new A.w(8,null,8,null)
B.Q=new A.a8("auto")
B.bS=new A.w(null,B.Q,null,B.Q)
B.bW=new A.w(null,20,null,20)
B.bY=new A.cU("row",0,"row")
B.p=new A.aj("dark",1,"dark")
B.A=new A.aj("light",0,"light")
B.ai={bg:0,text:1,muted:2,panel:3,panelStrong:4,line:5,primary:6,accent:7,warning:8}
B.b0=new A.h("#f8fafc")
B.a_=new A.h("#0f172a")
B.aQ=new A.h("#475569")
B.a0=new A.h("#ffffff")
B.aU=new A.h("#f1f5f9")
B.aV=new A.h("rgba(148, 163, 184, 0.42)")
B.aJ=new A.h("#059669")
B.b2=new A.h("#0284c7")
B.aF=new A.h("#b45309")
B.dC=new A.x(B.ai,[B.b0,B.a_,B.aQ,B.a0,B.aU,B.aV,B.aJ,B.b2,B.aF],t.J)
B.dM={pageX:0,sectionY:1}
B.fB=new A.a8("min(1152px, calc(100% - 32px))")
B.ag=new A.x(B.dM,[B.fB,64],t.J)
B.dL={md:0,pill:1}
B.af=new A.x(B.dL,[8,9999],t.J)
B.ak={sm:0,glow:1}
B.aI=new A.h("rgba(15, 23, 42, 0.18)")
B.fz=new A.a5(14,34,-24,B.aI)
B.aT=new A.h("rgba(2, 132, 199, 0.2)")
B.fx=new A.a5(18,54,-30,B.aT)
B.dh=new A.x(B.ak,[B.fz,B.fx],t.J)
B.dO={sans:0,mono:1}
B.c1=new A.cX('Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif')
B.c2=new A.cX('ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", monospace')
B.df=new A.x(B.dO,[B.c1,B.c2],t.J)
B.N={}
B.a=new A.x(B.N,[],t.J)
B.fQ=new A.dF(B.a)
B.c0=new A.cW(B.dC,B.ag,B.af,B.dh)
B.aP=new A.h("#05070d")
B.b1=new A.h("#a8b3c5")
B.b3=new A.h("#111827")
B.aH=new A.h("rgba(51, 65, 85, 0.82)")
B.aL=new A.h("#f59e0b")
B.dB=new A.x(B.ai,[B.aP,B.a0,B.b1,B.a_,B.b3,B.aH,B.x,B.K,B.aL],t.J)
B.aK=new A.h("rgba(2, 6, 23, 0.42)")
B.fw=new A.a5(14,34,-24,B.aK)
B.aX=new A.h("rgba(56, 189, 248, 0.42)")
B.fy=new A.a5(18,54,-30,B.aX)
B.dg=new A.x(B.ak,[B.fw,B.fy],t.J)
B.c_=new A.cW(B.dB,B.ag,B.af,B.dg)
B.bZ=new A.ex(B.c0,B.c_,B.p)
B.a9=new A.d_("88% 8%")
B.aa=new A.d_("18% 0%")
B.h={d:0}
B.ds=new A.x(B.h,["M17 12C17 14.7614 14.7614 17 12 17C9.23858 17 7 14.7614 7 12C7 9.23858 9.23858 7 12 7C14.7614 7 17 9.23858 17 12Z"],t.J)
B.cs=new A.X(B.ds)
B.dw=new A.x(B.h,["M12 2V3.5M12 20.5V22M19.0708 19.0713L18.0101 18.0106M5.98926 5.98926L4.9286 4.9286M22 12H20.5M3.5 12H2M19.0713 4.92871L18.0106 5.98937M5.98975 18.0107L4.92909 19.0714"],t.J)
B.cw=new A.X(B.dw)
B.d6=s([B.cs,B.cw],t.l)
B.cg=new A.aB("sun03",B.d6)
B.dn=new A.x(B.h,["M22 12C22 17.5228 17.5228 22 12 22C6.47715 22 2 17.5228 2 12C2 6.47715 6.47715 2 12 2C17.5228 2 22 6.47715 22 12Z"],t.J)
B.co=new A.X(B.dn)
B.dq=new A.x(B.h,["M12 22C15.3137 22 18 17.5228 18 12C18 6.47715 15.3137 2 12 2"],t.J)
B.cq=new A.X(B.dq)
B.dv=new A.x(B.h,["M10 14.5C10 15.3284 9.32843 16 8.5 16C7.67157 16 7 15.3284 7 14.5C7 13.6716 7.67157 13 8.5 13C9.32843 13 10 13.6716 10 14.5Z"],t.J)
B.cv=new A.X(B.dv)
B.dx=new A.x(B.h,["M11.125 7H11M11.25 7C11.25 7.13807 11.1381 7.25 11 7.25C10.8619 7.25 10.75 7.13807 10.75 7C10.75 6.86193 10.8619 6.75 11 6.75C11.1381 6.75 11.25 6.86193 11.25 7Z"],t.J)
B.cx=new A.X(B.dx)
B.d9=s([B.co,B.cq,B.cv,B.cx],t.l)
B.ch=new A.aB("moon",B.d9)
B.dt=new A.x(B.h,["M8 17H16"],t.J)
B.ct=new A.X(B.dt)
B.dy=new A.x(B.h,["M8 13H12"],t.J)
B.cy=new A.X(B.dy)
B.du=new A.x(B.h,["M13 2.5V3C13 5.82843 13 7.24264 13.8787 8.12132C14.7574 9 16.1716 9 19 9H19.5M20 10.6569V14C20 17.7712 20 19.6569 18.8284 20.8284C17.6569 22 15.7712 22 12 22C8.22876 22 6.34315 22 5.17157 20.8284C4 19.6569 4 17.7712 4 14V9.45584C4 6.21082 4 4.58831 4.88607 3.48933C5.06508 3.26731 5.26731 3.06508 5.48933 2.88607C6.58831 2 8.21082 2 11.4558 2C12.1614 2 12.5141 2 12.8372 2.11401C12.9044 2.13772 12.9702 2.165 13.0345 2.19575C13.3436 2.34355 13.593 2.593 14.0919 3.09188L18.8284 7.82843C19.4065 8.40649 19.6955 8.69552 19.8478 9.06306C20 9.4306 20 9.83935 20 10.6569Z"],t.J)
B.cu=new A.X(B.du)
B.d0=s([B.ct,B.cy,B.cu],t.l)
B.ab=new A.aB("file02",B.d0)
B.dz=new A.x(B.h,["M15.5 7H8.5M12.499 11H8.49902"],t.J)
B.cz=new A.X(B.dz)
B.dp=new A.x(B.h,["M20 22H6C4.89543 22 4 21.1046 4 20M4 20C4 18.8954 4.89543 18 6 18H20V6C20 4.11438 20 3.17157 19.4142 2.58579C18.8284 2 17.8856 2 16 2H10C7.17157 2 5.75736 2 4.87868 2.87868C4 3.75736 4 5.17157 4 8V20Z"],t.J)
B.cp=new A.X(B.dp)
B.dr=new A.x(B.h,["M19.5 18C19.5 18 18.5 18.7628 18.5 20C18.5 21.2372 19.5 22 19.5 22"],t.J)
B.cr=new A.X(B.dr)
B.cN=s([B.cz,B.cp,B.cr],t.l)
B.ac=new A.aB("book02",B.cN)
B.dm=new A.x(B.h,["M18 9.00005C18 9.00005 13.5811 15 12 15C10.4188 15 6 9 6 9"],t.J)
B.cn=new A.X(B.dm)
B.cL=s([B.cn],t.l)
B.ci=new A.aB("chevronDown",B.cL)
B.dj=new A.x(B.h,["M18 6L12 12M12 12L6 18M12 12L18 18M12 12L6 6"],t.J)
B.ck=new A.X(B.dj)
B.cK=s([B.ck],t.l)
B.F=new A.aB("x",B.cK)
B.dk=new A.x(B.h,["M5.5 12.002H19"],t.J)
B.cl=new A.X(B.dk)
B.dl=new A.x(B.h,["M10.9999 18.002C10.9999 18.002 4.99998 13.583 4.99997 12.0019C4.99996 10.4208 11 6.00195 11 6.00195"],t.J)
B.cm=new A.X(B.dl)
B.dd=s([B.cl,B.cm],t.l)
B.cj=new A.aB("arrowLeft02",B.dd)
B.cD=new A.eH(null)
B.cE=new A.eI(null)
B.cF=new A.c_("flex-start",0,"start")
B.r=new A.c_("center",2,"center")
B.cG=s(["models","models-and-database","database","database-api","orm","orm-query","orm-relations","table-sync","seeders","cache","storage"],t.s)
B.cH=s(["websockets","jobs-and-workers","isolate","isolate-tasks","logging"],t.s)
B.f0=new A.E("flint-story","Flint Story",null)
B.ea=new A.j("flint-vs-jaspr","Flint vs Jaspr")
B.d7=s([B.ea],t.L)
B.fg=new A.E("comparisons","Comparisons",B.d7)
B.ex=new A.j("introduction","Introduction")
B.e8=new A.j("getting-started","Getting Started")
B.ew=new A.j("installation","Install")
B.eG=new A.j("create-run","Create & Run")
B.eo=new A.j("cli","CLI")
B.dS=new A.j("project-structure","Project Structure")
B.es=new A.j("building-a-feature","Building A Feature")
B.e2=new A.j("common-patterns","Common Patterns")
B.eQ=new A.j("testing","Testing")
B.da=s([B.ex,B.e8,B.ew,B.eG,B.eo,B.dS,B.es,B.e2,B.eQ],t.L)
B.fs=new A.E("start","Start",B.da)
B.eJ=new A.j("routing","Overview")
B.eZ=new A.j("route-params","Route Params")
B.ey=new A.j("query-params","Query Params")
B.eS=new A.j("request-response","Request & Response")
B.eg=new A.j("request-body","Request Body")
B.eA=new A.j("file-uploads","File Uploads")
B.eK=new A.j("route-groups","Route Groups")
B.d_=s([B.eJ,B.eZ,B.ey,B.eS,B.eg,B.eA,B.eK],t.L)
B.f7=new A.E("routing","Routing",B.d_)
B.eC=new A.j("middleware","Overview")
B.dU=new A.j("validation","Input Validation")
B.db=s([B.eC,B.dU],t.L)
B.fe=new A.E("middleware","Middleware",B.db)
B.ej=new A.j("authentication","Overview")
B.ef=new A.j("sessions","Sessions & Cookies")
B.dW=new A.j("sessions-and-cookies","Session Details")
B.eM=new A.j("security","Security")
B.eH=new A.j("security-and-utilities","Security Utilities")
B.eX=new A.j("errors","Errors & Exceptions")
B.e6=new A.j("helpers","Helpers & Utils")
B.cV=s([B.ej,B.ef,B.dW,B.eM,B.eH,B.eX,B.e6],t.L)
B.f6=new A.E("authentication","Auth & Security",B.cV)
B.eD=new A.j("models","Overview")
B.e4=new A.j("models-and-database","Models And Database")
B.eq=new A.j("database","Database")
B.eL=new A.j("database-api","Database API")
B.eF=new A.j("orm","ORM")
B.e_=new A.j("orm-query","Query")
B.dT=new A.j("orm-relations","Relations")
B.ep=new A.j("table-sync","Table Sync")
B.eN=new A.j("seeders","Seeders")
B.en=new A.j("cache","Caching")
B.eO=new A.j("storage","Storage")
B.d2=s([B.eD,B.e4,B.eq,B.eL,B.eF,B.e_,B.dT,B.ep,B.eN,B.en,B.eO],t.L)
B.f4=new A.E("data","Data",B.d2)
B.dY=new A.j("build-and-rendering","Build & Rendering")
B.eb=new A.j("frontend-ui","Frontend UI")
B.eI=new A.j("ui-widgets","UI Widgets & State")
B.eT=new A.j("views","Views")
B.dZ=new A.j("templates","Template Engine")
B.ec=new A.j("theme-mode","Light & Dark Mode")
B.cJ=s([B.dY,B.eb,B.eI,B.eT,B.dZ,B.ec],t.L)
B.f3=new A.E("ui","Web UI",B.cJ)
B.eV=new A.j("websockets","WebSockets")
B.eR=new A.j("jobs-and-workers","Jobs & Workers")
B.dV=new A.j("isolate","Isolate Tasks")
B.e7=new A.j("isolate-tasks","Isolate Details")
B.ez=new A.j("logging","Logging")
B.cW=s([B.eV,B.eR,B.dV,B.e7,B.ez],t.L)
B.fp=new A.E("background","Realtime & Workers",B.cW)
B.ei=new A.j("architecture","Architecture")
B.eB=new A.j("mail","Mail")
B.eY=new A.j("ai","AI Runtime")
B.e5=new A.j("swagger-docs","Swagger Docs")
B.eu=new A.j("swagger-and-api-docs","Swagger Details")
B.er=new A.j("deployment","Deployment")
B.cQ=s([B.ei,B.eB,B.eY,B.e5,B.eu,B.er],t.L)
B.fk=new A.E("reference","Reference",B.cQ)
B.cI=s([B.f0,B.fg,B.fs,B.f7,B.fe,B.f6,B.f4,B.f3,B.fp,B.fk],A.af("D<+(c,c,A<+(c,c)>?)>"))
B.cM=s(["mail","ai","swagger-docs","swagger-and-api-docs","deployment"],t.s)
B.aM=new A.h("rgba(16, 185, 129, 0.12)")
B.c3=new A.aa(B.aM,null)
B.c6=new A.aa(B.k,30)
B.cO=s([B.c3,B.c6],t.f)
B.aS=new A.h("rgba(14, 165, 233, 0.14)")
B.cc=new A.aa(B.aS,null)
B.c8=new A.aa(B.k,34)
B.cP=s([B.cc,B.c8],t.f)
B.aY=new A.h("rgba(56, 189, 248, 0.08)")
B.c9=new A.aa(B.aY,null)
B.cd=new A.aa(B.a3,null)
B.c4=new A.aa(B.X,null)
B.cR=s([B.c9,B.cd,B.c4],t.f)
B.cS=s(["authentication","sessions","sessions-and-cookies","security","security-and-utilities","errors","helpers"],t.s)
B.cT=s(["build-and-rendering","frontend-ui","ui-widgets","views","templates","theme-mode"],t.s)
B.f8=new A.E("flint-class","Flint Class","Core Framework")
B.f9=new A.E("request","Request","Core Framework")
B.fm=new A.E("response","Response","Core Framework")
B.f_=new A.E("router","Router","Core Framework")
B.ff=new A.E("middleware","Middleware","Core Framework")
B.fj=new A.E("model","Model","Database")
B.f1=new A.E("query-builder","Query Builder","Database")
B.fi=new A.E("migration","Migration","Database")
B.fn=new A.E("schema","Schema","Database")
B.fc=new A.E("auth","Auth Manager","Authentication")
B.fb=new A.E("guards","Auth Guards","Authentication")
B.f5=new A.E("providers","Auth Providers","Authentication")
B.fl=new A.E("components","Components","Flint UI")
B.f2=new A.E("layout","Layout","Flint UI")
B.fd=new A.E("forms","Forms","Flint UI")
B.fa=new A.E("cache","Cache","Utilities")
B.fo=new A.E("session","Session","Utilities")
B.fq=new A.E("storage","Storage","Utilities")
B.fh=new A.E("mail","Mail","Utilities")
B.fr=new A.E("validation","Validation","Utilities")
B.cU=s([B.f8,B.f9,B.fm,B.f_,B.ff,B.fj,B.f1,B.fi,B.fn,B.fc,B.fb,B.f5,B.fl,B.f2,B.fd,B.fa,B.fo,B.fq,B.fh,B.fr],A.af("D<+(c,c,c)>"))
B.cY=s([],A.af("D<~(cV)>"))
B.ae=s([],t.Y)
B.cZ=s([],A.af("D<R<c,@>>"))
B.fP=s([],t.O)
B.cX=s([],A.af("D<mF>"))
B.e=s([],A.af("D<o?>"))
B.d1=s(["introduction","getting-started","installation","create-run","cli","project-structure","building-a-feature","common-patterns","testing"],t.s)
B.aZ=new A.h("rgba(56, 189, 248, 0.16)")
B.ca=new A.aa(B.aZ,null)
B.c7=new A.aa(B.k,32)
B.d3=s([B.ca,B.c7],t.f)
B.d4=s(["middleware","validation"],t.s)
B.b_=new A.h("rgba(56, 189, 248, 0.24)")
B.cb=new A.aa(B.b_,null)
B.b4=new A.h("rgba(52, 211, 153, 0.18)")
B.ce=new A.aa(B.b4,null)
B.d5=s([B.cb,B.ce],t.f)
B.d8=s(["routing","route-params","query-params","request-response","request-body","file-uploads","route-groups"],t.s)
B.b5=new A.h("rgba(52, 211, 153, 0.12)")
B.cf=new A.aa(B.b5,null)
B.c5=new A.aa(B.k,28)
B.dc=s([B.cf,B.c5],t.f)
B.dN={display:0,"max-width":1}
B.de=new A.x(B.dN,["block","100%"],t.J)
B.dI={display:0,"flex-direction":1}
B.di=new A.x(B.dI,["flex","row"],t.J)
B.dA=new A.x(B.N,[],A.af("x<c,l>"))
B.ah=new A.x(B.N,[],A.af("x<c,@>"))
B.dP={style:0}
B.dK={width:0,"max-width":1,"overflow-x":2}
B.dE=new A.x(B.dK,["100%","100%","hidden"],t.p)
B.dD=new A.x(B.dP,[B.dE],t.J)
B.dH={position:0,inset:1,display:2,width:3,height:4,padding:5,margin:6,border:7,"border-radius":8,background:9,appearance:10,cursor:11}
B.M=new A.x(B.dH,["absolute","0","block","100%","100%","0","0","0","0","rgba(2, 6, 23, 0.78)","none","pointer"],t.p)
B.aj={"aria-label":0}
B.dF=new A.x(B.aj,["Close API navigation"],t.J)
B.dG=new A.x(B.aj,["Close guide navigation"],t.J)
B.O=new A.c9("absolute",2,"absolute")
B.P=new A.c9("fixed",3,"fixed")
B.dR=new A.c9("sticky",4,"sticky")
B.dX=new A.j("/client","Flint Client SDK")
B.e0=new A.j("/ai","Flint AI Engine")
B.e1=new A.j("/fullstack","Flint Dart (Fullstack)")
B.e3=new A.j("/fullstack/whats-new","What's New")
B.e9=new A.j("https://github.com/flint-dart/flint_dart/discussions","Discussions")
B.ed=new A.j("/fullstack/changelog","Fullstack Changelog")
B.ee=new A.j("/mcp","Flint MCP Server")
B.eh=new A.j("/examples","Examples")
B.ek=new A.j("https://github.com/flint-dart/flint_dart/issues","Issues")
B.el=new A.j("/fullstack/guides","Guides")
B.em=new A.j("https://github.com/flint-dart/flint_dart/pulls","Pull requests")
B.et=new A.j("/showcase","Built with Flint")
B.ev=new A.j("/blog","Blog")
B.eE=new A.j("/fullstack/api","API Reference")
B.eP=new A.j("/dart","Dart Lessons")
B.eU=new A.j("/showcase/submit","Submit a build")
B.eW=new A.j("/questions","Questions")
B.dQ={flex:0,"flex-grow":1,"flex-shrink":2,"font-weight":3,"line-height":4,opacity:5,"z-index":6}
B.ft=new A.bt(B.dQ,7,t.R)
B.dJ={svg:0,path:1,line:2,polyline:3,polygon:4,circle:5,rect:6,ellipse:7,title:8,g:9}
B.fu=new A.bt(B.dJ,10,t.R)
B.fv=new A.a5(1,0,0,B.k)
B.fA=new A.a8("100vh")
B.t=new A.dG(0,"neutral")
B.fR=new A.dG(1,"primary")
B.R=new A.fq("ease")
B.fC=A.av("my")
B.fD=A.av("mz")
B.fE=A.av("kb")
B.fF=A.av("kc")
B.fG=A.av("kd")
B.fH=A.av("ke")
B.fI=A.av("kf")
B.fJ=A.av("o")
B.fK=A.av("kB")
B.fL=A.av("kC")
B.fM=A.av("kD")
B.fN=A.av("kE")})();(function staticFields(){$.fO=null
$.an=A.m([],t.f)
$.iE=null
$.im=null
$.il=null
$.jo=null
$.jj=null
$.js=null
$.hh=null
$.hn=null
$.ia=null
$.fS=A.m([],A.af("D<A<o>?>"))
$.bF=null
$.cE=null
$.cF=null
$.i2=!1
$.P=B.n
$.jf=A.eL(t.N)
$.je=A.eL(t.N)})();(function lazyInitializers(){var s=hunkHelpers.lazyFinal
s($,"mB","jA",()=>A.hi("_$dart_dartClosure"))
s($,"mA","ih",()=>A.hi("_$dart_dartClosure_dartJSInterop"))
s($,"mV","jM",()=>A.m([new J.d5()],A.af("D<cd>")))
s($,"mG","jB",()=>A.aI(A.fs({
toString:function(){return"$receiver$"}})))
s($,"mH","jC",()=>A.aI(A.fs({$method$:null,
toString:function(){return"$receiver$"}})))
s($,"mI","jD",()=>A.aI(A.fs(null)))
s($,"mJ","jE",()=>A.aI(function(){var $argumentsExpr$="$arguments$"
try{null.$method$($argumentsExpr$)}catch(r){return r.message}}()))
s($,"mM","jH",()=>A.aI(A.fs(void 0)))
s($,"mN","jI",()=>A.aI(function(){var $argumentsExpr$="$arguments$"
try{(void 0).$method$($argumentsExpr$)}catch(r){return r.message}}()))
s($,"mL","jG",()=>A.aI(A.iM(null)))
s($,"mK","jF",()=>A.aI(function(){try{null.$method$}catch(r){return r.message}}()))
s($,"mP","jK",()=>A.aI(A.iM(void 0)))
s($,"mO","jJ",()=>A.aI(function(){try{(void 0).$method$}catch(r){return r.message}}()))
s($,"mQ","ii",()=>A.kF())
s($,"mU","hB",()=>A.jq(B.fJ))
s($,"mS","hA",()=>new A.cS(new WeakMap(),A.af("cS<R<c,aN>>")))
s($,"mZ","jQ",()=>{var r=null
return A.a(r,B.d,r,r,r,r,r,A.a0(B.k),r,r,r,r,r,r,r,r,r,r,B.b7,r,r,r,B.o,r,r,r,r,r,r,r,r,r,r,r,600,8,r,r,r,r,r,r,B.r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,"none",r,r,r,r,r,r,8,r,r,r,r,r,r,r,r,B.W,r,r,r,r,A.kz(A.m([A.hQ("color",120,B.R),A.hQ("background",120,B.R),A.hQ("border-color",120,B.R)],A.af("D<au>"))),r,r,r,r,r,r,r)})
s($,"n0","hC",()=>new A.ew(new A.dw(B.A,A.eL(A.af("~(aj)")),A.af("dw<aj>"))))
s($,"n_","jR",()=>{var r,q=null,p=A.a(q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,B.aw,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q),o=A.a(q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,B.aE,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q),n=A.dE("bg",q),m=t.f,l=A.a(q,q,q,q,q,A.e8(A.m([A.ez(B.aa,B.cP),A.ez(B.a9,B.cO),A.hD("#f8fafc")],m)),q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q)
m=A.a(q,q,q,q,q,A.e8(A.m([A.ez(B.aa,B.d3),A.ez(B.a9,B.dc),A.hD("#05070d")],m)),q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q)
l=A.a(q,q,q,q,q,n,q,q,q,q,q,q,q,q,q,q,q,A.dE("text",q),q,q,m,q,q,q,q,q,q,q,q,q,q,q,A.kA("font.sans",q),q,q,q,q,q,q,q,q,q,q,q,q,q,q,l,q,B.m,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q)
m=A.a(q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,A.hD("inherit"),q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,B.W,q,q,q,q,q,q,q,q,q,q,q,q)
n=t.q
r=A.af("D<al>")
return A.iH(p,l,o,A.m([A.dA("flint-docs-rise",A.m([A.hK(A.a(q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,0,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,A.dC(22),q,q,q,q,q,q,q,q)),A.hL(A.a(q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,1,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,A.dC(0),q,q,q,q,q,q,q,q))],n)),A.dA("flint-docs-float",A.m([A.c0(0,A.a(q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,A.hP(A.m([A.dC(0),A.dB(0)],r)),q,q,q,q,q,q,q,q)),A.c0(50,A.a(q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,A.hP(A.m([A.dC(-16),A.dB("3deg")],r)),q,q,q,q,q,q,q,q)),A.c0(100,A.a(q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,A.hP(A.m([A.dC(0),A.dB(0)],r)),q,q,q,q,q,q,q,q))],n)),A.dA("flint-docs-orbit",A.m([A.hK(A.a(q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,A.dB(0),q,q,q,q,q,q,q,q)),A.hL(A.a(q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,A.dB("360deg"),q,q,q,q,q,q,q,q))],n)),A.dA("flint-docs-scan",A.m([A.hK(A.a(q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,A.iL(A.iJ(-120)),q,q,q,q,q,q,q,q)),A.hL(A.a(q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,A.iL(A.iJ(120)),q,q,q,q,q,q,q,q))],n)),A.dA("flint-docs-pulse",A.m([A.c0(0,A.a(q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,0.42,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q)),A.c0(50,A.a(q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,0.86,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q)),A.c0(100,A.a(q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,0.42,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q))],n))],t.O),m,"flint-docs-root",q,B.bZ)})
s($,"mY","jP",()=>{var r=null,q=A.hE(16,0)
return A.a(r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,B.i,r,r,r,r,r,r,r,r,r,r,r,r,8,r,r,r,r,r,r,r,r,r,r,r,r,r,A.k8(0,r,16),r,r,1152,r,r,r,r,r,r,r,r,r,r,q,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r)})
s($,"mX","jO",()=>{var r=null,q=A.hE(16,12),p=A.aA(A.ef(52,211,153,0.4),"solid",1)
return A.a(r,r,r,r,r,A.ef(52,211,153,0.1),r,p,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,q,r,12,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r)})
s($,"mT","jL",()=>{var r=null,q=A.hE(16,12),p=A.aA(A.ef(248,113,113,0.4),"solid",1)
return A.a(r,r,r,r,r,A.ef(248,113,113,0.1),r,p,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,q,r,12,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r)})
s($,"mR","ij",()=>{var r=null
return A.a(r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,A.dE("text",r),r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,14,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,A.k7(0),r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r)})
s($,"mW","jN",()=>{var r=null
return A.a(r,r,r,r,r,A.dE("bg",r),r,r,r,r,r,r,r,r,r,r,r,A.dE("text",r),r,r,r,r,B.f,r,r,r,B.L,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,B.fA,0,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,B.G,r,r,r,r)})})();(function nativeSupport(){!function(){var s=function(a){var m={}
m[a]=1
return Object.keys(hunkHelpers.convertToFastObject(m))[0]}
v.getIsolateTag=function(a){return s("___dart_"+a+v.isolateTag)}
var r="___dart_isolate_tags_"
var q=Object[r]||(Object[r]=Object.create(null))
var p="_ZxYxX"
for(var o=0;;o++){var n=s(p+"_"+o+"_")
if(!(n in q)){q[n]=1
v.isolateTag=n
break}}v.dispatchPropertyName=v.getIsolateTag("dispatch_record")}()
hunkHelpers.setOrUpdateInterceptorsByTag({ArrayBuffer:A.bw,SharedArrayBuffer:A.bw,ArrayBufferView:A.c6,DataView:A.de,Float32Array:A.df,Float64Array:A.dg,Int16Array:A.dh,Int32Array:A.di,Int8Array:A.dj,Uint16Array:A.dk,Uint32Array:A.dl,Uint8ClampedArray:A.c7,CanvasPixelArray:A.c7,Uint8Array:A.dm})
hunkHelpers.setOrUpdateLeafTags({ArrayBuffer:true,SharedArrayBuffer:true,ArrayBufferView:false,DataView:true,Float32Array:true,Float64Array:true,Int16Array:true,Int32Array:true,Int8Array:true,Uint16Array:true,Uint32Array:true,Uint8ClampedArray:true,CanvasPixelArray:true,Uint8Array:false})
A.bx.$nativeSuperclassTag="ArrayBufferView"
A.ct.$nativeSuperclassTag="ArrayBufferView"
A.cu.$nativeSuperclassTag="ArrayBufferView"
A.c4.$nativeSuperclassTag="ArrayBufferView"
A.cv.$nativeSuperclassTag="ArrayBufferView"
A.cw.$nativeSuperclassTag="ArrayBufferView"
A.c5.$nativeSuperclassTag="ArrayBufferView"})()
Function.prototype.$1=function(a){return this(a)}
Function.prototype.$2=function(a,b){return this(a,b)}
Function.prototype.$0=function(){return this()}
Function.prototype.$3=function(a,b,c){return this(a,b,c)}
Function.prototype.$4=function(a,b,c,d){return this(a,b,c,d)}
Function.prototype.$5=function(a,b,c,d,e){return this(a,b,c,d,e)}
Function.prototype.$6=function(a,b,c,d,e,f){return this(a,b,c,d,e,f)}
Function.prototype.$1$1=function(a){return this(a)}
Function.prototype.$2$1=function(a){return this(a)}
Function.prototype.$1$0=function(){return this()}
Function.prototype.$2$0=function(){return this()}
convertAllToFastObject(w)
convertToFastObject($);(function(a){if(typeof document==="undefined"){a(null)
return}if(typeof document.currentScript!="undefined"){a(document.currentScript)
return}var s=document.scripts
function onLoad(b){for(var q=0;q<s.length;++q){s[q].removeEventListener("load",onLoad,false)}a(b.target)}for(var r=0;r<s.length;++r){s[r].addEventListener("load",onLoad,false)}})(function(a){v.currentScript=a
var s=A.mn
if(typeof dartMainRunner==="function"){dartMainRunner(s,[])}else{s([])}})})()
//# sourceMappingURL=changelog.64120dac3f4d.dart.js.map
