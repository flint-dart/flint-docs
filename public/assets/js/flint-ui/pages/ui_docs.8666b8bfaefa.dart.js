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
if(a[b]!==s){A.mh(b)}a[b]=r}var q=a[b]
a[c]=function(){return q}
return q}}function makeConstList(a,b){if(b!=null)A.l(a,b)
a.$flags=7
return a}function convertToFastObject(a){function t(){}t.prototype=a
new t()
return a}function convertAllToFastObject(a){for(var s=0;s<a.length;++s){convertToFastObject(a[s])}}var y=0
function instanceTearOffGetter(a,b){var s=null
return a?function(c){if(s===null)s=A.i1(b)
return new s(c,this)}:function(){if(s===null)s=A.i1(b)
return new s(this,null)}}function staticTearOffGetter(a){var s=null
return function(){if(s===null)s=A.i1(a).prototype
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
i6(a,b,c,d){return{i:a,p:b,e:c,x:d}},
i3(a){var s,r,q,p,o,n="_$dart_js",m=a[v.dispatchPropertyName]
if(m==null)if($.i4==null){A.m4()
m=a[v.dispatchPropertyName]}if(m!=null){s=m.p
if(!1===s)return m.i
if(!0===s)return a
r=Object.getPrototypeOf(a)
if(s===r)return m.i
if(m.e===r)throw A.k(A.hN("Return interceptor for "+A.y(s(a,m))))}q=a.constructor
if(q==null)p=null
else{o=$.fF
if(o==null)o=$.fF=A.hc(n)
p=q[o]}if(p!=null)return p
p=A.ma(a)
if(p!=null)return p
if(typeof a=="function")return B.d3
s=Object.getPrototypeOf(a)
if(s==null)return B.an
if(s===Object.prototype)return B.an
if(typeof q=="function"){o=$.fF
if(o==null)o=$.fF=A.hc(n)
Object.defineProperty(q,o,{value:B.U,enumerable:false,writable:true,configurable:true})
return B.U}return B.U},
k6(a,b){if(a<0||a>4294967295)throw A.k(A.c8(a,0,4294967295,"length",null))
return J.k8(new Array(a),b)},
k7(a,b){if(a<0)throw A.k(A.cD("Length must be a non-negative integer: "+a,null))
return A.l(new Array(a),b.h("F<0>"))},
k8(a,b){var s=A.l(a,b.h("F<0>"))
s.$flags=1
return s},
io(a){if(a<256)switch(a){case 9:case 10:case 11:case 12:case 13:case 32:case 133:case 160:return!0
default:return!1}switch(a){case 5760:case 8192:case 8193:case 8194:case 8195:case 8196:case 8197:case 8198:case 8199:case 8200:case 8201:case 8202:case 8232:case 8233:case 8239:case 8287:case 12288:case 65279:return!0
default:return!1}},
k9(a,b){var s,r
for(s=a.length;b<s;){r=a.charCodeAt(b)
if(r!==32&&r!==13&&!J.io(r))break;++b}return b},
ka(a,b){var s,r,q
for(s=a.length;b>0;b=r){r=b-1
if(!(r<s))return A.G(a,r)
q=a.charCodeAt(r)
if(q!==32&&q!==13&&!J.io(q))break}return b},
ak(a){if(typeof a=="number"){if(Math.floor(a)==a)return J.bO.prototype
return J.d4.prototype}if(typeof a=="string")return J.b3.prototype
if(a==null)return J.bP.prototype
if(typeof a=="boolean")return J.d3.prototype
if(Array.isArray(a))return J.F.prototype
if(typeof a!="object"){if(typeof a=="function")return J.aP.prototype
if(typeof a=="symbol")return J.bU.prototype
if(typeof a=="bigint")return J.bS.prototype
return a}if(a instanceof A.u)return a
return J.i3(a)},
ha(a){if(typeof a=="string")return J.b3.prototype
if(a==null)return a
if(Array.isArray(a))return J.F.prototype
if(typeof a!="object"){if(typeof a=="function")return J.aP.prototype
if(typeof a=="symbol")return J.bU.prototype
if(typeof a=="bigint")return J.bS.prototype
return a}if(a instanceof A.u)return a
return J.i3(a)},
hb(a){if(a==null)return a
if(Array.isArray(a))return J.F.prototype
if(typeof a!="object"){if(typeof a=="function")return J.aP.prototype
if(typeof a=="symbol")return J.bU.prototype
if(typeof a=="bigint")return J.bS.prototype
return a}if(a instanceof A.u)return a
return J.i3(a)},
m0(a){if(typeof a=="string")return J.b3.prototype
if(a==null)return a
if(!(a instanceof A.u))return J.b8.prototype
return a},
m1(a){if(a==null)return a
if(!(a instanceof A.u))return J.b8.prototype
return a},
Y(a,b){if(a==null)return b==null
if(typeof a!="object")return b!=null&&a===b
return J.ak(a).E(a,b)},
jJ(a,b){if(typeof b==="number")if(Array.isArray(a)||typeof a=="string"||A.m7(a,a[v.dispatchPropertyName]))if(b>>>0===b&&b<a.length)return a[b]
return J.ha(a).k(a,b)},
jK(a,b){return J.m0(a).bU(a,b)},
jL(a,b){return J.hb(a).P(a,b)},
aB(a){return J.ak(a).gD(a)},
bF(a){return J.hb(a).gu(a)},
e_(a){return J.ha(a).gp(a)},
jM(a){return J.ak(a).gH(a)},
jN(a,b,c){return J.hb(a).Y(a,b,c)},
jO(a,b){return J.m1(a).a_(a,b)},
C(a){return J.ak(a).j(a)},
d1:function d1(){},
d3:function d3(){},
bP:function bP(){},
bT:function bT(){},
aQ:function aQ(){},
dm:function dm(){},
b8:function b8(){},
aP:function aP(){},
bS:function bS(){},
bU:function bU(){},
F:function F(a){this.$ti=a},
d2:function d2(){},
ev:function ev(a){this.$ti=a},
aY:function aY(a,b,c){var _=this
_.a=a
_.b=b
_.c=0
_.d=null
_.$ti=c},
bQ:function bQ(){},
bO:function bO(){},
d4:function d4(){},
b3:function b3(){}},A={hD:function hD(){},
kb(a){return new A.d7("Field '"+a+"' has been assigned during initialization.")},
aV(a,b){a=a+b&536870911
a=a+((a&524287)<<10)&536870911
return a^a>>>6},
hM(a){a=a+((a&67108863)<<3)&536870911
a^=a>>>11
return a+((a&16383)<<15)&536870911},
i0(a,b,c){return a},
i5(a){var s,r
for(s=$.aq.length,r=0;r<s;++r)if(a===$.aq[r])return!0
return!1},
eF(a,b,c,d){if(t.gw.b(a))return new A.b0(a,b,c.h("@<0>").v(d).h("b0<1,2>"))
return new A.a2(a,b,c.h("@<0>").v(d).h("a2<1,2>"))},
k4(){return new A.b6("No element")},
d7:function d7(a){this.a=a},
bI:function bI(a){this.a=a},
f4:function f4(){},
t:function t(){},
ac:function ac(){},
aG:function aG(a,b,c){var _=this
_.a=a
_.b=b
_.c=0
_.d=null
_.$ti=c},
a2:function a2(a,b,c){this.a=a
this.b=b
this.$ti=c},
b0:function b0(a,b,c){this.a=a
this.b=b
this.$ti=c},
c0:function c0(a,b,c){var _=this
_.a=null
_.b=a
_.c=b
_.$ti=c},
O:function O(a,b,c){this.a=a
this.b=b
this.$ti=c},
ae:function ae(a,b,c){this.a=a
this.b=b
this.$ti=c},
cg:function cg(a,b,c){this.a=a
this.b=b
this.$ti=c},
af:function af(){},
ce:function ce(){},
bw:function bw(){},
ij(){throw A.k(A.dG("Cannot modify unmodifiable Map"))},
jq(a){var s=A.jp(a)
if(s!=null)return s
return"minified:"+a},
m7(a,b){var s
if(b!=null){s=b.x
if(s!=null)return s}return t.aU.b(a)},
y(a){var s
if(typeof a=="string")return a
if(typeof a=="number"){if(a!==0)return""+a}else if(!0===a)return"true"
else if(!1===a)return"false"
else if(a==null)return"null"
s=J.C(a)
return s},
dn(a){var s,r=$.iw
if(r==null)r=$.iw=Symbol("identityHashCode")
s=a[r]
if(s==null){s=Math.random()*0x3fffffff|0
a[r]=s}return s},
dp(a){var s,r,q,p
if(a instanceof A.u)return A.ap(A.bi(a),null)
s=J.ak(a)
if(s===B.d2||s===B.d4||t.ak.b(a)){r=B.V(a)
if(r!=="Object"&&r!=="")return r
q=a.constructor
if(typeof q=="function"){p=q.name
if(typeof p=="string"&&p!=="Object"&&p!=="")return p}}return A.ap(A.bi(a),null)},
ix(a){var s,r,q
if(a==null||typeof a=="number"||A.hW(a))return J.C(a)
if(typeof a=="string")return JSON.stringify(a)
if(a instanceof A.aM)return a.j(0)
if(a instanceof A.aK)return a.bR(!0)
s=$.jD()
for(r=0;r<1;++r){q=s[r].dK(a)
if(q!=null)return q}return"Instance of '"+A.dp(a)+"'"},
a9(a){var s
if(a<=65535)return String.fromCharCode(a)
if(a<=1114111){s=a-65536
return String.fromCharCode((B.q.bO(s,10)|55296)>>>0,s&1023|56320)}throw A.k(A.c8(a,0,1114111,null,null))},
ke(a){var s=a.$thrownJsError
if(s==null)return null
return A.bh(s)},
iy(a,b){var s
if(a.$thrownJsError==null){s=new Error()
A.a4(a,s)
a.$thrownJsError=s
s.stack=b.j(0)}},
G(a,b){if(a==null)J.e_(a)
throw A.k(A.h8(a,b))},
h8(a,b){var s,r="index"
if(!A.j1(b))return new A.aD(!0,b,r,null)
s=A.L(J.e_(a))
if(b<0||b>=s)return A.im(b,s,a,r)
return A.kf(b,r)},
k(a){return A.a4(a,new Error())},
a4(a,b){var s
if(a==null)a=new A.aI()
b.dartException=a
s=A.mj
if("defineProperty" in Object){Object.defineProperty(b,"message",{get:s})
b.name=""}else b.toString=s
return b},
mj(){return J.C(this.dartException)},
bl(a,b){throw A.a4(a,b==null?new Error():b)},
dZ(a,b,c){var s
if(b==null)b=0
if(c==null)c=0
s=Error()
A.bl(A.l0(a,b,c),s)},
l0(a,b,c){var s,r,q,p,o,n,m,l,k
if(typeof b=="string")s=b
else{r="[]=;add;removeWhere;retainWhere;removeRange;setRange;setInt8;setInt16;setInt32;setUint8;setUint16;setUint32;setFloat32;setFloat64".split(";")
q=r.length
p=b
if(p>q){c=p/q|0
p%=q}s=r[p]}o=typeof c=="string"?c:"modify;remove from;add to".split(";")[c]
n=t.c.b(a)?"list":"ByteData"
m=a.$flags|0
l="a "
if((m&4)!==0)k="constant "
else if((m&2)!==0){k="unmodifiable "
l="an "}else k=(m&1)!==0?"fixed-length ":""
return new A.cf("'"+s+"': Cannot "+o+" "+l+k+n)},
ht(a){throw A.k(A.ah(a))},
aJ(a){var s,r,q,p,o,n
a=A.jk(a.replace(String({}),"$receiver$"))
s=a.match(/\\\$[a-zA-Z]+\\\$/g)
if(s==null)s=A.l([],t.s)
r=s.indexOf("\\$arguments\\$")
q=s.indexOf("\\$argumentsExpr\\$")
p=s.indexOf("\\$expr\\$")
o=s.indexOf("\\$method\\$")
n=s.indexOf("\\$receiver\\$")
return new A.fi(a.replace(new RegExp("\\\\\\$arguments\\\\\\$","g"),"((?:x|[^x])*)").replace(new RegExp("\\\\\\$argumentsExpr\\\\\\$","g"),"((?:x|[^x])*)").replace(new RegExp("\\\\\\$expr\\\\\\$","g"),"((?:x|[^x])*)").replace(new RegExp("\\\\\\$method\\\\\\$","g"),"((?:x|[^x])*)").replace(new RegExp("\\\\\\$receiver\\\\\\$","g"),"((?:x|[^x])*)"),r,q,p,o,n)},
fj(a){return function($expr$){var $argumentsExpr$="$arguments$"
try{$expr$.$method$($argumentsExpr$)}catch(s){return s.message}}(a)},
iE(a){return function($expr$){try{$expr$.$method$}catch(s){return s.message}}(a)},
hE(a,b){var s=b==null,r=s?null:b.method
return new A.d5(a,r,s?null:b.receiver)},
aL(a){var s
if(a==null)return new A.f_(a)
if(a instanceof A.bL){s=a.a
return A.aX(a,s==null?A.ai(s):s)}if(typeof a!=="object")return a
if("dartException" in a)return A.aX(a,a.dartException)
return A.lL(a)},
aX(a,b){if(t.C.b(b))if(b.$thrownJsError==null)b.$thrownJsError=a
return b},
lL(a){var s,r,q,p,o,n,m,l,k,j,i,h,g
if(!("message" in a))return a
s=a.message
if("number" in a&&typeof a.number=="number"){r=a.number
q=r&65535
if((B.q.bO(r,16)&8191)===10)switch(q){case 438:return A.aX(a,A.hE(A.y(s)+" (Error "+q+")",null))
case 445:case 5007:A.y(s)
return A.aX(a,new A.c5())}}if(a instanceof TypeError){p=$.js()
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
if(g!=null)return A.aX(a,A.hE(A.w(s),g))
else{g=o.R(s)
if(g!=null){g.method="call"
return A.aX(a,A.hE(A.w(s),g))}else if(n.R(s)!=null||m.R(s)!=null||l.R(s)!=null||k.R(s)!=null||j.R(s)!=null||m.R(s)!=null||i.R(s)!=null||h.R(s)!=null){A.w(s)
return A.aX(a,new A.c5())}}return A.aX(a,new A.dF(typeof s=="string"?s:""))}if(a instanceof RangeError){if(typeof s=="string"&&s.indexOf("call stack")!==-1)return new A.cd()
s=function(b){try{return String(b)}catch(f){}return null}(a)
return A.aX(a,new A.aD(!1,null,null,typeof s=="string"?s.replace(/^RangeError:\s*/,""):s))}if(typeof InternalError=="function"&&a instanceof InternalError)if(typeof s=="string"&&s==="too much recursion")return new A.cd()
return a},
bh(a){var s
if(a instanceof A.bL)return a.b
if(a==null)return new A.ct(a)
s=a.$cachedTrace
if(s!=null)return s
s=new A.ct(a)
if(typeof a==="object")a.$cachedTrace=s
return s},
jh(a){if(a==null)return J.aB(a)
if(typeof a=="object")return A.dn(a)
return J.aB(a)},
lZ(a,b){var s,r,q,p=a.length
for(s=0;s<p;s=q){r=s+1
q=r+1
b.i(0,a[s],a[r])}return b},
m_(a,b){var s,r=a.length
for(s=0;s<r;++s)b.B(0,a[s])
return b},
le(a,b,c,d,e,f){t.Z.a(a)
switch(A.L(b)){case 0:return a.$0()
case 1:return a.$1(c)
case 2:return a.$2(c,d)
case 3:return a.$3(c,d,e)
case 4:return a.$4(c,d,e,f)}throw A.k(new A.fu("Unsupported number of arguments for wrapped closure"))},
h3(a,b){var s=a.$identity
if(!!s)return s
s=A.lU(a,b)
a.$identity=s
return s},
lU(a,b){var s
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
return function(c,d,e){return function(f,g,h,i){return e(c,d,f,g,h,i)}}(a,b,A.le)},
jV(a2){var s,r,q,p,o,n,m,l,k,j,i=a2.co,h=a2.iS,g=a2.iI,f=a2.nDA,e=a2.aI,d=a2.fs,c=a2.cs,b=d[0],a=c[0],a0=i[b],a1=a2.fT
a1.toString
s=h?Object.create(new A.du().constructor.prototype):Object.create(new A.bm(null,null).constructor.prototype)
s.$initialize=s.constructor
r=h?function static_tear_off(){this.$initialize()}:function tear_off(a3,a4){this.$initialize(a3,a4)}
s.constructor=r
r.prototype=s
s.$_name=b
s.$_target=a0
q=!h
if(q)p=A.ii(b,a0,g,f)
else{s.$static_name=b
p=a0}s.$S=A.jR(a1,h,g)
s[a]=p
for(o=p,n=1;n<d.length;++n){m=d[n]
if(typeof m=="string"){l=i[m]
k=m
m=l}else k=""
j=c[n]
if(j!=null){if(q)m=A.ii(k,m,g,f)
s[j]=m}if(n===e)o=m}s.$C=o
s.$R=a2.rC
s.$D=a2.dV
return r},
jR(a,b,c){if(typeof a=="number")return a
if(typeof a=="string"){if(b)throw A.k("Cannot compute signature for static tearoff.")
return function(d,e){return function(){return e(this,d)}}(a,A.jP)}throw A.k("Error in functionType of tearoff")},
jS(a,b,c,d){var s=A.ih
switch(b?-1:a){case 0:return function(e,f){return function(){return f(this)[e]()}}(c,s)
case 1:return function(e,f){return function(g){return f(this)[e](g)}}(c,s)
case 2:return function(e,f){return function(g,h){return f(this)[e](g,h)}}(c,s)
case 3:return function(e,f){return function(g,h,i){return f(this)[e](g,h,i)}}(c,s)
case 4:return function(e,f){return function(g,h,i,j){return f(this)[e](g,h,i,j)}}(c,s)
case 5:return function(e,f){return function(g,h,i,j,k){return f(this)[e](g,h,i,j,k)}}(c,s)
default:return function(e,f){return function(){return e.apply(f(this),arguments)}}(d,s)}},
ii(a,b,c,d){if(c)return A.jU(a,b,d)
return A.jS(b.length,d,a,b)},
jT(a,b,c,d){var s=A.ih,r=A.jQ
switch(b?-1:a){case 0:throw A.k(new A.ds("Intercepted function with no arguments."))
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
if($.ie==null)$.ie=A.id("interceptor")
if($.ig==null)$.ig=A.id("receiver")
s=b.length
r=A.jT(s,c,a,b)
return r},
i1(a){return A.jV(a)},
jP(a,b){return A.cy(v.typeUniverse,A.bi(a.a),b)},
ih(a){return a.a},
jQ(a){return a.b},
id(a){var s,r,q,p=new A.bm("receiver","interceptor"),o=Object.getOwnPropertyNames(p)
o.$flags=1
s=o
for(o=s.length,r=0;r<o;++r){q=s[r]
if(p[q]===a)return q}throw A.k(A.cD("Field name "+a+" not found.",null))},
hc(a){return v.getIsolateTag(a)},
ma(a){var s,r,q,p,o,n=A.w($.jf.$1(a)),m=$.h9[n]
if(m!=null){Object.defineProperty(a,v.dispatchPropertyName,{value:m,enumerable:false,writable:true,configurable:true})
return m.i}s=$.hh[n]
if(s!=null)return s
r=v.interceptorsByTag[n]
if(r==null){q=A.at($.ja.$2(a,n))
if(q!=null){m=$.h9[q]
if(m!=null){Object.defineProperty(a,v.dispatchPropertyName,{value:m,enumerable:false,writable:true,configurable:true})
return m.i}s=$.hh[q]
if(s!=null)return s
r=v.interceptorsByTag[q]
n=q}}if(r==null)return null
s=r.prototype
p=n[0]
if(p==="!"){m=A.hl(s)
$.h9[n]=m
Object.defineProperty(a,v.dispatchPropertyName,{value:m,enumerable:false,writable:true,configurable:true})
return m.i}if(p==="~"){$.hh[n]=s
return s}if(p==="-"){o=A.hl(s)
Object.defineProperty(Object.getPrototypeOf(a),v.dispatchPropertyName,{value:o,enumerable:false,writable:true,configurable:true})
return o.i}if(p==="+")return A.ji(a,s)
if(p==="*")throw A.k(A.hN(n))
if(v.leafTags[n]===true){o=A.hl(s)
Object.defineProperty(Object.getPrototypeOf(a),v.dispatchPropertyName,{value:o,enumerable:false,writable:true,configurable:true})
return o.i}else return A.ji(a,s)},
ji(a,b){var s=Object.getPrototypeOf(a)
Object.defineProperty(s,v.dispatchPropertyName,{value:J.i6(b,s,null,null),enumerable:false,writable:true,configurable:true})
return b},
hl(a){return J.i6(a,!1,null,!!a.$ian)},
mc(a,b,c){var s=b.prototype
if(v.leafTags[a]===true)return A.hl(s)
else return J.i6(s,c,null,null)},
m4(){if(!0===$.i4)return
$.i4=!0
A.m5()},
m5(){var s,r,q,p,o,n,m,l
$.h9=Object.create(null)
$.hh=Object.create(null)
A.m3()
s=v.interceptorsByTag
r=Object.getOwnPropertyNames(s)
if(typeof window!="undefined"){window
q=function(){}
for(p=0;p<r.length;++p){o=r[p]
n=$.jj.$1(o)
if(n!=null){m=A.mc(o,s[o],n)
if(m!=null){Object.defineProperty(n,v.dispatchPropertyName,{value:m,enumerable:false,writable:true,configurable:true})
q.prototype=n}}}}for(p=0;p<r.length;++p){o=r[p]
if(/^[A-Za-z_]/.test(o)){l=s[o]
s["!"+o]=l
s["~"+o]=l
s["-"+o]=l
s["+"+o]=l
s["*"+o]=l}}},
m3(){var s,r,q,p,o,n,m=B.aA()
m=A.bC(B.aB,A.bC(B.aC,A.bC(B.W,A.bC(B.W,A.bC(B.aD,A.bC(B.aE,A.bC(B.aF(B.V),m)))))))
if(typeof dartNativeDispatchHooksTransformer!="undefined"){s=dartNativeDispatchHooksTransformer
if(typeof s=="function")s=[s]
if(Array.isArray(s))for(r=0;r<s.length;++r){q=s[r]
if(typeof q=="function")m=q(m)||m}}p=m.getTag
o=m.getUnknownTag
n=m.prototypeForTag
$.jf=new A.he(p)
$.ja=new A.hf(o)
$.jj=new A.hg(n)},
bC(a,b){return a(b)||b},
lX(a,b){var s=b.length,r=v.rttc[""+s+";"+a]
if(r==null)return null
if(s===0)return r
if(s===r.length)return r.apply(null,b)
return r(b)},
ip(a,b,c,d,e,f){var s=b?"m":"",r=c?"":"i",q=d?"u":"",p=e?"s":"",o=function(g,h){try{return new RegExp(g,h)}catch(n){return n}}(a,s+r+q+p+f)
if(o instanceof RegExp)return o
throw A.k(A.il("Illegal RegExp pattern ("+String(o)+")",a))},
je(a){if(a.indexOf("$",0)>=0)return a.replace(/\$/g,"$$$$")
return a},
jk(a){if(/[[\]{}()*+?.\\^$|]/.test(a))return a.replace(/[[\]{}()*+?.\\^$|]/g,"\\$&")
return a},
cB(a,b,c){var s
if(typeof b=="string")return A.mf(a,b,c)
if(b instanceof A.bR){s=b.gbC()
s.lastIndex=0
return a.replace(s,A.je(c))}return A.me(a,b,c)},
me(a,b,c){var s,r,q,p
for(s=J.jK(b,a),s=s.gu(s),r=0,q="";s.m();){p=s.gt()
q=q+a.substring(r,p.gbj())+c
r=p.gb7()}s=q+a.substring(r)
return s.charCodeAt(0)==0?s:s},
mf(a,b,c){var s,r,q
if(b===""){if(a==="")return c
s=a.length
for(r=c,q=0;q<s;++q)r=r+a[q]+c
return r.charCodeAt(0)==0?r:r}if(a.indexOf(b,0)<0)return a
if(a.length<500||c.indexOf("$",0)>=0)return a.split(b).join(c)
return a.replace(new RegExp(A.jk(b),"g"),A.je(c))},
j:function j(a,b){this.a=a
this.b=b},
E:function E(a,b,c){this.a=a
this.b=b
this.c=c},
bJ:function bJ(){},
e8:function e8(a,b,c){this.a=a
this.b=b
this.c=c},
p:function p(a,b,c){this.a=a
this.b=b
this.$ti=c},
cl:function cl(a,b){this.a=a
this.$ti=b},
bb:function bb(a,b,c){var _=this
_.a=a
_.b=b
_.c=0
_.d=null
_.$ti=c},
bK:function bK(){},
bo:function bo(a,b,c){this.a=a
this.b=b
this.$ti=c},
ca:function ca(){},
fi:function fi(a,b,c,d,e,f){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f},
c5:function c5(){},
d5:function d5(a,b,c){this.a=a
this.b=b
this.c=c},
dF:function dF(a){this.a=a},
f_:function f_(a){this.a=a},
bL:function bL(a,b){this.a=a
this.b=b},
ct:function ct(a){this.a=a
this.b=null},
aM:function aM(){},
cI:function cI(){},
cJ:function cJ(){},
dA:function dA(){},
du:function du(){},
bm:function bm(a,b){this.a=a
this.b=b},
ds:function ds(a){this.a=a},
aE:function aE(a){var _=this
_.a=0
_.f=_.e=_.d=_.c=_.b=null
_.r=0
_.$ti=a},
ew:function ew(a){this.a=a},
eA:function eA(a,b){var _=this
_.a=a
_.b=b
_.d=_.c=null},
b4:function b4(a,b){this.a=a
this.$ti=b},
bZ:function bZ(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=null
_.$ti=d},
eB:function eB(a,b){this.a=a
this.$ti=b},
b5:function b5(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=null
_.$ti=d},
J:function J(a,b){this.a=a
this.$ti=b},
bY:function bY(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=null
_.$ti=d},
he:function he(a){this.a=a},
hf:function hf(a){this.a=a},
hg:function hg(a){this.a=a},
aK:function aK(){},
bx:function bx(){},
by:function by(){},
bR:function bR(a,b){var _=this
_.a=a
_.b=b
_.e=_.d=_.c=null},
cn:function cn(a){this.b=a},
dJ:function dJ(a,b,c){this.a=a
this.b=b
this.c=c},
dK:function dK(a,b,c){var _=this
_.a=a
_.b=b
_.c=c
_.d=null},
dw:function dw(a,b){this.a=a
this.c=b},
dU:function dU(a,b,c){this.a=a
this.b=b
this.c=c},
dV:function dV(a,b,c){var _=this
_.a=a
_.b=b
_.c=c
_.d=null},
be(a,b,c){if(a>>>0!==a||a>=c)throw A.k(A.h8(b,a))},
br:function br(){},
c3:function c3(){},
da:function da(){},
bs:function bs(){},
c1:function c1(){},
c2:function c2(){},
db:function db(){},
dc:function dc(){},
dd:function dd(){},
de:function de(){},
df:function df(){},
dg:function dg(){},
dh:function dh(){},
c4:function c4(){},
di:function di(){},
co:function co(){},
cp:function cp(){},
cq:function cq(){},
cr:function cr(){},
hI(a,b){var s=b.c
return s==null?b.c=A.cw(a,"av",[b.x]):s},
iA(a){var s=a.w
if(s===6||s===7)return A.iA(a.x)
return s===11||s===12},
kj(a){return a.as},
aj(a){return A.fN(v.typeUniverse,a,!1)},
bf(a1,a2,a3,a4){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0=a2.w
switch(a0){case 5:case 1:case 2:case 3:case 4:return a2
case 6:s=a2.x
r=A.bf(a1,s,a3,a4)
if(r===s)return a2
return A.iO(a1,r,!0)
case 7:s=a2.x
r=A.bf(a1,s,a3,a4)
if(r===s)return a2
return A.iN(a1,r,!0)
case 8:q=a2.y
p=A.bB(a1,q,a3,a4)
if(p===q)return a2
return A.cw(a1,a2.x,p)
case 9:o=a2.x
n=A.bf(a1,o,a3,a4)
m=a2.y
l=A.bB(a1,m,a3,a4)
if(n===o&&l===m)return a2
return A.hR(a1,n,l)
case 10:k=a2.x
j=a2.y
i=A.bB(a1,j,a3,a4)
if(i===j)return a2
return A.iP(a1,k,i)
case 11:h=a2.x
g=A.bf(a1,h,a3,a4)
f=a2.y
e=A.lG(a1,f,a3,a4)
if(g===h&&e===f)return a2
return A.iM(a1,g,e)
case 12:d=a2.y
a4+=d.length
c=A.bB(a1,d,a3,a4)
o=a2.x
n=A.bf(a1,o,a3,a4)
if(c===d&&n===o)return a2
return A.hS(a1,n,c,!0)
case 13:b=a2.x
if(b<a4)return a2
a=a3[b-a4]
if(a==null)return a2
return a
default:throw A.k(A.cG("Attempted to substitute unexpected RTI kind "+a0))}},
bB(a,b,c,d){var s,r,q,p,o=b.length,n=A.fO(o)
for(s=!1,r=0;r<o;++r){q=b[r]
p=A.bf(a,q,c,d)
if(p!==q)s=!0
n[r]=p}return s?n:b},
lH(a,b,c,d){var s,r,q,p,o,n,m=b.length,l=A.fO(m)
for(s=!1,r=0;r<m;r+=3){q=b[r]
p=b[r+1]
o=b[r+2]
n=A.bf(a,o,c,d)
if(n!==o)s=!0
l.splice(r,3,q,p,n)}return s?l:b},
lG(a,b,c,d){var s,r=b.a,q=A.bB(a,r,c,d),p=b.b,o=A.bB(a,p,c,d),n=b.c,m=A.lH(a,n,c,d)
if(q===r&&o===p&&m===n)return b
s=new A.dP()
s.a=q
s.b=o
s.c=m
return s},
l(a,b){a[v.arrayRti]=b
return a},
jd(a){var s=a.$S
if(s!=null){if(typeof s=="number")return A.m2(s)
return a.$S()}return null},
m6(a,b){var s
if(A.iA(b))if(a instanceof A.aM){s=A.jd(a)
if(s!=null)return s}return A.bi(a)},
bi(a){if(a instanceof A.u)return A.v(a)
if(Array.isArray(a))return A.a3(a)
return A.hV(J.ak(a))},
a3(a){var s=a[v.arrayRti],r=t.b
if(s==null)return r
if(s.constructor!==r.constructor)return r
return s},
v(a){var s=a.$ti
return s!=null?s:A.hV(a)},
hV(a){var s=a.constructor,r=s.$ccache
if(r!=null)return r
return A.lb(a,s)},
lb(a,b){var s=a instanceof A.aM?Object.getPrototypeOf(Object.getPrototypeOf(a)).constructor:b,r=A.kP(v.typeUniverse,s.name)
b.$ccache=r
return r},
m2(a){var s,r=v.types,q=r[a]
if(typeof q=="string"){s=A.fN(v.typeUniverse,q,!1)
r[a]=s
return s}return q},
bD(a){return A.bg(A.v(a))},
hZ(a){var s
if(a instanceof A.aK)return A.lY(a.$r,a.aR())
s=a instanceof A.aM?A.jd(a):null
if(s!=null)return s
if(t.dm.b(a))return J.jM(a).a
if(Array.isArray(a))return A.a3(a)
return A.bi(a)},
bg(a){var s=a.r
return s==null?a.r=new A.fM(a):s},
lY(a,b){var s,r,q=b,p=q.length
if(p===0)return t.bQ
if(0>=p)return A.G(q,0)
s=A.cy(v.typeUniverse,A.hZ(q[0]),"@<0>")
for(r=1;r<p;++r){if(!(r<q.length))return A.G(q,r)
s=A.iR(v.typeUniverse,s,A.hZ(q[r]))}return A.cy(v.typeUniverse,s,a)},
aA(a){return A.bg(A.fN(v.typeUniverse,a,!1))},
la(a){var s=this
s.b=A.lD(s)
return s.b(a)},
lD(a){var s,r,q,p,o
if(a===t.K)return A.lk
if(A.bj(a))return A.lo
s=a.w
if(s===6)return A.l5
if(s===1)return A.j3
if(s===7)return A.lf
r=A.lC(a)
if(r!=null)return r
if(s===8){q=a.x
if(a.y.every(A.bj)){a.f="$i"+q
if(q==="z")return A.li
if(a===t.m)return A.lh
return A.ln}}else if(s===10){p=A.lX(a.x,a.y)
o=p==null?A.j3:p
return o==null?A.ai(o):o}return A.l3},
lC(a){if(a.w===8){if(a===t.S)return A.j1
if(a===t.i||a===t.o)return A.lj
if(a===t.N)return A.lm
if(a===t.y)return A.hW}return null},
l9(a){var s=this,r=A.l2
if(A.bj(s))r=A.kX
else if(s===t.K)r=A.ai
else if(A.bE(s)){r=A.l4
if(s===t.h6)r=A.hT
else if(s===t.dk)r=A.at
else if(s===t.u)r=A.kS
else if(s===t.cg)r=A.iU
else if(s===t.cD)r=A.kU
else if(s===t.an)r=A.T}else if(s===t.S)r=A.L
else if(s===t.N)r=A.w
else if(s===t.y)r=A.dX
else if(s===t.o)r=A.kV
else if(s===t.i)r=A.kT
else if(s===t.m)r=A.d
s.a=r
return s.a(a)},
l3(a){var s=this
if(a==null)return A.bE(s)
return A.m8(v.typeUniverse,A.m6(a,s),s)},
l5(a){if(a==null)return!0
return this.x.b(a)},
ln(a){var s,r=this
if(a==null)return A.bE(r)
s=r.f
if(a instanceof A.u)return!!a[s]
return!!J.ak(a)[s]},
li(a){var s,r=this
if(a==null)return A.bE(r)
if(typeof a!="object")return!1
if(Array.isArray(a))return!0
s=r.f
if(a instanceof A.u)return!!a[s]
return!!J.ak(a)[s]},
lh(a){var s=this
if(a==null)return!1
if(typeof a=="object"){if(a instanceof A.u)return!!a[s.f]
return!0}if(typeof a=="function")return!0
return!1},
j2(a){if(typeof a=="object"){if(a instanceof A.u)return t.m.b(a)
return!0}if(typeof a=="function")return!0
return!1},
l2(a){var s=this
if(a==null){if(A.bE(s))return a}else if(s.b(a))return a
throw A.a4(A.iY(a,s),new Error())},
l4(a){var s=this
if(a==null||s.b(a))return a
throw A.a4(A.iY(a,s),new Error())},
iY(a,b){return new A.cu("TypeError: "+A.iH(a,A.ap(b,null)))},
iH(a,b){return A.cN(a)+": type '"+A.ap(A.hZ(a),null)+"' is not a subtype of type '"+b+"'"},
as(a,b){return new A.cu("TypeError: "+A.iH(a,b))},
lf(a){var s=this
return s.x.b(a)||A.hI(v.typeUniverse,s).b(a)},
lk(a){return a!=null},
ai(a){if(a!=null)return a
throw A.a4(A.as(a,"Object"),new Error())},
lo(a){return!0},
kX(a){return a},
j3(a){return!1},
hW(a){return!0===a||!1===a},
dX(a){if(!0===a)return!0
if(!1===a)return!1
throw A.a4(A.as(a,"bool"),new Error())},
kS(a){if(!0===a)return!0
if(!1===a)return!1
if(a==null)return a
throw A.a4(A.as(a,"bool?"),new Error())},
kT(a){if(typeof a=="number")return a
throw A.a4(A.as(a,"double"),new Error())},
kU(a){if(typeof a=="number")return a
if(a==null)return a
throw A.a4(A.as(a,"double?"),new Error())},
j1(a){return typeof a=="number"&&Math.floor(a)===a},
L(a){if(typeof a=="number"&&Math.floor(a)===a)return a
throw A.a4(A.as(a,"int"),new Error())},
hT(a){if(typeof a=="number"&&Math.floor(a)===a)return a
if(a==null)return a
throw A.a4(A.as(a,"int?"),new Error())},
lj(a){return typeof a=="number"},
kV(a){if(typeof a=="number")return a
throw A.a4(A.as(a,"num"),new Error())},
iU(a){if(typeof a=="number")return a
if(a==null)return a
throw A.a4(A.as(a,"num?"),new Error())},
lm(a){return typeof a=="string"},
w(a){if(typeof a=="string")return a
throw A.a4(A.as(a,"String"),new Error())},
at(a){if(typeof a=="string")return a
if(a==null)return a
throw A.a4(A.as(a,"String?"),new Error())},
d(a){if(A.j2(a))return a
throw A.a4(A.as(a,"JSObject"),new Error())},
T(a){if(a==null)return a
if(A.j2(a))return a
throw A.a4(A.as(a,"JSObject?"),new Error())},
j7(a,b){var s,r,q
for(s="",r="",q=0;q<a.length;++q,r=", ")s+=r+A.ap(a[q],b)
return s},
lt(a,b){var s,r,q,p,o,n,m=a.x,l=a.y
if(""===m)return"("+A.j7(l,b)+")"
s=l.length
r=m.split(",")
q=r.length-s
for(p="(",o="",n=0;n<s;++n,o=", "){p+=o
if(q===0)p+="{"
p+=A.ap(l[n],b)
if(q>=0)p+=" "+r[q];++q}return p+"})"},
iZ(a3,a4,a5){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1=", ",a2=null
if(a5!=null){s=a5.length
if(a4==null)a4=A.l([],t.s)
else a2=a4.length
r=a4.length
for(q=s;q>0;--q)B.b.B(a4,"T"+(r+q))
for(p=t.X,o="<",n="",q=0;q<s;++q,n=a1){m=a4.length
l=m-1-q
if(!(l>=0))return A.G(a4,l)
o=o+n+a4[l]
k=a5[q]
j=k.w
if(!(j===2||j===3||j===4||j===5||k===p))o+=" extends "+A.ap(k,a4)}o+=">"}else o=""
p=a3.x
i=a3.y
h=i.a
g=h.length
f=i.b
e=f.length
d=i.c
c=d.length
b=A.ap(p,a4)
for(a="",a0="",q=0;q<g;++q,a0=a1)a+=a0+A.ap(h[q],a4)
if(e>0){a+=a0+"["
for(a0="",q=0;q<e;++q,a0=a1)a+=a0+A.ap(f[q],a4)
a+="]"}if(c>0){a+=a0+"{"
for(a0="",q=0;q<c;q+=3,a0=a1){a+=a0
if(d[q+1])a+="required "
a+=A.ap(d[q+2],a4)+" "+d[q]}a+="}"}if(a2!=null){a4.toString
a4.length=a2}return o+"("+a+") => "+b},
ap(a,b){var s,r,q,p,o,n,m,l=a.w
if(l===5)return"erased"
if(l===2)return"dynamic"
if(l===3)return"void"
if(l===1)return"Never"
if(l===4)return"any"
if(l===6){s=a.x
r=A.ap(s,b)
q=s.w
return(q===11||q===12?"("+r+")":r)+"?"}if(l===7)return"FutureOr<"+A.ap(a.x,b)+">"
if(l===8){p=A.lK(a.x)
o=a.y
return o.length>0?p+("<"+A.j7(o,b)+">"):p}if(l===10)return A.lt(a,b)
if(l===11)return A.iZ(a,b,null)
if(l===12)return A.iZ(a.x,b,a.y)
if(l===13){n=a.x
m=b.length
n=m-1-n
if(!(n>=0&&n<m))return A.G(b,n)
return b[n]}return"?"},
lK(a){var s=A.jp(a)
if(s!=null)return s
return"minified:"+a},
kQ(a,b){var s=a.tR[b]
while(typeof s=="string")s=a.tR[s]
return s},
kP(a,b){var s,r,q,p,o,n=a.eT,m=n[b]
if(m==null)return A.fN(a,b,!1)
else if(typeof m=="number"){s=m
r=A.cx(a,5,"#")
q=A.fO(s)
for(p=0;p<s;++p)q[p]=r
o=A.cw(a,b,q)
n[b]=o
return o}else return m},
kO(a,b){return A.iS(a.tR,b)},
kN(a,b){return A.iS(a.eT,b)},
fN(a,b,c){var s,r=a.eC,q=r.get(b)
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
q=A.hR(a,b,c.w===9?c.y:[c])
p.set(s,q)
return q},
iQ(a,b,c,d){return A.kF(A.kz(a,b,c,d))},
aW(a,b){b.a=A.l9
b.b=A.la
return b},
cx(a,b,c){var s,r,q=a.eC.get(c)
if(q!=null)return q
s=new A.ay(null,null)
s.w=b
s.as=c
r=A.aW(a,s)
a.eC.set(c,r)
return r},
iO(a,b,c){var s,r=b.as+"?",q=a.eC.get(r)
if(q!=null)return q
s=A.kL(a,b,r,c)
a.eC.set(r,s)
return s},
kL(a,b,c,d){var s,r,q
if(d){s=b.w
r=!0
if(!A.bj(b))if(!(b===t.a||b===t.T))if(s!==6)r=s===7&&A.bE(b.x)
if(r)return b
else if(s===1)return t.a}q=new A.ay(null,null)
q.w=6
q.x=b
q.as=c
return A.aW(a,q)},
iN(a,b,c){var s,r=b.as+"/",q=a.eC.get(r)
if(q!=null)return q
s=A.kJ(a,b,r,c)
a.eC.set(r,s)
return s},
kJ(a,b,c,d){var s,r
if(d){s=b.w
if(A.bj(b)||b===t.K)return b
else if(s===1)return A.cw(a,"av",[b])
else if(b===t.a||b===t.T)return t.eH}r=new A.ay(null,null)
r.w=7
r.x=b
r.as=c
return A.aW(a,r)},
kM(a,b){var s,r,q=""+b+"^",p=a.eC.get(q)
if(p!=null)return p
s=new A.ay(null,null)
s.w=13
s.x=b
s.as=q
r=A.aW(a,s)
a.eC.set(q,r)
return r},
cv(a){var s,r,q,p=a.length
for(s="",r="",q=0;q<p;++q,r=",")s+=r+a[q].as
return s},
kI(a){var s,r,q,p,o,n=a.length
for(s="",r="",q=0;q<n;q+=3,r=","){p=a[q]
o=a[q+1]?"!":":"
s+=r+p+o+a[q+2].as}return s},
cw(a,b,c){var s,r,q,p=b
if(c.length>0)p+="<"+A.cv(c)+">"
s=a.eC.get(p)
if(s!=null)return s
r=new A.ay(null,null)
r.w=8
r.x=b
r.y=c
if(c.length>0)r.c=c[0]
r.as=p
q=A.aW(a,r)
a.eC.set(p,q)
return q},
hR(a,b,c){var s,r,q,p,o,n
if(b.w===9){s=b.x
r=b.y.concat(c)}else{r=c
s=b}q=s.as+(";<"+A.cv(r)+">")
p=a.eC.get(q)
if(p!=null)return p
o=new A.ay(null,null)
o.w=9
o.x=s
o.y=r
o.as=q
n=A.aW(a,o)
a.eC.set(q,n)
return n},
iP(a,b,c){var s,r,q="+"+(b+"("+A.cv(c)+")"),p=a.eC.get(q)
if(p!=null)return p
s=new A.ay(null,null)
s.w=10
s.x=b
s.y=c
s.as=q
r=A.aW(a,s)
a.eC.set(q,r)
return r},
iM(a,b,c){var s,r,q,p,o,n=b.as,m=c.a,l=m.length,k=c.b,j=k.length,i=c.c,h=i.length,g="("+A.cv(m)
if(j>0){s=l>0?",":""
g+=s+"["+A.cv(k)+"]"}if(h>0){s=l>0?",":""
g+=s+"{"+A.kI(i)+"}"}r=n+(g+")")
q=a.eC.get(r)
if(q!=null)return q
p=new A.ay(null,null)
p.w=11
p.x=b
p.y=c
p.as=r
o=A.aW(a,p)
a.eC.set(r,o)
return o},
hS(a,b,c,d){var s,r=b.as+("<"+A.cv(c)+">"),q=a.eC.get(r)
if(q!=null)return q
s=A.kK(a,b,c,r,d)
a.eC.set(r,s)
return s},
kK(a,b,c,d,e){var s,r,q,p,o,n,m,l
if(e){s=c.length
r=A.fO(s)
for(q=0,p=0;p<s;++p){o=c[p]
if(o.w===1){r[p]=o;++q}}if(q>0){n=A.bf(a,b,r,0)
m=A.bB(a,c,r,0)
return A.hS(a,n,m,c!==m)}}l=new A.ay(null,null)
l.w=12
l.x=b
l.y=c
l.as=d
return A.aW(a,l)},
kz(a,b,c,d){return{u:a,e:b,r:c,s:[],p:0,n:d}},
kF(a){var s,r,q,p,o,n,m,l=a.r,k=a.s
for(s=l.length,r=0;r<s;){q=l.charCodeAt(r)
if(q>=48&&q<=57)r=A.kB(r+1,q,l,k)
else if((((q|32)>>>0)-97&65535)<26||q===95||q===36||q===124)r=A.iJ(a,r,l,k,!1)
else if(q===46)r=A.iJ(a,r,l,k,!0)
else{++r
switch(q){case 44:break
case 58:k.push(!1)
break
case 33:k.push(!0)
break
case 59:k.push(A.bd(a.u,a.e,k.pop()))
break
case 94:k.push(A.kM(a.u,k.pop()))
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
case 62:A.kD(a,k)
break
case 38:A.kC(a,k)
break
case 63:p=a.u
k.push(A.iO(p,A.bd(p,a.e,k.pop()),a.n))
break
case 47:p=a.u
k.push(A.iN(p,A.bd(p,a.e,k.pop()),a.n))
break
case 40:k.push(-3)
k.push(a.p)
a.p=k.length
break
case 41:A.kA(a,k)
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
A.kG(a.u,a.e,o)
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
return A.bd(a.u,a.e,m)},
kB(a,b,c,d){var s,r,q=b-48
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
n=A.kQ(s,o.x)[p]
if(n==null)A.bl('No "'+p+'" in "'+A.kj(o)+'"')
d.push(A.cy(s,o,n))}else d.push(p)
return m},
kD(a,b){var s,r=a.u,q=A.iI(a,b),p=b.pop()
if(typeof p=="string")b.push(A.cw(r,p,q))
else{s=A.bd(r,a.e,p)
switch(s.w){case 11:b.push(A.hS(r,s,q,a.n))
break
default:b.push(A.hR(r,s,q))
break}}},
kA(a,b){var s,r,q,p=a.u,o=b.pop(),n=null,m=null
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
r=A.bd(p,a.e,o)
q=new A.dP()
q.a=s
q.b=n
q.c=m
b.push(A.iM(p,r,q))
return
case-4:b.push(A.iP(p,b.pop(),s))
return
default:throw A.k(A.cG("Unexpected state under `()`: "+A.y(o)))}},
kC(a,b){var s=b.pop()
if(0===s){b.push(A.cx(a.u,1,"0&"))
return}if(1===s){b.push(A.cx(a.u,4,"1&"))
return}throw A.k(A.cG("Unexpected extended operation "+A.y(s)))},
iI(a,b){var s=b.splice(a.p)
A.iK(a.u,a.e,s)
a.p=b.pop()
return s},
bd(a,b,c){if(typeof c=="string")return A.cw(a,c,a.sEA)
else if(typeof c=="number"){b.toString
return A.kE(a,b,c)}else return c},
iK(a,b,c){var s,r=c.length
for(s=0;s<r;++s)c[s]=A.bd(a,b,c[s])},
kG(a,b,c){var s,r=c.length
for(s=2;s<r;s+=3)c[s]=A.bd(a,b,c[s])},
kE(a,b,c){var s,r,q=b.w
if(q===9){if(c===0)return b.x
s=b.y
r=s.length
if(c<=r)return s[c-1]
c-=r
b=b.x
q=b.w}else if(c===0)return b
if(q!==8)throw A.k(A.cG("Indexed base must be an interface type"))
s=b.y
if(c<=s.length)return s[c-1]
throw A.k(A.cG("Bad index "+c+" for "+b.j(0)))},
m8(a,b,c){var s,r=b.d
if(r==null)r=b.d=new Map()
s=r.get(c)
if(s==null){s=A.Z(a,b,null,c,null)
r.set(c,s)}return s},
Z(a,b,c,d,e){var s,r,q,p,o,n,m,l,k,j,i
if(b===d)return!0
if(A.bj(d))return!0
s=b.w
if(s===4)return!0
if(A.bj(b))return!1
if(b.w===1)return!0
r=s===13
if(r)if(A.Z(a,c[b.x],c,d,e))return!0
q=d.w
p=t.a
if(b===p||b===t.T){if(q===7)return A.Z(a,b,c,d.x,e)
return d===p||d===t.T||q===6}if(d===t.K){if(s===7)return A.Z(a,b.x,c,d,e)
return s!==6}if(s===7){if(!A.Z(a,b.x,c,d,e))return!1
return A.Z(a,A.hI(a,b),c,d,e)}if(s===6)return A.Z(a,p,c,d,e)&&A.Z(a,b.x,c,d,e)
if(q===7){if(A.Z(a,b,c,d.x,e))return!0
return A.Z(a,b,c,A.hI(a,d),e)}if(q===6)return A.Z(a,b,c,p,e)||A.Z(a,b,c,d.x,e)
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
if(!A.Z(a,j,c,i,e)||!A.Z(a,i,e,j,c))return!1}return A.j0(a,b.x,c,d.x,e)}if(q===11){if(b===t.g)return!0
if(p)return!1
return A.j0(a,b,c,d,e)}if(s===8){if(q!==8)return!1
return A.lg(a,b,c,d,e)}if(o&&q===10)return A.ll(a,b,c,d,e)
return!1},
j0(a3,a4,a5,a6,a7){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2
if(!A.Z(a3,a4.x,a5,a6.x,a7))return!1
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
if(!A.Z(a3,p[h],a7,g,a5))return!1}for(h=0;h<m;++h){g=l[h]
if(!A.Z(a3,p[o+h],a7,g,a5))return!1}for(h=0;h<i;++h){g=l[m+h]
if(!A.Z(a3,k[h],a7,g,a5))return!1}f=s.c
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
if(!A.Z(a3,e[a+2],a7,g,a5))return!1
break}}while(b<d){if(f[b+1])return!1
b+=3}return!0},
lg(a,b,c,d,e){var s,r,q,p,o,n=b.x,m=d.x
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
for(s=0;s<r;++s)if(!A.Z(a,b[s],d,e[s],f))return!1
return!0},
ll(a,b,c,d,e){var s,r=b.y,q=d.y,p=r.length
if(p!==q.length)return!1
if(b.x!==d.x)return!1
for(s=0;s<p;++s)if(!A.Z(a,r[s],c,q[s],e))return!1
return!0},
bE(a){var s=a.w,r=!0
if(!(a===t.a||a===t.T))if(!A.bj(a))if(s!==6)r=s===7&&A.bE(a.x)
return r},
bj(a){var s=a.w
return s===2||s===3||s===4||s===5||a===t.X},
iS(a,b){var s,r,q=Object.keys(b),p=q.length
for(s=0;s<p;++s){r=q[s]
a[r]=b[r]}},
fO(a){return a>0?new Array(a):v.typeUniverse.sEA},
ay:function ay(a,b){var _=this
_.a=a
_.b=b
_.r=_.f=_.d=_.c=null
_.w=0
_.as=_.Q=_.z=_.y=_.x=null},
dP:function dP(){this.c=this.b=this.a=null},
fM:function fM(a){this.a=a},
dO:function dO(){},
cu:function cu(a){this.a=a},
kt(){var s,r,q
if(self.scheduleImmediate!=null)return A.lO()
if(self.MutationObserver!=null&&self.document!=null){s={}
r=self.document.createElement("div")
q=self.document.createElement("span")
s.a=null
new self.MutationObserver(A.h3(new A.fo(s),1)).observe(r,{childList:true})
return new A.fn(s,r,q)}else if(self.setImmediate!=null)return A.lP()
return A.lQ()},
ku(a){self.scheduleImmediate(A.h3(new A.fp(t.M.a(a)),0))},
kv(a){self.setImmediate(A.h3(new A.fq(t.M.a(a)),0))},
kw(a){t.M.a(a)
A.kH(0,a)},
kH(a,b){var s=new A.fK()
s.co(a,b)
return s},
j4(a){return new A.dL(new A.V($.P,a.h("V<0>")),a.h("dL<0>"))},
iX(a,b){a.$2(0,null)
b.b=!0
return b.a},
hU(a,b){A.kY(a,b)},
iW(a,b){b.b2(a)},
iV(a,b){b.b4(A.aL(a),A.bh(a))},
kY(a,b){var s,r,q=new A.fQ(b),p=new A.fR(b)
if(a instanceof A.V)a.bQ(q,p,t.z)
else{s=t.z
if(a instanceof A.V)a.cd(q,p,s)
else{r=new A.V($.P,t._)
r.a=8
r.c=a
r.bQ(q,p,s)}}},
j9(a){var s=function(b,c){return function(d,e){while(true){try{b(d,e)
break}catch(q){e=q
d=c}}}}(a,1),r=$.P
return r.bI(r,t.as.a(new A.h2(s)),t.H,t.S,t.z)},
iL(a,b,c){return 0},
e1(a){var s
if(t.C.b(a)){s=a.ga2()
if(s!=null)return s}return B.G},
lc(a,b){var s=$.P
if(s===B.o)return null
s.cI(s,a,b)
return null},
ld(a,b){if($.P!==B.o)A.lc(a,b)
if(b==null)if(t.C.b(a)){b=a.ga2()
if(b==null){A.iy(a,B.G)
b=B.G}}else b=B.G
else if(t.C.b(a))A.iy(a,b)
return new A.ar(a,b)},
hP(a,b,c){var s,r,q,p,o,n={},m=n.a=a
for(s=t._;r=m.a,(r&4)!==0;m=a){a=s.a(m.c)
n.a=a}if(m===b){s=A.kk()
b.aJ(new A.ar(new A.aD(!0,m,null,"Cannot complete a future with itself"),s))
return}q=b.a&1
s=m.a=r|q
if((s&24)===0){p=t.F.a(b.c)
b.a=b.a&1|4
b.c=m
m.bG(p)
return}if(!c)if(b.c==null)m=(s&16)===0||q!==0
else m=!1
else m=!0
if(m){p=b.a6()
b.af(n.a)
A.ba(b,p)
return}b.a^=2
o=b.b
o.a7(o,new A.fy(n,b))},
ba(a,b){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e={},d=e.a=a
for(s=t.n,r=t.F;;){q={}
p=d.a
o=(p&16)===0
n=!o
if(b==null){if(n&&(p&1)===0){m=s.a(d.c)
d=d.b
d.aS(d,m.a,m.b)}return}q.a=b
l=b.a
for(d=b;l!=null;d=l,l=k){d.a=null
A.ba(e.a,d)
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
if((d&15)===8)new A.fC(q,e,n).$0()
else if(o){if((d&1)!==0)new A.fB(q,j).$0()}else if((d&2)!==0)new A.fA(e,q).$0()
if(h!=null)$.P=h
d=q.c
if(d instanceof A.V){p=q.a.$ti
p=p.h("av<2>").b(d)||!p.y[1].b(d)}else p=!1
if(p){g=q.a.b
if((d.a&24)!==0){f=r.a(g.c)
g.c=null
b=g.ai(f)
g.a=d.a&30|g.a&1
g.c=d.c
e.a=d
continue}else A.hP(d,g,!0)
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
lu(a,b){var s=t.Q
if(s.b(a))return b.bI(b,s.a(a),t.z,t.K,t.j)
s=t.v
if(s.b(a))return b.aZ(b,s.a(a),t.z,t.K)
throw A.k(A.cE(a,"onError",u.c))},
lq(){var s,r
for(s=$.bA;s!=null;s=$.bA){$.cA=null
r=s.b
$.bA=r
if(r==null)$.cz=null
s.a.$0()}},
lF(){$.hX=!0
try{A.lq()}finally{$.cA=null
$.hX=!1
if($.bA!=null)$.ib().$1(A.jb())}},
j8(a){var s=new A.dM(a),r=$.cz
if(r==null){$.bA=$.cz=s
if(!$.hX)$.ib().$1(A.jb())}else $.cz=r.b=s},
lx(a){var s,r,q,p=$.bA
if(p==null){A.j8(a)
$.cA=$.cz
return}s=new A.dM(a)
r=$.cA
if(r==null){s.b=p
$.bA=$.cA=s}else{q=r.b
s.b=q
$.cA=r.b=s
if(q==null)$.cz=s}},
hp(a){var s=$.P
if(B.o===s){A.hY(B.o,a)
return}A.hY(s,s.bJ(s,a,t.H))
return},
ms(a,b){A.i0(a,"stream",t.K)
return new A.dT(b.h("dT<0>"))},
lv(a,b){A.lx(new A.fX(a,b))},
hY(a,b){if(B.o!==a)b=a.dc(b,t.H)
A.j8(b)},
fo:function fo(a){this.a=a},
fn:function fn(a,b,c){this.a=a
this.b=b
this.c=c},
fp:function fp(a){this.a=a},
fq:function fq(a){this.a=a},
fK:function fK(){},
fL:function fL(a,b){this.a=a
this.b=b},
dL:function dL(a,b){this.a=a
this.b=!1
this.$ti=b},
fQ:function fQ(a){this.a=a},
fR:function fR(a){this.a=a},
h2:function h2(a){this.a=a},
ab:function ab(a,b){var _=this
_.a=a
_.e=_.d=_.c=_.b=null
_.$ti=b},
bz:function bz(a,b){this.a=a
this.$ti=b},
ar:function ar(a,b){this.a=a
this.b=b},
dN:function dN(){},
ch:function ch(a,b){this.a=a
this.$ti=b},
b9:function b9(a,b,c,d,e){var _=this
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
fv:function fv(a,b){this.a=a
this.b=b},
fz:function fz(a,b){this.a=a
this.b=b},
fy:function fy(a,b){this.a=a
this.b=b},
fx:function fx(a,b){this.a=a
this.b=b},
fw:function fw(a,b){this.a=a
this.b=b},
fC:function fC(a,b,c){this.a=a
this.b=b
this.c=c},
fD:function fD(a,b){this.a=a
this.b=b},
fE:function fE(a){this.a=a},
fB:function fB(a,b){this.a=a
this.b=b},
fA:function fA(a,b){this.a=a
this.b=b},
dM:function dM(a){this.a=a
this.b=null},
dv:function dv(){},
f9:function f9(a,b){this.a=a
this.b=b},
fa:function fa(a,b){this.a=a
this.b=b},
dT:function dT(a){this.$ti=a},
fk:function fk(){},
fl:function fl(a,b,c){this.a=a
this.b=b
this.c=c},
fm:function fm(a,b,c){this.a=a
this.b=b
this.c=c},
fX:function fX(a,b){this.a=a
this.b=b},
kc(a,b){return new A.aE(a.h("@<0>").v(b).h("aE<1,2>"))},
aF(a,b,c){return b.h("@<0>").v(c).h("ir<1,2>").a(A.lZ(a,new A.aE(b.h("@<0>").v(c).h("aE<1,2>"))))},
a5(a,b){return new A.aE(a.h("@<0>").v(b).h("aE<1,2>"))},
eC(a){return new A.bc(a.h("bc<0>"))},
kd(a,b){return b.h("is<0>").a(A.m_(a,new A.bc(b.h("bc<0>"))))},
hQ(){var s=Object.create(null)
s["<non-identifier-key>"]=s
delete s["<non-identifier-key>"]
return s},
aR(a,b,c){var s=A.kc(b,c)
s.G(0,a)
return s},
hH(a){var s,r
if(A.i5(a))return"{...}"
s=new A.bu("")
try{r={}
B.b.B($.aq,a)
s.a+="{"
r.a=!0
a.T(0,new A.eE(r,s))
s.a+="}"}finally{if(0>=$.aq.length)return A.G($.aq,-1)
$.aq.pop()}r=s.a
return r.charCodeAt(0)==0?r:r},
bc:function bc(a){var _=this
_.a=0
_.f=_.e=_.d=_.c=_.b=null
_.r=0
_.$ti=a},
dS:function dS(a){this.a=a
this.c=this.b=null},
cm:function cm(a,b,c){var _=this
_.a=a
_.b=b
_.d=_.c=null
_.$ti=c},
B:function B(){},
R:function R(){},
eD:function eD(a){this.a=a},
eE:function eE(a,b){this.a=a
this.b=b},
aS:function aS(){},
cs:function cs(){},
ls(a,b){var s,r,q,p=null
try{p=JSON.parse(a)}catch(r){s=A.aL(r)
q=A.il(String(s),null)
throw A.k(q)}q=A.fS(p)
return q},
fS(a){var s
if(a==null)return null
if(typeof a!="object")return a
if(!Array.isArray(a))return new A.dQ(a,Object.create(null))
for(s=0;s<a.length;++s)a[s]=A.fS(a[s])
return a},
iq(a,b,c){return new A.bV(a,b)},
l_(a){return a.dU()},
kx(a,b){return new A.fG(a,[],A.lV())},
ky(a,b,c){var s,r=new A.bu(""),q=A.kx(r,b)
q.aG(a)
s=r.a
return s.charCodeAt(0)==0?s:s},
dQ:function dQ(a,b){this.a=a
this.b=b
this.c=null},
dR:function dR(a){this.a=a},
cK:function cK(){},
cM:function cM(){},
bV:function bV(a,b){this.a=a
this.b=b},
d6:function d6(a,b){this.a=a
this.b=b},
ex:function ex(){},
ez:function ez(a){this.b=a},
ey:function ey(a){this.a=a},
fH:function fH(){},
fI:function fI(a,b){this.a=a
this.b=b},
fG:function fG(a,b,c){this.c=a
this.a=b
this.b=c},
hA(a){},
jY(a,b){a=A.a4(a,new Error())
if(a==null)a=A.ai(a)
a.stack=b.j(0)
throw a},
it(a,b,c,d){var s,r=c?J.k7(a,d):J.k6(a,d)
if(a!==0&&b!=null)for(s=0;s<r.length;++s)r[s]=b
return r},
iu(a,b,c){var s,r=A.l([],c.h("F<0>"))
for(s=J.bF(a);s.m();)B.b.B(r,c.a(s.gt()))
if(b)return r
r.$flags=1
return r},
c_(a,b){var s,r=A.l([],b.h("F<0>"))
for(s=a.gu(a);s.m();)B.b.B(r,s.gt())
return r},
dq(a,b,c){return new A.bR(a,A.ip(a,!1,b,!1,c,""))},
iC(a,b,c){var s=J.bF(b)
if(!s.m())return a
if(c.length===0){do a+=A.y(s.gt())
while(s.m())}else{a+=A.y(s.gt())
while(s.m())a=a+c+A.y(s.gt())}return a},
kk(){return A.bh(new Error())},
cN(a){if(typeof a=="number"||A.hW(a)||a==null)return J.C(a)
if(typeof a=="string")return JSON.stringify(a)
return A.ix(a)},
jZ(a,b){A.i0(a,"error",t.K)
A.i0(b,"stackTrace",t.j)
A.jY(a,b)},
cG(a){return new A.cF(a)},
cD(a,b){return new A.aD(!1,null,b,a)},
cE(a,b,c){return new A.aD(!0,a,b,c)},
kf(a,b){return new A.c7(null,null,!0,a,b,"Value not in range")},
c8(a,b,c,d,e){return new A.c7(b,c,!0,a,d,"Invalid value")},
kh(a,b,c){if(0>a||a>c)throw A.k(A.c8(a,0,c,"start",null))
if(b!=null){if(a>b||b>c)throw A.k(A.c8(b,a,c,"end",null))
return b}return c},
kg(a,b){if(a<0)throw A.k(A.c8(a,0,null,b,null))
return a},
im(a,b,c,d){return new A.d0(b,!0,a,d,"Index out of range")},
dG(a){return new A.cf(a)},
hN(a){return new A.dE(a)},
aU(a){return new A.b6(a)},
ah(a){return new A.cL(a)},
il(a,b){return new A.ep(a,b)},
k5(a,b,c){var s,r
if(A.i5(a)){if(b==="("&&c===")")return"(...)"
return b+"..."+c}s=A.l([],t.s)
B.b.B($.aq,a)
try{A.lp(a,s)}finally{if(0>=$.aq.length)return A.G($.aq,-1)
$.aq.pop()}r=A.iC(b,t.V.a(s),", ")+c
return r.charCodeAt(0)==0?r:r},
hC(a,b,c){var s,r
if(A.i5(a))return b+"..."+c
s=new A.bu(b)
B.b.B($.aq,a)
try{r=s
r.a=A.iC(r.a,a,", ")}finally{if(0>=$.aq.length)return A.G($.aq,-1)
$.aq.pop()}s.a+=c
r=s.a
return r.charCodeAt(0)==0?r:r},
lp(a,b){var s,r,q,p,o,n,m,l=a.gu(a),k=0,j=0
for(;;){if(!(k<80||j<3))break
if(!l.m())return
s=A.y(l.gt())
B.b.B(b,s)
k+=s.length+2;++j}if(!l.m()){if(j<=5)return
if(0>=b.length)return A.G(b,-1)
r=b.pop()
if(0>=b.length)return A.G(b,-1)
q=b.pop()}else{p=l.gt();++j
if(!l.m()){if(j<=4){B.b.B(b,A.y(p))
return}r=A.y(p)
if(0>=b.length)return A.G(b,-1)
q=b.pop()
k+=r.length+2}else{o=l.gt();++j
for(;l.m();p=o,o=n){n=l.gt();++j
if(j>100){for(;;){if(!(k>75&&j>3))break
if(0>=b.length)return A.G(b,-1)
k-=b.pop().length+2;--j}B.b.B(b,"...")
return}}q=A.y(p)
r=A.y(o)
k+=r.length+q.length+4}}if(j>b.length+2){k+=5
m="..."}else m=null
for(;;){if(!(k>80&&b.length>3))break
if(0>=b.length)return A.G(b,-1)
k-=b.pop().length+2
if(m==null){k+=5
m="..."}}if(m!=null)B.b.B(b,m)
B.b.B(b,q)
B.b.B(b,r)},
iv(a,b,c,d){var s
if(B.K===c){s=B.q.gD(a)
b=J.aB(b)
return A.hM(A.aV(A.aV($.hv(),s),b))}if(B.K===d){s=B.q.gD(a)
b=J.aB(b)
c=J.aB(c)
return A.hM(A.aV(A.aV(A.aV($.hv(),s),b),c))}s=B.q.gD(a)
b=J.aB(b)
c=J.aB(c)
d=J.aB(d)
d=A.hM(A.aV(A.aV(A.aV(A.aV($.hv(),s),b),c),d))
return d},
fr:function fr(){},
M:function M(){},
cF:function cF(a){this.a=a},
aI:function aI(){},
aD:function aD(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
c7:function c7(a,b,c,d,e,f){var _=this
_.e=a
_.f=b
_.a=c
_.b=d
_.c=e
_.d=f},
d0:function d0(a,b,c,d,e){var _=this
_.f=a
_.a=b
_.b=c
_.c=d
_.d=e},
cf:function cf(a){this.a=a},
dE:function dE(a){this.a=a},
b6:function b6(a){this.a=a},
cL:function cL(a){this.a=a},
dk:function dk(){},
cd:function cd(){},
fu:function fu(a){this.a=a},
ep:function ep(a,b){this.a=a
this.b=b},
h:function h(){},
A:function A(a,b,c){this.a=a
this.b=b
this.$ti=c},
a8:function a8(){},
u:function u(){},
dW:function dW(){},
bu:function bu(a){this.a=a},
cO:function cO(a,b){this.a=a
this.$ti=b},
e2:function e2(){},
iG(a){var s,r,q,p,o,n=null,m=A.T(A.d(v.G.document).activeElement)
if(m==null||!A.dX(a.contains(m)))return n
s=A.w(m.tagName).toLowerCase()
if(s==="input"){r=A.w(m.value)
q=A.w(m.id).length===0?n:A.w(m.id)
p=A.w(m.name).length===0?n:A.w(m.name)
o=A.w(m.type).length===0?n:A.w(m.type)
return new A.dI("input",r,q,p,o,A.iF(a,m),A.hT(m.selectionStart),A.hT(m.selectionEnd))}if(s==="textarea"){r=A.w(m.value)
q=A.w(m.id).length===0?n:A.w(m.id)
p=A.w(m.name).length===0?n:A.w(m.name)
return new A.dI("textarea",r,q,p,n,A.iF(a,m),A.L(m.selectionStart),A.L(m.selectionEnd))}return n},
iF(a,b){var s,r,q,p,o,n=A.l([],t.dC),m=n.$flags|0,l=b
for(;;){s=l!==a
if(!s)break
r=A.T(l.parentNode)
if(r==null)return null
q=A.d(r.childNodes)
o=0
for(;;){if(!(o<A.L(q.length))){p=-1
break}if(A.T(q.item(o))===l){p=o
break}++o}if(p===-1)return null
m&1&&A.dZ(n,"insert",2)
n.splice(0,0,p)
l=r}if(s)return null
return n},
ec:function ec(a,b,c){var _=this
_.a=a
_.c=_.b=null
_.d=b
_.e=c
_.r=_.f=!1},
em:function em(a){this.a=a},
eg:function eg(a,b){this.a=a
this.b=b},
el:function el(a,b){this.a=a
this.b=b},
ei:function ei(a){this.a=a},
ej:function ej(a){this.a=a},
ed:function ed(a,b){this.a=a
this.b=b},
ek:function ek(a,b){this.a=a
this.b=b},
ee:function ee(){},
ef:function ef(){},
eh:function eh(a,b){this.a=a
this.b=b},
ci:function ci(a,b,c){var _=this
_.a=a
_.b=b
_.c=null
_.d=c
_.f=_.e=!1},
dI:function dI(a,b,c,d,e,f,g,h){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f
_.r=g
_.w=h},
U:function U(){},
S:function S(){},
m(a,b,c,d,e){var s,r,q,p,o,n,m,l="className",k=null,j="style",i=a.k(0,l),h=i==null?k:J.C(i),g=a.k(0,j)
i=c==null
s=i?k:c.S()
if(s==null)s=B.a
A:{if(t.G.b(g)){r=g
break A}if(typeof g=="string"){r=A.aF(["_cssText",g],t.N,t.X)
break A}r=B.a
break A}q=A.jg(d,B.a,s,e,r)
r=t.N
s=t.X
p=A.aR(a,r,s)
p.a_(0,j)
if(i)o=k
else o=c.aa!=null||c.ab!=null||c.ac!=null||c.ad!=null||c.a9!=null||c.az!=null||c.aA!=null||c.aB!=null||c.aC!=null||c.aD!=null
if(o===!0){c.toString
n="flint-s-"+B.q.dI(A.lE(A.lz(c)),36)}else n=k
m=A.m9(A.l([h,b,n],t.d4))
s=A.aR(p,r,s)
if(m.length!==0)s.i(0,l,m)
if(n!=null){c.toString
s.i(0,"_flintStyleCss",A.ly(n,c))}if(q.a!==0){if(typeof g=="string"){i=i?k:c.S()
i=new A.ae(A.l([A.hq(A.jg(d,B.a,i==null?B.a:i,e,B.a)),g],t.s),t.h.a(new A.hm()),t.B).C(0,"; ")}else i=q
s.i(0,j,i)}return s},
jg(a,b,c,d,e){var s,r,q,p,o,n,m=A.a5(t.N,t.X)
for(s=[a,b,c,d,e],r=s.length,q=0;q<r;++q)for(p=s[q].gJ(),p=p.gu(p);p.m();){o=p.gt()
n=o.b
if(n!=null&&o.a!=="_cssText")m.i(0,o.a,n)}return m},
o(a,b){var s,r,q=[]
if(a!=null)q.push(a)
B.b.G(q,b)
s=A.a3(q)
r=s.h("O<1,x>")
q=A.c_(new A.O(q,s.h("x(1)").a(A.i2()),r),r.h("ac.E"))
q.$flags=1
return q},
mi(a){var s
if(a instanceof A.x)return a
if(a instanceof A.U)return new A.b1(a)
if(t.V.b(a))return new A.b2(J.jN(a,A.i2(),t.w).ce(0,!1))
s=a==null?null:J.C(a)
return new A.aN(s==null?"":s)},
m9(a){var s=A.a3(a)
return new A.a2(new A.ae(a,s.h("Q(1)").a(new A.hi()),s.h("ae<1>")),s.h("c(1)").a(new A.hj()),s.h("a2<1,c>")).C(0," ")},
hq(a){var s=A.v(a).h("J<1,2>")
return new A.a2(new A.ae(new A.J(a,s),s.h("Q(h.E)").a(new A.hr()),s.h("ae<h.E>")),s.h("c(h.E)").a(new A.hs()),s.h("a2<h.E,c>")).C(0,"; ")},
ly(a,b){var s,r,q,p,o,n=A.l([],t.s)
for(s=b.gbk(),s=new A.J(s,A.v(s).h("J<1,2>")).gu(0),r="."+a;s.m();){q=s.d
p=A.i_(q.b.S())
if(p.length===0)continue
B.b.B(n,r+q.a+" { "+p+"; }")}for(s=b.gcc(),s=new A.J(s,A.v(s).h("J<1,2>")).gu(0);s.m();){q=s.d
p=A.i_(q.b.S())
if(p.length===0)continue
o=q.a.c
B.b.B(n,'[data-theme="'+o+'"] .'+a+", ."+a+'[data-theme="'+o+'"] { '+p+"; }")}for(s=b.gbV(),s=new A.J(s,A.v(s).h("J<1,2>")).gu(0);s.m();){q=s.d
p=A.i_(q.b.S())
if(p.length===0)continue
B.b.B(n,"@media (min-width: "+q.a.c+"px) { ."+a+" { "+p+"; } }")}return B.b.C(n,"\n")},
lz(a){var s,r=a.gbk(),q=A.v(r).h("J<1,2>"),p=t.N
r=A.c_(A.eF(new A.J(r,q),q.h("c(h.E)").a(new A.fY()),q.h("h.E"),p),p)
q=a.gcc()
s=A.v(q).h("J<1,2>")
B.b.G(r,A.eF(new A.J(q,s),s.h("c(h.E)").a(new A.fZ()),s.h("h.E"),p))
s=a.gbV()
q=A.v(s).h("J<1,2>")
B.b.G(r,A.eF(new A.J(s,q),q.h("c(h.E)").a(new A.h_()),q.h("h.E"),p))
return B.b.C(r,"|")},
i_(a){var s=A.v(a).h("J<1,2>")
return new A.a2(new A.ae(new A.J(a,s),s.h("Q(h.E)").a(new A.h0()),s.h("ae<h.E>")),s.h("c(h.E)").a(new A.h1()),s.h("a2<h.E,c>")).C(0,"; ")},
lE(a){var s,r,q,p
for(s=new A.bI(a),r=t.E,s=new A.aG(s,s.gp(0),r.h("aG<B.E>")),r=r.h("B.E"),q=2166136261;s.m();){p=s.d
q=((q^(p==null?r.a(p):p))>>>0)*16777619>>>0}return q},
hm:function hm(){},
hi:function hi(){},
hj:function hj(){},
hr:function hr(){},
hs:function hs(){},
fY:function fY(){},
fZ:function fZ(){},
h_:function h_(){},
h0:function h0(){},
h1:function h1(){},
x:function x(){},
aN:function aN(a){this.a=a},
b2:function b2(a){this.a=a},
al:function al(a,b,c){this.a=a
this.b=b
this.c=c},
b1:function b1(a){this.a=a},
ik(a){var s,r,q=a.k(0,"component")
q=q==null?null:J.C(q)
if(q==null)q=""
s=A.kW(a.k(0,"props"))
r=a.k(0,"url")
if(r!=null)J.C(r)
r=a.k(0,"version")
if(r!=null)J.C(r)
return new A.bM(q,s)},
lW(a,b,a0){var s,r,q,p,o,n,m,l,k,j,i,h,g,f=null,e="from",d="to",c={}
c.a=s
c.a=null
r=v.G
q=A.T(A.d(r.document).querySelector(a))
if(q==null)throw A.k(A.aU('No element found for selector "'+a+'".'))
p=A.at(q.getAttribute("data-flint-flavor"))
if(p==null){p=A.T(A.d(r.document).querySelector('meta[name="flint-flavor"]'))
p=p==null?f:A.at(p.getAttribute("content"))
o=p}else o=p
if(o==null)o=""
if(o.length!==0)B.c.I(o.toLowerCase())
n=A.l8(a0,f,f)
p=n!=null
if(p&&A.at(q.getAttribute("data-theme"))==null)q.setAttribute("data-theme",n.c)
if(p){p=$.hw()
p.b=B.F
p.c="flint.theme.mode"
p.d=q
m=p.a
l=p.d7()
if(l==null)l=p.d8()
if(l==null)l=n
m.a=m.$ti.c.a(l)
m.ca()
p.bq(m.a)}p=t.q
A.i7(A.iz(f,f,f,A.l([new A.aH("flint-spin",A.l([new A.a1(e,A.a(f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,new A.ao("rotate("+A.i(0,!1)+")"),f,f,f,f,f,f,f,f)),new A.a1(d,A.a(f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,new A.ao("rotate("+A.i("360deg",!1)+")"),f,f,f,f,f,f,f,f))],p)),new A.aH("flint-fade-in",A.l([new A.a1(e,B.bg),new A.a1(d,B.bu)],p)),new A.aH("flint-slide-up",A.l([new A.a1(e,B.bt),new A.a1(d,B.a4)],p)),new A.aH("flint-slide-down",A.l([new A.a1(e,B.bI),new A.a1(d,B.a4)],p)),new A.aH("flint-scale-in",A.l([new A.a1(e,B.bE),new A.a1(d,B.bm)],p))],t.O),f,"flint-animations",f,f))
k=A.kR(f,f,f)
if(k!=null)A.i7(k)
A.i7(a0)
for(j=0;!1;++j)A.md(B.dt[j])
i=A.at(q.getAttribute("data-flint-page"))
if(i==null||B.c.I(i).length===0)A.bl(A.aU("Missing data-flint-page payload on Flint app root."))
h=B.E.b6(i,f)
if(!t.P.b(h))A.bl(A.aU("Invalid Flint page payload."))
g=A.ik(h)
p=t.N
c.b=0
p=new A.h7(c,q,B.du,b,f,f,new A.ec(q,A.a5(p,t.k),A.eC(p)))
m=new A.h6(c,a,q,p)
p.$2(g,0)
A.d(r.window).addEventListener("flint:navigate",A.fV(new A.h4(m)))
A.d(r.window).addEventListener("popstate",A.fV(new A.h5(m)))},
kR(a,b,c){return null},
l8(a,b,c){var s=a.c
s=s==null?null:s.c
return s},
kW(a){if(t.P.b(a))return a
if(t.I.b(a))return a.bd(0,new A.fP(),t.N,t.z)
return B.ai},
l1(a){var s,r=v.G,q=A.w(A.d(A.d(r.window).location).pathname),p=A.w(A.d(A.d(r.window).location).search),o=A.d(new r.XMLHttpRequest())
r=new A.V($.P,t.bJ)
s=new A.ch(r,t.cp)
o.open("GET",q+p,!0)
o.setRequestHeader("Accept","text/html")
p=t.bX
q=t.m
A.hO(o,"load",p.a(new A.fT(o,s,a)),!1,q)
A.hO(o,"error",p.a(new A.fU(s)),!1,q)
o.send()
return r},
lJ(a){var s,r,q,p=A.dq("<title[^>]*>(.*?)</title>",!1,!0).dw(a)
if(p==null)return null
s=p.b
if(1>=s.length)return A.G(s,1)
r=s[1]
if(r==null)r=""
q=A.d(A.d(v.G.document).createElement("textarea"))
q.innerHTML=r
s=A.at(q.textContent)
return B.c.I(s==null?r:s)},
bM:function bM(a,b){this.a=a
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
fP:function fP(){},
fT:function fT(a,b,c){this.a=a
this.b=b
this.c=c},
fU:function fU(a){this.a=a},
ck:function ck(a,b){this.a=a
this.b=b},
dt:function dt(a,b,c){this.a=a
this.b=b
this.$ti=c},
f8:function f8(a,b){this.a=a
this.b=b},
bt:function bt(a,b,c,d){var _=this
_.y=a
_.z=b
_.e=_.d=_.as=_.Q=null
_.f=!1
_.a=c
_.b=null
_.c=!1
_.$ti=d},
f7:function f7(a){this.a=a},
f6:function f6(){},
bG:function bG(){},
e5:function e5(){},
d9:function d9(){},
dH:function dH(){},
hx(a){return new A.e(a)},
e6(a,b,c,d){return new A.e("rgba("+a+", "+b+", "+c+", "+A.y(d)+")")},
a(a,b,c,d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,s,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7,c8,c9,d0,d1,d2,d3,d4,d5,d6,d7,d8,d9,e0,e1,e2,e3,e4,e5,e6,e7,e8,e9,f0,f1,f2,f3,f4,f5,f6,f7,f8,f9,g0,g1,g2,g3,g4,g5,g6,g7){return new A.n(e4,d0,g3,c0,d6,d3,d5,d2,a3,b6,b,c4,c3,a5,a7,b0,a8,a9,a6,b8,b9,e5,f8,e8,o,c5,g7,e0,e2,e3,p,e9,f0,d,d7,f9,e,d1,b3,b4,b5,c9,c6,r,f4,f7,f5,f6,g2,g5,e1,s,e7,f,e6,l,h,n,m,i,k,j,d9,f2,d8,b7,g,g1,g0,c,g4,c1,b1,b2,a,a2,q,f1,a4,c2,c8,a1,f3,d4,c7,g6,a0)},
lB(a){return null},
lr(a){return null},
hB(a,b){var s=A.a3(b)
return new A.cV("linear-gradient("+a+"deg, "+new A.O(b,s.h("c(1)").a(A.jl()),s.h("O<1,c>")).C(0,", ")+")")},
eq(a,b){var s=A.i(a,!1),r=A.a3(b)
return new A.cV("radial-gradient("+("circle at "+s)+", "+new A.O(b,r.h("c(1)").a(A.jl()),r.h("O<1,c>")).C(0,", ")+")")},
cH(a){var s
if(a.length===0)throw A.k(A.cE(a,"layers","Must not be empty."))
s=A.a3(a)
return new A.e3(new A.O(a,s.h("c(1)").a(A.mg()),s.h("O<1,c>")).C(0,", "))},
l7(a){A.ai(a)
if(a instanceof A.a0)return a.n()
return A.i(a,!1)},
l6(a){var s
if(typeof a=="number"){B.q.ci(a,1)
s=B.q.dH(a)
return""+s+"%"}return A.i(a,!1)},
ko(a,b){return new A.b(a,b)},
dB(a,b){return new A.b("color."+a,b)},
hF(a){return new A.a1("from",a)},
hG(a){return new A.a1("to",a)},
bX(a,b){return new A.a1(a,b)},
dx(a,b){return new A.aH(a,b)},
iz(a,b,c,d,e,f,g,h){return new A.f1(f,g,h,c,b,a,e,d)},
i8(a){var s=A.v(a).h("J<1,2>")
return new A.a2(new A.ae(new A.J(a,s),s.h("Q(h.E)").a(new A.hn()),s.h("ae<h.E>")),s.h("c(h.E)").a(new A.ho()),s.h("a2<h.E,c>")).C(0,"; ")},
lA(a,b){if((b==null?null:B.c.I(J.C(b)).toLowerCase())!=="none")return""
return B.b.C(A.l([a+"::-webkit-scrollbar { width: 0; height: 0; display: none; }",a+"::-webkit-scrollbar-track { background: transparent; }",a+"::-webkit-scrollbar-thumb { background: transparent; }"],t.s),"\n")},
jX(a,b,c){return new A.r(c,null,a,b)},
jW(a){return new A.r(a,a,a,a)},
hy(a,b){return new A.r(b,a,b,a)},
iB(a){return new A.X(""+a+"%")},
fW(a,b){if(a instanceof A.bN)return a.a
return A.i(a,b)},
a7(a,b,c){return new A.au(c,a,b)},
a_(a){return new A.au(1,a,"solid")},
dz(a){return new A.ao("translate3d("+A.i(0,!1)+", "+A.i(a,!1)+", "+A.i(0,!1)+")")},
iD(a){return new A.ao("translateX("+A.i(a,!1)+")")},
dy(a){return new A.ao("rotate("+A.i(a,!1)+")")},
hK(a){var s
if(a.length===0)throw A.k(A.cE(a,"transforms","Must not be empty."))
s=A.a3(a)
return new A.ao(new A.O(a,s.h("c(1)").a(new A.fe()),s.h("O<1,c>")).C(0," "))},
hL(a,b,c){return new A.az(a+" "+b+"ms "+c.a)},
kn(a){var s
if(a.length===0)throw A.k(A.cE(a,"transitions","Must not be empty."))
s=A.a3(a)
return new A.az(new A.O(a,s.h("c(1)").a(new A.ff()),s.h("O<1,c>")).C(0,", "))},
i(a,b){A.dX(b)
if(a==null)return""
if(a instanceof A.b)return a.n()
if(a instanceof A.X)return a.a
if(a instanceof A.au)return a.n()
if(a instanceof A.a6)return a.n()
if(typeof a=="number")return b?B.ae.j(a):A.y(a)+"px"
return J.C(a)},
lM(a){var s,r,q,p=A.a5(t.N,t.X)
for(s=new A.J(a,A.v(a).h("J<1,2>")).gu(0);s.m();){r=s.d
q=r.b
if(q!=null&&!J.Y(q,""))p.i(0,r.a,q)}return p},
lw(a){var s,r=B.c.I(a),q=A.dq("[^a-zA-Z0-9_-]+",!0,!1)
r=A.cB(r,q,"-")
q=A.dq("^-+|-+$",!0,!1)
s=A.cB(r,q,"")
return s.length===0?"style":s},
e:function e(a){this.a=a},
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
_.bW=c8
_.bX=c9
_.bY=d0
_.bZ=d1
_.ao=d2
_.c_=d3
_.ap=d4
_.aq=d5
_.dl=d6
_.ar=d7
_.b9=d8
_.dm=d9
_.ba=e0
_.dn=e1
_.c0=e2
_.bb=e3
_.au=e4
_.av=e5
_.dq=e6
_.c1=e7
_.c2=e8
_.aw=e9
_.c3=f0
_.c4=f1
_.a9=f2
_.az=f3
_.aA=f4
_.aB=f5
_.dr=f6
_.ds=f7
_.dt=f8
_.du=f9
_.dv=g0
_.aC=g1
_.aD=g2
_.aa=g3
_.ab=g4
_.ac=g5
_.ad=g6
_.aE=g7},
cV:function cV(a){this.a=a},
e3:function e3(a){this.a=a},
cW:function cW(a){this.a=a},
a0:function a0(a,b){this.a=a
this.b=b},
aC:function aC(a,b,c){this.c=a
this.a=b
this.b=c},
dC:function dC(a){this.a=a},
am:function am(a,b,c){this.c=a
this.a=b
this.b=c},
b:function b(a,b){this.a=a
this.b=b},
cS:function cS(a,b,c,d){var _=this
_.b=a
_.c=b
_.d=c
_.e=d},
eo:function eo(a,b,c){this.a=a
this.b=b
this.c=c},
a1:function a1(a,b){this.a=a
this.b=b},
aH:function aH(a,b){this.a=a
this.b=b},
fc:function fc(){},
fd:function fd(){},
f1:function f1(a,b,c,d,e,f,g,h){var _=this
_.a=a
_.b=b
_.c=c
_.e=d
_.f=e
_.r=f
_.w=g
_.y=h},
f2:function f2(){},
hn:function hn(){},
ho:function ho(){},
r:function r(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
ea:function ea(a){this.a=a},
X:function X(a){this.a=a},
bN:function bN(a){this.a=a},
cX:function cX(a){this.a=a},
au:function au(a,b,c){this.a=a
this.b=b
this.c=c},
a6:function a6(a,b,c,d){var _=this
_.b=a
_.c=b
_.d=c
_.e=d},
ao:function ao(a){this.a=a},
fe:function fe(){},
fb:function fb(a){this.a=a},
cT:function cT(a){this.a=a},
e4:function e4(){},
f3:function f3(){},
e9:function e9(a){this.a=a},
dl:function dl(a){this.a=a},
fg:function fg(){},
eb:function eb(){},
fh:function fh(a){this.a=a},
az:function az(a){this.a=a},
ff:function ff(){},
hJ:function hJ(a){this.a=a},
b_:function b_(a,b,c){this.c=a
this.a=b
this.b=c},
cQ:function cQ(a,b,c){this.c=a
this.a=b
this.b=c},
e0:function e0(a,b){this.a=a
this.b=b},
bW:function bW(a,b,c){this.c=a
this.a=b
this.b=c},
c6:function c6(a,b,c){this.c=a
this.a=b
this.b=c},
aZ(a,b,c,d,e,f,g){var s=A.aR(e,t.N,t.X),r=e.k(0,"type")
s.i(0,"type",r==null?"button":r)
s.i(0,"onClick",d)
s=A.m(s,null,A.lR(!1,!1,B.bd,f,g).Z(c),B.a,B.a)
r=A.l([],t.Y)
B.b.G(r,A.o(a==null?null:a,b))
return new A.bn("button",s,r)},
bn:function bn(a,b,c){this.a=a
this.b=b
this.c=c},
bp:function bp(a,b,c,d,e){var _=this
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
f5:function f5(a,b,c){this.a=a
this.b=b
this.c=c},
aw(a,b,c){var s,r,q="currentColor",p=t.N,o=t.X,n=A.aR(B.a,p,o)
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
p=A.m(n,null,null,A.aF(["display","inline-block","width",s,"height",r,"color",b==null?q:b,"vertical-align","middle","flex-shrink",0],p,o),B.a)
o=A.l([],t.Y)
n=a.c
s=A.a3(n)
B.b.G(o,new A.O(n,s.h("x(1)").a(new A.eu()),s.h("O<1,x>")))
return new A.cZ("svg",p,o)},
j_(a){return""+a+"px"},
ag:function ag(a,b){this.a=a
this.c=b},
D:function D(a){this.b=a},
cZ:function cZ(a,b,c){this.a=a
this.b=b
this.c=c},
eu:function eu(){},
q:function q(a,b,c){this.a=a
this.b=b
this.c=c},
d_:function d_(a,b,c){this.a=a
this.b=b
this.c=c},
ax(a,b,c,d,e){var s=A.aR(B.a,t.N,t.X)
s.i(0,"href",d)
if(e!=null)s.i(0,"target",e)
return new A.d8("a",A.m(s,null,c,B.a,B.a),A.o(a,b))},
d8:function d8(a,b,c){this.a=a
this.b=b
this.c=c},
aa(a,b){var s=null,r=b.x
if(r===B.i)r=B.e
else if(r==null)r=B.e
return new A.dr("div",A.m(B.a,s,A.a(s,b.z,s,s,b.p4,b.ap,s,b.ar,s,s,s,s,s,s,b.fx,s,s,b.x2,b.ao,s,s,s,r,s,s,s,B.c6,s,s,b.ay,s,s,s,b.rx,b.ry,b.y,s,s,s,b.d,s,s,b.as,s,b.fy,s,b.ac,s,s,b.b,s,s,b.f,b.ab,b.r,b.e,s,b.av,s,b.id,s,s,s,b.a,b.dx,b.aq,s,b.fr,s,s,s,b.au,b.aa,b.xr,s,s,s,b.dy,b.p3,b.aw,s,s,b.c,s,s,b.ad,b.go),B.dR,B.a),A.o(s,a))},
dr:function dr(a,b,c){this.a=a
this.b=b
this.c=c},
lR(a,b,c,d,e){var s=null,r=$.jH().Z(A.lS(c)).Z(A.lT(e,d)),q=A.a(A.a(s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,new A.ao("scale(0.98)"),s,s,s,s,s,s,s,s),s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,A.a(s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,"none",s,s,s,s,s,s,s,s,s,s,s,s,new A.a6(0,0,3,A.jm(d)),s,s,s,s,s,s,s,s,s,s,s,s,s,s,s),A.a(s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,"none",s,s,s,s,s,s,s,s,s,s,s,s,new A.a6(0,0,3,A.jm(d)),s,s,s,s,s,s,s,s,s,s,s,s,s,s,s),s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s)
return r.Z(q)},
lS(a){var s
switch(a.a){case 0:s=B.bA
break
case 1:s=B.bs
break
case 2:s=B.bH
break
case 3:s=B.bG
break
default:s=null}return s},
lT(a,b){var s,r=null
switch(a.a){case 0:s=A.a(r,r,r,r,r,A.jo(b),r,A.a_(A.jo(b)),r,r,r,r,r,r,r,r,r,A.ml(b),r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r)
break
case 1:s=A.a(r,r,r,r,r,A.jn(b),r,A.a_(A.jn(b)),r,r,r,r,r,r,r,r,r,A.i9(b),r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r)
break
case 2:s=A.a(r,r,r,r,r,B.m,r,A.a_(A.mk(b)),r,r,r,r,r,r,r,r,r,A.i9(b),r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r)
break
case 3:s=A.a(r,r,r,r,r,B.m,r,B.ao,r,r,r,r,r,r,r,r,r,A.i9(b),r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r)
break
default:s=r}return s},
jo(a){var s
switch(a.a){case 0:s=new A.b("color.neutralSolid","#111827").n()
break
case 1:s=new A.b("color.primarySolid","#155eef").n()
break
case 2:s=new A.b("color.successSolid","#079455").n()
break
case 3:s=new A.b("color.warningSolid","#dc6803").n()
break
case 4:s=new A.b("color.dangerSolid","#d92d20").n()
break
case 5:s=new A.b("color.infoSolid","#1570ef").n()
break
default:s=null}return s},
jn(a){var s
switch(a.a){case 0:s=new A.b("color.neutralSoft","#f3f4f6").n()
break
case 1:s=new A.b("color.primarySoft","#eff4ff").n()
break
case 2:s=new A.b("color.successSoft","#ecfdf3").n()
break
case 3:s=new A.b("color.warningSoft","#fffaeb").n()
break
case 4:s=new A.b("color.dangerSoft","#fef3f2").n()
break
case 5:s=new A.b("color.infoSoft","#eff8ff").n()
break
default:s=null}return s},
mk(a){var s
switch(a.a){case 0:s=new A.b("color.neutralBorder","#d1d5db").n()
break
case 1:s=new A.b("color.primaryBorder","#b2ccff").n()
break
case 2:s=new A.b("color.successBorder","#abefc6").n()
break
case 3:s=new A.b("color.warningBorder","#fedf89").n()
break
case 4:s=new A.b("color.dangerBorder","#fecdca").n()
break
case 5:s=new A.b("color.infoBorder","#b2ddff").n()
break
default:s=null}return s},
i9(a){var s
switch(a.a){case 0:s=new A.b("color.neutralText","#374151").n()
break
case 1:s=new A.b("color.primaryText","#1849a9").n()
break
case 2:s=new A.b("color.successText","#067647").n()
break
case 3:s=new A.b("color.warningText","#b54708").n()
break
case 4:s=new A.b("color.dangerText","#b42318").n()
break
case 5:s=new A.b("color.infoText","#175cd3").n()
break
default:s=null}return s},
ml(a){var s
switch(a.a){case 3:s=new A.b("color.warningOnSolid","#111827").n()
break
default:s=new A.b("color.onSolid","#ffffff").n()
break}return s},
jm(a){var s
switch(a.a){case 0:s=new A.b("color.neutralFocus","#9ca3af").n()
break
case 1:s=new A.b("color.primaryFocus","#155eef").n()
break
case 2:s=new A.b("color.successFocus","#079455").n()
break
case 3:s=new A.b("color.warningFocus","#dc6803").n()
break
case 4:s=new A.b("color.dangerFocus","#d92d20").n()
break
case 5:s=new A.b("color.infoFocus","#1570ef").n()
break
default:s=null}return s},
dD:function dD(a,b){this.a=a
this.b=b},
e7:function e7(a,b){this.a=a
this.b=b},
bH:function bH(a,b){this.a=a
this.b=b},
lI(a){var s
switch(a){case"light":s=B.C
break
case"dark":s=B.p
break
default:s=null
break}return s},
en:function en(a){var _=this
_.a=a
_.d=_.c=_.b=null},
cC:function cC(a,b,c){var _=this
_.y=a
_.z=b
_.e=_.d=null
_.f=!1
_.a=c
_.b=null
_.c=!1},
cY:function cY(a,b,c,d){var _=this
_.y=a
_.z=b
_.Q=c
_.e=_.d=null
_.f=!1
_.a=d
_.b=null
_.c=!1},
es:function es(a){this.a=a},
et:function et(a,b,c){this.a=a
this.b=b
this.c=c},
er:function er(a,b,c){this.a=a
this.b=b
this.c=c},
bv:function bv(a,b){var _=this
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
dj:function dj(a,b){var _=this
_.d=a
_.r=_.f=_.e=!1
_.a=b
_.b=null
_.c=!1},
eR:function eR(a){this.a=a},
eQ:function eQ(a){this.a=a},
eL:function eL(a){this.a=a},
eK:function eK(a){this.a=a},
eT:function eT(a){this.a=a},
eS:function eS(a){this.a=a},
eZ:function eZ(a){this.a=a},
eY:function eY(){},
eW:function eW(a){this.a=a},
eV:function eV(a){this.a=a},
eX:function eX(a){this.a=a},
eU:function eU(a){this.a=a},
eO:function eO(a){this.a=a},
eN:function eN(a){this.a=a},
eP:function eP(a){this.a=a},
eM:function eM(a){this.a=a},
eI:function eI(a){this.a=a},
eH:function eH(a){this.a=a},
eJ:function eJ(a){this.a=a},
eG:function eG(a){this.a=a},
cc:function cc(a,b,c){var _=this
_.y=a
_.z=b
_.e=_.d=null
_.f=!1
_.a=c
_.b=null
_.c=!1},
hO(a,b,c,d,e){var s=A.lN(new A.ft(c),t.m)
s=s==null?null:A.fV(s)
if(s!=null)a.addEventListener(b,s,!1)
return new A.cj(a,b,s,!1,e.h("cj<0>"))},
lN(a,b){var s=$.P
if(s===B.o)return a
return s.dd(a,b)},
hz:function hz(a,b){this.a=a
this.$ti=b},
fs:function fs(a,b,c,d){var _=this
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
ft:function ft(a){this.a=a},
mb(){A.lW("#app",A.aF(["UiDocs",new A.hk()],t.N,t.ex),$.jI())},
hk:function hk(){},
jp(a){return v.mangledGlobalNames[a]},
mh(a){throw A.a4(A.kb(a),new Error())},
fV(a){var s
if(typeof a=="function")throw A.k(A.cD("Attempting to rewrap a JS function.",null))
s=function(b,c){return function(d){return b(c,d,arguments.length)}}(A.kZ,a)
s[$.ia()]=a
return s},
kZ(a,b,c){t.Z.a(a)
if(A.L(c)>=1)return a.$1(b)
return a.$0()},
hd(a,b,c){var s=A.a3(b),r=s.h("O<1,x>")
s=A.c_(new A.O(b,s.h("x(1)").a(A.i2()),r),r.h("ac.E"))
s.$flags=1
return new A.al(a,c,s)},
i7(a){var s,r,q,p,o=a.a
if($.j5.F(0,o))return
s=a.gam()
if(B.c.I(s).length===0)return
r=v.G
q=A.T(A.d(r.document).querySelector("head"))
if(q==null)return
p=A.d(A.d(r.document).createElement("style"))
p.setAttribute("data-flint-root-design",o)
p.textContent=s
A.d(q.appendChild(p))
$.j5.B(0,o)},
md(a){var s,r,q
if($.j6.F(0,a.gc9()))return
s=v.G
r=A.T(A.d(s.document).querySelector("head"))
if(r==null)return
q=A.d(A.d(s.document).createElement("style"))
q.setAttribute("data-flint-stylesheet",a.gc9())
q.textContent=a.gam()
A.d(r.appendChild(q))
$.j6.B(0,a.gc9())},
b7(a,b){return A.dY("p",a,null,B.a,B.a,b)},
K(a,b){return A.dY("span",a,null,B.a,B.a,b)},
dY(a,b,c,d,e,f){return new A.al(a,A.m(d,c,f,B.a,e),A.o(b,B.h))},
jc(a){var s=null,r=A.a(s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,a,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,"contain",s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,a,s,s,s,s),q=A.aR(B.a,t.N,t.X)
q.i(0,"src","/logo-icon.png")
q.i(0,"alt","Flint Dart logo")
q.i(0,"width",A.i(a,!1))
q.i(0,"height",A.i(a,!1))
q.i(0,"loading","lazy")
q.i(0,"decoding","async")
return new A.d_("img",A.m(q,s,r,B.dN,B.a),B.af)}},B={}
var w=[A,J,B]
var $={}
A.hD.prototype={}
J.d1.prototype={
E(a,b){return a===b},
gD(a){return A.dn(a)},
j(a){return"Instance of '"+A.dp(a)+"'"},
gH(a){return A.bg(A.hV(this))}}
J.d3.prototype={
j(a){return String(a)},
gD(a){return a?519018:218159},
gH(a){return A.bg(t.y)},
$iI:1,
$iQ:1}
J.bP.prototype={
E(a,b){return null==b},
j(a){return"null"},
gD(a){return 0},
$iI:1}
J.bT.prototype={$iN:1}
J.aQ.prototype={
gD(a){return 0},
j(a){return String(a)}}
J.dm.prototype={}
J.b8.prototype={}
J.aP.prototype={
j(a){var s=a[$.jr()]
if(s==null)s=a[$.ia()]
if(s==null)return this.cn(a)
return"JavaScript function for "+J.C(s)},
$iaO:1}
J.bS.prototype={
gD(a){return 0},
j(a){return String(a)}}
J.bU.prototype={
gD(a){return 0},
j(a){return String(a)}}
J.F.prototype={
B(a,b){A.a3(a).c.a(b)
a.$flags&1&&A.dZ(a,29)
a.push(b)},
G(a,b){var s
A.a3(a).h("h<1>").a(b)
a.$flags&1&&A.dZ(a,"addAll",2)
if(Array.isArray(b)){this.cq(a,b)
return}for(s=J.bF(b);s.m();)a.push(s.gt())},
cq(a,b){var s,r
t.b.a(b)
s=b.length
if(s===0)return
if(a===b)throw A.k(A.ah(a))
for(r=0;r<s;++r)a.push(b[r])},
df(a){a.$flags&1&&A.dZ(a,"clear","clear")
a.length=0},
Y(a,b,c){var s=A.a3(a)
return new A.O(a,s.v(c).h("1(2)").a(b),s.h("@<1>").v(c).h("O<1,2>"))},
C(a,b){var s,r=A.it(a.length,"",!1,t.N)
for(s=0;s<a.length;++s)this.i(r,s,A.y(a[s]))
return r.join(b)},
P(a,b){if(!(b>=0&&b<a.length))return A.G(a,b)
return a[b]},
gc5(a){if(a.length>0)return a[0]
throw A.k(A.k4())},
al(a,b){var s,r
A.a3(a).h("Q(1)").a(b)
s=a.length
for(r=0;r<s;++r){if(b.$1(a[r]))return!0
if(a.length!==s)throw A.k(A.ah(a))}return!1},
dk(a,b){var s,r
A.a3(a).h("Q(1)").a(b)
s=a.length
for(r=0;r<s;++r){if(!b.$1(a[r]))return!1
if(a.length!==s)throw A.k(A.ah(a))}return!0},
F(a,b){var s
for(s=0;s<a.length;++s)if(J.Y(a[s],b))return!0
return!1},
gc8(a){return a.length!==0},
j(a){return A.hC(a,"[","]")},
gu(a){return new J.aY(a,a.length,A.a3(a).h("aY<1>"))},
gD(a){return A.dn(a)},
gp(a){return a.length},
k(a,b){if(!(b>=0&&b<a.length))throw A.k(A.h8(a,b))
return a[b]},
i(a,b,c){A.a3(a).c.a(c)
a.$flags&2&&A.dZ(a)
if(!(b>=0&&b<a.length))throw A.k(A.h8(a,b))
a[b]=c},
$it:1,
$ih:1,
$iz:1}
J.d2.prototype={
dK(a){var s,r,q
if(!Array.isArray(a))return null
s=a.$flags|0
if((s&4)!==0)r="const, "
else if((s&2)!==0)r="unmodifiable, "
else r=(s&1)!==0?"fixed, ":""
q="Instance of '"+A.dp(a)+"'"
if(r==="")return q
return q+" ("+r+"length: "+a.length+")"}}
J.ev.prototype={}
J.aY.prototype={
gt(){var s=this.d
return s==null?this.$ti.c.a(s):s},
m(){var s,r=this,q=r.a,p=q.length
if(r.b!==p){q=A.ht(q)
throw A.k(q)}s=r.c
if(s>=p){r.d=null
return!1}r.d=q[s]
r.c=s+1
return!0},
$iW:1}
J.bQ.prototype={
dH(a){var s
if(a>=-2147483648&&a<=2147483647)return a|0
if(isFinite(a)){s=a<0?Math.ceil(a):Math.floor(a)
return s+0}throw A.k(A.dG(""+a+".toInt()"))},
dI(a,b){var s,r,q,p,o
if(b<2||b>36)throw A.k(A.c8(b,2,36,"radix",null))
s=a.toString(b)
r=s.length
q=r-1
if(!(q>=0))return A.G(s,q)
if(s.charCodeAt(q)!==41)return s
p=/^([\da-z]+)(?:\.([\da-z]+))?\(e\+(\d+)\)$/.exec(s)
if(p==null)A.bl(A.dG("Unexpected toString result: "+s))
r=p.length
if(1>=r)return A.G(p,1)
s=p[1]
if(3>=r)return A.G(p,3)
o=+p[3]
r=p[2]
if(r!=null){s+=r
o-=r.length}return s+B.c.cj("0",o)},
j(a){if(a===0&&1/a<0)return"-0.0"
else return""+a},
gD(a){var s,r,q,p,o=a|0
if(a===o)return o&536870911
s=Math.abs(a)
r=Math.log(s)/0.6931471805599453|0
q=Math.pow(2,r)
p=s<1?s/q:q/s
return((p*9007199254740992|0)+(p*3542243181176521|0))*599197+r*1259&536870911},
ci(a,b){var s=a%b
if(s===0)return 0
if(s>0)return s
return s+b},
bO(a,b){var s
if(a>0)s=this.d5(a,b)
else{s=b>31?31:b
s=a>>s>>>0}return s},
d5(a,b){return b>31?0:a>>>b},
gH(a){return A.bg(t.o)},
$iH:1,
$ibk:1}
J.bO.prototype={
gH(a){return A.bg(t.S)},
$iI:1,
$if:1}
J.d4.prototype={
gH(a){return A.bg(t.i)},
$iI:1}
J.b3.prototype={
bU(a,b){return new A.dU(b,a,0)},
K(a,b){var s=b.length
if(s>a.length)return!1
return b===a.substring(0,s)},
a0(a,b,c){return a.substring(b,A.kh(b,c,a.length))},
bl(a,b){return this.a0(a,b,null)},
I(a){var s,r,q,p=a.trim(),o=p.length
if(o===0)return p
if(0>=o)return A.G(p,0)
if(p.charCodeAt(0)===133){s=J.k9(p,1)
if(s===o)return""}else s=0
r=o-1
if(!(r>=0))return A.G(p,r)
q=p.charCodeAt(r)===133?J.ka(p,r):o
if(s===0&&q===o)return p
return p.substring(s,q)},
cj(a,b){var s,r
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
gH(a){return A.bg(t.N)},
gp(a){return a.length},
$iI:1,
$if0:1,
$ic:1}
A.d7.prototype={
j(a){return"LateInitializationError: "+this.a}}
A.bI.prototype={
gp(a){return this.a.length},
k(a,b){var s=this.a
if(!(b>=0&&b<s.length))return A.G(s,b)
return s.charCodeAt(b)}}
A.f4.prototype={}
A.t.prototype={}
A.ac.prototype={
gu(a){var s=this
return new A.aG(s,s.gp(s),A.v(s).h("aG<ac.E>"))},
gX(a){return this.gp(this)===0},
C(a,b){var s,r,q,p=this,o=p.gp(p)
if(b.length!==0){if(o===0)return""
s=A.y(p.P(0,0))
if(o!==p.gp(p))throw A.k(A.ah(p))
for(r=s,q=1;q<o;++q){r=r+b+A.y(p.P(0,q))
if(o!==p.gp(p))throw A.k(A.ah(p))}return r.charCodeAt(0)==0?r:r}else{for(q=0,r="";q<o;++q){r+=A.y(p.P(0,q))
if(o!==p.gp(p))throw A.k(A.ah(p))}return r.charCodeAt(0)==0?r:r}},
bg(a,b){return this.bm(0,A.v(this).h("Q(ac.E)").a(b))},
Y(a,b,c){var s=A.v(this)
return new A.O(this,s.v(c).h("1(ac.E)").a(b),s.h("@<ac.E>").v(c).h("O<1,2>"))},
ce(a,b){var s=A.v(this).h("ac.E")
if(b)s=A.c_(this,s)
else{s=A.c_(this,s)
s.$flags=1
s=s}return s}}
A.aG.prototype={
gt(){var s=this.d
return s==null?this.$ti.c.a(s):s},
m(){var s,r=this,q=r.a,p=J.ha(q),o=p.gp(q)
if(r.b!==o)throw A.k(A.ah(q))
s=r.c
if(s>=o){r.d=null
return!1}r.d=p.P(q,s);++r.c
return!0},
$iW:1}
A.a2.prototype={
gu(a){return new A.c0(J.bF(this.a),this.b,A.v(this).h("c0<1,2>"))},
gp(a){return J.e_(this.a)}}
A.b0.prototype={$it:1}
A.c0.prototype={
m(){var s=this,r=s.b
if(r.m()){s.a=s.c.$1(r.gt())
return!0}s.a=null
return!1},
gt(){var s=this.a
return s==null?this.$ti.y[1].a(s):s},
$iW:1}
A.O.prototype={
gp(a){return J.e_(this.a)},
P(a,b){return this.b.$1(J.jL(this.a,b))}}
A.ae.prototype={
gu(a){return new A.cg(J.bF(this.a),this.b,this.$ti.h("cg<1>"))},
Y(a,b,c){var s=this.$ti
return new A.a2(this,s.v(c).h("1(2)").a(b),s.h("@<1>").v(c).h("a2<1,2>"))}}
A.cg.prototype={
m(){var s,r
for(s=this.a,r=this.b;s.m();)if(r.$1(s.gt()))return!0
return!1},
gt(){return this.a.gt()},
$iW:1}
A.af.prototype={}
A.ce.prototype={}
A.bw.prototype={}
A.j.prototype={$r:"+(1,2)",$s:1}
A.E.prototype={$r:"+(1,2,3)",$s:2}
A.bJ.prototype={
gX(a){return this.gp(this)===0},
j(a){return A.hH(this)},
i(a,b,c){var s=A.v(this)
s.c.a(b)
s.y[1].a(c)
A.ij()},
a_(a,b){A.ij()},
gJ(){return new A.bz(this.dj(),A.v(this).h("bz<A<1,2>>"))},
dj(){var s=this
return function(){var r=0,q=1,p=[],o,n,m,l,k
return function $async$gJ(a,b,c){if(b===1){p.push(c)
r=q}for(;;)switch(r){case 0:o=s.gM(),o=o.gu(o),n=A.v(s),m=n.y[1],n=n.h("A<1,2>")
case 2:if(!o.m()){r=3
break}l=o.gt()
k=s.k(0,l)
r=4
return a.b=new A.A(l,k==null?m.a(k):k,n),1
case 4:r=2
break
case 3:return 0
case 1:return a.c=p.at(-1),3}}}},
bd(a,b,c,d){var s=A.a5(c,d)
this.T(0,new A.e8(this,A.v(this).v(c).v(d).h("A<1,2>(3,4)").a(b),s))
return s},
$iad:1}
A.e8.prototype={
$2(a,b){var s=A.v(this.a),r=this.b.$2(s.c.a(a),s.y[1].a(b))
this.c.i(0,r.a,r.b)},
$S(){return A.v(this.a).h("~(1,2)")}}
A.p.prototype={
gp(a){return this.b.length},
gby(){var s=this.$keys
if(s==null){s=Object.keys(this.a)
this.$keys=s}return s},
A(a){if(typeof a!="string")return!1
if("__proto__"===a)return!1
return this.a.hasOwnProperty(a)},
k(a,b){if(!this.A(b))return null
return this.b[this.a[b]]},
T(a,b){var s,r,q,p
this.$ti.h("~(1,2)").a(b)
s=this.gby()
r=this.b
for(q=s.length,p=0;p<q;++p)b.$2(s[p],r[p])},
gM(){return new A.cl(this.gby(),this.$ti.h("cl<1>"))}}
A.cl.prototype={
gp(a){return this.a.length},
gu(a){var s=this.a
return new A.bb(s,s.length,this.$ti.h("bb<1>"))}}
A.bb.prototype={
gt(){var s=this.d
return s==null?this.$ti.c.a(s):s},
m(){var s=this,r=s.c
if(r>=s.b){s.d=null
return!1}s.d=s.a[r]
s.c=r+1
return!0},
$iW:1}
A.bK.prototype={}
A.bo.prototype={
gp(a){return this.b},
gu(a){var s,r=this,q=r.$keys
if(q==null){q=Object.keys(r.a)
r.$keys=q}s=q
return new A.bb(s,s.length,r.$ti.h("bb<1>"))},
F(a,b){if("__proto__"===b)return!1
return this.a.hasOwnProperty(b)}}
A.ca.prototype={}
A.fi.prototype={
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
A.c5.prototype={
j(a){return"Null check operator used on a null value"}}
A.d5.prototype={
j(a){var s,r=this,q="NoSuchMethodError: method not found: '",p=r.b
if(p==null)return"NoSuchMethodError: "+r.a
s=r.c
if(s==null)return q+p+"' ("+r.a+")"
return q+p+"' on '"+s+"' ("+r.a+")"}}
A.dF.prototype={
j(a){var s=this.a
return s.length===0?"Error":"Error: "+s}}
A.f_.prototype={
j(a){return"Throw of null ('"+(this.a===null?"null":"undefined")+"' from JavaScript)"}}
A.bL.prototype={}
A.ct.prototype={
j(a){var s,r=this.b
if(r!=null)return r
r=this.a
s=r!==null&&typeof r==="object"?r.stack:null
return this.b=s==null?"":s},
$iaT:1}
A.aM.prototype={
j(a){var s=this.constructor,r=s==null?null:s.name
return"Closure '"+A.jq(r==null?"unknown":r)+"'"},
$iaO:1,
gdN(){return this},
$C:"$1",
$R:1,
$D:null}
A.cI.prototype={$C:"$0",$R:0}
A.cJ.prototype={$C:"$2",$R:2}
A.dA.prototype={}
A.du.prototype={
j(a){var s=this.$static_name
if(s==null)return"Closure of unknown static method"
return"Closure '"+A.jq(s)+"'"}}
A.bm.prototype={
E(a,b){if(b==null)return!1
if(this===b)return!0
if(!(b instanceof A.bm))return!1
return this.$_target===b.$_target&&this.a===b.a},
gD(a){return(A.jh(this.a)^A.dn(this.$_target))>>>0},
j(a){return"Closure '"+this.$_name+"' of "+("Instance of '"+A.dp(this.a)+"'")}}
A.ds.prototype={
j(a){return"RuntimeError: "+this.a}}
A.aE.prototype={
gp(a){return this.a},
gX(a){return this.a===0},
gM(){return new A.b4(this,A.v(this).h("b4<1>"))},
gJ(){return new A.J(this,A.v(this).h("J<1,2>"))},
A(a){var s=this.b
if(s==null)return!1
return s[a]!=null},
G(a,b){A.v(this).h("ad<1,2>").a(b).T(0,new A.ew(this))},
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
s=this.cN(q,a)
r=this.c7(s,a)
if(r<0)return null
return s[r].b},
i(a,b,c){var s,r,q=this,p=A.v(q)
p.c.a(b)
p.y[1].a(c)
if(typeof b=="string"){s=q.b
q.bn(s==null?q.b=q.aV():s,b,c)}else if(typeof b=="number"&&(b&0x3fffffff)===b){r=q.c
q.bn(r==null?q.c=q.aV():r,b,c)}else q.dC(b,c)},
dC(a,b){var s,r,q,p,o=this,n=A.v(o)
n.c.a(a)
n.y[1].a(b)
s=o.d
if(s==null)s=o.d=o.aV()
r=o.c6(a)
q=s[r]
if(q==null)s[r]=[o.aH(a,b)]
else{p=o.c7(q,a)
if(p>=0)q[p].b=b
else q.push(o.aH(a,b))}},
a_(a,b){var s=this.cZ(this.b,b)
return s},
T(a,b){var s,r,q=this
A.v(q).h("~(1,2)").a(b)
s=q.e
r=q.r
while(s!=null){b.$2(s.a,s.b)
if(r!==q.r)throw A.k(A.ah(q))
s=s.c}},
bn(a,b,c){var s,r=A.v(this)
r.c.a(b)
r.y[1].a(c)
s=a[b]
if(s==null)a[b]=this.aH(b,c)
else s.b=c},
cZ(a,b){var s
if(a==null)return null
s=a[b]
if(s==null)return null
this.da(s)
delete a[b]
return s.b},
bo(){this.r=this.r+1&1073741823},
aH(a,b){var s=this,r=A.v(s),q=new A.eA(r.c.a(a),r.y[1].a(b))
if(s.e==null)s.e=s.f=q
else{r=s.f
r.toString
q.d=r
s.f=r.c=q}++s.a
s.bo()
return q},
da(a){var s=this,r=a.d,q=a.c
if(r==null)s.e=q
else r.c=q
if(q==null)s.f=r
else q.d=r;--s.a
s.bo()},
c6(a){return J.aB(a)&1073741823},
cN(a,b){return a[this.c6(b)]},
c7(a,b){var s,r
if(a==null)return-1
s=a.length
for(r=0;r<s;++r)if(J.Y(a[r].a,b))return r
return-1},
j(a){return A.hH(this)},
aV(){var s=Object.create(null)
s["<non-identifier-key>"]=s
delete s["<non-identifier-key>"]
return s},
$iir:1}
A.ew.prototype={
$2(a,b){var s=this.a,r=A.v(s)
s.i(0,r.c.a(a),r.y[1].a(b))},
$S(){return A.v(this.a).h("~(1,2)")}}
A.eA.prototype={}
A.b4.prototype={
gp(a){return this.a.a},
gX(a){return this.a.a===0},
gu(a){var s=this.a
return new A.bZ(s,s.r,s.e,this.$ti.h("bZ<1>"))},
F(a,b){return this.a.A(b)}}
A.bZ.prototype={
gt(){return this.d},
m(){var s,r=this,q=r.a
if(r.b!==q.r)throw A.k(A.ah(q))
s=r.c
if(s==null){r.d=null
return!1}else{r.d=s.a
r.c=s.c
return!0}},
$iW:1}
A.eB.prototype={
gp(a){return this.a.a},
gu(a){var s=this.a
return new A.b5(s,s.r,s.e,this.$ti.h("b5<1>"))}}
A.b5.prototype={
gt(){return this.d},
m(){var s,r=this,q=r.a
if(r.b!==q.r)throw A.k(A.ah(q))
s=r.c
if(s==null){r.d=null
return!1}else{r.d=s.b
r.c=s.c
return!0}},
$iW:1}
A.J.prototype={
gp(a){return this.a.a},
gu(a){var s=this.a
return new A.bY(s,s.r,s.e,this.$ti.h("bY<1,2>"))}}
A.bY.prototype={
gt(){var s=this.d
s.toString
return s},
m(){var s,r=this,q=r.a
if(r.b!==q.r)throw A.k(A.ah(q))
s=r.c
if(s==null){r.d=null
return!1}else{r.d=new A.A(s.a,s.b,r.$ti.h("A<1,2>"))
r.c=s.c
return!0}},
$iW:1}
A.he.prototype={
$1(a){return this.a(a)},
$S:14}
A.hf.prototype={
$2(a,b){return this.a(a,b)},
$S:19}
A.hg.prototype={
$1(a){return this.a(A.w(a))},
$S:35}
A.aK.prototype={
j(a){return this.bR(!1)},
bR(a){var s,r,q,p,o,n=this.cK(),m=this.aR(),l=(a?"Record ":"")+"("
for(s=n.length,r="",q=0;q<s;++q,r=", "){l+=r
p=n[q]
if(typeof p=="string")l=l+p+": "
if(!(q<m.length))return A.G(m,q)
o=m[q]
l=a?l+A.ix(o):l+A.y(o)}l+=")"
return l.charCodeAt(0)==0?l:l},
cK(){var s,r=this.$s
while($.fJ.length<=r)B.b.B($.fJ,null)
s=$.fJ[r]
if(s==null){s=this.cD()
B.b.i($.fJ,r,s)}return s},
cD(){var s,r,q,p=this.$r,o=p.indexOf("("),n=p.substring(1,o),m=p.substring(o),l=m==="()"?0:m.replace(/[^,]/g,"").length+1,k=A.l(new Array(l),t.f)
for(s=0;s<l;++s)k[s]=s
if(n!==""){r=n.split(",")
s=r.length
for(q=l;s>0;){--q;--s
B.b.i(k,q,r[s])}}k=A.iu(k,!1,t.K)
k.$flags=3
return k}}
A.bx.prototype={
aR(){return[this.a,this.b]},
E(a,b){if(b==null)return!1
return b instanceof A.bx&&this.$s===b.$s&&J.Y(this.a,b.a)&&J.Y(this.b,b.b)},
gD(a){return A.iv(this.$s,this.a,this.b,B.K)}}
A.by.prototype={
aR(){return[this.a,this.b,this.c]},
E(a,b){var s=this
if(b==null)return!1
return b instanceof A.by&&s.$s===b.$s&&J.Y(s.a,b.a)&&J.Y(s.b,b.b)&&J.Y(s.c,b.c)},
gD(a){var s=this
return A.iv(s.$s,s.a,s.b,s.c)}}
A.bR.prototype={
j(a){return"RegExp/"+this.a+"/"+this.b.flags},
gbC(){var s=this,r=s.c
if(r!=null)return r
r=s.b
return s.c=A.ip(s.a,r.multiline,!r.ignoreCase,r.unicode,r.dotAll,"g")},
dw(a){var s=this.b.exec(a)
if(s==null)return null
return new A.cn(s)},
bU(a,b){return new A.dJ(this,b,0)},
cJ(a,b){var s,r=this.gbC()
if(r==null)r=A.ai(r)
r.lastIndex=b
s=r.exec(a)
if(s==null)return null
return new A.cn(s)},
$if0:1,
$iki:1}
A.cn.prototype={
gbj(){return this.b.index},
gb7(){var s=this.b
return s.index+s[0].length},
$ibq:1,
$ic9:1}
A.dJ.prototype={
gu(a){return new A.dK(this.a,this.b,this.c)}}
A.dK.prototype={
gt(){var s=this.d
return s==null?t.cz.a(s):s},
m(){var s,r,q,p,o,n,m=this,l=m.b
if(l==null)return!1
s=m.c
r=l.length
if(s<=r){q=m.a
p=q.cJ(l,s)
if(p!=null){m.d=p
o=p.gb7()
if(p.b.index===o){s=!1
if(q.b.unicode){q=m.c
n=q+1
if(n<r){if(!(q>=0&&q<r))return A.G(l,q)
q=l.charCodeAt(q)
if(q>=55296&&q<=56319){if(!(n>=0))return A.G(l,n)
s=l.charCodeAt(n)
s=s>=56320&&s<=57343}}}o=(s?o+1:o)+1}m.c=o
return!0}}m.b=m.d=null
return!1},
$iW:1}
A.dw.prototype={
gb7(){return this.a+this.c.length},
$ibq:1,
gbj(){return this.a}}
A.dU.prototype={
gu(a){return new A.dV(this.a,this.b,this.c)}}
A.dV.prototype={
m(){var s,r,q=this,p=q.c,o=q.b,n=o.length,m=q.a,l=m.length
if(p+n>l){q.d=null
return!1}s=m.indexOf(o,p)
if(s<0){q.c=l+1
q.d=null
return!1}r=s+n
q.d=new A.dw(s,o)
q.c=r===q.c?r+1:r
return!0},
gt(){var s=this.d
s.toString
return s},
$iW:1}
A.br.prototype={
gH(a){return B.hm},
$iI:1}
A.c3.prototype={}
A.da.prototype={
gH(a){return B.hn},
$iI:1}
A.bs.prototype={
gp(a){return a.length},
$ian:1}
A.c1.prototype={
k(a,b){A.be(b,a,a.length)
return a[b]},
$it:1,
$ih:1,
$iz:1}
A.c2.prototype={$it:1,$ih:1,$iz:1}
A.db.prototype={
gH(a){return B.ho},
$iI:1}
A.dc.prototype={
gH(a){return B.hp},
$iI:1}
A.dd.prototype={
gH(a){return B.hq},
k(a,b){A.be(b,a,a.length)
return a[b]},
$iI:1}
A.de.prototype={
gH(a){return B.hr},
k(a,b){A.be(b,a,a.length)
return a[b]},
$iI:1}
A.df.prototype={
gH(a){return B.hs},
k(a,b){A.be(b,a,a.length)
return a[b]},
$iI:1}
A.dg.prototype={
gH(a){return B.hu},
k(a,b){A.be(b,a,a.length)
return a[b]},
$iI:1}
A.dh.prototype={
gH(a){return B.hv},
k(a,b){A.be(b,a,a.length)
return a[b]},
$iI:1}
A.c4.prototype={
gH(a){return B.hw},
gp(a){return a.length},
k(a,b){A.be(b,a,a.length)
return a[b]},
$iI:1}
A.di.prototype={
gH(a){return B.hx},
gp(a){return a.length},
k(a,b){A.be(b,a,a.length)
return a[b]},
$iI:1}
A.co.prototype={}
A.cp.prototype={}
A.cq.prototype={}
A.cr.prototype={}
A.ay.prototype={
h(a){return A.cy(v.typeUniverse,this,a)},
v(a){return A.iR(v.typeUniverse,this,a)}}
A.dP.prototype={}
A.fM.prototype={
j(a){return A.ap(this.a,null)}}
A.dO.prototype={
j(a){return this.a}}
A.cu.prototype={$iaI:1}
A.fo.prototype={
$1(a){var s=this.a,r=s.a
s.a=null
r.$0()},
$S:9}
A.fn.prototype={
$1(a){var s,r
this.a.a=t.M.a(a)
s=this.b
r=this.c
s.firstChild?s.removeChild(r):s.appendChild(r)},
$S:26}
A.fp.prototype={
$0(){this.a.$0()},
$S:10}
A.fq.prototype={
$0(){this.a.$0()},
$S:10}
A.fK.prototype={
co(a,b){if(self.setTimeout!=null)self.setTimeout(A.h3(new A.fL(this,b),0),a)
else throw A.k(A.dG("`setTimeout()` not found."))}}
A.fL.prototype={
$0(){this.b.$0()},
$S:0}
A.dL.prototype={
b2(a){var s,r=this,q=r.$ti
q.h("1/?").a(a)
if(a==null)a=q.c.a(a)
if(!r.b)r.a.bs(a)
else{s=r.a
if(q.h("av<1>").b(a))s.bv(a)
else s.bw(a)}},
b4(a,b){var s
if(b==null)b=A.e1(a)
s=this.a
if(this.b)s.aM(new A.ar(a,b))
else s.aJ(new A.ar(a,b))}}
A.fQ.prototype={
$1(a){return this.a.$2(0,a)},
$S:2}
A.fR.prototype={
$2(a,b){this.a.$2(1,new A.bL(a,t.j.a(b)))},
$S:17}
A.h2.prototype={
$2(a,b){this.a(A.L(a),b)},
$S:16}
A.ab.prototype={
gt(){var s=this.b
return s==null?this.$ti.c.a(s):s},
d0(a,b){var s,r,q
a=A.L(a)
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
o.d=null}q=o.d0(m,n)
if(1===q)return!0
if(0===q){o.b=null
p=o.e
if(p==null||p.length===0){o.a=A.iL
return!1}if(0>=p.length)return A.G(p,-1)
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
return!1}if(0>=p.length)return A.G(p,-1)
o.a=p.pop()
m=1
continue}throw A.k(A.aU("sync*"))}return!1},
dP(a){var s,r,q=this
if(a instanceof A.bz){s=a.a()
r=q.e
if(r==null)r=q.e=[]
B.b.B(r,q.a)
q.a=s
return 2}else{q.d=J.bF(a)
return 2}},
$iW:1}
A.bz.prototype={
gu(a){return new A.ab(this.a(),this.$ti.h("ab<1>"))}}
A.ar.prototype={
j(a){return A.y(this.a)},
$iM:1,
ga2(){return this.b}}
A.dN.prototype={
b4(a,b){var s=this.a
if((s.a&30)!==0)throw A.k(A.aU("Future already completed"))
s.aJ(A.ld(a,b))},
b3(a){return this.b4(a,null)}}
A.ch.prototype={
b2(a){var s,r=this.$ti
r.h("1/?").a(a)
s=this.a
if((s.a&30)!==0)throw A.k(A.aU("Future already completed"))
s.bs(r.h("1/").a(a))}}
A.b9.prototype={
dE(a){var s
if((this.c&15)!==6)return!0
s=this.b.b
return s.aj(s,t.al.a(this.d),a.a,t.y,t.K)},
dA(a){var s,r=this,q=r.e,p=null,o=t.z,n=t.K,m=a.a,l=r.b.b
if(t.Q.b(q))p=l.d1(l,q,m,a.b,o,n,t.j)
else p=l.aj(l,t.v.a(q),m,o,n)
try{o=r.$ti.h("2/").a(p)
return o}catch(s){if(t.eK.b(A.aL(s))){if((r.c&1)!==0)throw A.k(A.cD("The error handler of Future.then must return a value of the returned future's type","onError"))
throw A.k(A.cD("The error handler of Future.catchError must return a value of the future's type","onError"))}else throw s}}}
A.V.prototype={
cd(a,b,c){var s,r,q,p=this.$ti
p.v(c).h("1/(2)").a(a)
s=$.P
if(s===B.o){if(b!=null&&!t.Q.b(b)&&!t.v.b(b))throw A.k(A.cE(b,"onError",u.c))}else{r=p.c
a=s.aZ(s,c.h("@<0/>").v(r).h("1(2)").a(a),c.h("0/"),r)
if(b!=null)b=A.lu(b,s)}q=new A.V(s,c.h("V<0>"))
r=b==null?1:3
this.aI(new A.b9(q,r,a,b,p.h("@<1>").v(c).h("b9<1,2>")))
return q},
bQ(a,b,c){var s,r=this.$ti
r.v(c).h("1/(2)").a(a)
s=new A.V($.P,c.h("V<0>"))
this.aI(new A.b9(s,19,a,b,r.h("@<1>").v(c).h("b9<1,2>")))
return s},
d4(a){this.a=this.a&1|16
this.c=a},
af(a){this.a=a.a&30|this.a&1
this.c=a.c},
aI(a){var s,r=this,q=r.a
if(q<=3){a.a=t.F.a(r.c)
r.c=a}else{if((q&4)!==0){s=t._.a(r.c)
if((s.a&24)===0){s.aI(a)
return}r.af(s)}q=r.b
q.a7(q,new A.fv(r,a))}},
bG(a){var s,r,q,p,o,n,m=this,l={}
l.a=a
if(a==null)return
s=m.a
if(s<=3){r=t.F.a(m.c)
m.c=a
if(r!=null){q=a.a
for(p=a;q!=null;p=q,q=o)o=q.a
p.a=r}}else{if((s&4)!==0){n=t._.a(m.c)
if((n.a&24)===0){n.bG(a)
return}m.af(n)}l.a=m.ai(a)
s=m.b
s.a7(s,new A.fz(l,m))}},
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
A.ba(r,s)},
cB(a){var s=this.a6()
this.af(a)
A.ba(this,s)},
aM(a){var s=this.a6()
this.d4(a)
A.ba(this,s)},
bs(a){var s=this.$ti
s.h("1/").a(a)
if(s.h("av<1>").b(a)){this.bv(a)
return}this.cz(a)},
cz(a){var s,r=this
r.$ti.c.a(a)
r.a^=2
s=r.b
s.a7(s,new A.fx(r,a))},
bv(a){A.hP(this.$ti.h("av<1>").a(a),this,!1)
return},
aJ(a){var s
this.a^=2
s=this.b
s.a7(s,new A.fw(this,a))},
$iav:1}
A.fv.prototype={
$0(){A.ba(this.a,this.b)},
$S:0}
A.fz.prototype={
$0(){A.ba(this.b,this.a.a)},
$S:0}
A.fy.prototype={
$0(){A.hP(this.a.a,this.b,!0)},
$S:0}
A.fx.prototype={
$0(){this.a.bw(this.b)},
$S:0}
A.fw.prototype={
$0(){this.a.aM(this.b)},
$S:0}
A.fC.prototype={
$0(){var s,r,q,p,o,n,m,l,k=this,j=null
try{q=k.a.a
p=q.b.b
j=p.bN(p,t.fO.a(q.d),t.z)}catch(o){s=A.aL(o)
r=A.bh(o)
if(k.c&&t.n.a(k.b.a.c).a===s){q=k.a
q.c=t.n.a(k.b.a.c)}else{q=s
p=r
if(p==null)p=A.e1(q)
n=k.a
n.c=new A.ar(q,p)
q=n}q.b=!0
return}if(j instanceof A.V&&(j.a&24)!==0){if((j.a&16)!==0){q=k.a
q.c=t.n.a(j.c)
q.b=!0}return}if(j instanceof A.V){m=k.b.a
l=new A.V(m.b,m.$ti)
j.cd(new A.fD(l,m),new A.fE(l),t.H)
q=k.a
q.c=l
q.b=!1}},
$S:0}
A.fD.prototype={
$1(a){this.a.cB(this.b)},
$S:9}
A.fE.prototype={
$2(a,b){A.ai(a)
t.j.a(b)
this.a.aM(new A.ar(a,b))},
$S:15}
A.fB.prototype={
$0(){var s,r,q,p,o,n,m,l,k
try{q=this.a
p=q.a
o=p.$ti
n=o.c
m=n.a(this.b)
l=p.b.b
q.c=l.aj(l,o.h("2/(1)").a(p.d),m,o.h("2/"),n)}catch(k){s=A.aL(k)
r=A.bh(k)
q=s
p=r
if(p==null)p=A.e1(q)
o=this.a
o.c=new A.ar(q,p)
o.b=!0}},
$S:0}
A.fA.prototype={
$0(){var s,r,q,p,o,n,m,l=this
try{s=t.n.a(l.a.a.c)
p=l.b
if(p.a.dE(s)&&p.a.e!=null){p.c=p.a.dA(s)
p.b=!1}}catch(o){r=A.aL(o)
q=A.bh(o)
p=t.n.a(l.a.a.c)
if(p.a===r){n=l.b
n.c=p
p=n}else{p=r
n=q
if(n==null)n=A.e1(p)
m=l.b
m.c=new A.ar(p,n)
p=m}p.b=!0}},
$S:0}
A.dM.prototype={}
A.dv.prototype={
gp(a){var s,r,q=this,p={},o=new A.V($.P,t.fJ)
p.a=0
s=q.$ti
r=s.h("~(1)?").a(new A.f9(p,q))
t.g5.a(new A.fa(p,o))
A.hO(q.a,q.b,r,!1,s.c)
return o}}
A.f9.prototype={
$1(a){this.b.$ti.c.a(a);++this.a.a},
$S(){return this.b.$ti.h("~(1)")}}
A.fa.prototype={
$0(){var s=this.b,r=s.$ti,q=r.h("1/").a(this.a.a),p=s.a6()
r.c.a(q)
s.a=8
s.c=q
A.ba(s,p)},
$S:0}
A.dT.prototype={}
A.fk.prototype={
dG(a,b,c){var s,r,q,p,o=this
c.h("~(0)").a(a)
c.a(b)
try{q=o.aj(o,a,b,t.H,c)
return q}catch(p){s=A.aL(p)
r=A.bh(p)
o.aS(o,s,r)}},
dc(a,b){return new A.fl(this,this.bJ(this,b.h("0()").a(a),b),b)},
dd(a,b){return new A.fm(this,this.aZ(this,b.h("~(0)").a(a),t.H,b),b)},
aS(a,b,c){var s,r,q,p,o,n,m,l
t.j.a(c)
s=null
if(s==null){A.lv(b,c)
return}r=s.gbi()
q=r.gdO()
p=$.P
try{$.P=q
s.dz(r,r.gaX(),a,b,c)
$.P=p}catch(m){o=A.aL(m)
n=A.bh(m)
$.P=p
l=b===o?c:n
q.aS(r,o,l)}},
bN(a,b,c){var s,r,q
c.h("0()").a(b)
r=$.P
if(r===a)return b.$0()
s=r
$.P=a
try{r=b.$0()
return r}finally{$.P=s}q=null.gbi()
return null.dR(q,q.gaX(),a,b)},
aj(a,b,c,d,e){var s,r,q
d.h("@<0>").v(e).h("1(2)").a(b)
e.a(c)
r=$.P
if(r===a)return b.$1(c)
s=r
$.P=a
try{r=b.$1(c)
return r}finally{$.P=s}q=null.gbi()
return null.dz(q,q.gaX(),a,b,c)},
d1(a,b,c,d,e,f,g){var s,r,q
e.h("@<0>").v(f).v(g).h("1(2,3)").a(b)
f.a(c)
g.a(d)
r=$.P
if(r===a)return b.$2(c,d)
s=r
$.P=a
try{r=b.$2(c,d)
return r}finally{$.P=s}q=null.gbi()
return null.dS(q,q.gaX(),a,b,c,d)},
bJ(a,b,c){c.h("0()").a(b)
return b},
aZ(a,b,c,d){c.h("@<0>").v(d).h("1(2)").a(b)
return b},
bI(a,b,c,d,e){c.h("@<0>").v(d).v(e).h("1(2,3)").a(b)
return b},
cI(a,b,c){return null},
a7(a,b){A.hY(a,t.M.a(b))
return}}
A.fl.prototype={
$0(){var s=this.a
return s.bN(s,this.b,this.c)},
$S(){return this.c.h("0()")}}
A.fm.prototype={
$1(a){var s=this.c
return this.a.dG(this.b,s.a(a),s)},
$S(){return this.c.h("~(0)")}}
A.fX.prototype={
$0(){A.jZ(this.a,this.b)},
$S:0}
A.bc.prototype={
gu(a){var s=this,r=new A.cm(s,s.r,s.$ti.h("cm<1>"))
r.c=s.e
return r},
gp(a){return this.a},
F(a,b){var s,r
if(b!=="__proto__"){s=this.b
if(s==null)return!1
return t.e.a(s[b])!=null}else{r=this.cE(b)
return r}},
cE(a){var s=this.d
if(s==null)return!1
return this.aQ(s[B.c.gD(a)&1073741823],a)>=0},
B(a,b){var s,r,q=this
q.$ti.c.a(b)
if(typeof b=="string"&&b!=="__proto__"){s=q.b
return q.bp(s==null?q.b=A.hQ():s,b)}else if(typeof b=="number"&&(b&1073741823)===b){r=q.c
return q.bp(r==null?q.c=A.hQ():r,b)}else return q.cp(b)},
cp(a){var s,r,q,p=this
p.$ti.c.a(a)
s=p.d
if(s==null)s=p.d=A.hQ()
r=J.aB(a)&1073741823
q=s[r]
if(q==null)s[r]=[p.aW(a)]
else{if(p.aQ(q,a)>=0)return!1
q.push(p.aW(a))}return!0},
a_(a,b){var s=this.cY(b)
return s},
cY(a){var s,r,q,p,o=this.d
if(o==null)return!1
s=J.aB(a)&1073741823
r=o[s]
q=this.aQ(r,a)
if(q<0)return!1
p=r.splice(q,1)[0]
if(0===r.length)delete o[s]
this.cA(p)
return!0},
bp(a,b){this.$ti.c.a(b)
if(t.e.a(a[b])!=null)return!1
a[b]=this.aW(b)
return!0},
bB(){this.r=this.r+1&1073741823},
aW(a){var s,r=this,q=new A.dS(r.$ti.c.a(a))
if(r.e==null)r.e=r.f=q
else{s=r.f
s.toString
q.c=s
r.f=s.b=q}++r.a
r.bB()
return q},
cA(a){var s=this,r=a.c,q=a.b
if(r==null)s.e=q
else r.b=q
if(q==null)s.f=r
else q.c=r;--s.a
s.bB()},
aQ(a,b){var s,r
if(a==null)return-1
s=a.length
for(r=0;r<s;++r)if(J.Y(a[r].a,b))return r
return-1},
$iis:1}
A.dS.prototype={}
A.cm.prototype={
gt(){var s=this.d
return s==null?this.$ti.c.a(s):s},
m(){var s=this,r=s.c,q=s.a
if(s.b!==q.r)throw A.k(A.ah(q))
else if(r==null){s.d=null
return!1}else{s.d=s.$ti.h("1?").a(r.a)
s.c=r.b
return!0}},
$iW:1}
A.B.prototype={
gu(a){return new A.aG(a,this.gp(a),A.bi(a).h("aG<B.E>"))},
P(a,b){return this.k(a,b)},
gc8(a){return this.gp(a)!==0},
al(a,b){var s,r
A.bi(a).h("Q(B.E)").a(b)
s=this.gp(a)
for(r=0;r<s;++r){if(b.$1(this.k(a,r)))return!0
if(s!==this.gp(a))throw A.k(A.ah(a))}return!1},
Y(a,b,c){var s=A.bi(a)
return new A.O(a,s.v(c).h("1(B.E)").a(b),s.h("@<B.E>").v(c).h("O<1,2>"))},
j(a){return A.hC(a,"[","]")},
$it:1,
$ih:1,
$iz:1}
A.R.prototype={
T(a,b){var s,r,q,p=A.v(this)
p.h("~(R.K,R.V)").a(b)
for(s=this.gM(),s=s.gu(s),p=p.h("R.V");s.m();){r=s.gt()
q=this.k(0,r)
b.$2(r,q==null?p.a(q):q)}},
gJ(){return this.gM().Y(0,new A.eD(this),A.v(this).h("A<R.K,R.V>"))},
bd(a,b,c,d){var s,r,q,p,o,n=A.v(this)
n.v(c).v(d).h("A<1,2>(R.K,R.V)").a(b)
s=A.a5(c,d)
for(r=this.gM(),r=r.gu(r),n=n.h("R.V");r.m();){q=r.gt()
p=this.k(0,q)
o=b.$2(q,p==null?n.a(p):p)
s.i(0,o.a,o.b)}return s},
A(a){return this.gM().F(0,a)},
gp(a){var s=this.gM()
return s.gp(s)},
gX(a){var s=this.gM()
return s.gX(s)},
j(a){return A.hH(this)},
$iad:1}
A.eD.prototype={
$1(a){var s=this.a,r=A.v(s)
r.h("R.K").a(a)
s=s.k(0,a)
if(s==null)s=r.h("R.V").a(s)
return new A.A(a,s,r.h("A<R.K,R.V>"))},
$S(){return A.v(this.a).h("A<R.K,R.V>(R.K)")}}
A.eE.prototype={
$2(a,b){var s,r=this.a
if(!r.a)this.b.a+=", "
r.a=!1
r=this.b
s=A.y(a)
r.a=(r.a+=s)+": "
s=A.y(b)
r.a+=s},
$S:12}
A.aS.prototype={
Y(a,b,c){var s=A.v(this)
return new A.b0(this,s.v(c).h("1(2)").a(b),s.h("@<1>").v(c).h("b0<1,2>"))},
j(a){return A.hC(this,"{","}")},
$it:1,
$ih:1,
$icb:1}
A.cs.prototype={}
A.dQ.prototype={
k(a,b){var s,r=this.b
if(r==null)return this.c.k(0,b)
else if(typeof b!="string")return null
else{s=r[b]
return typeof s=="undefined"?this.cV(b):s}},
gp(a){return this.b==null?this.c.a:this.a4().length},
gX(a){return this.gp(0)===0},
gM(){if(this.b==null){var s=this.c
return new A.b4(s,A.v(s).h("b4<1>"))}return new A.dR(this)},
i(a,b,c){var s,r,q=this
if(q.b==null)q.c.i(0,b,c)
else if(q.A(b)){s=q.b
s[b]=c
r=q.a
if(r==null?s!=null:r!==s)r[b]=null}else q.bS().i(0,b,c)},
A(a){if(this.b==null)return this.c.A(a)
return Object.prototype.hasOwnProperty.call(this.a,a)},
a_(a,b){if(this.b!=null&&!this.A(b))return null
return this.bS().a_(0,b)},
T(a,b){var s,r,q,p,o=this
t.cA.a(b)
if(o.b==null)return o.c.T(0,b)
s=o.a4()
for(r=0;r<s.length;++r){q=s[r]
p=o.b[q]
if(typeof p=="undefined"){p=A.fS(o.a[q])
o.b[q]=p}b.$2(q,p)
if(s!==o.c)throw A.k(A.ah(o))}},
a4(){var s=t.bM.a(this.c)
if(s==null)s=this.c=A.l(Object.keys(this.a),t.s)
return s},
bS(){var s,r,q,p,o,n=this
if(n.b==null)return n.c
s=A.a5(t.N,t.z)
r=n.a4()
for(q=0;p=r.length,q<p;++q){o=r[q]
s.i(0,o,n.k(0,o))}if(p===0)B.b.B(r,"")
else B.b.df(r)
n.a=n.b=null
return n.c=s},
cV(a){var s
if(!Object.prototype.hasOwnProperty.call(this.a,a))return null
s=A.fS(this.a[a])
return this.b[a]=s}}
A.dR.prototype={
gp(a){return this.a.gp(0)},
P(a,b){var s=this.a
if(s.b==null)s=s.gM().P(0,b)
else{s=s.a4()
if(!(b>=0&&b<s.length))return A.G(s,b)
s=s[b]}return s},
gu(a){var s=this.a
if(s.b==null){s=s.gM()
s=s.gu(s)}else{s=s.a4()
s=new J.aY(s,s.length,A.a3(s).h("aY<1>"))}return s},
F(a,b){return this.a.A(b)}}
A.cK.prototype={}
A.cM.prototype={}
A.bV.prototype={
j(a){var s=A.cN(this.a)
return(this.b!=null?"Converting object to an encodable object failed:":"Converting object did not return an encodable object:")+" "+s}}
A.d6.prototype={
j(a){return"Cyclic error in JSON stringify"}}
A.ex.prototype={
b6(a,b){var s=A.ls(a,this.gdg().a)
return s},
dh(a,b){var s=A.ky(a,this.gdi().b,null)
return s},
gdi(){return B.d6},
gdg(){return B.d5}}
A.ez.prototype={}
A.ey.prototype={}
A.fH.prototype={
cg(a){var s,r,q,p,o,n,m=a.length
for(s=this.c,r=0,q=0;q<m;++q){p=a.charCodeAt(q)
if(p>92){if(p>=55296){o=p&64512
if(o===55296){n=q+1
n=!(n<m&&(a.charCodeAt(n)&64512)===56320)}else n=!1
if(!n)if(o===56320){o=q-1
o=!(o>=0&&(a.charCodeAt(o)&64512)===55296)}else o=!1
else o=!0
if(o){if(q>r)s.a+=B.c.a0(a,r,q)
r=q+1
o=A.a9(92)
s.a+=o
o=A.a9(117)
s.a+=o
o=A.a9(100)
s.a+=o
o=p>>>8&15
o=A.a9(o<10?48+o:87+o)
s.a+=o
o=p>>>4&15
o=A.a9(o<10?48+o:87+o)
s.a+=o
o=p&15
o=A.a9(o<10?48+o:87+o)
s.a+=o}}continue}if(p<32){if(q>r)s.a+=B.c.a0(a,r,q)
r=q+1
o=A.a9(92)
s.a+=o
switch(p){case 8:o=A.a9(98)
s.a+=o
break
case 9:o=A.a9(116)
s.a+=o
break
case 10:o=A.a9(110)
s.a+=o
break
case 12:o=A.a9(102)
s.a+=o
break
case 13:o=A.a9(114)
s.a+=o
break
default:o=A.a9(117)
s.a+=o
o=A.a9(48)
s.a=(s.a+=o)+o
o=p>>>4&15
o=A.a9(o<10?48+o:87+o)
s.a+=o
o=p&15
o=A.a9(o<10?48+o:87+o)
s.a+=o
break}}else if(p===34||p===92){if(q>r)s.a+=B.c.a0(a,r,q)
r=q+1
o=A.a9(92)
s.a+=o
o=A.a9(p)
s.a+=o}}if(r===0)s.a+=a
else if(r<m)s.a+=B.c.a0(a,r,m)},
aK(a){var s,r,q,p
for(s=this.a,r=s.length,q=0;q<r;++q){p=s[q]
if(a==null?p==null:a===p)throw A.k(new A.d6(a,null))}B.b.B(s,a)},
aG(a){var s,r,q,p,o=this
if(o.cf(a))return
o.aK(a)
try{s=o.b.$1(a)
if(!o.cf(s)){q=A.iq(a,null,o.gbE())
throw A.k(q)}q=o.a
if(0>=q.length)return A.G(q,-1)
q.pop()}catch(p){r=A.aL(p)
q=A.iq(a,r,o.gbE())
throw A.k(q)}},
cf(a){var s,r,q=this
if(typeof a=="number"){if(!isFinite(a))return!1
q.c.a+=B.ae.j(a)
return!0}else if(a===!0){q.c.a+="true"
return!0}else if(a===!1){q.c.a+="false"
return!0}else if(a==null){q.c.a+="null"
return!0}else if(typeof a=="string"){s=q.c
s.a+='"'
q.cg(a)
s.a+='"'
return!0}else if(t.c.b(a)){q.aK(a)
q.dL(a)
s=q.a
if(0>=s.length)return A.G(s,-1)
s.pop()
return!0}else if(t.I.b(a)){q.aK(a)
r=q.dM(a)
s=q.a
if(0>=s.length)return A.G(s,-1)
s.pop()
return r}else return!1},
dL(a){var s,r,q=this.c
q.a+="["
s=J.ha(a)
if(s.gc8(a)){this.aG(s.k(a,0))
for(r=1;r<s.gp(a);++r){q.a+=","
this.aG(s.k(a,r))}}q.a+="]"},
dM(a){var s,r,q,p,o,n,m=this,l={}
if(a.gX(a)){m.c.a+="{}"
return!0}s=a.gp(a)*2
r=A.it(s,null,!1,t.X)
q=l.a=0
l.b=!0
a.T(0,new A.fI(l,r))
if(!l.b)return!1
p=m.c
p.a+="{"
for(o='"';q<s;q+=2,o=',"'){p.a+=o
m.cg(A.w(r[q]))
p.a+='":'
n=q+1
if(!(n<s))return A.G(r,n)
m.aG(r[n])}p.a+="}"
return!0}}
A.fI.prototype={
$2(a,b){var s,r
if(typeof a!="string")this.a.b=!1
s=this.b
r=this.a
B.b.i(s,r.a++,a)
B.b.i(s,r.a++,b)},
$S:12}
A.fG.prototype={
gbE(){var s=this.c.a
return s.charCodeAt(0)==0?s:s}}
A.fr.prototype={
j(a){return this.N()}}
A.M.prototype={
ga2(){return A.ke(this)}}
A.cF.prototype={
j(a){var s=this.a
if(s!=null)return"Assertion failed: "+A.cN(s)
return"Assertion failed"}}
A.aI.prototype={}
A.aD.prototype={
gaP(){return"Invalid argument"+(!this.a?"(s)":"")},
gaO(){return""},
j(a){var s=this,r=s.c,q=r==null?"":" ("+r+")",p=s.d,o=p==null?"":": "+A.y(p),n=s.gaP()+q+o
if(!s.a)return n
return n+s.gaO()+": "+A.cN(s.gbc())},
gbc(){return this.b}}
A.c7.prototype={
gbc(){return A.iU(this.b)},
gaP(){return"RangeError"},
gaO(){var s,r=this.e,q=this.f
if(r==null)s=q!=null?": Not less than or equal to "+A.y(q):""
else if(q==null)s=": Not greater than or equal to "+A.y(r)
else if(q>r)s=": Not in inclusive range "+A.y(r)+".."+A.y(q)
else s=q<r?": Valid value range is empty":": Only valid value is "+A.y(r)
return s}}
A.d0.prototype={
gbc(){return A.L(this.b)},
gaP(){return"RangeError"},
gaO(){if(A.L(this.b)<0)return": index must not be negative"
var s=this.f
if(s===0)return": no indices are valid"
return": index should be less than "+s},
gp(a){return this.f}}
A.cf.prototype={
j(a){return"Unsupported operation: "+this.a}}
A.dE.prototype={
j(a){return"UnimplementedError: "+this.a}}
A.b6.prototype={
j(a){return"Bad state: "+this.a}}
A.cL.prototype={
j(a){var s=this.a
if(s==null)return"Concurrent modification during iteration."
return"Concurrent modification during iteration: "+A.cN(s)+"."}}
A.dk.prototype={
j(a){return"Out of Memory"},
ga2(){return null},
$iM:1}
A.cd.prototype={
j(a){return"Stack Overflow"},
ga2(){return null},
$iM:1}
A.fu.prototype={
j(a){return"Exception: "+this.a}}
A.ep.prototype={
j(a){var s=this.a,r=""!==s?"FormatException: "+s:"FormatException",q=this.b
if(typeof q=="string"){if(q.length>78)q=B.c.a0(q,0,75)+"..."
return r+"\n"+q}else return r}}
A.h.prototype={
Y(a,b,c){var s=A.v(this)
return A.eF(this,s.v(c).h("1(h.E)").a(b),s.h("h.E"),c)},
bg(a,b){var s=A.v(this)
return new A.ae(this,s.h("Q(h.E)").a(b),s.h("ae<h.E>"))},
C(a,b){var s,r,q=this.gu(this)
if(!q.m())return""
s=J.C(q.gt())
if(!q.m())return s
if(b.length===0){r=s
do r+=J.C(q.gt())
while(q.m())}else{r=s
do r=r+b+J.C(q.gt())
while(q.m())}return r.charCodeAt(0)==0?r:r},
ce(a,b){var s=A.c_(this,A.v(this).h("h.E"))
s.$flags=1
return s},
gp(a){var s,r=this.gu(this)
for(s=0;r.m();)++s
return s},
P(a,b){var s,r
A.kg(b,"index")
s=this.gu(this)
for(r=b;s.m();){if(r===0)return s.gt();--r}throw A.k(A.im(b,b-r,this,"index"))},
j(a){return A.k5(this,"(",")")}}
A.A.prototype={
j(a){return"MapEntry("+A.y(this.a)+": "+A.y(this.b)+")"}}
A.a8.prototype={
gD(a){return A.u.prototype.gD.call(this,0)},
j(a){return"null"}}
A.u.prototype={$iu:1,
E(a,b){return this===b},
gD(a){return A.dn(this)},
j(a){return"Instance of '"+A.dp(this)+"'"},
gH(a){return A.bD(this)},
toString(){return this.j(this)}}
A.dW.prototype={
j(a){return""},
$iaT:1}
A.bu.prototype={
gp(a){return this.a.length},
j(a){var s=this.a
return s.charCodeAt(0)==0?s:s},
$ikm:1}
A.cO.prototype={
j(a){return"Expando:null"}}
A.e2.prototype={
gdJ(){var s=A.at(A.d(A.d(v.G.window).localStorage).getItem("auth.token"))
if(s==null||s.length===0)return null
return s}}
A.ec.prototype={
d3(){if(this.f)return
this.f=!0
A.hp(new A.em(this))},
cT(){var s,r,q,p,o,n,m,l,k,j=this,i=j.b
if(i==null)return
s=j.a
r=A.iG(s)
q=j.d
p=A.a5(t.N,t.k)
o=j.c
n=A.L(A.d(s.childNodes).length)>0?A.T(A.d(s.childNodes).item(0)):null
if(o!=null&&n!=null&&j.r){j.aY(n,i,p,o,s,"0",q)
while(A.L(A.d(s.childNodes).length)>1){m=A.T(A.d(s.childNodes).item(A.L(A.d(s.childNodes).length)-1))
if(m!=null)A.d(s.removeChild(m))
else break}}else{l=j.U(i,"0",q,p)
if(n!=null){A.d(s.replaceChild(l,n))
while(A.L(A.d(s.childNodes).length)>1){m=A.T(A.d(s.childNodes).item(A.L(A.d(s.childNodes).length)-1))
if(m!=null)A.d(s.removeChild(m))
else break}}else A.d(s.appendChild(l))}j.c=i
j.bL(r,s)
for(s=new A.J(q,A.v(q).h("J<1,2>")).gu(0);s.m();){k=s.d
if(!p.A(k.a))j.ak(k.b)}j.d=p
j.r=!0},
U(a,b,c,d){var s=this,r=t.A
r.a(c)
r.a(d)
A:{if(a instanceof A.aN){r=A.d(A.d(v.G.document).createTextNode(a.a))
break A}if(a instanceof A.b2){r=s.cH(a.a,b,c,d)
break A}if(a instanceof A.al){r=s.cG(a.a,a.b,a.c,b,c,d)
break A}if(a instanceof A.U){r=s.ag(a,b,c,d)
break A}if(a instanceof A.b1){r=s.ag(a.a,b,c,d)
break A}r=A.bl(A.dG("Unsupported FlintNode type: "+A.bD(a).j(0)))}return r},
cH(a,b,c,d){var s,r,q
t.U.a(a)
s=t.A
s.a(c)
s.a(d)
r=A.d(A.d(v.G.document).createElement("flint-fragment"))
r.setAttribute("style","display: contents;")
for(s=b+".",q=0;q<a.length;++q)A.d(r.appendChild(this.U(a[q],s+q,c,d)))
return r},
cG(a,b,c,d,e,f){var s,r,q,p
t.G.a(b)
t.U.a(c)
s=t.A
s.a(e)
s.a(f)
r=this.cF(a)
if(a==="select"){s=b.k(0,"value")
q=s==null?null:J.C(s)}else q=null
this.cv(r,b)
for(s=d+".",p=0;p<c.length;++p)A.d(r.appendChild(this.U(c[p],s+p,e,f)))
if(q!=null)r.value=q
return r},
cF(a){if(B.he.F(0,a))return A.d(A.d(v.G.document).createElementNS("http://www.w3.org/2000/svg",a))
return A.d(A.d(v.G.document).createElement(a))},
cC(a,b){return b},
ag(a,b,c,d){var s,r,q,p,o,n,m=this
t.dH.a(a)
s=t.A
s.a(c)
s.a(d)
r=m.cC(a,b)
q=c.k(0,r)
s=q!=null
if(s){p=q.a
if(p instanceof A.S)if(a instanceof A.S)if(A.bD(p)===A.bD(a))t.eh.a(q.a).ga1()}o=s&&A.bD(q.a)===A.bD(a)&&q.a.gaF()&&a.gaF()
n=o?q:new A.ci(a,A.d(A.d(v.G.document).createElement("flint-component")),A.a5(t.N,t.k))
if(s&&!o)m.ak(q)
d.i(0,r,n)
if(o)n.a.ae(a)
n.a.b1(new A.eg(m,n))
m.bK(n)
s=m.r&&o
p=n.a
if(s)p.a8()
else A.hp(p.gan())
return n.b},
d2(a){if(a.e)return
a.e=!0
A.hp(new A.el(this,a))},
bK(a){var s,r,q,p,o,n=this,m=a.d,l=A.a5(t.N,t.k),k=a.b,j=A.iG(k)
a.a.b8()
k.setAttribute("style","display: contents;")
s=n.bD(a.a.O())
r=a.c
q=A.L(A.d(k.childNodes).length)>0?A.T(A.d(k.childNodes).item(0)):null
if(r!=null&&q!=null&&a.f){n.aY(q,s,l,r,k,"c",m)
while(A.L(A.d(k.childNodes).length)>1){p=A.T(A.d(k.childNodes).item(A.L(A.d(k.childNodes).length)-1))
if(p!=null)A.d(k.removeChild(p))
else break}}else{k.textContent=""
A.d(k.appendChild(n.U(s,"c",m,l)))}a.c=s
n.bL(j,k)
for(k=new A.J(m,A.v(m).h("J<1,2>")).gu(0);k.m();){o=k.d
if(!l.A(o.a))n.ak(o.b)}a.sde(l)
a.f=!0},
aY(a,b,c,d,e,f,g){var s,r,q,p,o,n,m=this,l=t.A
l.a(g)
l.a(c)
if(d instanceof A.aN&&b instanceof A.aN){l=b.a
if(d.a!==l)a.textContent=l
return a}if(d instanceof A.b2&&b instanceof A.b2){l=A.w(a.tagName)
if(l.toLowerCase()==="flint-fragment"){m.bH(a,d.a,b.a,f,g,c)
return a}}if(d instanceof A.al&&b instanceof A.al){l=A.w(a.tagName)
s=b.a
if(l.toLowerCase()===s.toLowerCase()){l=b.b
m.cU(a,d.b,l)
m.bH(a,d.c,b.c,f,g,c)
if(s==="select"){l=l.k(0,"value")
r=l==null?null:J.C(l)
if(r!=null&&A.w(a.value)!==r)a.value=r}return a}}q=m.a5(d)
p=m.a5(b)
if(q!=null&&p!=null){o=m.ag(p,f,g,c)
if(o!==a)A.d(e.replaceChild(o,a))
return o}n=m.U(b,f,g,c)
A.d(e.replaceChild(n,a))
return n},
a5(a){if(a instanceof A.U)return a
if(a instanceof A.b1)return a.a
return null},
bH(a,b,c,d,e,f){var s,r,q,p,o,n,m,l=this,k=t.U
k.a(b)
k.a(c)
k=t.A
k.a(e)
k.a(f)
if(B.b.al(b,new A.ei(l))||B.b.al(c,new A.ej(l))){l.cW(a,b,c,d,e,f)
return}s=Math.min(b.length,c.length)
r=A.L(A.d(a.childNodes).length)
for(k=d+".",q=0;q<s;++q){p=k+q
if(q<r){o=A.T(A.d(a.childNodes).item(q))
if(o!=null){if(!(q<b.length))return A.G(b,q)
n=b[q]
if(!(q<c.length))return A.G(c,q)
l.aY(o,c[q],f,n,a,p,e)}}else{if(!(q<c.length))return A.G(c,q)
A.d(a.appendChild(l.U(c[q],p,e,f)))}}n=c.length
q=b.length
if(n>q)for(;q<c.length;++q)A.d(a.appendChild(l.U(c[q],k+q,e,f)))
else if(q>n)while(A.L(A.d(a.childNodes).length)>c.length){m=A.T(A.d(a.childNodes).item(A.L(A.d(a.childNodes).length)-1))
if(m!=null)A.d(a.removeChild(m))
else break}},
cW(a,b,c,d,e,f){var s,r,q,p,o,n,m,l,k=t.U
k.a(b)
k.a(c)
k=t.A
k.a(e)
k.a(f)
s=A.l([],t.eO)
for(k=d+".",r=0;r<c.length;++r){q=k+r
p=c[r]
o=this.a5(p)
if(o!=null)B.b.B(s,this.ag(o,q,e,f))
else B.b.B(s,this.U(p,q,e,f))}for(r=0;r<s.length;++r){n=s[r]
m=r<A.L(A.d(a.childNodes).length)?A.T(A.d(a.childNodes).item(r)):null
if(m!==n)if(m!=null)A.d(a.insertBefore(n,m))
else A.d(a.appendChild(n))}while(A.L(A.d(a.childNodes).length)>s.length){l=A.T(A.d(a.childNodes).item(A.L(A.d(a.childNodes).length)-1))
if(l!=null)A.d(a.removeChild(l))
else break}},
cU(a,b,c){var s,r,q,p,o=t.G
o.a(b)
o.a(c)
for(o=b.gJ(),o=o.gu(o);o.m();){s=o.gt()
r=s.a
q=s.b
if(q==null||J.Y(q,!1))continue
if(!c.A(r)||c.k(0,r)==null||J.Y(c.k(0,r),!1))this.d_(a,r,q)}for(o=c.gJ(),o=o.gu(o);o.m();){s=o.gt()
r=s.a
p=s.b
if(p==null||J.Y(p,!1))continue
if(!J.Y(b.k(0,r),p))this.br(a,r,p)}},
d_(a,b,c){var s
if(b==="_flintStyleCss"||b==="_flintMediaController"||b==="_flintCanvasController"||b==="_flintThreeSceneController")return
if(b==="className"){a.className=""
return}if(b==="style"){a.removeAttribute("style")
return}if(B.c.K(b,"on")){s=$.hu()
A.hA(a)
s=s.a.get(a)
if(s!=null)J.jO(s,B.c.bl(b,2).toLowerCase())
return}if(b==="value"){a.value=""
a.value=""
a.value=""
return}if(b==="checked"){a.checked=!1
a.removeAttribute("checked")
return}a.removeAttribute(b)},
br(a,b,c){var s,r=this
if(b==="_flintStyleCss"){r.cX(J.C(c))
return}if(b==="_flintMediaController")return
if(b==="_flintCanvasController")return
if(b==="_flintThreeSceneController")return
if(b==="className"){a.className=J.C(c)
return}if(b==="style"){r.cw(a,c)
return}if(r.ct(a,b,c))return
if(r.cu(a,b,c))return
if(B.c.K(b,"on")&&t.Z.b(c)){r.cQ(a,B.c.bl(b,2).toLowerCase(),c)
return}s=J.ak(c)
if(s.E(c,!0)){a.setAttribute(b,"")
return}a.setAttribute(b,s.j(c))},
cv(a,b){t.G.a(b).T(0,new A.ed(this,a))},
bL(a,b){if(a==null)return
if(!a.cb(b))A.hp(new A.ek(a,b))},
ak(a){var s
for(s=a.d,s=new A.b5(s,s.r,s.e,A.v(s).h("b5<2>"));s.m();)this.ak(s.d)
a.a.bh()},
ct(a,b,c){var s,r
if(b==="value"){s=J.C(c)
if(A.w(a.value)!==s)a.value=s
return!0}if(b==="checked"){r=J.ak(c)
a.checked=r.E(c,!0)
if(r.E(c,!0))a.setAttribute(b,"")
return!0}return!1},
cu(a,b,c){var s
if(b==="muted"){s=J.ak(c)
a.muted=s.E(c,!0)
if(s.E(c,!0))a.setAttribute(b,"")
return!0}if(b==="controls"){s=J.ak(c)
a.controls=s.E(c,!0)
if(s.E(c,!0))a.setAttribute(b,"")
return!0}if(b==="autoplay"){s=J.ak(c)
a.autoplay=s.E(c,!0)
if(s.E(c,!0))a.setAttribute(b,"")
return!0}if(b==="loop"){s=J.ak(c)
a.loop=s.E(c,!0)
if(s.E(c,!0))a.setAttribute(b,"")
return!0}if(b==="playsinline"){s=J.ak(c)
a.playsInline=s.E(c,!0)
if(s.E(c,!0))a.setAttribute(b,"")
return!0}return!1},
cX(a){var s,r,q,p
if(B.c.I(a).length===0)return
s="flint-style-"+B.c.gD(a)
r=this.e
if(r.F(0,s))return
r.B(0,s)
r=v.G
q=A.T(A.d(r.document).querySelector("head"))
if(q==null)return
p=A.d(A.d(r.document).createElement("style"))
p.setAttribute("data-flint-style-id",s)
p.textContent=a
A.d(q.appendChild(p))},
cw(a,b){var s,r
if(typeof b=="string"){a.setAttribute("style",b)
return}if(t.G.b(b)){s=b.gJ().bg(0,new A.ee())
r=s.$ti
a.setAttribute("style",new A.a2(s,r.h("c(1)").a(new A.ef()),r.h("a2<1,c>")).C(0,"; "))}},
cQ(a,b,c){var s,r,q,p=$.hu()
A.hA(a)
s=p.a
r=s.get(a)
if(r==null){r=A.a5(t.N,t.Z)
p.$ti.h("1?").a(r)
s.set(a,r)}q=r.A(b)
r.i(0,b,c)
if(!q)a.addEventListener(b,A.fV(new A.eh(a,b)))},
bD(a){var s
if(a instanceof A.x)return a
if(a instanceof A.U)return new A.b1(a)
s=a==null?null:J.C(a)
return new A.aN(s==null?"":s)}}
A.em.prototype={
$0(){var s=this.a
s.f=!1
s.cT()},
$S:0}
A.eg.prototype={
$0(){return this.a.d2(this.b)},
$S:0}
A.el.prototype={
$0(){var s=this.b
s.e=!1
this.a.bK(s)
if(s.f)s.a.a8()},
$S:0}
A.ei.prototype={
$1(a){this.a.a5(t.w.a(a))
return!1},
$S:13}
A.ej.prototype={
$1(a){this.a.a5(t.w.a(a))
return!1},
$S:13}
A.ed.prototype={
$2(a,b){A.w(a)
if(b==null||J.Y(b,!1))return
this.a.br(this.b,a,b)},
$S:32}
A.ek.prototype={
$0(){return this.a.cb(this.b)},
$S:0}
A.ee.prototype={
$1(a){return t.d.a(a).b!=null},
$S:5}
A.ef.prototype={
$1(a){t.d.a(a)
return a.a+": "+A.y(a.b)},
$S:4}
A.eh.prototype={
$1(a){var s,r,q
A.d(a)
s=$.hu()
r=this.a
A.hA(r)
r=s.a.get(r)
q=r==null?null:J.jJ(r,this.b)
if(q!=null)if(t.M.b(q))q.$0()
else q.$1(a)},
$S:8}
A.ci.prototype={
sde(a){this.d=t.A.a(a)}}
A.dI.prototype={
cb(a){var s,r,q=this,p=q.cL(a)
if(p==null)return!1
s=A.w(p.tagName).toLowerCase()
if(s==="input"){r=q.b
if(A.w(p.value)!==r)p.value=r
p.focus()
q.bM(p)
return!0}if(s==="textarea"){r=q.b
if(A.w(p.value)!==r)p.value=r
p.focus()
q.bM(p)
return!0}return!1},
cL(a){var s,r,q,p,o,n=this,m=n.cM(a)
if(m!=null)return m
s=n.c
if(s!=null){r=A.T(A.d(v.G.document).getElementById(s))
if(r!=null&&A.dX(a.contains(r))&&n.bz(r))return r}q=A.d(a.querySelectorAll(n.a))
for(s=t.m,p=0;p<A.L(q.length);++p){o=A.T(q.item(p))
if(s.b(o)&&n.bz(o))return o}return null},
cM(a){var s,r,q,p,o,n,m=null,l=this.f
if(l==null||l.length===0)return m
for(s=l.length,r=a,q=0;q<l.length;l.length===s||(0,A.ht)(l),++q,r=n){p=l[q]
o=A.d(r.childNodes)
if(p<0||p>=A.L(o.length))return m
n=A.T(o.item(p))
if(n==null)return m}s=this.bA(r,!0)
if(s)return r
return m},
bA(a,b){var s,r,q,p=this,o=A.w(a.tagName).toLowerCase()
if(o!==p.a)return!1
if(o==="input"){s=p.e
if(s!=null&&A.w(a.type)!==s)return!1
s=p.d
r=s==null
if(!r&&A.w(a.name)===s)return!0
s=p.c
q=s==null
if(!q&&A.w(a.id)===s)return!0
return b&&r&&q}if(o==="textarea"){s=p.d
r=s==null
if(!r&&A.w(a.name)===s)return!0
s=p.c
q=s==null
if(!q&&A.w(a.id)===s)return!0
return b&&r&&q}return!1},
bz(a){return this.bA(a,!1)},
bM(a){var s,r,q=this.r,p=this.w
if(q==null||p==null)return
try{s=A.w(a.tagName).toLowerCase()
if(J.Y(s,"input"))a.setSelectionRange(q,p)
else if(J.Y(s,"textarea"))a.setSelectionRange(q,p)}catch(r){}}}
A.U.prototype={
gaF(){return!1},
L(a){var s
t.M.a(a).$0()
s=this.b
if(s!=null)s.$0()},
b8(){if(this.c)return
this.c=!0},
W(){},
a8(){},
ae(a){},
bh(){},
b1(a){this.b=t.M.a(a)}}
A.S.prototype={
ga1(){if(!this.f)this.f=!0
return this.e},
gaF(){return!0},
b1(a){this.cl(t.M.a(a))
this.ga1()},
b8(){this.ga1()
this.cm()},
O(){this.ga1()
throw A.k(A.hN(A.bD(this).j(0)+" must override either build() or createState()."))},
W(){this.ga1()},
a8(){this.ga1()},
bh(){},
ae(a){this.d=A.v(this).h("S<S.0>").a(a).d}}
A.hm.prototype={
$1(a){return B.c.I(A.w(a)).length!==0},
$S:3}
A.hi.prototype={
$1(a){A.at(a)
return a!=null&&B.c.I(a).length!==0},
$S:18}
A.hj.prototype={
$1(a){A.at(a)
a.toString
return B.c.I(a)},
$S:38}
A.hr.prototype={
$1(a){t.d.a(a)
return a.b!=null&&a.a!=="_cssText"},
$S:5}
A.hs.prototype={
$1(a){t.d.a(a)
return a.a+": "+A.y(a.b)},
$S:4}
A.fY.prototype={
$1(a){t.dv.a(a)
return a.a+":"+A.hq(a.b.S())},
$S:20}
A.fZ.prototype={
$1(a){t.ce.a(a)
return a.a.c+":"+A.hq(a.b.S())},
$S:21}
A.h_.prototype={
$1(a){t.ah.a(a)
return a.a.b+":"+A.hq(a.b.S())},
$S:22}
A.h0.prototype={
$1(a){t.d.a(a)
return a.b!=null&&a.a!=="_cssText"},
$S:5}
A.h1.prototype={
$1(a){t.d.a(a)
return a.a+": "+A.y(a.b)+" !important"},
$S:4}
A.x.prototype={}
A.aN.prototype={}
A.b2.prototype={}
A.al.prototype={}
A.b1.prototype={}
A.bM.prototype={}
A.cR.prototype={}
A.h7.prototype={
$2(a,b){var s=0,r=A.j4(t.H),q,p=this,o,n,m,l,k,j
var $async$$2=A.j9(function(c,d){if(c===1)return A.iV(d,r)
for(;;)switch(s){case 0:j=new A.cR()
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
return A.hU(m,$async$$2)
case 5:l=d
case 4:if(b!==o.b){s=1
break}if(l==null)throw A.k(A.aU('Flint page "'+a.a+'" was not registered.'))
k=l.$1(a.b)
if(k==null)k=p.f.$1(a.a)
o=p.r
o.b=o.bD(k)
o.d3()
case 1:return A.iW(q,r)}})
return A.iX($async$$2,r)},
$S:23}
A.h6.prototype={
$0(){var s=0,r=A.j4(t.H),q,p=2,o=[],n=this,m,l,k,j,i,h
var $async$$0=A.j9(function(a,b){if(a===1){o.push(b)
s=p}for(;;)switch(s){case 0:j=n.a
i=++j.b
p=4
s=7
return A.hU(A.l1(n.b),$async$$0)
case 7:m=b
if(!J.Y(i,j.b)){s=1
break}n.c.setAttribute("data-flint-page",B.E.dh(m.a,null))
if(m.b!=null&&m.b.length!==0){j=A.d(v.G.document)
l=m.b
l.toString
j.title=l}s=8
return A.hU(n.d.$2(A.ik(m.a),i),$async$$0)
case 8:p=2
s=6
break
case 4:p=3
h=o.pop()
j=v.G
A.d(A.d(j.window).location).assign(A.w(A.d(A.d(j.window).location).pathname)+A.w(A.d(A.d(j.window).location).search))
s=6
break
case 3:s=2
break
case 6:case 1:return A.iW(q,r)
case 2:return A.iV(o.at(-1),r)}})
return A.iX($async$$0,r)},
$S:24}
A.h4.prototype={
$1(a){A.d(a)
this.a.$0()},
$S:8}
A.h5.prototype={
$1(a){A.d(a)
this.a.$0()},
$S:8}
A.fP.prototype={
$2(a,b){return new A.A(J.C(a),b,t.t)},
$S:11}
A.fT.prototype={
$1(a){var s,r,q,p,o,n,m,l=this,k=l.a
if(A.L(k.status)<200||A.L(k.status)>=300){l.b.b3(new A.b6("HTTP "+A.L(k.status)))
return}try{r=A.w(k.responseText)
q=A.d(A.d(v.G.document).createElement("div"))
q.innerHTML=r
p=A.T(q.querySelector(l.c))
if(p==null)p=A.T(q.querySelector("[data-flint-page]"))
o=p==null?null:A.at(p.getAttribute("data-flint-page"))
if(o==null||B.c.I(o).length===0)A.bl(A.aU("Missing data-flint-page payload in fetched page."))
n=B.E.b6(o,null)
if(!t.P.b(n))A.bl(A.aU("Invalid fetched Flint page payload."))
l.b.b2(new A.ck(n,A.lJ(r)))}catch(m){s=A.aL(m)
l.b.b3(s)}},
$S:7}
A.fU.prototype={
$1(a){this.a.b3(new A.b6("Navigation request failed."))},
$S:7}
A.ck.prototype={}
A.dt.prototype={
dD(a){this.$ti.h("~(1)").a(a)
this.b.B(0,a)
return new A.f8(this,a)},
ca(){var s,r,q
for(s=A.iu(this.b,!0,this.$ti.h("~(1)")),r=s.length,q=0;q<r;++q)s[q].$1(this.a)}}
A.f8.prototype={
$0(){return this.a.b.a_(0,this.b)},
$S:0}
A.bt.prototype={
gaF(){return!0},
O(){var s=this.y.a
return this.z.$1(s)},
W(){this.bt()},
a8(){this.bt()},
ae(a){var s=this.$ti
s.a(a)
this.y=a.y
this.z=s.h("u?(1)").a(a.z)},
bh(){var s=this.as
if(s!=null)s.$0()
this.Q=this.as=null},
bt(){var s,r=this
if(r.Q===r.y)return
s=r.as
if(s!=null)s.$0()
s=r.y
r.Q=s
r.as=s.dD(new A.f7(r))}}
A.f7.prototype={
$1(a){var s=this.a
s.$ti.c.a(a)
s.L(new A.f6())},
$S(){return this.a.$ti.h("~(1)")}}
A.f6.prototype={
$0(){},
$S:0}
A.bG.prototype={
dF(a){var s=A.at(A.d(A.d(v.G.window).localStorage).getItem(a))
if(s==null||s.length===0)return null
return B.E.b6(s,null)},
bf(a){var s=this.dF(a)
if(t.P.b(s))return s
if(t.I.b(s))return s.bd(0,new A.e5(),t.N,t.z)
return B.ai}}
A.e5.prototype={
$2(a,b){return new A.A(J.C(a),b,t.t)},
$S:11}
A.d9.prototype={}
A.dH.prototype={}
A.e.prototype={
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
b3=A.lB(b1)
b1=A.lr(b1)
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
c7=A.i(e5.bW,!0)
c8=A.i(e5.bX,!0)
c9=A.i(e5.bY,!0)
d0=A.i(e5.bZ,!0)
d1=A.i(e5.ao,!0)
d2=A.i(e5.c_,!0)
d3=A.i(e5.ap,!1)
d4=A.i(e5.c1,!0)
d5=A.i(e5.c2,!0)
d6=A.i(e5.aq,!1)
d7=e5.ar
if(d7!=null)d7=d7.n()
else d7=e6
d8=e5.b9
d8=d8==null?e6:d8.n()
if(d8==null)d8=e6
d9=e5.ba
d9=d9==null?e6:d9.n()
if(d9==null)d9=e6
e0=A.i(e5.c0,!0)
e1=A.i(e5.bb,!0)
e2=e5.au
e2=e2 instanceof A.a6?e2.n():A.i(e2,!1)
e3=t.N
e4=t.X
e4=A.aR(A.lM(A.aF(["padding",e7,"margin",s,"width",r,"height",q,"min-width",p,"max-width",o,"min-height",n,"max-height",m,"display",l,"gap",k,"align-items",j,"justify-items",i,"justify-content",h,"flex",g,"flex-direction",f,"flex-wrap",e,"flex-grow",d,"flex-shrink",c,"flex-basis",b,"grid-template-columns",a,"grid-template-rows",a0,"position",a1,"top",a2,"right",a3,"bottom",a4,"left",a5,"z-index",e5.go,"overflow",a6,"overflow-x",a7,"overflow-y",a8,"box-sizing",a9,"scroll-behavior",b0,"scrollbar-display",b2,"scrollbar-width",b3,"-ms-overflow-style",b1,"aspect-ratio",b4,"object-fit",b5,"transform",b6,"backdrop-filter",b7,"mask-image",b8,"font-family",b9,"font-size",c0,"font-weight",c1,"line-height",c2,"letter-spacing",c3,"color",c4,"text-align",null,"text-transform",c5,"text-decoration",c6,"text-overflow",c7,"white-space",c8,"word-break",c9,"overflow-wrap",d0,"cursor",d1,"resize",d2,"background",d3,"background-clip",d4,"-webkit-background-clip",d5,"border-radius",d6,"border",d7,"border-top",d8,"border-right",null,"border-bottom",d9,"border-left",null,"border-collapse",e0,"outline",e1,"box-shadow",e2,"opacity",e5.av,"transition",A.i(e5.aw,!0),"animation",A.i(e5.c3,!0),"will-change",A.i(e5.c4,!0)],e3,e4)),e3,e4)
e3=e5.aE
if(e3!=null)e4.G(0,e3)
return e4},
gbV(){var s=this,r=A.a5(t.r,t.x),q=s.aa
if(q!=null)r.i(0,B.av,q)
q=s.ab
if(q!=null)r.i(0,B.aw,q)
q=s.ac
if(q!=null)r.i(0,B.at,q)
q=s.ad
if(q!=null)r.i(0,B.au,q)
return r},
gbk(){var s=this,r=A.a5(t.N,t.x),q=s.a9
if(q!=null)r.i(0,":hover",q)
q=s.az
if(q!=null)r.i(0,":focus",q)
q=s.aA
if(q!=null)r.i(0,":focus-visible",q)
q=s.aB
if(q!=null)r.i(0,":active",q)
return r},
gcc(){var s=A.a5(t.W,t.x),r=this.aC
if(r!=null)s.i(0,B.C,r)
r=this.aD
if(r!=null)s.i(0,B.p,r)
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
g=d9.ax
if(g==null)g=d8.ax
f=d9.ay
if(f==null)f=d8.ay
e=d9.cy
if(e==null)e=d8.cy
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
b5=d9.ao
if(b5==null)b5=d8.ao
b6=d9.ap
if(b6==null)b6=d8.ap
b7=d9.aq
if(b7==null)b7=d8.aq
b8=d9.ar
if(b8==null)b8=d8.ar
b9=d9.b9
if(b9==null)b9=d8.b9
c0=d9.ba
if(c0==null)c0=d8.ba
c1=d9.bb
if(c1==null)c1=d8.bb
c2=d9.au
if(c2==null)c2=d8.au
c3=d9.av
if(c3==null)c3=d8.av
c4=d9.aw
if(c4==null)c4=d8.aw
c5=d9.a9
if(c5!=null){c6=d8.a9
if(c6!=null)c5=c6.Z(c5)}else c5=d8.a9
c6=d9.az
if(c6==null)c6=d8.az
c7=d9.aA
if(c7==null)c7=d8.aA
c8=d9.aB
if(c8==null)c8=d8.aB
c9=d9.aC
if(c9==null)c9=d8.aC
d0=d9.aD
if(d0==null)d0=d8.aD
d1=d9.aa
if(d1==null)d1=d8.aa
d2=d9.ab
if(d2==null)d2=d8.ab
d3=d9.ac
if(d3==null)d3=d8.ac
d4=d9.ad
if(d4==null)d4=d8.ad
d5=d8.aE
d6=d5==null
if(d6&&d9.aE==null)d5=null
else{d7=t.N
d7=A.a5(d7,d7)
if(!d6)d7.G(0,d5)
d5=d9.aE
if(d5!=null)d7.G(0,d5)
d5=d7}return A.a(c8,i,d8.c3,d8.p1,a7,b6,d8.c1,b8,c0,d8.c0,d8.dn,d8.dl,d8.dm,b9,a,a3,d8.ds,b3,b5,d5,d0,d8.dr,k,d8.du,d8.at,d8.cx,g,d8.ch,d8.CW,f,c6,c7,a8,a9,b0,j,d8.dq,e,d8.db,p,c5,d8.dv,h,d8.Q,a0,b2,d3,c9,b1,r,d8.R8,l,n,d2,m,o,a5,c3,c1,a2,d8.bZ,d8.k1,d8.k2,s,d,b7,d8.c_,b,a4,d8.ok,d8.dt,c2,d1,d8.xr,b4,d8.bW,d8.y1,c,a6,c4,d8.c2,d8.bX,q,d8.c4,d8.bY,d4,a1)}}
A.cV.prototype={
j(a){return this.a}}
A.e3.prototype={
j(a){return this.a}}
A.cW.prototype={
j(a){return this.a}}
A.a0.prototype={
n(){var s=A.i(this.a,!1),r=this.b
if(r==null)return s
return s+" "+A.l6(r)}}
A.aC.prototype={
N(){return"Breakpoint."+this.b}}
A.dC.prototype={
gb5(){var s,r,q,p,o,n=A.a5(t.N,t.X)
for(s=this.a.gJ(),s=s.gu(s);s.m();){r=s.gt()
q=r.a
q=B.c.I(A.cB(q,".","-"))
p=A.dq("[^a-zA-Z0-9_-]+",!0,!1)
q=A.cB(q,p,"-")
p=A.dq("^-+|-+$",!0,!1)
o=A.cB(q,p,"")
q=o.length===0?"style":o
n.i(0,"--"+q,r.b)}return n}}
A.am.prototype={
N(){return"FlintThemeMode."+this.b}}
A.b.prototype={
n(){var s="var(--"+A.lw(A.cB(this.a,".","-")),r=this.b
if(r==null)return s+")"
return s+", "+A.i(r,!1)+")"},
j(a){return this.n()}}
A.cS.prototype={
gb0(){var s,r,q,p,o,n=this,m="surface",l="flint-color.surface",k="surfaceMuted",j="flint-color.surfaceMuted",i="surfaceBorder",h="flint-color.surfaceBorder",g="text",f="flint-color.text",e="muted",d="color.mutedText",c="color.navText",b="color.docsText",a="color.surfaceInverse",a0="color.textInverse",a1=t.N,a2=t.X,a3=A.a5(a1,a2)
for(s=n.b,r=s.gJ(),q=r.$ti,r=new A.ab(r.a(),q.h("ab<1>")),q=q.c;r.m();){p=r.b
if(p==null)p=q.a(p)
a3.i(0,"color."+p.a,p.b)}for(r=n.c.gJ(),q=r.$ti,r=new A.ab(r.a(),q.h("ab<1>")),q=q.c;r.m();){p=r.b
if(p==null)p=q.a(p)
a3.i(0,"space."+p.a,p.b)}for(r=n.d.gJ(),q=r.$ti,r=new A.ab(r.a(),q.h("ab<1>")),q=q.c;r.m();){p=r.b
if(p==null)p=q.a(p)
a3.i(0,"radius."+p.a,p.b)}for(r=n.e.gJ(),q=r.$ti,r=new A.ab(r.a(),q.h("ab<1>")),q=q.c;r.m();){p=r.b
if(p==null)p=q.a(p)
a3.i(0,"shadow."+p.a,p.b)}for(r=B.dO.gJ(),q=r.$ti,r=new A.ab(r.a(),q.h("ab<1>")),q=q.c;r.m();){p=r.b
if(p==null)p=q.a(p)
a3.i(0,"font."+p.a,p.b)}a3.G(0,B.a)
o=A.a5(a1,a2)
if(s.A(m)&&!a3.A(l)){o.i(0,l,s.k(0,m))
o.i(0,"flint-color.panel",s.k(0,m))}if(s.A(k)&&!a3.A(j)){o.i(0,j,s.k(0,k))
o.i(0,"flint-color.panelMuted",s.k(0,k))}if(s.A(i)&&!a3.A(h)){o.i(0,h,s.k(0,i))
o.i(0,"flint-color.line",s.k(0,i))}if(s.A(g)&&!a3.A(f)){o.i(0,f,s.k(0,g))
o.i(0,"flint-color.ink",s.k(0,g))}if(s.A(e)){if(!a3.A(d))o.i(0,d,s.k(0,e))
if(!a3.A(c))o.i(0,c,s.k(0,e))}if(s.A(g)&&!a3.A(b))o.i(0,b,s.k(0,g))
if(s.A(g)&&!a3.A(a)){o.i(0,a,s.k(0,g))
o.i(0,"color.tooltipBackground",s.k(0,g))}if(s.A(m)&&!a3.A(a0)){o.i(0,a0,s.k(0,m))
o.i(0,"color.tooltipText",s.k(0,m))}a1=A.aR(a3,a1,a2)
a1.G(0,o)
return new A.dC(a1)}}
A.eo.prototype={}
A.a1.prototype={
gck(){var s=this.a
if(typeof s=="number")return A.y(s)+"%"
return J.C(s)}}
A.aH.prototype={
gam(){var s=this.b,r=A.a3(s),q=r.h("O<1,c>"),p=new A.O(s,r.h("c(1)").a(new A.fc()),q).bm(0,q.h("Q(ac.E)").a(new A.fd())).C(0,"\n")
if(p.length===0)return""
return"@keyframes "+this.a+" {\n"+p+"\n}"}}
A.fc.prototype={
$1(a){var s
t.fo.a(a)
s=A.i8(a.b.S())
if(s.length===0)return""
return"  "+a.gck()+" { "+s+"; }"},
$S:27}
A.fd.prototype={
$1(a){return A.w(a).length!==0},
$S:3}
A.f1.prototype={
gam(){var s,r,q,p,o=this,n=o.b,m=o.c
if(m==null)n=null
else{s=m.c===B.p?m.b:m.a
n=s}s=A.l([],t.s)
if(n!=null)s.push(o.aL(":root",n.gb0().gb5()))
r=m!=null
if(r)s.push(o.aL(':root[data-theme="light"], [data-theme="light"]',m.a.gb0().gb5()))
if(r)s.push(o.aL(':root[data-theme="dark"], [data-theme="dark"]',m.b.gb0().gb5()))
m=o.r
if(m!=null)s.push(o.a3("*",m))
m=o.e
if(m!=null)s.push(o.a3("html",m))
m=o.f
if(m!=null)s.push(o.a3("body",m))
m=o.w
if(m!=null)s.push(o.a3("a",m))
for(m=B.ek.gJ(),r=m.$ti,m=new A.ab(m.a(),r.h("ab<1>")),r=r.c;m.m();){q=m.b
if(q==null)q=r.a(q)
s.push(o.a3(q.a,q.b))}for(m=o.y,r=m.length,p=0;p<m.length;m.length===r||(0,A.ht)(m),++p)s.push(m[p].gam())
return new A.ae(s,t.h.a(new A.f2()),t.B).C(0,"\n")},
a3(a,b){var s,r=b.S(),q=A.i8(t.G.a(r)),p=A.lA(a,r.k(0,"scrollbar-display"))
if(B.c.I(q).length===0)return p
s=A.l([a+" { "+q+"; }"],t.s)
if(p.length!==0)s.push(p)
return B.b.C(s,"\n")},
aL(a,b){var s=A.i8(t.G.a(b))
if(B.c.I(s).length===0)return""
return a+" { "+s+"; }"}}
A.f2.prototype={
$1(a){return B.c.I(A.w(a)).length!==0},
$S:3}
A.hn.prototype={
$1(a){var s
t.d.a(a)
if(a.b!=null){s=a.a
s=s!=="_cssText"&&s!=="scrollbar-display"}else s=!1
return s},
$S:5}
A.ho.prototype={
$1(a){var s
t.d.a(a)
s=a.a
return s+": "+A.i(a.b,B.hd.F(0,s))},
$S:4}
A.r.prototype={
n(){var s,r,q,p,o=this,n=o.a
n=A.i(n==null?0:n,!1)
s=o.b
s=A.i(s==null?0:s,!1)
r=o.c
r=A.i(r==null?0:r,!1)
q=o.d
p=A.l([n,s,r,A.i(q==null?0:q,!1)],t.s)
if(B.b.dk(p,new A.ea(p)))return B.b.gc5(p)
n=p[0]
s=p[2]
if(n===s&&p[1]===p[3])return n+" "+p[1]
r=p[1]
if(r===p[3])return n+" "+r+" "+s
return B.b.C(p," ")}}
A.ea.prototype={
$1(a){return A.w(a)===B.b.gc5(this.a)},
$S:3}
A.X.prototype={
j(a){return this.a}}
A.bN.prototype={
j(a){return this.a}}
A.cX.prototype={
j(a){return this.a}}
A.au.prototype={
n(){var s=this.c
if(s==="none")return"none"
return A.i(this.a,!1)+" "+s+" "+A.i(this.b,!1)},
j(a){return this.n()}}
A.a6.prototype={
n(){var s,r=this
if(r===B.hf)return"none"
s=A.l([],t.s)
s.push(A.i(0,!1))
s.push(A.i(r.b,!1))
s.push(A.i(r.c,!1))
s.push(A.i(r.d,!1))
s.push(A.i(r.e,!1))
return B.b.C(s," ")}}
A.ao.prototype={
j(a){return this.a}}
A.fe.prototype={
$1(a){return t.dl.a(a).a},
$S:28}
A.fb.prototype={
j(a){return this.a}}
A.cT.prototype={
j(a){return this.a}}
A.e4.prototype={
j(a){return"border-box"}}
A.f3.prototype={
j(a){return"smooth"}}
A.e9.prototype={
j(a){return this.a}}
A.dl.prototype={
j(a){return this.a}}
A.fg.prototype={
j(a){return"none"}}
A.eb.prototype={
j(a){return"wrap"}}
A.fh.prototype={
j(a){return this.a}}
A.az.prototype={
j(a){return this.a}}
A.ff.prototype={
$1(a){return t.bc.a(a).a},
$S:29}
A.hJ.prototype={
j(a){return this.a}}
A.b_.prototype={
N(){return"Display."+this.b}}
A.cQ.prototype={
N(){return"FlexDirection."+this.b}}
A.e0.prototype={
N(){return"AlignItems."+this.b}}
A.bW.prototype={
N(){return"JustifyContent."+this.b}}
A.c6.prototype={
N(){return"Position."+this.b}}
A.bn.prototype={}
A.bp.prototype={
ae(a){var s=this
t.gB.a(a)
s.y=a.y
s.z=a.z
s.Q=a.Q
s.as=a.as
s.at=a.at
s.sbe(a.ax)
s.ay=!0},
W(){this.bT()},
a8(){this.bT()},
bT(){var s=A.d(v.G.document),r=this.z,q=A.T(s.getElementById(r))
if(q==null)return
q.innerHTML=this.y},
O(){var s=this,r=A.aR(s.ax,t.N,t.X),q=s.z
r.i(0,"id",q)
return new A.q("div",A.m(r,s.as,s.at,B.a,B.a),A.o(null,B.h))},
sbe(a){this.ax=t.G.a(a)}}
A.f5.prototype={}
A.ag.prototype={}
A.D.prototype={}
A.cZ.prototype={}
A.eu.prototype={
$1(a){return new A.al("path",t.fd.a(a).b,B.af)},
$S:30}
A.q.prototype={}
A.d_.prototype={}
A.d8.prototype={}
A.dr.prototype={}
A.dD.prototype={
N(){return"Tone."+this.b}}
A.e7.prototype={
N(){return"ComponentSize."+this.b}}
A.bH.prototype={
N(){return"ButtonVariant."+this.b}}
A.en.prototype={
d7(){var s=this.c
if(this.b==null||s==null||s.length===0)return null
return A.lI(A.at(A.d(A.d(v.G.window).localStorage).getItem(s)))},
d8(){var s,r
try{s=A.dX(A.d(A.d(v.G.window).matchMedia("(prefers-color-scheme: dark)")).matches)?B.p:B.C
return s}catch(r){return null}},
bq(a){var s,r=A.T(A.d(v.G.document).documentElement)
if(r!=null)r.setAttribute("data-theme",a.c)
s=this.d
if(s!=null)s.setAttribute("data-theme",a.c)}}
A.cC.prototype={
O(){var s,r,q,p,o,n,m,l=null,k="color.muted",j=[]
for(s=this.y,r=l,q=0;q<20;++q){p=B.dq[q]
o=p.a
n=p.c
if(n!==r){j.push(new A.al("p",A.m(B.a,l,new A.n(B.a6,B.bM,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,10,700,l,l,new A.b(k,l),l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l),B.a,B.a),A.o(n,B.h)))
r=n}m=o===s?new A.n(new A.r(8,12,8,12),l,l,l,l,l,l,l,B.k,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,13,600,l,l,new A.b("color.primary",l),l,l,l,l,l,l,l,l,l,new A.e("rgba(5, 150, 105, 0.08)"),8,l,new A.au(1,new A.e("rgba(5, 150, 105, 0.2)"),"solid"),l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,B.a5,l,l,l,l,l):new A.n(B.A,l,l,l,l,l,l,l,B.k,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,13,l,l,l,new A.b(k,l),l,l,l,l,l,l,l,l,l,l,8,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l)
j.push(A.ax(p.b,B.h,m,"/fullstack/api/"+o,l))}s=A.a(l,l,l,l,l,new A.b("color.panel",l),l,A.a7(new A.b("color.line",l),"solid",1),l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,2,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,0,l,l,l,l,l,l,l,B.a7,l,12,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,new A.X("100%"),l,l,l,l)
p=A.a(l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,B.i,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l)
return new A.q("div",A.m(B.a,l,s.Z(p),B.a,B.a),A.o(l,j))}}
A.cY.prototype={
O(){var s,r=null,q=A.a(r,r,r,r,r,new A.b("color.panel",r),r,A.a7(new A.b("color.line",r),"solid",1),r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,2,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,0,r,r,r,r,r,r,r,B.a7,r,12,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,new A.X("100%"),r,r,r,r),p=A.a(r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,B.i,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r)
q=q.Z(p)
p=[]
for(s=0;s<10;++s)p.push(this.d6(B.dc[s]))
return new A.q("div",A.m(B.a,r,q,B.a,B.a),A.o(r,p))},
d6(a1){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=this,d=null,c="/fullstack/guides/",b="color.primary",a="rgba(5, 150, 105, 0.08)",a0="color.muted"
t.g4.a(a1)
s=a1.a
r=a1.b
q=a1.c
if(q==null){p=s===e.y?A.a(d,d,d,d,d,new A.e(a),d,A.a7(new A.e("rgba(5, 150, 105, 0.2)"),"solid",1),d,d,d,d,d,d,d,d,d,new A.b(b,d),d,d,B.a5,d,B.k,d,d,d,d,d,d,d,d,d,d,13,600,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,new A.r(8,12,8,12),d,8,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d):A.a(d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,new A.b(a0,d),d,d,d,d,B.k,d,d,d,d,d,d,d,d,d,d,13,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,B.A,d,8,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d)
return A.ax(r,B.h,p,c+s,d)}o=e.Q.k(0,s)===!0
p=J.hb(q)
n=p.al(q,new A.es(e))
m=A.a(d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,B.i,d,d,d,d,d,d,d,d,d,d,d,d,2,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d)
l=n?600:500
k=n?new A.b(b,d):new A.b(a0,d)
l=A.a(d,B.d,d,d,d,new A.e("rgba(0, 0, 0, 0)"),d,B.ap,d,d,d,d,d,d,d,d,d,k,d,d,d,d,B.e,d,d,d,d,d,d,d,d,d,d,13,l,6,d,d,d,d,d,d,B.d7,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,B.A,d,8,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,new A.X("100%"),d,d,d,d)
k=A.K(r,A.a(d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,B.k,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d))
l=[A.aZ(d,[k,A.aw(B.cy,n?new A.b(b,d):new A.b(a0,d),14)],l,new A.et(e,o,s),B.a,B.u,B.ax)]
if(o){k=A.a(d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,B.i,d,d,d,d,d,d,d,d,d,d,d,d,1,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,new A.r(d,d,d,12),d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d)
j=[]
for(p=p.gu(q),i=e.y;p.m();){h=p.gt()
g=h.a
f=g===i?new A.n(new A.r(6,12,6,12),d,d,d,d,d,d,d,B.k,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,12,600,d,d,new A.b(b,d),d,d,d,d,d,d,d,d,d,new A.e(a),6,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,B.by,d,d,d,d,d):new A.n(B.bY,d,d,d,d,d,d,d,B.k,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,12,d,d,d,new A.b(a0,d),d,d,d,d,d,d,d,d,d,d,6,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d)
j.push(A.ax(h.b,B.h,f,c+g,d))}l.push(new A.q("div",A.m(B.a,d,k,B.a,B.a),A.o(d,j)))}return new A.q("div",A.m(B.a,d,m,B.a,B.a),A.o(d,l))}}
A.es.prototype={
$1(a){return t.fz.a(a).a===this.a.y},
$S:31}
A.et.prototype={
$1(a){var s
A.ai(a)
s=this.a
return s.L(new A.er(s,this.b,this.c))},
$S:1}
A.er.prototype={
$0(){var s=!this.b
this.a.Q.i(0,this.c,s)
return s},
$S:0}
A.bv.prototype={
gbx(){var s=this.y.k(0,"contentHtml")
s=s==null?null:J.C(s)
return s==null?"":s},
O(){var s,r,q,p,o,n,m,l,k=this,j=null,i="solid",h="div",g="Components",f="#a-component-is-a-dart-class",e="HtmlContent",d="100%",c="color.line",b="color.panel",a="color.text",a0="color.muted",a1="color.primary",a2=A.a(j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,B.i,j,j,j,j,j,j,j,j,j,j,j,j,22,j,j,j,j,j,j,j,j,j,j,j,j,j,new A.r(j,B.D,j,B.D),j,j,1040,A.a(j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,28,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,new A.r(48,18,48,18),j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j),j,j,j,j,j,j,j,j,j,new A.r(34,14,34,14),j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,new A.X(d),j,j,j,j),a3=A.a7(new A.b(c,j),i,1),a4=t.f
a3=A.a(j,j,j,j,j,A.cH(A.l([A.hB(135,A.l([new A.a0(new A.e("rgba(52, 211, 153, 0.18)"),0),new A.a0(new A.e("rgba(14, 165, 233, 0.12)"),52),new A.a0(new A.b(b,j),100)],a4)),new A.b(b,j)],a4)),j,a3,j,j,j,j,j,j,j,j,j,j,j,j,j,j,B.i,j,j,j,j,j,j,j,j,j,j,j,j,26,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,B.bV,j,24,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j)
a4=A.a(j,B.d,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,B.e,j,j,j,j,j,j,B.w,j,j,j,j,j,24,j,j,j,j,j,j,B.r,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j)
s=A.a(j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,B.i,j,j,j,j,j,j,j,j,j,j,j,j,14,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,680,j,j,0,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j)
r=A.a(j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,B.e,j,j,j,j,j,j,B.w,j,j,j,j,j,10,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j)
r=A.aa([k.bF("Flint UI"),k.bF("Dart components")],r)
q=A.dY("h1","Build browser UI with Dart components.",j,B.a,B.a,A.a(j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,new A.b(a,j),j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,34,760,j,j,j,j,j,j,j,j,j,j,j,j,j,1.08,B.j,j,j,j,A.a(j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,42,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j),j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j))
p=A.b7("Flint UI keeps components, state, events, styling, server props, and trusted HTML rendering inside the Dart ecosystem.",A.a(j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,new A.b(a0,j),j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,16,j,j,j,j,j,j,j,j,j,j,j,j,j,j,1.72,B.j,j,j,660,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j))
s=A.m(B.a,j,s,B.a,B.a)
p=A.o(j,[r,q,p])
q=A.a(j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,B.i,j,j,j,j,j,j,j,j,j,j,j,j,12,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,A.a(j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,290,j,j,j,j),j,0,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,new A.X(d),j,j,j,j)
r=A.a(j,j,j,j,j,new A.b(b,j),j,A.a7(new A.b(c,j),i,1),j,j,j,j,j,j,j,j,j,j,j,j,j,j,B.i,j,j,j,j,j,j,j,j,j,j,j,j,13,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,B.H,j,16,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j)
o=A.a(j,B.d,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,B.e,j,j,j,j,j,j,j,j,j,j,j,j,8,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j)
o=A.aa([A.aw(B.cr,new A.b(a1,j),16),A.K("Pure Dart UI",A.a(j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,new A.b(a1,j),j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,12,800,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j))],o)
n=A.a(j,j,j,j,j,new A.b("color.panelStrong",j),j,A.a7(new A.b(c,j),i,1),j,j,j,j,j,j,j,j,j,j,j,j,j,j,B.i,j,j,j,j,j,j,j,j,j,j,j,j,8,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,B.bN,j,12,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j)
m=A.K("class Counter extends Component",A.a(j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,new A.b(a,j),j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,12,800,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j))
l=A.K("setState(() => count++)",A.a(j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,new A.b(a0,j),j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,12,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j))
n=A.m(B.a,j,n,B.a,B.a)
l=A.o(j,[m,l])
m=A.b7("The public API teaches Component, View, DartStyle, and state without exposing internal nodes.",A.a(j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,new A.b(a0,j),j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,12,j,j,j,j,j,j,j,j,j,j,j,j,j,j,1.6,B.j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j))
r=A.m(B.a,j,r,B.a,B.a)
m=A.o(j,[o,new A.q(h,n,l),m])
a4=A.aa([new A.q(h,s,p),new A.q(h,A.m(B.a,j,q,B.a,B.a),A.o(j,[new A.q(h,r,m)]))],a4)
m=A.a(j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,B.e,j,j,j,j,j,j,B.w,j,j,j,j,j,10,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j)
m=A.aa([k.aT(g,f),k.aT("State","#state-updates-with-setstate"),k.aT(e,"#render-trusted-html")],m)
a3=A.m(B.a,j,a3,B.a,B.a)
m=A.o(j,[a4,m])
a4=A.fW(240,!1)
r=A.fW(B.cq,!1)
r=A.a(j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,B.i,j,j,j,j,j,j,j,j,j,j,j,j,14,j,B.cp,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,A.a(j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,new A.cX("repeat("+A.fW("auto-fit",!0)+", "+A.fW(new A.bN("minmax("+a4+", "+r+")"),!1)+")"),j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j),j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j)
a4=k.ah(B.cw,g,"Build screens from Dart classes with a simple View build method.",B.z)
q=k.ah(B.cz,"State","Preserve component state and receive new constructor values with updateFrom.",B.b_)
p=k.ah(B.cs,"DartStyle","Keep layout, spacing, colors, and responsive rules beside the component.",B.aZ)
s=k.ah(B.cx,e,"Render trusted Markdown HTML without manual document selectors in app code.",B.aK)
r=A.m(B.a,j,r,B.a,B.a)
s=A.o(j,[a4,q,p,s])
p=A.a(j,j,j,j,j,new A.b(b,j),j,A.a7(new A.b(c,j),i,1),j,j,j,j,j,j,j,j,j,j,j,j,j,j,B.i,j,j,j,j,j,j,j,j,j,j,j,j,20,j,j,j,j,j,j,j,j,j,j,j,j,j,B.a9,j,j,880,A.a(j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,new A.r(26,26,26,26),j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j),j,j,j,j,j,B.eA,j,j,j,B.H,j,20,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,new A.X(d),j,j,j,j)
q=A.a(j,B.d,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,B.e,j,j,j,j,j,j,B.w,j,j,j,j,j,12,j,j,j,j,j,j,B.r,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j)
a4=A.a(j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,B.i,j,j,j,j,j,j,j,j,j,j,j,j,5,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j)
l=A.dY("h2","UI documentation",j,B.a,B.a,A.a(j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,new A.b(a,j),j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,24,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,B.j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j))
n=A.b7("Components, props, state, styling, page registration, client requests, and trusted HTML.",A.a(j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,new A.b(a0,j),j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,13,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,B.j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j))
a4=A.m(B.a,j,a4,B.a,B.a)
n=A.o(j,[l,n])
l=A.a(j,B.d,j,j,j,new A.e("rgba(52, 211, 153, 0.1)"),j,A.a7(new A.e("rgba(52, 211, 153, 0.36)"),i,1),j,j,j,j,j,j,j,j,j,j,j,j,j,j,B.l,j,j,j,j,j,j,j,j,j,j,j,j,7,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,new A.r(9,13,9,13),j,10,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j)
q=[A.aa([new A.q(h,a4,n),A.ax(j,[A.K("Start reading",A.a(j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,new A.b(a1,j),j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,12,800,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j)),A.aw(B.cu,new A.b(a1,j),14)],l,f,j)],q)]
if(k.gbx().length===0)q.push(A.b7("The Flint UI guide is being written.",A.a(j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,new A.b(a0,j),j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j)))
else q.push(new A.bp(k.gbx(),"ui-content","api-md markdown-body",B.en,j))
a4=A.m(B.a,j,p,B.a,B.a)
q=A.o(j,q)
return new A.cc(k.y,new A.q(h,A.m(B.a,j,a2,B.a,B.a),A.o(j,[new A.q(h,a3,m),new A.q(h,r,s),new A.q(h,a4,q)])),j)},
ah(a,b,c,d){var s=null,r=A.a(s,s,s,s,s,new A.b("color.panel",s),s,A.a7(new A.b("color.line",s),"solid",1),s,s,s,s,s,s,s,s,s,s,s,s,s,s,B.i,s,s,s,s,s,s,s,s,s,s,s,s,12,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,B.H,s,16,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s),q=A.aw(a,d,20),p=A.dY("h3",b,s,B.a,B.a,A.a(s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,new A.b("color.text",s),s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,17,s,s,s,s,s,s,s,s,s,s,s,s,s,s,1.25,B.j,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s)),o=A.b7(c,A.a(s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,new A.b("color.muted",s),s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,13,s,s,s,s,s,s,s,s,s,s,s,s,s,s,1.65,B.j,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s))
return new A.q("div",A.m(B.a,s,r,B.a,B.a),A.o(s,[q,p,o]))},
aT(a,b){var s=null
return A.ax(a,B.h,A.a(s,B.d,s,s,s,new A.b("color.panel",s),s,A.a7(new A.b("color.line",s),"solid",1),s,s,s,s,s,s,s,s,s,new A.b("color.muted",s),s,s,s,s,B.l,s,s,s,s,s,s,s,s,s,s,13,800,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,B.c0,s,10,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s),b,s)},
bF(a){var s=null,r=A.a(s,s,s,s,s,new A.e("rgba(5, 150, 105, 0.08)"),s,A.a7(new A.e("rgba(5, 150, 105, 0.28)"),"solid",1),s,s,s,s,s,s,s,s,s,s,s,s,B.bp,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,new A.r(5,10,5,10),s,999,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,new A.X("max-content"),s,s,s,s),q=A.K(a,A.a(s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,new A.b("color.primary",s),s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,11,800,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s))
return new A.q("div",A.m(B.a,s,r,B.a,B.a),A.o(s,[q]))}}
A.cP.prototype={
gb_(){var s=this.d.k(0,"flashSuccess")
s=s==null?null:J.C(s)
return s==null?"":s},
gaN(){var s=this.d.k(0,"flashError")
s=s==null?null:J.C(s)
return s==null?"":s},
O(){var s,r,q,p,o=this,n=null
if(o.gb_().length===0&&o.gaN().length===0)return A.hd("span",[],A.a5(t.N,t.X))
s=$.jG()
r=[]
if(o.gb_().length!==0){q=$.jF()
p=A.b7(o.gb_(),$.ic())
r.push(new A.q("div",A.m(B.a,n,q,B.a,B.a),A.o(n,[p])))}if(o.gaN().length!==0){q=$.jC()
p=A.b7(o.gaN(),$.ic())
r.push(new A.q("div",A.m(B.a,n,q,B.a,B.a),A.o(n,[p])))}return new A.q("div",A.m(B.a,n,s,B.a,B.a),A.o(n,r))}}
A.cU.prototype={
O(){var s,r,q=null,p="div",o="100%",n="color.line",m="color.muted",l=A.a(q,q,q,q,q,new A.b("color.panel",q),q,q,q,q,q,q,q,A.a7(new A.b(n,q),"solid",1),q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,B.bW,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,new A.X(o),q,q,q,q),k=A.a(q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,B.e,q,q,q,B.O,q,q,q,q,q,q,q,q,36,q,q,q,q,q,q,q,q,q,q,q,q,q,B.a9,q,q,1152,q,q,q,q,q,q,q,q,q,q,B.c4,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,new A.X(o),q,q,q,q),j=A.a(q,B.d,q,q,q,new A.e("rgba(16, 185, 129, 0.12)"),q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,B.e,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,38,q,q,B.t,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,8,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,38,q,q,q,q),i=A.jc(26)
j=A.m(B.a,q,j,B.a,B.a)
i=A.o(q,[i])
s=A.K("Flint Dart",A.a(q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,new A.b("color.text",q),q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,16,900,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q))
r=A.K("Full-Stack Dart Framework & Ecosystem",A.a(q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,new A.b(m,q),q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,11,700,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q))
r=A.aa([new A.q(p,j,i),new A.q(p,A.m(B.a,q,B.bK,B.a,B.a),A.o(q,[s,r]))],B.br)
s=A.b7("Build production backends, reactive Web UI, typed Dart/Flutter clients, AI agents, and native MCP servers in one unified Dart stack.",A.a(q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,new A.b(m,q),q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,13,q,q,q,q,q,q,q,q,q,q,q,q,q,q,1.6,B.j,q,q,380,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q))
i=t.L
i=A.aa([new A.q(p,A.m(B.a,q,B.bJ,B.a,B.a),A.o(q,[r,s])),this.aU("Flint Packages",A.l([B.eM,B.eZ,B.eH,B.eL,B.f1,B.f5,B.fo],i)),this.aU("Updates & Resources",A.l([B.eO,B.eY,B.fG,B.ff,B.fz],i)),this.aU("Community",A.l([B.fd,B.fE,B.f4,B.eU,B.f6],i))],B.bz)
s=A.a(q,B.d,q,q,q,q,q,q,q,q,q,q,q,A.a7(new A.b(n,q),"solid",1),q,q,q,q,q,q,q,q,B.e,q,q,q,q,q,q,B.w,q,q,q,q,q,14,q,q,q,q,q,q,B.r,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,B.bU,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,new A.X(o),q,q,q,q)
r=A.K("Copyright 2026 Flint Dart. Maintained by Eulogia Technologies.",A.a(q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,new A.b(m,q),q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,12,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q))
j=A.aa([A.K("v1.6.8",A.a(q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,new A.b(m,q),q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,12,600,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q)),A.K("\u2022",A.a(q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,new A.b(m,q),q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,10,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q)),A.K("MIT License",A.a(q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,new A.b(m,q),q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,12,600,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q)),A.K("\u2022",A.a(q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,new A.b(m,q),q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,10,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q)),A.K("Built with Dart",A.a(q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,new A.b(m,q),q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,12,600,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q))],B.bw)
s=A.m(B.a,q,s,B.a,B.a)
j=A.o(q,[r,j])
k=A.m(B.a,q,k,B.a,B.a)
j=A.o(q,[i,new A.q(p,s,j)])
return new A.q(p,A.m(B.a,q,l,B.a,B.a),A.o(q,[new A.q(p,k,j)]))},
aU(a,b){var s,r,q,p,o=null
t.gk.a(b)
s=[A.K(a,A.a(o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,new A.b("color.text",o),o,o,o,o,B.k,o,o,o,o,o,o,o,o,o,o,12,800,o,o,o,o,o,o,o,o,o,o,o,o,o,o,B.x,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o))]
for(r=b.length,q=0;q<b.length;b.length===r||(0,A.ht)(b),++q){p=b[q]
s.push(A.ax(p.b,B.h,new A.n(o,o,o,o,o,o,o,o,B.k,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,13,o,o,o,new A.b("color.muted",o),o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o),p.a,o))}return new A.q("div",A.m(B.a,o,B.bl,B.a,B.a),A.o(o,s))}}
A.dj.prototype={
gbu(){var s,r,q
if(!J.Y(this.d.k(0,"canWriteBlog"),!0)){s=t.cq.a(A.kd(["admin","contributor"],t.N))
r=B.F.bf("auth.user").k(0,"role")
q=r==null?null:J.C(r)
s=q!=null&&s.F(0,q)}else s=!0
return s},
O(){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=this,c=null,b="/",a="flintDartVersion",a0="Fullstack",a1="/fullstack",a2="/mcp",a3="/client",a4="/hardware",a5="div",a6="Overview",a7="Features",a8="pub.dev \u2197",a9="Flint Dart \u2197",b0="color.line",b1="color.panel",b2="color.text",b3="color.muted",b4=A.a7(new A.b(b0,c),"solid",1),b5=A.i(18,!1),b6=A.a(c,c,c,c,c,new A.e("rgba(255, 255, 255, 0.9)"),c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c),b7=t.f
b6=A.a(c,c,c,c,new A.fb("blur("+b5+")"),new A.b(b1,c),c,c,b4,c,c,c,c,c,c,c,c,c,c,c,A.a(c,c,c,c,c,A.cH(A.l([A.hB(90,B.dm),B.Y],b7)),c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c),c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,b6,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,B.eB,c,c,c,c,c,c,c,c,c,c,c,c,0,c,c,c,c,c,c,c,c,50)
s=d.gV()
r=s!=="ecosystem"
b4=d.d
b5=b4.k(0,a)
q="v"+A.y(b5==null?"1.6.8":b5)
if(s==="fullstack"){b5=b4.k(0,a)
q="v"+A.y(b5==null?"1.6.8":b5)
p=a1
o=a0
n=B.y}else if(s==="mcp"){b5=b4.k(0,"flintMcpVersion")
q="v"+A.y(b5==null?"0.3.0":b5)
p=a2
o="MCP Server"
n=B.a3}else if(s==="client"){b5=b4.k(0,"flintClientVersion")
q="v"+A.y(b5==null?"0.1.0":b5)
p=a3
o="Client SDK"
n=B.M}else{m="v0.1.0"
if(s==="ai"){q=m
o="AI Engine"
p="/ai"
n=B.a2}else if(s==="hardware"){q=m
p=a4
o="Hardware (R&D)"
n=B.Z}else{p=b
o="Dart Framework"
n=B.y}}b5=A.a(c,B.d,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,B.e,c,c,c,c,c,c,c,c,c,c,c,c,10,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,0,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c)
l=A.a(c,B.d,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,B.e,c,c,c,c,c,c,c,c,c,c,c,c,12,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c)
k=A.a_(new A.e("rgba(56, 189, 248, 0.34)"))
k=A.a(c,B.d,c,c,c,A.cH(A.l([A.hB(135,B.dE),new A.b(b1,c)],b7)),c,k,c,c,c,c,c,c,c,c,c,c,c,c,c,c,B.e,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,38,c,c,B.t,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,new A.b("radius.md",c),c,c,c,c,c,new A.b("shadow.glow",c),c,c,c,c,c,c,c,c,c,c,38,c,c,c,c)
b7=A.jc(30)
k=A.m(B.a,c,k,B.a,B.a)
b7=A.o(c,[b7])
j=A.a(c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,B.i,c,c,c,c,c,c,c,c,c,c,c,c,2,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c)
i=A.a(c,B.d,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,B.e,c,c,c,c,c,c,c,c,c,c,c,c,6,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c)
h=A.K("Flint",A.a(c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,new A.b(b2,c),c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,15,800,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c))
g=A.a(c,c,c,c,c,new A.e("rgba(52, 211, 153, 0.12)"),c,A.a_(new A.e("rgba(52, 211, 153, 0.3)")),c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,B.bT,c,999,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c)
f=A.K(q,B.bv)
i=A.aa([h,new A.q(a5,A.m(B.a,c,g,B.a,B.a),A.o(c,[f]))],i)
h=A.K(o,A.a(c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,r?n:new A.b(b3,c),c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,11,800,c,c,c,c,c,c,c,c,c,c,0.3,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c))
l=[A.ax(c,[new A.q(a5,k,b7),new A.q(a5,A.m(B.a,c,j,B.a,B.a),A.o(c,[i,h]))],l,p,c)]
if(r){b7=A.a(c,B.d,c,c,c,new A.e("rgba(255, 255, 255, 0.05)"),c,A.a_(new A.b(b0,c)),c,c,c,c,c,c,c,c,c,new A.b(b3,c),c,c,c,c,B.n,c,c,c,c,c,c,c,c,c,c,11,700,4,c,c,c,c,A.a(c,c,c,c,c,new A.e("rgba(255, 255, 255, 0.1)"),c,c,c,c,c,c,c,c,c,c,c,new A.b(b2,c),c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c),c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,B.bX,c,999,c,c,c,c,c,c,A.a(c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,B.l,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c),c,c,c,c,c,c,c,c,c,c,c,c,c,c)
l.push(A.ax(c,[A.aw(B.cA,c,12),A.K("Flint Dart",c)],b7,b,c))}if(J.Y(b4.k(0,"showGuideMenu"),!0))l.push(d.cP())
if(J.Y(b4.k(0,"showApiMenu"),!0))l.push(d.cs())
b4=A.aa(l,b5)
s=d.gV()
if(s==="fullstack")e=A.l([d.q(a1,a6),d.q("/fullstack#features",a7),d.q("/fullstack/guides","Guides"),d.q("/fullstack/api","API"),d.q("/fullstack/whats-new","What's New"),d.q("/fullstack/changelog","Changelog"),d.q(a2,"Flint MCP"),d.q(b,"Home \u2197")],t.Y)
else if(s==="mcp")e=A.l([d.q(a2,a6),d.q("/mcp#quickstart","Quick Start"),d.q("/mcp#oauth","OAuth 2.1"),d.q("/mcp#tools","Tools & OpenAPI"),d.q("https://pub.dev/packages/flint_mcp",a8),d.q(b,a9)],t.Y)
else if(s==="client")e=A.l([d.q(a3,a6),d.q("/client#features",a7),d.q("/client#caching","Caching"),d.q("/client#channels","Real-Time"),d.q("https://pub.dev/packages/flint_client",a8),d.q(b,a9)],t.Y)
else if(s==="ai")e=A.l([d.q("/ai",a6),d.q("/ai#agents","Agents"),d.q("/ai#tools","Tool Policies"),d.q("/ai#chat","Streaming"),d.q("https://pub.dev/packages/flint_ai",a8),d.q(b,a9)],t.Y)
else{b5=t.Y
e=s==="hardware"?A.l([d.q(a4,a6),d.q("/hardware#sensors","Sensors"),d.q("/hardware#statemachine","State Machine"),d.q("/hardware#wokwi","Wokwi Simulator"),d.q("https://pub.dev/packages/flint_hardware",a8),d.q(b,a9)],b5):A.l([d.q(a1,a0),d.q("/guides","Guides"),d.q("/api","API"),d.q(a2,"MCP"),d.q(a3,"Client"),d.q("/ai","AI"),d.q("/examples","Examples"),d.q("/blog","Blog")],b5)}b5=A.aa(e,A.a(c,B.d,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,B.n,c,c,c,c,c,c,c,c,c,c,c,c,6,c,c,c,c,c,c,c,c,c,c,A.a(c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,B.e,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c),c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c))
b7=d.cR()
b7=[new A.q(a5,A.m(B.a,c,B.bf,B.a,B.a),A.o(c,[b4,b5,b7]))]
if(d.e)b7.push(d.cS())
if(d.f)b7.push(d.cO())
if(d.r)b7.push(d.cr())
return new A.q(a5,A.m(B.a,c,b6,B.a,B.a),A.o(c,b7))},
gV(){var s,r="ecosystem",q=this.d,p=q.k(0,"activePillar"),o=p==null?null:J.C(p)
if(o!=null&&o.length!==0)return o
q=q.k(0,"currentPath")
s=q==null?null:J.C(q)
if(s==null)s=""
if(s==="/examples"||B.c.K(s,"/examples/"))return r
if(B.c.K(s,"/fullstack")||B.c.K(s,"/guides")||B.c.K(s,"/api")||B.c.K(s,"/whats-new")||B.c.K(s,"/changelog")||B.c.K(s,"/ui"))return"fullstack"
if(B.c.K(s,"/client"))return"client"
if(B.c.K(s,"/mcp"))return"mcp"
if(B.c.K(s,"/ai"))return"ai"
if(B.c.K(s,"/hardware"))return"hardware"
return r},
cP(){var s=null,r=A.aF(["aria-label",this.f?"Close guide navigation":"Open guide navigation"],t.N,t.X),q=A.a_(new A.e("rgba(52, 211, 153, 0.34)")),p=this.f,o=p?new A.e("rgba(52, 211, 153, 0.16)"):new A.b("color.panel",s)
q=A.a(s,B.d,s,s,s,o,s,q,s,s,s,s,s,s,s,s,s,new A.b("color.primary",s),s,s,B.bF,s,B.l,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,38,s,s,B.t,s,s,s,s,s,s,s,s,s,s,A.a(s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,B.n,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s),s,s,s,s,s,s,s,s,s,B.j,s,new A.b("radius.md",s),s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,38,s,s,s,s)
return A.aZ(A.aw(p?B.I:B.ad,s,17),B.h,q,new A.eR(this),r,B.u,B.v)},
cs(){var s=null,r=A.aF(["aria-label",this.r?"Close API navigation":"Open API navigation"],t.N,t.X),q=A.a_(new A.e("rgba(56, 189, 248, 0.34)")),p=this.r,o=p?new A.e("rgba(14, 165, 233, 0.18)"):new A.b("color.panel",s)
q=A.a(s,B.d,s,s,s,o,s,q,s,s,s,s,s,s,s,s,s,new A.b("color.accent",s),s,s,B.bC,s,B.l,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,38,s,s,B.t,s,s,s,s,s,s,s,s,s,s,A.a(s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,B.n,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s),s,s,s,s,s,s,s,s,s,B.j,s,new A.b("radius.md",s),s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,38,s,s,s,s)
return A.aZ(A.aw(p?B.I:B.ac,s,17),B.h,q,new A.eL(this),r,B.u,B.v)},
q(a,b){var s=null,r=A.a(s,s,s,s,s,new A.e("rgba(255, 255, 255, 0.06)"),s,s,s,s,s,s,s,s,s,s,s,new A.b("color.text",s),s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s)
return A.ax(b,B.h,A.a(s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,new A.b("color.muted",s),s,s,s,s,s,s,s,s,s,s,s,s,s,A.a(s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,new A.a6(0,0,3,new A.e("rgba(56, 189, 248, 0.28)")),s,s,s,s,s,s,s,s,s,s,s,s,s,s,s),s,13,700,s,s,s,s,s,r,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,B.c_,s,new A.b("radius.md",s),s,s,s,s,s,s,s,s,s,s,s,s,s,new A.az("all 160ms ease"),s,s,s,s,s,s,s),a,s)},
cR(){var s,r,q,p,o=this,n=null,m="radius.md",l="rgba(52, 211, 153, 0.34)",k="rgba(52, 211, 153, 0.1)",j="color.primary",i="auth.user",h=A.a(n,B.d,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,B.e,n,n,n,n,n,n,n,n,n,n,n,n,10,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n),g=[]
if(o.gbu())g.push(A.ax("Write",B.h,A.a(n,n,n,n,n,new A.e(k),n,A.a_(new A.e(l)),n,n,n,n,n,n,n,n,n,new A.b(j,n),n,n,n,n,B.n,n,n,n,n,n,n,n,n,n,n,13,800,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,A.a(n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,B.l,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n),n,n,n,n,n,n,n,n,n,B.A,n,new A.b(m,n),n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n),"/blog/write",n))
g.push(o.d9())
s=o.d
if(J.Y(s.k(0,"isAuthenticated"),!0)||B.ay.gdJ()!=null){r=A.a(n,B.d,n,n,n,new A.e(k),n,A.a_(new A.e(l)),n,n,n,n,n,n,n,n,n,n,n,n,n,n,B.n,n,n,n,n,n,n,n,n,n,n,n,n,8,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,A.a(n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,B.e,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n),n,n,n,n,n,n,n,n,n,B.a8,n,new A.b("radius.pill",n),n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n)
q=A.m(B.a,n,A.a(n,n,n,n,n,new A.e("#6ee7b7"),n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,8,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,9999,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,8,n,n,n,n),B.a,B.a)
p=A.o(n,B.h)
s=s.k(0,"currentUserLabel")
s=s==null?n:J.C(s)
if(s==null){s=B.F.bf(i).k(0,"name")
s=s==null?n:J.C(s)}if(s==null){s=B.F.bf(i).k(0,"email")
s=s==null?n:J.C(s)}if(s==null)s="Signed in"
s=A.K(s,A.a(n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,new A.b(j,n),n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,12,800,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n))
g.push(new A.q("div",A.m(B.a,n,r,B.a,B.a),A.o(n,[new A.q("div",q,p),s])))}g.push(A.ax("GitHub",B.h,A.a(n,n,n,n,n,new A.e("rgba(2, 132, 199, 0.08)"),n,A.a_(new A.e("rgba(2, 132, 199, 0.28)")),n,n,n,n,n,n,n,n,n,new A.b("color.accent",n),n,n,B.bD,n,n,n,n,n,n,n,n,n,n,n,n,13,800,n,n,n,n,n,A.a(n,n,n,n,n,new A.e("rgba(2, 132, 199, 0.14)"),n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n),n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,B.A,n,new A.b(m,n),n,n,n,n,n,n,n,n,n,n,n,n,n,new A.az("all 160ms ease"),n,n,n,n,n,n,n),"https://github.com/flint-dart/flint_dart","_blank"))
g.push(A.aZ("Menu",B.h,A.a(n,n,n,n,n,new A.b("color.panel",n),n,A.a_(new A.e("rgba(51, 65, 85, 0.95)")),n,n,n,n,n,n,n,n,n,new A.b("color.muted",n),n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,12,800,n,n,n,n,n,n,n,n,n,n,n,A.a(n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,B.n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n),n,n,n,n,n,n,n,n,56,n,n,n,n,n,n,n,B.a8,n,new A.b(m,n),n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n),new A.eT(o),B.a,B.u,B.v))
return A.aa(g,h)},
bP(a){return new A.bt($.hw().a,new A.eZ(a),null,t.ch)},
d9(){return this.bP(!1)},
cS(){var s,r,q,p=this,o=null,n="/fullstack",m="Overview",l="Features",k="Examples",j="div",i="/",h="Flint Dart Home",g="/mcp",f="Flint MCP",e="/client",d="Client SDK",c="/ai",b="AI Engine",a="/questions",a0="Questions",a1="pub.dev Package",a2="Fullstack Framework",a3="radius.md",a4="color.panel",a5="color.muted",a6="color.line",a7=A.a(o,o,o,o,o,o,o,o,o,o,o,o,o,o,0,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,0,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,B.S,o,o,0,o,o,o,o,o,o,o,o,o,0,o,o,o,o,o,o,o,o,100),a8=A.hd("button",B.h,A.aF(["type","button","aria-label","Close navigation","onClick",new A.eW(p),"style",B.P],t.N,t.X)),a9=A.a_(new A.e("rgba(71, 85, 105, 0.8)")),b0=A.a(o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,new A.a6(18,44,-28,new A.e("rgba(15, 23, 42, 0.22)")),o,o,o,o,o,o,o,o,o,o,o,o,o,o,o)
b0=A.a(o,o,o,o,o,new A.b(a4,o),o,a9,o,o,o,o,o,o,o,o,o,o,o,o,A.a(o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,new A.a6(18,54,-24,new A.e("rgba(0, 0, 0, 0.58)")),o,o,o,o,o,o,o,o,o,o,o,o,o,o,o),o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,b0,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,B.H,B.R,new A.b(a3,o),o,12,o,o,o,o,o,o,o,o,o,12,o,o,o,o,new A.X("min(360px, calc(100% - 24px))"),o,o,o,o)
a9=A.a(o,B.d,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,B.e,o,o,o,o,o,o,o,o,o,o,o,o,12,o,o,o,o,o,o,B.r,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o)
s=A.K("Navigation",A.a(o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,new A.b("color.text",o),o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,14,900,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o))
r=A.a(o,B.d,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,B.e,o,o,o,o,o,o,o,o,o,o,o,o,8,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o)
a9=A.aa([s,A.aa([p.bP(!0),A.aZ("Close",B.h,A.a(o,o,o,o,o,new A.b(a4,o),o,A.a_(new A.e("rgba(51, 65, 85, 0.95)")),o,o,o,o,o,o,o,o,o,new A.b(a5,o),o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,12,800,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,58,o,o,o,o,o,o,o,B.bZ,o,new A.b(a3,o),o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o),new A.eX(p),B.a,B.u,B.v)],r)],a9)
r=A.a(o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,B.i,o,o,o,o,o,o,o,o,o,o,o,o,6,o,o,o,o,o,o,o,o,o,o,o,o,o,B.bS,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o)
s=[]
if(p.gV()==="fullstack")B.b.G(s,[A.K("FLINT FULLSTACK",B.bq),p.l(n,m),p.l("/fullstack#features",l),p.l("/fullstack/guides","Guides"),p.l("/fullstack/api","API Reference"),p.l("/fullstack/whats-new","What's New"),p.l("/fullstack/changelog","Changelog"),p.l("/fullstack/examples",k),new A.q(j,A.m(B.a,o,A.a(o,o,o,o,o,new A.b(a6,o),o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,1,o,o,o,o,o,o,o,o,o,B.B,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o),B.a,B.a),A.o(o,B.h)),A.K("PACKAGES",A.a(o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,new A.b(a5,o),o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,11,800,o,o,o,o,o,o,o,o,o,o,0.5,o,o,o,B.x,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o)),p.l(i,h),p.l(g,f),p.l(e,d),p.l(c,b),p.l("/blog","Blog"),p.l(a,a0)])
else if(p.gV()==="mcp")B.b.G(s,[A.K("FLINT MCP SERVER",B.bx),p.l(g,m),p.l("/mcp#quickstart","Quick Start"),p.l("/mcp#oauth","OAuth 2.1 & PKCE"),p.l("/mcp#tools","Tools & OpenAPI Actions"),p.l("https://pub.dev/packages/flint_mcp",a1),new A.q(j,A.m(B.a,o,A.a(o,o,o,o,o,new A.b(a6,o),o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,1,o,o,o,o,o,o,o,o,o,B.B,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o),B.a,B.a),A.o(o,B.h)),p.l(i,h),p.l(n,a2),p.l(e,d),p.l(c,b)])
else if(p.gV()==="client")B.b.G(s,[A.K("FLINT CLIENT SDK",B.bj),p.l(e,m),p.l("/client#features",l),p.l("/client#caching","Caching"),p.l("/client#channels","Real-Time Channels"),p.l("https://pub.dev/packages/flint_client",a1),new A.q(j,A.m(B.a,o,A.a(o,o,o,o,o,new A.b(a6,o),o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,1,o,o,o,o,o,o,o,o,o,B.B,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o),B.a,B.a),A.o(o,B.h)),p.l(i,h),p.l(n,a2),p.l(g,f),p.l(c,b)])
else if(p.gV()==="ai")B.b.G(s,[A.K("FLINT AI ENGINE",B.bo),p.l(c,m),p.l("/ai#agents","Agents & Workflows"),p.l("/ai#tools","Tool Policies"),p.l("/ai#chat","Streaming Chat"),p.l("https://pub.dev/packages/flint_ai",a1),new A.q(j,A.m(B.a,o,A.a(o,o,o,o,o,new A.b(a6,o),o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,1,o,o,o,o,o,o,o,o,o,B.B,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o),B.a,B.a),A.o(o,B.h)),p.l(i,h),p.l(n,a2),p.l(g,f),p.l(e,d)])
else if(p.gV()==="hardware")B.b.G(s,[A.K("FLINT HARDWARE (R&D)",B.bn),p.l("/hardware",m),p.l("/hardware#sensors","Sensors & IMU"),p.l("/hardware#statemachine","State Machine"),p.l("/hardware#wokwi","Wokwi Simulator"),p.l("https://pub.dev/packages/flint_hardware",a1),new A.q(j,A.m(B.a,o,A.a(o,o,o,o,o,new A.b(a6,o),o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,1,o,o,o,o,o,o,o,o,o,B.B,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o),B.a,B.a),A.o(o,B.h)),p.l(i,h),p.l(n,a2),p.l(g,f),p.l(e,d),p.l(c,b)])
else{q=[p.l(i,"Flint Dart"),p.l(n,"Fullstack"),p.l("/guides","Guides"),p.l("/api","API"),p.l(g,"MCP"),p.l(e,"Client"),p.l(c,"AI"),p.l("/examples",k),p.l("/blog","Blog"),p.l(a,a0)]
if(p.gbu())q.push(p.l("/blog/write","Write Blog Post"))
B.b.G(s,q)}r=A.m(B.a,o,r,B.a,B.a)
s=A.o(o,s)
b0=A.m(B.a,o,b0,B.a,B.a)
s=A.o(o,[a9,new A.q(j,r,s)])
return new A.q(j,A.m(B.a,o,a7,B.a,B.a),A.o(o,[a8,new A.q(j,b0,s)]))},
cO(){var s,r,q=null,p="radius.md",o="color.panel",n=A.a(q,q,q,q,q,q,q,q,q,q,q,q,q,q,0,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,0,q,q,q,q,q,q,q,q,A.a(q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,B.n,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q),q,q,q,q,q,q,q,q,q,q,B.S,q,q,0,q,q,q,q,q,q,q,q,q,0,q,q,q,q,q,q,q,q,100),m=t.N,l=A.hd("button",B.h,A.aF(["type","button","aria-label","Close guide navigation","onClick",new A.eO(this),"style",B.P],m,t.X)),k=A.a_(new A.e("rgba(71, 85, 105, 0.8)")),j=A.a(q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,new A.a6(18,44,-28,new A.e("rgba(15, 23, 42, 0.22)")),q,q,q,q,q,q,q,q,q,q,q,q,q,q,q)
j=A.a(q,q,q,q,q,new A.b(o,q),q,k,q,q,q,q,q,q,q,q,q,q,q,q,A.a(q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,new A.a6(18,54,-24,new A.e("rgba(0, 0, 0, 0.58)")),q,q,q,q,q,q,q,q,q,q,q,q,q,q,q),q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,16,q,q,j,q,q,q,new A.X("calc(100vh - 104px)"),q,q,q,q,q,q,q,B.am,q,q,q,B.j,B.R,new A.b(p,q),q,16,q,q,q,q,q,q,q,q,q,82,q,q,q,q,q,q,q,q,q)
k=A.a(q,B.d,q,q,q,q,q,q,A.a7(new A.e("rgba(30, 41, 59, 1)"),"solid",1),q,q,q,q,q,q,q,q,q,q,q,q,q,B.e,q,q,q,q,q,q,q,q,q,q,q,q,12,q,q,q,q,q,q,B.r,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,new A.r(14,14,14,14),q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q)
s=A.a(q,B.d,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,B.e,q,q,q,q,q,q,q,q,q,q,q,q,8,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q)
s=A.aa([A.aw(B.ad,B.z,16),A.K("Guides",A.a(q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,new A.b("color.text",q),q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,14,900,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q))],s)
r=A.a(q,B.d,q,q,q,new A.b(o,q),q,A.a_(new A.e("rgba(51, 65, 85, 0.95)")),q,q,q,q,q,q,q,q,q,new A.b("color.muted",q),q,q,q,q,B.l,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,34,q,q,B.t,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,B.j,q,new A.b(p,q),q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,34,q,q,q,q)
k=A.aa([s,A.aZ(A.aw(B.I,q,16),B.h,r,new A.eP(this),B.ep,B.u,B.v)],k)
r=A.a(q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,new A.r(14,14,14,14),q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q)
s=this.d.k(0,"initialSection")
s=s==null?q:J.C(s)
if(s==null)s="introduction"
m=A.a5(m,t.y)
if(B.b.F(B.dy,s))m.i(0,"start",!0)
if(B.b.F(B.dH,s))m.i(0,"routing",!0)
if(B.b.F(B.dD,s))m.i(0,"middleware",!0)
if(B.b.F(B.dn,s))m.i(0,"auth",!0)
if(B.b.F(B.d8,s))m.i(0,"data",!0)
if(B.b.F(B.dp,s))m.i(0,"ui",!0)
if(B.b.F(B.d9,s))m.i(0,"background",!0)
if(B.b.F(B.dh,s))m.i(0,"reference",!0)
r=A.m(B.a,q,r,B.a,B.a)
m=A.o(q,[new A.cY(s,!0,m,q)])
j=A.m(B.a,q,j,B.a,B.a)
m=A.o(q,[k,new A.q("div",r,m)])
return new A.q("div",A.m(B.a,q,n,B.a,B.a),A.o(q,[l,new A.q("div",j,m)]))},
cr(){var s,r,q=null,p="radius.md",o="color.panel",n=A.a(q,q,q,q,q,q,q,q,q,q,q,q,q,q,0,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,0,q,q,q,q,q,q,q,q,A.a(q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,B.n,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q),q,q,q,q,q,q,q,q,q,q,B.S,q,q,0,q,q,q,q,q,q,q,q,q,0,q,q,q,q,q,q,q,q,100),m=A.hd("button",B.h,A.aF(["type","button","aria-label","Close API navigation","onClick",new A.eI(this),"style",B.P],t.N,t.X)),l=A.a_(new A.e("rgba(71, 85, 105, 0.8)")),k=A.a(q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,new A.a6(18,44,-28,new A.e("rgba(15, 23, 42, 0.22)")),q,q,q,q,q,q,q,q,q,q,q,q,q,q,q)
k=A.a(q,q,q,q,q,new A.b(o,q),q,l,q,q,q,q,q,q,q,q,q,q,q,q,A.a(q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,new A.a6(18,54,-24,new A.e("rgba(0, 0, 0, 0.58)")),q,q,q,q,q,q,q,q,q,q,q,q,q,q,q),q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,16,q,q,k,q,q,q,new A.X("calc(100vh - 104px)"),q,q,q,q,q,q,q,B.am,q,q,q,B.j,B.R,new A.b(p,q),q,16,q,q,q,q,q,q,q,q,q,82,q,q,q,q,q,q,q,q,q)
l=A.a(q,B.d,q,q,q,q,q,q,A.a7(new A.e("rgba(30, 41, 59, 1)"),"solid",1),q,q,q,q,q,q,q,q,q,q,q,q,q,B.e,q,q,q,q,q,q,q,q,q,q,q,q,12,q,q,q,q,q,q,B.r,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,new A.r(14,14,14,14),q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q)
s=A.a(q,B.d,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,B.e,q,q,q,q,q,q,q,q,q,q,q,q,8,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q)
s=A.aa([A.aw(B.ac,B.L,16),A.K("API",A.a(q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,new A.b("color.text",q),q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,14,900,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q))],s)
r=A.a(q,B.d,q,q,q,new A.b(o,q),q,A.a_(new A.e("rgba(51, 65, 85, 0.95)")),q,q,q,q,q,q,q,q,q,new A.b("color.muted",q),q,q,q,q,B.l,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,34,q,q,B.t,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,B.j,q,new A.b(p,q),q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,34,q,q,q,q)
l=A.aa([s,A.aZ(A.aw(B.I,q,16),B.h,r,new A.eJ(this),B.eo,B.u,B.v)],l)
r=A.a(q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,new A.r(14,14,14,14),q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q)
s=this.d.k(0,"initialSection")
s=s==null?q:J.C(s)
if(s==null)s="flint-class"
r=A.m(B.a,q,r,B.a,B.a)
s=A.o(q,[new A.cC(s,!0,q)])
k=A.m(B.a,q,k,B.a,B.a)
s=A.o(q,[l,new A.q("div",r,s)])
return new A.q("div",A.m(B.a,q,n,B.a,B.a),A.o(q,[m,new A.q("div",k,s)]))},
l(a,b){var s=null
return A.ax(b,B.h,A.a(s,s,s,s,s,new A.b("color.panel",s),s,s,s,s,s,s,s,s,s,s,s,new A.b("color.muted",s),s,s,s,s,B.k,s,s,s,s,s,s,s,s,s,s,14,800,s,s,s,s,s,A.a(s,s,s,s,s,new A.e("rgba(255, 255, 255, 0.07)"),s,s,s,s,s,s,s,s,s,s,s,new A.b("color.text",s),s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s),s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,B.bL,s,new A.b("radius.md",s),s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s),a,s)}}
A.eR.prototype={
$1(a){var s
A.ai(a)
s=this.a
return s.L(new A.eQ(s))},
$S:1}
A.eQ.prototype={
$0(){var s=this.a
s.e=!1
s.f=!s.f},
$S:0}
A.eL.prototype={
$1(a){var s
A.ai(a)
s=this.a
return s.L(new A.eK(s))},
$S:1}
A.eK.prototype={
$0(){var s=this.a
s.f=s.e=!1
s.r=!s.r},
$S:0}
A.eT.prototype={
$1(a){var s
A.ai(a)
s=this.a
return s.L(new A.eS(s))},
$S:1}
A.eS.prototype={
$0(){var s=this.a
s.r=s.f=!1
s.e=!0},
$S:0}
A.eZ.prototype={
$1(a){var s=null,r=t.W.a(a)===B.p,q=r?"Switch to light mode":"Switch to dark mode",p=A.aF(["aria-label",q,"title",q],t.N,t.X),o=this.a,n=o?B.D:38,m=o?B.a6:B.j,l=A.a_(new A.b("color.line",s)),k=o?8:s
n=A.a(s,B.d,s,s,s,new A.b("color.panel",s),s,l,s,s,s,s,s,s,s,s,s,new A.b("color.text",s),s,s,s,s,B.l,s,s,s,s,s,s,s,s,s,s,s,s,k,s,s,s,38,A.a(s,s,s,s,s,new A.b("color.panelStrong",s),s,s,s,s,s,s,s,s,s,s,s,new A.b("color.primary",s),s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s),s,B.t,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,m,s,new A.b("radius.md",s),s,s,s,s,s,s,s,s,s,s,s,s,s,new A.az("all 160ms ease"),s,s,n,s,s,s,s)
m=[A.aw(r?B.ct:B.cv,s,17)]
if(o){o=r?"Light mode":"Dark mode"
m.push(A.K(o,A.a(s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,12,800,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s)))}return A.aZ(s,m,n,new A.eY(),p,B.u,B.v)},
$S:33}
A.eY.prototype={
$1(a){var s,r,q,p
A.ai(a)
s=$.hw()
r=s.a
q=r.a===B.p?B.C:B.p
r.a=r.$ti.c.a(q)
r.ca()
p=s.c
if(s.b!=null&&p!=null&&p.length!==0)A.d(A.d(v.G.window).localStorage).setItem(p,q.c)
s.bq(q)
return q},
$S:1}
A.eW.prototype={
$1(a){var s=this.a
return s.L(new A.eV(s))},
$S:2}
A.eV.prototype={
$0(){return this.a.e=!1},
$S:0}
A.eX.prototype={
$1(a){var s
A.ai(a)
s=this.a
return s.L(new A.eU(s))},
$S:1}
A.eU.prototype={
$0(){return this.a.e=!1},
$S:0}
A.eO.prototype={
$1(a){var s=this.a
return s.L(new A.eN(s))},
$S:2}
A.eN.prototype={
$0(){return this.a.f=!1},
$S:0}
A.eP.prototype={
$1(a){var s
A.ai(a)
s=this.a
return s.L(new A.eM(s))},
$S:1}
A.eM.prototype={
$0(){return this.a.f=!1},
$S:0}
A.eI.prototype={
$1(a){var s=this.a
return s.L(new A.eH(s))},
$S:2}
A.eH.prototype={
$0(){return this.a.r=!1},
$S:0}
A.eJ.prototype={
$1(a){var s
A.ai(a)
s=this.a
return s.L(new A.eG(s))},
$S:1}
A.eG.prototype={
$0(){return this.a.r=!1},
$S:0}
A.cc.prototype={
ae(a){t.D.a(a)
this.sbe(a.y)
this.z=a.z},
O(){var s=null,r=$.jE(),q=this.y,p=this.z,o=A.m(B.a,s,B.bh,B.a,B.a)
p=A.o(s,[p])
return new A.q("div",A.m(B.a,s,r,B.a,B.a),A.o(s,[new A.dj(q,s),new A.cP(q,s),new A.q("div",o,p),new A.cU(s)]))},
sbe(a){this.y=t.P.a(a)}}
A.hz.prototype={}
A.fs.prototype={}
A.cj.prototype={$ikl:1}
A.ft.prototype={
$1(a){return this.a.$1(A.d(a))},
$S:7}
A.hk.prototype={
$1(a){return new A.bv(t.P.a(a),null)},
$S:34};(function aliases(){var s=J.aQ.prototype
s.cn=s.j
s=A.h.prototype
s.bm=s.bg
s=A.U.prototype
s.cm=s.b8
s.cl=s.b1})();(function installTearOffs(){var s=hunkHelpers._static_1,r=hunkHelpers._static_0,q=hunkHelpers._instance_0u,p=hunkHelpers.installStaticTearOff
s(A,"lO","ku",6)
s(A,"lP","kv",6)
s(A,"lQ","kw",6)
r(A,"jb","lF",0)
s(A,"lV","l_",14)
q(A.U.prototype,"gan","W",0)
q(A.S.prototype,"gan","W",0)
s(A,"i2","mi",36)
q(A.bt.prototype,"gan","W",0)
s(A,"jl","l7",37)
p(A,"mg",1,null,["$2$unitlessNumber","$1"],["i",function(a){return A.i(a,!1)}],25,0)
q(A.bp.prototype,"gan","W",0)})();(function inheritance(){var s=hunkHelpers.mixin,r=hunkHelpers.inherit,q=hunkHelpers.inheritMany
r(A.u,null)
q(A.u,[A.hD,J.d1,A.ca,J.aY,A.M,A.B,A.f4,A.h,A.aG,A.c0,A.cg,A.af,A.ce,A.aK,A.bJ,A.aM,A.bb,A.aS,A.fi,A.f_,A.bL,A.ct,A.R,A.eA,A.bZ,A.b5,A.bY,A.bR,A.cn,A.dK,A.dw,A.dV,A.ay,A.dP,A.fM,A.fK,A.dL,A.ab,A.ar,A.dN,A.b9,A.V,A.dM,A.dv,A.dT,A.fk,A.dS,A.cm,A.cK,A.cM,A.fH,A.fr,A.dk,A.cd,A.fu,A.ep,A.A,A.a8,A.dW,A.bu,A.cO,A.e2,A.ec,A.ci,A.dI,A.x,A.bM,A.cR,A.ck,A.dt,A.bG,A.e,A.n,A.cV,A.e3,A.cW,A.a0,A.dC,A.b,A.cS,A.eo,A.a1,A.aH,A.f1,A.r,A.X,A.bN,A.cX,A.au,A.a6,A.ao,A.fb,A.cT,A.e4,A.f3,A.e9,A.dl,A.fg,A.eb,A.fh,A.az,A.hJ,A.ag,A.D,A.en,A.hz,A.cj])
q(J.d1,[J.d3,J.bP,J.bT,J.bS,J.bU,J.bQ,J.b3])
q(J.bT,[J.aQ,J.F,A.br,A.c3])
q(J.aQ,[J.dm,J.b8,J.aP])
r(J.d2,A.ca)
r(J.ev,J.F)
q(J.bQ,[J.bO,J.d4])
q(A.M,[A.d7,A.aI,A.d5,A.dF,A.ds,A.dO,A.bV,A.cF,A.aD,A.cf,A.dE,A.b6,A.cL])
r(A.bw,A.B)
r(A.bI,A.bw)
q(A.h,[A.t,A.a2,A.ae,A.cl,A.dJ,A.dU,A.bz])
q(A.t,[A.ac,A.b4,A.eB,A.J])
r(A.b0,A.a2)
q(A.ac,[A.O,A.dR])
q(A.aK,[A.bx,A.by])
r(A.j,A.bx)
r(A.E,A.by)
q(A.aM,[A.cJ,A.cI,A.dA,A.he,A.hg,A.fo,A.fn,A.fQ,A.fD,A.f9,A.fm,A.eD,A.ei,A.ej,A.ee,A.ef,A.eh,A.hm,A.hi,A.hj,A.hr,A.hs,A.fY,A.fZ,A.h_,A.h0,A.h1,A.h4,A.h5,A.fT,A.fU,A.f7,A.fc,A.fd,A.f2,A.hn,A.ho,A.ea,A.fe,A.ff,A.eu,A.es,A.et,A.eR,A.eL,A.eT,A.eZ,A.eY,A.eW,A.eX,A.eO,A.eP,A.eI,A.eJ,A.ft,A.hk])
q(A.cJ,[A.e8,A.ew,A.hf,A.fR,A.h2,A.fE,A.eE,A.fI,A.ed,A.h7,A.fP,A.e5])
r(A.p,A.bJ)
q(A.aS,[A.bK,A.cs])
r(A.bo,A.bK)
r(A.c5,A.aI)
q(A.dA,[A.du,A.bm])
q(A.R,[A.aE,A.dQ])
q(A.c3,[A.da,A.bs])
q(A.bs,[A.co,A.cq])
r(A.cp,A.co)
r(A.c1,A.cp)
r(A.cr,A.cq)
r(A.c2,A.cr)
q(A.c1,[A.db,A.dc])
q(A.c2,[A.dd,A.de,A.df,A.dg,A.dh,A.c4,A.di])
r(A.cu,A.dO)
q(A.cI,[A.fp,A.fq,A.fL,A.fv,A.fz,A.fy,A.fx,A.fw,A.fC,A.fB,A.fA,A.fa,A.fl,A.fX,A.em,A.eg,A.el,A.ek,A.h6,A.f8,A.f6,A.er,A.eQ,A.eK,A.eS,A.eV,A.eU,A.eN,A.eM,A.eH,A.eG])
r(A.ch,A.dN)
r(A.bc,A.cs)
r(A.d6,A.bV)
r(A.ex,A.cK)
q(A.cM,[A.ez,A.ey])
r(A.fG,A.fH)
q(A.aD,[A.c7,A.d0])
q(A.x,[A.U,A.aN,A.b2,A.al,A.b1])
q(A.U,[A.S,A.cP,A.dj])
q(A.S,[A.bt,A.bp,A.cC,A.cY,A.bv,A.cU,A.cc])
r(A.dH,A.bG)
r(A.d9,A.dH)
q(A.fr,[A.aC,A.am,A.b_,A.cQ,A.e0,A.bW,A.c6,A.dD,A.e7,A.bH])
q(A.al,[A.bn,A.f5,A.cZ,A.q,A.d_,A.d8,A.dr])
r(A.fs,A.dv)
s(A.bw,A.ce)
s(A.co,A.B)
s(A.cp,A.af)
s(A.cq,A.B)
s(A.cr,A.af)})()
var v={G:typeof self!="undefined"?self:globalThis,typeUniverse:{eC:new Map(),tR:{},eT:{},tPV:{},sEA:[]},mangledGlobalNames:{f:"int",H:"double",bk:"num",c:"String",Q:"bool",a8:"Null",z:"List",u:"Object",ad:"Map",N:"JSObject"},mangledNames:{},types:["~()","~(u)","~(@)","Q(c)","c(A<c,u?>)","Q(A<c,u?>)","~(~())","~(N)","a8(N)","a8(@)","a8()","A<c,@>(@,@)","~(u?,u?)","Q(x)","@(@)","a8(u,aT)","~(f,@)","a8(@,aT)","Q(c?)","@(@,c)","c(A<c,n>)","c(A<am,n>)","c(A<aC,n>)","av<~>(bM,f)","av<~>()","c(u?{unitlessNumber:Q})","a8(~())","c(a1)","c(ao)","c(az)","al(D)","Q(+(c,c))","~(c,u?)","bn(am)","bv(ad<c,@>)","@(c)","x(u?)","c(u)","c(c?)"],interceptorsByTag:null,leafTags:null,arrayRti:Symbol("$ti"),rttc:{"2;":(a,b)=>c=>c instanceof A.j&&a.b(c.a)&&b.b(c.b),"3;":(a,b,c)=>d=>d instanceof A.E&&a.b(d.a)&&b.b(d.b)&&c.b(d.c)}}
A.kO(v.typeUniverse,JSON.parse('{"dm":"aQ","b8":"aQ","aP":"aQ","mq":"br","d3":{"Q":[],"I":[]},"bP":{"I":[]},"bT":{"N":[]},"aQ":{"N":[]},"F":{"z":["1"],"t":["1"],"N":[],"h":["1"]},"d2":{"ca":[]},"ev":{"F":["1"],"z":["1"],"t":["1"],"N":[],"h":["1"]},"aY":{"W":["1"]},"bQ":{"H":[],"bk":[]},"bO":{"H":[],"f":[],"bk":[],"I":[]},"d4":{"H":[],"bk":[],"I":[]},"b3":{"c":[],"f0":[],"I":[]},"d7":{"M":[]},"bI":{"B":["f"],"ce":["f"],"z":["f"],"t":["f"],"h":["f"],"B.E":"f"},"t":{"h":["1"]},"ac":{"t":["1"],"h":["1"]},"aG":{"W":["1"]},"a2":{"h":["2"],"h.E":"2"},"b0":{"a2":["1","2"],"t":["2"],"h":["2"],"h.E":"2"},"c0":{"W":["2"]},"O":{"ac":["2"],"t":["2"],"h":["2"],"h.E":"2","ac.E":"2"},"ae":{"h":["1"],"h.E":"1"},"cg":{"W":["1"]},"bw":{"B":["1"],"ce":["1"],"z":["1"],"t":["1"],"h":["1"]},"j":{"bx":[],"aK":[]},"E":{"by":[],"aK":[]},"bJ":{"ad":["1","2"]},"p":{"bJ":["1","2"],"ad":["1","2"]},"cl":{"h":["1"],"h.E":"1"},"bb":{"W":["1"]},"bK":{"aS":["1"],"cb":["1"],"t":["1"],"h":["1"]},"bo":{"bK":["1"],"aS":["1"],"cb":["1"],"t":["1"],"h":["1"]},"c5":{"aI":[],"M":[]},"d5":{"M":[]},"dF":{"M":[]},"ct":{"aT":[]},"aM":{"aO":[]},"cI":{"aO":[]},"cJ":{"aO":[]},"dA":{"aO":[]},"du":{"aO":[]},"bm":{"aO":[]},"ds":{"M":[]},"aE":{"R":["1","2"],"ir":["1","2"],"ad":["1","2"],"R.K":"1","R.V":"2"},"b4":{"t":["1"],"h":["1"],"h.E":"1"},"bZ":{"W":["1"]},"eB":{"t":["1"],"h":["1"],"h.E":"1"},"b5":{"W":["1"]},"J":{"t":["A<1,2>"],"h":["A<1,2>"],"h.E":"A<1,2>"},"bY":{"W":["A<1,2>"]},"bx":{"aK":[]},"by":{"aK":[]},"bR":{"ki":[],"f0":[]},"cn":{"c9":[],"bq":[]},"dJ":{"h":["c9"],"h.E":"c9"},"dK":{"W":["c9"]},"dw":{"bq":[]},"dU":{"h":["bq"],"h.E":"bq"},"dV":{"W":["bq"]},"br":{"N":[],"I":[]},"c3":{"N":[]},"da":{"N":[],"I":[]},"bs":{"an":["1"],"N":[]},"c1":{"B":["H"],"z":["H"],"an":["H"],"t":["H"],"N":[],"h":["H"],"af":["H"]},"c2":{"B":["f"],"z":["f"],"an":["f"],"t":["f"],"N":[],"h":["f"],"af":["f"]},"db":{"B":["H"],"z":["H"],"an":["H"],"t":["H"],"N":[],"h":["H"],"af":["H"],"I":[],"B.E":"H"},"dc":{"B":["H"],"z":["H"],"an":["H"],"t":["H"],"N":[],"h":["H"],"af":["H"],"I":[],"B.E":"H"},"dd":{"B":["f"],"z":["f"],"an":["f"],"t":["f"],"N":[],"h":["f"],"af":["f"],"I":[],"B.E":"f"},"de":{"B":["f"],"z":["f"],"an":["f"],"t":["f"],"N":[],"h":["f"],"af":["f"],"I":[],"B.E":"f"},"df":{"B":["f"],"z":["f"],"an":["f"],"t":["f"],"N":[],"h":["f"],"af":["f"],"I":[],"B.E":"f"},"dg":{"B":["f"],"z":["f"],"an":["f"],"t":["f"],"N":[],"h":["f"],"af":["f"],"I":[],"B.E":"f"},"dh":{"B":["f"],"z":["f"],"an":["f"],"t":["f"],"N":[],"h":["f"],"af":["f"],"I":[],"B.E":"f"},"c4":{"B":["f"],"z":["f"],"an":["f"],"t":["f"],"N":[],"h":["f"],"af":["f"],"I":[],"B.E":"f"},"di":{"B":["f"],"z":["f"],"an":["f"],"t":["f"],"N":[],"h":["f"],"af":["f"],"I":[],"B.E":"f"},"dO":{"M":[]},"cu":{"aI":[],"M":[]},"ab":{"W":["1"]},"bz":{"h":["1"],"h.E":"1"},"ar":{"M":[]},"ch":{"dN":["1"]},"V":{"av":["1"]},"bc":{"aS":["1"],"is":["1"],"cb":["1"],"t":["1"],"h":["1"]},"cm":{"W":["1"]},"B":{"z":["1"],"t":["1"],"h":["1"]},"R":{"ad":["1","2"]},"aS":{"cb":["1"],"t":["1"],"h":["1"]},"cs":{"aS":["1"],"cb":["1"],"t":["1"],"h":["1"]},"dQ":{"R":["c","@"],"ad":["c","@"],"R.K":"c","R.V":"@"},"dR":{"ac":["c"],"t":["c"],"h":["c"],"h.E":"c","ac.E":"c"},"bV":{"M":[]},"d6":{"M":[]},"H":{"bk":[]},"f":{"bk":[]},"z":{"t":["1"],"h":["1"]},"c9":{"bq":[]},"c":{"f0":[]},"cF":{"M":[]},"aI":{"M":[]},"aD":{"M":[]},"c7":{"M":[]},"d0":{"M":[]},"cf":{"M":[]},"dE":{"M":[]},"b6":{"M":[]},"cL":{"M":[]},"dk":{"M":[]},"cd":{"M":[]},"dW":{"aT":[]},"bu":{"km":[]},"U":{"x":[]},"S":{"U":[],"x":[]},"al":{"x":[]},"aN":{"x":[]},"b2":{"x":[]},"b1":{"x":[]},"bt":{"S":["@"],"U":[],"x":[],"S.0":"@"},"d9":{"bG":[]},"dH":{"bG":[]},"bn":{"x":[]},"bp":{"S":["@"],"U":[],"x":[],"S.0":"@"},"f5":{"x":[]},"cZ":{"x":[]},"q":{"x":[]},"d_":{"x":[]},"d8":{"x":[]},"dr":{"x":[]},"cC":{"S":["@"],"U":[],"x":[],"S.0":"@"},"cY":{"S":["@"],"U":[],"x":[],"S.0":"@"},"bv":{"S":["@"],"U":[],"x":[],"S.0":"@"},"cP":{"U":[],"x":[]},"cU":{"S":["@"],"U":[],"x":[],"S.0":"@"},"dj":{"U":[],"x":[]},"cc":{"S":["@"],"U":[],"x":[],"S.0":"@"},"fs":{"dv":["1"]},"cj":{"kl":["1"]},"k3":{"z":["f"],"t":["f"],"h":["f"]},"ks":{"z":["f"],"t":["f"],"h":["f"]},"kr":{"z":["f"],"t":["f"],"h":["f"]},"k1":{"z":["f"],"t":["f"],"h":["f"]},"kp":{"z":["f"],"t":["f"],"h":["f"]},"k2":{"z":["f"],"t":["f"],"h":["f"]},"kq":{"z":["f"],"t":["f"],"h":["f"]},"k_":{"z":["H"],"t":["H"],"h":["H"]},"k0":{"z":["H"],"t":["H"],"h":["H"]}}'))
A.kN(v.typeUniverse,JSON.parse('{"t":1,"bw":1,"bs":1,"cs":1,"cK":2,"cM":2}'))
var u={c:"Error handler must accept one Object or one Object and a StackTrace as arguments, and return a value of the returned future's type"}
var t=(function rtii(){var s=A.aj
return{n:s("ar"),r:s("aC"),E:s("bI"),p:s("p<c,c>"),J:s("p<c,u?>"),R:s("bo<c>"),x:s("n"),gw:s("t<@>"),C:s("M"),dH:s("U"),ex:s("U(ad<c,@>)"),w:s("x"),W:s("am"),Z:s("aO"),gB:s("bp"),fd:s("D"),V:s("h<@>"),Y:s("F<x>"),l:s("F<D>"),eO:s("F<N>"),q:s("F<a1>"),f:s("F<u>"),L:s("F<+(c,c)>"),s:s("F<c>"),O:s("F<aH>"),b:s("F<@>"),dC:s("F<f>"),d4:s("F<c?>"),T:s("bP"),m:s("N"),g:s("aP"),aU:s("an<@>"),fo:s("a1"),U:s("z<x>"),gk:s("z<+(c,c)>"),c:s("z<@>"),ah:s("A<aC,n>"),ce:s("A<am,n>"),dv:s("A<c,n>"),t:s("A<c,@>"),d:s("A<c,u?>"),A:s("ad<c,ci>"),P:s("ad<c,@>"),I:s("ad<@,@>"),G:s("ad<c,u?>"),a:s("a8"),K:s("u"),gT:s("mr"),bQ:s("+()"),fz:s("+(c,c)"),g4:s("+(c,c,z<+(c,c)>?)"),cz:s("c9"),cq:s("cb<c>"),D:s("cc"),j:s("aT"),ch:s("bt<am>"),eh:s("S<@>"),N:s("c"),dl:s("ao"),bc:s("az"),dm:s("I"),eK:s("aI"),ak:s("b8"),B:s("ae<c>"),cp:s("ch<ck>"),k:s("ci"),bJ:s("V<ck>"),_:s("V<@>"),fJ:s("V<f>"),fl:s("V<U(ad<c,@>)?>"),y:s("Q"),al:s("Q(u)"),h:s("Q(c)"),i:s("H"),z:s("@"),fO:s("@()"),v:s("@(u)"),Q:s("@(u,aT)"),S:s("f"),eH:s("av<a8>?"),an:s("N?"),bM:s("z<@>?"),X:s("u?"),dk:s("c?"),F:s("b9<@,@>?"),e:s("dS?"),u:s("Q?"),cD:s("H?"),h6:s("f?"),cg:s("bk?"),g5:s("~()?"),bX:s("~(N)?"),o:s("bk"),H:s("~"),M:s("~()"),cA:s("~(c,@)"),as:s("~(f,@)")}})();(function constants(){var s=hunkHelpers.makeConstList
B.d2=J.d1.prototype
B.b=J.F.prototype
B.q=J.bO.prototype
B.ae=J.bQ.prototype
B.c=J.b3.prototype
B.d3=J.aP.prototype
B.d4=J.bT.prototype
B.an=J.dm.prototype
B.U=J.b8.prototype
B.d=new A.e0(2,"center")
B.m=new A.e("transparent")
B.ao=new A.au(1,B.m,"solid")
B.aJ=new A.e("rgba(0, 0, 0, 0)")
B.ap=new A.au(0,B.aJ,"solid")
B.at=new A.aC(1024,2,"lg")
B.au=new A.aC(1280,3,"xl")
B.av=new A.aC(640,0,"sm")
B.aw=new A.aC(768,1,"md")
B.hy=new A.bH(0,"solid")
B.v=new A.bH(2,"outline")
B.ax=new A.bH(3,"ghost")
B.F=new A.d9()
B.ay=new A.e2()
B.az=new A.e4()
B.w=new A.eb()
B.V=function getTagFallback(o) {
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
B.W=function(hooks) { return hooks; }

B.E=new A.ex()
B.aG=new A.dk()
B.aH=new A.f3()
B.K=new A.f4()
B.X=new A.fg()
B.o=new A.fk()
B.G=new A.dW()
B.y=new A.e("#34d399")
B.Y=new A.e("rgba(5, 7, 13, 0.94)")
B.aK=new A.e("#c4b5fd")
B.Z=new A.e("#f97316")
B.z=new A.e("#a7f3d0")
B.L=new A.e("#bae6fd")
B.a2=new A.e("#a78bfa")
B.M=new A.e("#38bdf8")
B.aZ=new A.e("#fbbf24")
B.b_=new A.e("#7dd3fc")
B.a3=new A.e("#10b981")
B.bd=new A.e7(2,"md")
B.be=new A.e9("pointer")
B.bO=new A.r(14,20,14,20)
B.J=new A.X("100%")
B.e=new A.b_("flex",3,"flex")
B.r=new A.bW("space-between",5,"between")
B.bP=new A.r(14,36,14,36)
B.bB=new A.n(B.bP,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.bQ=new A.r(14,56,14,56)
B.bk=new A.n(B.bQ,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.bR=new A.r(14,80,14,80)
B.bi=new A.n(B.bR,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.bf=new A.n(B.bO,null,B.J,null,null,B.J,null,null,B.e,16,B.d,null,B.r,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,B.bB,B.bk,B.bi,null)
B.bg=new A.n(null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,0,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.O=new A.cQ("column",2,"column")
B.bh=new A.n(null,null,B.J,null,null,null,null,null,B.e,null,B.d,null,null,null,B.O,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.x=new A.r(null,null,4,null)
B.bj=new A.n(null,B.x,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,11,800,null,0.5,B.M,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.i=new A.b_("grid",5,"grid")
B.bl=new A.n(null,null,null,null,150,null,null,null,B.i,10,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.bm=new A.n(null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,"scale(1)",null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.bn=new A.n(null,B.x,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,11,800,null,0.5,B.Z,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.bo=new A.n(null,B.x,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,11,800,null,0.5,B.a2,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.N=new A.e("rgba(52, 211, 153, 0.08)")
B.ba=new A.e("rgba(52, 211, 153, 0.28)")
B.as=new A.au(1,B.ba,"solid")
B.bp=new A.n(null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,B.N,null,null,B.as,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.bq=new A.n(null,B.x,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,11,800,null,0.5,B.y,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.br=new A.n(null,null,null,null,null,null,null,null,B.e,12,B.d,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.c1=new A.r(null,12,null,12)
B.bs=new A.n(B.c1,null,null,null,null,null,34,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,13,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.bt=new A.n(null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,"translateY(16px)",null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,0,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.bu=new A.n(null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.bv=new A.n(null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,10,800,null,null,B.y,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.bw=new A.n(null,null,null,null,null,null,null,null,B.e,12,B.d,null,null,null,null,B.w,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.bx=new A.n(null,B.x,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,11,800,null,0.5,B.a3,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.by=new A.n(null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,B.z,null,null,null,null,null,null,null,null,null,B.N,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.bz=new A.n(null,null,null,null,null,null,null,null,B.e,36,null,null,B.r,null,null,B.w,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.c5=new A.r(null,8,null,8)
B.bA=new A.n(B.c5,null,null,null,null,null,28,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,12,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.a4=new A.n(null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,"translateY(0)",null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.a_=new A.e("rgba(15, 23, 42, 0.72)")
B.bC=new A.n(null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,B.L,null,null,null,null,null,null,null,null,null,B.a_,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.aR=new A.e("rgba(52, 211, 153, 0.1)")
B.aS=new A.e("rgba(52, 211, 153, 0.2)")
B.ar=new A.au(1,B.aS,"solid")
B.a5=new A.n(null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,B.z,null,null,null,null,null,null,null,null,null,B.aR,null,null,B.ar,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.aV=new A.e("rgba(14, 165, 233, 0.1)")
B.b1=new A.e("rgba(56, 189, 248, 0.32)")
B.aq=new A.au(1,B.b1,"solid")
B.bD=new A.n(null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,B.L,null,null,null,null,null,null,null,null,null,B.aV,null,null,B.aq,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.bE=new A.n(null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,"scale(0.95)",null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,0,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.bF=new A.n(null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,B.z,null,null,null,null,null,null,null,null,null,B.a_,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.c3=new A.r(null,18,null,18)
B.bG=new A.n(B.c3,null,null,null,null,null,46,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,15,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.c2=new A.r(null,14,null,14)
B.bH=new A.n(B.c2,null,null,null,null,null,40,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,14,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.bI=new A.n(null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,"translateY(-16px)",null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,0,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.bJ=new A.n(null,null,null,null,260,380,null,null,B.i,14,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.bK=new A.n(null,null,null,null,null,null,null,null,B.i,2,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.k=new A.b_("block",0,"block")
B.l=new A.b_("inline-flex",4,"inlineFlex")
B.n=new A.b_("none",6,"none")
B.j=new A.r(0,0,0,0)
B.a6=new A.r(0,12,0,12)
B.bL=new A.r(11,12,11,12)
B.bM=new A.r(12,null,4,null)
B.bN=new A.r(14,14,14,14)
B.a7=new A.r(16,16,16,16)
B.H=new A.r(18,18,18,18)
B.bS=new A.r(18,null,null,null)
B.bT=new A.r(1,5,1,5)
B.bU=new A.r(20,null,20,null)
B.bV=new A.r(24,24,24,24)
B.bW=new A.r(48,null,0,null)
B.bX=new A.r(4,8,4,8)
B.bY=new A.r(6,12,6,12)
B.bZ=new A.r(6,8,6,8)
B.a8=new A.r(7,10,7,10)
B.c_=new A.r(8,10,8,10)
B.A=new A.r(8,12,8,12)
B.B=new A.r(8,null,8,null)
B.c0=new A.r(9,14,9,14)
B.D=new A.X("auto")
B.a9=new A.r(null,B.D,null,B.D)
B.c4=new A.r(null,20,null,20)
B.c6=new A.cQ("row",0,"row")
B.p=new A.am("dark",1,"dark")
B.C=new A.am("light",0,"light")
B.aj={bg:0,text:1,muted:2,panel:3,panelStrong:4,line:5,primary:6,accent:7,warning:8}
B.b6=new A.e("#f8fafc")
B.a0=new A.e("#0f172a")
B.aU=new A.e("#475569")
B.a1=new A.e("#ffffff")
B.aY=new A.e("#f1f5f9")
B.b0=new A.e("rgba(148, 163, 184, 0.42)")
B.aN=new A.e("#059669")
B.b8=new A.e("#0284c7")
B.aI=new A.e("#b45309")
B.em=new A.p(B.aj,[B.b6,B.a0,B.aU,B.a1,B.aY,B.b0,B.aN,B.b8,B.aI],t.J)
B.ev={pageX:0,sectionY:1}
B.hl=new A.X("min(1152px, calc(100% - 32px))")
B.ah=new A.p(B.ev,[B.hl,64],t.J)
B.eu={md:0,pill:1}
B.ag=new A.p(B.eu,[8,9999],t.J)
B.al={sm:0,glow:1}
B.aM=new A.e("rgba(15, 23, 42, 0.18)")
B.hj=new A.a6(14,34,-24,B.aM)
B.aX=new A.e("rgba(2, 132, 199, 0.2)")
B.hh=new A.a6(18,54,-30,B.aX)
B.dQ=new A.p(B.al,[B.hj,B.hh],t.J)
B.ex={sans:0,mono:1}
B.ca=new A.cT('Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif')
B.cb=new A.cT('ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", monospace')
B.dO=new A.p(B.ex,[B.ca,B.cb],t.J)
B.Q={}
B.a=new A.p(B.Q,[],t.J)
B.hA=new A.dC(B.a)
B.c9=new A.cS(B.em,B.ah,B.ag,B.dQ)
B.aT=new A.e("#05070d")
B.b7=new A.e("#a8b3c5")
B.b9=new A.e("#111827")
B.aL=new A.e("rgba(51, 65, 85, 0.82)")
B.aP=new A.e("#f59e0b")
B.el=new A.p(B.aj,[B.aT,B.a1,B.b7,B.a0,B.b9,B.aL,B.y,B.M,B.aP],t.J)
B.aO=new A.e("rgba(2, 6, 23, 0.42)")
B.hg=new A.a6(14,34,-24,B.aO)
B.b2=new A.e("rgba(56, 189, 248, 0.42)")
B.hi=new A.a6(18,54,-30,B.b2)
B.dP=new A.p(B.al,[B.hg,B.hi],t.J)
B.c8=new A.cS(B.el,B.ah,B.ag,B.dP)
B.c7=new A.eo(B.c9,B.c8,B.p)
B.aa=new A.cW("88% 8%")
B.ab=new A.cW("18% 0%")
B.cp=new A.cX("1fr")
B.cq=new A.bN("1fr")
B.f={d:0}
B.eb=new A.p(B.f,["M15 2L15.5387 4.39157C15.9957 6.42015 17.5798 8.00431 19.6084 8.46127L22 9L19.6084 9.53873C17.5798 9.99569 15.9957 11.5798 15.5387 13.6084L15 16L14.4613 13.6084C14.0043 11.5798 12.4202 9.99569 10.3916 9.53873L8 9L10.3916 8.46127C12.4201 8.00431 14.0043 6.42015 14.4613 4.39158L15 2Z"],t.J)
B.cU=new A.D(B.eb)
B.dZ=new A.p(B.f,["M7 12L7.38481 13.7083C7.71121 15.1572 8.84275 16.2888 10.2917 16.6152L12 17L10.2917 17.3848C8.84275 17.7112 7.71121 18.8427 7.38481 20.2917L7 22L6.61519 20.2917C6.28879 18.8427 5.15725 17.7112 3.70827 17.3848L2 17L3.70827 16.6152C5.15725 16.2888 6.28879 15.1573 6.61519 13.7083L7 12Z"],t.J)
B.cH=new A.D(B.dZ)
B.dC=s([B.cU,B.cH],t.l)
B.cr=new A.ag("sparkles",B.dC)
B.dV=new A.p(B.f,["M16 6.99998L19.0664 9.64296C20.3554 10.7541 21 11.3096 21 12C21 12.6903 20.3555 13.2459 19.0664 14.357L16 17"],t.J)
B.cD=new A.D(B.dV)
B.e7=new A.p(B.f,["M8 6.99998L4.93365 9.64296C3.64455 10.7541 3 11.3096 3 12C3 12.6903 3.64455 13.2459 4.93365 14.357L8 17"],t.J)
B.cQ=new A.D(B.e7)
B.db=s([B.cD,B.cQ],t.l)
B.cs=new A.ag("code",B.db)
B.e5=new A.p(B.f,["M17 12C17 14.7614 14.7614 17 12 17C9.23858 17 7 14.7614 7 12C7 9.23858 9.23858 7 12 7C14.7614 7 17 9.23858 17 12Z"],t.J)
B.cO=new A.D(B.e5)
B.ed=new A.p(B.f,["M12 2V3.5M12 20.5V22M19.0708 19.0713L18.0101 18.0106M5.98926 5.98926L4.9286 4.9286M22 12H20.5M3.5 12H2M19.0713 4.92871L18.0106 5.98937M5.98975 18.0107L4.92909 19.0714"],t.J)
B.cW=new A.D(B.ed)
B.dF=s([B.cO,B.cW],t.l)
B.ct=new A.ag("sun03",B.dF)
B.ee=new A.p(B.f,["M18.5 12L4.99997 12"],t.J)
B.cX=new A.D(B.ee)
B.e9=new A.p(B.f,["M13 18C13 18 19 13.5811 19 12C19 10.4188 13 6 13 6"],t.J)
B.cS=new A.D(B.e9)
B.dz=s([B.cX,B.cS],t.l)
B.cu=new A.ag("arrowRight02",B.dz)
B.e_=new A.p(B.f,["M22 12C22 17.5228 17.5228 22 12 22C6.47715 22 2 17.5228 2 12C2 6.47715 6.47715 2 12 2C17.5228 2 22 6.47715 22 12Z"],t.J)
B.cI=new A.D(B.e_)
B.e2=new A.p(B.f,["M12 22C15.3137 22 18 17.5228 18 12C18 6.47715 15.3137 2 12 2"],t.J)
B.cL=new A.D(B.e2)
B.ea=new A.p(B.f,["M10 14.5C10 15.3284 9.32843 16 8.5 16C7.67157 16 7 15.3284 7 14.5C7 13.6716 7.67157 13 8.5 13C9.32843 13 10 13.6716 10 14.5Z"],t.J)
B.cT=new A.D(B.ea)
B.eg=new A.p(B.f,["M11.125 7H11M11.25 7C11.25 7.13807 11.1381 7.25 11 7.25C10.8619 7.25 10.75 7.13807 10.75 7C10.75 6.86193 10.8619 6.75 11 6.75C11.1381 6.75 11.25 6.86193 11.25 7Z"],t.J)
B.cZ=new A.D(B.eg)
B.dI=s([B.cI,B.cL,B.cT,B.cZ],t.l)
B.cv=new A.ag("moon",B.dI)
B.eh=new A.p(B.f,["M16.2071 21.2071C16.5 20.9142 16.5 20.4428 16.5 19.5V9.5C16.5 8.55719 16.5 8.08579 16.2071 7.79289M16.2071 21.2071C15.9142 21.5 15.4428 21.5 14.5 21.5H4.5C3.55719 21.5 3.08579 21.5 2.79289 21.2071C2.5 20.9142 2.5 20.4428 2.5 19.5V9.5C2.5 8.55719 2.5 8.08579 2.79289 7.79289M16.2071 21.2071L21.2071 16.2071C21.5 15.9142 21.5 15.4428 21.5 14.5V4.5C21.5 3.55719 21.5 3.08579 21.2071 2.79289M16.2071 7.79289C15.9142 7.5 15.4428 7.5 14.5 7.5H4.5C3.55719 7.5 3.08579 7.5 2.79289 7.79289M16.2071 7.79289L21.2071 2.79289M2.79289 7.79289L7.79289 2.79289C8.08579 2.5 8.55719 2.5 9.5 2.5H19.5C20.4428 2.5 20.9142 2.5 21.2071 2.79289"],t.J)
B.d_=new A.D(B.eh)
B.dg=s([B.d_],t.l)
B.cw=new A.ag("box",B.dg)
B.e6=new A.p(B.f,["M8 17H16"],t.J)
B.cP=new A.D(B.e6)
B.ei=new A.p(B.f,["M8 13H12"],t.J)
B.d0=new A.D(B.ei)
B.e8=new A.p(B.f,["M13 2.5V3C13 5.82843 13 7.24264 13.8787 8.12132C14.7574 9 16.1716 9 19 9H19.5M20 10.6569V14C20 17.7712 20 19.6569 18.8284 20.8284C17.6569 22 15.7712 22 12 22C8.22876 22 6.34315 22 5.17157 20.8284C4 19.6569 4 17.7712 4 14V9.45584C4 6.21082 4 4.58831 4.88607 3.48933C5.06508 3.26731 5.26731 3.06508 5.48933 2.88607C6.58831 2 8.21082 2 11.4558 2C12.1614 2 12.5141 2 12.8372 2.11401C12.9044 2.13772 12.9702 2.165 13.0345 2.19575C13.3436 2.34355 13.593 2.593 14.0919 3.09188L18.8284 7.82843C19.4065 8.40649 19.6955 8.69552 19.8478 9.06306C20 9.4306 20 9.83935 20 10.6569Z"],t.J)
B.cR=new A.D(B.e8)
B.dx=s([B.cP,B.d0,B.cR],t.l)
B.ac=new A.ag("file02",B.dx)
B.ej=new A.p(B.f,["M15.5 7H8.5M12.499 11H8.49902"],t.J)
B.d1=new A.D(B.ej)
B.e0=new A.p(B.f,["M20 22H6C4.89543 22 4 21.1046 4 20M4 20C4 18.8954 4.89543 18 6 18H20V6C20 4.11438 20 3.17157 19.4142 2.58579C18.8284 2 17.8856 2 16 2H10C7.17157 2 5.75736 2 4.87868 2.87868C4 3.75736 4 5.17157 4 8V20Z"],t.J)
B.cJ=new A.D(B.e0)
B.e4=new A.p(B.f,["M19.5 18C19.5 18 18.5 18.7628 18.5 20C18.5 21.2372 19.5 22 19.5 22"],t.J)
B.cN=new A.D(B.e4)
B.di=s([B.d1,B.cJ,B.cN],t.l)
B.ad=new A.ag("book02",B.di)
B.ef=new A.p(B.f,["M17.0235 3.03358L16.0689 2.77924C13.369 2.05986 12.019 1.70018 10.9555 2.31074C9.89196 2.9213 9.53023 4.26367 8.80678 6.94841L7.78366 10.7452C7.0602 13.4299 6.69848 14.7723 7.3125 15.8298C7.92652 16.8874 9.27651 17.247 11.9765 17.9664L12.9311 18.2208C15.631 18.9401 16.981 19.2998 18.0445 18.6893C19.108 18.0787 19.4698 16.7363 20.1932 14.0516L21.2163 10.2548C21.9398 7.57005 22.3015 6.22768 21.6875 5.17016C21.0735 4.11264 19.7235 3.75295 17.0235 3.03358Z"],t.J)
B.cY=new A.D(B.ef)
B.ec=new A.p(B.f,["M16.8538 7.43306C16.8538 8.24714 16.1901 8.90709 15.3714 8.90709C14.5527 8.90709 13.889 8.24714 13.889 7.43306C13.889 6.61898 14.5527 5.95904 15.3714 5.95904C16.1901 5.95904 16.8538 6.61898 16.8538 7.43306Z"],t.J)
B.cV=new A.D(B.ec)
B.e1=new A.p(B.f,["M12 20.9463L11.0477 21.2056C8.35403 21.9391 7.00722 22.3059 5.94619 21.6833C4.88517 21.0608 4.52429 19.6921 3.80253 16.9547L2.78182 13.0834C2.06006 10.346 1.69918 8.97731 2.31177 7.89904C2.84167 6.96631 4 7.00027 5.5 7.00015"],t.J)
B.cK=new A.D(B.e1)
B.da=s([B.cY,B.cV,B.cK],t.l)
B.cx=new A.ag("clipboard",B.da)
B.dY=new A.p(B.f,["M18 9.00005C18 9.00005 13.5811 15 12 15C10.4188 15 6 9 6 9"],t.J)
B.cG=new A.D(B.dY)
B.df=s([B.cG],t.l)
B.cy=new A.ag("chevronDown",B.df)
B.dT=new A.p(B.f,["M18 6L12 12M12 12L6 18M12 12L18 18M12 12L6 6"],t.J)
B.cB=new A.D(B.dT)
B.de=s([B.cB],t.l)
B.I=new A.ag("x",B.de)
B.dW=new A.p(B.f,["M4.31802 19.682C3 18.364 3 16.2426 3 12C3 7.75736 3 5.63604 4.31802 4.31802C5.63604 3 7.75736 3 12 3C16.2426 3 18.364 3 19.682 4.31802C21 5.63604 21 7.75736 21 12C21 16.2426 21 18.364 19.682 19.682C18.364 21 16.2426 21 12 21C7.75736 21 5.63604 21 4.31802 19.682Z"],t.J)
B.cE=new A.D(B.dW)
B.e3=new A.p(B.f,["M7 14L9.79289 11.2071C10.1834 10.8166 10.8166 10.8166 11.2071 11.2071L12.7929 12.7929C13.1834 13.1834 13.8166 13.1834 14.2071 12.7929L17 10"],t.J)
B.cM=new A.D(B.e3)
B.dv=s([B.cE,B.cM],t.l)
B.cz=new A.ag("activity01",B.dv)
B.dU=new A.p(B.f,["M5.5 12.002H19"],t.J)
B.cC=new A.D(B.dU)
B.dX=new A.p(B.f,["M10.9999 18.002C10.9999 18.002 4.99998 13.583 4.99997 12.0019C4.99996 10.4208 11 6.00195 11 6.00195"],t.J)
B.cF=new A.D(B.dX)
B.dM=s([B.cC,B.cF],t.l)
B.cA=new A.ag("arrowLeft02",B.dM)
B.d5=new A.ey(null)
B.d6=new A.ez(null)
B.d7=new A.bW("flex-start",0,"start")
B.t=new A.bW("center",2,"center")
B.d8=s(["models","models-and-database","database","database-api","orm","orm-query","orm-relations","table-sync","seeders","cache","storage"],t.s)
B.d9=s(["websockets","jobs-and-workers","isolate","isolate-tasks","logging"],t.s)
B.fL=new A.E("flint-story","Flint Story",null)
B.eV=new A.j("flint-vs-jaspr","Flint vs Jaspr")
B.dG=s([B.eV],t.L)
B.h0=new A.E("comparisons","Comparisons",B.dG)
B.fh=new A.j("introduction","Introduction")
B.eT=new A.j("getting-started","Getting Started")
B.fg=new A.j("installation","Install")
B.fq=new A.j("create-run","Create & Run")
B.f8=new A.j("cli","CLI")
B.eC=new A.j("project-structure","Project Structure")
B.fc=new A.j("building-a-feature","Building A Feature")
B.eN=new A.j("common-patterns","Common Patterns")
B.fA=new A.j("testing","Testing")
B.dJ=s([B.fh,B.eT,B.fg,B.fq,B.f8,B.eC,B.fc,B.eN,B.fA],t.L)
B.hc=new A.E("start","Start",B.dJ)
B.ft=new A.j("routing","Overview")
B.fJ=new A.j("route-params","Route Params")
B.fi=new A.j("query-params","Query Params")
B.fC=new A.j("request-response","Request & Response")
B.f0=new A.j("request-body","Request Body")
B.fk=new A.j("file-uploads","File Uploads")
B.fu=new A.j("route-groups","Route Groups")
B.dw=s([B.ft,B.fJ,B.fi,B.fC,B.f0,B.fk,B.fu],t.L)
B.fS=new A.E("routing","Routing",B.dw)
B.fm=new A.j("middleware","Overview")
B.eE=new A.j("validation","Input Validation")
B.dK=s([B.fm,B.eE],t.L)
B.fZ=new A.E("middleware","Middleware",B.dK)
B.f3=new A.j("authentication","Overview")
B.f_=new A.j("sessions","Sessions & Cookies")
B.eG=new A.j("sessions-and-cookies","Session Details")
B.fw=new A.j("security","Security")
B.fr=new A.j("security-and-utilities","Security Utilities")
B.fH=new A.j("errors","Errors & Exceptions")
B.eR=new A.j("helpers","Helpers & Utils")
B.dr=s([B.f3,B.f_,B.eG,B.fw,B.fr,B.fH,B.eR],t.L)
B.fR=new A.E("authentication","Auth & Security",B.dr)
B.fn=new A.j("models","Overview")
B.eP=new A.j("models-and-database","Models And Database")
B.fa=new A.j("database","Database")
B.fv=new A.j("database-api","Database API")
B.fp=new A.j("orm","ORM")
B.eK=new A.j("orm-query","Query")
B.eD=new A.j("orm-relations","Relations")
B.f9=new A.j("table-sync","Table Sync")
B.fx=new A.j("seeders","Seeders")
B.f7=new A.j("cache","Caching")
B.fy=new A.j("storage","Storage")
B.dA=s([B.fn,B.eP,B.fa,B.fv,B.fp,B.eK,B.eD,B.f9,B.fx,B.f7,B.fy],t.L)
B.fP=new A.E("data","Data",B.dA)
B.eI=new A.j("build-and-rendering","Build & Rendering")
B.eW=new A.j("frontend-ui","Frontend UI")
B.fs=new A.j("ui-widgets","UI Widgets & State")
B.fD=new A.j("views","Views")
B.eJ=new A.j("templates","Template Engine")
B.eX=new A.j("theme-mode","Light & Dark Mode")
B.dd=s([B.eI,B.eW,B.fs,B.fD,B.eJ,B.eX],t.L)
B.fO=new A.E("ui","Web UI",B.dd)
B.fF=new A.j("websockets","WebSockets")
B.fB=new A.j("jobs-and-workers","Jobs & Workers")
B.eF=new A.j("isolate","Isolate Tasks")
B.eS=new A.j("isolate-tasks","Isolate Details")
B.fj=new A.j("logging","Logging")
B.ds=s([B.fF,B.fB,B.eF,B.eS,B.fj],t.L)
B.h9=new A.E("background","Realtime & Workers",B.ds)
B.f2=new A.j("architecture","Architecture")
B.fl=new A.j("mail","Mail")
B.fI=new A.j("ai","AI Runtime")
B.eQ=new A.j("swagger-docs","Swagger Docs")
B.fe=new A.j("swagger-and-api-docs","Swagger Details")
B.fb=new A.j("deployment","Deployment")
B.dl=s([B.f2,B.fl,B.fI,B.eQ,B.fe,B.fb],t.L)
B.h4=new A.E("reference","Reference",B.dl)
B.dc=s([B.fL,B.h0,B.hc,B.fS,B.fZ,B.fR,B.fP,B.fO,B.h9,B.h4],A.aj("F<+(c,c,z<+(c,c)>?)>"))
B.dh=s(["mail","ai","swagger-docs","swagger-and-api-docs","deployment"],t.s)
B.aQ=new A.e("rgba(16, 185, 129, 0.12)")
B.cc=new A.a0(B.aQ,null)
B.cf=new A.a0(B.m,30)
B.dj=s([B.cc,B.cf],t.f)
B.aW=new A.e("rgba(14, 165, 233, 0.14)")
B.cl=new A.a0(B.aW,null)
B.ch=new A.a0(B.m,34)
B.dk=s([B.cl,B.ch],t.f)
B.b3=new A.e("rgba(56, 189, 248, 0.08)")
B.ci=new A.a0(B.b3,null)
B.cm=new A.a0(B.N,null)
B.cd=new A.a0(B.Y,null)
B.dm=s([B.ci,B.cm,B.cd],t.f)
B.dn=s(["authentication","sessions","sessions-and-cookies","security","security-and-utilities","errors","helpers"],t.s)
B.dp=s(["build-and-rendering","frontend-ui","ui-widgets","views","templates","theme-mode"],t.s)
B.fT=new A.E("flint-class","Flint Class","Core Framework")
B.fU=new A.E("request","Request","Core Framework")
B.h6=new A.E("response","Response","Core Framework")
B.fK=new A.E("router","Router","Core Framework")
B.h_=new A.E("middleware","Middleware","Core Framework")
B.h3=new A.E("model","Model","Database")
B.fM=new A.E("query-builder","Query Builder","Database")
B.h2=new A.E("migration","Migration","Database")
B.h7=new A.E("schema","Schema","Database")
B.fX=new A.E("auth","Auth Manager","Authentication")
B.fW=new A.E("guards","Auth Guards","Authentication")
B.fQ=new A.E("providers","Auth Providers","Authentication")
B.h5=new A.E("components","Components","Flint UI")
B.fN=new A.E("layout","Layout","Flint UI")
B.fY=new A.E("forms","Forms","Flint UI")
B.fV=new A.E("cache","Cache","Utilities")
B.h8=new A.E("session","Session","Utilities")
B.ha=new A.E("storage","Storage","Utilities")
B.h1=new A.E("mail","Mail","Utilities")
B.hb=new A.E("validation","Validation","Utilities")
B.dq=s([B.fT,B.fU,B.h6,B.fK,B.h_,B.h3,B.fM,B.h2,B.h7,B.fX,B.fW,B.fQ,B.h5,B.fN,B.fY,B.fV,B.h8,B.ha,B.h1,B.hb],A.aj("F<+(c,c,c)>"))
B.du=s([],A.aj("F<~(cR)>"))
B.af=s([],t.Y)
B.hz=s([],t.O)
B.dt=s([],A.aj("F<mt>"))
B.h=s([],A.aj("F<u?>"))
B.dy=s(["introduction","getting-started","installation","create-run","cli","project-structure","building-a-feature","common-patterns","testing"],t.s)
B.b4=new A.e("rgba(56, 189, 248, 0.16)")
B.cj=new A.a0(B.b4,null)
B.cg=new A.a0(B.m,32)
B.dB=s([B.cj,B.cg],t.f)
B.dD=s(["middleware","validation"],t.s)
B.b5=new A.e("rgba(56, 189, 248, 0.24)")
B.ck=new A.a0(B.b5,null)
B.bb=new A.e("rgba(52, 211, 153, 0.18)")
B.cn=new A.a0(B.bb,null)
B.dE=s([B.ck,B.cn],t.f)
B.dH=s(["routing","route-params","query-params","request-response","request-body","file-uploads","route-groups"],t.s)
B.bc=new A.e("rgba(52, 211, 153, 0.12)")
B.co=new A.a0(B.bc,null)
B.ce=new A.a0(B.m,28)
B.dL=s([B.co,B.ce],t.f)
B.ew={display:0,"max-width":1}
B.dN=new A.p(B.ew,["block","100%"],t.J)
B.es={display:0,"flex-direction":1}
B.dR=new A.p(B.es,["flex","row"],t.J)
B.ek=new A.p(B.Q,[],A.aj("p<c,n>"))
B.ai=new A.p(B.Q,[],A.aj("p<c,@>"))
B.ey={style:0}
B.er={"min-width":0,"max-width":1,"overflow-wrap":2}
B.dS=new A.p(B.er,["0","100%","break-word"],t.p)
B.en=new A.p(B.ey,[B.dS],t.J)
B.eq={position:0,inset:1,display:2,width:3,height:4,padding:5,margin:6,border:7,"border-radius":8,background:9,appearance:10,cursor:11}
B.P=new A.p(B.eq,["absolute","0","block","100%","100%","0","0","0","0","rgba(2, 6, 23, 0.78)","none","pointer"],t.p)
B.ak={"aria-label":0}
B.eo=new A.p(B.ak,["Close API navigation"],t.J)
B.ep=new A.p(B.ak,["Close guide navigation"],t.J)
B.am=new A.dl("auto")
B.eA=new A.dl("hidden")
B.R=new A.c6("absolute",2,"absolute")
B.S=new A.c6("fixed",3,"fixed")
B.eB=new A.c6("sticky",4,"sticky")
B.eH=new A.j("/client","Flint Client SDK")
B.eL=new A.j("/ai","Flint AI Engine")
B.eM=new A.j("/fullstack","Flint Dart (Fullstack)")
B.eO=new A.j("/fullstack/whats-new","What's New")
B.eU=new A.j("https://github.com/flint-dart/flint_dart/discussions","Discussions")
B.eY=new A.j("/fullstack/changelog","Fullstack Changelog")
B.eZ=new A.j("/mcp","Flint MCP Server")
B.f1=new A.j("/examples","Examples")
B.f4=new A.j("https://github.com/flint-dart/flint_dart/issues","Issues")
B.f5=new A.j("/fullstack/guides","Guides")
B.f6=new A.j("https://github.com/flint-dart/flint_dart/pulls","Pull requests")
B.fd=new A.j("/showcase","Built with Flint")
B.ff=new A.j("/blog","Blog")
B.fo=new A.j("/fullstack/api","API Reference")
B.fz=new A.j("/dart","Dart Lessons")
B.fE=new A.j("/showcase/submit","Submit a build")
B.fG=new A.j("/questions","Questions")
B.ez={flex:0,"flex-grow":1,"flex-shrink":2,"font-weight":3,"line-height":4,opacity:5,"z-index":6}
B.hd=new A.bo(B.ez,7,t.R)
B.et={svg:0,path:1,line:2,polyline:3,polygon:4,circle:5,rect:6,ellipse:7,title:8,g:9}
B.he=new A.bo(B.et,10,t.R)
B.hf=new A.a6(1,0,0,B.m)
B.hk=new A.X("100vh")
B.u=new A.dD(0,"neutral")
B.hB=new A.dD(1,"primary")
B.T=new A.fh("ease")
B.hm=A.aA("mm")
B.hn=A.aA("mn")
B.ho=A.aA("k_")
B.hp=A.aA("k0")
B.hq=A.aA("k1")
B.hr=A.aA("k2")
B.hs=A.aA("k3")
B.ht=A.aA("u")
B.hu=A.aA("kp")
B.hv=A.aA("kq")
B.hw=A.aA("kr")
B.hx=A.aA("ks")})();(function staticFields(){$.fF=null
$.aq=A.l([],t.f)
$.iw=null
$.ig=null
$.ie=null
$.jf=null
$.ja=null
$.jj=null
$.h9=null
$.hh=null
$.i4=null
$.fJ=A.l([],A.aj("F<z<u>?>"))
$.bA=null
$.cz=null
$.cA=null
$.hX=!1
$.P=B.o
$.j6=A.eC(t.N)
$.j5=A.eC(t.N)})();(function lazyInitializers(){var s=hunkHelpers.lazyFinal
s($,"mp","jr",()=>A.hc("_$dart_dartClosure"))
s($,"mo","ia",()=>A.hc("_$dart_dartClosure_dartJSInterop"))
s($,"mJ","jD",()=>A.l([new J.d2()],A.aj("F<ca>")))
s($,"mu","js",()=>A.aJ(A.fj({
toString:function(){return"$receiver$"}})))
s($,"mv","jt",()=>A.aJ(A.fj({$method$:null,
toString:function(){return"$receiver$"}})))
s($,"mw","ju",()=>A.aJ(A.fj(null)))
s($,"mx","jv",()=>A.aJ(function(){var $argumentsExpr$="$arguments$"
try{null.$method$($argumentsExpr$)}catch(r){return r.message}}()))
s($,"mA","jy",()=>A.aJ(A.fj(void 0)))
s($,"mB","jz",()=>A.aJ(function(){var $argumentsExpr$="$arguments$"
try{(void 0).$method$($argumentsExpr$)}catch(r){return r.message}}()))
s($,"mz","jx",()=>A.aJ(A.iE(null)))
s($,"my","jw",()=>A.aJ(function(){try{null.$method$}catch(r){return r.message}}()))
s($,"mD","jB",()=>A.aJ(A.iE(void 0)))
s($,"mC","jA",()=>A.aJ(function(){try{(void 0).$method$}catch(r){return r.message}}()))
s($,"mE","ib",()=>A.kt())
s($,"mI","hv",()=>A.jh(B.ht))
s($,"mG","hu",()=>new A.cO(new WeakMap(),A.aj("cO<ad<c,aO>>")))
s($,"mN","jH",()=>{var r=null
return A.a(r,B.d,r,r,r,r,r,A.a_(B.m),r,r,r,r,r,r,r,r,r,r,B.be,r,r,r,B.l,r,r,r,r,r,r,r,r,r,r,r,600,8,r,r,r,r,r,r,B.t,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,"none",r,r,r,r,r,r,8,r,r,r,r,r,r,r,r,B.X,r,r,r,r,A.kn(A.l([A.hL("color",120,B.T),A.hL("background",120,B.T),A.hL("border-color",120,B.T)],A.aj("F<az>"))),r,r,r,r,r,r,r)})
s($,"mP","hw",()=>new A.en(new A.dt(B.C,A.eC(A.aj("~(am)")),A.aj("dt<am>"))))
s($,"mO","jI",()=>{var r,q=null,p=A.a(q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,B.az,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q),o=A.a(q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,B.aH,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q),n=A.dB("bg",q),m=t.f,l=A.a(q,q,q,q,q,A.cH(A.l([A.eq(B.ab,B.dk),A.eq(B.aa,B.dj),A.hx("#f8fafc")],m)),q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q)
m=A.a(q,q,q,q,q,A.cH(A.l([A.eq(B.ab,B.dB),A.eq(B.aa,B.dL),A.hx("#05070d")],m)),q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q)
l=A.a(q,q,q,q,q,n,q,q,q,q,q,q,q,q,q,q,q,A.dB("text",q),q,q,m,q,q,q,q,q,q,q,q,q,q,q,A.ko("font.sans",q),q,q,q,q,q,q,q,q,q,q,q,q,q,q,l,q,B.j,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q)
m=A.a(q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,A.hx("inherit"),q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,B.X,q,q,q,q,q,q,q,q,q,q,q,q)
n=t.q
r=A.aj("F<ao>")
return A.iz(p,l,o,A.l([A.dx("flint-docs-rise",A.l([A.hF(A.a(q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,0,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,A.dz(22),q,q,q,q,q,q,q,q)),A.hG(A.a(q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,1,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,A.dz(0),q,q,q,q,q,q,q,q))],n)),A.dx("flint-docs-float",A.l([A.bX(0,A.a(q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,A.hK(A.l([A.dz(0),A.dy(0)],r)),q,q,q,q,q,q,q,q)),A.bX(50,A.a(q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,A.hK(A.l([A.dz(-16),A.dy("3deg")],r)),q,q,q,q,q,q,q,q)),A.bX(100,A.a(q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,A.hK(A.l([A.dz(0),A.dy(0)],r)),q,q,q,q,q,q,q,q))],n)),A.dx("flint-docs-orbit",A.l([A.hF(A.a(q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,A.dy(0),q,q,q,q,q,q,q,q)),A.hG(A.a(q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,A.dy("360deg"),q,q,q,q,q,q,q,q))],n)),A.dx("flint-docs-scan",A.l([A.hF(A.a(q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,A.iD(A.iB(-120)),q,q,q,q,q,q,q,q)),A.hG(A.a(q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,A.iD(A.iB(120)),q,q,q,q,q,q,q,q))],n)),A.dx("flint-docs-pulse",A.l([A.bX(0,A.a(q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,0.42,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q)),A.bX(50,A.a(q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,0.86,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q)),A.bX(100,A.a(q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,0.42,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q))],n))],t.O),m,"flint-docs-root",q,B.c7)})
s($,"mM","jG",()=>{var r=null,q=A.hy(16,0)
return A.a(r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,B.i,r,r,r,r,r,r,r,r,r,r,r,r,8,r,r,r,r,r,r,r,r,r,r,r,r,r,A.jX(0,r,16),r,r,1152,r,r,r,r,r,r,r,r,r,r,q,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r)})
s($,"mL","jF",()=>{var r=null,q=A.hy(16,12),p=A.a7(A.e6(52,211,153,0.4),"solid",1)
return A.a(r,r,r,r,r,A.e6(52,211,153,0.1),r,p,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,q,r,12,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r)})
s($,"mH","jC",()=>{var r=null,q=A.hy(16,12),p=A.a7(A.e6(248,113,113,0.4),"solid",1)
return A.a(r,r,r,r,r,A.e6(248,113,113,0.1),r,p,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,q,r,12,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r)})
s($,"mF","ic",()=>{var r=null
return A.a(r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,A.dB("text",r),r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,14,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,A.jW(0),r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r)})
s($,"mK","jE",()=>{var r=null
return A.a(r,r,r,r,r,A.dB("bg",r),r,r,r,r,r,r,r,r,r,r,r,A.dB("text",r),r,r,r,r,B.e,r,r,r,B.O,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,B.hk,0,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,B.J,r,r,r,r)})})();(function nativeSupport(){!function(){var s=function(a){var m={}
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
hunkHelpers.setOrUpdateInterceptorsByTag({ArrayBuffer:A.br,SharedArrayBuffer:A.br,ArrayBufferView:A.c3,DataView:A.da,Float32Array:A.db,Float64Array:A.dc,Int16Array:A.dd,Int32Array:A.de,Int8Array:A.df,Uint16Array:A.dg,Uint32Array:A.dh,Uint8ClampedArray:A.c4,CanvasPixelArray:A.c4,Uint8Array:A.di})
hunkHelpers.setOrUpdateLeafTags({ArrayBuffer:true,SharedArrayBuffer:true,ArrayBufferView:false,DataView:true,Float32Array:true,Float64Array:true,Int16Array:true,Int32Array:true,Int8Array:true,Uint16Array:true,Uint32Array:true,Uint8ClampedArray:true,CanvasPixelArray:true,Uint8Array:false})
A.bs.$nativeSuperclassTag="ArrayBufferView"
A.co.$nativeSuperclassTag="ArrayBufferView"
A.cp.$nativeSuperclassTag="ArrayBufferView"
A.c1.$nativeSuperclassTag="ArrayBufferView"
A.cq.$nativeSuperclassTag="ArrayBufferView"
A.cr.$nativeSuperclassTag="ArrayBufferView"
A.c2.$nativeSuperclassTag="ArrayBufferView"})()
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
var s=A.mb
if(typeof dartMainRunner==="function"){dartMainRunner(s,[])}else{s([])}})})()
//# sourceMappingURL=ui_docs.8666b8bfaefa.dart.js.map
