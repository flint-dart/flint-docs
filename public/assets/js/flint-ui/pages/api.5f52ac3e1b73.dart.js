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
if(a[b]!==s){A.mj(b)}a[b]=r}var q=a[b]
a[c]=function(){return q}
return q}}function makeConstList(a,b){if(b!=null)A.m(a,b)
a.$flags=7
return a}function convertToFastObject(a){function t(){}t.prototype=a
new t()
return a}function convertAllToFastObject(a){for(var s=0;s<a.length;++s){convertToFastObject(a[s])}}var y=0
function instanceTearOffGetter(a,b){var s=null
return a?function(c){if(s===null)s=A.i0(b)
return new s(c,this)}:function(){if(s===null)s=A.i0(b)
return new s(this,null)}}function staticTearOffGetter(a){var s=null
return function(){if(s===null)s=A.i0(a).prototype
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
i5(a,b,c,d){return{i:a,p:b,e:c,x:d}},
i2(a){var s,r,q,p,o,n="_$dart_js",m=a[v.dispatchPropertyName]
if(m==null)if($.i3==null){A.m6()
m=a[v.dispatchPropertyName]}if(m!=null){s=m.p
if(!1===s)return m.i
if(!0===s)return a
r=Object.getPrototypeOf(a)
if(s===r)return m.i
if(m.e===r)throw A.k(A.hL("Return interceptor for "+A.z(s(a,m))))}q=a.constructor
if(q==null)p=null
else{o=$.fD
if(o==null)o=$.fD=A.hc(n)
p=q[o]}if(p!=null)return p
p=A.mc(a)
if(p!=null)return p
if(typeof a=="function")return B.cD
s=Object.getPrototypeOf(a)
if(s==null)return B.an
if(s===Object.prototype)return B.an
if(typeof q=="function"){o=$.fD
if(o==null)o=$.fD=A.hc(n)
Object.defineProperty(q,o,{value:B.S,enumerable:false,writable:true,configurable:true})
return B.S}return B.S},
k7(a,b){if(a<0||a>4294967295)throw A.k(A.c9(a,0,4294967295,"length",null))
return J.k9(new Array(a),b)},
k8(a,b){if(a<0)throw A.k(A.cE("Length must be a non-negative integer: "+a,null))
return A.m(new Array(a),b.h("F<0>"))},
k9(a,b){var s=A.m(a,b.h("F<0>"))
s.$flags=1
return s},
io(a){if(a<256)switch(a){case 9:case 10:case 11:case 12:case 13:case 32:case 133:case 160:return!0
default:return!1}switch(a){case 5760:case 8192:case 8193:case 8194:case 8195:case 8196:case 8197:case 8198:case 8199:case 8200:case 8201:case 8202:case 8232:case 8233:case 8239:case 8287:case 12288:case 65279:return!0
default:return!1}},
ka(a,b){var s,r
for(s=a.length;b<s;){r=a.charCodeAt(b)
if(r!==32&&r!==13&&!J.io(r))break;++b}return b},
kb(a,b){var s,r,q
for(s=a.length;b>0;b=r){r=b-1
if(!(r<s))return A.E(a,r)
q=a.charCodeAt(r)
if(q!==32&&q!==13&&!J.io(q))break}return b},
ai(a){if(typeof a=="number"){if(Math.floor(a)==a)return J.bP.prototype
return J.d3.prototype}if(typeof a=="string")return J.b4.prototype
if(a==null)return J.bQ.prototype
if(typeof a=="boolean")return J.d2.prototype
if(Array.isArray(a))return J.F.prototype
if(typeof a!="object"){if(typeof a=="function")return J.aQ.prototype
if(typeof a=="symbol")return J.bV.prototype
if(typeof a=="bigint")return J.bT.prototype
return a}if(a instanceof A.p)return a
return J.i2(a)},
ha(a){if(typeof a=="string")return J.b4.prototype
if(a==null)return a
if(Array.isArray(a))return J.F.prototype
if(typeof a!="object"){if(typeof a=="function")return J.aQ.prototype
if(typeof a=="symbol")return J.bV.prototype
if(typeof a=="bigint")return J.bT.prototype
return a}if(a instanceof A.p)return a
return J.i2(a)},
hb(a){if(a==null)return a
if(Array.isArray(a))return J.F.prototype
if(typeof a!="object"){if(typeof a=="function")return J.aQ.prototype
if(typeof a=="symbol")return J.bV.prototype
if(typeof a=="bigint")return J.bT.prototype
return a}if(a instanceof A.p)return a
return J.i2(a)},
m2(a){if(typeof a=="string")return J.b4.prototype
if(a==null)return a
if(!(a instanceof A.p))return J.b8.prototype
return a},
m3(a){if(a==null)return a
if(!(a instanceof A.p))return J.b8.prototype
return a},
Y(a,b){if(a==null)return b==null
if(typeof a!="object")return b!=null&&a===b
return J.ai(a).E(a,b)},
jJ(a,b){if(typeof b==="number")if(Array.isArray(a)||typeof a=="string"||A.m9(a,a[v.dispatchPropertyName]))if(b>>>0===b&&b<a.length)return a[b]
return J.ha(a).k(a,b)},
jK(a,b){return J.m2(a).bW(a,b)},
jL(a,b){return J.hb(a).P(a,b)},
az(a){return J.ai(a).gD(a)},
bn(a){return J.hb(a).gu(a)},
dY(a){return J.ha(a).gp(a)},
jM(a){return J.ai(a).gH(a)},
jN(a,b,c){return J.hb(a).Y(a,b,c)},
jO(a,b){return J.m3(a).a_(a,b)},
x(a){return J.ai(a).j(a)},
d0:function d0(){},
d2:function d2(){},
bQ:function bQ(){},
bU:function bU(){},
aR:function aR(){},
dl:function dl(){},
b8:function b8(){},
aQ:function aQ(){},
bT:function bT(){},
bV:function bV(){},
F:function F(a){this.$ti=a},
d1:function d1(){},
et:function et(a){this.$ti=a},
aZ:function aZ(a,b,c){var _=this
_.a=a
_.b=b
_.c=0
_.d=null
_.$ti=c},
bR:function bR(){},
bP:function bP(){},
d3:function d3(){},
b4:function b4(){}},A={hB:function hB(){},
kc(a){return new A.d6("Field '"+a+"' has been assigned during initialization.")},
aW(a,b){a=a+b&536870911
a=a+((a&524287)<<10)&536870911
return a^a>>>6},
hK(a){a=a+((a&67108863)<<3)&536870911
a^=a>>>11
return a+((a&16383)<<15)&536870911},
i_(a,b,c){return a},
i4(a){var s,r
for(s=$.ao.length,r=0;r<s;++r)if(a===$.ao[r])return!0
return!1},
eD(a,b,c,d){if(t.gw.b(a))return new A.b1(a,b,c.h("@<0>").v(d).h("b1<1,2>"))
return new A.X(a,b,c.h("@<0>").v(d).h("X<1,2>"))},
k4(){return new A.b7("No element")},
d6:function d6(a){this.a=a},
bK:function bK(a){this.a=a},
f2:function f2(){},
o:function o(){},
ab:function ab(){},
aF:function aF(a,b,c){var _=this
_.a=a
_.b=b
_.c=0
_.d=null
_.$ti=c},
X:function X(a,b,c){this.a=a
this.b=b
this.$ti=c},
b1:function b1(a,b,c){this.a=a
this.b=b
this.$ti=c},
c1:function c1(a,b,c){var _=this
_.a=null
_.b=a
_.c=b
_.$ti=c},
N:function N(a,b,c){this.a=a
this.b=b
this.$ti=c},
a3:function a3(a,b,c){this.a=a
this.b=b
this.$ti=c},
b9:function b9(a,b,c){this.a=a
this.b=b
this.$ti=c},
ad:function ad(){},
cf:function cf(){},
by:function by(){},
ii(){throw A.k(A.dF("Cannot modify unmodifiable Map"))},
jq(a){var s=A.jp(a)
if(s!=null)return s
return"minified:"+a},
m9(a,b){var s
if(b!=null){s=b.x
if(s!=null)return s}return t.aU.b(a)},
z(a){var s
if(typeof a=="string")return a
if(typeof a=="number"){if(a!==0)return""+a}else if(!0===a)return"true"
else if(!1===a)return"false"
else if(a==null)return"null"
s=J.x(a)
return s},
dm(a){var s,r=$.iw
if(r==null)r=$.iw=Symbol("identityHashCode")
s=a[r]
if(s==null){s=Math.random()*0x3fffffff|0
a[r]=s}return s},
dn(a){var s,r,q,p
if(a instanceof A.p)return A.an(A.bj(a),null)
s=J.ai(a)
if(s===B.cC||s===B.cE||t.ak.b(a)){r=B.T(a)
if(r!=="Object"&&r!=="")return r
q=a.constructor
if(typeof q=="function"){p=q.name
if(typeof p=="string"&&p!=="Object"&&p!=="")return p}}return A.an(A.bj(a),null)},
ix(a){var s,r,q
if(a==null||typeof a=="number"||A.hV(a))return J.x(a)
if(typeof a=="string")return JSON.stringify(a)
if(a instanceof A.aM)return a.j(0)
if(a instanceof A.aK)return a.bT(!0)
s=$.jD()
for(r=0;r<1;++r){q=s[r].dO(a)
if(q!=null)return q}return"Instance of '"+A.dn(a)+"'"},
a8(a){var s
if(a<=65535)return String.fromCharCode(a)
if(a<=1114111){s=a-65536
return String.fromCharCode((B.r.bQ(s,10)|55296)>>>0,s&1023|56320)}throw A.k(A.c9(a,0,1114111,null,null))},
kf(a){var s=a.$thrownJsError
if(s==null)return null
return A.bi(s)},
iy(a,b){var s
if(a.$thrownJsError==null){s=new Error()
A.a5(a,s)
a.$thrownJsError=s
s.stack=b.j(0)}},
E(a,b){if(a==null)J.dY(a)
throw A.k(A.h8(a,b))},
h8(a,b){var s,r="index"
if(!A.j1(b))return new A.aC(!0,b,r,null)
s=A.K(J.dY(a))
if(b<0||b>=s)return A.im(b,s,a,r)
return A.kg(b,r)},
k(a){return A.a5(a,new Error())},
a5(a,b){var s
if(a==null)a=new A.aI()
b.dartException=a
s=A.ml
if("defineProperty" in Object){Object.defineProperty(b,"message",{get:s})
b.name=""}else b.toString=s
return b},
ml(){return J.x(this.dartException)},
bm(a,b){throw A.a5(a,b==null?new Error():b)},
dX(a,b,c){var s
if(b==null)b=0
if(c==null)c=0
s=Error()
A.bm(A.l1(a,b,c),s)},
l1(a,b,c){var s,r,q,p,o,n,m,l,k
if(typeof b=="string")s=b
else{r="[]=;add;removeWhere;retainWhere;removeRange;setRange;setInt8;setInt16;setInt32;setUint8;setUint16;setUint32;setFloat32;setFloat64".split(";")
q=r.length
p=b
if(p>q){c=p/q|0
p%=q}s=r[p]}o=typeof c=="string"?c:"modify;remove from;add to".split(";")[c]
n=t.e.b(a)?"list":"ByteData"
m=a.$flags|0
l="a "
if((m&4)!==0)k="constant "
else if((m&2)!==0){k="unmodifiable "
l="an "}else k=(m&1)!==0?"fixed-length ":""
return new A.cg("'"+s+"': Cannot "+o+" "+l+k+n)},
hs(a){throw A.k(A.af(a))},
aJ(a){var s,r,q,p,o,n
a=A.jk(a.replace(String({}),"$receiver$"))
s=a.match(/\\\$[a-zA-Z]+\\\$/g)
if(s==null)s=A.m([],t.s)
r=s.indexOf("\\$arguments\\$")
q=s.indexOf("\\$argumentsExpr\\$")
p=s.indexOf("\\$expr\\$")
o=s.indexOf("\\$method\\$")
n=s.indexOf("\\$receiver\\$")
return new A.fg(a.replace(new RegExp("\\\\\\$arguments\\\\\\$","g"),"((?:x|[^x])*)").replace(new RegExp("\\\\\\$argumentsExpr\\\\\\$","g"),"((?:x|[^x])*)").replace(new RegExp("\\\\\\$expr\\\\\\$","g"),"((?:x|[^x])*)").replace(new RegExp("\\\\\\$method\\\\\\$","g"),"((?:x|[^x])*)").replace(new RegExp("\\\\\\$receiver\\\\\\$","g"),"((?:x|[^x])*)"),r,q,p,o,n)},
fh(a){return function($expr$){var $argumentsExpr$="$arguments$"
try{$expr$.$method$($argumentsExpr$)}catch(s){return s.message}}(a)},
iE(a){return function($expr$){try{$expr$.$method$}catch(s){return s.message}}(a)},
hC(a,b){var s=b==null,r=s?null:b.method
return new A.d4(a,r,s?null:b.receiver)},
aL(a){var s
if(a==null)return new A.eY(a)
if(a instanceof A.bN){s=a.a
return A.aY(a,s==null?A.ah(s):s)}if(typeof a!=="object")return a
if("dartException" in a)return A.aY(a,a.dartException)
return A.lM(a)},
aY(a,b){if(t.C.b(b))if(b.$thrownJsError==null)b.$thrownJsError=a
return b},
lM(a){var s,r,q,p,o,n,m,l,k,j,i,h,g
if(!("message" in a))return a
s=a.message
if("number" in a&&typeof a.number=="number"){r=a.number
q=r&65535
if((B.r.bQ(r,16)&8191)===10)switch(q){case 438:return A.aY(a,A.hC(A.z(s)+" (Error "+q+")",null))
case 445:case 5007:A.z(s)
return A.aY(a,new A.c6())}}if(a instanceof TypeError){p=$.js()
o=$.jt()
n=$.ju()
m=$.jv()
l=$.jy()
k=$.jz()
j=$.jx()
$.jw()
i=$.jB()
h=$.jA()
g=p.R(s)
if(g!=null)return A.aY(a,A.hC(A.v(s),g))
else{g=o.R(s)
if(g!=null){g.method="call"
return A.aY(a,A.hC(A.v(s),g))}else if(n.R(s)!=null||m.R(s)!=null||l.R(s)!=null||k.R(s)!=null||j.R(s)!=null||m.R(s)!=null||i.R(s)!=null||h.R(s)!=null){A.v(s)
return A.aY(a,new A.c6())}}return A.aY(a,new A.dE(typeof s=="string"?s:""))}if(a instanceof RangeError){if(typeof s=="string"&&s.indexOf("call stack")!==-1)return new A.ce()
s=function(b){try{return String(b)}catch(f){}return null}(a)
return A.aY(a,new A.aC(!1,null,null,typeof s=="string"?s.replace(/^RangeError:\s*/,""):s))}if(typeof InternalError=="function"&&a instanceof InternalError)if(typeof s=="string"&&s==="too much recursion")return new A.ce()
return a},
bi(a){var s
if(a instanceof A.bN)return a.b
if(a==null)return new A.ct(a)
s=a.$cachedTrace
if(s!=null)return s
s=new A.ct(a)
if(typeof a==="object")a.$cachedTrace=s
return s},
jh(a){if(a==null)return J.az(a)
if(typeof a=="object")return A.dm(a)
return J.az(a)},
m0(a,b){var s,r,q,p=a.length
for(s=0;s<p;s=q){r=s+1
q=r+1
b.i(0,a[s],a[r])}return b},
m1(a,b){var s,r=a.length
for(s=0;s<r;++s)b.B(0,a[s])
return b},
lf(a,b,c,d,e,f){t.Z.a(a)
switch(A.K(b)){case 0:return a.$0()
case 1:return a.$1(c)
case 2:return a.$2(c,d)
case 3:return a.$3(c,d,e)
case 4:return a.$4(c,d,e,f)}throw A.k(new A.fs("Unsupported number of arguments for wrapped closure"))},
h3(a,b){var s=a.$identity
if(!!s)return s
s=A.lW(a,b)
a.$identity=s
return s},
lW(a,b){var s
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
return function(c,d,e){return function(f,g,h,i){return e(c,d,f,g,h,i)}}(a,b,A.lf)},
jV(a2){var s,r,q,p,o,n,m,l,k,j,i=a2.co,h=a2.iS,g=a2.iI,f=a2.nDA,e=a2.aI,d=a2.fs,c=a2.cs,b=d[0],a=c[0],a0=i[b],a1=a2.fT
a1.toString
s=h?Object.create(new A.dt().constructor.prototype):Object.create(new A.bp(null,null).constructor.prototype)
s.$initialize=s.constructor
r=h?function static_tear_off(){this.$initialize()}:function tear_off(a3,a4){this.$initialize(a3,a4)}
s.constructor=r
r.prototype=s
s.$_name=b
s.$_target=a0
q=!h
if(q)p=A.ih(b,a0,g,f)
else{s.$static_name=b
p=a0}s.$S=A.jR(a1,h,g)
s[a]=p
for(o=p,n=1;n<d.length;++n){m=d[n]
if(typeof m=="string"){l=i[m]
k=m
m=l}else k=""
j=c[n]
if(j!=null){if(q)m=A.ih(k,m,g,f)
s[j]=m}if(n===e)o=m}s.$C=o
s.$R=a2.rC
s.$D=a2.dV
return r},
jR(a,b,c){if(typeof a=="number")return a
if(typeof a=="string"){if(b)throw A.k("Cannot compute signature for static tearoff.")
return function(d,e){return function(){return e(this,d)}}(a,A.jP)}throw A.k("Error in functionType of tearoff")},
jS(a,b,c,d){var s=A.ig
switch(b?-1:a){case 0:return function(e,f){return function(){return f(this)[e]()}}(c,s)
case 1:return function(e,f){return function(g){return f(this)[e](g)}}(c,s)
case 2:return function(e,f){return function(g,h){return f(this)[e](g,h)}}(c,s)
case 3:return function(e,f){return function(g,h,i){return f(this)[e](g,h,i)}}(c,s)
case 4:return function(e,f){return function(g,h,i,j){return f(this)[e](g,h,i,j)}}(c,s)
case 5:return function(e,f){return function(g,h,i,j,k){return f(this)[e](g,h,i,j,k)}}(c,s)
default:return function(e,f){return function(){return e.apply(f(this),arguments)}}(d,s)}},
ih(a,b,c,d){if(c)return A.jU(a,b,d)
return A.jS(b.length,d,a,b)},
jT(a,b,c,d){var s=A.ig,r=A.jQ
switch(b?-1:a){case 0:throw A.k(new A.dr("Intercepted function with no arguments."))
case 1:return function(e,f,g){return function(){return f(this)[e](g(this))}}(c,r,s)
case 2:return function(e,f,g){return function(h){return f(this)[e](g(this),h)}}(c,r,s)
case 3:return function(e,f,g){return function(h,i){return f(this)[e](g(this),h,i)}}(c,r,s)
case 4:return function(e,f,g){return function(h,i,j){return f(this)[e](g(this),h,i,j)}}(c,r,s)
case 5:return function(e,f,g){return function(h,i,j,k){return f(this)[e](g(this),h,i,j,k)}}(c,r,s)
case 6:return function(e,f,g){return function(h,i,j,k,l){return f(this)[e](g(this),h,i,j,k,l)}}(c,r,s)
default:return function(e,f,g){return function(){var q=[g(this)]
Array.prototype.push.apply(q,arguments)
return e.apply(f(this),q)}}(d,r,s)}},
jU(a,b,c){var s,r
if($.id==null)$.id=A.ic("interceptor")
if($.ie==null)$.ie=A.ic("receiver")
s=b.length
r=A.jT(s,c,a,b)
return r},
i0(a){return A.jV(a)},
jP(a,b){return A.cy(v.typeUniverse,A.bj(a.a),b)},
ig(a){return a.a},
jQ(a){return a.b},
ic(a){var s,r,q,p=new A.bp("receiver","interceptor"),o=Object.getOwnPropertyNames(p)
o.$flags=1
s=o
for(o=s.length,r=0;r<o;++r){q=s[r]
if(p[q]===a)return q}throw A.k(A.cE("Field name "+a+" not found.",null))},
hc(a){return v.getIsolateTag(a)},
mc(a){var s,r,q,p,o,n=A.v($.jf.$1(a)),m=$.h9[n]
if(m!=null){Object.defineProperty(a,v.dispatchPropertyName,{value:m,enumerable:false,writable:true,configurable:true})
return m.i}s=$.hg[n]
if(s!=null)return s
r=v.interceptorsByTag[n]
if(r==null){q=A.as($.ja.$2(a,n))
if(q!=null){m=$.h9[q]
if(m!=null){Object.defineProperty(a,v.dispatchPropertyName,{value:m,enumerable:false,writable:true,configurable:true})
return m.i}s=$.hg[q]
if(s!=null)return s
r=v.interceptorsByTag[q]
n=q}}if(r==null)return null
s=r.prototype
p=n[0]
if(p==="!"){m=A.hk(s)
$.h9[n]=m
Object.defineProperty(a,v.dispatchPropertyName,{value:m,enumerable:false,writable:true,configurable:true})
return m.i}if(p==="~"){$.hg[n]=s
return s}if(p==="-"){o=A.hk(s)
Object.defineProperty(Object.getPrototypeOf(a),v.dispatchPropertyName,{value:o,enumerable:false,writable:true,configurable:true})
return o.i}if(p==="+")return A.ji(a,s)
if(p==="*")throw A.k(A.hL(n))
if(v.leafTags[n]===true){o=A.hk(s)
Object.defineProperty(Object.getPrototypeOf(a),v.dispatchPropertyName,{value:o,enumerable:false,writable:true,configurable:true})
return o.i}else return A.ji(a,s)},
ji(a,b){var s=Object.getPrototypeOf(a)
Object.defineProperty(s,v.dispatchPropertyName,{value:J.i5(b,s,null,null),enumerable:false,writable:true,configurable:true})
return b},
hk(a){return J.i5(a,!1,null,!!a.$ial)},
me(a,b,c){var s=b.prototype
if(v.leafTags[a]===true)return A.hk(s)
else return J.i5(s,c,null,null)},
m6(){if(!0===$.i3)return
$.i3=!0
A.m7()},
m7(){var s,r,q,p,o,n,m,l
$.h9=Object.create(null)
$.hg=Object.create(null)
A.m5()
s=v.interceptorsByTag
r=Object.getOwnPropertyNames(s)
if(typeof window!="undefined"){window
q=function(){}
for(p=0;p<r.length;++p){o=r[p]
n=$.jj.$1(o)
if(n!=null){m=A.me(o,s[o],n)
if(m!=null){Object.defineProperty(n,v.dispatchPropertyName,{value:m,enumerable:false,writable:true,configurable:true})
q.prototype=n}}}}for(p=0;p<r.length;++p){o=r[p]
if(/^[A-Za-z_]/.test(o)){l=s[o]
s["!"+o]=l
s["~"+o]=l
s["-"+o]=l
s["+"+o]=l
s["*"+o]=l}}},
m5(){var s,r,q,p,o,n,m=B.aA()
m=A.bE(B.aB,A.bE(B.aC,A.bE(B.U,A.bE(B.U,A.bE(B.aD,A.bE(B.aE,A.bE(B.aF(B.T),m)))))))
if(typeof dartNativeDispatchHooksTransformer!="undefined"){s=dartNativeDispatchHooksTransformer
if(typeof s=="function")s=[s]
if(Array.isArray(s))for(r=0;r<s.length;++r){q=s[r]
if(typeof q=="function")m=q(m)||m}}p=m.getTag
o=m.getUnknownTag
n=m.prototypeForTag
$.jf=new A.hd(p)
$.ja=new A.he(o)
$.jj=new A.hf(n)},
bE(a,b){return a(b)||b},
lZ(a,b){var s=b.length,r=v.rttc[""+s+";"+a]
if(r==null)return null
if(s===0)return r
if(s===r.length)return r.apply(null,b)
return r(b)},
ip(a,b,c,d,e,f){var s=b?"m":"",r=c?"":"i",q=d?"u":"",p=e?"s":"",o=function(g,h){try{return new RegExp(g,h)}catch(n){return n}}(a,s+r+q+p+f)
if(o instanceof RegExp)return o
throw A.k(A.ik("Illegal RegExp pattern ("+String(o)+")",a))},
je(a){if(a.indexOf("$",0)>=0)return a.replace(/\$/g,"$$$$")
return a},
jk(a){if(/[[\]{}()*+?.\\^$|]/.test(a))return a.replace(/[[\]{}()*+?.\\^$|]/g,"\\$&")
return a},
cC(a,b,c){var s
if(typeof b=="string")return A.mh(a,b,c)
if(b instanceof A.bS){s=b.gbD()
s.lastIndex=0
return a.replace(s,A.je(c))}return A.mg(a,b,c)},
mg(a,b,c){var s,r,q,p
for(s=J.jK(b,a),s=s.gu(s),r=0,q="";s.m();){p=s.gt()
q=q+a.substring(r,p.gbk())+c
r=p.gb8()}s=q+a.substring(r)
return s.charCodeAt(0)==0?s:s},
mh(a,b,c){var s,r,q
if(b===""){if(a==="")return c
s=a.length
for(r=c,q=0;q<s;++q)r=r+a[q]+c
return r.charCodeAt(0)==0?r:r}if(a.indexOf(b,0)<0)return a
if(a.length<500||c.indexOf("$",0)>=0)return a.split(b).join(c)
return a.replace(new RegExp(A.jk(b),"g"),A.je(c))},
j:function j(a,b){this.a=a
this.b=b},
D:function D(a,b,c){this.a=a
this.b=b
this.c=c},
bL:function bL(){},
e6:function e6(a,b,c){this.a=a
this.b=b
this.c=c},
y:function y(a,b,c){this.a=a
this.b=b
this.$ti=c},
cl:function cl(a,b){this.a=a
this.$ti=b},
bc:function bc(a,b,c){var _=this
_.a=a
_.b=b
_.c=0
_.d=null
_.$ti=c},
bM:function bM(){},
br:function br(a,b,c){this.a=a
this.b=b
this.$ti=c},
cb:function cb(){},
fg:function fg(a,b,c,d,e,f){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f},
c6:function c6(){},
d4:function d4(a,b,c){this.a=a
this.b=b
this.c=c},
dE:function dE(a){this.a=a},
eY:function eY(a){this.a=a},
bN:function bN(a,b){this.a=a
this.b=b},
ct:function ct(a){this.a=a
this.b=null},
aM:function aM(){},
cI:function cI(){},
cJ:function cJ(){},
dz:function dz(){},
dt:function dt(){},
bp:function bp(a,b){this.a=a
this.b=b},
dr:function dr(a){this.a=a},
aE:function aE(a){var _=this
_.a=0
_.f=_.e=_.d=_.c=_.b=null
_.r=0
_.$ti=a},
eu:function eu(a){this.a=a},
ey:function ey(a,b){var _=this
_.a=a
_.b=b
_.d=_.c=null},
b5:function b5(a,b){this.a=a
this.$ti=b},
c_:function c_(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=null
_.$ti=d},
ez:function ez(a,b){this.a=a
this.$ti=b},
b6:function b6(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=null
_.$ti=d},
J:function J(a,b){this.a=a
this.$ti=b},
bZ:function bZ(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=null
_.$ti=d},
hd:function hd(a){this.a=a},
he:function he(a){this.a=a},
hf:function hf(a){this.a=a},
aK:function aK(){},
bz:function bz(){},
bA:function bA(){},
bS:function bS(a,b){var _=this
_.a=a
_.b=b
_.e=_.d=_.c=null},
cn:function cn(a){this.b=a},
dI:function dI(a,b,c){this.a=a
this.b=b
this.c=c},
dJ:function dJ(a,b,c){var _=this
_.a=a
_.b=b
_.c=c
_.d=null},
dv:function dv(a,b){this.a=a
this.c=b},
dT:function dT(a,b,c){this.a=a
this.b=b
this.c=c},
dU:function dU(a,b,c){var _=this
_.a=a
_.b=b
_.c=c
_.d=null},
bf(a,b,c){if(a>>>0!==a||a>=c)throw A.k(A.h8(b,a))},
bu:function bu(){},
c4:function c4(){},
d9:function d9(){},
bv:function bv(){},
c2:function c2(){},
c3:function c3(){},
da:function da(){},
db:function db(){},
dc:function dc(){},
dd:function dd(){},
de:function de(){},
df:function df(){},
dg:function dg(){},
c5:function c5(){},
dh:function dh(){},
co:function co(){},
cp:function cp(){},
cq:function cq(){},
cr:function cr(){},
hG(a,b){var s=b.c
return s==null?b.c=A.cw(a,"at",[b.x]):s},
iA(a){var s=a.w
if(s===6||s===7)return A.iA(a.x)
return s===11||s===12},
kk(a){return a.as},
ae(a){return A.fL(v.typeUniverse,a,!1)},
bg(a1,a2,a3,a4){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0=a2.w
switch(a0){case 5:case 1:case 2:case 3:case 4:return a2
case 6:s=a2.x
r=A.bg(a1,s,a3,a4)
if(r===s)return a2
return A.iO(a1,r,!0)
case 7:s=a2.x
r=A.bg(a1,s,a3,a4)
if(r===s)return a2
return A.iN(a1,r,!0)
case 8:q=a2.y
p=A.bD(a1,q,a3,a4)
if(p===q)return a2
return A.cw(a1,a2.x,p)
case 9:o=a2.x
n=A.bg(a1,o,a3,a4)
m=a2.y
l=A.bD(a1,m,a3,a4)
if(n===o&&l===m)return a2
return A.hP(a1,n,l)
case 10:k=a2.x
j=a2.y
i=A.bD(a1,j,a3,a4)
if(i===j)return a2
return A.iP(a1,k,i)
case 11:h=a2.x
g=A.bg(a1,h,a3,a4)
f=a2.y
e=A.lH(a1,f,a3,a4)
if(g===h&&e===f)return a2
return A.iM(a1,g,e)
case 12:d=a2.y
a4+=d.length
c=A.bD(a1,d,a3,a4)
o=a2.x
n=A.bg(a1,o,a3,a4)
if(c===d&&n===o)return a2
return A.hQ(a1,n,c,!0)
case 13:b=a2.x
if(b<a4)return a2
a=a3[b-a4]
if(a==null)return a2
return a
default:throw A.k(A.cH("Attempted to substitute unexpected RTI kind "+a0))}},
bD(a,b,c,d){var s,r,q,p,o=b.length,n=A.fM(o)
for(s=!1,r=0;r<o;++r){q=b[r]
p=A.bg(a,q,c,d)
if(p!==q)s=!0
n[r]=p}return s?n:b},
lI(a,b,c,d){var s,r,q,p,o,n,m=b.length,l=A.fM(m)
for(s=!1,r=0;r<m;r+=3){q=b[r]
p=b[r+1]
o=b[r+2]
n=A.bg(a,o,c,d)
if(n!==o)s=!0
l.splice(r,3,q,p,n)}return s?l:b},
lH(a,b,c,d){var s,r=b.a,q=A.bD(a,r,c,d),p=b.b,o=A.bD(a,p,c,d),n=b.c,m=A.lI(a,n,c,d)
if(q===r&&o===p&&m===n)return b
s=new A.dO()
s.a=q
s.b=o
s.c=m
return s},
m(a,b){a[v.arrayRti]=b
return a},
jd(a){var s=a.$S
if(s!=null){if(typeof s=="number")return A.m4(s)
return a.$S()}return null},
m8(a,b){var s
if(A.iA(b))if(a instanceof A.aM){s=A.jd(a)
if(s!=null)return s}return A.bj(a)},
bj(a){if(a instanceof A.p)return A.r(a)
if(Array.isArray(a))return A.a4(a)
return A.hU(J.ai(a))},
a4(a){var s=a[v.arrayRti],r=t.b
if(s==null)return r
if(s.constructor!==r.constructor)return r
return s},
r(a){var s=a.$ti
return s!=null?s:A.hU(a)},
hU(a){var s=a.constructor,r=s.$ccache
if(r!=null)return r
return A.lc(a,s)},
lc(a,b){var s=a instanceof A.aM?Object.getPrototypeOf(Object.getPrototypeOf(a)).constructor:b,r=A.kQ(v.typeUniverse,s.name)
b.$ccache=r
return r},
m4(a){var s,r=v.types,q=r[a]
if(typeof q=="string"){s=A.fL(v.typeUniverse,q,!1)
r[a]=s
return s}return q},
bF(a){return A.bh(A.r(a))},
hY(a){var s
if(a instanceof A.aK)return A.m_(a.$r,a.aT())
s=a instanceof A.aM?A.jd(a):null
if(s!=null)return s
if(t.dm.b(a))return J.jM(a).a
if(Array.isArray(a))return A.a4(a)
return A.bj(a)},
bh(a){var s=a.r
return s==null?a.r=new A.fK(a):s},
m_(a,b){var s,r,q=b,p=q.length
if(p===0)return t.bQ
if(0>=p)return A.E(q,0)
s=A.cy(v.typeUniverse,A.hY(q[0]),"@<0>")
for(r=1;r<p;++r){if(!(r<q.length))return A.E(q,r)
s=A.iR(v.typeUniverse,s,A.hY(q[r]))}return A.cy(v.typeUniverse,s,a)},
ay(a){return A.bh(A.fL(v.typeUniverse,a,!1))},
lb(a){var s=this
s.b=A.lE(s)
return s.b(a)},
lE(a){var s,r,q,p,o
if(a===t.K)return A.ll
if(A.bk(a))return A.lp
s=a.w
if(s===6)return A.l6
if(s===1)return A.j3
if(s===7)return A.lg
r=A.lD(a)
if(r!=null)return r
if(s===8){q=a.x
if(a.y.every(A.bk)){a.f="$i"+q
if(q==="A")return A.lj
if(a===t.m)return A.li
return A.lo}}else if(s===10){p=A.lZ(a.x,a.y)
o=p==null?A.j3:p
return o==null?A.ah(o):o}return A.l4},
lD(a){if(a.w===8){if(a===t.S)return A.j1
if(a===t.i||a===t.o)return A.lk
if(a===t.N)return A.ln
if(a===t.y)return A.hV}return null},
la(a){var s=this,r=A.l3
if(A.bk(s))r=A.kY
else if(s===t.K)r=A.ah
else if(A.bG(s)){r=A.l5
if(s===t.h6)r=A.hR
else if(s===t.dk)r=A.as
else if(s===t.u)r=A.kT
else if(s===t.cg)r=A.iU
else if(s===t.cD)r=A.kV
else if(s===t.an)r=A.S}else if(s===t.S)r=A.K
else if(s===t.N)r=A.v
else if(s===t.y)r=A.dW
else if(s===t.o)r=A.kW
else if(s===t.i)r=A.kU
else if(s===t.m)r=A.d
s.a=r
return s.a(a)},
l4(a){var s=this
if(a==null)return A.bG(s)
return A.ma(v.typeUniverse,A.m8(a,s),s)},
l6(a){if(a==null)return!0
return this.x.b(a)},
lo(a){var s,r=this
if(a==null)return A.bG(r)
s=r.f
if(a instanceof A.p)return!!a[s]
return!!J.ai(a)[s]},
lj(a){var s,r=this
if(a==null)return A.bG(r)
if(typeof a!="object")return!1
if(Array.isArray(a))return!0
s=r.f
if(a instanceof A.p)return!!a[s]
return!!J.ai(a)[s]},
li(a){var s=this
if(a==null)return!1
if(typeof a=="object"){if(a instanceof A.p)return!!a[s.f]
return!0}if(typeof a=="function")return!0
return!1},
j2(a){if(typeof a=="object"){if(a instanceof A.p)return t.m.b(a)
return!0}if(typeof a=="function")return!0
return!1},
l3(a){var s=this
if(a==null){if(A.bG(s))return a}else if(s.b(a))return a
throw A.a5(A.iY(a,s),new Error())},
l5(a){var s=this
if(a==null||s.b(a))return a
throw A.a5(A.iY(a,s),new Error())},
iY(a,b){return new A.cu("TypeError: "+A.iH(a,A.an(b,null)))},
iH(a,b){return A.cN(a)+": type '"+A.an(A.hY(a),null)+"' is not a subtype of type '"+b+"'"},
ar(a,b){return new A.cu("TypeError: "+A.iH(a,b))},
lg(a){var s=this
return s.x.b(a)||A.hG(v.typeUniverse,s).b(a)},
ll(a){return a!=null},
ah(a){if(a!=null)return a
throw A.a5(A.ar(a,"Object"),new Error())},
lp(a){return!0},
kY(a){return a},
j3(a){return!1},
hV(a){return!0===a||!1===a},
dW(a){if(!0===a)return!0
if(!1===a)return!1
throw A.a5(A.ar(a,"bool"),new Error())},
kT(a){if(!0===a)return!0
if(!1===a)return!1
if(a==null)return a
throw A.a5(A.ar(a,"bool?"),new Error())},
kU(a){if(typeof a=="number")return a
throw A.a5(A.ar(a,"double"),new Error())},
kV(a){if(typeof a=="number")return a
if(a==null)return a
throw A.a5(A.ar(a,"double?"),new Error())},
j1(a){return typeof a=="number"&&Math.floor(a)===a},
K(a){if(typeof a=="number"&&Math.floor(a)===a)return a
throw A.a5(A.ar(a,"int"),new Error())},
hR(a){if(typeof a=="number"&&Math.floor(a)===a)return a
if(a==null)return a
throw A.a5(A.ar(a,"int?"),new Error())},
lk(a){return typeof a=="number"},
kW(a){if(typeof a=="number")return a
throw A.a5(A.ar(a,"num"),new Error())},
iU(a){if(typeof a=="number")return a
if(a==null)return a
throw A.a5(A.ar(a,"num?"),new Error())},
ln(a){return typeof a=="string"},
v(a){if(typeof a=="string")return a
throw A.a5(A.ar(a,"String"),new Error())},
as(a){if(typeof a=="string")return a
if(a==null)return a
throw A.a5(A.ar(a,"String?"),new Error())},
d(a){if(A.j2(a))return a
throw A.a5(A.ar(a,"JSObject"),new Error())},
S(a){if(a==null)return a
if(A.j2(a))return a
throw A.a5(A.ar(a,"JSObject?"),new Error())},
j7(a,b){var s,r,q
for(s="",r="",q=0;q<a.length;++q,r=", ")s+=r+A.an(a[q],b)
return s},
lu(a,b){var s,r,q,p,o,n,m=a.x,l=a.y
if(""===m)return"("+A.j7(l,b)+")"
s=l.length
r=m.split(",")
q=r.length-s
for(p="(",o="",n=0;n<s;++n,o=", "){p+=o
if(q===0)p+="{"
p+=A.an(l[n],b)
if(q>=0)p+=" "+r[q];++q}return p+"})"},
iZ(a3,a4,a5){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1=", ",a2=null
if(a5!=null){s=a5.length
if(a4==null)a4=A.m([],t.s)
else a2=a4.length
r=a4.length
for(q=s;q>0;--q)B.b.B(a4,"T"+(r+q))
for(p=t.X,o="<",n="",q=0;q<s;++q,n=a1){m=a4.length
l=m-1-q
if(!(l>=0))return A.E(a4,l)
o=o+n+a4[l]
k=a5[q]
j=k.w
if(!(j===2||j===3||j===4||j===5||k===p))o+=" extends "+A.an(k,a4)}o+=">"}else o=""
p=a3.x
i=a3.y
h=i.a
g=h.length
f=i.b
e=f.length
d=i.c
c=d.length
b=A.an(p,a4)
for(a="",a0="",q=0;q<g;++q,a0=a1)a+=a0+A.an(h[q],a4)
if(e>0){a+=a0+"["
for(a0="",q=0;q<e;++q,a0=a1)a+=a0+A.an(f[q],a4)
a+="]"}if(c>0){a+=a0+"{"
for(a0="",q=0;q<c;q+=3,a0=a1){a+=a0
if(d[q+1])a+="required "
a+=A.an(d[q+2],a4)+" "+d[q]}a+="}"}if(a2!=null){a4.toString
a4.length=a2}return o+"("+a+") => "+b},
an(a,b){var s,r,q,p,o,n,m,l=a.w
if(l===5)return"erased"
if(l===2)return"dynamic"
if(l===3)return"void"
if(l===1)return"Never"
if(l===4)return"any"
if(l===6){s=a.x
r=A.an(s,b)
q=s.w
return(q===11||q===12?"("+r+")":r)+"?"}if(l===7)return"FutureOr<"+A.an(a.x,b)+">"
if(l===8){p=A.lL(a.x)
o=a.y
return o.length>0?p+("<"+A.j7(o,b)+">"):p}if(l===10)return A.lu(a,b)
if(l===11)return A.iZ(a,b,null)
if(l===12)return A.iZ(a.x,b,a.y)
if(l===13){n=a.x
m=b.length
n=m-1-n
if(!(n>=0&&n<m))return A.E(b,n)
return b[n]}return"?"},
lL(a){var s=A.jp(a)
if(s!=null)return s
return"minified:"+a},
kR(a,b){var s=a.tR[b]
while(typeof s=="string")s=a.tR[s]
return s},
kQ(a,b){var s,r,q,p,o,n=a.eT,m=n[b]
if(m==null)return A.fL(a,b,!1)
else if(typeof m=="number"){s=m
r=A.cx(a,5,"#")
q=A.fM(s)
for(p=0;p<s;++p)q[p]=r
o=A.cw(a,b,q)
n[b]=o
return o}else return m},
kP(a,b){return A.iS(a.tR,b)},
kO(a,b){return A.iS(a.eT,b)},
fL(a,b,c){var s,r=a.eC,q=r.get(b)
if(q!=null)return q
s=A.iQ(a,null,b,!1)
r.set(b,s)
return s},
cy(a,b,c){var s,r,q=b.z
if(q==null)q=b.z=new Map()
s=q.get(c)
if(s!=null)return s
r=A.iQ(a,b,c,!0)
q.set(c,r)
return r},
iR(a,b,c){var s,r,q,p=b.Q
if(p==null)p=b.Q=new Map()
s=c.as
r=p.get(s)
if(r!=null)return r
q=A.hP(a,b,c.w===9?c.y:[c])
p.set(s,q)
return q},
iQ(a,b,c,d){return A.kG(A.kA(a,b,c,d))},
aX(a,b){b.a=A.la
b.b=A.lb
return b},
cx(a,b,c){var s,r,q=a.eC.get(c)
if(q!=null)return q
s=new A.aw(null,null)
s.w=b
s.as=c
r=A.aX(a,s)
a.eC.set(c,r)
return r},
iO(a,b,c){var s,r=b.as+"?",q=a.eC.get(r)
if(q!=null)return q
s=A.kM(a,b,r,c)
a.eC.set(r,s)
return s},
kM(a,b,c,d){var s,r,q
if(d){s=b.w
r=!0
if(!A.bk(b))if(!(b===t.a||b===t.T))if(s!==6)r=s===7&&A.bG(b.x)
if(r)return b
else if(s===1)return t.a}q=new A.aw(null,null)
q.w=6
q.x=b
q.as=c
return A.aX(a,q)},
iN(a,b,c){var s,r=b.as+"/",q=a.eC.get(r)
if(q!=null)return q
s=A.kK(a,b,r,c)
a.eC.set(r,s)
return s},
kK(a,b,c,d){var s,r
if(d){s=b.w
if(A.bk(b)||b===t.K)return b
else if(s===1)return A.cw(a,"at",[b])
else if(b===t.a||b===t.T)return t.eH}r=new A.aw(null,null)
r.w=7
r.x=b
r.as=c
return A.aX(a,r)},
kN(a,b){var s,r,q=""+b+"^",p=a.eC.get(q)
if(p!=null)return p
s=new A.aw(null,null)
s.w=13
s.x=b
s.as=q
r=A.aX(a,s)
a.eC.set(q,r)
return r},
cv(a){var s,r,q,p=a.length
for(s="",r="",q=0;q<p;++q,r=",")s+=r+a[q].as
return s},
kJ(a){var s,r,q,p,o,n=a.length
for(s="",r="",q=0;q<n;q+=3,r=","){p=a[q]
o=a[q+1]?"!":":"
s+=r+p+o+a[q+2].as}return s},
cw(a,b,c){var s,r,q,p=b
if(c.length>0)p+="<"+A.cv(c)+">"
s=a.eC.get(p)
if(s!=null)return s
r=new A.aw(null,null)
r.w=8
r.x=b
r.y=c
if(c.length>0)r.c=c[0]
r.as=p
q=A.aX(a,r)
a.eC.set(p,q)
return q},
hP(a,b,c){var s,r,q,p,o,n
if(b.w===9){s=b.x
r=b.y.concat(c)}else{r=c
s=b}q=s.as+(";<"+A.cv(r)+">")
p=a.eC.get(q)
if(p!=null)return p
o=new A.aw(null,null)
o.w=9
o.x=s
o.y=r
o.as=q
n=A.aX(a,o)
a.eC.set(q,n)
return n},
iP(a,b,c){var s,r,q="+"+(b+"("+A.cv(c)+")"),p=a.eC.get(q)
if(p!=null)return p
s=new A.aw(null,null)
s.w=10
s.x=b
s.y=c
s.as=q
r=A.aX(a,s)
a.eC.set(q,r)
return r},
iM(a,b,c){var s,r,q,p,o,n=b.as,m=c.a,l=m.length,k=c.b,j=k.length,i=c.c,h=i.length,g="("+A.cv(m)
if(j>0){s=l>0?",":""
g+=s+"["+A.cv(k)+"]"}if(h>0){s=l>0?",":""
g+=s+"{"+A.kJ(i)+"}"}r=n+(g+")")
q=a.eC.get(r)
if(q!=null)return q
p=new A.aw(null,null)
p.w=11
p.x=b
p.y=c
p.as=r
o=A.aX(a,p)
a.eC.set(r,o)
return o},
hQ(a,b,c,d){var s,r=b.as+("<"+A.cv(c)+">"),q=a.eC.get(r)
if(q!=null)return q
s=A.kL(a,b,c,r,d)
a.eC.set(r,s)
return s},
kL(a,b,c,d,e){var s,r,q,p,o,n,m,l
if(e){s=c.length
r=A.fM(s)
for(q=0,p=0;p<s;++p){o=c[p]
if(o.w===1){r[p]=o;++q}}if(q>0){n=A.bg(a,b,r,0)
m=A.bD(a,c,r,0)
return A.hQ(a,n,m,c!==m)}}l=new A.aw(null,null)
l.w=12
l.x=b
l.y=c
l.as=d
return A.aX(a,l)},
kA(a,b,c,d){return{u:a,e:b,r:c,s:[],p:0,n:d}},
kG(a){var s,r,q,p,o,n,m,l=a.r,k=a.s
for(s=l.length,r=0;r<s;){q=l.charCodeAt(r)
if(q>=48&&q<=57)r=A.kC(r+1,q,l,k)
else if((((q|32)>>>0)-97&65535)<26||q===95||q===36||q===124)r=A.iJ(a,r,l,k,!1)
else if(q===46)r=A.iJ(a,r,l,k,!0)
else{++r
switch(q){case 44:break
case 58:k.push(!1)
break
case 33:k.push(!0)
break
case 59:k.push(A.be(a.u,a.e,k.pop()))
break
case 94:k.push(A.kN(a.u,k.pop()))
break
case 35:k.push(A.cx(a.u,5,"#"))
break
case 64:k.push(A.cx(a.u,2,"@"))
break
case 126:k.push(A.cx(a.u,3,"~"))
break
case 60:k.push(a.p)
a.p=k.length
break
case 62:A.kE(a,k)
break
case 38:A.kD(a,k)
break
case 63:p=a.u
k.push(A.iO(p,A.be(p,a.e,k.pop()),a.n))
break
case 47:p=a.u
k.push(A.iN(p,A.be(p,a.e,k.pop()),a.n))
break
case 40:k.push(-3)
k.push(a.p)
a.p=k.length
break
case 41:A.kB(a,k)
break
case 91:k.push(a.p)
a.p=k.length
break
case 93:o=k.splice(a.p)
A.iK(a.u,a.e,o)
a.p=k.pop()
k.push(o)
k.push(-1)
break
case 123:k.push(a.p)
a.p=k.length
break
case 125:o=k.splice(a.p)
A.kH(a.u,a.e,o)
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
return A.be(a.u,a.e,m)},
kC(a,b,c,d){var s,r,q=b-48
for(s=c.length;a<s;++a){r=c.charCodeAt(a)
if(!(r>=48&&r<=57))break
q=q*10+(r-48)}d.push(q)
return a},
iJ(a,b,c,d,e){var s,r,q,p,o,n,m=b+1
for(s=c.length;m<s;++m){r=c.charCodeAt(m)
if(r===46){if(e)break
e=!0}else{if(!((((r|32)>>>0)-97&65535)<26||r===95||r===36||r===124))q=r>=48&&r<=57
else q=!0
if(!q)break}}p=c.substring(b,m)
if(e){s=a.u
o=a.e
if(o.w===9)o=o.x
n=A.kR(s,o.x)[p]
if(n==null)A.bm('No "'+p+'" in "'+A.kk(o)+'"')
d.push(A.cy(s,o,n))}else d.push(p)
return m},
kE(a,b){var s,r=a.u,q=A.iI(a,b),p=b.pop()
if(typeof p=="string")b.push(A.cw(r,p,q))
else{s=A.be(r,a.e,p)
switch(s.w){case 11:b.push(A.hQ(r,s,q,a.n))
break
default:b.push(A.hP(r,s,q))
break}}},
kB(a,b){var s,r,q,p=a.u,o=b.pop(),n=null,m=null
if(typeof o=="number")switch(o){case-1:n=b.pop()
break
case-2:m=b.pop()
break
default:b.push(o)
break}else b.push(o)
s=A.iI(a,b)
o=b.pop()
switch(o){case-3:o=b.pop()
if(n==null)n=p.sEA
if(m==null)m=p.sEA
r=A.be(p,a.e,o)
q=new A.dO()
q.a=s
q.b=n
q.c=m
b.push(A.iM(p,r,q))
return
case-4:b.push(A.iP(p,b.pop(),s))
return
default:throw A.k(A.cH("Unexpected state under `()`: "+A.z(o)))}},
kD(a,b){var s=b.pop()
if(0===s){b.push(A.cx(a.u,1,"0&"))
return}if(1===s){b.push(A.cx(a.u,4,"1&"))
return}throw A.k(A.cH("Unexpected extended operation "+A.z(s)))},
iI(a,b){var s=b.splice(a.p)
A.iK(a.u,a.e,s)
a.p=b.pop()
return s},
be(a,b,c){if(typeof c=="string")return A.cw(a,c,a.sEA)
else if(typeof c=="number"){b.toString
return A.kF(a,b,c)}else return c},
iK(a,b,c){var s,r=c.length
for(s=0;s<r;++s)c[s]=A.be(a,b,c[s])},
kH(a,b,c){var s,r=c.length
for(s=2;s<r;s+=3)c[s]=A.be(a,b,c[s])},
kF(a,b,c){var s,r,q=b.w
if(q===9){if(c===0)return b.x
s=b.y
r=s.length
if(c<=r)return s[c-1]
c-=r
b=b.x
q=b.w}else if(c===0)return b
if(q!==8)throw A.k(A.cH("Indexed base must be an interface type"))
s=b.y
if(c<=s.length)return s[c-1]
throw A.k(A.cH("Bad index "+c+" for "+b.j(0)))},
ma(a,b,c){var s,r=b.d
if(r==null)r=b.d=new Map()
s=r.get(c)
if(s==null){s=A.a_(a,b,null,c,null)
r.set(c,s)}return s},
a_(a,b,c,d,e){var s,r,q,p,o,n,m,l,k,j,i
if(b===d)return!0
if(A.bk(d))return!0
s=b.w
if(s===4)return!0
if(A.bk(b))return!1
if(b.w===1)return!0
r=s===13
if(r)if(A.a_(a,c[b.x],c,d,e))return!0
q=d.w
p=t.a
if(b===p||b===t.T){if(q===7)return A.a_(a,b,c,d.x,e)
return d===p||d===t.T||q===6}if(d===t.K){if(s===7)return A.a_(a,b.x,c,d,e)
return s!==6}if(s===7){if(!A.a_(a,b.x,c,d,e))return!1
return A.a_(a,A.hG(a,b),c,d,e)}if(s===6)return A.a_(a,p,c,d,e)&&A.a_(a,b.x,c,d,e)
if(q===7){if(A.a_(a,b,c,d.x,e))return!0
return A.a_(a,b,c,A.hG(a,d),e)}if(q===6)return A.a_(a,b,c,p,e)||A.a_(a,b,c,d.x,e)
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
if(!A.a_(a,j,c,i,e)||!A.a_(a,i,e,j,c))return!1}return A.j0(a,b.x,c,d.x,e)}if(q===11){if(b===t.g)return!0
if(p)return!1
return A.j0(a,b,c,d,e)}if(s===8){if(q!==8)return!1
return A.lh(a,b,c,d,e)}if(o&&q===10)return A.lm(a,b,c,d,e)
return!1},
j0(a3,a4,a5,a6,a7){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2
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
lh(a,b,c,d,e){var s,r,q,p,o,n=b.x,m=d.x
while(n!==m){s=a.tR[n]
if(s==null)return!1
if(typeof s=="string"){n=s
continue}r=s[m]
if(r==null)return!1
q=r.length
p=q>0?new Array(q):v.typeUniverse.sEA
for(o=0;o<q;++o)p[o]=A.cy(a,b,r[o])
return A.iT(a,p,null,c,d.y,e)}return A.iT(a,b.y,null,c,d.y,e)},
iT(a,b,c,d,e,f){var s,r=b.length
for(s=0;s<r;++s)if(!A.a_(a,b[s],d,e[s],f))return!1
return!0},
lm(a,b,c,d,e){var s,r=b.y,q=d.y,p=r.length
if(p!==q.length)return!1
if(b.x!==d.x)return!1
for(s=0;s<p;++s)if(!A.a_(a,r[s],c,q[s],e))return!1
return!0},
bG(a){var s=a.w,r=!0
if(!(a===t.a||a===t.T))if(!A.bk(a))if(s!==6)r=s===7&&A.bG(a.x)
return r},
bk(a){var s=a.w
return s===2||s===3||s===4||s===5||a===t.X},
iS(a,b){var s,r,q=Object.keys(b),p=q.length
for(s=0;s<p;++s){r=q[s]
a[r]=b[r]}},
fM(a){return a>0?new Array(a):v.typeUniverse.sEA},
aw:function aw(a,b){var _=this
_.a=a
_.b=b
_.r=_.f=_.d=_.c=null
_.w=0
_.as=_.Q=_.z=_.y=_.x=null},
dO:function dO(){this.c=this.b=this.a=null},
fK:function fK(a){this.a=a},
dN:function dN(){},
cu:function cu(a){this.a=a},
ku(){var s,r,q
if(self.scheduleImmediate!=null)return A.lQ()
if(self.MutationObserver!=null&&self.document!=null){s={}
r=self.document.createElement("div")
q=self.document.createElement("span")
s.a=null
new self.MutationObserver(A.h3(new A.fm(s),1)).observe(r,{childList:true})
return new A.fl(s,r,q)}else if(self.setImmediate!=null)return A.lR()
return A.lS()},
kv(a){self.scheduleImmediate(A.h3(new A.fn(t.M.a(a)),0))},
kw(a){self.setImmediate(A.h3(new A.fo(t.M.a(a)),0))},
kx(a){t.M.a(a)
A.kI(0,a)},
kI(a,b){var s=new A.fI()
s.cq(a,b)
return s},
j4(a){return new A.dK(new A.U($.O,a.h("U<0>")),a.h("dK<0>"))},
iX(a,b){a.$2(0,null)
b.b=!0
return b.a},
hS(a,b){A.kZ(a,b)},
iW(a,b){b.b3(a)},
iV(a,b){b.b5(A.aL(a),A.bi(a))},
kZ(a,b){var s,r,q=new A.fO(b),p=new A.fP(b)
if(a instanceof A.U)a.bS(q,p,t.z)
else{s=t.z
if(a instanceof A.U)a.cf(q,p,s)
else{r=new A.U($.O,t._)
r.a=8
r.c=a
r.bS(q,p,s)}}},
j9(a){var s=function(b,c){return function(d,e){while(true){try{b(d,e)
break}catch(q){e=q
d=c}}}}(a,1),r=$.O
return r.bK(r,t.as.a(new A.h_(s)),t.H,t.S,t.z)},
iL(a,b,c){return 0},
dZ(a){var s
if(t.C.b(a)){s=a.ga2()
if(s!=null)return s}return B.F},
ld(a,b){var s=$.O
if(s===B.o)return null
s.cL(s,a,b)
return null},
le(a,b){if($.O!==B.o)A.ld(a,b)
if(b==null)if(t.C.b(a)){b=a.ga2()
if(b==null){A.iy(a,B.F)
b=B.F}}else b=B.F
else if(t.C.b(a))A.iy(a,b)
return new A.ap(a,b)},
hN(a,b,c){var s,r,q,p,o,n={},m=n.a=a
for(s=t._;r=m.a,(r&4)!==0;m=a){a=s.a(m.c)
n.a=a}if(m===b){s=A.kl()
b.aL(new A.ap(new A.aC(!0,m,null,"Cannot complete a future with itself"),s))
return}q=b.a&1
s=m.a=r|q
if((s&24)===0){p=t.F.a(b.c)
b.a=b.a&1|4
b.c=m
m.bH(p)
return}if(!c)if(b.c==null)m=(s&16)===0||q!==0
else m=!1
else m=!0
if(m){p=b.a8()
b.ah(n.a)
A.bb(b,p)
return}b.a^=2
o=b.b
o.a9(o,new A.fw(n,b))},
bb(a,b){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e={},d=e.a=a
for(s=t.n,r=t.F;;){q={}
p=d.a
o=(p&16)===0
n=!o
if(b==null){if(n&&(p&1)===0){m=s.a(d.c)
d=d.b
d.aU(d,m.a,m.b)}return}q.a=b
l=b.a
for(d=b;l!=null;d=l,l=k){d.a=null
A.bb(e.a,d)
q.a=l
k=l.a}j=e.a.c
q.b=n
q.c=j
if(o){p=d.c
p=(p&1)!==0||(p&15)===8}else p=!0
if(p){i=d.b.b
h=$.O
if(h!==i)$.O=i
else h=null
d=d.c
if((d&15)===8)new A.fA(q,e,n).$0()
else if(o){if((d&1)!==0)new A.fz(q,j).$0()}else if((d&2)!==0)new A.fy(e,q).$0()
if(h!=null)$.O=h
d=q.c
if(d instanceof A.U){p=q.a.$ti
p=p.h("at<2>").b(d)||!p.y[1].b(d)}else p=!1
if(p){g=q.a.b
if((d.a&24)!==0){f=r.a(g.c)
g.c=null
b=g.aj(f)
g.a=d.a&30|g.a&1
g.c=d.c
e.a=d
continue}else A.hN(d,g,!0)
return}}g=q.a.b
f=r.a(g.c)
g.c=null
b=g.aj(f)
d=q.b
p=q.c
if(!d){g.$ti.c.a(p)
g.a=8
g.c=p}else{s.a(p)
g.a=g.a&1|16
g.c=p}e.a=g
d=g}},
lv(a,b){var s=t.R
if(s.b(a))return b.bK(b,s.a(a),t.z,t.K,t.j)
s=t.v
if(s.b(a))return b.b_(b,s.a(a),t.z,t.K)
throw A.k(A.cF(a,"onError",u.c))},
lr(){var s,r
for(s=$.bC;s!=null;s=$.bC){$.cA=null
r=s.b
$.bC=r
if(r==null)$.cz=null
s.a.$0()}},
lG(){$.hW=!0
try{A.lr()}finally{$.cA=null
$.hW=!1
if($.bC!=null)$.ia().$1(A.jb())}},
j8(a){var s=new A.dL(a),r=$.cz
if(r==null){$.bC=$.cz=s
if(!$.hW)$.ia().$1(A.jb())}else $.cz=r.b=s},
ly(a){var s,r,q,p=$.bC
if(p==null){A.j8(a)
$.cA=$.cz
return}s=new A.dL(a)
r=$.cA
if(r==null){s.b=p
$.bC=$.cA=s}else{q=r.b
s.b=q
$.cA=r.b=s
if(q==null)$.cz=s}},
ho(a){var s=$.O
if(B.o===s){A.hX(B.o,a)
return}A.hX(s,s.bL(s,a,t.H))
return},
mu(a,b){A.i_(a,"stream",t.K)
return new A.dS(b.h("dS<0>"))},
lw(a,b){A.ly(new A.fU(a,b))},
hX(a,b){if(B.o!==a)b=a.dg(b,t.H)
A.j8(b)},
fm:function fm(a){this.a=a},
fl:function fl(a,b,c){this.a=a
this.b=b
this.c=c},
fn:function fn(a){this.a=a},
fo:function fo(a){this.a=a},
fI:function fI(){},
fJ:function fJ(a,b){this.a=a
this.b=b},
dK:function dK(a,b){this.a=a
this.b=!1
this.$ti=b},
fO:function fO(a){this.a=a},
fP:function fP(a){this.a=a},
h_:function h_(a){this.a=a},
a9:function a9(a,b){var _=this
_.a=a
_.e=_.d=_.c=_.b=null
_.$ti=b},
bB:function bB(a,b){this.a=a
this.$ti=b},
ap:function ap(a,b){this.a=a
this.b=b},
dM:function dM(){},
ch:function ch(a,b){this.a=a
this.$ti=b},
ba:function ba(a,b,c,d,e){var _=this
_.a=null
_.b=a
_.c=b
_.d=c
_.e=d
_.$ti=e},
U:function U(a,b){var _=this
_.a=0
_.b=a
_.c=null
_.$ti=b},
ft:function ft(a,b){this.a=a
this.b=b},
fx:function fx(a,b){this.a=a
this.b=b},
fw:function fw(a,b){this.a=a
this.b=b},
fv:function fv(a,b){this.a=a
this.b=b},
fu:function fu(a,b){this.a=a
this.b=b},
fA:function fA(a,b,c){this.a=a
this.b=b
this.c=c},
fB:function fB(a,b){this.a=a
this.b=b},
fC:function fC(a){this.a=a},
fz:function fz(a,b){this.a=a
this.b=b},
fy:function fy(a,b){this.a=a
this.b=b},
dL:function dL(a){this.a=a
this.b=null},
du:function du(){},
f7:function f7(a,b){this.a=a
this.b=b},
f8:function f8(a,b){this.a=a
this.b=b},
dS:function dS(a){this.$ti=a},
fi:function fi(){},
fj:function fj(a,b,c){this.a=a
this.b=b
this.c=c},
fk:function fk(a,b,c){this.a=a
this.b=b
this.c=c},
fU:function fU(a,b){this.a=a
this.b=b},
kd(a,b){return new A.aE(a.h("@<0>").v(b).h("aE<1,2>"))},
av(a,b,c){return b.h("@<0>").v(c).h("ir<1,2>").a(A.m0(a,new A.aE(b.h("@<0>").v(c).h("aE<1,2>"))))},
Z(a,b){return new A.aE(a.h("@<0>").v(b).h("aE<1,2>"))},
eA(a){return new A.bd(a.h("bd<0>"))},
ke(a,b){return b.h("is<0>").a(A.m1(a,new A.bd(b.h("bd<0>"))))},
hO(){var s=Object.create(null)
s["<non-identifier-key>"]=s
delete s["<non-identifier-key>"]
return s},
k5(a,b){var s=J.bn(a.a)
if(new A.b9(s,a.b,a.$ti.h("b9<1>")).m())return s.gt()
return null},
aS(a,b,c){var s=A.kd(b,c)
s.G(0,a)
return s},
hF(a){var s,r
if(A.i4(a))return"{...}"
s=new A.bx("")
try{r={}
B.b.B($.ao,a)
s.a+="{"
r.a=!0
a.T(0,new A.eC(r,s))
s.a+="}"}finally{if(0>=$.ao.length)return A.E($.ao,-1)
$.ao.pop()}r=s.a
return r.charCodeAt(0)==0?r:r},
bd:function bd(a){var _=this
_.a=0
_.f=_.e=_.d=_.c=_.b=null
_.r=0
_.$ti=a},
dR:function dR(a){this.a=a
this.c=this.b=null},
cm:function cm(a,b,c){var _=this
_.a=a
_.b=b
_.d=_.c=null
_.$ti=c},
C:function C(){},
P:function P(){},
eB:function eB(a){this.a=a},
eC:function eC(a,b){this.a=a
this.b=b},
aT:function aT(){},
cs:function cs(){},
lt(a,b){var s,r,q,p=null
try{p=JSON.parse(a)}catch(r){s=A.aL(r)
q=A.ik(String(s),null)
throw A.k(q)}q=A.fQ(p)
return q},
fQ(a){var s
if(a==null)return null
if(typeof a!="object")return a
if(!Array.isArray(a))return new A.dP(a,Object.create(null))
for(s=0;s<a.length;++s)a[s]=A.fQ(a[s])
return a},
iq(a,b,c){return new A.bW(a,b)},
l0(a){return a.dY()},
ky(a,b){return new A.fE(a,[],A.lX())},
kz(a,b,c){var s,r=new A.bx(""),q=A.ky(r,b)
q.aH(a)
s=r.a
return s.charCodeAt(0)==0?s:s},
dP:function dP(a,b){this.a=a
this.b=b
this.c=null},
dQ:function dQ(a){this.a=a},
cK:function cK(){},
cM:function cM(){},
bW:function bW(a,b){this.a=a
this.b=b},
d5:function d5(a,b){this.a=a
this.b=b},
ev:function ev(){},
ex:function ex(a){this.b=a},
ew:function ew(a){this.a=a},
fF:function fF(){},
fG:function fG(a,b){this.a=a
this.b=b},
fE:function fE(a,b,c){this.c=a
this.a=b
this.b=c},
hz(a){},
jY(a,b){a=A.a5(a,new Error())
if(a==null)a=A.ah(a)
a.stack=b.j(0)
throw a},
it(a,b,c,d){var s,r=c?J.k8(a,d):J.k7(a,d)
if(a!==0&&b!=null)for(s=0;s<r.length;++s)r[s]=b
return r},
iu(a,b,c){var s,r=A.m([],c.h("F<0>"))
for(s=J.bn(a);s.m();)B.b.B(r,c.a(s.gt()))
if(b)return r
r.$flags=1
return r},
c0(a,b){var s,r=A.m([],b.h("F<0>"))
for(s=a.gu(a);s.m();)B.b.B(r,s.gt())
return r},
dp(a,b,c){return new A.bS(a,A.ip(a,!1,b,!1,c,""))},
iC(a,b,c){var s=J.bn(b)
if(!s.m())return a
if(c.length===0){do a+=A.z(s.gt())
while(s.m())}else{a+=A.z(s.gt())
while(s.m())a=a+c+A.z(s.gt())}return a},
kl(){return A.bi(new Error())},
cN(a){if(typeof a=="number"||A.hV(a)||a==null)return J.x(a)
if(typeof a=="string")return JSON.stringify(a)
return A.ix(a)},
jZ(a,b){A.i_(a,"error",t.K)
A.i_(b,"stackTrace",t.j)
A.jY(a,b)},
cH(a){return new A.cG(a)},
cE(a,b){return new A.aC(!1,null,b,a)},
cF(a,b,c){return new A.aC(!0,a,b,c)},
kg(a,b){return new A.c8(null,null,!0,a,b,"Value not in range")},
c9(a,b,c,d,e){return new A.c8(b,c,!0,a,d,"Invalid value")},
ki(a,b,c){if(0>a||a>c)throw A.k(A.c9(a,0,c,"start",null))
if(b!=null){if(a>b||b>c)throw A.k(A.c9(b,a,c,"end",null))
return b}return c},
kh(a,b){if(a<0)throw A.k(A.c9(a,0,null,b,null))
return a},
im(a,b,c,d){return new A.d_(b,!0,a,d,"Index out of range")},
dF(a){return new A.cg(a)},
hL(a){return new A.dD(a)},
aV(a){return new A.b7(a)},
af(a){return new A.cL(a)},
ik(a,b){return new A.en(a,b)},
k6(a,b,c){var s,r
if(A.i4(a)){if(b==="("&&c===")")return"(...)"
return b+"..."+c}s=A.m([],t.s)
B.b.B($.ao,a)
try{A.lq(a,s)}finally{if(0>=$.ao.length)return A.E($.ao,-1)
$.ao.pop()}r=A.iC(b,t.c.a(s),", ")+c
return r.charCodeAt(0)==0?r:r},
hA(a,b,c){var s,r
if(A.i4(a))return b+"..."+c
s=new A.bx(b)
B.b.B($.ao,a)
try{r=s
r.a=A.iC(r.a,a,", ")}finally{if(0>=$.ao.length)return A.E($.ao,-1)
$.ao.pop()}s.a+=c
r=s.a
return r.charCodeAt(0)==0?r:r},
lq(a,b){var s,r,q,p,o,n,m,l=a.gu(a),k=0,j=0
for(;;){if(!(k<80||j<3))break
if(!l.m())return
s=A.z(l.gt())
B.b.B(b,s)
k+=s.length+2;++j}if(!l.m()){if(j<=5)return
if(0>=b.length)return A.E(b,-1)
r=b.pop()
if(0>=b.length)return A.E(b,-1)
q=b.pop()}else{p=l.gt();++j
if(!l.m()){if(j<=4){B.b.B(b,A.z(p))
return}r=A.z(p)
if(0>=b.length)return A.E(b,-1)
q=b.pop()
k+=r.length+2}else{o=l.gt();++j
for(;l.m();p=o,o=n){n=l.gt();++j
if(j>100){for(;;){if(!(k>75&&j>3))break
if(0>=b.length)return A.E(b,-1)
k-=b.pop().length+2;--j}B.b.B(b,"...")
return}}q=A.z(p)
r=A.z(o)
k+=r.length+q.length+4}}if(j>b.length+2){k+=5
m="..."}else m=null
for(;;){if(!(k>80&&b.length>3))break
if(0>=b.length)return A.E(b,-1)
k-=b.pop().length+2
if(m==null){k+=5
m="..."}}if(m!=null)B.b.B(b,m)
B.b.B(b,q)
B.b.B(b,r)},
iv(a,b,c,d){var s
if(B.K===c){s=B.r.gD(a)
b=J.az(b)
return A.hK(A.aW(A.aW($.hu(),s),b))}if(B.K===d){s=B.r.gD(a)
b=J.az(b)
c=J.az(c)
return A.hK(A.aW(A.aW(A.aW($.hu(),s),b),c))}s=B.r.gD(a)
b=J.az(b)
c=J.az(c)
d=J.az(d)
d=A.hK(A.aW(A.aW(A.aW(A.aW($.hu(),s),b),c),d))
return d},
fp:function fp(){},
L:function L(){},
cG:function cG(a){this.a=a},
aI:function aI(){},
aC:function aC(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
c8:function c8(a,b,c,d,e,f){var _=this
_.e=a
_.f=b
_.a=c
_.b=d
_.c=e
_.d=f},
d_:function d_(a,b,c,d,e){var _=this
_.f=a
_.a=b
_.b=c
_.c=d
_.d=e},
cg:function cg(a){this.a=a},
dD:function dD(a){this.a=a},
b7:function b7(a){this.a=a},
cL:function cL(a){this.a=a},
dj:function dj(){},
ce:function ce(){},
fs:function fs(a){this.a=a},
en:function en(a,b){this.a=a
this.b=b},
f:function f(){},
B:function B(a,b,c){this.a=a
this.b=b
this.$ti=c},
a7:function a7(){},
p:function p(){},
dV:function dV(){},
bx:function bx(a){this.a=a},
cO:function cO(a,b){this.a=a
this.$ti=b},
e_:function e_(){},
iG(a){var s,r,q,p,o,n=null,m=A.S(A.d(v.G.document).activeElement)
if(m==null||!A.dW(a.contains(m)))return n
s=A.v(m.tagName).toLowerCase()
if(s==="input"){r=A.v(m.value)
q=A.v(m.id).length===0?n:A.v(m.id)
p=A.v(m.name).length===0?n:A.v(m.name)
o=A.v(m.type).length===0?n:A.v(m.type)
return new A.dH("input",r,q,p,o,A.iF(a,m),A.hR(m.selectionStart),A.hR(m.selectionEnd))}if(s==="textarea"){r=A.v(m.value)
q=A.v(m.id).length===0?n:A.v(m.id)
p=A.v(m.name).length===0?n:A.v(m.name)
return new A.dH("textarea",r,q,p,n,A.iF(a,m),A.K(m.selectionStart),A.K(m.selectionEnd))}return n},
iF(a,b){var s,r,q,p,o,n=A.m([],t.dC),m=n.$flags|0,l=b
for(;;){s=l!==a
if(!s)break
r=A.S(l.parentNode)
if(r==null)return null
q=A.d(r.childNodes)
o=0
for(;;){if(!(o<A.K(q.length))){p=-1
break}if(A.S(q.item(o))===l){p=o
break}++o}if(p===-1)return null
m&1&&A.dX(n,"insert",2)
n.splice(0,0,p)
l=r}if(s)return null
return n},
ea:function ea(a,b,c){var _=this
_.a=a
_.c=_.b=null
_.d=b
_.e=c
_.r=_.f=!1},
ek:function ek(a){this.a=a},
ee:function ee(a,b){this.a=a
this.b=b},
ej:function ej(a,b){this.a=a
this.b=b},
eg:function eg(a){this.a=a},
eh:function eh(a){this.a=a},
eb:function eb(a,b){this.a=a
this.b=b},
ei:function ei(a,b){this.a=a
this.b=b},
ec:function ec(){},
ed:function ed(){},
ef:function ef(a,b){this.a=a
this.b=b},
ci:function ci(a,b,c){var _=this
_.a=a
_.b=b
_.c=null
_.d=c
_.f=_.e=!1},
dH:function dH(a,b,c,d,e,f,g,h){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f
_.r=g
_.w=h},
T:function T(){},
Q:function Q(){},
q(a,b,c,d,e){var s,r,q,p,o,n,m,l="className",k=null,j="style",i=a.k(0,l),h=i==null?k:J.x(i),g=a.k(0,j)
i=c==null
s=i?k:c.S()
if(s==null)s=B.a
A:{if(t.G.b(g)){r=g
break A}if(typeof g=="string"){r=A.av(["_cssText",g],t.N,t.X)
break A}r=B.a
break A}q=A.jg(d,B.a,s,e,r)
r=t.N
s=t.X
p=A.aS(a,r,s)
p.a_(0,j)
if(i)o=k
else o=c.ac!=null||c.ad!=null||c.ae!=null||c.af!=null||c.ab!=null||c.aA!=null||c.aB!=null||c.aC!=null||c.aD!=null||c.aE!=null
if(o===!0){c.toString
n="flint-s-"+B.r.dM(A.lF(A.lA(c)),36)}else n=k
m=A.mb(A.m([h,b,n],t.d4))
s=A.aS(p,r,s)
if(m.length!==0)s.i(0,l,m)
if(n!=null){c.toString
s.i(0,"_flintStyleCss",A.lz(n,c))}if(q.a!==0){if(typeof g=="string"){i=i?k:c.S()
i=new A.a3(A.m([A.hp(A.jg(d,B.a,i==null?B.a:i,e,B.a)),g],t.s),t.Q.a(new A.hl()),t.B).C(0,"; ")}else i=q
s.i(0,j,i)}return s},
jg(a,b,c,d,e){var s,r,q,p,o,n,m=A.Z(t.N,t.X)
for(s=[a,b,c,d,e],r=s.length,q=0;q<r;++q)for(p=s[q].gJ(),p=p.gu(p);p.m();){o=p.gt()
n=o.b
if(n!=null&&o.a!=="_cssText")m.i(0,o.a,n)}return m},
t(a,b){var s,r,q=[]
if(a!=null)q.push(a)
B.b.G(q,b)
s=A.a4(q)
r=s.h("N<1,w>")
q=A.c0(new A.N(q,s.h("w(1)").a(A.i1()),r),r.h("ab.E"))
q.$flags=1
return q},
mk(a){var s
if(a instanceof A.w)return a
if(a instanceof A.T)return new A.b2(a)
if(t.c.b(a))return new A.b3(J.jN(a,A.i1(),t.w).cg(0,!1))
s=a==null?null:J.x(a)
return new A.aN(s==null?"":s)},
mb(a){var s=A.a4(a)
return new A.X(new A.a3(a,s.h("I(1)").a(new A.hh()),s.h("a3<1>")),s.h("b(1)").a(new A.hi()),s.h("X<1,b>")).C(0," ")},
hp(a){var s=A.r(a).h("J<1,2>")
return new A.X(new A.a3(new A.J(a,s),s.h("I(f.E)").a(new A.hq()),s.h("a3<f.E>")),s.h("b(f.E)").a(new A.hr()),s.h("X<f.E,b>")).C(0,"; ")},
lz(a,b){var s,r,q,p,o,n=A.m([],t.s)
for(s=b.gbl(),s=new A.J(s,A.r(s).h("J<1,2>")).gu(0),r="."+a;s.m();){q=s.d
p=A.hZ(q.b.S())
if(p.length===0)continue
B.b.B(n,r+q.a+" { "+p+"; }")}for(s=b.gce(),s=new A.J(s,A.r(s).h("J<1,2>")).gu(0);s.m();){q=s.d
p=A.hZ(q.b.S())
if(p.length===0)continue
o=q.a.c
B.b.B(n,'[data-theme="'+o+'"] .'+a+", ."+a+'[data-theme="'+o+'"] { '+p+"; }")}for(s=b.gbX(),s=new A.J(s,A.r(s).h("J<1,2>")).gu(0);s.m();){q=s.d
p=A.hZ(q.b.S())
if(p.length===0)continue
B.b.B(n,"@media (min-width: "+q.a.c+"px) { ."+a+" { "+p+"; } }")}return B.b.C(n,"\n")},
lA(a){var s,r=a.gbl(),q=A.r(r).h("J<1,2>"),p=t.N
r=A.c0(A.eD(new A.J(r,q),q.h("b(f.E)").a(new A.fV()),q.h("f.E"),p),p)
q=a.gce()
s=A.r(q).h("J<1,2>")
B.b.G(r,A.eD(new A.J(q,s),s.h("b(f.E)").a(new A.fW()),s.h("f.E"),p))
s=a.gbX()
q=A.r(s).h("J<1,2>")
B.b.G(r,A.eD(new A.J(s,q),q.h("b(f.E)").a(new A.fX()),q.h("f.E"),p))
return B.b.C(r,"|")},
hZ(a){var s=A.r(a).h("J<1,2>")
return new A.X(new A.a3(new A.J(a,s),s.h("I(f.E)").a(new A.fY()),s.h("a3<f.E>")),s.h("b(f.E)").a(new A.fZ()),s.h("X<f.E,b>")).C(0,"; ")},
lF(a){var s,r,q,p
for(s=new A.bK(a),r=t.E,s=new A.aF(s,s.gp(0),r.h("aF<C.E>")),r=r.h("C.E"),q=2166136261;s.m();){p=s.d
q=((q^(p==null?r.a(p):p))>>>0)*16777619>>>0}return q},
hl:function hl(){},
hh:function hh(){},
hi:function hi(){},
hq:function hq(){},
hr:function hr(){},
fV:function fV(){},
fW:function fW(){},
fX:function fX(){},
fY:function fY(){},
fZ:function fZ(){},
w:function w(){},
aN:function aN(a){this.a=a},
b3:function b3(a){this.a=a},
aj:function aj(a,b,c){this.a=a
this.b=b
this.c=c},
b2:function b2(a){this.a=a},
ij(a){var s,r,q=a.k(0,"component")
q=q==null?null:J.x(q)
if(q==null)q=""
s=A.kX(a.k(0,"props"))
r=a.k(0,"url")
if(r!=null)J.x(r)
r=a.k(0,"version")
if(r!=null)J.x(r)
return new A.bO(q,s)},
lY(a,b,a0){var s,r,q,p,o,n,m,l,k,j,i,h,g,f=null,e="from",d="to",c={}
c.a=s
c.a=null
r=v.G
q=A.S(A.d(r.document).querySelector(a))
if(q==null)throw A.k(A.aV('No element found for selector "'+a+'".'))
p=A.as(q.getAttribute("data-flint-flavor"))
if(p==null){p=A.S(A.d(r.document).querySelector('meta[name="flint-flavor"]'))
p=p==null?f:A.as(p.getAttribute("content"))
o=p}else o=p
if(o==null)o=""
if(o.length!==0)B.c.I(o.toLowerCase())
n=A.l9(a0,f,f)
p=n!=null
if(p&&A.as(q.getAttribute("data-theme"))==null)q.setAttribute("data-theme",n.c)
if(p){p=$.hv()
p.b=B.E
p.c="flint.theme.mode"
p.d=q
m=p.a
l=p.dc()
if(l==null)l=p.dd()
if(l==null)l=n
m.a=m.$ti.c.a(l)
m.cc()
p.br(m.a)}p=t.p
A.i6(A.iz(f,f,f,A.m([new A.aG("flint-spin",A.m([new A.a1(e,A.a(f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,new A.am("rotate("+A.i(0,!1)+")"),f,f,f,f,f,f,f,f)),new A.a1(d,A.a(f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,new A.am("rotate("+A.i("360deg",!1)+")"),f,f,f,f,f,f,f,f))],p)),new A.aG("flint-fade-in",A.m([new A.a1(e,B.bb),new A.a1(d,B.bo)],p)),new A.aG("flint-slide-up",A.m([new A.a1(e,B.bn),new A.a1(d,B.a3)],p)),new A.aG("flint-slide-down",A.m([new A.a1(e,B.bC),new A.a1(d,B.a3)],p)),new A.aG("flint-scale-in",A.m([new A.a1(e,B.bx),new A.a1(d,B.bh)],p))],t.O),f,"flint-animations",f,f))
k=A.kS(f,f,f)
if(k!=null)A.i6(k)
A.i6(a0)
for(j=0;!1;++j)A.mf(B.cY[j])
i=A.as(q.getAttribute("data-flint-page"))
if(i==null||B.c.I(i).length===0)A.bm(A.aV("Missing data-flint-page payload on Flint app root."))
h=B.D.b7(i,f)
if(!t.P.b(h))A.bm(A.aV("Invalid Flint page payload."))
g=A.ij(h)
p=t.N
c.b=0
p=new A.h7(c,q,B.cZ,b,f,f,new A.ea(q,A.Z(p,t.k),A.eA(p)))
m=new A.h6(c,a,q,p)
p.$2(g,0)
A.d(r.window).addEventListener("flint:navigate",A.fT(new A.h4(m)))
A.d(r.window).addEventListener("popstate",A.fT(new A.h5(m)))},
kS(a,b,c){return null},
l9(a,b,c){var s=a.c
s=s==null?null:s.c
return s},
kX(a){if(t.P.b(a))return a
if(t.I.b(a))return a.be(0,new A.fN(),t.N,t.z)
return B.ai},
l2(a){var s,r=v.G,q=A.v(A.d(A.d(r.window).location).pathname),p=A.v(A.d(A.d(r.window).location).search),o=A.d(new r.XMLHttpRequest())
r=new A.U($.O,t.bJ)
s=new A.ch(r,t.cp)
o.open("GET",q+p,!0)
o.setRequestHeader("Accept","text/html")
p=t.bX
q=t.m
A.hM(o,"load",p.a(new A.fR(o,s,a)),!1,q)
A.hM(o,"error",p.a(new A.fS(s)),!1,q)
o.send()
return r},
lK(a){var s,r,q,p=A.dp("<title[^>]*>(.*?)</title>",!1,!0).dC(a)
if(p==null)return null
s=p.b
if(1>=s.length)return A.E(s,1)
r=s[1]
if(r==null)r=""
q=A.d(A.d(v.G.document).createElement("textarea"))
q.innerHTML=r
s=A.as(q.textContent)
return B.c.I(s==null?r:s)},
bO:function bO(a,b){this.a=a
this.b=b},
cR:function cR(){},
h7:function h7(a,b,c,d,e,f,g){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f
_.r=g},
h6:function h6(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
h4:function h4(a){this.a=a},
h5:function h5(a){this.a=a},
fN:function fN(){},
fR:function fR(a,b,c){this.a=a
this.b=b
this.c=c},
fS:function fS(a){this.a=a},
ck:function ck(a,b){this.a=a
this.b=b},
ds:function ds(a,b,c){this.a=a
this.b=b
this.$ti=c},
f6:function f6(a,b){this.a=a
this.b=b},
bw:function bw(a,b,c,d){var _=this
_.y=a
_.z=b
_.e=_.d=_.as=_.Q=null
_.f=!1
_.a=c
_.b=null
_.c=!1
_.$ti=d},
f5:function f5(a){this.a=a},
f4:function f4(){},
bI:function bI(){},
e3:function e3(){},
d8:function d8(){},
dG:function dG(){},
hw(a){return new A.h(a)},
e4(a,b,c,d){return new A.h("rgba("+a+", "+b+", "+c+", "+A.z(d)+")")},
a(a,b,c,d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,s,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7,c8,c9,d0,d1,d2,d3,d4,d5,d6,d7,d8,d9,e0,e1,e2,e3,e4,e5,e6,e7,e8,e9,f0,f1,f2,f3,f4,f5,f6,f7,f8,f9,g0,g1,g2,g3,g4,g5,g6,g7){return new A.n(e4,d0,g3,c0,d6,d3,d5,d2,a3,b6,b,c4,c3,a5,a7,b0,a8,a9,a6,b8,b9,e5,f8,e8,o,c5,g7,e0,e2,e3,p,e9,f0,d,d7,f9,e,d1,b3,b4,b5,c9,c6,r,f4,f7,f5,f6,g2,g5,e1,s,e7,f,e6,l,h,n,m,i,k,j,d9,f2,d8,b7,g,g1,g0,c,g4,c1,b1,b2,a,a2,q,f1,a4,c2,c8,a1,f3,d4,c7,g6,a0)},
lC(a){return null},
ls(a){return null},
il(a,b){var s=A.a4(b)
return new A.cV("linear-gradient("+a+"deg, "+new A.N(b,s.h("b(1)").a(A.jl()),s.h("N<1,b>")).C(0,", ")+")")},
eo(a,b){var s=A.i(a,!1),r=A.a4(b)
return new A.cV("radial-gradient("+("circle at "+s)+", "+new A.N(b,r.h("b(1)").a(A.jl()),r.h("N<1,b>")).C(0,", ")+")")},
e1(a){var s
if(a.length===0)throw A.k(A.cF(a,"layers","Must not be empty."))
s=A.a4(a)
return new A.e0(new A.N(a,s.h("b(1)").a(A.mi()),s.h("N<1,b>")).C(0,", "))},
l8(a){A.ah(a)
if(a instanceof A.aa)return a.n()
return A.i(a,!1)},
l7(a){var s
if(typeof a=="number"){B.r.ck(a,1)
s=B.r.dL(a)
return""+s+"%"}return A.i(a,!1)},
kp(a,b){return new A.c(a,b)},
dA(a,b){return new A.c("color."+a,b)},
hD(a){return new A.a1("from",a)},
hE(a){return new A.a1("to",a)},
bY(a,b){return new A.a1(a,b)},
dw(a,b){return new A.aG(a,b)},
iz(a,b,c,d,e,f,g,h){return new A.f_(f,g,h,c,b,a,e,d)},
i7(a){var s=A.r(a).h("J<1,2>")
return new A.X(new A.a3(new A.J(a,s),s.h("I(f.E)").a(new A.hm()),s.h("a3<f.E>")),s.h("b(f.E)").a(new A.hn()),s.h("X<f.E,b>")).C(0,"; ")},
lB(a,b){if((b==null?null:B.c.I(J.x(b)).toLowerCase())!=="none")return""
return B.b.C(A.m([a+"::-webkit-scrollbar { width: 0; height: 0; display: none; }",a+"::-webkit-scrollbar-track { background: transparent; }",a+"::-webkit-scrollbar-thumb { background: transparent; }"],t.s),"\n")},
jX(a,b,c){return new A.l(c,null,a,b)},
jW(a){return new A.l(a,a,a,a)},
hx(a,b){return new A.l(b,a,b,a)},
iB(a){return new A.a2(""+a+"%")},
aq(a,b,c){return new A.aA(c,a,b)},
a0(a){return new A.aA(1,a,"solid")},
dy(a){return new A.am("translate3d("+A.i(0,!1)+", "+A.i(a,!1)+", "+A.i(0,!1)+")")},
iD(a){return new A.am("translateX("+A.i(a,!1)+")")},
dx(a){return new A.am("rotate("+A.i(a,!1)+")")},
hI(a){var s
if(a.length===0)throw A.k(A.cF(a,"transforms","Must not be empty."))
s=A.a4(a)
return new A.am(new A.N(a,s.h("b(1)").a(new A.fc()),s.h("N<1,b>")).C(0," "))},
hJ(a,b,c){return new A.ax(a+" "+b+"ms "+c.a)},
ko(a){var s
if(a.length===0)throw A.k(A.cF(a,"transitions","Must not be empty."))
s=A.a4(a)
return new A.ax(new A.N(a,s.h("b(1)").a(new A.fd()),s.h("N<1,b>")).C(0,", "))},
i(a,b){A.dW(b)
if(a==null)return""
if(a instanceof A.c)return a.n()
if(a instanceof A.a2)return a.a
if(a instanceof A.aA)return a.n()
if(a instanceof A.a6)return a.n()
if(typeof a=="number")return b?B.ad.j(a):A.z(a)+"px"
return J.x(a)},
lN(a){var s,r,q,p=A.Z(t.N,t.X)
for(s=new A.J(a,A.r(a).h("J<1,2>")).gu(0);s.m();){r=s.d
q=r.b
if(q!=null&&!J.Y(q,""))p.i(0,r.a,q)}return p},
lx(a){var s,r=B.c.I(a),q=A.dp("[^a-zA-Z0-9_-]+",!0,!1)
r=A.cC(r,q,"-")
q=A.dp("^-+|-+$",!0,!1)
s=A.cC(r,q,"")
return s.length===0?"style":s},
h:function h(a){this.a=a},
n:function n(a,b,c,d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,s,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7,c8,c9,d0,d1,d2,d3,d4,d5,d6,d7,d8,d9,e0,e1,e2,e3,e4,e5,e6,e7,e8,e9,f0,f1,f2,f3,f4,f5,f6,f7,f8,f9,g0,g1,g2,g3,g4,g5,g6,g7){var _=this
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
_.bY=c8
_.bZ=c9
_.c_=d0
_.c0=d1
_.ap=d2
_.c1=d3
_.aq=d4
_.ar=d5
_.dr=d6
_.au=d7
_.ba=d8
_.ds=d9
_.bb=e0
_.dt=e1
_.c2=e2
_.bc=e3
_.av=e4
_.aw=e5
_.du=e6
_.c3=e7
_.c4=e8
_.az=e9
_.c5=f0
_.c6=f1
_.ab=f2
_.aA=f3
_.aB=f4
_.aC=f5
_.dv=f6
_.dw=f7
_.dz=f8
_.dA=f9
_.dB=g0
_.aD=g1
_.aE=g2
_.ac=g3
_.ad=g4
_.ae=g5
_.af=g6
_.aF=g7},
cV:function cV(a){this.a=a},
e0:function e0(a){this.a=a},
cW:function cW(a){this.a=a},
aa:function aa(a,b){this.a=a
this.b=b},
aB:function aB(a,b,c){this.c=a
this.a=b
this.b=c},
dB:function dB(a){this.a=a},
ak:function ak(a,b,c){this.c=a
this.a=b
this.b=c},
c:function c(a,b){this.a=a
this.b=b},
cS:function cS(a,b,c,d){var _=this
_.b=a
_.c=b
_.d=c
_.e=d},
em:function em(a,b,c){this.a=a
this.b=b
this.c=c},
a1:function a1(a,b){this.a=a
this.b=b},
aG:function aG(a,b){this.a=a
this.b=b},
fa:function fa(){},
fb:function fb(){},
f_:function f_(a,b,c,d,e,f,g,h){var _=this
_.a=a
_.b=b
_.c=c
_.e=d
_.f=e
_.r=f
_.w=g
_.y=h},
f0:function f0(){},
hm:function hm(){},
hn:function hn(){},
l:function l(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
e8:function e8(a){this.a=a},
a2:function a2(a){this.a=a},
aA:function aA(a,b,c){this.a=a
this.b=b
this.c=c},
a6:function a6(a,b,c,d){var _=this
_.b=a
_.c=b
_.d=c
_.e=d},
am:function am(a){this.a=a},
fc:function fc(){},
f9:function f9(a){this.a=a},
cT:function cT(a){this.a=a},
e2:function e2(){},
f1:function f1(){},
e7:function e7(a){this.a=a},
dk:function dk(a){this.a=a},
fe:function fe(){},
e9:function e9(){},
ff:function ff(a){this.a=a},
ax:function ax(a){this.a=a},
fd:function fd(){},
hH:function hH(a){this.a=a},
b0:function b0(a,b,c){this.c=a
this.a=b
this.b=c},
cQ:function cQ(a,b,c){this.c=a
this.a=b
this.b=c},
cD:function cD(a,b,c){this.c=a
this.a=b
this.b=c},
bX:function bX(a,b,c){this.c=a
this.a=b
this.b=c},
c7:function c7(a,b,c){this.c=a
this.a=b
this.b=c},
b_(a,b,c,d,e,f,g){var s=A.aS(e,t.N,t.X),r=e.k(0,"type")
s.i(0,"type",r==null?"button":r)
s.i(0,"onClick",d)
s=A.q(s,null,A.lT(!1,!1,B.b9,f,g).Z(c),B.a,B.a)
r=A.m([],t.Y)
B.b.G(r,A.t(a==null?null:a,b))
return new A.bq("button",s,r)},
bq:function bq(a,b,c){this.a=a
this.b=b
this.c=c},
bs:function bs(a,b,c,d,e){var _=this
_.y=a
_.z=b
_.Q=null
_.as=c
_.at=null
_.ax=d
_.ay=!0
_.ch=$
_.e=_.d=null
_.f=!1
_.a=e
_.b=null
_.c=!1},
f3:function f3(a,b,c){this.a=a
this.b=b
this.c=c},
aP(a,b,c){var s,r,q="currentColor",p=t.N,o=t.X,n=A.aS(B.a,p,o)
n.i(0,"xmlns","http://www.w3.org/2000/svg")
n.i(0,"viewBox","0 0 24 24")
n.i(0,"fill","none")
n.i(0,"stroke",q)
n.i(0,"stroke-width",2)
n.i(0,"stroke-linecap","round")
n.i(0,"stroke-linejoin","round")
n.i(0,"focusable","false")
n.i(0,"aria-hidden","true")
s=A.j_(c)
r=A.j_(c)
p=A.q(n,null,null,A.av(["display","inline-block","width",s,"height",r,"color",b==null?q:b,"vertical-align","middle","flex-shrink",0],p,o),B.a)
o=A.m([],t.Y)
n=a.c
s=A.a4(n)
B.b.G(o,new A.N(n,s.h("w(1)").a(new A.es()),s.h("N<1,w>")))
return new A.cY("svg",p,o)},
j_(a){return""+a+"px"},
aD:function aD(a,b){this.a=a
this.c=b},
V:function V(a){this.b=a},
cY:function cY(a,b,c){this.a=a
this.b=b
this.c=c},
es:function es(){},
u:function u(a,b,c){this.a=a
this.b=b
this.c=c},
cZ:function cZ(a,b,c){this.a=a
this.b=b
this.c=c},
au(a,b,c,d,e){var s=A.aS(B.a,t.N,t.X)
s.i(0,"href",d)
if(e!=null)s.i(0,"target",e)
return new A.d7("a",A.q(s,null,c,B.a,B.a),A.t(a,b))},
d7:function d7(a,b,c){this.a=a
this.b=b
this.c=c},
ag(a,b){var s=null,r=b.x
if(r===B.i)r=B.d
else if(r==null)r=B.d
return new A.dq("div",A.q(B.a,s,A.a(s,b.z,s,s,b.p4,b.aq,s,b.au,s,s,s,s,s,s,b.fx,s,s,b.x2,b.ap,s,s,s,r,s,s,s,B.a8,s,s,b.ay,s,s,s,b.rx,b.ry,b.y,s,s,s,b.d,s,s,b.as,s,b.fy,s,b.ae,s,s,b.b,s,s,b.f,b.ad,b.r,b.e,s,b.aw,s,b.id,s,s,s,b.a,b.dx,b.ar,s,b.fr,s,s,s,b.av,b.ac,b.xr,s,s,s,b.dy,b.p3,b.az,s,s,b.c,s,s,b.af,b.go),B.di,B.a),A.t(s,a))},
dq:function dq(a,b,c){this.a=a
this.b=b
this.c=c},
lT(a,b,c,d,e){var s=null,r=$.jH().Z(A.lU(c)).Z(A.lV(e,d)),q=A.a(A.a(s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,new A.am("scale(0.98)"),s,s,s,s,s,s,s,s),s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,A.a(s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,"none",s,s,s,s,s,s,s,s,s,s,s,s,new A.a6(0,0,3,A.jm(d)),s,s,s,s,s,s,s,s,s,s,s,s,s,s,s),A.a(s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,"none",s,s,s,s,s,s,s,s,s,s,s,s,new A.a6(0,0,3,A.jm(d)),s,s,s,s,s,s,s,s,s,s,s,s,s,s,s),s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s)
return r.Z(q)},
lU(a){var s
switch(a.a){case 0:s=B.bt
break
case 1:s=B.bm
break
case 2:s=B.bB
break
case 3:s=B.bA
break
default:s=null}return s},
lV(a,b){var s,r=null
switch(a.a){case 0:s=A.a(r,r,r,r,r,A.jo(b),r,A.a0(A.jo(b)),r,r,r,r,r,r,r,r,r,A.mn(b),r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r)
break
case 1:s=A.a(r,r,r,r,r,A.jn(b),r,A.a0(A.jn(b)),r,r,r,r,r,r,r,r,r,A.i8(b),r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r)
break
case 2:s=A.a(r,r,r,r,r,B.l,r,A.a0(A.mm(b)),r,r,r,r,r,r,r,r,r,A.i8(b),r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r)
break
case 3:s=A.a(r,r,r,r,r,B.l,r,B.ap,r,r,r,r,r,r,r,r,r,A.i8(b),r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r)
break
default:s=r}return s},
jo(a){var s
switch(a.a){case 0:s=new A.c("color.neutralSolid","#111827").n()
break
case 1:s=new A.c("color.primarySolid","#155eef").n()
break
case 2:s=new A.c("color.successSolid","#079455").n()
break
case 3:s=new A.c("color.warningSolid","#dc6803").n()
break
case 4:s=new A.c("color.dangerSolid","#d92d20").n()
break
case 5:s=new A.c("color.infoSolid","#1570ef").n()
break
default:s=null}return s},
jn(a){var s
switch(a.a){case 0:s=new A.c("color.neutralSoft","#f3f4f6").n()
break
case 1:s=new A.c("color.primarySoft","#eff4ff").n()
break
case 2:s=new A.c("color.successSoft","#ecfdf3").n()
break
case 3:s=new A.c("color.warningSoft","#fffaeb").n()
break
case 4:s=new A.c("color.dangerSoft","#fef3f2").n()
break
case 5:s=new A.c("color.infoSoft","#eff8ff").n()
break
default:s=null}return s},
mm(a){var s
switch(a.a){case 0:s=new A.c("color.neutralBorder","#d1d5db").n()
break
case 1:s=new A.c("color.primaryBorder","#b2ccff").n()
break
case 2:s=new A.c("color.successBorder","#abefc6").n()
break
case 3:s=new A.c("color.warningBorder","#fedf89").n()
break
case 4:s=new A.c("color.dangerBorder","#fecdca").n()
break
case 5:s=new A.c("color.infoBorder","#b2ddff").n()
break
default:s=null}return s},
i8(a){var s
switch(a.a){case 0:s=new A.c("color.neutralText","#374151").n()
break
case 1:s=new A.c("color.primaryText","#1849a9").n()
break
case 2:s=new A.c("color.successText","#067647").n()
break
case 3:s=new A.c("color.warningText","#b54708").n()
break
case 4:s=new A.c("color.dangerText","#b42318").n()
break
case 5:s=new A.c("color.infoText","#175cd3").n()
break
default:s=null}return s},
mn(a){var s
switch(a.a){case 3:s=new A.c("color.warningOnSolid","#111827").n()
break
default:s=new A.c("color.onSolid","#ffffff").n()
break}return s},
jm(a){var s
switch(a.a){case 0:s=new A.c("color.neutralFocus","#9ca3af").n()
break
case 1:s=new A.c("color.primaryFocus","#155eef").n()
break
case 2:s=new A.c("color.successFocus","#079455").n()
break
case 3:s=new A.c("color.warningFocus","#dc6803").n()
break
case 4:s=new A.c("color.dangerFocus","#d92d20").n()
break
case 5:s=new A.c("color.infoFocus","#1570ef").n()
break
default:s=null}return s},
dC:function dC(a,b){this.a=a
this.b=b},
e5:function e5(a,b){this.a=a
this.b=b},
bJ:function bJ(a,b){this.a=a
this.b=b},
lJ(a){var s
switch(a){case"light":s=B.B
break
case"dark":s=B.q
break
default:s=null
break}return s},
el:function el(a){var _=this
_.a=a
_.d=_.c=_.b=null},
lP(a){var s=A.k5(new A.a3(B.ae,t.c8.a(new A.h0(a)),t.bv),t.q)
if(s!=null)return s.b
return new A.X(new A.a3(A.m(a.split("-"),t.s),t.Q.a(new A.h1()),t.B),t.dG.a(new A.h2()),t.di).C(0," ")},
bH:function bH(a,b,c){var _=this
_.y=a
_.z=b
_.e=_.d=null
_.f=!1
_.a=c
_.b=null
_.c=!1},
h0:function h0(a){this.a=a},
h1:function h1(){},
h2:function h2(){},
cX:function cX(a,b,c,d){var _=this
_.y=a
_.z=b
_.Q=c
_.e=_.d=null
_.f=!1
_.a=d
_.b=null
_.c=!1},
eq:function eq(a){this.a=a},
er:function er(a,b,c){this.a=a
this.b=b
this.c=c},
ep:function ep(a,b,c){this.a=a
this.b=b
this.c=c},
bo:function bo(a,b){var _=this
_.y=a
_.e=_.d=null
_.f=!1
_.a=b
_.b=null
_.c=!1},
cP:function cP(a,b){var _=this
_.d=a
_.a=b
_.b=null
_.c=!1},
cU:function cU(a){var _=this
_.e=_.d=null
_.f=!1
_.a=a
_.b=null
_.c=!1},
di:function di(a,b){var _=this
_.d=a
_.r=_.f=_.e=!1
_.a=b
_.b=null
_.c=!1},
eP:function eP(a){this.a=a},
eO:function eO(a){this.a=a},
eJ:function eJ(a){this.a=a},
eI:function eI(a){this.a=a},
eR:function eR(a){this.a=a},
eQ:function eQ(a){this.a=a},
eX:function eX(a){this.a=a},
eW:function eW(){},
eU:function eU(a){this.a=a},
eT:function eT(a){this.a=a},
eV:function eV(a){this.a=a},
eS:function eS(a){this.a=a},
eM:function eM(a){this.a=a},
eL:function eL(a){this.a=a},
eN:function eN(a){this.a=a},
eK:function eK(a){this.a=a},
eG:function eG(a){this.a=a},
eF:function eF(a){this.a=a},
eH:function eH(a){this.a=a},
eE:function eE(a){this.a=a},
cd:function cd(a,b,c){var _=this
_.y=a
_.z=b
_.e=_.d=null
_.f=!1
_.a=c
_.b=null
_.c=!1},
hM(a,b,c,d,e){var s=A.lO(new A.fr(c),t.m)
s=s==null?null:A.fT(s)
if(s!=null)a.addEventListener(b,s,!1)
return new A.cj(a,b,s,!1,e.h("cj<0>"))},
lO(a,b){var s=$.O
if(s===B.o)return a
return s.dh(a,b)},
hy:function hy(a,b){this.a=a
this.$ti=b},
fq:function fq(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.$ti=d},
cj:function cj(a,b,c,d,e){var _=this
_.b=a
_.c=b
_.d=c
_.e=d
_.$ti=e},
fr:function fr(a){this.a=a},
md(){A.lY("#app",A.av(["Api",new A.hj()],t.N,t.ex),$.jI())},
hj:function hj(){},
jp(a){return v.mangledGlobalNames[a]},
mj(a){throw A.a5(A.kc(a),new Error())},
fT(a){var s
if(typeof a=="function")throw A.k(A.cE("Attempting to rewrap a JS function.",null))
s=function(b,c){return function(d){return b(c,d,arguments.length)}}(A.l_,a)
s[$.i9()]=a
return s},
l_(a,b,c){t.Z.a(a)
if(A.K(c)>=1)return a.$1(b)
return a.$0()},
cB(a,b,c){var s=A.a4(b),r=s.h("N<1,w>")
s=A.c0(new A.N(b,s.h("w(1)").a(A.i1()),r),r.h("ab.E"))
s.$flags=1
return new A.aj(a,c,s)},
i6(a){var s,r,q,p,o=a.a
if($.j5.F(0,o))return
s=a.gan()
if(B.c.I(s).length===0)return
r=v.G
q=A.S(A.d(r.document).querySelector("head"))
if(q==null)return
p=A.d(A.d(r.document).createElement("style"))
p.setAttribute("data-flint-root-design",o)
p.textContent=s
A.d(q.appendChild(p))
$.j5.B(0,o)},
mf(a){var s,r,q
if($.j6.F(0,a.gcb()))return
s=v.G
r=A.S(A.d(s.document).querySelector("head"))
if(r==null)return
q=A.d(A.d(s.document).createElement("style"))
q.setAttribute("data-flint-stylesheet",a.gcb())
q.textContent=a.gan()
A.d(r.appendChild(q))
$.j6.B(0,a.gcb())},
aH(a,b){return A.hT("p",a,null,B.a,B.a,b)},
R(a,b){return A.hT("span",a,null,B.a,B.a,b)},
hT(a,b,c,d,e,f){return new A.aj(a,A.q(d,c,f,B.a,e),A.t(b,B.f))},
jc(a){var s=null,r=A.a(s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,a,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,"contain",s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,a,s,s,s,s),q=A.aS(B.a,t.N,t.X)
q.i(0,"src","/logo-icon.png")
q.i(0,"alt","Flint Dart logo")
q.i(0,"width",A.i(a,!1))
q.i(0,"height",A.i(a,!1))
q.i(0,"loading","lazy")
q.i(0,"decoding","async")
return new A.cZ("img",A.q(q,s,r,B.de,B.a),B.af)}},B={}
var w=[A,J,B]
var $={}
A.hB.prototype={}
J.d0.prototype={
E(a,b){return a===b},
gD(a){return A.dm(a)},
j(a){return"Instance of '"+A.dn(a)+"'"},
gH(a){return A.bh(A.hU(this))}}
J.d2.prototype={
j(a){return String(a)},
gD(a){return a?519018:218159},
gH(a){return A.bh(t.y)},
$iH:1,
$iI:1}
J.bQ.prototype={
E(a,b){return null==b},
j(a){return"null"},
gD(a){return 0},
$iH:1}
J.bU.prototype={$iM:1}
J.aR.prototype={
gD(a){return 0},
j(a){return String(a)}}
J.dl.prototype={}
J.b8.prototype={}
J.aQ.prototype={
j(a){var s=a[$.jr()]
if(s==null)s=a[$.i9()]
if(s==null)return this.cp(a)
return"JavaScript function for "+J.x(s)},
$iaO:1}
J.bT.prototype={
gD(a){return 0},
j(a){return String(a)}}
J.bV.prototype={
gD(a){return 0},
j(a){return String(a)}}
J.F.prototype={
B(a,b){A.a4(a).c.a(b)
a.$flags&1&&A.dX(a,29)
a.push(b)},
G(a,b){var s
A.a4(a).h("f<1>").a(b)
a.$flags&1&&A.dX(a,"addAll",2)
if(Array.isArray(b)){this.cs(a,b)
return}for(s=J.bn(b);s.m();)a.push(s.gt())},
cs(a,b){var s,r
t.b.a(b)
s=b.length
if(s===0)return
if(a===b)throw A.k(A.af(a))
for(r=0;r<s;++r)a.push(b[r])},
dj(a){a.$flags&1&&A.dX(a,"clear","clear")
a.length=0},
Y(a,b,c){var s=A.a4(a)
return new A.N(a,s.v(c).h("1(2)").a(b),s.h("@<1>").v(c).h("N<1,2>"))},
C(a,b){var s,r=A.it(a.length,"",!1,t.N)
for(s=0;s<a.length;++s)this.i(r,s,A.z(a[s]))
return r.join(b)},
P(a,b){if(!(b>=0&&b<a.length))return A.E(a,b)
return a[b]},
gc7(a){if(a.length>0)return a[0]
throw A.k(A.k4())},
am(a,b){var s,r
A.a4(a).h("I(1)").a(b)
s=a.length
for(r=0;r<s;++r){if(b.$1(a[r]))return!0
if(a.length!==s)throw A.k(A.af(a))}return!1},
dq(a,b){var s,r
A.a4(a).h("I(1)").a(b)
s=a.length
for(r=0;r<s;++r){if(!b.$1(a[r]))return!1
if(a.length!==s)throw A.k(A.af(a))}return!0},
F(a,b){var s
for(s=0;s<a.length;++s)if(J.Y(a[s],b))return!0
return!1},
gca(a){return a.length!==0},
j(a){return A.hA(a,"[","]")},
gu(a){return new J.aZ(a,a.length,A.a4(a).h("aZ<1>"))},
gD(a){return A.dm(a)},
gp(a){return a.length},
k(a,b){if(!(b>=0&&b<a.length))throw A.k(A.h8(a,b))
return a[b]},
i(a,b,c){A.a4(a).c.a(c)
a.$flags&2&&A.dX(a)
if(!(b>=0&&b<a.length))throw A.k(A.h8(a,b))
a[b]=c},
$io:1,
$if:1,
$iA:1}
J.d1.prototype={
dO(a){var s,r,q
if(!Array.isArray(a))return null
s=a.$flags|0
if((s&4)!==0)r="const, "
else if((s&2)!==0)r="unmodifiable, "
else r=(s&1)!==0?"fixed, ":""
q="Instance of '"+A.dn(a)+"'"
if(r==="")return q
return q+" ("+r+"length: "+a.length+")"}}
J.et.prototype={}
J.aZ.prototype={
gt(){var s=this.d
return s==null?this.$ti.c.a(s):s},
m(){var s,r=this,q=r.a,p=q.length
if(r.b!==p){q=A.hs(q)
throw A.k(q)}s=r.c
if(s>=p){r.d=null
return!1}r.d=q[s]
r.c=s+1
return!0},
$iW:1}
J.bR.prototype={
dL(a){var s
if(a>=-2147483648&&a<=2147483647)return a|0
if(isFinite(a)){s=a<0?Math.ceil(a):Math.floor(a)
return s+0}throw A.k(A.dF(""+a+".toInt()"))},
dM(a,b){var s,r,q,p,o
if(b<2||b>36)throw A.k(A.c9(b,2,36,"radix",null))
s=a.toString(b)
r=s.length
q=r-1
if(!(q>=0))return A.E(s,q)
if(s.charCodeAt(q)!==41)return s
p=/^([\da-z]+)(?:\.([\da-z]+))?\(e\+(\d+)\)$/.exec(s)
if(p==null)A.bm(A.dF("Unexpected toString result: "+s))
r=p.length
if(1>=r)return A.E(p,1)
s=p[1]
if(3>=r)return A.E(p,3)
o=+p[3]
r=p[2]
if(r!=null){s+=r
o-=r.length}return s+B.c.cl("0",o)},
j(a){if(a===0&&1/a<0)return"-0.0"
else return""+a},
gD(a){var s,r,q,p,o=a|0
if(a===o)return o&536870911
s=Math.abs(a)
r=Math.log(s)/0.6931471805599453|0
q=Math.pow(2,r)
p=s<1?s/q:q/s
return((p*9007199254740992|0)+(p*3542243181176521|0))*599197+r*1259&536870911},
ck(a,b){var s=a%b
if(s===0)return 0
if(s>0)return s
return s+b},
bQ(a,b){var s
if(a>0)s=this.d9(a,b)
else{s=b>31?31:b
s=a>>s>>>0}return s},
d9(a,b){return b>31?0:a>>>b},
gH(a){return A.bh(t.o)},
$iG:1,
$ibl:1}
J.bP.prototype={
gH(a){return A.bh(t.S)},
$iH:1,
$ie:1}
J.d3.prototype={
gH(a){return A.bh(t.i)},
$iH:1}
J.b4.prototype={
bW(a,b){return new A.dT(b,a,0)},
K(a,b){var s=b.length
if(s>a.length)return!1
return b===a.substring(0,s)},
a0(a,b,c){return a.substring(b,A.ki(b,c,a.length))},
aI(a,b){return this.a0(a,b,null)},
I(a){var s,r,q,p=a.trim(),o=p.length
if(o===0)return p
if(0>=o)return A.E(p,0)
if(p.charCodeAt(0)===133){s=J.ka(p,1)
if(s===o)return""}else s=0
r=o-1
if(!(r>=0))return A.E(p,r)
q=p.charCodeAt(r)===133?J.kb(p,r):o
if(s===0&&q===o)return p
return p.substring(s,q)},
cl(a,b){var s,r
if(0>=b)return""
if(b===1||a.length===0)return a
if(b!==b>>>0)throw A.k(B.aG)
for(s=a,r="";;){if((b&1)===1)r=s+r
b=b>>>1
if(b===0)break
s+=s}return r},
j(a){return a},
gD(a){var s,r,q
for(s=a.length,r=0,q=0;q<s;++q){r=r+a.charCodeAt(q)&536870911
r=r+((r&524287)<<10)&536870911
r^=r>>6}r=r+((r&67108863)<<3)&536870911
r^=r>>11
return r+((r&16383)<<15)&536870911},
gH(a){return A.bh(t.N)},
gp(a){return a.length},
$iH:1,
$ieZ:1,
$ib:1}
A.d6.prototype={
j(a){return"LateInitializationError: "+this.a}}
A.bK.prototype={
gp(a){return this.a.length},
k(a,b){var s=this.a
if(!(b>=0&&b<s.length))return A.E(s,b)
return s.charCodeAt(b)}}
A.f2.prototype={}
A.o.prototype={}
A.ab.prototype={
gu(a){var s=this
return new A.aF(s,s.gp(s),A.r(s).h("aF<ab.E>"))},
gX(a){return this.gp(this)===0},
C(a,b){var s,r,q,p=this,o=p.gp(p)
if(b.length!==0){if(o===0)return""
s=A.z(p.P(0,0))
if(o!==p.gp(p))throw A.k(A.af(p))
for(r=s,q=1;q<o;++q){r=r+b+A.z(p.P(0,q))
if(o!==p.gp(p))throw A.k(A.af(p))}return r.charCodeAt(0)==0?r:r}else{for(q=0,r="";q<o;++q){r+=A.z(p.P(0,q))
if(o!==p.gp(p))throw A.k(A.af(p))}return r.charCodeAt(0)==0?r:r}},
bh(a,b){return this.bm(0,A.r(this).h("I(ab.E)").a(b))},
Y(a,b,c){var s=A.r(this)
return new A.N(this,s.v(c).h("1(ab.E)").a(b),s.h("@<ab.E>").v(c).h("N<1,2>"))},
cg(a,b){var s=A.r(this).h("ab.E")
if(b)s=A.c0(this,s)
else{s=A.c0(this,s)
s.$flags=1
s=s}return s}}
A.aF.prototype={
gt(){var s=this.d
return s==null?this.$ti.c.a(s):s},
m(){var s,r=this,q=r.a,p=J.ha(q),o=p.gp(q)
if(r.b!==o)throw A.k(A.af(q))
s=r.c
if(s>=o){r.d=null
return!1}r.d=p.P(q,s);++r.c
return!0},
$iW:1}
A.X.prototype={
gu(a){return new A.c1(J.bn(this.a),this.b,A.r(this).h("c1<1,2>"))},
gp(a){return J.dY(this.a)}}
A.b1.prototype={$io:1}
A.c1.prototype={
m(){var s=this,r=s.b
if(r.m()){s.a=s.c.$1(r.gt())
return!0}s.a=null
return!1},
gt(){var s=this.a
return s==null?this.$ti.y[1].a(s):s},
$iW:1}
A.N.prototype={
gp(a){return J.dY(this.a)},
P(a,b){return this.b.$1(J.jL(this.a,b))}}
A.a3.prototype={
gu(a){return new A.b9(J.bn(this.a),this.b,this.$ti.h("b9<1>"))},
Y(a,b,c){var s=this.$ti
return new A.X(this,s.v(c).h("1(2)").a(b),s.h("@<1>").v(c).h("X<1,2>"))}}
A.b9.prototype={
m(){var s,r
for(s=this.a,r=this.b;s.m();)if(r.$1(s.gt()))return!0
return!1},
gt(){return this.a.gt()},
$iW:1}
A.ad.prototype={}
A.cf.prototype={}
A.by.prototype={}
A.j.prototype={$r:"+(1,2)",$s:1}
A.D.prototype={$r:"+(1,2,3)",$s:2}
A.bL.prototype={
gX(a){return this.gp(this)===0},
j(a){return A.hF(this)},
i(a,b,c){var s=A.r(this)
s.c.a(b)
s.y[1].a(c)
A.ii()},
a_(a,b){A.ii()},
gJ(){return new A.bB(this.dn(),A.r(this).h("bB<B<1,2>>"))},
dn(){var s=this
return function(){var r=0,q=1,p=[],o,n,m,l,k
return function $async$gJ(a,b,c){if(b===1){p.push(c)
r=q}for(;;)switch(r){case 0:o=s.gM(),o=o.gu(o),n=A.r(s),m=n.y[1],n=n.h("B<1,2>")
case 2:if(!o.m()){r=3
break}l=o.gt()
k=s.k(0,l)
r=4
return a.b=new A.B(l,k==null?m.a(k):k,n),1
case 4:r=2
break
case 3:return 0
case 1:return a.c=p.at(-1),3}}}},
be(a,b,c,d){var s=A.Z(c,d)
this.T(0,new A.e6(this,A.r(this).v(c).v(d).h("B<1,2>(3,4)").a(b),s))
return s},
$iac:1}
A.e6.prototype={
$2(a,b){var s=A.r(this.a),r=this.b.$2(s.c.a(a),s.y[1].a(b))
this.c.i(0,r.a,r.b)},
$S(){return A.r(this.a).h("~(1,2)")}}
A.y.prototype={
gp(a){return this.b.length},
gbz(){var s=this.$keys
if(s==null){s=Object.keys(this.a)
this.$keys=s}return s},
A(a){if(typeof a!="string")return!1
if("__proto__"===a)return!1
return this.a.hasOwnProperty(a)},
k(a,b){if(!this.A(b))return null
return this.b[this.a[b]]},
T(a,b){var s,r,q,p
this.$ti.h("~(1,2)").a(b)
s=this.gbz()
r=this.b
for(q=s.length,p=0;p<q;++p)b.$2(s[p],r[p])},
gM(){return new A.cl(this.gbz(),this.$ti.h("cl<1>"))}}
A.cl.prototype={
gp(a){return this.a.length},
gu(a){var s=this.a
return new A.bc(s,s.length,this.$ti.h("bc<1>"))}}
A.bc.prototype={
gt(){var s=this.d
return s==null?this.$ti.c.a(s):s},
m(){var s=this,r=s.c
if(r>=s.b){s.d=null
return!1}s.d=s.a[r]
s.c=r+1
return!0},
$iW:1}
A.bM.prototype={}
A.br.prototype={
gp(a){return this.b},
gu(a){var s,r=this,q=r.$keys
if(q==null){q=Object.keys(r.a)
r.$keys=q}s=q
return new A.bc(s,s.length,r.$ti.h("bc<1>"))},
F(a,b){if("__proto__"===b)return!1
return this.a.hasOwnProperty(b)}}
A.cb.prototype={}
A.fg.prototype={
R(a){var s,r,q=this,p=new RegExp(q.a).exec(a)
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
A.c6.prototype={
j(a){return"Null check operator used on a null value"}}
A.d4.prototype={
j(a){var s,r=this,q="NoSuchMethodError: method not found: '",p=r.b
if(p==null)return"NoSuchMethodError: "+r.a
s=r.c
if(s==null)return q+p+"' ("+r.a+")"
return q+p+"' on '"+s+"' ("+r.a+")"}}
A.dE.prototype={
j(a){var s=this.a
return s.length===0?"Error":"Error: "+s}}
A.eY.prototype={
j(a){return"Throw of null ('"+(this.a===null?"null":"undefined")+"' from JavaScript)"}}
A.bN.prototype={}
A.ct.prototype={
j(a){var s,r=this.b
if(r!=null)return r
r=this.a
s=r!==null&&typeof r==="object"?r.stack:null
return this.b=s==null?"":s},
$iaU:1}
A.aM.prototype={
j(a){var s=this.constructor,r=s==null?null:s.name
return"Closure '"+A.jq(r==null?"unknown":r)+"'"},
$iaO:1,
gdR(){return this},
$C:"$1",
$R:1,
$D:null}
A.cI.prototype={$C:"$0",$R:0}
A.cJ.prototype={$C:"$2",$R:2}
A.dz.prototype={}
A.dt.prototype={
j(a){var s=this.$static_name
if(s==null)return"Closure of unknown static method"
return"Closure '"+A.jq(s)+"'"}}
A.bp.prototype={
E(a,b){if(b==null)return!1
if(this===b)return!0
if(!(b instanceof A.bp))return!1
return this.$_target===b.$_target&&this.a===b.a},
gD(a){return(A.jh(this.a)^A.dm(this.$_target))>>>0},
j(a){return"Closure '"+this.$_name+"' of "+("Instance of '"+A.dn(this.a)+"'")}}
A.dr.prototype={
j(a){return"RuntimeError: "+this.a}}
A.aE.prototype={
gp(a){return this.a},
gX(a){return this.a===0},
gM(){return new A.b5(this,A.r(this).h("b5<1>"))},
gJ(){return new A.J(this,A.r(this).h("J<1,2>"))},
A(a){var s=this.b
if(s==null)return!1
return s[a]!=null},
G(a,b){A.r(this).h("ac<1,2>").a(b).T(0,new A.eu(this))},
k(a,b){var s,r,q,p,o=null
if(typeof b=="string"){s=this.b
if(s==null)return o
r=s[b]
q=r==null?o:r.b
return q}else if(typeof b=="number"&&(b&0x3fffffff)===b){p=this.c
if(p==null)return o
r=p[b]
q=r==null?o:r.b
return q}else return this.dF(b)},
dF(a){var s,r,q=this.d
if(q==null)return null
s=this.cQ(q,a)
r=this.c9(s,a)
if(r<0)return null
return s[r].b},
i(a,b,c){var s,r,q=this,p=A.r(q)
p.c.a(b)
p.y[1].a(c)
if(typeof b=="string"){s=q.b
q.bn(s==null?q.b=q.aW():s,b,c)}else if(typeof b=="number"&&(b&0x3fffffff)===b){r=q.c
q.bn(r==null?q.c=q.aW():r,b,c)}else q.dG(b,c)},
dG(a,b){var s,r,q,p,o=this,n=A.r(o)
n.c.a(a)
n.y[1].a(b)
s=o.d
if(s==null)s=o.d=o.aW()
r=o.c8(a)
q=s[r]
if(q==null)s[r]=[o.aJ(a,b)]
else{p=o.c9(q,a)
if(p>=0)q[p].b=b
else q.push(o.aJ(a,b))}},
a_(a,b){var s=this.d2(this.b,b)
return s},
T(a,b){var s,r,q=this
A.r(q).h("~(1,2)").a(b)
s=q.e
r=q.r
while(s!=null){b.$2(s.a,s.b)
if(r!==q.r)throw A.k(A.af(q))
s=s.c}},
bn(a,b,c){var s,r=A.r(this)
r.c.a(b)
r.y[1].a(c)
s=a[b]
if(s==null)a[b]=this.aJ(b,c)
else s.b=c},
d2(a,b){var s
if(a==null)return null
s=a[b]
if(s==null)return null
this.df(s)
delete a[b]
return s.b},
bo(){this.r=this.r+1&1073741823},
aJ(a,b){var s=this,r=A.r(s),q=new A.ey(r.c.a(a),r.y[1].a(b))
if(s.e==null)s.e=s.f=q
else{r=s.f
r.toString
q.d=r
s.f=r.c=q}++s.a
s.bo()
return q},
df(a){var s=this,r=a.d,q=a.c
if(r==null)s.e=q
else r.c=q
if(q==null)s.f=r
else q.d=r;--s.a
s.bo()},
c8(a){return J.az(a)&1073741823},
cQ(a,b){return a[this.c8(b)]},
c9(a,b){var s,r
if(a==null)return-1
s=a.length
for(r=0;r<s;++r)if(J.Y(a[r].a,b))return r
return-1},
j(a){return A.hF(this)},
aW(){var s=Object.create(null)
s["<non-identifier-key>"]=s
delete s["<non-identifier-key>"]
return s},
$iir:1}
A.eu.prototype={
$2(a,b){var s=this.a,r=A.r(s)
s.i(0,r.c.a(a),r.y[1].a(b))},
$S(){return A.r(this.a).h("~(1,2)")}}
A.ey.prototype={}
A.b5.prototype={
gp(a){return this.a.a},
gX(a){return this.a.a===0},
gu(a){var s=this.a
return new A.c_(s,s.r,s.e,this.$ti.h("c_<1>"))},
F(a,b){return this.a.A(b)}}
A.c_.prototype={
gt(){return this.d},
m(){var s,r=this,q=r.a
if(r.b!==q.r)throw A.k(A.af(q))
s=r.c
if(s==null){r.d=null
return!1}else{r.d=s.a
r.c=s.c
return!0}},
$iW:1}
A.ez.prototype={
gp(a){return this.a.a},
gu(a){var s=this.a
return new A.b6(s,s.r,s.e,this.$ti.h("b6<1>"))}}
A.b6.prototype={
gt(){return this.d},
m(){var s,r=this,q=r.a
if(r.b!==q.r)throw A.k(A.af(q))
s=r.c
if(s==null){r.d=null
return!1}else{r.d=s.b
r.c=s.c
return!0}},
$iW:1}
A.J.prototype={
gp(a){return this.a.a},
gu(a){var s=this.a
return new A.bZ(s,s.r,s.e,this.$ti.h("bZ<1,2>"))}}
A.bZ.prototype={
gt(){var s=this.d
s.toString
return s},
m(){var s,r=this,q=r.a
if(r.b!==q.r)throw A.k(A.af(q))
s=r.c
if(s==null){r.d=null
return!1}else{r.d=new A.B(s.a,s.b,r.$ti.h("B<1,2>"))
r.c=s.c
return!0}},
$iW:1}
A.hd.prototype={
$1(a){return this.a(a)},
$S:11}
A.he.prototype={
$2(a,b){return this.a(a,b)},
$S:37}
A.hf.prototype={
$1(a){return this.a(A.v(a))},
$S:21}
A.aK.prototype={
j(a){return this.bT(!1)},
bT(a){var s,r,q,p,o,n=this.cN(),m=this.aT(),l=(a?"Record ":"")+"("
for(s=n.length,r="",q=0;q<s;++q,r=", "){l+=r
p=n[q]
if(typeof p=="string")l=l+p+": "
if(!(q<m.length))return A.E(m,q)
o=m[q]
l=a?l+A.ix(o):l+A.z(o)}l+=")"
return l.charCodeAt(0)==0?l:l},
cN(){var s,r=this.$s
while($.fH.length<=r)B.b.B($.fH,null)
s=$.fH[r]
if(s==null){s=this.cF()
B.b.i($.fH,r,s)}return s},
cF(){var s,r,q,p=this.$r,o=p.indexOf("("),n=p.substring(1,o),m=p.substring(o),l=m==="()"?0:m.replace(/[^,]/g,"").length+1,k=A.m(new Array(l),t.f)
for(s=0;s<l;++s)k[s]=s
if(n!==""){r=n.split(",")
s=r.length
for(q=l;s>0;){--q;--s
B.b.i(k,q,r[s])}}k=A.iu(k,!1,t.K)
k.$flags=3
return k}}
A.bz.prototype={
aT(){return[this.a,this.b]},
E(a,b){if(b==null)return!1
return b instanceof A.bz&&this.$s===b.$s&&J.Y(this.a,b.a)&&J.Y(this.b,b.b)},
gD(a){return A.iv(this.$s,this.a,this.b,B.K)}}
A.bA.prototype={
aT(){return[this.a,this.b,this.c]},
E(a,b){var s=this
if(b==null)return!1
return b instanceof A.bA&&s.$s===b.$s&&J.Y(s.a,b.a)&&J.Y(s.b,b.b)&&J.Y(s.c,b.c)},
gD(a){var s=this
return A.iv(s.$s,s.a,s.b,s.c)}}
A.bS.prototype={
j(a){return"RegExp/"+this.a+"/"+this.b.flags},
gbD(){var s=this,r=s.c
if(r!=null)return r
r=s.b
return s.c=A.ip(s.a,r.multiline,!r.ignoreCase,r.unicode,r.dotAll,"g")},
dC(a){var s=this.b.exec(a)
if(s==null)return null
return new A.cn(s)},
bW(a,b){return new A.dI(this,b,0)},
cM(a,b){var s,r=this.gbD()
if(r==null)r=A.ah(r)
r.lastIndex=b
s=r.exec(a)
if(s==null)return null
return new A.cn(s)},
$ieZ:1,
$ikj:1}
A.cn.prototype={
gbk(){return this.b.index},
gb8(){var s=this.b
return s.index+s[0].length},
$ibt:1,
$ica:1}
A.dI.prototype={
gu(a){return new A.dJ(this.a,this.b,this.c)}}
A.dJ.prototype={
gt(){var s=this.d
return s==null?t.cz.a(s):s},
m(){var s,r,q,p,o,n,m=this,l=m.b
if(l==null)return!1
s=m.c
r=l.length
if(s<=r){q=m.a
p=q.cM(l,s)
if(p!=null){m.d=p
o=p.gb8()
if(p.b.index===o){s=!1
if(q.b.unicode){q=m.c
n=q+1
if(n<r){if(!(q>=0&&q<r))return A.E(l,q)
q=l.charCodeAt(q)
if(q>=55296&&q<=56319){if(!(n>=0))return A.E(l,n)
s=l.charCodeAt(n)
s=s>=56320&&s<=57343}}}o=(s?o+1:o)+1}m.c=o
return!0}}m.b=m.d=null
return!1},
$iW:1}
A.dv.prototype={
gb8(){return this.a+this.c.length},
$ibt:1,
gbk(){return this.a}}
A.dT.prototype={
gu(a){return new A.dU(this.a,this.b,this.c)}}
A.dU.prototype={
m(){var s,r,q=this,p=q.c,o=q.b,n=o.length,m=q.a,l=m.length
if(p+n>l){q.d=null
return!1}s=m.indexOf(o,p)
if(s<0){q.c=l+1
q.d=null
return!1}r=s+n
q.d=new A.dv(s,o)
q.c=r===q.c?r+1:r
return!0},
gt(){var s=this.d
s.toString
return s},
$iW:1}
A.bu.prototype={
gH(a){return B.fz},
$iH:1}
A.c4.prototype={}
A.d9.prototype={
gH(a){return B.fA},
$iH:1}
A.bv.prototype={
gp(a){return a.length},
$ial:1}
A.c2.prototype={
k(a,b){A.bf(b,a,a.length)
return a[b]},
$io:1,
$if:1,
$iA:1}
A.c3.prototype={$io:1,$if:1,$iA:1}
A.da.prototype={
gH(a){return B.fB},
$iH:1}
A.db.prototype={
gH(a){return B.fC},
$iH:1}
A.dc.prototype={
gH(a){return B.fD},
k(a,b){A.bf(b,a,a.length)
return a[b]},
$iH:1}
A.dd.prototype={
gH(a){return B.fE},
k(a,b){A.bf(b,a,a.length)
return a[b]},
$iH:1}
A.de.prototype={
gH(a){return B.fF},
k(a,b){A.bf(b,a,a.length)
return a[b]},
$iH:1}
A.df.prototype={
gH(a){return B.fH},
k(a,b){A.bf(b,a,a.length)
return a[b]},
$iH:1}
A.dg.prototype={
gH(a){return B.fI},
k(a,b){A.bf(b,a,a.length)
return a[b]},
$iH:1}
A.c5.prototype={
gH(a){return B.fJ},
gp(a){return a.length},
k(a,b){A.bf(b,a,a.length)
return a[b]},
$iH:1}
A.dh.prototype={
gH(a){return B.fK},
gp(a){return a.length},
k(a,b){A.bf(b,a,a.length)
return a[b]},
$iH:1}
A.co.prototype={}
A.cp.prototype={}
A.cq.prototype={}
A.cr.prototype={}
A.aw.prototype={
h(a){return A.cy(v.typeUniverse,this,a)},
v(a){return A.iR(v.typeUniverse,this,a)}}
A.dO.prototype={}
A.fK.prototype={
j(a){return A.an(this.a,null)}}
A.dN.prototype={
j(a){return this.a}}
A.cu.prototype={$iaI:1}
A.fm.prototype={
$1(a){var s=this.a,r=s.a
s.a=null
r.$0()},
$S:13}
A.fl.prototype={
$1(a){var s,r
this.a.a=t.M.a(a)
s=this.b
r=this.c
s.firstChild?s.removeChild(r):s.appendChild(r)},
$S:18}
A.fn.prototype={
$0(){this.a.$0()},
$S:12}
A.fo.prototype={
$0(){this.a.$0()},
$S:12}
A.fI.prototype={
cq(a,b){if(self.setTimeout!=null)self.setTimeout(A.h3(new A.fJ(this,b),0),a)
else throw A.k(A.dF("`setTimeout()` not found."))}}
A.fJ.prototype={
$0(){this.b.$0()},
$S:0}
A.dK.prototype={
b3(a){var s,r=this,q=r.$ti
q.h("1/?").a(a)
if(a==null)a=q.c.a(a)
if(!r.b)r.a.bt(a)
else{s=r.a
if(q.h("at<1>").b(a))s.bw(a)
else s.bx(a)}},
b5(a,b){var s
if(b==null)b=A.dZ(a)
s=this.a
if(this.b)s.aO(new A.ap(a,b))
else s.aL(new A.ap(a,b))}}
A.fO.prototype={
$1(a){return this.a.$2(0,a)},
$S:5}
A.fP.prototype={
$2(a,b){this.a.$2(1,new A.bN(a,t.j.a(b)))},
$S:40}
A.h_.prototype={
$2(a,b){this.a(A.K(a),b)},
$S:15}
A.a9.prototype={
gt(){var s=this.b
return s==null?this.$ti.c.a(s):s},
d4(a,b){var s,r,q
a=A.K(a)
b=b
s=this.a
for(;;)try{r=s(this,a,b)
return r}catch(q){b=q
a=1}},
m(){var s,r,q,p,o=this,n=null,m=0
for(;;){s=o.d
if(s!=null)try{if(s.m()){o.b=s.gt()
return!0}else o.d=null}catch(r){n=r
m=1
o.d=null}q=o.d4(m,n)
if(1===q)return!0
if(0===q){o.b=null
p=o.e
if(p==null||p.length===0){o.a=A.iL
return!1}if(0>=p.length)return A.E(p,-1)
o.a=p.pop()
m=0
n=null
continue}if(2===q){m=0
n=null
continue}if(3===q){n=o.c
o.c=null
p=o.e
if(p==null||p.length===0){o.b=null
o.a=A.iL
throw n
return!1}if(0>=p.length)return A.E(p,-1)
o.a=p.pop()
m=1
continue}throw A.k(A.aV("sync*"))}return!1},
dT(a){var s,r,q=this
if(a instanceof A.bB){s=a.a()
r=q.e
if(r==null)r=q.e=[]
B.b.B(r,q.a)
q.a=s
return 2}else{q.d=J.bn(a)
return 2}},
$iW:1}
A.bB.prototype={
gu(a){return new A.a9(this.a(),this.$ti.h("a9<1>"))}}
A.ap.prototype={
j(a){return A.z(this.a)},
$iL:1,
ga2(){return this.b}}
A.dM.prototype={
b5(a,b){var s=this.a
if((s.a&30)!==0)throw A.k(A.aV("Future already completed"))
s.aL(A.le(a,b))},
b4(a){return this.b5(a,null)}}
A.ch.prototype={
b3(a){var s,r=this.$ti
r.h("1/?").a(a)
s=this.a
if((s.a&30)!==0)throw A.k(A.aV("Future already completed"))
s.bt(r.h("1/").a(a))}}
A.ba.prototype={
dI(a){var s
if((this.c&15)!==6)return!0
s=this.b.b
return s.ak(s,t.al.a(this.d),a.a,t.y,t.K)},
dE(a){var s,r=this,q=r.e,p=null,o=t.z,n=t.K,m=a.a,l=r.b.b
if(t.R.b(q))p=l.d5(l,q,m,a.b,o,n,t.j)
else p=l.ak(l,t.v.a(q),m,o,n)
try{o=r.$ti.h("2/").a(p)
return o}catch(s){if(t.eK.b(A.aL(s))){if((r.c&1)!==0)throw A.k(A.cE("The error handler of Future.then must return a value of the returned future's type","onError"))
throw A.k(A.cE("The error handler of Future.catchError must return a value of the future's type","onError"))}else throw s}}}
A.U.prototype={
cf(a,b,c){var s,r,q,p=this.$ti
p.v(c).h("1/(2)").a(a)
s=$.O
if(s===B.o){if(b!=null&&!t.R.b(b)&&!t.v.b(b))throw A.k(A.cF(b,"onError",u.c))}else{r=p.c
a=s.b_(s,c.h("@<0/>").v(r).h("1(2)").a(a),c.h("0/"),r)
if(b!=null)b=A.lv(b,s)}q=new A.U(s,c.h("U<0>"))
r=b==null?1:3
this.aK(new A.ba(q,r,a,b,p.h("@<1>").v(c).h("ba<1,2>")))
return q},
bS(a,b,c){var s,r=this.$ti
r.v(c).h("1/(2)").a(a)
s=new A.U($.O,c.h("U<0>"))
this.aK(new A.ba(s,19,a,b,r.h("@<1>").v(c).h("ba<1,2>")))
return s},
d8(a){this.a=this.a&1|16
this.c=a},
ah(a){this.a=a.a&30|this.a&1
this.c=a.c},
aK(a){var s,r=this,q=r.a
if(q<=3){a.a=t.F.a(r.c)
r.c=a}else{if((q&4)!==0){s=t._.a(r.c)
if((s.a&24)===0){s.aK(a)
return}r.ah(s)}q=r.b
q.a9(q,new A.ft(r,a))}},
bH(a){var s,r,q,p,o,n,m=this,l={}
l.a=a
if(a==null)return
s=m.a
if(s<=3){r=t.F.a(m.c)
m.c=a
if(r!=null){q=a.a
for(p=a;q!=null;p=q,q=o)o=q.a
p.a=r}}else{if((s&4)!==0){n=t._.a(m.c)
if((n.a&24)===0){n.bH(a)
return}m.ah(n)}l.a=m.aj(a)
s=m.b
s.a9(s,new A.fx(l,m))}},
a8(){var s=t.F.a(this.c)
this.c=null
return this.aj(s)},
aj(a){var s,r,q
for(s=a,r=null;s!=null;r=s,s=q){q=s.a
s.a=r}return r},
bx(a){var s,r=this
r.$ti.c.a(a)
s=r.a8()
r.a=8
r.c=a
A.bb(r,s)},
cD(a){var s=this.a8()
this.ah(a)
A.bb(this,s)},
aO(a){var s=this.a8()
this.d8(a)
A.bb(this,s)},
bt(a){var s=this.$ti
s.h("1/").a(a)
if(s.h("at<1>").b(a)){this.bw(a)
return}this.cB(a)},
cB(a){var s,r=this
r.$ti.c.a(a)
r.a^=2
s=r.b
s.a9(s,new A.fv(r,a))},
bw(a){A.hN(this.$ti.h("at<1>").a(a),this,!1)
return},
aL(a){var s
this.a^=2
s=this.b
s.a9(s,new A.fu(this,a))},
$iat:1}
A.ft.prototype={
$0(){A.bb(this.a,this.b)},
$S:0}
A.fx.prototype={
$0(){A.bb(this.b,this.a.a)},
$S:0}
A.fw.prototype={
$0(){A.hN(this.a.a,this.b,!0)},
$S:0}
A.fv.prototype={
$0(){this.a.bx(this.b)},
$S:0}
A.fu.prototype={
$0(){this.a.aO(this.b)},
$S:0}
A.fA.prototype={
$0(){var s,r,q,p,o,n,m,l,k=this,j=null
try{q=k.a.a
p=q.b.b
j=p.bP(p,t.fO.a(q.d),t.z)}catch(o){s=A.aL(o)
r=A.bi(o)
if(k.c&&t.n.a(k.b.a.c).a===s){q=k.a
q.c=t.n.a(k.b.a.c)}else{q=s
p=r
if(p==null)p=A.dZ(q)
n=k.a
n.c=new A.ap(q,p)
q=n}q.b=!0
return}if(j instanceof A.U&&(j.a&24)!==0){if((j.a&16)!==0){q=k.a
q.c=t.n.a(j.c)
q.b=!0}return}if(j instanceof A.U){m=k.b.a
l=new A.U(m.b,m.$ti)
j.cf(new A.fB(l,m),new A.fC(l),t.H)
q=k.a
q.c=l
q.b=!1}},
$S:0}
A.fB.prototype={
$1(a){this.a.cD(this.b)},
$S:13}
A.fC.prototype={
$2(a,b){A.ah(a)
t.j.a(b)
this.a.aO(new A.ap(a,b))},
$S:16}
A.fz.prototype={
$0(){var s,r,q,p,o,n,m,l,k
try{q=this.a
p=q.a
o=p.$ti
n=o.c
m=n.a(this.b)
l=p.b.b
q.c=l.ak(l,o.h("2/(1)").a(p.d),m,o.h("2/"),n)}catch(k){s=A.aL(k)
r=A.bi(k)
q=s
p=r
if(p==null)p=A.dZ(q)
o=this.a
o.c=new A.ap(q,p)
o.b=!0}},
$S:0}
A.fy.prototype={
$0(){var s,r,q,p,o,n,m,l=this
try{s=t.n.a(l.a.a.c)
p=l.b
if(p.a.dI(s)&&p.a.e!=null){p.c=p.a.dE(s)
p.b=!1}}catch(o){r=A.aL(o)
q=A.bi(o)
p=t.n.a(l.a.a.c)
if(p.a===r){n=l.b
n.c=p
p=n}else{p=r
n=q
if(n==null)n=A.dZ(p)
m=l.b
m.c=new A.ap(p,n)
p=m}p.b=!0}},
$S:0}
A.dL.prototype={}
A.du.prototype={
gp(a){var s,r,q=this,p={},o=new A.U($.O,t.fJ)
p.a=0
s=q.$ti
r=s.h("~(1)?").a(new A.f7(p,q))
t.g5.a(new A.f8(p,o))
A.hM(q.a,q.b,r,!1,s.c)
return o}}
A.f7.prototype={
$1(a){this.b.$ti.c.a(a);++this.a.a},
$S(){return this.b.$ti.h("~(1)")}}
A.f8.prototype={
$0(){var s=this.b,r=s.$ti,q=r.h("1/").a(this.a.a),p=s.a8()
r.c.a(q)
s.a=8
s.c=q
A.bb(s,p)},
$S:0}
A.dS.prototype={}
A.fi.prototype={
dK(a,b,c){var s,r,q,p,o=this
c.h("~(0)").a(a)
c.a(b)
try{q=o.ak(o,a,b,t.H,c)
return q}catch(p){s=A.aL(p)
r=A.bi(p)
o.aU(o,s,r)}},
dg(a,b){return new A.fj(this,this.bL(this,b.h("0()").a(a),b),b)},
dh(a,b){return new A.fk(this,this.b_(this,b.h("~(0)").a(a),t.H,b),b)},
aU(a,b,c){var s,r,q,p,o,n,m,l
t.j.a(c)
s=null
if(s==null){A.lw(b,c)
return}r=s.gbj()
q=r.gdS()
p=$.O
try{$.O=q
s.dD(r,r.gaY(),a,b,c)
$.O=p}catch(m){o=A.aL(m)
n=A.bi(m)
$.O=p
l=b===o?c:n
q.aU(r,o,l)}},
bP(a,b,c){var s,r,q
c.h("0()").a(b)
r=$.O
if(r===a)return b.$0()
s=r
$.O=a
try{r=b.$0()
return r}finally{$.O=s}q=null.gbj()
return null.dV(q,q.gaY(),a,b)},
ak(a,b,c,d,e){var s,r,q
d.h("@<0>").v(e).h("1(2)").a(b)
e.a(c)
r=$.O
if(r===a)return b.$1(c)
s=r
$.O=a
try{r=b.$1(c)
return r}finally{$.O=s}q=null.gbj()
return null.dD(q,q.gaY(),a,b,c)},
d5(a,b,c,d,e,f,g){var s,r,q
e.h("@<0>").v(f).v(g).h("1(2,3)").a(b)
f.a(c)
g.a(d)
r=$.O
if(r===a)return b.$2(c,d)
s=r
$.O=a
try{r=b.$2(c,d)
return r}finally{$.O=s}q=null.gbj()
return null.dW(q,q.gaY(),a,b,c,d)},
bL(a,b,c){c.h("0()").a(b)
return b},
b_(a,b,c,d){c.h("@<0>").v(d).h("1(2)").a(b)
return b},
bK(a,b,c,d,e){c.h("@<0>").v(d).v(e).h("1(2,3)").a(b)
return b},
cL(a,b,c){return null},
a9(a,b){A.hX(a,t.M.a(b))
return}}
A.fj.prototype={
$0(){var s=this.a
return s.bP(s,this.b,this.c)},
$S(){return this.c.h("0()")}}
A.fk.prototype={
$1(a){var s=this.c
return this.a.dK(this.b,s.a(a),s)},
$S(){return this.c.h("~(0)")}}
A.fU.prototype={
$0(){A.jZ(this.a,this.b)},
$S:0}
A.bd.prototype={
gu(a){var s=this,r=new A.cm(s,s.r,s.$ti.h("cm<1>"))
r.c=s.e
return r},
gp(a){return this.a},
F(a,b){var s,r
if(b!=="__proto__"){s=this.b
if(s==null)return!1
return t.h.a(s[b])!=null}else{r=this.cG(b)
return r}},
cG(a){var s=this.d
if(s==null)return!1
return this.aS(s[B.c.gD(a)&1073741823],a)>=0},
B(a,b){var s,r,q=this
q.$ti.c.a(b)
if(typeof b=="string"&&b!=="__proto__"){s=q.b
return q.bq(s==null?q.b=A.hO():s,b)}else if(typeof b=="number"&&(b&1073741823)===b){r=q.c
return q.bq(r==null?q.c=A.hO():r,b)}else return q.cr(b)},
cr(a){var s,r,q,p=this
p.$ti.c.a(a)
s=p.d
if(s==null)s=p.d=A.hO()
r=J.az(a)&1073741823
q=s[r]
if(q==null)s[r]=[p.aX(a)]
else{if(p.aS(q,a)>=0)return!1
q.push(p.aX(a))}return!0},
a_(a,b){var s=this.d1(b)
return s},
d1(a){var s,r,q,p,o=this.d
if(o==null)return!1
s=J.az(a)&1073741823
r=o[s]
q=this.aS(r,a)
if(q<0)return!1
p=r.splice(q,1)[0]
if(0===r.length)delete o[s]
this.cC(p)
return!0},
bq(a,b){this.$ti.c.a(b)
if(t.h.a(a[b])!=null)return!1
a[b]=this.aX(b)
return!0},
bC(){this.r=this.r+1&1073741823},
aX(a){var s,r=this,q=new A.dR(r.$ti.c.a(a))
if(r.e==null)r.e=r.f=q
else{s=r.f
s.toString
q.c=s
r.f=s.b=q}++r.a
r.bC()
return q},
cC(a){var s=this,r=a.c,q=a.b
if(r==null)s.e=q
else r.b=q
if(q==null)s.f=r
else q.c=r;--s.a
s.bC()},
aS(a,b){var s,r
if(a==null)return-1
s=a.length
for(r=0;r<s;++r)if(J.Y(a[r].a,b))return r
return-1},
$iis:1}
A.dR.prototype={}
A.cm.prototype={
gt(){var s=this.d
return s==null?this.$ti.c.a(s):s},
m(){var s=this,r=s.c,q=s.a
if(s.b!==q.r)throw A.k(A.af(q))
else if(r==null){s.d=null
return!1}else{s.d=s.$ti.h("1?").a(r.a)
s.c=r.b
return!0}},
$iW:1}
A.C.prototype={
gu(a){return new A.aF(a,this.gp(a),A.bj(a).h("aF<C.E>"))},
P(a,b){return this.k(a,b)},
gca(a){return this.gp(a)!==0},
am(a,b){var s,r
A.bj(a).h("I(C.E)").a(b)
s=this.gp(a)
for(r=0;r<s;++r){if(b.$1(this.k(a,r)))return!0
if(s!==this.gp(a))throw A.k(A.af(a))}return!1},
Y(a,b,c){var s=A.bj(a)
return new A.N(a,s.v(c).h("1(C.E)").a(b),s.h("@<C.E>").v(c).h("N<1,2>"))},
j(a){return A.hA(a,"[","]")},
$io:1,
$if:1,
$iA:1}
A.P.prototype={
T(a,b){var s,r,q,p=A.r(this)
p.h("~(P.K,P.V)").a(b)
for(s=this.gM(),s=s.gu(s),p=p.h("P.V");s.m();){r=s.gt()
q=this.k(0,r)
b.$2(r,q==null?p.a(q):q)}},
gJ(){return this.gM().Y(0,new A.eB(this),A.r(this).h("B<P.K,P.V>"))},
be(a,b,c,d){var s,r,q,p,o,n=A.r(this)
n.v(c).v(d).h("B<1,2>(P.K,P.V)").a(b)
s=A.Z(c,d)
for(r=this.gM(),r=r.gu(r),n=n.h("P.V");r.m();){q=r.gt()
p=this.k(0,q)
o=b.$2(q,p==null?n.a(p):p)
s.i(0,o.a,o.b)}return s},
A(a){return this.gM().F(0,a)},
gp(a){var s=this.gM()
return s.gp(s)},
gX(a){var s=this.gM()
return s.gX(s)},
j(a){return A.hF(this)},
$iac:1}
A.eB.prototype={
$1(a){var s=this.a,r=A.r(s)
r.h("P.K").a(a)
s=s.k(0,a)
if(s==null)s=r.h("P.V").a(s)
return new A.B(a,s,r.h("B<P.K,P.V>"))},
$S(){return A.r(this.a).h("B<P.K,P.V>(P.K)")}}
A.eC.prototype={
$2(a,b){var s,r=this.a
if(!r.a)this.b.a+=", "
r.a=!1
r=this.b
s=A.z(a)
r.a=(r.a+=s)+": "
s=A.z(b)
r.a+=s},
$S:9}
A.aT.prototype={
Y(a,b,c){var s=A.r(this)
return new A.b1(this,s.v(c).h("1(2)").a(b),s.h("@<1>").v(c).h("b1<1,2>"))},
j(a){return A.hA(this,"{","}")},
$io:1,
$if:1,
$icc:1}
A.cs.prototype={}
A.dP.prototype={
k(a,b){var s,r=this.b
if(r==null)return this.c.k(0,b)
else if(typeof b!="string")return null
else{s=r[b]
return typeof s=="undefined"?this.cZ(b):s}},
gp(a){return this.b==null?this.c.a:this.a4().length},
gX(a){return this.gp(0)===0},
gM(){if(this.b==null){var s=this.c
return new A.b5(s,A.r(s).h("b5<1>"))}return new A.dQ(this)},
i(a,b,c){var s,r,q=this
if(q.b==null)q.c.i(0,b,c)
else if(q.A(b)){s=q.b
s[b]=c
r=q.a
if(r==null?s!=null:r!==s)r[b]=null}else q.bU().i(0,b,c)},
A(a){if(this.b==null)return this.c.A(a)
return Object.prototype.hasOwnProperty.call(this.a,a)},
a_(a,b){if(this.b!=null&&!this.A(b))return null
return this.bU().a_(0,b)},
T(a,b){var s,r,q,p,o=this
t.cA.a(b)
if(o.b==null)return o.c.T(0,b)
s=o.a4()
for(r=0;r<s.length;++r){q=s[r]
p=o.b[q]
if(typeof p=="undefined"){p=A.fQ(o.a[q])
o.b[q]=p}b.$2(q,p)
if(s!==o.c)throw A.k(A.af(o))}},
a4(){var s=t.bM.a(this.c)
if(s==null)s=this.c=A.m(Object.keys(this.a),t.s)
return s},
bU(){var s,r,q,p,o,n=this
if(n.b==null)return n.c
s=A.Z(t.N,t.z)
r=n.a4()
for(q=0;p=r.length,q<p;++q){o=r[q]
s.i(0,o,n.k(0,o))}if(p===0)B.b.B(r,"")
else B.b.dj(r)
n.a=n.b=null
return n.c=s},
cZ(a){var s
if(!Object.prototype.hasOwnProperty.call(this.a,a))return null
s=A.fQ(this.a[a])
return this.b[a]=s}}
A.dQ.prototype={
gp(a){return this.a.gp(0)},
P(a,b){var s=this.a
if(s.b==null)s=s.gM().P(0,b)
else{s=s.a4()
if(!(b>=0&&b<s.length))return A.E(s,b)
s=s[b]}return s},
gu(a){var s=this.a
if(s.b==null){s=s.gM()
s=s.gu(s)}else{s=s.a4()
s=new J.aZ(s,s.length,A.a4(s).h("aZ<1>"))}return s},
F(a,b){return this.a.A(b)}}
A.cK.prototype={}
A.cM.prototype={}
A.bW.prototype={
j(a){var s=A.cN(this.a)
return(this.b!=null?"Converting object to an encodable object failed:":"Converting object did not return an encodable object:")+" "+s}}
A.d5.prototype={
j(a){return"Cyclic error in JSON stringify"}}
A.ev.prototype={
b7(a,b){var s=A.lt(a,this.gdk().a)
return s},
dl(a,b){var s=A.kz(a,this.gdm().b,null)
return s},
gdm(){return B.cG},
gdk(){return B.cF}}
A.ex.prototype={}
A.ew.prototype={}
A.fF.prototype={
cj(a){var s,r,q,p,o,n,m=a.length
for(s=this.c,r=0,q=0;q<m;++q){p=a.charCodeAt(q)
if(p>92){if(p>=55296){o=p&64512
if(o===55296){n=q+1
n=!(n<m&&(a.charCodeAt(n)&64512)===56320)}else n=!1
if(!n)if(o===56320){o=q-1
o=!(o>=0&&(a.charCodeAt(o)&64512)===55296)}else o=!1
else o=!0
if(o){if(q>r)s.a+=B.c.a0(a,r,q)
r=q+1
o=A.a8(92)
s.a+=o
o=A.a8(117)
s.a+=o
o=A.a8(100)
s.a+=o
o=p>>>8&15
o=A.a8(o<10?48+o:87+o)
s.a+=o
o=p>>>4&15
o=A.a8(o<10?48+o:87+o)
s.a+=o
o=p&15
o=A.a8(o<10?48+o:87+o)
s.a+=o}}continue}if(p<32){if(q>r)s.a+=B.c.a0(a,r,q)
r=q+1
o=A.a8(92)
s.a+=o
switch(p){case 8:o=A.a8(98)
s.a+=o
break
case 9:o=A.a8(116)
s.a+=o
break
case 10:o=A.a8(110)
s.a+=o
break
case 12:o=A.a8(102)
s.a+=o
break
case 13:o=A.a8(114)
s.a+=o
break
default:o=A.a8(117)
s.a+=o
o=A.a8(48)
s.a=(s.a+=o)+o
o=p>>>4&15
o=A.a8(o<10?48+o:87+o)
s.a+=o
o=p&15
o=A.a8(o<10?48+o:87+o)
s.a+=o
break}}else if(p===34||p===92){if(q>r)s.a+=B.c.a0(a,r,q)
r=q+1
o=A.a8(92)
s.a+=o
o=A.a8(p)
s.a+=o}}if(r===0)s.a+=a
else if(r<m)s.a+=B.c.a0(a,r,m)},
aM(a){var s,r,q,p
for(s=this.a,r=s.length,q=0;q<r;++q){p=s[q]
if(a==null?p==null:a===p)throw A.k(new A.d5(a,null))}B.b.B(s,a)},
aH(a){var s,r,q,p,o=this
if(o.ci(a))return
o.aM(a)
try{s=o.b.$1(a)
if(!o.ci(s)){q=A.iq(a,null,o.gbG())
throw A.k(q)}q=o.a
if(0>=q.length)return A.E(q,-1)
q.pop()}catch(p){r=A.aL(p)
q=A.iq(a,r,o.gbG())
throw A.k(q)}},
ci(a){var s,r,q=this
if(typeof a=="number"){if(!isFinite(a))return!1
q.c.a+=B.ad.j(a)
return!0}else if(a===!0){q.c.a+="true"
return!0}else if(a===!1){q.c.a+="false"
return!0}else if(a==null){q.c.a+="null"
return!0}else if(typeof a=="string"){s=q.c
s.a+='"'
q.cj(a)
s.a+='"'
return!0}else if(t.e.b(a)){q.aM(a)
q.dP(a)
s=q.a
if(0>=s.length)return A.E(s,-1)
s.pop()
return!0}else if(t.I.b(a)){q.aM(a)
r=q.dQ(a)
s=q.a
if(0>=s.length)return A.E(s,-1)
s.pop()
return r}else return!1},
dP(a){var s,r,q=this.c
q.a+="["
s=J.ha(a)
if(s.gca(a)){this.aH(s.k(a,0))
for(r=1;r<s.gp(a);++r){q.a+=","
this.aH(s.k(a,r))}}q.a+="]"},
dQ(a){var s,r,q,p,o,n,m=this,l={}
if(a.gX(a)){m.c.a+="{}"
return!0}s=a.gp(a)*2
r=A.it(s,null,!1,t.X)
q=l.a=0
l.b=!0
a.T(0,new A.fG(l,r))
if(!l.b)return!1
p=m.c
p.a+="{"
for(o='"';q<s;q+=2,o=',"'){p.a+=o
m.cj(A.v(r[q]))
p.a+='":'
n=q+1
if(!(n<s))return A.E(r,n)
m.aH(r[n])}p.a+="}"
return!0}}
A.fG.prototype={
$2(a,b){var s,r
if(typeof a!="string")this.a.b=!1
s=this.b
r=this.a
B.b.i(s,r.a++,a)
B.b.i(s,r.a++,b)},
$S:9}
A.fE.prototype={
gbG(){var s=this.c.a
return s.charCodeAt(0)==0?s:s}}
A.fp.prototype={
j(a){return this.N()}}
A.L.prototype={
ga2(){return A.kf(this)}}
A.cG.prototype={
j(a){var s=this.a
if(s!=null)return"Assertion failed: "+A.cN(s)
return"Assertion failed"}}
A.aI.prototype={}
A.aC.prototype={
gaR(){return"Invalid argument"+(!this.a?"(s)":"")},
gaQ(){return""},
j(a){var s=this,r=s.c,q=r==null?"":" ("+r+")",p=s.d,o=p==null?"":": "+A.z(p),n=s.gaR()+q+o
if(!s.a)return n
return n+s.gaQ()+": "+A.cN(s.gbd())},
gbd(){return this.b}}
A.c8.prototype={
gbd(){return A.iU(this.b)},
gaR(){return"RangeError"},
gaQ(){var s,r=this.e,q=this.f
if(r==null)s=q!=null?": Not less than or equal to "+A.z(q):""
else if(q==null)s=": Not greater than or equal to "+A.z(r)
else if(q>r)s=": Not in inclusive range "+A.z(r)+".."+A.z(q)
else s=q<r?": Valid value range is empty":": Only valid value is "+A.z(r)
return s}}
A.d_.prototype={
gbd(){return A.K(this.b)},
gaR(){return"RangeError"},
gaQ(){if(A.K(this.b)<0)return": index must not be negative"
var s=this.f
if(s===0)return": no indices are valid"
return": index should be less than "+s},
gp(a){return this.f}}
A.cg.prototype={
j(a){return"Unsupported operation: "+this.a}}
A.dD.prototype={
j(a){return"UnimplementedError: "+this.a}}
A.b7.prototype={
j(a){return"Bad state: "+this.a}}
A.cL.prototype={
j(a){var s=this.a
if(s==null)return"Concurrent modification during iteration."
return"Concurrent modification during iteration: "+A.cN(s)+"."}}
A.dj.prototype={
j(a){return"Out of Memory"},
ga2(){return null},
$iL:1}
A.ce.prototype={
j(a){return"Stack Overflow"},
ga2(){return null},
$iL:1}
A.fs.prototype={
j(a){return"Exception: "+this.a}}
A.en.prototype={
j(a){var s=this.a,r=""!==s?"FormatException: "+s:"FormatException",q=this.b
if(typeof q=="string"){if(q.length>78)q=B.c.a0(q,0,75)+"..."
return r+"\n"+q}else return r}}
A.f.prototype={
Y(a,b,c){var s=A.r(this)
return A.eD(this,s.v(c).h("1(f.E)").a(b),s.h("f.E"),c)},
bh(a,b){var s=A.r(this)
return new A.a3(this,s.h("I(f.E)").a(b),s.h("a3<f.E>"))},
C(a,b){var s,r,q=this.gu(this)
if(!q.m())return""
s=J.x(q.gt())
if(!q.m())return s
if(b.length===0){r=s
do r+=J.x(q.gt())
while(q.m())}else{r=s
do r=r+b+J.x(q.gt())
while(q.m())}return r.charCodeAt(0)==0?r:r},
cg(a,b){var s=A.c0(this,A.r(this).h("f.E"))
s.$flags=1
return s},
gp(a){var s,r=this.gu(this)
for(s=0;r.m();)++s
return s},
P(a,b){var s,r
A.kh(b,"index")
s=this.gu(this)
for(r=b;s.m();){if(r===0)return s.gt();--r}throw A.k(A.im(b,b-r,this,"index"))},
j(a){return A.k6(this,"(",")")}}
A.B.prototype={
j(a){return"MapEntry("+A.z(this.a)+": "+A.z(this.b)+")"}}
A.a7.prototype={
gD(a){return A.p.prototype.gD.call(this,0)},
j(a){return"null"}}
A.p.prototype={$ip:1,
E(a,b){return this===b},
gD(a){return A.dm(this)},
j(a){return"Instance of '"+A.dn(this)+"'"},
gH(a){return A.bF(this)},
toString(){return this.j(this)}}
A.dV.prototype={
j(a){return""},
$iaU:1}
A.bx.prototype={
gp(a){return this.a.length},
j(a){var s=this.a
return s.charCodeAt(0)==0?s:s},
$ikn:1}
A.cO.prototype={
j(a){return"Expando:null"}}
A.e_.prototype={
gdN(){var s=A.as(A.d(A.d(v.G.window).localStorage).getItem("auth.token"))
if(s==null||s.length===0)return null
return s}}
A.ea.prototype={
d7(){if(this.f)return
this.f=!0
A.ho(new A.ek(this))},
cW(){var s,r,q,p,o,n,m,l,k,j=this,i=j.b
if(i==null)return
s=j.a
r=A.iG(s)
q=j.d
p=A.Z(t.N,t.k)
o=j.c
n=A.K(A.d(s.childNodes).length)>0?A.S(A.d(s.childNodes).item(0)):null
if(o!=null&&n!=null&&j.r){j.aZ(n,i,p,o,s,"0",q)
while(A.K(A.d(s.childNodes).length)>1){m=A.S(A.d(s.childNodes).item(A.K(A.d(s.childNodes).length)-1))
if(m!=null)A.d(s.removeChild(m))
else break}}else{l=j.U(i,"0",q,p)
if(n!=null){A.d(s.replaceChild(l,n))
while(A.K(A.d(s.childNodes).length)>1){m=A.S(A.d(s.childNodes).item(A.K(A.d(s.childNodes).length)-1))
if(m!=null)A.d(s.removeChild(m))
else break}}else A.d(s.appendChild(l))}j.c=i
j.bN(r,s)
for(s=new A.J(q,A.r(q).h("J<1,2>")).gu(0);s.m();){k=s.d
if(!p.A(k.a))j.al(k.b)}j.d=p
j.r=!0},
U(a,b,c,d){var s=this,r=t.A
r.a(c)
r.a(d)
A:{if(a instanceof A.aN){r=A.d(A.d(v.G.document).createTextNode(a.a))
break A}if(a instanceof A.b3){r=s.cK(a.a,b,c,d)
break A}if(a instanceof A.aj){r=s.cJ(a.a,a.b,a.c,b,c,d)
break A}if(a instanceof A.T){r=s.ai(a,b,c,d)
break A}if(a instanceof A.b2){r=s.ai(a.a,b,c,d)
break A}r=A.bm(A.dF("Unsupported FlintNode type: "+A.bF(a).j(0)))}return r},
cK(a,b,c,d){var s,r,q
t.U.a(a)
s=t.A
s.a(c)
s.a(d)
r=A.d(A.d(v.G.document).createElement("flint-fragment"))
r.setAttribute("style","display: contents;")
for(s=b+".",q=0;q<a.length;++q)A.d(r.appendChild(this.U(a[q],s+q,c,d)))
return r},
cJ(a,b,c,d,e,f){var s,r,q,p
t.G.a(b)
t.U.a(c)
s=t.A
s.a(e)
s.a(f)
r=this.cI(a)
if(a==="select"){s=b.k(0,"value")
q=s==null?null:J.x(s)}else q=null
this.cz(r,b)
for(s=d+".",p=0;p<c.length;++p)A.d(r.appendChild(this.U(c[p],s+p,e,f)))
if(q!=null)r.value=q
return r},
cI(a){if(B.fr.F(0,a))return A.d(A.d(v.G.document).createElementNS("http://www.w3.org/2000/svg",a))
return A.d(A.d(v.G.document).createElement(a))},
cE(a,b){return b},
ai(a,b,c,d){var s,r,q,p,o,n,m=this
t.dH.a(a)
s=t.A
s.a(c)
s.a(d)
r=m.cE(a,b)
q=c.k(0,r)
s=q!=null
if(s){p=q.a
if(p instanceof A.Q)if(a instanceof A.Q)if(A.bF(p)===A.bF(a))t.eh.a(q.a).ga1()}o=s&&A.bF(q.a)===A.bF(a)&&q.a.gaG()&&a.gaG()
n=o?q:new A.ci(a,A.d(A.d(v.G.document).createElement("flint-component")),A.Z(t.N,t.k))
if(s&&!o)m.al(q)
d.i(0,r,n)
if(o)n.a.ag(a)
n.a.b2(new A.ee(m,n))
m.bM(n)
s=m.r&&o
p=n.a
if(s)p.aa()
else A.ho(p.gao())
return n.b},
d6(a){if(a.e)return
a.e=!0
A.ho(new A.ej(this,a))},
bM(a){var s,r,q,p,o,n=this,m=a.d,l=A.Z(t.N,t.k),k=a.b,j=A.iG(k)
a.a.b9()
k.setAttribute("style","display: contents;")
s=n.bF(a.a.O())
r=a.c
q=A.K(A.d(k.childNodes).length)>0?A.S(A.d(k.childNodes).item(0)):null
if(r!=null&&q!=null&&a.f){n.aZ(q,s,l,r,k,"c",m)
while(A.K(A.d(k.childNodes).length)>1){p=A.S(A.d(k.childNodes).item(A.K(A.d(k.childNodes).length)-1))
if(p!=null)A.d(k.removeChild(p))
else break}}else{k.textContent=""
A.d(k.appendChild(n.U(s,"c",m,l)))}a.c=s
n.bN(j,k)
for(k=new A.J(m,A.r(m).h("J<1,2>")).gu(0);k.m();){o=k.d
if(!l.A(o.a))n.al(o.b)}a.sdi(l)
a.f=!0},
aZ(a,b,c,d,e,f,g){var s,r,q,p,o,n,m=this,l=t.A
l.a(g)
l.a(c)
if(d instanceof A.aN&&b instanceof A.aN){l=b.a
if(d.a!==l)a.textContent=l
return a}if(d instanceof A.b3&&b instanceof A.b3){l=A.v(a.tagName)
if(l.toLowerCase()==="flint-fragment"){m.bJ(a,d.a,b.a,f,g,c)
return a}}if(d instanceof A.aj&&b instanceof A.aj){l=A.v(a.tagName)
s=b.a
if(l.toLowerCase()===s.toLowerCase()){l=b.b
m.cX(a,d.b,l)
m.bJ(a,d.c,b.c,f,g,c)
if(s==="select"){l=l.k(0,"value")
r=l==null?null:J.x(l)
if(r!=null&&A.v(a.value)!==r)a.value=r}return a}}q=m.a5(d)
p=m.a5(b)
if(q!=null&&p!=null){o=m.ai(p,f,g,c)
if(o!==a)A.d(e.replaceChild(o,a))
return o}n=m.U(b,f,g,c)
A.d(e.replaceChild(n,a))
return n},
a5(a){if(a instanceof A.T)return a
if(a instanceof A.b2)return a.a
return null},
bJ(a,b,c,d,e,f){var s,r,q,p,o,n,m,l=this,k=t.U
k.a(b)
k.a(c)
k=t.A
k.a(e)
k.a(f)
if(B.b.am(b,new A.eg(l))||B.b.am(c,new A.eh(l))){l.d_(a,b,c,d,e,f)
return}s=Math.min(b.length,c.length)
r=A.K(A.d(a.childNodes).length)
for(k=d+".",q=0;q<s;++q){p=k+q
if(q<r){o=A.S(A.d(a.childNodes).item(q))
if(o!=null){if(!(q<b.length))return A.E(b,q)
n=b[q]
if(!(q<c.length))return A.E(c,q)
l.aZ(o,c[q],f,n,a,p,e)}}else{if(!(q<c.length))return A.E(c,q)
A.d(a.appendChild(l.U(c[q],p,e,f)))}}n=c.length
q=b.length
if(n>q)for(;q<c.length;++q)A.d(a.appendChild(l.U(c[q],k+q,e,f)))
else if(q>n)while(A.K(A.d(a.childNodes).length)>c.length){m=A.S(A.d(a.childNodes).item(A.K(A.d(a.childNodes).length)-1))
if(m!=null)A.d(a.removeChild(m))
else break}},
d_(a,b,c,d,e,f){var s,r,q,p,o,n,m,l,k=t.U
k.a(b)
k.a(c)
k=t.A
k.a(e)
k.a(f)
s=A.m([],t.eO)
for(k=d+".",r=0;r<c.length;++r){q=k+r
p=c[r]
o=this.a5(p)
if(o!=null)B.b.B(s,this.ai(o,q,e,f))
else B.b.B(s,this.U(p,q,e,f))}for(r=0;r<s.length;++r){n=s[r]
m=r<A.K(A.d(a.childNodes).length)?A.S(A.d(a.childNodes).item(r)):null
if(m!==n)if(m!=null)A.d(a.insertBefore(n,m))
else A.d(a.appendChild(n))}while(A.K(A.d(a.childNodes).length)>s.length){l=A.S(A.d(a.childNodes).item(A.K(A.d(a.childNodes).length)-1))
if(l!=null)A.d(a.removeChild(l))
else break}},
cX(a,b,c){var s,r,q,p,o=t.G
o.a(b)
o.a(c)
for(o=b.gJ(),o=o.gu(o);o.m();){s=o.gt()
r=s.a
q=s.b
if(q==null||J.Y(q,!1))continue
if(!c.A(r)||c.k(0,r)==null||J.Y(c.k(0,r),!1))this.d3(a,r,q)}for(o=c.gJ(),o=o.gu(o);o.m();){s=o.gt()
r=s.a
p=s.b
if(p==null||J.Y(p,!1))continue
if(!J.Y(b.k(0,r),p))this.bs(a,r,p)}},
d3(a,b,c){var s
if(b==="_flintStyleCss"||b==="_flintMediaController"||b==="_flintCanvasController"||b==="_flintThreeSceneController")return
if(b==="className"){a.className=""
return}if(b==="style"){a.removeAttribute("style")
return}if(B.c.K(b,"on")){s=$.ht()
A.hz(a)
s=s.a.get(a)
if(s!=null)J.jO(s,B.c.aI(b,2).toLowerCase())
return}if(b==="value"){a.value=""
a.value=""
a.value=""
return}if(b==="checked"){a.checked=!1
a.removeAttribute("checked")
return}a.removeAttribute(b)},
bs(a,b,c){var s,r=this
if(b==="_flintStyleCss"){r.d0(J.x(c))
return}if(b==="_flintMediaController")return
if(b==="_flintCanvasController")return
if(b==="_flintThreeSceneController")return
if(b==="className"){a.className=J.x(c)
return}if(b==="style"){r.cA(a,c)
return}if(r.cv(a,b,c))return
if(r.cw(a,b,c))return
if(B.c.K(b,"on")&&t.Z.b(c)){r.cT(a,B.c.aI(b,2).toLowerCase(),c)
return}s=J.ai(c)
if(s.E(c,!0)){a.setAttribute(b,"")
return}a.setAttribute(b,s.j(c))},
cz(a,b){t.G.a(b).T(0,new A.eb(this,a))},
bN(a,b){if(a==null)return
if(!a.cd(b))A.ho(new A.ei(a,b))},
al(a){var s
for(s=a.d,s=new A.b6(s,s.r,s.e,A.r(s).h("b6<2>"));s.m();)this.al(s.d)
a.a.bi()},
cv(a,b,c){var s,r
if(b==="value"){s=J.x(c)
if(A.v(a.value)!==s)a.value=s
return!0}if(b==="checked"){r=J.ai(c)
a.checked=r.E(c,!0)
if(r.E(c,!0))a.setAttribute(b,"")
return!0}return!1},
cw(a,b,c){var s
if(b==="muted"){s=J.ai(c)
a.muted=s.E(c,!0)
if(s.E(c,!0))a.setAttribute(b,"")
return!0}if(b==="controls"){s=J.ai(c)
a.controls=s.E(c,!0)
if(s.E(c,!0))a.setAttribute(b,"")
return!0}if(b==="autoplay"){s=J.ai(c)
a.autoplay=s.E(c,!0)
if(s.E(c,!0))a.setAttribute(b,"")
return!0}if(b==="loop"){s=J.ai(c)
a.loop=s.E(c,!0)
if(s.E(c,!0))a.setAttribute(b,"")
return!0}if(b==="playsinline"){s=J.ai(c)
a.playsInline=s.E(c,!0)
if(s.E(c,!0))a.setAttribute(b,"")
return!0}return!1},
d0(a){var s,r,q,p
if(B.c.I(a).length===0)return
s="flint-style-"+B.c.gD(a)
r=this.e
if(r.F(0,s))return
r.B(0,s)
r=v.G
q=A.S(A.d(r.document).querySelector("head"))
if(q==null)return
p=A.d(A.d(r.document).createElement("style"))
p.setAttribute("data-flint-style-id",s)
p.textContent=a
A.d(q.appendChild(p))},
cA(a,b){var s,r
if(typeof b=="string"){a.setAttribute("style",b)
return}if(t.G.b(b)){s=b.gJ().bh(0,new A.ec())
r=s.$ti
a.setAttribute("style",new A.X(s,r.h("b(1)").a(new A.ed()),r.h("X<1,b>")).C(0,"; "))}},
cT(a,b,c){var s,r,q,p=$.ht()
A.hz(a)
s=p.a
r=s.get(a)
if(r==null){r=A.Z(t.N,t.Z)
p.$ti.h("1?").a(r)
s.set(a,r)}q=r.A(b)
r.i(0,b,c)
if(!q)a.addEventListener(b,A.fT(new A.ef(a,b)))},
bF(a){var s
if(a instanceof A.w)return a
if(a instanceof A.T)return new A.b2(a)
s=a==null?null:J.x(a)
return new A.aN(s==null?"":s)}}
A.ek.prototype={
$0(){var s=this.a
s.f=!1
s.cW()},
$S:0}
A.ee.prototype={
$0(){return this.a.d6(this.b)},
$S:0}
A.ej.prototype={
$0(){var s=this.b
s.e=!1
this.a.bM(s)
if(s.f)s.a.aa()},
$S:0}
A.eg.prototype={
$1(a){this.a.a5(t.w.a(a))
return!1},
$S:10}
A.eh.prototype={
$1(a){this.a.a5(t.w.a(a))
return!1},
$S:10}
A.eb.prototype={
$2(a,b){A.v(a)
if(b==null||J.Y(b,!1))return
this.a.bs(this.b,a,b)},
$S:17}
A.ei.prototype={
$0(){return this.a.cd(this.b)},
$S:0}
A.ec.prototype={
$1(a){return t.d.a(a).b!=null},
$S:3}
A.ed.prototype={
$1(a){t.d.a(a)
return a.a+": "+A.z(a.b)},
$S:4}
A.ef.prototype={
$1(a){var s,r,q
A.d(a)
s=$.ht()
r=this.a
A.hz(r)
r=s.a.get(r)
q=r==null?null:J.jJ(r,this.b)
if(q!=null)if(t.M.b(q))q.$0()
else q.$1(a)},
$S:6}
A.ci.prototype={
sdi(a){this.d=t.A.a(a)}}
A.dH.prototype={
cd(a){var s,r,q=this,p=q.cO(a)
if(p==null)return!1
s=A.v(p.tagName).toLowerCase()
if(s==="input"){r=q.b
if(A.v(p.value)!==r)p.value=r
p.focus()
q.bO(p)
return!0}if(s==="textarea"){r=q.b
if(A.v(p.value)!==r)p.value=r
p.focus()
q.bO(p)
return!0}return!1},
cO(a){var s,r,q,p,o,n=this,m=n.cP(a)
if(m!=null)return m
s=n.c
if(s!=null){r=A.S(A.d(v.G.document).getElementById(s))
if(r!=null&&A.dW(a.contains(r))&&n.bA(r))return r}q=A.d(a.querySelectorAll(n.a))
for(s=t.m,p=0;p<A.K(q.length);++p){o=A.S(q.item(p))
if(s.b(o)&&n.bA(o))return o}return null},
cP(a){var s,r,q,p,o,n,m=null,l=this.f
if(l==null||l.length===0)return m
for(s=l.length,r=a,q=0;q<l.length;l.length===s||(0,A.hs)(l),++q,r=n){p=l[q]
o=A.d(r.childNodes)
if(p<0||p>=A.K(o.length))return m
n=A.S(o.item(p))
if(n==null)return m}s=this.bB(r,!0)
if(s)return r
return m},
bB(a,b){var s,r,q,p=this,o=A.v(a.tagName).toLowerCase()
if(o!==p.a)return!1
if(o==="input"){s=p.e
if(s!=null&&A.v(a.type)!==s)return!1
s=p.d
r=s==null
if(!r&&A.v(a.name)===s)return!0
s=p.c
q=s==null
if(!q&&A.v(a.id)===s)return!0
return b&&r&&q}if(o==="textarea"){s=p.d
r=s==null
if(!r&&A.v(a.name)===s)return!0
s=p.c
q=s==null
if(!q&&A.v(a.id)===s)return!0
return b&&r&&q}return!1},
bA(a){return this.bB(a,!1)},
bO(a){var s,r,q=this.r,p=this.w
if(q==null||p==null)return
try{s=A.v(a.tagName).toLowerCase()
if(J.Y(s,"input"))a.setSelectionRange(q,p)
else if(J.Y(s,"textarea"))a.setSelectionRange(q,p)}catch(r){}}}
A.T.prototype={
gaG(){return!1},
L(a){var s
t.M.a(a).$0()
s=this.b
if(s!=null)s.$0()},
b9(){if(this.c)return
this.c=!0},
W(){},
aa(){},
ag(a){},
bi(){},
b2(a){this.b=t.M.a(a)}}
A.Q.prototype={
ga1(){if(!this.f)this.f=!0
return this.e},
gaG(){return!0},
b2(a){this.cn(t.M.a(a))
this.ga1()},
b9(){this.ga1()
this.co()},
O(){this.ga1()
throw A.k(A.hL(A.bF(this).j(0)+" must override either build() or createState()."))},
W(){this.ga1()},
aa(){this.ga1()},
bi(){},
ag(a){this.d=A.r(this).h("Q<Q.0>").a(a).d}}
A.hl.prototype={
$1(a){return B.c.I(A.v(a)).length!==0},
$S:2}
A.hh.prototype={
$1(a){A.as(a)
return a!=null&&B.c.I(a).length!==0},
$S:19}
A.hi.prototype={
$1(a){A.as(a)
a.toString
return B.c.I(a)},
$S:20}
A.hq.prototype={
$1(a){t.d.a(a)
return a.b!=null&&a.a!=="_cssText"},
$S:3}
A.hr.prototype={
$1(a){t.d.a(a)
return a.a+": "+A.z(a.b)},
$S:4}
A.fV.prototype={
$1(a){t.dv.a(a)
return a.a+":"+A.hp(a.b.S())},
$S:34}
A.fW.prototype={
$1(a){t.ce.a(a)
return a.a.c+":"+A.hp(a.b.S())},
$S:22}
A.fX.prototype={
$1(a){t.ah.a(a)
return a.a.b+":"+A.hp(a.b.S())},
$S:23}
A.fY.prototype={
$1(a){t.d.a(a)
return a.b!=null&&a.a!=="_cssText"},
$S:3}
A.fZ.prototype={
$1(a){t.d.a(a)
return a.a+": "+A.z(a.b)+" !important"},
$S:4}
A.w.prototype={}
A.aN.prototype={}
A.b3.prototype={}
A.aj.prototype={}
A.b2.prototype={}
A.bO.prototype={}
A.cR.prototype={}
A.h7.prototype={
$2(a,b){var s=0,r=A.j4(t.H),q,p=this,o,n,m,l,k,j
var $async$$2=A.j9(function(c,d){if(c===1)return A.iV(d,r)
for(;;)switch(s){case 0:j=new A.cR()
for(o=p.c,n=0;!1;++n)o[n].$1(j)
o=p.a
m=o.a
m=m==null?null:m.dX(a.a,m.gdU())
if(m==null){m=p.d.k(0,a.a)
l=m}else l=m
s=l==null?3:4
break
case 3:m=new A.U($.O,t.fl)
m.a=8
s=5
return A.hS(m,$async$$2)
case 5:l=d
case 4:if(b!==o.b){s=1
break}if(l==null)throw A.k(A.aV('Flint page "'+a.a+'" was not registered.'))
k=l.$1(a.b)
if(k==null)k=p.f.$1(a.a)
o=p.r
o.b=o.bF(k)
o.d7()
case 1:return A.iW(q,r)}})
return A.iX($async$$2,r)},
$S:24}
A.h6.prototype={
$0(){var s=0,r=A.j4(t.H),q,p=2,o=[],n=this,m,l,k,j,i,h
var $async$$0=A.j9(function(a,b){if(a===1){o.push(b)
s=p}for(;;)switch(s){case 0:j=n.a
i=++j.b
p=4
s=7
return A.hS(A.l2(n.b),$async$$0)
case 7:m=b
if(!J.Y(i,j.b)){s=1
break}n.c.setAttribute("data-flint-page",B.D.dl(m.a,null))
if(m.b!=null&&m.b.length!==0){j=A.d(v.G.document)
l=m.b
l.toString
j.title=l}s=8
return A.hS(n.d.$2(A.ij(m.a),i),$async$$0)
case 8:p=2
s=6
break
case 4:p=3
h=o.pop()
j=v.G
A.d(A.d(j.window).location).assign(A.v(A.d(A.d(j.window).location).pathname)+A.v(A.d(A.d(j.window).location).search))
s=6
break
case 3:s=2
break
case 6:case 1:return A.iW(q,r)
case 2:return A.iV(o.at(-1),r)}})
return A.iX($async$$0,r)},
$S:25}
A.h4.prototype={
$1(a){A.d(a)
this.a.$0()},
$S:6}
A.h5.prototype={
$1(a){A.d(a)
this.a.$0()},
$S:6}
A.fN.prototype={
$2(a,b){return new A.B(J.x(a),b,t.t)},
$S:14}
A.fR.prototype={
$1(a){var s,r,q,p,o,n,m,l=this,k=l.a
if(A.K(k.status)<200||A.K(k.status)>=300){l.b.b4(new A.b7("HTTP "+A.K(k.status)))
return}try{r=A.v(k.responseText)
q=A.d(A.d(v.G.document).createElement("div"))
q.innerHTML=r
p=A.S(q.querySelector(l.c))
if(p==null)p=A.S(q.querySelector("[data-flint-page]"))
o=p==null?null:A.as(p.getAttribute("data-flint-page"))
if(o==null||B.c.I(o).length===0)A.bm(A.aV("Missing data-flint-page payload in fetched page."))
n=B.D.b7(o,null)
if(!t.P.b(n))A.bm(A.aV("Invalid fetched Flint page payload."))
l.b.b3(new A.ck(n,A.lK(r)))}catch(m){s=A.aL(m)
l.b.b4(s)}},
$S:8}
A.fS.prototype={
$1(a){this.a.b4(new A.b7("Navigation request failed."))},
$S:8}
A.ck.prototype={}
A.ds.prototype={
dH(a){this.$ti.h("~(1)").a(a)
this.b.B(0,a)
return new A.f6(this,a)},
cc(){var s,r,q
for(s=A.iu(this.b,!0,this.$ti.h("~(1)")),r=s.length,q=0;q<r;++q)s[q].$1(this.a)}}
A.f6.prototype={
$0(){return this.a.b.a_(0,this.b)},
$S:0}
A.bw.prototype={
gaG(){return!0},
O(){var s=this.y.a
return this.z.$1(s)},
W(){this.bu()},
aa(){this.bu()},
ag(a){var s=this.$ti
s.a(a)
this.y=a.y
this.z=s.h("p?(1)").a(a.z)},
bi(){var s=this.as
if(s!=null)s.$0()
this.Q=this.as=null},
bu(){var s,r=this
if(r.Q===r.y)return
s=r.as
if(s!=null)s.$0()
s=r.y
r.Q=s
r.as=s.dH(new A.f5(r))}}
A.f5.prototype={
$1(a){var s=this.a
s.$ti.c.a(a)
s.L(new A.f4())},
$S(){return this.a.$ti.h("~(1)")}}
A.f4.prototype={
$0(){},
$S:0}
A.bI.prototype={
dJ(a){var s=A.as(A.d(A.d(v.G.window).localStorage).getItem(a))
if(s==null||s.length===0)return null
return B.D.b7(s,null)},
bg(a){var s=this.dJ(a)
if(t.P.b(s))return s
if(t.I.b(s))return s.be(0,new A.e3(),t.N,t.z)
return B.ai}}
A.e3.prototype={
$2(a,b){return new A.B(J.x(a),b,t.t)},
$S:14}
A.d8.prototype={}
A.dG.prototype={}
A.h.prototype={
j(a){return this.a}}
A.n.prototype={
S(){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7,c8,c9,d0,d1,d2,d3,d4,d5,d6,d7,d8,d9,e0,e1,e2,e3,e4,e5=this,e6=null,e7=e5.a
e7=e7==null?e6:e7.n()
s=e5.b
s=s==null?e6:s.n()
r=A.i(e5.c,!1)
q=A.i(e5.d,!1)
p=A.i(e5.e,!1)
o=A.i(e5.f,!1)
n=A.i(e5.r,!1)
m=A.i(e5.w,!1)
l=e5.x
l=l==null?e6:l.c
k=A.i(e5.y,!1)
j=e5.z
j=j==null?e6:j.c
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
b3=A.lC(b1)
b1=A.ls(b1)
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
c7=A.i(e5.bY,!0)
c8=A.i(e5.bZ,!0)
c9=A.i(e5.c_,!0)
d0=A.i(e5.c0,!0)
d1=A.i(e5.ap,!0)
d2=A.i(e5.c1,!0)
d3=A.i(e5.aq,!1)
d4=A.i(e5.c3,!0)
d5=A.i(e5.c4,!0)
d6=A.i(e5.ar,!1)
d7=e5.au
if(d7!=null)d7=d7.n()
else d7=e6
d8=e5.ba
d8=d8==null?e6:d8.n()
if(d8==null)d8=e6
d9=e5.bb
d9=d9==null?e6:d9.n()
if(d9==null)d9=e6
e0=A.i(e5.c2,!0)
e1=A.i(e5.bc,!0)
e2=e5.av
e2=e2 instanceof A.a6?e2.n():A.i(e2,!1)
e3=t.N
e4=t.X
e4=A.aS(A.lN(A.av(["padding",e7,"margin",s,"width",r,"height",q,"min-width",p,"max-width",o,"min-height",n,"max-height",m,"display",l,"gap",k,"align-items",j,"justify-items",i,"justify-content",h,"flex",g,"flex-direction",f,"flex-wrap",e,"flex-grow",d,"flex-shrink",c,"flex-basis",b,"grid-template-columns",a,"grid-template-rows",a0,"position",a1,"top",a2,"right",a3,"bottom",a4,"left",a5,"z-index",e5.go,"overflow",a6,"overflow-x",a7,"overflow-y",a8,"box-sizing",a9,"scroll-behavior",b0,"scrollbar-display",b2,"scrollbar-width",b3,"-ms-overflow-style",b1,"aspect-ratio",b4,"object-fit",b5,"transform",b6,"backdrop-filter",b7,"mask-image",b8,"font-family",b9,"font-size",c0,"font-weight",c1,"line-height",c2,"letter-spacing",c3,"color",c4,"text-align",null,"text-transform",c5,"text-decoration",c6,"text-overflow",c7,"white-space",c8,"word-break",c9,"overflow-wrap",d0,"cursor",d1,"resize",d2,"background",d3,"background-clip",d4,"-webkit-background-clip",d5,"border-radius",d6,"border",d7,"border-top",d8,"border-right",null,"border-bottom",d9,"border-left",null,"border-collapse",e0,"outline",e1,"box-shadow",e2,"opacity",e5.aw,"transition",A.i(e5.az,!0),"animation",A.i(e5.c5,!0),"will-change",A.i(e5.c6,!0)],e3,e4)),e3,e4)
e3=e5.aF
if(e3!=null)e4.G(0,e3)
return e4},
gbX(){var s=this,r=A.Z(t.r,t.x),q=s.ac
if(q!=null)r.i(0,B.av,q)
q=s.ad
if(q!=null)r.i(0,B.aw,q)
q=s.ae
if(q!=null)r.i(0,B.at,q)
q=s.af
if(q!=null)r.i(0,B.au,q)
return r},
gbl(){var s=this,r=A.Z(t.N,t.x),q=s.ab
if(q!=null)r.i(0,":hover",q)
q=s.aA
if(q!=null)r.i(0,":focus",q)
q=s.aB
if(q!=null)r.i(0,":focus-visible",q)
q=s.aC
if(q!=null)r.i(0,":active",q)
return r},
gce(){var s=A.Z(t.W,t.x),r=this.aD
if(r!=null)s.i(0,B.B,r)
r=this.aE
if(r!=null)s.i(0,B.q,r)
return s},
Z(d9){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7,c8,c9,d0,d1,d2,d3,d4,d5,d6,d7,d8=this
if(d9==null)return d8
s=d9.a
if(s==null)s=d8.a
r=d9.b
if(r==null)r=d8.b
q=d9.c
if(q==null)q=d8.c
p=d9.d
if(p==null)p=d8.d
o=d9.e
if(o==null)o=d8.e
n=d9.f
if(n==null)n=d8.f
m=d9.r
if(m==null)m=d8.r
l=d9.w
if(l==null)l=d8.w
k=d9.x
if(k==null)k=d8.x
j=d9.y
if(j==null)j=d8.y
i=d9.z
if(i==null)i=d8.z
h=d9.as
if(h==null)h=d8.as
g=d9.at
if(g==null)g=d8.at
f=d9.ax
if(f==null)f=d8.ax
e=d9.ay
if(e==null)e=d8.ay
d=d9.dx
if(d==null)d=d8.dx
c=d9.dy
if(c==null)c=d8.dy
b=d9.fr
if(b==null)b=d8.fr
a=d9.fx
if(a==null)a=d8.fx
a0=d9.fy
if(a0==null)a0=d8.fy
a1=d9.go
if(a1==null)a1=d8.go
a2=d9.id
if(a2==null)a2=d8.id
a3=d9.k3
if(a3==null)a3=d8.k3
a4=d9.k4
if(a4==null)a4=d8.k4
a5=d9.p2
if(a5==null)a5=d8.p2
a6=d9.p3
if(a6==null)a6=d8.p3
a7=d9.p4
if(a7==null)a7=d8.p4
a8=d9.RG
if(a8==null)a8=d8.RG
a9=d9.rx
if(a9==null)a9=d8.rx
b0=d9.ry
if(b0==null)b0=d8.ry
b1=d9.to
if(b1==null)b1=d8.to
b2=d9.x1
if(b2==null)b2=d8.x1
b3=d9.x2
if(b3==null)b3=d8.x2
b4=d9.y2
if(b4==null)b4=d8.y2
b5=d9.ap
if(b5==null)b5=d8.ap
b6=d9.aq
if(b6==null)b6=d8.aq
b7=d9.ar
if(b7==null)b7=d8.ar
b8=d9.au
if(b8==null)b8=d8.au
b9=d9.ba
if(b9==null)b9=d8.ba
c0=d9.bb
if(c0==null)c0=d8.bb
c1=d9.bc
if(c1==null)c1=d8.bc
c2=d9.av
if(c2==null)c2=d8.av
c3=d9.aw
if(c3==null)c3=d8.aw
c4=d9.az
if(c4==null)c4=d8.az
c5=d9.ab
if(c5!=null){c6=d8.ab
if(c6!=null)c5=c6.Z(c5)}else c5=d8.ab
c6=d9.aA
if(c6==null)c6=d8.aA
c7=d9.aB
if(c7==null)c7=d8.aB
c8=d9.aC
if(c8==null)c8=d8.aC
c9=d9.aD
if(c9==null)c9=d8.aD
d0=d9.aE
if(d0==null)d0=d8.aE
d1=d9.ac
if(d1==null)d1=d8.ac
d2=d9.ad
if(d2==null)d2=d8.ad
d3=d9.ae
if(d3==null)d3=d8.ae
d4=d9.af
if(d4==null)d4=d8.af
d5=d8.aF
d6=d5==null
if(d6&&d9.aF==null)d5=null
else{d7=t.N
d7=A.Z(d7,d7)
if(!d6)d7.G(0,d5)
d5=d9.aF
if(d5!=null)d7.G(0,d5)
d5=d7}return A.a(c8,i,d8.c5,d8.p1,a7,b6,d8.c3,b8,c0,d8.c2,d8.dt,d8.dr,d8.ds,b9,a,a3,d8.dw,b3,b5,d5,d0,d8.dv,k,d8.dA,g,d8.cx,f,d8.ch,d8.CW,e,c6,c7,a8,a9,b0,j,d8.du,d8.cy,d8.db,p,c5,d8.dB,h,d8.Q,a0,b2,d3,c9,b1,r,d8.R8,l,n,d2,m,o,a5,c3,c1,a2,d8.c0,d8.k1,d8.k2,s,d,b7,d8.c1,b,a4,d8.ok,d8.dz,c2,d1,d8.xr,b4,d8.bY,d8.y1,c,a6,c4,d8.c4,d8.bZ,q,d8.c6,d8.c_,d4,a1)}}
A.cV.prototype={
j(a){return this.a}}
A.e0.prototype={
j(a){return this.a}}
A.cW.prototype={
j(a){return this.a}}
A.aa.prototype={
n(){var s=A.i(this.a,!1),r=this.b
if(r==null)return s
return s+" "+A.l7(r)}}
A.aB.prototype={
N(){return"Breakpoint."+this.b}}
A.dB.prototype={
gb6(){var s,r,q,p,o,n=A.Z(t.N,t.X)
for(s=this.a.gJ(),s=s.gu(s);s.m();){r=s.gt()
q=r.a
q=B.c.I(A.cC(q,".","-"))
p=A.dp("[^a-zA-Z0-9_-]+",!0,!1)
q=A.cC(q,p,"-")
p=A.dp("^-+|-+$",!0,!1)
o=A.cC(q,p,"")
q=o.length===0?"style":o
n.i(0,"--"+q,r.b)}return n}}
A.ak.prototype={
N(){return"FlintThemeMode."+this.b}}
A.c.prototype={
n(){var s="var(--"+A.lx(A.cC(this.a,".","-")),r=this.b
if(r==null)return s+")"
return s+", "+A.i(r,!1)+")"},
j(a){return this.n()}}
A.cS.prototype={
gb1(){var s,r,q,p,o,n=this,m="surface",l="flint-color.surface",k="surfaceMuted",j="flint-color.surfaceMuted",i="surfaceBorder",h="flint-color.surfaceBorder",g="text",f="flint-color.text",e="muted",d="color.mutedText",c="color.navText",b="color.docsText",a="color.surfaceInverse",a0="color.textInverse",a1=t.N,a2=t.X,a3=A.Z(a1,a2)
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
a3.i(0,"font."+p.a,p.b)}a3.G(0,B.a)
o=A.Z(a1,a2)
if(s.A(m)&&!a3.A(l)){o.i(0,l,s.k(0,m))
o.i(0,"flint-color.panel",s.k(0,m))}if(s.A(k)&&!a3.A(j)){o.i(0,j,s.k(0,k))
o.i(0,"flint-color.panelMuted",s.k(0,k))}if(s.A(i)&&!a3.A(h)){o.i(0,h,s.k(0,i))
o.i(0,"flint-color.line",s.k(0,i))}if(s.A(g)&&!a3.A(f)){o.i(0,f,s.k(0,g))
o.i(0,"flint-color.ink",s.k(0,g))}if(s.A(e)){if(!a3.A(d))o.i(0,d,s.k(0,e))
if(!a3.A(c))o.i(0,c,s.k(0,e))}if(s.A(g)&&!a3.A(b))o.i(0,b,s.k(0,g))
if(s.A(g)&&!a3.A(a)){o.i(0,a,s.k(0,g))
o.i(0,"color.tooltipBackground",s.k(0,g))}if(s.A(m)&&!a3.A(a0)){o.i(0,a0,s.k(0,m))
o.i(0,"color.tooltipText",s.k(0,m))}a1=A.aS(a3,a1,a2)
a1.G(0,o)
return new A.dB(a1)}}
A.em.prototype={}
A.a1.prototype={
gcm(){var s=this.a
if(typeof s=="number")return A.z(s)+"%"
return J.x(s)}}
A.aG.prototype={
gan(){var s=this.b,r=A.a4(s),q=r.h("N<1,b>"),p=new A.N(s,r.h("b(1)").a(new A.fa()),q).bm(0,q.h("I(ab.E)").a(new A.fb())).C(0,"\n")
if(p.length===0)return""
return"@keyframes "+this.a+" {\n"+p+"\n}"}}
A.fa.prototype={
$1(a){var s
t.fo.a(a)
s=A.i7(a.b.S())
if(s.length===0)return""
return"  "+a.gcm()+" { "+s+"; }"},
$S:27}
A.fb.prototype={
$1(a){return A.v(a).length!==0},
$S:2}
A.f_.prototype={
gan(){var s,r,q,p,o=this,n=o.b,m=o.c
if(m==null)n=null
else{s=m.c===B.q?m.b:m.a
n=s}s=A.m([],t.s)
if(n!=null)s.push(o.aN(":root",n.gb1().gb6()))
r=m!=null
if(r)s.push(o.aN(':root[data-theme="light"], [data-theme="light"]',m.a.gb1().gb6()))
if(r)s.push(o.aN(':root[data-theme="dark"], [data-theme="dark"]',m.b.gb1().gb6()))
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
s.push(o.a3(q.a,q.b))}for(m=o.y,r=m.length,p=0;p<m.length;m.length===r||(0,A.hs)(m),++p)s.push(m[p].gan())
return new A.a3(s,t.Q.a(new A.f0()),t.B).C(0,"\n")},
a3(a,b){var s,r=b.S(),q=A.i7(t.G.a(r)),p=A.lB(a,r.k(0,"scrollbar-display"))
if(B.c.I(q).length===0)return p
s=A.m([a+" { "+q+"; }"],t.s)
if(p.length!==0)s.push(p)
return B.b.C(s,"\n")},
aN(a,b){var s=A.i7(t.G.a(b))
if(B.c.I(s).length===0)return""
return a+" { "+s+"; }"}}
A.f0.prototype={
$1(a){return B.c.I(A.v(a)).length!==0},
$S:2}
A.hm.prototype={
$1(a){var s
t.d.a(a)
if(a.b!=null){s=a.a
s=s!=="_cssText"&&s!=="scrollbar-display"}else s=!1
return s},
$S:3}
A.hn.prototype={
$1(a){var s
t.d.a(a)
s=a.a
return s+": "+A.i(a.b,B.fq.F(0,s))},
$S:4}
A.l.prototype={
n(){var s,r,q,p,o=this,n=o.a
n=A.i(n==null?0:n,!1)
s=o.b
s=A.i(s==null?0:s,!1)
r=o.c
r=A.i(r==null?0:r,!1)
q=o.d
p=A.m([n,s,r,A.i(q==null?0:q,!1)],t.s)
if(B.b.dq(p,new A.e8(p)))return B.b.gc7(p)
n=p[0]
s=p[2]
if(n===s&&p[1]===p[3])return n+" "+p[1]
r=p[1]
if(r===p[3])return n+" "+r+" "+s
return B.b.C(p," ")}}
A.e8.prototype={
$1(a){return A.v(a)===B.b.gc7(this.a)},
$S:2}
A.a2.prototype={
j(a){return this.a}}
A.aA.prototype={
n(){var s=this.c
if(s==="none")return"none"
return A.i(this.a,!1)+" "+s+" "+A.i(this.b,!1)},
j(a){return this.n()}}
A.a6.prototype={
n(){var s,r=this
if(r===B.fs)return"none"
s=A.m([],t.s)
s.push(A.i(0,!1))
s.push(A.i(r.b,!1))
s.push(A.i(r.c,!1))
s.push(A.i(r.d,!1))
s.push(A.i(r.e,!1))
return B.b.C(s," ")}}
A.am.prototype={
j(a){return this.a}}
A.fc.prototype={
$1(a){return t.dl.a(a).a},
$S:28}
A.f9.prototype={
j(a){return this.a}}
A.cT.prototype={
j(a){return this.a}}
A.e2.prototype={
j(a){return"border-box"}}
A.f1.prototype={
j(a){return"smooth"}}
A.e7.prototype={
j(a){return this.a}}
A.dk.prototype={
j(a){return this.a}}
A.fe.prototype={
j(a){return"none"}}
A.e9.prototype={
j(a){return"wrap"}}
A.ff.prototype={
j(a){return this.a}}
A.ax.prototype={
j(a){return this.a}}
A.fd.prototype={
$1(a){return t.bc.a(a).a},
$S:29}
A.hH.prototype={
j(a){return this.a}}
A.b0.prototype={
N(){return"Display."+this.b}}
A.cQ.prototype={
N(){return"FlexDirection."+this.b}}
A.cD.prototype={
N(){return"AlignItems."+this.b}}
A.bX.prototype={
N(){return"JustifyContent."+this.b}}
A.c7.prototype={
N(){return"Position."+this.b}}
A.bq.prototype={}
A.bs.prototype={
ag(a){var s=this
t.gB.a(a)
s.y=a.y
s.z=a.z
s.Q=a.Q
s.as=a.as
s.at=a.at
s.sbf(a.ax)
s.ay=!0},
W(){this.bV()},
aa(){this.bV()},
bV(){var s=A.d(v.G.document),r=this.z,q=A.S(s.getElementById(r))
if(q==null)return
q.innerHTML=this.y},
O(){var s=this,r=A.aS(s.ax,t.N,t.X),q=s.z
r.i(0,"id",q)
return new A.u("div",A.q(r,s.as,s.at,B.a,B.a),A.t(null,B.f))},
sbf(a){this.ax=t.G.a(a)}}
A.f3.prototype={}
A.aD.prototype={}
A.V.prototype={}
A.cY.prototype={}
A.es.prototype={
$1(a){return new A.aj("path",t.fd.a(a).b,B.af)},
$S:30}
A.u.prototype={}
A.cZ.prototype={}
A.d7.prototype={}
A.dq.prototype={}
A.dC.prototype={
N(){return"Tone."+this.b}}
A.e5.prototype={
N(){return"ComponentSize."+this.b}}
A.bJ.prototype={
N(){return"ButtonVariant."+this.b}}
A.el.prototype={
dc(){var s=this.c
if(this.b==null||s==null||s.length===0)return null
return A.lJ(A.as(A.d(A.d(v.G.window).localStorage).getItem(s)))},
dd(){var s,r
try{s=A.dW(A.d(A.d(v.G.window).matchMedia("(prefers-color-scheme: dark)")).matches)?B.q:B.B
return s}catch(r){return null}},
br(a){var s,r=A.S(A.d(v.G.document).documentElement)
if(r!=null)r.setAttribute("data-theme",a.c)
s=this.d
if(s!=null)s.setAttribute("data-theme",a.c)}}
A.bH.prototype={
O(){var s,r,q,p,o,n,m,l=null,k="color.muted",j=[]
for(s=this.y,r=l,q=0;q<20;++q){p=B.ae[q]
o=p.a
n=p.c
if(n!==r){j.push(new A.aj("p",A.q(B.a,l,new A.n(B.a5,B.bH,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,10,700,l,l,new A.c(k,l),l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l),B.a,B.a),A.t(n,B.f)))
r=n}m=o===s?new A.n(new A.l(8,12,8,12),l,l,l,l,l,l,l,B.j,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,13,600,l,l,new A.c("color.primary",l),l,l,l,l,l,l,l,l,l,new A.h("rgba(5, 150, 105, 0.08)"),8,l,new A.aA(1,new A.h("rgba(5, 150, 105, 0.2)"),"solid"),l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,B.a4,l,l,l,l,l):new A.n(B.z,l,l,l,l,l,l,l,B.j,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,13,l,l,l,new A.c(k,l),l,l,l,l,l,l,l,l,l,l,8,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l)
j.push(A.au(p.b,B.f,m,"/fullstack/api/"+o,l))}s=A.a(l,l,l,l,l,new A.c("color.panel",l),l,A.aq(new A.c("color.line",l),"solid",1),l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,2,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,0,l,l,l,l,l,l,l,B.a6,l,12,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,new A.a2("100%"),l,l,l,l)
return new A.u("div",A.q(B.a,l,s.Z(this.z?A.a(l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,B.i,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l):A.a(l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,B.k,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,A.a(l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,B.i,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,240,l,l,220,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,B.x,l,l,l,l),l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l)),B.a,B.a),A.t(l,j))}}
A.h0.prototype={
$1(a){return t.q.a(a).a===this.a},
$S:31}
A.h1.prototype={
$1(a){return A.v(a).length!==0},
$S:2}
A.h2.prototype={
$1(a){A.v(a)
if(0>=a.length)return A.E(a,0)
return a[0].toUpperCase()+B.c.aI(a,1)},
$S:32}
A.cX.prototype={
O(){var s,r=null,q=A.a(r,r,r,r,r,new A.c("color.panel",r),r,A.aq(new A.c("color.line",r),"solid",1),r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,2,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,0,r,r,r,r,r,r,r,B.a6,r,12,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,new A.a2("100%"),r,r,r,r),p=A.a(r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,B.i,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r)
q=q.Z(p)
p=[]
for(s=0;s<10;++s)p.push(this.da(B.cK[s]))
return new A.u("div",A.q(B.a,r,q,B.a,B.a),A.t(r,p))},
da(a1){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=this,d=null,c="/fullstack/guides/",b="color.primary",a="rgba(5, 150, 105, 0.08)",a0="color.muted"
t.g4.a(a1)
s=a1.a
r=a1.b
q=a1.c
if(q==null){p=s===e.y?A.a(d,d,d,d,d,new A.h(a),d,A.aq(new A.h("rgba(5, 150, 105, 0.2)"),"solid",1),d,d,d,d,d,d,d,d,d,new A.c(b,d),d,d,B.a4,d,B.j,d,d,d,d,d,d,d,d,d,d,13,600,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,new A.l(8,12,8,12),d,8,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d):A.a(d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,new A.c(a0,d),d,d,d,d,B.j,d,d,d,d,d,d,d,d,d,d,13,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,B.z,d,8,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d)
return A.au(r,B.f,p,c+s,d)}o=e.Q.k(0,s)===!0
p=J.hb(q)
n=p.am(q,new A.eq(e))
m=A.a(d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,B.i,d,d,d,d,d,d,d,d,d,d,d,d,2,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d)
l=n?600:500
k=n?new A.c(b,d):new A.c(a0,d)
l=A.a(d,B.e,d,d,d,new A.h("rgba(0, 0, 0, 0)"),d,B.aq,d,d,d,d,d,d,d,d,d,k,d,d,d,d,B.d,d,d,d,d,d,d,d,d,d,d,13,l,6,d,d,d,d,d,d,B.cH,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,B.z,d,8,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,new A.a2("100%"),d,d,d,d)
k=A.R(r,A.a(d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,B.j,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d))
l=[A.b_(d,[k,A.aP(B.ck,n?new A.c(b,d):new A.c(a0,d),14)],l,new A.er(e,o,s),B.a,B.t,B.ax)]
if(o){k=A.a(d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,B.i,d,d,d,d,d,d,d,d,d,d,d,d,1,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,new A.l(d,d,d,12),d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d)
j=[]
for(p=p.gu(q),i=e.y;p.m();){h=p.gt()
g=h.a
f=g===i?new A.n(new A.l(6,12,6,12),d,d,d,d,d,d,d,B.j,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,12,600,d,d,new A.c(b,d),d,d,d,d,d,d,d,d,d,new A.h(a),6,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,B.br,d,d,d,d,d):new A.n(B.bS,d,d,d,d,d,d,d,B.j,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,12,d,d,d,new A.c(a0,d),d,d,d,d,d,d,d,d,d,d,6,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d)
j.push(A.au(h.b,B.f,f,c+g,d))}l.push(new A.u("div",A.q(B.a,d,k,B.a,B.a),A.t(d,j)))}return new A.u("div",A.q(B.a,d,m,B.a,B.a),A.t(d,l))}}
A.eq.prototype={
$1(a){return t.fz.a(a).a===this.a.y},
$S:33}
A.er.prototype={
$1(a){var s
A.ah(a)
s=this.a
return s.L(new A.ep(s,this.b,this.c))},
$S:1}
A.ep.prototype={
$0(){var s=!this.b
this.a.Q.i(0,this.c,s)
return s},
$S:0}
A.bo.prototype={
gbp(){var s=this.y.k(0,"initialSection")
s=s==null?null:J.x(s)
return s==null?"flint-class":s},
gby(){var s=this.y.k(0,"contentHtml")
s=s==null?null:J.x(s)
return s==null?"":s},
ga7(){var s=this.y.k(0,"previousApiTitle")
return s==null?null:J.x(s)},
gbI(){var s=this.y.k(0,"previousApiUrl")
return s==null?null:J.x(s)},
ga6(){var s=this.y.k(0,"nextApiTitle")
return s==null?null:J.x(s)},
gbE(){var s=this.y.k(0,"nextApiUrl")
return s==null?null:J.x(s)},
O(){var s=this,r=null,q=A.a(r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,new A.l(r,B.x,r,B.x),r,r,1152,r,r,r,r,r,r,r,r,r,r,new A.l(48,16,48,16),r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,new A.a2("100%"),r,r,r,r),p=A.a(r,B.ao,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,B.d,r,r,r,B.H,r,r,r,r,r,r,r,r,20,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,A.a(r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,B.a8,r,r,r,r,r,r,r,r,32,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r),r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r),o=s.gbp(),n=A.a(r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,B.i,r,r,r,r,r,r,r,r,r,r,r,r,28,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,A.a(r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,"1 1 0",r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r),r,0,r,r,r,B.dN,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,new A.a2("100%"),r,r,r,r),m=A.a(r,r,r,r,r,r,r,A.aq(new A.c("color.line",r),"solid",1),r,r,r,r,r,r,r,r,r,r,r,r,r,r,B.i,r,r,r,r,r,r,r,r,r,r,r,r,8,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,new A.l(r,r,8,r),r,12,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r),l=A.aH("API Reference",A.a(r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,new A.c("color.primary",r),r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,12,800,r,r,r,r,r,r,r,r,r,r,r,r,r,r,new A.l(0,0,0,0),r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r)),k=A.hT("h1",A.lP(s.gbp()),r,B.a,B.a,A.a(r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,new A.c("color.text",r),r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,34,r,r,r,r,r,r,r,r,r,r,r,r,r,r,1.12,new A.l(0,0,0,0),r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r)),j=A.aH("Focused reference for Flint Dart and Flint UI APIs, with copyable examples and practical notes.",A.a(r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,new A.c("color.muted",r),r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,15,r,r,r,r,r,r,r,r,r,r,r,r,r,r,1.7,new A.l(0,0,0,0),r,r,720,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r))
m=A.q(B.a,r,m,B.a,B.a)
j=A.t(r,[l,k,j])
k=s.cH()
l=s.cY()
p=A.ag([new A.bH(o,!1,r),new A.u("div",A.q(B.a,r,n,B.a,B.a),A.t(r,[new A.u("div",m,j),k,l]))],p)
return new A.cd(s.y,new A.u("div",A.q(B.a,r,q,B.a,B.a),A.t(r,[p])),r)},
cH(){var s,r,q=null
if(this.gby().length===0){s=A.a(q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,B.d,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,B.n,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,new A.l(48,q,48,q),q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q)
r=A.aH("This API page is being written.",A.a(q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,new A.c("color.muted",q),q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,new A.l(0,0,0,0),q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q))
return new A.u("div",A.q(B.a,q,s,B.a,B.a),A.t(q,[r]))}s=t.N
return new A.bs(this.gby(),"api-content","api-md markdown-body",A.av(["style",A.av(["min-width","0","max-width","100%","overflow-wrap","break-word"],s,s)],s,t.X),q)},
cY(){var s,r,q,p,o,n,m=this,l=null,k="1 1 240px",j="color.line",i="color.panel",h="color.muted",g="color.text"
if(m.ga7()==null||m.ga7().length===0)s=m.ga6()==null||m.ga6().length===0
else s=!1
if(s)return A.cB("span",[],A.Z(t.N,t.X))
s=A.a(l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,B.d,l,l,l,l,l,l,B.C,l,l,l,l,l,16,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l)
r=[]
if(m.ga7()!=null&&m.ga7().length!==0&&m.gbI()!=null){q=m.gbI()
q.toString
p=A.a(l,l,l,l,l,new A.c(i,l),l,A.aq(new A.c(j,l),"solid",1),l,l,l,l,l,l,l,l,l,l,l,l,l,l,B.d,l,k,l,l,l,l,l,l,l,l,l,l,4,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,new A.l(16,16,16,16),l,12,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l)
o=A.aH("Previous API",A.a(l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,new A.c(h,l),l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,11,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,new A.l(0,0,0,0),l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l))
n=m.ga7()
n.toString
r.push(A.au(l,[o,A.aH(n,A.a(l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,new A.c(g,l),l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,13,600,l,l,l,l,l,l,l,l,l,l,l,l,l,l,new A.l(0,0,0,0),l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l))],p,q,l))}else r.push(A.cB("span",[],A.Z(t.N,t.X)))
if(m.ga6()!=null&&m.ga6().length!==0&&m.gbE()!=null){q=m.gbE()
q.toString
p=A.a(l,l,l,l,l,new A.c(i,l),l,A.aq(new A.c(j,l),"solid",1),l,l,l,l,l,l,l,l,l,l,l,l,l,l,B.d,l,k,l,l,l,l,l,l,l,l,l,l,4,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,new A.l(16,16,16,16),l,12,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l)
o=A.aH("Next API",A.a(l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,new A.c(h,l),l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,11,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,new A.l(0,0,0,0),l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l))
n=m.ga6()
n.toString
r.push(A.au(l,[o,A.aH(n,A.a(l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,new A.c(g,l),l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,13,600,l,l,l,l,l,l,l,l,l,l,l,l,l,l,new A.l(0,0,0,0),l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l))],p,q,l))}return A.ag(r,s)}}
A.cP.prototype={
gb0(){var s=this.d.k(0,"flashSuccess")
s=s==null?null:J.x(s)
return s==null?"":s},
gaP(){var s=this.d.k(0,"flashError")
s=s==null?null:J.x(s)
return s==null?"":s},
O(){var s,r,q,p,o=this,n=null
if(o.gb0().length===0&&o.gaP().length===0)return A.cB("span",[],A.Z(t.N,t.X))
s=$.jG()
r=[]
if(o.gb0().length!==0){q=$.jF()
p=A.aH(o.gb0(),$.ib())
r.push(new A.u("div",A.q(B.a,n,q,B.a,B.a),A.t(n,[p])))}if(o.gaP().length!==0){q=$.jC()
p=A.aH(o.gaP(),$.ib())
r.push(new A.u("div",A.q(B.a,n,q,B.a,B.a),A.t(n,[p])))}return new A.u("div",A.q(B.a,n,s,B.a,B.a),A.t(n,r))}}
A.cU.prototype={
O(){var s,r,q=null,p="div",o="100%",n="color.line",m="color.muted",l=A.a(q,q,q,q,q,new A.c("color.panel",q),q,q,q,q,q,q,q,A.aq(new A.c(n,q),"solid",1),q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,B.bQ,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,new A.a2(o),q,q,q,q),k=A.a(q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,B.d,q,q,q,B.H,q,q,q,q,q,q,q,q,36,q,q,q,q,q,q,q,q,q,q,q,q,q,B.bV,q,q,1152,q,q,q,q,q,q,q,q,q,q,B.bZ,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,new A.a2(o),q,q,q,q),j=A.a(q,B.e,q,q,q,new A.h("rgba(16, 185, 129, 0.12)"),q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,B.d,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,38,q,q,B.n,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,8,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,38,q,q,q,q),i=A.jc(26)
j=A.q(B.a,q,j,B.a,B.a)
i=A.t(q,[i])
s=A.R("Flint Dart",A.a(q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,new A.c("color.text",q),q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,16,900,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q))
r=A.R("Full-Stack Dart Framework & Ecosystem",A.a(q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,new A.c(m,q),q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,11,700,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q))
r=A.ag([new A.u(p,j,i),new A.u(p,A.q(B.a,q,B.bE,B.a,B.a),A.t(q,[s,r]))],B.bf)
s=A.aH("Build production backends, reactive Web UI, typed Dart/Flutter clients, AI agents, and native MCP servers in one unified Dart stack.",A.a(q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,new A.c(m,q),q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,13,q,q,q,q,q,q,q,q,q,q,q,q,q,q,1.6,B.m,q,q,380,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q))
i=t.L
i=A.ag([new A.u(p,A.q(B.a,q,B.bD,B.a,B.a),A.t(q,[r,s])),this.aV("Flint Packages",A.m([B.dZ,B.eb,B.dU,B.dY,B.ee,B.ei,B.eB],i)),this.aV("Updates & Resources",A.m([B.e0,B.ea,B.eT,B.es,B.eM],i)),this.aV("Community",A.m([B.eq,B.eR,B.eh,B.e6,B.ej],i))],B.bs)
s=A.a(q,B.e,q,q,q,q,q,q,q,q,q,q,q,A.aq(new A.c(n,q),"solid",1),q,q,q,q,q,q,q,q,B.d,q,q,q,q,q,q,B.C,q,q,q,q,q,14,q,q,q,q,q,q,B.w,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,B.bP,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,new A.a2(o),q,q,q,q)
r=A.R("Copyright 2026 Flint Dart. Maintained by Eulogia Technologies.",A.a(q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,new A.c(m,q),q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,12,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q))
j=A.ag([A.R("v1.6.8",A.a(q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,new A.c(m,q),q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,12,600,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q)),A.R("\u2022",A.a(q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,new A.c(m,q),q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,10,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q)),A.R("MIT License",A.a(q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,new A.c(m,q),q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,12,600,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q)),A.R("\u2022",A.a(q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,new A.c(m,q),q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,10,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q)),A.R("Built with Dart",A.a(q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,new A.c(m,q),q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,12,600,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q))],B.bF)
s=A.q(B.a,q,s,B.a,B.a)
j=A.t(q,[r,j])
k=A.q(B.a,q,k,B.a,B.a)
j=A.t(q,[i,new A.u(p,s,j)])
return new A.u(p,A.q(B.a,q,l,B.a,B.a),A.t(q,[new A.u(p,k,j)]))},
aV(a,b){var s,r,q,p,o=null
t.gk.a(b)
s=[A.R(a,A.a(o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,new A.c("color.text",o),o,o,o,o,B.j,o,o,o,o,o,o,o,o,o,o,12,800,o,o,o,o,o,o,o,o,o,o,o,o,o,o,B.v,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o))]
for(r=b.length,q=0;q<b.length;b.length===r||(0,A.hs)(b),++q){p=b[q]
s.push(A.au(p.b,B.f,new A.n(o,o,o,o,o,o,o,o,B.j,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,13,o,o,o,new A.c("color.muted",o),o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o),p.a,o))}return new A.u("div",A.q(B.a,o,B.bg,B.a,B.a),A.t(o,s))}}
A.di.prototype={
gbv(){var s,r,q
if(!J.Y(this.d.k(0,"canWriteBlog"),!0)){s=t.cq.a(A.ke(["admin","contributor"],t.N))
r=B.E.bg("auth.user").k(0,"role")
q=r==null?null:J.x(r)
s=q!=null&&s.F(0,q)}else s=!0
return s},
O(){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=this,c=null,b="/",a="flintDartVersion",a0="Fullstack",a1="/fullstack",a2="/mcp",a3="/client",a4="/hardware",a5="div",a6="Overview",a7="Features",a8="pub.dev \u2197",a9="Flint Dart \u2197",b0="color.line",b1="color.panel",b2="color.text",b3="color.muted",b4=A.aq(new A.c(b0,c),"solid",1),b5=A.i(18,!1),b6=A.a(c,c,c,c,c,new A.h("rgba(255, 255, 255, 0.9)"),c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c),b7=t.f
b6=A.a(c,c,c,c,new A.f9("blur("+b5+")"),new A.c(b1,c),c,c,b4,c,c,c,c,c,c,c,c,c,c,c,A.a(c,c,c,c,c,A.e1(A.m([A.il(90,B.cT),B.W],b7)),c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c),c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,b6,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,B.dO,c,c,c,c,c,c,c,c,c,c,c,c,0,c,c,c,c,c,c,c,c,50)
s=d.gV()
r=s!=="ecosystem"
b4=d.d
b5=b4.k(0,a)
q="v"+A.z(b5==null?"1.6.8":b5)
if(s==="fullstack"){b5=b4.k(0,a)
q="v"+A.z(b5==null?"1.6.8":b5)
p=a1
o=a0
n=B.y}else if(s==="mcp"){b5=b4.k(0,"flintMcpVersion")
q="v"+A.z(b5==null?"0.3.0":b5)
p=a2
o="MCP Server"
n=B.a1}else if(s==="client"){b5=b4.k(0,"flintClientVersion")
q="v"+A.z(b5==null?"0.1.0":b5)
p=a3
o="Client SDK"
n=B.M}else{m="v0.1.0"
if(s==="ai"){q=m
o="AI Engine"
p="/ai"
n=B.a0}else if(s==="hardware"){q=m
p=a4
o="Hardware (R&D)"
n=B.X}else{p=b
o="Dart Framework"
n=B.y}}b5=A.a(c,B.e,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,B.d,c,c,c,c,c,c,c,c,c,c,c,c,10,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,0,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c)
l=A.a(c,B.e,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,B.d,c,c,c,c,c,c,c,c,c,c,c,c,12,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c)
k=A.a0(new A.h("rgba(56, 189, 248, 0.34)"))
k=A.a(c,B.e,c,c,c,A.e1(A.m([A.il(135,B.d5),new A.c(b1,c)],b7)),c,k,c,c,c,c,c,c,c,c,c,c,c,c,c,c,B.d,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,38,c,c,B.n,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,new A.c("radius.md",c),c,c,c,c,c,new A.c("shadow.glow",c),c,c,c,c,c,c,c,c,c,c,38,c,c,c,c)
b7=A.jc(30)
k=A.q(B.a,c,k,B.a,B.a)
b7=A.t(c,[b7])
j=A.a(c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,B.i,c,c,c,c,c,c,c,c,c,c,c,c,2,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c)
i=A.a(c,B.e,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,B.d,c,c,c,c,c,c,c,c,c,c,c,c,6,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c)
h=A.R("Flint",A.a(c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,new A.c(b2,c),c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,15,800,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c))
g=A.a(c,c,c,c,c,new A.h("rgba(52, 211, 153, 0.12)"),c,A.a0(new A.h("rgba(52, 211, 153, 0.3)")),c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,B.bO,c,999,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c)
f=A.R(q,B.bp)
i=A.ag([h,new A.u(a5,A.q(B.a,c,g,B.a,B.a),A.t(c,[f]))],i)
h=A.R(o,A.a(c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,r?n:new A.c(b3,c),c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,11,800,c,c,c,c,c,c,c,c,c,c,0.3,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c))
l=[A.au(c,[new A.u(a5,k,b7),new A.u(a5,A.q(B.a,c,j,B.a,B.a),A.t(c,[i,h]))],l,p,c)]
if(r){b7=A.a(c,B.e,c,c,c,new A.h("rgba(255, 255, 255, 0.05)"),c,A.a0(new A.c(b0,c)),c,c,c,c,c,c,c,c,c,new A.c(b3,c),c,c,c,c,B.k,c,c,c,c,c,c,c,c,c,c,11,700,4,c,c,c,c,A.a(c,c,c,c,c,new A.h("rgba(255, 255, 255, 0.1)"),c,c,c,c,c,c,c,c,c,c,c,new A.c(b2,c),c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c),c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,B.bR,c,999,c,c,c,c,c,c,A.a(c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,B.p,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c),c,c,c,c,c,c,c,c,c,c,c,c,c,c)
l.push(A.au(c,[A.aP(B.cl,c,12),A.R("Flint Dart",c)],b7,b,c))}if(J.Y(b4.k(0,"showGuideMenu"),!0))l.push(d.cS())
if(J.Y(b4.k(0,"showApiMenu"),!0))l.push(d.cu())
b4=A.ag(l,b5)
s=d.gV()
if(s==="fullstack")e=A.m([d.q(a1,a6),d.q("/fullstack#features",a7),d.q("/fullstack/guides","Guides"),d.q("/fullstack/api","API"),d.q("/fullstack/whats-new","What's New"),d.q("/fullstack/changelog","Changelog"),d.q(a2,"Flint MCP"),d.q(b,"Home \u2197")],t.Y)
else if(s==="mcp")e=A.m([d.q(a2,a6),d.q("/mcp#quickstart","Quick Start"),d.q("/mcp#oauth","OAuth 2.1"),d.q("/mcp#tools","Tools & OpenAPI"),d.q("https://pub.dev/packages/flint_mcp",a8),d.q(b,a9)],t.Y)
else if(s==="client")e=A.m([d.q(a3,a6),d.q("/client#features",a7),d.q("/client#caching","Caching"),d.q("/client#channels","Real-Time"),d.q("https://pub.dev/packages/flint_client",a8),d.q(b,a9)],t.Y)
else if(s==="ai")e=A.m([d.q("/ai",a6),d.q("/ai#agents","Agents"),d.q("/ai#tools","Tool Policies"),d.q("/ai#chat","Streaming"),d.q("https://pub.dev/packages/flint_ai",a8),d.q(b,a9)],t.Y)
else{b5=t.Y
e=s==="hardware"?A.m([d.q(a4,a6),d.q("/hardware#sensors","Sensors"),d.q("/hardware#statemachine","State Machine"),d.q("/hardware#wokwi","Wokwi Simulator"),d.q("https://pub.dev/packages/flint_hardware",a8),d.q(b,a9)],b5):A.m([d.q(a1,a0),d.q("/guides","Guides"),d.q("/api","API"),d.q(a2,"MCP"),d.q(a3,"Client"),d.q("/ai","AI"),d.q("/examples","Examples"),d.q("/blog","Blog")],b5)}b5=A.ag(e,A.a(c,B.e,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,B.k,c,c,c,c,c,c,c,c,c,c,c,c,6,c,c,c,c,c,c,c,c,c,c,A.a(c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,B.d,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c),c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c))
b7=d.cU()
b7=[new A.u(a5,A.q(B.a,c,B.by,B.a,B.a),A.t(c,[b4,b5,b7]))]
if(d.e)b7.push(d.cV())
if(d.f)b7.push(d.cR())
if(d.r)b7.push(d.ct())
return new A.u(a5,A.q(B.a,c,b6,B.a,B.a),A.t(c,b7))},
gV(){var s,r="ecosystem",q=this.d,p=q.k(0,"activePillar"),o=p==null?null:J.x(p)
if(o!=null&&o.length!==0)return o
q=q.k(0,"currentPath")
s=q==null?null:J.x(q)
if(s==null)s=""
if(s==="/examples"||B.c.K(s,"/examples/"))return r
if(B.c.K(s,"/fullstack")||B.c.K(s,"/guides")||B.c.K(s,"/api")||B.c.K(s,"/whats-new")||B.c.K(s,"/changelog")||B.c.K(s,"/ui"))return"fullstack"
if(B.c.K(s,"/client"))return"client"
if(B.c.K(s,"/mcp"))return"mcp"
if(B.c.K(s,"/ai"))return"ai"
if(B.c.K(s,"/hardware"))return"hardware"
return r},
cS(){var s=null,r=A.av(["aria-label",this.f?"Close guide navigation":"Open guide navigation"],t.N,t.X),q=A.a0(new A.h("rgba(52, 211, 153, 0.34)")),p=this.f,o=p?new A.h("rgba(52, 211, 153, 0.16)"):new A.c("color.panel",s)
q=A.a(s,B.e,s,s,s,o,s,q,s,s,s,s,s,s,s,s,s,new A.c("color.primary",s),s,s,B.bz,s,B.p,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,38,s,s,B.n,s,s,s,s,s,s,s,s,s,s,A.a(s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,B.k,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s),s,s,s,s,s,s,s,s,s,B.m,s,new A.c("radius.md",s),s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,38,s,s,s,s)
return A.b_(A.aP(p?B.I:B.ac,s,17),B.f,q,new A.eP(this),r,B.t,B.u)},
cu(){var s=null,r=A.av(["aria-label",this.r?"Close API navigation":"Open API navigation"],t.N,t.X),q=A.a0(new A.h("rgba(56, 189, 248, 0.34)")),p=this.r,o=p?new A.h("rgba(14, 165, 233, 0.18)"):new A.c("color.panel",s)
q=A.a(s,B.e,s,s,s,o,s,q,s,s,s,s,s,s,s,s,s,new A.c("color.accent",s),s,s,B.bv,s,B.p,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,38,s,s,B.n,s,s,s,s,s,s,s,s,s,s,A.a(s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,B.k,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s),s,s,s,s,s,s,s,s,s,B.m,s,new A.c("radius.md",s),s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,38,s,s,s,s)
return A.b_(A.aP(p?B.I:B.ab,s,17),B.f,q,new A.eJ(this),r,B.t,B.u)},
q(a,b){var s=null,r=A.a(s,s,s,s,s,new A.h("rgba(255, 255, 255, 0.06)"),s,s,s,s,s,s,s,s,s,s,s,new A.c("color.text",s),s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s)
return A.au(b,B.f,A.a(s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,new A.c("color.muted",s),s,s,s,s,s,s,s,s,s,s,s,s,s,A.a(s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,new A.a6(0,0,3,new A.h("rgba(56, 189, 248, 0.28)")),s,s,s,s,s,s,s,s,s,s,s,s,s,s,s),s,13,700,s,s,s,s,s,r,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,B.bU,s,new A.c("radius.md",s),s,s,s,s,s,s,s,s,s,s,s,s,s,new A.ax("all 160ms ease"),s,s,s,s,s,s,s),a,s)},
cU(){var s,r,q,p,o=this,n=null,m="radius.md",l="rgba(52, 211, 153, 0.34)",k="rgba(52, 211, 153, 0.1)",j="color.primary",i="auth.user",h=A.a(n,B.e,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,B.d,n,n,n,n,n,n,n,n,n,n,n,n,10,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n),g=[]
if(o.gbv())g.push(A.au("Write",B.f,A.a(n,n,n,n,n,new A.h(k),n,A.a0(new A.h(l)),n,n,n,n,n,n,n,n,n,new A.c(j,n),n,n,n,n,B.k,n,n,n,n,n,n,n,n,n,n,13,800,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,A.a(n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,B.p,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n),n,n,n,n,n,n,n,n,n,B.z,n,new A.c(m,n),n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n),"/blog/write",n))
g.push(o.de())
s=o.d
if(J.Y(s.k(0,"isAuthenticated"),!0)||B.ay.gdN()!=null){r=A.a(n,B.e,n,n,n,new A.h(k),n,A.a0(new A.h(l)),n,n,n,n,n,n,n,n,n,n,n,n,n,n,B.k,n,n,n,n,n,n,n,n,n,n,n,n,8,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,A.a(n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,B.d,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n),n,n,n,n,n,n,n,n,n,B.a7,n,new A.c("radius.pill",n),n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n)
q=A.q(B.a,n,A.a(n,n,n,n,n,new A.h("#6ee7b7"),n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,8,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,9999,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,8,n,n,n,n),B.a,B.a)
p=A.t(n,B.f)
s=s.k(0,"currentUserLabel")
s=s==null?n:J.x(s)
if(s==null){s=B.E.bg(i).k(0,"name")
s=s==null?n:J.x(s)}if(s==null){s=B.E.bg(i).k(0,"email")
s=s==null?n:J.x(s)}if(s==null)s="Signed in"
s=A.R(s,A.a(n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,new A.c(j,n),n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,12,800,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n))
g.push(new A.u("div",A.q(B.a,n,r,B.a,B.a),A.t(n,[new A.u("div",q,p),s])))}g.push(A.au("GitHub",B.f,A.a(n,n,n,n,n,new A.h("rgba(2, 132, 199, 0.08)"),n,A.a0(new A.h("rgba(2, 132, 199, 0.28)")),n,n,n,n,n,n,n,n,n,new A.c("color.accent",n),n,n,B.bw,n,n,n,n,n,n,n,n,n,n,n,n,13,800,n,n,n,n,n,A.a(n,n,n,n,n,new A.h("rgba(2, 132, 199, 0.14)"),n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n),n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,B.z,n,new A.c(m,n),n,n,n,n,n,n,n,n,n,n,n,n,n,new A.ax("all 160ms ease"),n,n,n,n,n,n,n),"https://github.com/flint-dart/flint_dart","_blank"))
g.push(A.b_("Menu",B.f,A.a(n,n,n,n,n,new A.c("color.panel",n),n,A.a0(new A.h("rgba(51, 65, 85, 0.95)")),n,n,n,n,n,n,n,n,n,new A.c("color.muted",n),n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,12,800,n,n,n,n,n,n,n,n,n,n,n,A.a(n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,B.k,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n),n,n,n,n,n,n,n,n,56,n,n,n,n,n,n,n,B.a7,n,new A.c(m,n),n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n),new A.eR(o),B.a,B.t,B.u))
return A.ag(g,h)},
bR(a){return new A.bw($.hv().a,new A.eX(a),null,t.ch)},
de(){return this.bR(!1)},
cV(){var s,r,q,p=this,o=null,n="/fullstack",m="Overview",l="Features",k="Examples",j="div",i="/",h="Flint Dart Home",g="/mcp",f="Flint MCP",e="/client",d="Client SDK",c="/ai",b="AI Engine",a="/questions",a0="Questions",a1="pub.dev Package",a2="Fullstack Framework",a3="radius.md",a4="color.panel",a5="color.muted",a6="color.line",a7=A.a(o,o,o,o,o,o,o,o,o,o,o,o,o,o,0,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,0,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,B.Q,o,o,0,o,o,o,o,o,o,o,o,o,0,o,o,o,o,o,o,o,o,100),a8=A.cB("button",B.f,A.av(["type","button","aria-label","Close navigation","onClick",new A.eU(p),"style",B.N],t.N,t.X)),a9=A.a0(new A.h("rgba(71, 85, 105, 0.8)")),b0=A.a(o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,new A.a6(18,44,-28,new A.h("rgba(15, 23, 42, 0.22)")),o,o,o,o,o,o,o,o,o,o,o,o,o,o,o)
b0=A.a(o,o,o,o,o,new A.c(a4,o),o,a9,o,o,o,o,o,o,o,o,o,o,o,o,A.a(o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,new A.a6(18,54,-24,new A.h("rgba(0, 0, 0, 0.58)")),o,o,o,o,o,o,o,o,o,o,o,o,o,o,o),o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,b0,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,B.bM,B.P,new A.c(a3,o),o,12,o,o,o,o,o,o,o,o,o,12,o,o,o,o,new A.a2("min(360px, calc(100% - 24px))"),o,o,o,o)
a9=A.a(o,B.e,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,B.d,o,o,o,o,o,o,o,o,o,o,o,o,12,o,o,o,o,o,o,B.w,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o)
s=A.R("Navigation",A.a(o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,new A.c("color.text",o),o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,14,900,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o))
r=A.a(o,B.e,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,B.d,o,o,o,o,o,o,o,o,o,o,o,o,8,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o)
a9=A.ag([s,A.ag([p.bR(!0),A.b_("Close",B.f,A.a(o,o,o,o,o,new A.c(a4,o),o,A.a0(new A.h("rgba(51, 65, 85, 0.95)")),o,o,o,o,o,o,o,o,o,new A.c(a5,o),o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,12,800,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,58,o,o,o,o,o,o,o,B.bT,o,new A.c(a3,o),o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o),new A.eV(p),B.a,B.t,B.u)],r)],a9)
r=A.a(o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,B.i,o,o,o,o,o,o,o,o,o,o,o,o,6,o,o,o,o,o,o,o,o,o,o,o,o,o,B.bN,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o)
s=[]
if(p.gV()==="fullstack")B.b.G(s,[A.R("FLINT FULLSTACK",B.bl),p.l(n,m),p.l("/fullstack#features",l),p.l("/fullstack/guides","Guides"),p.l("/fullstack/api","API Reference"),p.l("/fullstack/whats-new","What's New"),p.l("/fullstack/changelog","Changelog"),p.l("/fullstack/examples",k),new A.u(j,A.q(B.a,o,A.a(o,o,o,o,o,new A.c(a6,o),o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,1,o,o,o,o,o,o,o,o,o,B.A,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o),B.a,B.a),A.t(o,B.f)),A.R("PACKAGES",A.a(o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,new A.c(a5,o),o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,11,800,o,o,o,o,o,o,o,o,o,o,0.5,o,o,o,B.v,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o)),p.l(i,h),p.l(g,f),p.l(e,d),p.l(c,b),p.l("/blog","Blog"),p.l(a,a0)])
else if(p.gV()==="mcp")B.b.G(s,[A.R("FLINT MCP SERVER",B.bq),p.l(g,m),p.l("/mcp#quickstart","Quick Start"),p.l("/mcp#oauth","OAuth 2.1 & PKCE"),p.l("/mcp#tools","Tools & OpenAPI Actions"),p.l("https://pub.dev/packages/flint_mcp",a1),new A.u(j,A.q(B.a,o,A.a(o,o,o,o,o,new A.c(a6,o),o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,1,o,o,o,o,o,o,o,o,o,B.A,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o),B.a,B.a),A.t(o,B.f)),p.l(i,h),p.l(n,a2),p.l(e,d),p.l(c,b)])
else if(p.gV()==="client")B.b.G(s,[A.R("FLINT CLIENT SDK",B.bd),p.l(e,m),p.l("/client#features",l),p.l("/client#caching","Caching"),p.l("/client#channels","Real-Time Channels"),p.l("https://pub.dev/packages/flint_client",a1),new A.u(j,A.q(B.a,o,A.a(o,o,o,o,o,new A.c(a6,o),o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,1,o,o,o,o,o,o,o,o,o,B.A,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o),B.a,B.a),A.t(o,B.f)),p.l(i,h),p.l(n,a2),p.l(g,f),p.l(c,b)])
else if(p.gV()==="ai")B.b.G(s,[A.R("FLINT AI ENGINE",B.bk),p.l(c,m),p.l("/ai#agents","Agents & Workflows"),p.l("/ai#tools","Tool Policies"),p.l("/ai#chat","Streaming Chat"),p.l("https://pub.dev/packages/flint_ai",a1),new A.u(j,A.q(B.a,o,A.a(o,o,o,o,o,new A.c(a6,o),o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,1,o,o,o,o,o,o,o,o,o,B.A,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o),B.a,B.a),A.t(o,B.f)),p.l(i,h),p.l(n,a2),p.l(g,f),p.l(e,d)])
else if(p.gV()==="hardware")B.b.G(s,[A.R("FLINT HARDWARE (R&D)",B.bi),p.l("/hardware",m),p.l("/hardware#sensors","Sensors & IMU"),p.l("/hardware#statemachine","State Machine"),p.l("/hardware#wokwi","Wokwi Simulator"),p.l("https://pub.dev/packages/flint_hardware",a1),new A.u(j,A.q(B.a,o,A.a(o,o,o,o,o,new A.c(a6,o),o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,1,o,o,o,o,o,o,o,o,o,B.A,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o),B.a,B.a),A.t(o,B.f)),p.l(i,h),p.l(n,a2),p.l(g,f),p.l(e,d),p.l(c,b)])
else{q=[p.l(i,"Flint Dart"),p.l(n,"Fullstack"),p.l("/guides","Guides"),p.l("/api","API"),p.l(g,"MCP"),p.l(e,"Client"),p.l(c,"AI"),p.l("/examples",k),p.l("/blog","Blog"),p.l(a,a0)]
if(p.gbv())q.push(p.l("/blog/write","Write Blog Post"))
B.b.G(s,q)}r=A.q(B.a,o,r,B.a,B.a)
s=A.t(o,s)
b0=A.q(B.a,o,b0,B.a,B.a)
s=A.t(o,[a9,new A.u(j,r,s)])
return new A.u(j,A.q(B.a,o,a7,B.a,B.a),A.t(o,[a8,new A.u(j,b0,s)]))},
cR(){var s,r,q=null,p="radius.md",o="color.panel",n=A.a(q,q,q,q,q,q,q,q,q,q,q,q,q,q,0,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,0,q,q,q,q,q,q,q,q,A.a(q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,B.k,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q),q,q,q,q,q,q,q,q,q,q,B.Q,q,q,0,q,q,q,q,q,q,q,q,q,0,q,q,q,q,q,q,q,q,100),m=t.N,l=A.cB("button",B.f,A.av(["type","button","aria-label","Close guide navigation","onClick",new A.eM(this),"style",B.N],m,t.X)),k=A.a0(new A.h("rgba(71, 85, 105, 0.8)")),j=A.a(q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,new A.a6(18,44,-28,new A.h("rgba(15, 23, 42, 0.22)")),q,q,q,q,q,q,q,q,q,q,q,q,q,q,q)
j=A.a(q,q,q,q,q,new A.c(o,q),q,k,q,q,q,q,q,q,q,q,q,q,q,q,A.a(q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,new A.a6(18,54,-24,new A.h("rgba(0, 0, 0, 0.58)")),q,q,q,q,q,q,q,q,q,q,q,q,q,q,q),q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,16,q,q,j,q,q,q,new A.a2("calc(100vh - 104px)"),q,q,q,q,q,q,q,B.am,q,q,q,B.m,B.P,new A.c(p,q),q,16,q,q,q,q,q,q,q,q,q,82,q,q,q,q,q,q,q,q,q)
k=A.a(q,B.e,q,q,q,q,q,q,A.aq(new A.h("rgba(30, 41, 59, 1)"),"solid",1),q,q,q,q,q,q,q,q,q,q,q,q,q,B.d,q,q,q,q,q,q,q,q,q,q,q,q,12,q,q,q,q,q,q,B.w,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,new A.l(14,14,14,14),q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q)
s=A.a(q,B.e,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,B.d,q,q,q,q,q,q,q,q,q,q,q,q,8,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q)
s=A.ag([A.aP(B.ac,B.G,16),A.R("Guides",A.a(q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,new A.c("color.text",q),q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,14,900,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q))],s)
r=A.a(q,B.e,q,q,q,new A.c(o,q),q,A.a0(new A.h("rgba(51, 65, 85, 0.95)")),q,q,q,q,q,q,q,q,q,new A.c("color.muted",q),q,q,q,q,B.p,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,34,q,q,B.n,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,B.m,q,new A.c(p,q),q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,34,q,q,q,q)
k=A.ag([s,A.b_(A.aP(B.I,q,16),B.f,r,new A.eN(this),B.dE,B.t,B.u)],k)
r=A.a(q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,new A.l(14,14,14,14),q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q)
s=this.d.k(0,"initialSection")
s=s==null?q:J.x(s)
if(s==null)s="introduction"
m=A.Z(m,t.y)
if(B.b.F(B.d1,s))m.i(0,"start",!0)
if(B.b.F(B.d8,s))m.i(0,"routing",!0)
if(B.b.F(B.d4,s))m.i(0,"middleware",!0)
if(B.b.F(B.cU,s))m.i(0,"auth",!0)
if(B.b.F(B.cI,s))m.i(0,"data",!0)
if(B.b.F(B.cV,s))m.i(0,"ui",!0)
if(B.b.F(B.cJ,s))m.i(0,"background",!0)
if(B.b.F(B.cO,s))m.i(0,"reference",!0)
r=A.q(B.a,q,r,B.a,B.a)
m=A.t(q,[new A.cX(s,!0,m,q)])
j=A.q(B.a,q,j,B.a,B.a)
m=A.t(q,[k,new A.u("div",r,m)])
return new A.u("div",A.q(B.a,q,n,B.a,B.a),A.t(q,[l,new A.u("div",j,m)]))},
ct(){var s,r,q=null,p="radius.md",o="color.panel",n=A.a(q,q,q,q,q,q,q,q,q,q,q,q,q,q,0,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,0,q,q,q,q,q,q,q,q,A.a(q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,B.k,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q),q,q,q,q,q,q,q,q,q,q,B.Q,q,q,0,q,q,q,q,q,q,q,q,q,0,q,q,q,q,q,q,q,q,100),m=A.cB("button",B.f,A.av(["type","button","aria-label","Close API navigation","onClick",new A.eG(this),"style",B.N],t.N,t.X)),l=A.a0(new A.h("rgba(71, 85, 105, 0.8)")),k=A.a(q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,new A.a6(18,44,-28,new A.h("rgba(15, 23, 42, 0.22)")),q,q,q,q,q,q,q,q,q,q,q,q,q,q,q)
k=A.a(q,q,q,q,q,new A.c(o,q),q,l,q,q,q,q,q,q,q,q,q,q,q,q,A.a(q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,new A.a6(18,54,-24,new A.h("rgba(0, 0, 0, 0.58)")),q,q,q,q,q,q,q,q,q,q,q,q,q,q,q),q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,16,q,q,k,q,q,q,new A.a2("calc(100vh - 104px)"),q,q,q,q,q,q,q,B.am,q,q,q,B.m,B.P,new A.c(p,q),q,16,q,q,q,q,q,q,q,q,q,82,q,q,q,q,q,q,q,q,q)
l=A.a(q,B.e,q,q,q,q,q,q,A.aq(new A.h("rgba(30, 41, 59, 1)"),"solid",1),q,q,q,q,q,q,q,q,q,q,q,q,q,B.d,q,q,q,q,q,q,q,q,q,q,q,q,12,q,q,q,q,q,q,B.w,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,new A.l(14,14,14,14),q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q)
s=A.a(q,B.e,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,B.d,q,q,q,q,q,q,q,q,q,q,q,q,8,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q)
s=A.ag([A.aP(B.ab,B.L,16),A.R("API",A.a(q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,new A.c("color.text",q),q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,14,900,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q))],s)
r=A.a(q,B.e,q,q,q,new A.c(o,q),q,A.a0(new A.h("rgba(51, 65, 85, 0.95)")),q,q,q,q,q,q,q,q,q,new A.c("color.muted",q),q,q,q,q,B.p,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,34,q,q,B.n,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,B.m,q,new A.c(p,q),q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,34,q,q,q,q)
l=A.ag([s,A.b_(A.aP(B.I,q,16),B.f,r,new A.eH(this),B.dD,B.t,B.u)],l)
r=A.a(q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,new A.l(14,14,14,14),q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q)
s=this.d.k(0,"initialSection")
s=s==null?q:J.x(s)
if(s==null)s="flint-class"
r=A.q(B.a,q,r,B.a,B.a)
s=A.t(q,[new A.bH(s,!0,q)])
k=A.q(B.a,q,k,B.a,B.a)
s=A.t(q,[l,new A.u("div",r,s)])
return new A.u("div",A.q(B.a,q,n,B.a,B.a),A.t(q,[m,new A.u("div",k,s)]))},
l(a,b){var s=null
return A.au(b,B.f,A.a(s,s,s,s,s,new A.c("color.panel",s),s,s,s,s,s,s,s,s,s,s,s,new A.c("color.muted",s),s,s,s,s,B.j,s,s,s,s,s,s,s,s,s,s,14,800,s,s,s,s,s,A.a(s,s,s,s,s,new A.h("rgba(255, 255, 255, 0.07)"),s,s,s,s,s,s,s,s,s,s,s,new A.c("color.text",s),s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s),s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,B.bG,s,new A.c("radius.md",s),s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s),a,s)}}
A.eP.prototype={
$1(a){var s
A.ah(a)
s=this.a
return s.L(new A.eO(s))},
$S:1}
A.eO.prototype={
$0(){var s=this.a
s.e=!1
s.f=!s.f},
$S:0}
A.eJ.prototype={
$1(a){var s
A.ah(a)
s=this.a
return s.L(new A.eI(s))},
$S:1}
A.eI.prototype={
$0(){var s=this.a
s.f=s.e=!1
s.r=!s.r},
$S:0}
A.eR.prototype={
$1(a){var s
A.ah(a)
s=this.a
return s.L(new A.eQ(s))},
$S:1}
A.eQ.prototype={
$0(){var s=this.a
s.r=s.f=!1
s.e=!0},
$S:0}
A.eX.prototype={
$1(a){var s=null,r=t.W.a(a)===B.q,q=r?"Switch to light mode":"Switch to dark mode",p=A.av(["aria-label",q,"title",q],t.N,t.X),o=this.a,n=o?B.x:38,m=o?B.a5:B.m,l=A.a0(new A.c("color.line",s)),k=o?8:s
n=A.a(s,B.e,s,s,s,new A.c("color.panel",s),s,l,s,s,s,s,s,s,s,s,s,new A.c("color.text",s),s,s,s,s,B.p,s,s,s,s,s,s,s,s,s,s,s,s,k,s,s,s,38,A.a(s,s,s,s,s,new A.c("color.panelStrong",s),s,s,s,s,s,s,s,s,s,s,s,new A.c("color.primary",s),s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s),s,B.n,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,m,s,new A.c("radius.md",s),s,s,s,s,s,s,s,s,s,s,s,s,s,new A.ax("all 160ms ease"),s,s,n,s,s,s,s)
m=[A.aP(r?B.ci:B.cj,s,17)]
if(o){o=r?"Light mode":"Dark mode"
m.push(A.R(o,A.a(s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,12,800,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s)))}return A.b_(s,m,n,new A.eW(),p,B.t,B.u)},
$S:35}
A.eW.prototype={
$1(a){var s,r,q,p
A.ah(a)
s=$.hv()
r=s.a
q=r.a===B.q?B.B:B.q
r.a=r.$ti.c.a(q)
r.cc()
p=s.c
if(s.b!=null&&p!=null&&p.length!==0)A.d(A.d(v.G.window).localStorage).setItem(p,q.c)
s.br(q)
return q},
$S:1}
A.eU.prototype={
$1(a){var s=this.a
return s.L(new A.eT(s))},
$S:5}
A.eT.prototype={
$0(){return this.a.e=!1},
$S:0}
A.eV.prototype={
$1(a){var s
A.ah(a)
s=this.a
return s.L(new A.eS(s))},
$S:1}
A.eS.prototype={
$0(){return this.a.e=!1},
$S:0}
A.eM.prototype={
$1(a){var s=this.a
return s.L(new A.eL(s))},
$S:5}
A.eL.prototype={
$0(){return this.a.f=!1},
$S:0}
A.eN.prototype={
$1(a){var s
A.ah(a)
s=this.a
return s.L(new A.eK(s))},
$S:1}
A.eK.prototype={
$0(){return this.a.f=!1},
$S:0}
A.eG.prototype={
$1(a){var s=this.a
return s.L(new A.eF(s))},
$S:5}
A.eF.prototype={
$0(){return this.a.r=!1},
$S:0}
A.eH.prototype={
$1(a){var s
A.ah(a)
s=this.a
return s.L(new A.eE(s))},
$S:1}
A.eE.prototype={
$0(){return this.a.r=!1},
$S:0}
A.cd.prototype={
ag(a){t.D.a(a)
this.sbf(a.y)
this.z=a.z},
O(){var s=null,r=$.jE(),q=this.y,p=this.z,o=A.q(B.a,s,B.bj,B.a,B.a)
p=A.t(s,[p])
return new A.u("div",A.q(B.a,s,r,B.a,B.a),A.t(s,[new A.di(q,s),new A.cP(q,s),new A.u("div",o,p),new A.cU(s)]))},
sbf(a){this.y=t.P.a(a)}}
A.hy.prototype={}
A.fq.prototype={}
A.cj.prototype={$ikm:1}
A.fr.prototype={
$1(a){return this.a.$1(A.d(a))},
$S:8}
A.hj.prototype={
$1(a){return new A.bo(t.P.a(a),null)},
$S:36};(function aliases(){var s=J.aR.prototype
s.cp=s.j
s=A.f.prototype
s.bm=s.bh
s=A.T.prototype
s.co=s.b9
s.cn=s.b2})();(function installTearOffs(){var s=hunkHelpers._static_1,r=hunkHelpers._static_0,q=hunkHelpers._instance_0u,p=hunkHelpers.installStaticTearOff
s(A,"lQ","kv",7)
s(A,"lR","kw",7)
s(A,"lS","kx",7)
r(A,"jb","lG",0)
s(A,"lX","l0",11)
q(A.T.prototype,"gao","W",0)
q(A.Q.prototype,"gao","W",0)
s(A,"i1","mk",38)
q(A.bw.prototype,"gao","W",0)
s(A,"jl","l8",39)
p(A,"mi",1,null,["$2$unitlessNumber","$1"],["i",function(a){return A.i(a,!1)}],26,0)
q(A.bs.prototype,"gao","W",0)})();(function inheritance(){var s=hunkHelpers.mixin,r=hunkHelpers.inherit,q=hunkHelpers.inheritMany
r(A.p,null)
q(A.p,[A.hB,J.d0,A.cb,J.aZ,A.L,A.C,A.f2,A.f,A.aF,A.c1,A.b9,A.ad,A.cf,A.aK,A.bL,A.aM,A.bc,A.aT,A.fg,A.eY,A.bN,A.ct,A.P,A.ey,A.c_,A.b6,A.bZ,A.bS,A.cn,A.dJ,A.dv,A.dU,A.aw,A.dO,A.fK,A.fI,A.dK,A.a9,A.ap,A.dM,A.ba,A.U,A.dL,A.du,A.dS,A.fi,A.dR,A.cm,A.cK,A.cM,A.fF,A.fp,A.dj,A.ce,A.fs,A.en,A.B,A.a7,A.dV,A.bx,A.cO,A.e_,A.ea,A.ci,A.dH,A.w,A.bO,A.cR,A.ck,A.ds,A.bI,A.h,A.n,A.cV,A.e0,A.cW,A.aa,A.dB,A.c,A.cS,A.em,A.a1,A.aG,A.f_,A.l,A.a2,A.aA,A.a6,A.am,A.f9,A.cT,A.e2,A.f1,A.e7,A.dk,A.fe,A.e9,A.ff,A.ax,A.hH,A.aD,A.V,A.el,A.hy,A.cj])
q(J.d0,[J.d2,J.bQ,J.bU,J.bT,J.bV,J.bR,J.b4])
q(J.bU,[J.aR,J.F,A.bu,A.c4])
q(J.aR,[J.dl,J.b8,J.aQ])
r(J.d1,A.cb)
r(J.et,J.F)
q(J.bR,[J.bP,J.d3])
q(A.L,[A.d6,A.aI,A.d4,A.dE,A.dr,A.dN,A.bW,A.cG,A.aC,A.cg,A.dD,A.b7,A.cL])
r(A.by,A.C)
r(A.bK,A.by)
q(A.f,[A.o,A.X,A.a3,A.cl,A.dI,A.dT,A.bB])
q(A.o,[A.ab,A.b5,A.ez,A.J])
r(A.b1,A.X)
q(A.ab,[A.N,A.dQ])
q(A.aK,[A.bz,A.bA])
r(A.j,A.bz)
r(A.D,A.bA)
q(A.aM,[A.cJ,A.cI,A.dz,A.hd,A.hf,A.fm,A.fl,A.fO,A.fB,A.f7,A.fk,A.eB,A.eg,A.eh,A.ec,A.ed,A.ef,A.hl,A.hh,A.hi,A.hq,A.hr,A.fV,A.fW,A.fX,A.fY,A.fZ,A.h4,A.h5,A.fR,A.fS,A.f5,A.fa,A.fb,A.f0,A.hm,A.hn,A.e8,A.fc,A.fd,A.es,A.h0,A.h1,A.h2,A.eq,A.er,A.eP,A.eJ,A.eR,A.eX,A.eW,A.eU,A.eV,A.eM,A.eN,A.eG,A.eH,A.fr,A.hj])
q(A.cJ,[A.e6,A.eu,A.he,A.fP,A.h_,A.fC,A.eC,A.fG,A.eb,A.h7,A.fN,A.e3])
r(A.y,A.bL)
q(A.aT,[A.bM,A.cs])
r(A.br,A.bM)
r(A.c6,A.aI)
q(A.dz,[A.dt,A.bp])
q(A.P,[A.aE,A.dP])
q(A.c4,[A.d9,A.bv])
q(A.bv,[A.co,A.cq])
r(A.cp,A.co)
r(A.c2,A.cp)
r(A.cr,A.cq)
r(A.c3,A.cr)
q(A.c2,[A.da,A.db])
q(A.c3,[A.dc,A.dd,A.de,A.df,A.dg,A.c5,A.dh])
r(A.cu,A.dN)
q(A.cI,[A.fn,A.fo,A.fJ,A.ft,A.fx,A.fw,A.fv,A.fu,A.fA,A.fz,A.fy,A.f8,A.fj,A.fU,A.ek,A.ee,A.ej,A.ei,A.h6,A.f6,A.f4,A.ep,A.eO,A.eI,A.eQ,A.eT,A.eS,A.eL,A.eK,A.eF,A.eE])
r(A.ch,A.dM)
r(A.bd,A.cs)
r(A.d5,A.bW)
r(A.ev,A.cK)
q(A.cM,[A.ex,A.ew])
r(A.fE,A.fF)
q(A.aC,[A.c8,A.d_])
q(A.w,[A.T,A.aN,A.b3,A.aj,A.b2])
q(A.T,[A.Q,A.cP,A.di])
q(A.Q,[A.bw,A.bs,A.bH,A.cX,A.bo,A.cU,A.cd])
r(A.dG,A.bI)
r(A.d8,A.dG)
q(A.fp,[A.aB,A.ak,A.b0,A.cQ,A.cD,A.bX,A.c7,A.dC,A.e5,A.bJ])
q(A.aj,[A.bq,A.f3,A.cY,A.u,A.cZ,A.d7,A.dq])
r(A.fq,A.du)
s(A.by,A.cf)
s(A.co,A.C)
s(A.cp,A.ad)
s(A.cq,A.C)
s(A.cr,A.ad)})()
var v={G:typeof self!="undefined"?self:globalThis,typeUniverse:{eC:new Map(),tR:{},eT:{},tPV:{},sEA:[]},mangledGlobalNames:{e:"int",G:"double",bl:"num",b:"String",I:"bool",a7:"Null",A:"List",p:"Object",ac:"Map",M:"JSObject"},mangledNames:{},types:["~()","~(p)","I(b)","I(B<b,p?>)","b(B<b,p?>)","~(@)","a7(M)","~(~())","~(M)","~(p?,p?)","I(w)","@(@)","a7()","a7(@)","B<b,@>(@,@)","~(e,@)","a7(p,aU)","~(b,p?)","a7(~())","I(b?)","b(b?)","@(b)","b(B<ak,n>)","b(B<aB,n>)","at<~>(bO,e)","at<~>()","b(p?{unitlessNumber:I})","b(a1)","b(am)","b(ax)","aj(V)","I(+(b,b,b))","b(b)","I(+(b,b))","b(B<b,n>)","bq(ak)","bo(ac<b,@>)","@(@,b)","w(p?)","b(p)","a7(@,aU)"],interceptorsByTag:null,leafTags:null,arrayRti:Symbol("$ti"),rttc:{"2;":(a,b)=>c=>c instanceof A.j&&a.b(c.a)&&b.b(c.b),"3;":(a,b,c)=>d=>d instanceof A.D&&a.b(d.a)&&b.b(d.b)&&c.b(d.c)}}
A.kP(v.typeUniverse,JSON.parse('{"dl":"aR","b8":"aR","aQ":"aR","ms":"bu","d2":{"I":[],"H":[]},"bQ":{"H":[]},"bU":{"M":[]},"aR":{"M":[]},"F":{"A":["1"],"o":["1"],"M":[],"f":["1"]},"d1":{"cb":[]},"et":{"F":["1"],"A":["1"],"o":["1"],"M":[],"f":["1"]},"aZ":{"W":["1"]},"bR":{"G":[],"bl":[]},"bP":{"G":[],"e":[],"bl":[],"H":[]},"d3":{"G":[],"bl":[],"H":[]},"b4":{"b":[],"eZ":[],"H":[]},"d6":{"L":[]},"bK":{"C":["e"],"cf":["e"],"A":["e"],"o":["e"],"f":["e"],"C.E":"e"},"o":{"f":["1"]},"ab":{"o":["1"],"f":["1"]},"aF":{"W":["1"]},"X":{"f":["2"],"f.E":"2"},"b1":{"X":["1","2"],"o":["2"],"f":["2"],"f.E":"2"},"c1":{"W":["2"]},"N":{"ab":["2"],"o":["2"],"f":["2"],"f.E":"2","ab.E":"2"},"a3":{"f":["1"],"f.E":"1"},"b9":{"W":["1"]},"by":{"C":["1"],"cf":["1"],"A":["1"],"o":["1"],"f":["1"]},"j":{"bz":[],"aK":[]},"D":{"bA":[],"aK":[]},"bL":{"ac":["1","2"]},"y":{"bL":["1","2"],"ac":["1","2"]},"cl":{"f":["1"],"f.E":"1"},"bc":{"W":["1"]},"bM":{"aT":["1"],"cc":["1"],"o":["1"],"f":["1"]},"br":{"bM":["1"],"aT":["1"],"cc":["1"],"o":["1"],"f":["1"]},"c6":{"aI":[],"L":[]},"d4":{"L":[]},"dE":{"L":[]},"ct":{"aU":[]},"aM":{"aO":[]},"cI":{"aO":[]},"cJ":{"aO":[]},"dz":{"aO":[]},"dt":{"aO":[]},"bp":{"aO":[]},"dr":{"L":[]},"aE":{"P":["1","2"],"ir":["1","2"],"ac":["1","2"],"P.K":"1","P.V":"2"},"b5":{"o":["1"],"f":["1"],"f.E":"1"},"c_":{"W":["1"]},"ez":{"o":["1"],"f":["1"],"f.E":"1"},"b6":{"W":["1"]},"J":{"o":["B<1,2>"],"f":["B<1,2>"],"f.E":"B<1,2>"},"bZ":{"W":["B<1,2>"]},"bz":{"aK":[]},"bA":{"aK":[]},"bS":{"kj":[],"eZ":[]},"cn":{"ca":[],"bt":[]},"dI":{"f":["ca"],"f.E":"ca"},"dJ":{"W":["ca"]},"dv":{"bt":[]},"dT":{"f":["bt"],"f.E":"bt"},"dU":{"W":["bt"]},"bu":{"M":[],"H":[]},"c4":{"M":[]},"d9":{"M":[],"H":[]},"bv":{"al":["1"],"M":[]},"c2":{"C":["G"],"A":["G"],"al":["G"],"o":["G"],"M":[],"f":["G"],"ad":["G"]},"c3":{"C":["e"],"A":["e"],"al":["e"],"o":["e"],"M":[],"f":["e"],"ad":["e"]},"da":{"C":["G"],"A":["G"],"al":["G"],"o":["G"],"M":[],"f":["G"],"ad":["G"],"H":[],"C.E":"G"},"db":{"C":["G"],"A":["G"],"al":["G"],"o":["G"],"M":[],"f":["G"],"ad":["G"],"H":[],"C.E":"G"},"dc":{"C":["e"],"A":["e"],"al":["e"],"o":["e"],"M":[],"f":["e"],"ad":["e"],"H":[],"C.E":"e"},"dd":{"C":["e"],"A":["e"],"al":["e"],"o":["e"],"M":[],"f":["e"],"ad":["e"],"H":[],"C.E":"e"},"de":{"C":["e"],"A":["e"],"al":["e"],"o":["e"],"M":[],"f":["e"],"ad":["e"],"H":[],"C.E":"e"},"df":{"C":["e"],"A":["e"],"al":["e"],"o":["e"],"M":[],"f":["e"],"ad":["e"],"H":[],"C.E":"e"},"dg":{"C":["e"],"A":["e"],"al":["e"],"o":["e"],"M":[],"f":["e"],"ad":["e"],"H":[],"C.E":"e"},"c5":{"C":["e"],"A":["e"],"al":["e"],"o":["e"],"M":[],"f":["e"],"ad":["e"],"H":[],"C.E":"e"},"dh":{"C":["e"],"A":["e"],"al":["e"],"o":["e"],"M":[],"f":["e"],"ad":["e"],"H":[],"C.E":"e"},"dN":{"L":[]},"cu":{"aI":[],"L":[]},"a9":{"W":["1"]},"bB":{"f":["1"],"f.E":"1"},"ap":{"L":[]},"ch":{"dM":["1"]},"U":{"at":["1"]},"bd":{"aT":["1"],"is":["1"],"cc":["1"],"o":["1"],"f":["1"]},"cm":{"W":["1"]},"C":{"A":["1"],"o":["1"],"f":["1"]},"P":{"ac":["1","2"]},"aT":{"cc":["1"],"o":["1"],"f":["1"]},"cs":{"aT":["1"],"cc":["1"],"o":["1"],"f":["1"]},"dP":{"P":["b","@"],"ac":["b","@"],"P.K":"b","P.V":"@"},"dQ":{"ab":["b"],"o":["b"],"f":["b"],"f.E":"b","ab.E":"b"},"bW":{"L":[]},"d5":{"L":[]},"G":{"bl":[]},"e":{"bl":[]},"A":{"o":["1"],"f":["1"]},"ca":{"bt":[]},"b":{"eZ":[]},"cG":{"L":[]},"aI":{"L":[]},"aC":{"L":[]},"c8":{"L":[]},"d_":{"L":[]},"cg":{"L":[]},"dD":{"L":[]},"b7":{"L":[]},"cL":{"L":[]},"dj":{"L":[]},"ce":{"L":[]},"dV":{"aU":[]},"bx":{"kn":[]},"T":{"w":[]},"Q":{"T":[],"w":[]},"aj":{"w":[]},"aN":{"w":[]},"b3":{"w":[]},"b2":{"w":[]},"bw":{"Q":["@"],"T":[],"w":[],"Q.0":"@"},"d8":{"bI":[]},"dG":{"bI":[]},"bq":{"w":[]},"bs":{"Q":["@"],"T":[],"w":[],"Q.0":"@"},"f3":{"w":[]},"cY":{"w":[]},"u":{"w":[]},"cZ":{"w":[]},"d7":{"w":[]},"dq":{"w":[]},"bH":{"Q":["@"],"T":[],"w":[],"Q.0":"@"},"cX":{"Q":["@"],"T":[],"w":[],"Q.0":"@"},"bo":{"Q":["@"],"T":[],"w":[],"Q.0":"@"},"cP":{"T":[],"w":[]},"cU":{"Q":["@"],"T":[],"w":[],"Q.0":"@"},"di":{"T":[],"w":[]},"cd":{"Q":["@"],"T":[],"w":[],"Q.0":"@"},"fq":{"du":["1"]},"cj":{"km":["1"]},"k3":{"A":["e"],"o":["e"],"f":["e"]},"kt":{"A":["e"],"o":["e"],"f":["e"]},"ks":{"A":["e"],"o":["e"],"f":["e"]},"k1":{"A":["e"],"o":["e"],"f":["e"]},"kq":{"A":["e"],"o":["e"],"f":["e"]},"k2":{"A":["e"],"o":["e"],"f":["e"]},"kr":{"A":["e"],"o":["e"],"f":["e"]},"k_":{"A":["G"],"o":["G"],"f":["G"]},"k0":{"A":["G"],"o":["G"],"f":["G"]}}'))
A.kO(v.typeUniverse,JSON.parse('{"o":1,"by":1,"bv":1,"cs":1,"cK":2,"cM":2}'))
var u={c:"Error handler must accept one Object or one Object and a StackTrace as arguments, and return a value of the returned future's type"}
var t=(function rtii(){var s=A.ae
return{n:s("ap"),r:s("aB"),E:s("bK"),J:s("y<b,p?>"),V:s("br<b>"),x:s("n"),gw:s("o<@>"),C:s("L"),dH:s("T"),ex:s("T(ac<b,@>)"),w:s("w"),W:s("ak"),Z:s("aO"),gB:s("bs"),fd:s("V"),c:s("f<@>"),Y:s("F<w>"),l:s("F<V>"),eO:s("F<M>"),p:s("F<a1>"),f:s("F<p>"),L:s("F<+(b,b)>"),s:s("F<b>"),O:s("F<aG>"),b:s("F<@>"),dC:s("F<e>"),d4:s("F<b?>"),T:s("bQ"),m:s("M"),g:s("aQ"),aU:s("al<@>"),fo:s("a1"),U:s("A<w>"),gk:s("A<+(b,b)>"),e:s("A<@>"),ah:s("B<aB,n>"),ce:s("B<ak,n>"),dv:s("B<b,n>"),t:s("B<b,@>"),d:s("B<b,p?>"),A:s("ac<b,ci>"),P:s("ac<b,@>"),I:s("ac<@,@>"),G:s("ac<b,p?>"),di:s("X<b,b>"),a:s("a7"),K:s("p"),gT:s("mt"),bQ:s("+()"),fz:s("+(b,b)"),q:s("+(b,b,b)"),g4:s("+(b,b,A<+(b,b)>?)"),cz:s("ca"),cq:s("cc<b>"),D:s("cd"),j:s("aU"),ch:s("bw<ak>"),eh:s("Q<@>"),N:s("b"),dG:s("b(b)"),dl:s("am"),bc:s("ax"),dm:s("H"),eK:s("aI"),ak:s("b8"),bv:s("a3<+(b,b,b)>"),B:s("a3<b>"),cp:s("ch<ck>"),k:s("ci"),bJ:s("U<ck>"),_:s("U<@>"),fJ:s("U<e>"),fl:s("U<T(ac<b,@>)?>"),y:s("I"),al:s("I(p)"),c8:s("I(+(b,b,b))"),Q:s("I(b)"),i:s("G"),z:s("@"),fO:s("@()"),v:s("@(p)"),R:s("@(p,aU)"),S:s("e"),eH:s("at<a7>?"),an:s("M?"),bM:s("A<@>?"),X:s("p?"),dk:s("b?"),F:s("ba<@,@>?"),h:s("dR?"),u:s("I?"),cD:s("G?"),h6:s("e?"),cg:s("bl?"),g5:s("~()?"),bX:s("~(M)?"),o:s("bl"),H:s("~"),M:s("~()"),cA:s("~(b,@)"),as:s("~(e,@)")}})();(function constants(){var s=hunkHelpers.makeConstList
B.cC=J.d0.prototype
B.b=J.F.prototype
B.r=J.bP.prototype
B.ad=J.bR.prototype
B.c=J.b4.prototype
B.cD=J.aQ.prototype
B.cE=J.bU.prototype
B.an=J.dl.prototype
B.S=J.b8.prototype
B.e=new A.cD("center",2,"center")
B.ao=new A.cD("flex-start",0,"start")
B.l=new A.h("transparent")
B.ap=new A.aA(1,B.l,"solid")
B.aJ=new A.h("rgba(0, 0, 0, 0)")
B.aq=new A.aA(0,B.aJ,"solid")
B.at=new A.aB(1024,2,"lg")
B.au=new A.aB(1280,3,"xl")
B.av=new A.aB(640,0,"sm")
B.aw=new A.aB(768,1,"md")
B.fL=new A.bJ(0,"solid")
B.u=new A.bJ(2,"outline")
B.ax=new A.bJ(3,"ghost")
B.E=new A.d8()
B.ay=new A.e_()
B.az=new A.e2()
B.C=new A.e9()
B.T=function getTagFallback(o) {
  var s = Object.prototype.toString.call(o);
  return s.substring(8, s.length - 1);
}
B.aA=function() {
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
B.aF=function(getTagFallback) {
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
B.aB=function(hooks) {
  if (typeof dartExperimentalFixupGetTag != "function") return hooks;
  hooks.getTag = dartExperimentalFixupGetTag(hooks.getTag);
}
B.aE=function(hooks) {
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
B.aD=function(hooks) {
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
B.aC=function(hooks) {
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

B.D=new A.ev()
B.aG=new A.dj()
B.aH=new A.f1()
B.K=new A.f2()
B.V=new A.fe()
B.o=new A.fi()
B.F=new A.dV()
B.y=new A.h("#34d399")
B.W=new A.h("rgba(5, 7, 13, 0.94)")
B.X=new A.h("#f97316")
B.G=new A.h("#a7f3d0")
B.L=new A.h("#bae6fd")
B.a0=new A.h("#a78bfa")
B.M=new A.h("#38bdf8")
B.a1=new A.h("#10b981")
B.b9=new A.e5(2,"md")
B.ba=new A.e7("pointer")
B.bb=new A.n(null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,0,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.v=new A.l(null,null,4,null)
B.bd=new A.n(null,B.v,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,11,800,null,0.5,B.M,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.d=new A.b0("flex",3,"flex")
B.bf=new A.n(null,null,null,null,null,null,null,null,B.d,12,B.e,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.i=new A.b0("grid",5,"grid")
B.bg=new A.n(null,null,null,null,150,null,null,null,B.i,10,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.bh=new A.n(null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,"scale(1)",null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.bi=new A.n(null,B.v,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,11,800,null,0.5,B.X,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.J=new A.a2("100%")
B.H=new A.cQ("column",2,"column")
B.bj=new A.n(null,null,B.J,null,null,null,null,null,B.d,null,B.e,null,null,null,B.H,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.bk=new A.n(null,B.v,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,11,800,null,0.5,B.a0,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.bl=new A.n(null,B.v,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,11,800,null,0.5,B.y,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.bW=new A.l(null,12,null,12)
B.bm=new A.n(B.bW,null,null,null,null,null,34,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,13,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.bn=new A.n(null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,"translateY(16px)",null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,0,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.bo=new A.n(null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.bp=new A.n(null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,10,800,null,null,B.y,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.bq=new A.n(null,B.v,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,11,800,null,0.5,B.a1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.a2=new A.h("rgba(52, 211, 153, 0.08)")
B.br=new A.n(null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,B.G,null,null,null,null,null,null,null,null,null,B.a2,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.w=new A.bX("space-between",5,"between")
B.bs=new A.n(null,null,null,null,null,null,null,null,B.d,36,null,null,B.w,null,null,B.C,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.c_=new A.l(null,8,null,8)
B.bt=new A.n(B.c_,null,null,null,null,null,28,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,12,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.a3=new A.n(null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,"translateY(0)",null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.Y=new A.h("rgba(15, 23, 42, 0.72)")
B.bv=new A.n(null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,B.L,null,null,null,null,null,null,null,null,null,B.Y,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.aQ=new A.h("rgba(52, 211, 153, 0.1)")
B.aR=new A.h("rgba(52, 211, 153, 0.2)")
B.as=new A.aA(1,B.aR,"solid")
B.a4=new A.n(null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,B.G,null,null,null,null,null,null,null,null,null,B.aQ,null,null,B.as,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.aU=new A.h("rgba(14, 165, 233, 0.1)")
B.aZ=new A.h("rgba(56, 189, 248, 0.32)")
B.ar=new A.aA(1,B.aZ,"solid")
B.bw=new A.n(null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,B.L,null,null,null,null,null,null,null,null,null,B.aU,null,null,B.ar,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.bx=new A.n(null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,"scale(0.95)",null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,0,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.bI=new A.l(14,20,14,20)
B.bJ=new A.l(14,36,14,36)
B.bu=new A.n(B.bJ,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.bK=new A.l(14,56,14,56)
B.be=new A.n(B.bK,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.bL=new A.l(14,80,14,80)
B.bc=new A.n(B.bL,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.by=new A.n(B.bI,null,B.J,null,null,B.J,null,null,B.d,16,B.e,null,B.w,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,B.bu,B.be,B.bc,null)
B.bz=new A.n(null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,B.G,null,null,null,null,null,null,null,null,null,B.Y,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.bY=new A.l(null,18,null,18)
B.bA=new A.n(B.bY,null,null,null,null,null,46,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,15,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.bX=new A.l(null,14,null,14)
B.bB=new A.n(B.bX,null,null,null,null,null,40,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,14,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.bC=new A.n(null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,"translateY(-16px)",null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,0,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.bD=new A.n(null,null,null,null,260,380,null,null,B.i,14,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.bE=new A.n(null,null,null,null,null,null,null,null,B.i,2,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.bF=new A.n(null,null,null,null,null,null,null,null,B.d,12,B.e,null,null,null,null,B.C,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.j=new A.b0("block",0,"block")
B.p=new A.b0("inline-flex",4,"inlineFlex")
B.k=new A.b0("none",6,"none")
B.m=new A.l(0,0,0,0)
B.a5=new A.l(0,12,0,12)
B.bG=new A.l(11,12,11,12)
B.bH=new A.l(12,null,4,null)
B.a6=new A.l(16,16,16,16)
B.bM=new A.l(18,18,18,18)
B.bN=new A.l(18,null,null,null)
B.bO=new A.l(1,5,1,5)
B.bP=new A.l(20,null,20,null)
B.bQ=new A.l(48,null,0,null)
B.bR=new A.l(4,8,4,8)
B.bS=new A.l(6,12,6,12)
B.bT=new A.l(6,8,6,8)
B.a7=new A.l(7,10,7,10)
B.bU=new A.l(8,10,8,10)
B.z=new A.l(8,12,8,12)
B.A=new A.l(8,null,8,null)
B.x=new A.a2("auto")
B.bV=new A.l(null,B.x,null,B.x)
B.bZ=new A.l(null,20,null,20)
B.a8=new A.cQ("row",0,"row")
B.q=new A.ak("dark",1,"dark")
B.B=new A.ak("light",0,"light")
B.aj={bg:0,text:1,muted:2,panel:3,panelStrong:4,line:5,primary:6,accent:7,warning:8}
B.b3=new A.h("#f8fafc")
B.Z=new A.h("#0f172a")
B.aT=new A.h("#475569")
B.a_=new A.h("#ffffff")
B.aX=new A.h("#f1f5f9")
B.aY=new A.h("rgba(148, 163, 184, 0.42)")
B.aM=new A.h("#059669")
B.b5=new A.h("#0284c7")
B.aI=new A.h("#b45309")
B.dC=new A.y(B.aj,[B.b3,B.Z,B.aT,B.a_,B.aX,B.aY,B.aM,B.b5,B.aI],t.J)
B.dJ={pageX:0,sectionY:1}
B.fy=new A.a2("min(1152px, calc(100% - 32px))")
B.ah=new A.y(B.dJ,[B.fy,64],t.J)
B.dI={md:0,pill:1}
B.ag=new A.y(B.dI,[8,9999],t.J)
B.al={sm:0,glow:1}
B.aL=new A.h("rgba(15, 23, 42, 0.18)")
B.fw=new A.a6(14,34,-24,B.aL)
B.aW=new A.h("rgba(2, 132, 199, 0.2)")
B.fu=new A.a6(18,54,-30,B.aW)
B.dh=new A.y(B.al,[B.fw,B.fu],t.J)
B.dL={sans:0,mono:1}
B.c3=new A.cT('Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif')
B.c4=new A.cT('ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", monospace')
B.df=new A.y(B.dL,[B.c3,B.c4],t.J)
B.O={}
B.a=new A.y(B.O,[],t.J)
B.fN=new A.dB(B.a)
B.c2=new A.cS(B.dC,B.ah,B.ag,B.dh)
B.aS=new A.h("#05070d")
B.b4=new A.h("#a8b3c5")
B.b6=new A.h("#111827")
B.aK=new A.h("rgba(51, 65, 85, 0.82)")
B.aO=new A.h("#f59e0b")
B.dB=new A.y(B.aj,[B.aS,B.a_,B.b4,B.Z,B.b6,B.aK,B.y,B.M,B.aO],t.J)
B.aN=new A.h("rgba(2, 6, 23, 0.42)")
B.ft=new A.a6(14,34,-24,B.aN)
B.b_=new A.h("rgba(56, 189, 248, 0.42)")
B.fv=new A.a6(18,54,-30,B.b_)
B.dg=new A.y(B.al,[B.ft,B.fv],t.J)
B.c1=new A.cS(B.dB,B.ah,B.ag,B.dg)
B.c0=new A.em(B.c2,B.c1,B.q)
B.a9=new A.cW("88% 8%")
B.aa=new A.cW("18% 0%")
B.h={d:0}
B.ds=new A.y(B.h,["M17 12C17 14.7614 14.7614 17 12 17C9.23858 17 7 14.7614 7 12C7 9.23858 9.23858 7 12 7C14.7614 7 17 9.23858 17 12Z"],t.J)
B.cu=new A.V(B.ds)
B.dw=new A.y(B.h,["M12 2V3.5M12 20.5V22M19.0708 19.0713L18.0101 18.0106M5.98926 5.98926L4.9286 4.9286M22 12H20.5M3.5 12H2M19.0713 4.92871L18.0106 5.98937M5.98975 18.0107L4.92909 19.0714"],t.J)
B.cy=new A.V(B.dw)
B.d6=s([B.cu,B.cy],t.l)
B.ci=new A.aD("sun03",B.d6)
B.dn=new A.y(B.h,["M22 12C22 17.5228 17.5228 22 12 22C6.47715 22 2 17.5228 2 12C2 6.47715 6.47715 2 12 2C17.5228 2 22 6.47715 22 12Z"],t.J)
B.cq=new A.V(B.dn)
B.dq=new A.y(B.h,["M12 22C15.3137 22 18 17.5228 18 12C18 6.47715 15.3137 2 12 2"],t.J)
B.cs=new A.V(B.dq)
B.dv=new A.y(B.h,["M10 14.5C10 15.3284 9.32843 16 8.5 16C7.67157 16 7 15.3284 7 14.5C7 13.6716 7.67157 13 8.5 13C9.32843 13 10 13.6716 10 14.5Z"],t.J)
B.cx=new A.V(B.dv)
B.dx=new A.y(B.h,["M11.125 7H11M11.25 7C11.25 7.13807 11.1381 7.25 11 7.25C10.8619 7.25 10.75 7.13807 10.75 7C10.75 6.86193 10.8619 6.75 11 6.75C11.1381 6.75 11.25 6.86193 11.25 7Z"],t.J)
B.cz=new A.V(B.dx)
B.d9=s([B.cq,B.cs,B.cx,B.cz],t.l)
B.cj=new A.aD("moon",B.d9)
B.dt=new A.y(B.h,["M8 17H16"],t.J)
B.cv=new A.V(B.dt)
B.dy=new A.y(B.h,["M8 13H12"],t.J)
B.cA=new A.V(B.dy)
B.du=new A.y(B.h,["M13 2.5V3C13 5.82843 13 7.24264 13.8787 8.12132C14.7574 9 16.1716 9 19 9H19.5M20 10.6569V14C20 17.7712 20 19.6569 18.8284 20.8284C17.6569 22 15.7712 22 12 22C8.22876 22 6.34315 22 5.17157 20.8284C4 19.6569 4 17.7712 4 14V9.45584C4 6.21082 4 4.58831 4.88607 3.48933C5.06508 3.26731 5.26731 3.06508 5.48933 2.88607C6.58831 2 8.21082 2 11.4558 2C12.1614 2 12.5141 2 12.8372 2.11401C12.9044 2.13772 12.9702 2.165 13.0345 2.19575C13.3436 2.34355 13.593 2.593 14.0919 3.09188L18.8284 7.82843C19.4065 8.40649 19.6955 8.69552 19.8478 9.06306C20 9.4306 20 9.83935 20 10.6569Z"],t.J)
B.cw=new A.V(B.du)
B.d0=s([B.cv,B.cA,B.cw],t.l)
B.ab=new A.aD("file02",B.d0)
B.dz=new A.y(B.h,["M15.5 7H8.5M12.499 11H8.49902"],t.J)
B.cB=new A.V(B.dz)
B.dp=new A.y(B.h,["M20 22H6C4.89543 22 4 21.1046 4 20M4 20C4 18.8954 4.89543 18 6 18H20V6C20 4.11438 20 3.17157 19.4142 2.58579C18.8284 2 17.8856 2 16 2H10C7.17157 2 5.75736 2 4.87868 2.87868C4 3.75736 4 5.17157 4 8V20Z"],t.J)
B.cr=new A.V(B.dp)
B.dr=new A.y(B.h,["M19.5 18C19.5 18 18.5 18.7628 18.5 20C18.5 21.2372 19.5 22 19.5 22"],t.J)
B.ct=new A.V(B.dr)
B.cP=s([B.cB,B.cr,B.ct],t.l)
B.ac=new A.aD("book02",B.cP)
B.dm=new A.y(B.h,["M18 9.00005C18 9.00005 13.5811 15 12 15C10.4188 15 6 9 6 9"],t.J)
B.cp=new A.V(B.dm)
B.cN=s([B.cp],t.l)
B.ck=new A.aD("chevronDown",B.cN)
B.dj=new A.y(B.h,["M18 6L12 12M12 12L6 18M12 12L18 18M12 12L6 6"],t.J)
B.cm=new A.V(B.dj)
B.cM=s([B.cm],t.l)
B.I=new A.aD("x",B.cM)
B.dk=new A.y(B.h,["M5.5 12.002H19"],t.J)
B.cn=new A.V(B.dk)
B.dl=new A.y(B.h,["M10.9999 18.002C10.9999 18.002 4.99998 13.583 4.99997 12.0019C4.99996 10.4208 11 6.00195 11 6.00195"],t.J)
B.co=new A.V(B.dl)
B.dd=s([B.cn,B.co],t.l)
B.cl=new A.aD("arrowLeft02",B.dd)
B.cF=new A.ew(null)
B.cG=new A.ex(null)
B.cH=new A.bX("flex-start",0,"start")
B.n=new A.bX("center",2,"center")
B.cI=s(["models","models-and-database","database","database-api","orm","orm-query","orm-relations","table-sync","seeders","cache","storage"],t.s)
B.cJ=s(["websockets","jobs-and-workers","isolate","isolate-tasks","logging"],t.s)
B.eY=new A.D("flint-story","Flint Story",null)
B.e7=new A.j("flint-vs-jaspr","Flint vs Jaspr")
B.d7=s([B.e7],t.L)
B.fd=new A.D("comparisons","Comparisons",B.d7)
B.eu=new A.j("introduction","Introduction")
B.e5=new A.j("getting-started","Getting Started")
B.et=new A.j("installation","Install")
B.eD=new A.j("create-run","Create & Run")
B.el=new A.j("cli","CLI")
B.dP=new A.j("project-structure","Project Structure")
B.ep=new A.j("building-a-feature","Building A Feature")
B.e_=new A.j("common-patterns","Common Patterns")
B.eN=new A.j("testing","Testing")
B.da=s([B.eu,B.e5,B.et,B.eD,B.el,B.dP,B.ep,B.e_,B.eN],t.L)
B.fp=new A.D("start","Start",B.da)
B.eG=new A.j("routing","Overview")
B.eW=new A.j("route-params","Route Params")
B.ev=new A.j("query-params","Query Params")
B.eP=new A.j("request-response","Request & Response")
B.ed=new A.j("request-body","Request Body")
B.ex=new A.j("file-uploads","File Uploads")
B.eH=new A.j("route-groups","Route Groups")
B.d_=s([B.eG,B.eW,B.ev,B.eP,B.ed,B.ex,B.eH],t.L)
B.f4=new A.D("routing","Routing",B.d_)
B.ez=new A.j("middleware","Overview")
B.dR=new A.j("validation","Input Validation")
B.db=s([B.ez,B.dR],t.L)
B.fb=new A.D("middleware","Middleware",B.db)
B.eg=new A.j("authentication","Overview")
B.ec=new A.j("sessions","Sessions & Cookies")
B.dT=new A.j("sessions-and-cookies","Session Details")
B.eJ=new A.j("security","Security")
B.eE=new A.j("security-and-utilities","Security Utilities")
B.eU=new A.j("errors","Errors & Exceptions")
B.e3=new A.j("helpers","Helpers & Utils")
B.cW=s([B.eg,B.ec,B.dT,B.eJ,B.eE,B.eU,B.e3],t.L)
B.f3=new A.D("authentication","Auth & Security",B.cW)
B.eA=new A.j("models","Overview")
B.e1=new A.j("models-and-database","Models And Database")
B.en=new A.j("database","Database")
B.eI=new A.j("database-api","Database API")
B.eC=new A.j("orm","ORM")
B.dX=new A.j("orm-query","Query")
B.dQ=new A.j("orm-relations","Relations")
B.em=new A.j("table-sync","Table Sync")
B.eK=new A.j("seeders","Seeders")
B.ek=new A.j("cache","Caching")
B.eL=new A.j("storage","Storage")
B.d2=s([B.eA,B.e1,B.en,B.eI,B.eC,B.dX,B.dQ,B.em,B.eK,B.ek,B.eL],t.L)
B.f1=new A.D("data","Data",B.d2)
B.dV=new A.j("build-and-rendering","Build & Rendering")
B.e8=new A.j("frontend-ui","Frontend UI")
B.eF=new A.j("ui-widgets","UI Widgets & State")
B.eQ=new A.j("views","Views")
B.dW=new A.j("templates","Template Engine")
B.e9=new A.j("theme-mode","Light & Dark Mode")
B.cL=s([B.dV,B.e8,B.eF,B.eQ,B.dW,B.e9],t.L)
B.f0=new A.D("ui","Web UI",B.cL)
B.eS=new A.j("websockets","WebSockets")
B.eO=new A.j("jobs-and-workers","Jobs & Workers")
B.dS=new A.j("isolate","Isolate Tasks")
B.e4=new A.j("isolate-tasks","Isolate Details")
B.ew=new A.j("logging","Logging")
B.cX=s([B.eS,B.eO,B.dS,B.e4,B.ew],t.L)
B.fm=new A.D("background","Realtime & Workers",B.cX)
B.ef=new A.j("architecture","Architecture")
B.ey=new A.j("mail","Mail")
B.eV=new A.j("ai","AI Runtime")
B.e2=new A.j("swagger-docs","Swagger Docs")
B.er=new A.j("swagger-and-api-docs","Swagger Details")
B.eo=new A.j("deployment","Deployment")
B.cS=s([B.ef,B.ey,B.eV,B.e2,B.er,B.eo],t.L)
B.fh=new A.D("reference","Reference",B.cS)
B.cK=s([B.eY,B.fd,B.fp,B.f4,B.fb,B.f3,B.f1,B.f0,B.fm,B.fh],A.ae("F<+(b,b,A<+(b,b)>?)>"))
B.cO=s(["mail","ai","swagger-docs","swagger-and-api-docs","deployment"],t.s)
B.aP=new A.h("rgba(16, 185, 129, 0.12)")
B.c5=new A.aa(B.aP,null)
B.c8=new A.aa(B.l,30)
B.cQ=s([B.c5,B.c8],t.f)
B.aV=new A.h("rgba(14, 165, 233, 0.14)")
B.ce=new A.aa(B.aV,null)
B.ca=new A.aa(B.l,34)
B.cR=s([B.ce,B.ca],t.f)
B.b0=new A.h("rgba(56, 189, 248, 0.08)")
B.cb=new A.aa(B.b0,null)
B.cf=new A.aa(B.a2,null)
B.c6=new A.aa(B.W,null)
B.cT=s([B.cb,B.cf,B.c6],t.f)
B.cU=s(["authentication","sessions","sessions-and-cookies","security","security-and-utilities","errors","helpers"],t.s)
B.cV=s(["build-and-rendering","frontend-ui","ui-widgets","views","templates","theme-mode"],t.s)
B.f5=new A.D("flint-class","Flint Class","Core Framework")
B.f6=new A.D("request","Request","Core Framework")
B.fj=new A.D("response","Response","Core Framework")
B.eX=new A.D("router","Router","Core Framework")
B.fc=new A.D("middleware","Middleware","Core Framework")
B.fg=new A.D("model","Model","Database")
B.eZ=new A.D("query-builder","Query Builder","Database")
B.ff=new A.D("migration","Migration","Database")
B.fk=new A.D("schema","Schema","Database")
B.f9=new A.D("auth","Auth Manager","Authentication")
B.f8=new A.D("guards","Auth Guards","Authentication")
B.f2=new A.D("providers","Auth Providers","Authentication")
B.fi=new A.D("components","Components","Flint UI")
B.f_=new A.D("layout","Layout","Flint UI")
B.fa=new A.D("forms","Forms","Flint UI")
B.f7=new A.D("cache","Cache","Utilities")
B.fl=new A.D("session","Session","Utilities")
B.fn=new A.D("storage","Storage","Utilities")
B.fe=new A.D("mail","Mail","Utilities")
B.fo=new A.D("validation","Validation","Utilities")
B.ae=s([B.f5,B.f6,B.fj,B.eX,B.fc,B.fg,B.eZ,B.ff,B.fk,B.f9,B.f8,B.f2,B.fi,B.f_,B.fa,B.f7,B.fl,B.fn,B.fe,B.fo],A.ae("F<+(b,b,b)>"))
B.cZ=s([],A.ae("F<~(cR)>"))
B.af=s([],t.Y)
B.fM=s([],t.O)
B.cY=s([],A.ae("F<mv>"))
B.f=s([],A.ae("F<p?>"))
B.d1=s(["introduction","getting-started","installation","create-run","cli","project-structure","building-a-feature","common-patterns","testing"],t.s)
B.b1=new A.h("rgba(56, 189, 248, 0.16)")
B.cc=new A.aa(B.b1,null)
B.c9=new A.aa(B.l,32)
B.d3=s([B.cc,B.c9],t.f)
B.d4=s(["middleware","validation"],t.s)
B.b2=new A.h("rgba(56, 189, 248, 0.24)")
B.cd=new A.aa(B.b2,null)
B.b7=new A.h("rgba(52, 211, 153, 0.18)")
B.cg=new A.aa(B.b7,null)
B.d5=s([B.cd,B.cg],t.f)
B.d8=s(["routing","route-params","query-params","request-response","request-body","file-uploads","route-groups"],t.s)
B.b8=new A.h("rgba(52, 211, 153, 0.12)")
B.ch=new A.aa(B.b8,null)
B.c7=new A.aa(B.l,28)
B.dc=s([B.ch,B.c7],t.f)
B.dK={display:0,"max-width":1}
B.de=new A.y(B.dK,["block","100%"],t.J)
B.dG={display:0,"flex-direction":1}
B.di=new A.y(B.dG,["flex","row"],t.J)
B.dA=new A.y(B.O,[],A.ae("y<b,n>"))
B.ai=new A.y(B.O,[],A.ae("y<b,@>"))
B.dF={position:0,inset:1,display:2,width:3,height:4,padding:5,margin:6,border:7,"border-radius":8,background:9,appearance:10,cursor:11}
B.N=new A.y(B.dF,["absolute","0","block","100%","100%","0","0","0","0","rgba(2, 6, 23, 0.78)","none","pointer"],A.ae("y<b,b>"))
B.ak={"aria-label":0}
B.dD=new A.y(B.ak,["Close API navigation"],t.J)
B.dE=new A.y(B.ak,["Close guide navigation"],t.J)
B.am=new A.dk("auto")
B.dN=new A.dk("hidden")
B.P=new A.c7("absolute",2,"absolute")
B.Q=new A.c7("fixed",3,"fixed")
B.dO=new A.c7("sticky",4,"sticky")
B.dU=new A.j("/client","Flint Client SDK")
B.dY=new A.j("/ai","Flint AI Engine")
B.dZ=new A.j("/fullstack","Flint Dart (Fullstack)")
B.e0=new A.j("/fullstack/whats-new","What's New")
B.e6=new A.j("https://github.com/flint-dart/flint_dart/discussions","Discussions")
B.ea=new A.j("/fullstack/changelog","Fullstack Changelog")
B.eb=new A.j("/mcp","Flint MCP Server")
B.ee=new A.j("/examples","Examples")
B.eh=new A.j("https://github.com/flint-dart/flint_dart/issues","Issues")
B.ei=new A.j("/fullstack/guides","Guides")
B.ej=new A.j("https://github.com/flint-dart/flint_dart/pulls","Pull requests")
B.eq=new A.j("/showcase","Built with Flint")
B.es=new A.j("/blog","Blog")
B.eB=new A.j("/fullstack/api","API Reference")
B.eM=new A.j("/dart","Dart Lessons")
B.eR=new A.j("/showcase/submit","Submit a build")
B.eT=new A.j("/questions","Questions")
B.dM={flex:0,"flex-grow":1,"flex-shrink":2,"font-weight":3,"line-height":4,opacity:5,"z-index":6}
B.fq=new A.br(B.dM,7,t.V)
B.dH={svg:0,path:1,line:2,polyline:3,polygon:4,circle:5,rect:6,ellipse:7,title:8,g:9}
B.fr=new A.br(B.dH,10,t.V)
B.fs=new A.a6(1,0,0,B.l)
B.fx=new A.a2("100vh")
B.t=new A.dC(0,"neutral")
B.fO=new A.dC(1,"primary")
B.R=new A.ff("ease")
B.fz=A.ay("mo")
B.fA=A.ay("mp")
B.fB=A.ay("k_")
B.fC=A.ay("k0")
B.fD=A.ay("k1")
B.fE=A.ay("k2")
B.fF=A.ay("k3")
B.fG=A.ay("p")
B.fH=A.ay("kq")
B.fI=A.ay("kr")
B.fJ=A.ay("ks")
B.fK=A.ay("kt")})();(function staticFields(){$.fD=null
$.ao=A.m([],t.f)
$.iw=null
$.ie=null
$.id=null
$.jf=null
$.ja=null
$.jj=null
$.h9=null
$.hg=null
$.i3=null
$.fH=A.m([],A.ae("F<A<p>?>"))
$.bC=null
$.cz=null
$.cA=null
$.hW=!1
$.O=B.o
$.j6=A.eA(t.N)
$.j5=A.eA(t.N)})();(function lazyInitializers(){var s=hunkHelpers.lazyFinal
s($,"mr","jr",()=>A.hc("_$dart_dartClosure"))
s($,"mq","i9",()=>A.hc("_$dart_dartClosure_dartJSInterop"))
s($,"mL","jD",()=>A.m([new J.d1()],A.ae("F<cb>")))
s($,"mw","js",()=>A.aJ(A.fh({
toString:function(){return"$receiver$"}})))
s($,"mx","jt",()=>A.aJ(A.fh({$method$:null,
toString:function(){return"$receiver$"}})))
s($,"my","ju",()=>A.aJ(A.fh(null)))
s($,"mz","jv",()=>A.aJ(function(){var $argumentsExpr$="$arguments$"
try{null.$method$($argumentsExpr$)}catch(r){return r.message}}()))
s($,"mC","jy",()=>A.aJ(A.fh(void 0)))
s($,"mD","jz",()=>A.aJ(function(){var $argumentsExpr$="$arguments$"
try{(void 0).$method$($argumentsExpr$)}catch(r){return r.message}}()))
s($,"mB","jx",()=>A.aJ(A.iE(null)))
s($,"mA","jw",()=>A.aJ(function(){try{null.$method$}catch(r){return r.message}}()))
s($,"mF","jB",()=>A.aJ(A.iE(void 0)))
s($,"mE","jA",()=>A.aJ(function(){try{(void 0).$method$}catch(r){return r.message}}()))
s($,"mG","ia",()=>A.ku())
s($,"mK","hu",()=>A.jh(B.fG))
s($,"mI","ht",()=>new A.cO(new WeakMap(),A.ae("cO<ac<b,aO>>")))
s($,"mP","jH",()=>{var r=null
return A.a(r,B.e,r,r,r,r,r,A.a0(B.l),r,r,r,r,r,r,r,r,r,r,B.ba,r,r,r,B.p,r,r,r,r,r,r,r,r,r,r,r,600,8,r,r,r,r,r,r,B.n,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,"none",r,r,r,r,r,r,8,r,r,r,r,r,r,r,r,B.V,r,r,r,r,A.ko(A.m([A.hJ("color",120,B.R),A.hJ("background",120,B.R),A.hJ("border-color",120,B.R)],A.ae("F<ax>"))),r,r,r,r,r,r,r)})
s($,"mR","hv",()=>new A.el(new A.ds(B.B,A.eA(A.ae("~(ak)")),A.ae("ds<ak>"))))
s($,"mQ","jI",()=>{var r,q=null,p=A.a(q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,B.az,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q),o=A.a(q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,B.aH,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q),n=A.dA("bg",q),m=t.f,l=A.a(q,q,q,q,q,A.e1(A.m([A.eo(B.aa,B.cR),A.eo(B.a9,B.cQ),A.hw("#f8fafc")],m)),q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q)
m=A.a(q,q,q,q,q,A.e1(A.m([A.eo(B.aa,B.d3),A.eo(B.a9,B.dc),A.hw("#05070d")],m)),q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q)
l=A.a(q,q,q,q,q,n,q,q,q,q,q,q,q,q,q,q,q,A.dA("text",q),q,q,m,q,q,q,q,q,q,q,q,q,q,q,A.kp("font.sans",q),q,q,q,q,q,q,q,q,q,q,q,q,q,q,l,q,B.m,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q)
m=A.a(q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,A.hw("inherit"),q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,B.V,q,q,q,q,q,q,q,q,q,q,q,q)
n=t.p
r=A.ae("F<am>")
return A.iz(p,l,o,A.m([A.dw("flint-docs-rise",A.m([A.hD(A.a(q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,0,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,A.dy(22),q,q,q,q,q,q,q,q)),A.hE(A.a(q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,1,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,A.dy(0),q,q,q,q,q,q,q,q))],n)),A.dw("flint-docs-float",A.m([A.bY(0,A.a(q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,A.hI(A.m([A.dy(0),A.dx(0)],r)),q,q,q,q,q,q,q,q)),A.bY(50,A.a(q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,A.hI(A.m([A.dy(-16),A.dx("3deg")],r)),q,q,q,q,q,q,q,q)),A.bY(100,A.a(q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,A.hI(A.m([A.dy(0),A.dx(0)],r)),q,q,q,q,q,q,q,q))],n)),A.dw("flint-docs-orbit",A.m([A.hD(A.a(q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,A.dx(0),q,q,q,q,q,q,q,q)),A.hE(A.a(q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,A.dx("360deg"),q,q,q,q,q,q,q,q))],n)),A.dw("flint-docs-scan",A.m([A.hD(A.a(q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,A.iD(A.iB(-120)),q,q,q,q,q,q,q,q)),A.hE(A.a(q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,A.iD(A.iB(120)),q,q,q,q,q,q,q,q))],n)),A.dw("flint-docs-pulse",A.m([A.bY(0,A.a(q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,0.42,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q)),A.bY(50,A.a(q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,0.86,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q)),A.bY(100,A.a(q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,0.42,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q))],n))],t.O),m,"flint-docs-root",q,B.c0)})
s($,"mO","jG",()=>{var r=null,q=A.hx(16,0)
return A.a(r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,B.i,r,r,r,r,r,r,r,r,r,r,r,r,8,r,r,r,r,r,r,r,r,r,r,r,r,r,A.jX(0,r,16),r,r,1152,r,r,r,r,r,r,r,r,r,r,q,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r)})
s($,"mN","jF",()=>{var r=null,q=A.hx(16,12),p=A.aq(A.e4(52,211,153,0.4),"solid",1)
return A.a(r,r,r,r,r,A.e4(52,211,153,0.1),r,p,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,q,r,12,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r)})
s($,"mJ","jC",()=>{var r=null,q=A.hx(16,12),p=A.aq(A.e4(248,113,113,0.4),"solid",1)
return A.a(r,r,r,r,r,A.e4(248,113,113,0.1),r,p,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,q,r,12,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r)})
s($,"mH","ib",()=>{var r=null
return A.a(r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,A.dA("text",r),r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,14,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,A.jW(0),r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r)})
s($,"mM","jE",()=>{var r=null
return A.a(r,r,r,r,r,A.dA("bg",r),r,r,r,r,r,r,r,r,r,r,r,A.dA("text",r),r,r,r,r,B.d,r,r,r,B.H,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,B.fx,0,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,B.J,r,r,r,r)})})();(function nativeSupport(){!function(){var s=function(a){var m={}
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
hunkHelpers.setOrUpdateInterceptorsByTag({ArrayBuffer:A.bu,SharedArrayBuffer:A.bu,ArrayBufferView:A.c4,DataView:A.d9,Float32Array:A.da,Float64Array:A.db,Int16Array:A.dc,Int32Array:A.dd,Int8Array:A.de,Uint16Array:A.df,Uint32Array:A.dg,Uint8ClampedArray:A.c5,CanvasPixelArray:A.c5,Uint8Array:A.dh})
hunkHelpers.setOrUpdateLeafTags({ArrayBuffer:true,SharedArrayBuffer:true,ArrayBufferView:false,DataView:true,Float32Array:true,Float64Array:true,Int16Array:true,Int32Array:true,Int8Array:true,Uint16Array:true,Uint32Array:true,Uint8ClampedArray:true,CanvasPixelArray:true,Uint8Array:false})
A.bv.$nativeSuperclassTag="ArrayBufferView"
A.co.$nativeSuperclassTag="ArrayBufferView"
A.cp.$nativeSuperclassTag="ArrayBufferView"
A.c2.$nativeSuperclassTag="ArrayBufferView"
A.cq.$nativeSuperclassTag="ArrayBufferView"
A.cr.$nativeSuperclassTag="ArrayBufferView"
A.c3.$nativeSuperclassTag="ArrayBufferView"})()
Function.prototype.$1=function(a){return this(a)}
Function.prototype.$2=function(a,b){return this(a,b)}
Function.prototype.$0=function(){return this()}
Function.prototype.$3=function(a,b,c){return this(a,b,c)}
Function.prototype.$4=function(a,b,c,d){return this(a,b,c,d)}
Function.prototype.$5=function(a,b,c,d,e){return this(a,b,c,d,e)}
Function.prototype.$6=function(a,b,c,d,e,f){return this(a,b,c,d,e,f)}
Function.prototype.$1$1=function(a){return this(a)}
Function.prototype.$2$1=function(a){return this(a)}
convertAllToFastObject(w)
convertToFastObject($);(function(a){if(typeof document==="undefined"){a(null)
return}if(typeof document.currentScript!="undefined"){a(document.currentScript)
return}var s=document.scripts
function onLoad(b){for(var q=0;q<s.length;++q){s[q].removeEventListener("load",onLoad,false)}a(b.target)}for(var r=0;r<s.length;++r){s[r].addEventListener("load",onLoad,false)}})(function(a){v.currentScript=a
var s=A.md
if(typeof dartMainRunner==="function"){dartMainRunner(s,[])}else{s([])}})})()
//# sourceMappingURL=api.5f52ac3e1b73.dart.js.map
