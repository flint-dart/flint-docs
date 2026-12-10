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
if(a[b]!==s){A.p2(b)}a[b]=r}var q=a[b]
a[c]=function(){return q}
return q}}function makeConstList(a,b){if(b!=null)A.f(a,b)
a.$flags=7
return a}function convertToFastObject(a){function t(){}t.prototype=a
new t()
return a}function convertAllToFastObject(a){for(var s=0;s<a.length;++s){convertToFastObject(a[s])}}var y=0
function instanceTearOffGetter(a,b){var s=null
return a?function(c){if(s===null)s=A.kF(b)
return new s(c,this)}:function(){if(s===null)s=A.kF(b)
return new s(this,null)}}function staticTearOffGetter(a){var s=null
return function(){if(s===null)s=A.kF(a).prototype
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
kK(a,b,c,d){return{i:a,p:b,e:c,x:d}},
jT(a){var s,r,q,p,o,n="_$dart_js",m=a[v.dispatchPropertyName]
if(m==null)if($.kH==null){A.oQ()
m=a[v.dispatchPropertyName]}if(m!=null){s=m.p
if(!1===s)return m.i
if(!0===s)return a
r=Object.getPrototypeOf(a)
if(s===r)return m.i
if(m.e===r)throw A.o(A.kr("Return interceptor for "+A.G(s(a,m))))}q=a.constructor
if(q==null)p=null
else{o=$.jm
if(o==null)o=$.jm=A.jS(n)
p=q[o]}if(p!=null)return p
p=A.oW(a)
if(p!=null)return p
if(typeof a=="function")return B.f6
s=Object.getPrototypeOf(a)
if(s==null)return B.b7
if(s===Object.prototype)return B.b7
if(typeof q=="function"){o=$.jm
if(o==null)o=$.jm=A.jS(n)
Object.defineProperty(q,o,{value:B.am,enumerable:false,writable:true,configurable:true})
return B.am}return B.am},
mT(a,b){if(a<0||a>4294967295)throw A.o(A.cb(a,0,4294967295,"length",null))
return J.mV(new Array(a),b)},
mU(a,b){if(a<0)throw A.o(A.dD("Length must be a non-negative integer: "+a,null))
return A.f(new Array(a),b.h("O<0>"))},
mV(a,b){var s=A.f(a,b.h("O<0>"))
s.$flags=1
return s},
l1(a){if(a<256)switch(a){case 9:case 10:case 11:case 12:case 13:case 32:case 133:case 160:return!0
default:return!1}switch(a){case 5760:case 8192:case 8193:case 8194:case 8195:case 8196:case 8197:case 8198:case 8199:case 8200:case 8201:case 8202:case 8232:case 8233:case 8239:case 8287:case 12288:case 65279:return!0
default:return!1}},
mW(a,b){var s,r
for(s=a.length;b<s;){r=a.charCodeAt(b)
if(r!==32&&r!==13&&!J.l1(r))break;++b}return b},
mX(a,b){var s,r,q
for(s=a.length;b>0;b=r){r=b-1
if(!(r<s))return A.C(a,r)
q=a.charCodeAt(r)
if(q!==32&&q!==13&&!J.l1(q))break}return b},
az(a){if(typeof a=="number"){if(Math.floor(a)==a)return J.cD.prototype
return J.eh.prototype}if(typeof a=="string")return J.bL.prototype
if(a==null)return J.cE.prototype
if(typeof a=="boolean")return J.eg.prototype
if(Array.isArray(a))return J.O.prototype
if(typeof a!="object"){if(typeof a=="function")return J.bi.prototype
if(typeof a=="symbol")return J.c6.prototype
if(typeof a=="bigint")return J.c5.prototype
return a}if(a instanceof A.D)return a
return J.jT(a)},
bf(a){if(typeof a=="string")return J.bL.prototype
if(a==null)return a
if(Array.isArray(a))return J.O.prototype
if(typeof a!="object"){if(typeof a=="function")return J.bi.prototype
if(typeof a=="symbol")return J.c6.prototype
if(typeof a=="bigint")return J.c5.prototype
return a}if(a instanceof A.D)return a
return J.jT(a)},
hl(a){if(a==null)return a
if(Array.isArray(a))return J.O.prototype
if(typeof a!="object"){if(typeof a=="function")return J.bi.prototype
if(typeof a=="symbol")return J.c6.prototype
if(typeof a=="bigint")return J.c5.prototype
return a}if(a instanceof A.D)return a
return J.jT(a)},
oN(a){if(typeof a=="string")return J.bL.prototype
if(a==null)return a
if(!(a instanceof A.D))return J.ce.prototype
return a},
dv(a){if(a==null)return a
if(typeof a!="object"){if(typeof a=="function")return J.bi.prototype
if(typeof a=="symbol")return J.c6.prototype
if(typeof a=="bigint")return J.c5.prototype
return a}if(a instanceof A.D)return a
return J.jT(a)},
a4(a,b){if(a==null)return b==null
if(typeof a!="object")return b!=null&&a===b
return J.az(a).D(a,b)},
b8(a,b){if(typeof b==="number")if(Array.isArray(a)||typeof a=="string"||A.oT(a,a[v.dispatchPropertyName]))if(b>>>0===b&&b<a.length)return a[b]
return J.bf(a).j(a,b)},
mu(a,b){return J.oN(a).c1(a,b)},
mv(a,b){return J.bf(a).G(a,b)},
mw(a,b){return J.hl(a).C(a,b)},
mx(a,b){return J.dv(a).H(a,b)},
kS(a){return J.dv(a).gO(a)},
b9(a){return J.az(a).gE(a)},
my(a){return J.bf(a).gP(a)},
bE(a){return J.hl(a).gv(a)},
dy(a){return J.bf(a).gk(a)},
mz(a){return J.az(a).gJ(a)},
kT(a,b,c){return J.hl(a).a6(a,b,c)},
kU(a,b,c,d){return J.hl(a).cg(a,b,c,d)},
mA(a,b){return J.dv(a).R(a,b)},
R(a){return J.az(a).i(a)},
c4:function c4(){},
eg:function eg(){},
cE:function cE(){},
a:function a(){},
bw:function bw(){},
eH:function eH(){},
ce:function ce(){},
bi:function bi(){},
c5:function c5(){},
c6:function c6(){},
O:function O(a){this.$ti=a},
ef:function ef(){},
i1:function i1(a){this.$ti=a},
bF:function bF(a,b,c){var _=this
_.a=a
_.b=b
_.c=0
_.d=null
_.$ti=c},
cF:function cF(){},
cD:function cD(){},
eh:function eh(){},
bL:function bL(){}},A={kh:function kh(){},
bA(a,b){a=a+b&536870911
a=a+((a&524287)<<10)&536870911
return a^a>>>6},
kq(a){a=a+((a&67108863)<<3)&536870911
a^=a>>>11
return a+((a&16383)<<15)&536870911},
kE(a,b,c){return a},
kJ(a){var s,r
for(s=$.aQ.length,r=0;r<s;++r)if(a===$.aQ[r])return!0
return!1},
ib(a,b,c,d){if(t.r.b(a))return new A.bG(a,b,c.h("@<0>").A(d).h("bG<1,2>"))
return new A.ae(a,b,c.h("@<0>").A(d).h("ae<1,2>"))},
mR(){return new A.bP("No element")},
ek:function ek(a){this.a=a},
ct:function ct(a){this.a=a},
iH:function iH(){},
q:function q(){},
at:function at(){},
bl:function bl(a,b,c){var _=this
_.a=a
_.b=b
_.c=0
_.d=null
_.$ti=c},
ae:function ae(a,b,c){this.a=a
this.b=b
this.$ti=c},
bG:function bG(a,b,c){this.a=a
this.b=b
this.$ti=c},
cN:function cN(a,b,c){var _=this
_.a=null
_.b=a
_.c=b
_.$ti=c},
a_:function a_(a,b,c){this.a=a
this.b=b
this.$ti=c},
au:function au(a,b,c){this.a=a
this.b=b
this.$ti=c},
d2:function d2(a,b,c){this.a=a
this.b=b
this.$ti=c},
aw:function aw(){},
d0:function d0(){},
cf:function cf(){},
l_(){throw A.o(A.aO("Cannot modify unmodifiable Map"))},
m6(a){var s=A.m5(a)
if(s!=null)return s
return"minified:"+a},
oT(a,b){var s
if(b!=null){s=b.x
if(s!=null)return s}return t.aU.b(a)},
G(a){var s
if(typeof a=="string")return a
if(typeof a=="number"){if(a!==0)return""+a}else if(!0===a)return"true"
else if(!1===a)return"false"
else if(a==null)return"null"
s=J.R(a)
return s},
eK(a){var s,r=$.l8
if(r==null)r=$.l8=Symbol("identityHashCode")
s=a[r]
if(s==null){s=Math.random()*0x3fffffff|0
a[r]=s}return s},
n0(a,b){var s,r,q,p,o,n=null,m=/^\s*[+-]?((0x[a-f0-9]+)|(\d+)|([a-z0-9]+))\s*$/i.exec(a)
if(m==null)return n
if(3>=m.length)return A.C(m,3)
s=m[3]
if(b<2||b>36)throw A.o(A.cb(b,2,36,"radix",n))
if(b===10&&s!=null)return parseInt(a,10)
if(b<10||s==null){r=b<=10?47+b:86+b
q=m[1]
for(p=q.length,o=0;o<p;++o)if((q.charCodeAt(o)|32)>r)return n}return parseInt(a,b)},
eL(a){var s,r,q,p
if(a instanceof A.D)return A.aP(A.aR(a),null)
s=J.az(a)
if(s===B.f5||s===B.f7||t.ak.b(a)){r=B.ao(a)
if(r!=="Object"&&r!=="")return r
q=a.constructor
if(typeof q=="function"){p=q.name
if(typeof p=="string"&&p!=="Object"&&p!=="")return p}}return A.aP(A.aR(a),null)},
l9(a){var s,r,q
if(a==null||typeof a=="number"||A.jD(a))return J.R(a)
if(typeof a=="string")return JSON.stringify(a)
if(a instanceof A.br)return a.i(0)
if(a instanceof A.bp)return a.bZ(!0)
s=$.ml()
for(r=0;r<1;++r){q=s[r].e1(a)
if(q!=null)return q}return"Instance of '"+A.eL(a)+"'"},
an(a){var s
if(a<=65535)return String.fromCharCode(a)
if(a<=1114111){s=a-65536
return String.fromCharCode((B.w.bV(s,10)|55296)>>>0,s&1023|56320)}throw A.o(A.cb(a,0,1114111,null,null))},
n_(a){var s=a.$thrownJsError
if(s==null)return null
return A.bC(s)},
la(a,b){var s
if(a.$thrownJsError==null){s=new Error()
A.ah(a,s)
a.$thrownJsError=s
s.stack=b.i(0)}},
C(a,b){if(a==null)J.dy(a)
throw A.o(A.jQ(a,b))},
jQ(a,b){var s,r="index"
if(!A.lH(b))return new A.bh(!0,b,r,null)
s=A.W(J.dy(a))
if(b<0||b>=s)return A.a9(b,s,a,r)
return A.n1(b,r)},
o(a){return A.ah(a,new Error())},
ah(a,b){var s
if(a==null)a=new A.bn()
b.dartException=a
s=A.p4
if("defineProperty" in Object){Object.defineProperty(b,"message",{get:s})
b.name=""}else b.toString=s
return b},
p4(){return J.R(this.dartException)},
bZ(a,b){throw A.ah(a,b==null?new Error():b)},
hm(a,b,c){var s
if(b==null)b=0
if(c==null)c=0
s=Error()
A.bZ(A.nN(a,b,c),s)},
nN(a,b,c){var s,r,q,p,o,n,m,l,k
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
return new A.d1("'"+s+"': Cannot "+o+" "+l+k+n)},
dx(a){throw A.o(A.aA(a))},
bo(a){var s,r,q,p,o,n
a=A.m0(a.replace(String({}),"$receiver$"))
s=a.match(/\\\$[a-zA-Z]+\\\$/g)
if(s==null)s=A.f([],t.s)
r=s.indexOf("\\$arguments\\$")
q=s.indexOf("\\$argumentsExpr\\$")
p=s.indexOf("\\$expr\\$")
o=s.indexOf("\\$method\\$")
n=s.indexOf("\\$receiver\\$")
return new A.iY(a.replace(new RegExp("\\\\\\$arguments\\\\\\$","g"),"((?:x|[^x])*)").replace(new RegExp("\\\\\\$argumentsExpr\\\\\\$","g"),"((?:x|[^x])*)").replace(new RegExp("\\\\\\$expr\\\\\\$","g"),"((?:x|[^x])*)").replace(new RegExp("\\\\\\$method\\\\\\$","g"),"((?:x|[^x])*)").replace(new RegExp("\\\\\\$receiver\\\\\\$","g"),"((?:x|[^x])*)"),r,q,p,o,n)},
iZ(a){return function($expr$){var $argumentsExpr$="$arguments$"
try{$expr$.$method$($argumentsExpr$)}catch(s){return s.message}}(a)},
li(a){return function($expr$){try{$expr$.$method$}catch(s){return s.message}}(a)},
ki(a,b){var s=b==null,r=s?null:b.method
return new A.ei(a,r,s?null:b.receiver)},
bg(a){var s
if(a==null)return new A.iA(a)
if(a instanceof A.cA){s=a.a
return A.bD(a,s==null?A.aq(s):s)}if(typeof a!=="object")return a
if("dartException" in a)return A.bD(a,a.dartException)
return A.ox(a)},
bD(a,b){if(t.C.b(b))if(b.$thrownJsError==null)b.$thrownJsError=a
return b},
ox(a){var s,r,q,p,o,n,m,l,k,j,i,h,g
if(!("message" in a))return a
s=a.message
if("number" in a&&typeof a.number=="number"){r=a.number
q=r&65535
if((B.w.bV(r,16)&8191)===10)switch(q){case 438:return A.bD(a,A.ki(A.G(s)+" (Error "+q+")",null))
case 445:case 5007:A.G(s)
return A.bD(a,new A.cT())}}if(a instanceof TypeError){p=$.m8()
o=$.m9()
n=$.ma()
m=$.mb()
l=$.me()
k=$.mf()
j=$.md()
$.mc()
i=$.mh()
h=$.mg()
g=p.T(s)
if(g!=null)return A.bD(a,A.ki(A.F(s),g))
else{g=o.T(s)
if(g!=null){g.method="call"
return A.bD(a,A.ki(A.F(s),g))}else if(n.T(s)!=null||m.T(s)!=null||l.T(s)!=null||k.T(s)!=null||j.T(s)!=null||m.T(s)!=null||i.T(s)!=null||h.T(s)!=null){A.F(s)
return A.bD(a,new A.cT())}}return A.bD(a,new A.fd(typeof s=="string"?s:""))}if(a instanceof RangeError){if(typeof s=="string"&&s.indexOf("call stack")!==-1)return new A.cZ()
s=function(b){try{return String(b)}catch(f){}return null}(a)
return A.bD(a,new A.bh(!1,null,null,typeof s=="string"?s.replace(/^RangeError:\s*/,""):s))}if(typeof InternalError=="function"&&a instanceof InternalError)if(typeof s=="string"&&s==="too much recursion")return new A.cZ()
return a},
bC(a){var s
if(a instanceof A.cA)return a.b
if(a==null)return new A.dk(a)
s=a.$cachedTrace
if(s!=null)return s
s=new A.dk(a)
if(typeof a==="object")a.$cachedTrace=s
return s},
lY(a){if(a==null)return J.b9(a)
if(typeof a=="object")return A.eK(a)
return J.b9(a)},
oL(a,b){var s,r,q,p=a.length
for(s=0;s<p;s=q){r=s+1
q=r+1
b.l(0,a[s],a[r])}return b},
oM(a,b){var s,r=a.length
for(s=0;s<r;++s)b.B(0,a[s])
return b},
o0(a,b,c,d,e,f){t.Z.a(a)
switch(A.W(b)){case 0:return a.$0()
case 1:return a.$1(c)
case 2:return a.$2(c,d)
case 3:return a.$3(c,d,e)
case 4:return a.$4(c,d,e,f)}throw A.o(new A.ja("Unsupported number of arguments for wrapped closure"))},
jL(a,b){var s=a.$identity
if(!!s)return s
s=A.oG(a,b)
a.$identity=s
return s},
oG(a,b){var s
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
return function(c,d,e){return function(f,g,h,i){return e(c,d,f,g,h,i)}}(a,b,A.o0)},
mH(a2){var s,r,q,p,o,n,m,l,k,j,i=a2.co,h=a2.iS,g=a2.iI,f=a2.nDA,e=a2.aI,d=a2.fs,c=a2.cs,b=d[0],a=c[0],a0=i[b],a1=a2.fT
a1.toString
s=h?Object.create(new A.eU().constructor.prototype):Object.create(new A.c_(null,null).constructor.prototype)
s.$initialize=s.constructor
r=h?function static_tear_off(){this.$initialize()}:function tear_off(a3,a4){this.$initialize(a3,a4)}
s.constructor=r
r.prototype=s
s.$_name=b
s.$_target=a0
q=!h
if(q)p=A.kZ(b,a0,g,f)
else{s.$static_name=b
p=a0}s.$S=A.mD(a1,h,g)
s[a]=p
for(o=p,n=1;n<d.length;++n){m=d[n]
if(typeof m=="string"){l=i[m]
k=m
m=l}else k=""
j=c[n]
if(j!=null){if(q)m=A.kZ(k,m,g,f)
s[j]=m}if(n===e)o=m}s.$C=o
s.$R=a2.rC
s.$D=a2.dV
return r},
mD(a,b,c){if(typeof a=="number")return a
if(typeof a=="string"){if(b)throw A.o("Cannot compute signature for static tearoff.")
return function(d,e){return function(){return e(this,d)}}(a,A.mB)}throw A.o("Error in functionType of tearoff")},
mE(a,b,c,d){var s=A.kY
switch(b?-1:a){case 0:return function(e,f){return function(){return f(this)[e]()}}(c,s)
case 1:return function(e,f){return function(g){return f(this)[e](g)}}(c,s)
case 2:return function(e,f){return function(g,h){return f(this)[e](g,h)}}(c,s)
case 3:return function(e,f){return function(g,h,i){return f(this)[e](g,h,i)}}(c,s)
case 4:return function(e,f){return function(g,h,i,j){return f(this)[e](g,h,i,j)}}(c,s)
case 5:return function(e,f){return function(g,h,i,j,k){return f(this)[e](g,h,i,j,k)}}(c,s)
default:return function(e,f){return function(){return e.apply(f(this),arguments)}}(d,s)}},
kZ(a,b,c,d){if(c)return A.mG(a,b,d)
return A.mE(b.length,d,a,b)},
mF(a,b,c,d){var s=A.kY,r=A.mC
switch(b?-1:a){case 0:throw A.o(new A.eP("Intercepted function with no arguments."))
case 1:return function(e,f,g){return function(){return f(this)[e](g(this))}}(c,r,s)
case 2:return function(e,f,g){return function(h){return f(this)[e](g(this),h)}}(c,r,s)
case 3:return function(e,f,g){return function(h,i){return f(this)[e](g(this),h,i)}}(c,r,s)
case 4:return function(e,f,g){return function(h,i,j){return f(this)[e](g(this),h,i,j)}}(c,r,s)
case 5:return function(e,f,g){return function(h,i,j,k){return f(this)[e](g(this),h,i,j,k)}}(c,r,s)
case 6:return function(e,f,g){return function(h,i,j,k,l){return f(this)[e](g(this),h,i,j,k,l)}}(c,r,s)
default:return function(e,f,g){return function(){var q=[g(this)]
Array.prototype.push.apply(q,arguments)
return e.apply(f(this),q)}}(d,r,s)}},
mG(a,b,c){var s,r
if($.kW==null)$.kW=A.kV("interceptor")
if($.kX==null)$.kX=A.kV("receiver")
s=b.length
r=A.mF(s,c,a,b)
return r},
kF(a){return A.mH(a)},
mB(a,b){return A.ds(v.typeUniverse,A.aR(a.a),b)},
kY(a){return a.a},
mC(a){return a.b},
kV(a){var s,r,q,p=new A.c_("receiver","interceptor"),o=Object.getOwnPropertyNames(p)
o.$flags=1
s=o
for(o=s.length,r=0;r<o;++r){q=s[r]
if(p[q]===a)return q}throw A.o(A.dD("Field name "+a+" not found.",null))},
jS(a){return v.getIsolateTag(a)},
oW(a){var s,r,q,p,o,n=A.F($.lW.$1(a)),m=$.jR[n]
if(m!=null){Object.defineProperty(a,v.dispatchPropertyName,{value:m,enumerable:false,writable:true,configurable:true})
return m.i}s=$.jY[n]
if(s!=null)return s
r=v.interceptorsByTag[n]
if(r==null){q=A.aZ($.lQ.$2(a,n))
if(q!=null){m=$.jR[q]
if(m!=null){Object.defineProperty(a,v.dispatchPropertyName,{value:m,enumerable:false,writable:true,configurable:true})
return m.i}s=$.jY[q]
if(s!=null)return s
r=v.interceptorsByTag[q]
n=q}}if(r==null)return null
s=r.prototype
p=n[0]
if(p==="!"){m=A.k1(s)
$.jR[n]=m
Object.defineProperty(a,v.dispatchPropertyName,{value:m,enumerable:false,writable:true,configurable:true})
return m.i}if(p==="~"){$.jY[n]=s
return s}if(p==="-"){o=A.k1(s)
Object.defineProperty(Object.getPrototypeOf(a),v.dispatchPropertyName,{value:o,enumerable:false,writable:true,configurable:true})
return o.i}if(p==="+")return A.lZ(a,s)
if(p==="*")throw A.o(A.kr(n))
if(v.leafTags[n]===true){o=A.k1(s)
Object.defineProperty(Object.getPrototypeOf(a),v.dispatchPropertyName,{value:o,enumerable:false,writable:true,configurable:true})
return o.i}else return A.lZ(a,s)},
lZ(a,b){var s=Object.getPrototypeOf(a)
Object.defineProperty(s,v.dispatchPropertyName,{value:J.kK(b,s,null,null),enumerable:false,writable:true,configurable:true})
return b},
k1(a){return J.kK(a,!1,null,!!a.$iH)},
oY(a,b,c){var s=b.prototype
if(v.leafTags[a]===true)return A.k1(s)
else return J.kK(s,c,null,null)},
oQ(){if(!0===$.kH)return
$.kH=!0
A.oR()},
oR(){var s,r,q,p,o,n,m,l
$.jR=Object.create(null)
$.jY=Object.create(null)
A.oP()
s=v.interceptorsByTag
r=Object.getOwnPropertyNames(s)
if(typeof window!="undefined"){window
q=function(){}
for(p=0;p<r.length;++p){o=r[p]
n=$.m_.$1(o)
if(n!=null){m=A.oY(o,s[o],n)
if(m!=null){Object.defineProperty(n,v.dispatchPropertyName,{value:m,enumerable:false,writable:true,configurable:true})
q.prototype=n}}}}for(p=0;p<r.length;++p){o=r[p]
if(/^[A-Za-z_]/.test(o)){l=s[o]
s["!"+o]=l
s["~"+o]=l
s["-"+o]=l
s["+"+o]=l
s["*"+o]=l}}},
oP(){var s,r,q,p,o,n,m=B.bk()
m=A.cl(B.bl,A.cl(B.bm,A.cl(B.ap,A.cl(B.ap,A.cl(B.bn,A.cl(B.bo,A.cl(B.bp(B.ao),m)))))))
if(typeof dartNativeDispatchHooksTransformer!="undefined"){s=dartNativeDispatchHooksTransformer
if(typeof s=="function")s=[s]
if(Array.isArray(s))for(r=0;r<s.length;++r){q=s[r]
if(typeof q=="function")m=q(m)||m}}p=m.getTag
o=m.getUnknownTag
n=m.prototypeForTag
$.lW=new A.jV(p)
$.lQ=new A.jW(o)
$.m_=new A.jX(n)},
cl(a,b){return a(b)||b},
oJ(a,b){var s=b.length,r=v.rttc[""+s+";"+a]
if(r==null)return null
if(s===0)return r
if(s===r.length)return r.apply(null,b)
return r(b)},
l2(a,b,c,d,e,f){var s=b?"m":"",r=c?"":"i",q=d?"u":"",p=e?"s":"",o=function(g,h){try{return new RegExp(g,h)}catch(n){return n}}(a,s+r+q+p+f)
if(o instanceof RegExp)return o
throw A.o(A.kf("Illegal RegExp pattern ("+String(o)+")",a))},
lV(a){if(a.indexOf("$",0)>=0)return a.replace(/\$/g,"$$$$")
return a},
m0(a){if(/[[\]{}()*+?.\\^$|]/.test(a))return a.replace(/[[\]{}()*+?.\\^$|]/g,"\\$&")
return a},
dw(a,b,c){var s
if(typeof b=="string")return A.p0(a,b,c)
if(b instanceof A.cG){s=b.gbM()
s.lastIndex=0
return a.replace(s,A.lV(c))}return A.p_(a,b,c)},
p_(a,b,c){var s,r,q,p
for(s=J.mu(b,a),s=s.gv(s),r=0,q="";s.n();){p=s.gt(s)
q=q+a.substring(r,p.gbs(p))+c
r=p.gbf(p)}s=q+a.substring(r)
return s.charCodeAt(0)==0?s:s},
p0(a,b,c){var s,r,q
if(b===""){if(a==="")return c
s=a.length
for(r=c,q=0;q<s;++q)r=r+a[q]+c
return r.charCodeAt(0)==0?r:r}if(a.indexOf(b,0)<0)return a
if(a.length<500||c.indexOf("$",0)>=0)return a.split(b).join(c)
return a.replace(new RegExp(A.m0(b),"g"),A.lV(c))},
x:function x(a,b){this.a=a
this.b=b},
Q:function Q(a,b,c){this.a=a
this.b=b
this.c=c},
cu:function cu(){},
hu:function hu(a,b,c){this.a=a
this.b=b
this.c=c},
B:function B(a,b,c){this.a=a
this.b=b
this.$ti=c},
d9:function d9(a,b){this.a=a
this.$ti=b},
bS:function bS(a,b,c){var _=this
_.a=a
_.b=b
_.c=0
_.d=null
_.$ti=c},
cv:function cv(){},
c1:function c1(a,b,c){this.a=a
this.b=b
this.$ti=c},
cW:function cW(){},
iY:function iY(a,b,c,d,e,f){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f},
cT:function cT(){},
ei:function ei(a,b,c){this.a=a
this.b=b
this.c=c},
fd:function fd(a){this.a=a},
iA:function iA(a){this.a=a},
cA:function cA(a,b){this.a=a
this.b=b},
dk:function dk(a){this.a=a
this.b=null},
br:function br(){},
dK:function dK(){},
dL:function dL(){},
f1:function f1(){},
eU:function eU(){},
c_:function c_(a,b){this.a=a
this.b=b},
eP:function eP(a){this.a=a},
bj:function bj(a){var _=this
_.a=0
_.f=_.e=_.d=_.c=_.b=null
_.r=0
_.$ti=a},
i2:function i2(a){this.a=a},
i6:function i6(a,b){var _=this
_.a=a
_.b=b
_.d=_.c=null},
bM:function bM(a,b){this.a=a
this.$ti=b},
cL:function cL(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=null
_.$ti=d},
i7:function i7(a,b){this.a=a
this.$ti=b},
bN:function bN(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=null
_.$ti=d},
V:function V(a,b){this.a=a
this.$ti=b},
cK:function cK(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=null
_.$ti=d},
jV:function jV(a){this.a=a},
jW:function jW(a){this.a=a},
jX:function jX(a){this.a=a},
bp:function bp(){},
cg:function cg(){},
ch:function ch(){},
cG:function cG(a,b){var _=this
_.a=a
_.b=b
_.e=_.d=_.c=null},
db:function db(a){this.b=a},
fi:function fi(a,b,c){this.a=a
this.b=b
this.c=c},
fj:function fj(a,b,c){var _=this
_.a=a
_.b=b
_.c=c
_.d=null},
eY:function eY(a,b){this.a=a
this.c=b},
fY:function fY(a,b,c){this.a=a
this.b=b
this.c=c},
fZ:function fZ(a,b,c){var _=this
_.a=a
_.b=b
_.c=c
_.d=null},
bV(a,b,c){if(a>>>0!==a||a>=c)throw A.o(A.jQ(b,a))},
c8:function c8(){},
cQ:function cQ(){},
et:function et(){},
c9:function c9(){},
cO:function cO(){},
cP:function cP(){},
eu:function eu(){},
ev:function ev(){},
ew:function ew(){},
ex:function ex(){},
ey:function ey(){},
ez:function ez(){},
eA:function eA(){},
cR:function cR(){},
eB:function eB(){},
dd:function dd(){},
de:function de(){},
df:function df(){},
dg:function dg(){},
km(a,b){var s=b.c
return s==null?b.c=A.dq(a,"b3",[b.x]):s},
lc(a){var s=a.w
if(s===6||s===7)return A.lc(a.x)
return s===11||s===12},
n5(a){return a.as},
ak(a){return A.ju(v.typeUniverse,a,!1)},
bW(a1,a2,a3,a4){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0=a2.w
switch(a0){case 5:case 1:case 2:case 3:case 4:return a2
case 6:s=a2.x
r=A.bW(a1,s,a3,a4)
if(r===s)return a2
return A.ls(a1,r,!0)
case 7:s=a2.x
r=A.bW(a1,s,a3,a4)
if(r===s)return a2
return A.lr(a1,r,!0)
case 8:q=a2.y
p=A.ck(a1,q,a3,a4)
if(p===q)return a2
return A.dq(a1,a2.x,p)
case 9:o=a2.x
n=A.bW(a1,o,a3,a4)
m=a2.y
l=A.ck(a1,m,a3,a4)
if(n===o&&l===m)return a2
return A.kv(a1,n,l)
case 10:k=a2.x
j=a2.y
i=A.ck(a1,j,a3,a4)
if(i===j)return a2
return A.lt(a1,k,i)
case 11:h=a2.x
g=A.bW(a1,h,a3,a4)
f=a2.y
e=A.os(a1,f,a3,a4)
if(g===h&&e===f)return a2
return A.lq(a1,g,e)
case 12:d=a2.y
a4+=d.length
c=A.ck(a1,d,a3,a4)
o=a2.x
n=A.bW(a1,o,a3,a4)
if(c===d&&n===o)return a2
return A.kw(a1,n,c,!0)
case 13:b=a2.x
if(b<a4)return a2
a=a3[b-a4]
if(a==null)return a2
return a
default:throw A.o(A.dG("Attempted to substitute unexpected RTI kind "+a0))}},
ck(a,b,c,d){var s,r,q,p,o=b.length,n=A.jv(o)
for(s=!1,r=0;r<o;++r){q=b[r]
p=A.bW(a,q,c,d)
if(p!==q)s=!0
n[r]=p}return s?n:b},
ot(a,b,c,d){var s,r,q,p,o,n,m=b.length,l=A.jv(m)
for(s=!1,r=0;r<m;r+=3){q=b[r]
p=b[r+1]
o=b[r+2]
n=A.bW(a,o,c,d)
if(n!==o)s=!0
l.splice(r,3,q,p,n)}return s?l:b},
os(a,b,c,d){var s,r=b.a,q=A.ck(a,r,c,d),p=b.b,o=A.ck(a,p,c,d),n=b.c,m=A.ot(a,n,c,d)
if(q===r&&o===p&&m===n)return b
s=new A.fx()
s.a=q
s.b=o
s.c=m
return s},
f(a,b){a[v.arrayRti]=b
return a},
lT(a){var s=a.$S
if(s!=null){if(typeof s=="number")return A.oO(s)
return a.$S()}return null},
oS(a,b){var s
if(A.lc(b))if(a instanceof A.br){s=A.lT(a)
if(s!=null)return s}return A.aR(a)},
aR(a){if(a instanceof A.D)return A.L(a)
if(Array.isArray(a))return A.af(a)
return A.kz(J.az(a))},
af(a){var s=a[v.arrayRti],r=t.b
if(s==null)return r
if(s.constructor!==r.constructor)return r
return s},
L(a){var s=a.$ti
return s!=null?s:A.kz(a)},
kz(a){var s=a.constructor,r=s.$ccache
if(r!=null)return r
return A.nY(a,s)},
nY(a,b){var s=a instanceof A.br?Object.getPrototypeOf(Object.getPrototypeOf(a)).constructor:b,r=A.nB(v.typeUniverse,s.name)
b.$ccache=r
return r},
oO(a){var s,r=v.types,q=r[a]
if(typeof q=="string"){s=A.ju(v.typeUniverse,q,!1)
r[a]=s
return s}return q},
cm(a){return A.bX(A.L(a))},
kC(a){var s
if(a instanceof A.bp)return A.oK(a.$r,a.aY())
s=a instanceof A.br?A.lT(a):null
if(s!=null)return s
if(t.dm.b(a))return J.mz(a).a
if(Array.isArray(a))return A.af(a)
return A.aR(a)},
bX(a){var s=a.r
return s==null?a.r=new A.jt(a):s},
oK(a,b){var s,r,q=b,p=q.length
if(p===0)return t.bQ
if(0>=p)return A.C(q,0)
s=A.ds(v.typeUniverse,A.kC(q[0]),"@<0>")
for(r=1;r<p;++r){if(!(r<q.length))return A.C(q,r)
s=A.lv(v.typeUniverse,s,A.kC(q[r]))}return A.ds(v.typeUniverse,s,a)},
b7(a){return A.bX(A.ju(v.typeUniverse,a,!1))},
nX(a){var s=this
s.b=A.op(s)
return s.b(a)},
op(a){var s,r,q,p,o
if(a===t.K)return A.o6
if(A.bY(a))return A.oa
s=a.w
if(s===6)return A.nS
if(s===1)return A.lJ
if(s===7)return A.o1
r=A.oo(a)
if(r!=null)return r
if(s===8){q=a.x
if(a.y.every(A.bY)){a.f="$i"+q
if(q==="u")return A.o4
if(a===t.m)return A.o3
return A.o9}}else if(s===10){p=A.oJ(a.x,a.y)
o=p==null?A.lJ:p
return o==null?A.aq(o):o}return A.nQ},
oo(a){if(a.w===8){if(a===t.S)return A.lH
if(a===t.i||a===t.o)return A.o5
if(a===t.N)return A.o8
if(a===t.y)return A.jD}return null},
nW(a){var s=this,r=A.nP
if(A.bY(s))r=A.nJ
else if(s===t.K)r=A.aq
else if(A.cn(s)){r=A.nR
if(s===t.h6)r=A.kx
else if(s===t.dk)r=A.aZ
else if(s===t.fQ)r=A.nE
else if(s===t.cg)r=A.ly
else if(s===t.cD)r=A.nG
else if(s===t.an)r=A.a6}else if(s===t.S)r=A.W
else if(s===t.N)r=A.F
else if(s===t.y)r=A.hj
else if(s===t.o)r=A.nH
else if(s===t.i)r=A.nF
else if(s===t.m)r=A.m
s.a=r
return s.a(a)},
nQ(a){var s=this
if(a==null)return A.cn(s)
return A.oU(v.typeUniverse,A.oS(a,s),s)},
nS(a){if(a==null)return!0
return this.x.b(a)},
o9(a){var s,r=this
if(a==null)return A.cn(r)
s=r.f
if(a instanceof A.D)return!!a[s]
return!!J.az(a)[s]},
o4(a){var s,r=this
if(a==null)return A.cn(r)
if(typeof a!="object")return!1
if(Array.isArray(a))return!0
s=r.f
if(a instanceof A.D)return!!a[s]
return!!J.az(a)[s]},
o3(a){var s=this
if(a==null)return!1
if(typeof a=="object"){if(a instanceof A.D)return!!a[s.f]
return!0}if(typeof a=="function")return!0
return!1},
lI(a){if(typeof a=="object"){if(a instanceof A.D)return t.m.b(a)
return!0}if(typeof a=="function")return!0
return!1},
nP(a){var s=this
if(a==null){if(A.cn(s))return a}else if(s.b(a))return a
throw A.ah(A.lD(a,s),new Error())},
nR(a){var s=this
if(a==null||s.b(a))return a
throw A.ah(A.lD(a,s),new Error())},
lD(a,b){return new A.dn("TypeError: "+A.ll(a,A.aP(b,null)))},
ll(a,b){return A.dY(a)+": type '"+A.aP(A.kC(a),null)+"' is not a subtype of type '"+b+"'"},
aY(a,b){return new A.dn("TypeError: "+A.ll(a,b))},
o1(a){var s=this
return s.x.b(a)||A.km(v.typeUniverse,s).b(a)},
o6(a){return a!=null},
aq(a){if(a!=null)return a
throw A.ah(A.aY(a,"Object"),new Error())},
oa(a){return!0},
nJ(a){return a},
lJ(a){return!1},
jD(a){return!0===a||!1===a},
hj(a){if(!0===a)return!0
if(!1===a)return!1
throw A.ah(A.aY(a,"bool"),new Error())},
nE(a){if(!0===a)return!0
if(!1===a)return!1
if(a==null)return a
throw A.ah(A.aY(a,"bool?"),new Error())},
nF(a){if(typeof a=="number")return a
throw A.ah(A.aY(a,"double"),new Error())},
nG(a){if(typeof a=="number")return a
if(a==null)return a
throw A.ah(A.aY(a,"double?"),new Error())},
lH(a){return typeof a=="number"&&Math.floor(a)===a},
W(a){if(typeof a=="number"&&Math.floor(a)===a)return a
throw A.ah(A.aY(a,"int"),new Error())},
kx(a){if(typeof a=="number"&&Math.floor(a)===a)return a
if(a==null)return a
throw A.ah(A.aY(a,"int?"),new Error())},
o5(a){return typeof a=="number"},
nH(a){if(typeof a=="number")return a
throw A.ah(A.aY(a,"num"),new Error())},
ly(a){if(typeof a=="number")return a
if(a==null)return a
throw A.ah(A.aY(a,"num?"),new Error())},
o8(a){return typeof a=="string"},
F(a){if(typeof a=="string")return a
throw A.ah(A.aY(a,"String"),new Error())},
aZ(a){if(typeof a=="string")return a
if(a==null)return a
throw A.ah(A.aY(a,"String?"),new Error())},
m(a){if(A.lI(a))return a
throw A.ah(A.aY(a,"JSObject"),new Error())},
a6(a){if(a==null)return a
if(A.lI(a))return a
throw A.ah(A.aY(a,"JSObject?"),new Error())},
lN(a,b){var s,r,q
for(s="",r="",q=0;q<a.length;++q,r=", ")s+=r+A.aP(a[q],b)
return s},
of(a,b){var s,r,q,p,o,n,m=a.x,l=a.y
if(""===m)return"("+A.lN(l,b)+")"
s=l.length
r=m.split(",")
q=r.length-s
for(p="(",o="",n=0;n<s;++n,o=", "){p+=o
if(q===0)p+="{"
p+=A.aP(l[n],b)
if(q>=0)p+=" "+r[q];++q}return p+"})"},
lE(a3,a4,a5){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1=", ",a2=null
if(a5!=null){s=a5.length
if(a4==null)a4=A.f([],t.s)
else a2=a4.length
r=a4.length
for(q=s;q>0;--q)B.a.B(a4,"T"+(r+q))
for(p=t.X,o="<",n="",q=0;q<s;++q,n=a1){m=a4.length
l=m-1-q
if(!(l>=0))return A.C(a4,l)
o=o+n+a4[l]
k=a5[q]
j=k.w
if(!(j===2||j===3||j===4||j===5||k===p))o+=" extends "+A.aP(k,a4)}o+=">"}else o=""
p=a3.x
i=a3.y
h=i.a
g=h.length
f=i.b
e=f.length
d=i.c
c=d.length
b=A.aP(p,a4)
for(a="",a0="",q=0;q<g;++q,a0=a1)a+=a0+A.aP(h[q],a4)
if(e>0){a+=a0+"["
for(a0="",q=0;q<e;++q,a0=a1)a+=a0+A.aP(f[q],a4)
a+="]"}if(c>0){a+=a0+"{"
for(a0="",q=0;q<c;q+=3,a0=a1){a+=a0
if(d[q+1])a+="required "
a+=A.aP(d[q+2],a4)+" "+d[q]}a+="}"}if(a2!=null){a4.toString
a4.length=a2}return o+"("+a+") => "+b},
aP(a,b){var s,r,q,p,o,n,m,l=a.w
if(l===5)return"erased"
if(l===2)return"dynamic"
if(l===3)return"void"
if(l===1)return"Never"
if(l===4)return"any"
if(l===6){s=a.x
r=A.aP(s,b)
q=s.w
return(q===11||q===12?"("+r+")":r)+"?"}if(l===7)return"FutureOr<"+A.aP(a.x,b)+">"
if(l===8){p=A.ow(a.x)
o=a.y
return o.length>0?p+("<"+A.lN(o,b)+">"):p}if(l===10)return A.of(a,b)
if(l===11)return A.lE(a,b,null)
if(l===12)return A.lE(a.x,b,a.y)
if(l===13){n=a.x
m=b.length
n=m-1-n
if(!(n>=0&&n<m))return A.C(b,n)
return b[n]}return"?"},
ow(a){var s=A.m5(a)
if(s!=null)return s
return"minified:"+a},
nC(a,b){var s=a.tR[b]
while(typeof s=="string")s=a.tR[s]
return s},
nB(a,b){var s,r,q,p,o,n=a.eT,m=n[b]
if(m==null)return A.ju(a,b,!1)
else if(typeof m=="number"){s=m
r=A.dr(a,5,"#")
q=A.jv(s)
for(p=0;p<s;++p)q[p]=r
o=A.dq(a,b,q)
n[b]=o
return o}else return m},
nA(a,b){return A.lw(a.tR,b)},
nz(a,b){return A.lw(a.eT,b)},
ju(a,b,c){var s,r=a.eC,q=r.get(b)
if(q!=null)return q
s=A.lu(a,null,b,!1)
r.set(b,s)
return s},
ds(a,b,c){var s,r,q=b.z
if(q==null)q=b.z=new Map()
s=q.get(c)
if(s!=null)return s
r=A.lu(a,b,c,!0)
q.set(c,r)
return r},
lv(a,b,c){var s,r,q,p=b.Q
if(p==null)p=b.Q=new Map()
s=c.as
r=p.get(s)
if(r!=null)return r
q=A.kv(a,b,c.w===9?c.y:[c])
p.set(s,q)
return q},
lu(a,b,c,d){return A.nr(A.nl(a,b,c,d))},
bB(a,b){b.a=A.nW
b.b=A.nX
return b},
dr(a,b,c){var s,r,q=a.eC.get(c)
if(q!=null)return q
s=new A.b4(null,null)
s.w=b
s.as=c
r=A.bB(a,s)
a.eC.set(c,r)
return r},
ls(a,b,c){var s,r=b.as+"?",q=a.eC.get(r)
if(q!=null)return q
s=A.nx(a,b,r,c)
a.eC.set(r,s)
return s},
nx(a,b,c,d){var s,r,q
if(d){s=b.w
r=!0
if(!A.bY(b))if(!(b===t.a||b===t.T))if(s!==6)r=s===7&&A.cn(b.x)
if(r)return b
else if(s===1)return t.a}q=new A.b4(null,null)
q.w=6
q.x=b
q.as=c
return A.bB(a,q)},
lr(a,b,c){var s,r=b.as+"/",q=a.eC.get(r)
if(q!=null)return q
s=A.nv(a,b,r,c)
a.eC.set(r,s)
return s},
nv(a,b,c,d){var s,r
if(d){s=b.w
if(A.bY(b)||b===t.K)return b
else if(s===1)return A.dq(a,"b3",[b])
else if(b===t.a||b===t.T)return t.eH}r=new A.b4(null,null)
r.w=7
r.x=b
r.as=c
return A.bB(a,r)},
ny(a,b){var s,r,q=""+b+"^",p=a.eC.get(q)
if(p!=null)return p
s=new A.b4(null,null)
s.w=13
s.x=b
s.as=q
r=A.bB(a,s)
a.eC.set(q,r)
return r},
dp(a){var s,r,q,p=a.length
for(s="",r="",q=0;q<p;++q,r=",")s+=r+a[q].as
return s},
nu(a){var s,r,q,p,o,n=a.length
for(s="",r="",q=0;q<n;q+=3,r=","){p=a[q]
o=a[q+1]?"!":":"
s+=r+p+o+a[q+2].as}return s},
dq(a,b,c){var s,r,q,p=b
if(c.length>0)p+="<"+A.dp(c)+">"
s=a.eC.get(p)
if(s!=null)return s
r=new A.b4(null,null)
r.w=8
r.x=b
r.y=c
if(c.length>0)r.c=c[0]
r.as=p
q=A.bB(a,r)
a.eC.set(p,q)
return q},
kv(a,b,c){var s,r,q,p,o,n
if(b.w===9){s=b.x
r=b.y.concat(c)}else{r=c
s=b}q=s.as+(";<"+A.dp(r)+">")
p=a.eC.get(q)
if(p!=null)return p
o=new A.b4(null,null)
o.w=9
o.x=s
o.y=r
o.as=q
n=A.bB(a,o)
a.eC.set(q,n)
return n},
lt(a,b,c){var s,r,q="+"+(b+"("+A.dp(c)+")"),p=a.eC.get(q)
if(p!=null)return p
s=new A.b4(null,null)
s.w=10
s.x=b
s.y=c
s.as=q
r=A.bB(a,s)
a.eC.set(q,r)
return r},
lq(a,b,c){var s,r,q,p,o,n=b.as,m=c.a,l=m.length,k=c.b,j=k.length,i=c.c,h=i.length,g="("+A.dp(m)
if(j>0){s=l>0?",":""
g+=s+"["+A.dp(k)+"]"}if(h>0){s=l>0?",":""
g+=s+"{"+A.nu(i)+"}"}r=n+(g+")")
q=a.eC.get(r)
if(q!=null)return q
p=new A.b4(null,null)
p.w=11
p.x=b
p.y=c
p.as=r
o=A.bB(a,p)
a.eC.set(r,o)
return o},
kw(a,b,c,d){var s,r=b.as+("<"+A.dp(c)+">"),q=a.eC.get(r)
if(q!=null)return q
s=A.nw(a,b,c,r,d)
a.eC.set(r,s)
return s},
nw(a,b,c,d,e){var s,r,q,p,o,n,m,l
if(e){s=c.length
r=A.jv(s)
for(q=0,p=0;p<s;++p){o=c[p]
if(o.w===1){r[p]=o;++q}}if(q>0){n=A.bW(a,b,r,0)
m=A.ck(a,c,r,0)
return A.kw(a,n,m,c!==m)}}l=new A.b4(null,null)
l.w=12
l.x=b
l.y=c
l.as=d
return A.bB(a,l)},
nl(a,b,c,d){return{u:a,e:b,r:c,s:[],p:0,n:d}},
nr(a){var s,r,q,p,o,n,m,l=a.r,k=a.s
for(s=l.length,r=0;r<s;){q=l.charCodeAt(r)
if(q>=48&&q<=57)r=A.nn(r+1,q,l,k)
else if((((q|32)>>>0)-97&65535)<26||q===95||q===36||q===124)r=A.ln(a,r,l,k,!1)
else if(q===46)r=A.ln(a,r,l,k,!0)
else{++r
switch(q){case 44:break
case 58:k.push(!1)
break
case 33:k.push(!0)
break
case 59:k.push(A.bU(a.u,a.e,k.pop()))
break
case 94:k.push(A.ny(a.u,k.pop()))
break
case 35:k.push(A.dr(a.u,5,"#"))
break
case 64:k.push(A.dr(a.u,2,"@"))
break
case 126:k.push(A.dr(a.u,3,"~"))
break
case 60:k.push(a.p)
a.p=k.length
break
case 62:A.np(a,k)
break
case 38:A.no(a,k)
break
case 63:p=a.u
k.push(A.ls(p,A.bU(p,a.e,k.pop()),a.n))
break
case 47:p=a.u
k.push(A.lr(p,A.bU(p,a.e,k.pop()),a.n))
break
case 40:k.push(-3)
k.push(a.p)
a.p=k.length
break
case 41:A.nm(a,k)
break
case 91:k.push(a.p)
a.p=k.length
break
case 93:o=k.splice(a.p)
A.lo(a.u,a.e,o)
a.p=k.pop()
k.push(o)
k.push(-1)
break
case 123:k.push(a.p)
a.p=k.length
break
case 125:o=k.splice(a.p)
A.ns(a.u,a.e,o)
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
return A.bU(a.u,a.e,m)},
nn(a,b,c,d){var s,r,q=b-48
for(s=c.length;a<s;++a){r=c.charCodeAt(a)
if(!(r>=48&&r<=57))break
q=q*10+(r-48)}d.push(q)
return a},
ln(a,b,c,d,e){var s,r,q,p,o,n,m=b+1
for(s=c.length;m<s;++m){r=c.charCodeAt(m)
if(r===46){if(e)break
e=!0}else{if(!((((r|32)>>>0)-97&65535)<26||r===95||r===36||r===124))q=r>=48&&r<=57
else q=!0
if(!q)break}}p=c.substring(b,m)
if(e){s=a.u
o=a.e
if(o.w===9)o=o.x
n=A.nC(s,o.x)[p]
if(n==null)A.bZ('No "'+p+'" in "'+A.n5(o)+'"')
d.push(A.ds(s,o,n))}else d.push(p)
return m},
np(a,b){var s,r=a.u,q=A.lm(a,b),p=b.pop()
if(typeof p=="string")b.push(A.dq(r,p,q))
else{s=A.bU(r,a.e,p)
switch(s.w){case 11:b.push(A.kw(r,s,q,a.n))
break
default:b.push(A.kv(r,s,q))
break}}},
nm(a,b){var s,r,q,p=a.u,o=b.pop(),n=null,m=null
if(typeof o=="number")switch(o){case-1:n=b.pop()
break
case-2:m=b.pop()
break
default:b.push(o)
break}else b.push(o)
s=A.lm(a,b)
o=b.pop()
switch(o){case-3:o=b.pop()
if(n==null)n=p.sEA
if(m==null)m=p.sEA
r=A.bU(p,a.e,o)
q=new A.fx()
q.a=s
q.b=n
q.c=m
b.push(A.lq(p,r,q))
return
case-4:b.push(A.lt(p,b.pop(),s))
return
default:throw A.o(A.dG("Unexpected state under `()`: "+A.G(o)))}},
no(a,b){var s=b.pop()
if(0===s){b.push(A.dr(a.u,1,"0&"))
return}if(1===s){b.push(A.dr(a.u,4,"1&"))
return}throw A.o(A.dG("Unexpected extended operation "+A.G(s)))},
lm(a,b){var s=b.splice(a.p)
A.lo(a.u,a.e,s)
a.p=b.pop()
return s},
bU(a,b,c){if(typeof c=="string")return A.dq(a,c,a.sEA)
else if(typeof c=="number"){b.toString
return A.nq(a,b,c)}else return c},
lo(a,b,c){var s,r=c.length
for(s=0;s<r;++s)c[s]=A.bU(a,b,c[s])},
ns(a,b,c){var s,r=c.length
for(s=2;s<r;s+=3)c[s]=A.bU(a,b,c[s])},
nq(a,b,c){var s,r,q=b.w
if(q===9){if(c===0)return b.x
s=b.y
r=s.length
if(c<=r)return s[c-1]
c-=r
b=b.x
q=b.w}else if(c===0)return b
if(q!==8)throw A.o(A.dG("Indexed base must be an interface type"))
s=b.y
if(c<=s.length)return s[c-1]
throw A.o(A.dG("Bad index "+c+" for "+b.i(0)))},
oU(a,b,c){var s,r=b.d
if(r==null)r=b.d=new Map()
s=r.get(c)
if(s==null){s=A.ab(a,b,null,c,null)
r.set(c,s)}return s},
ab(a,b,c,d,e){var s,r,q,p,o,n,m,l,k,j,i
if(b===d)return!0
if(A.bY(d))return!0
s=b.w
if(s===4)return!0
if(A.bY(b))return!1
if(b.w===1)return!0
r=s===13
if(r)if(A.ab(a,c[b.x],c,d,e))return!0
q=d.w
p=t.a
if(b===p||b===t.T){if(q===7)return A.ab(a,b,c,d.x,e)
return d===p||d===t.T||q===6}if(d===t.K){if(s===7)return A.ab(a,b.x,c,d,e)
return s!==6}if(s===7){if(!A.ab(a,b.x,c,d,e))return!1
return A.ab(a,A.km(a,b),c,d,e)}if(s===6)return A.ab(a,p,c,d,e)&&A.ab(a,b.x,c,d,e)
if(q===7){if(A.ab(a,b,c,d.x,e))return!0
return A.ab(a,b,c,A.km(a,d),e)}if(q===6)return A.ab(a,b,c,p,e)||A.ab(a,b,c,d.x,e)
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
if(!A.ab(a,j,c,i,e)||!A.ab(a,i,e,j,c))return!1}return A.lG(a,b.x,c,d.x,e)}if(q===11){if(b===t.g)return!0
if(p)return!1
return A.lG(a,b,c,d,e)}if(s===8){if(q!==8)return!1
return A.o2(a,b,c,d,e)}if(o&&q===10)return A.o7(a,b,c,d,e)
return!1},
lG(a3,a4,a5,a6,a7){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2
if(!A.ab(a3,a4.x,a5,a6.x,a7))return!1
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
if(!A.ab(a3,p[h],a7,g,a5))return!1}for(h=0;h<m;++h){g=l[h]
if(!A.ab(a3,p[o+h],a7,g,a5))return!1}for(h=0;h<i;++h){g=l[m+h]
if(!A.ab(a3,k[h],a7,g,a5))return!1}f=s.c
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
if(!A.ab(a3,e[a+2],a7,g,a5))return!1
break}}while(b<d){if(f[b+1])return!1
b+=3}return!0},
o2(a,b,c,d,e){var s,r,q,p,o,n=b.x,m=d.x
while(n!==m){s=a.tR[n]
if(s==null)return!1
if(typeof s=="string"){n=s
continue}r=s[m]
if(r==null)return!1
q=r.length
p=q>0?new Array(q):v.typeUniverse.sEA
for(o=0;o<q;++o)p[o]=A.ds(a,b,r[o])
return A.lx(a,p,null,c,d.y,e)}return A.lx(a,b.y,null,c,d.y,e)},
lx(a,b,c,d,e,f){var s,r=b.length
for(s=0;s<r;++s)if(!A.ab(a,b[s],d,e[s],f))return!1
return!0},
o7(a,b,c,d,e){var s,r=b.y,q=d.y,p=r.length
if(p!==q.length)return!1
if(b.x!==d.x)return!1
for(s=0;s<p;++s)if(!A.ab(a,r[s],c,q[s],e))return!1
return!0},
cn(a){var s=a.w,r=!0
if(!(a===t.a||a===t.T))if(!A.bY(a))if(s!==6)r=s===7&&A.cn(a.x)
return r},
bY(a){var s=a.w
return s===2||s===3||s===4||s===5||a===t.X},
lw(a,b){var s,r,q=Object.keys(b),p=q.length
for(s=0;s<p;++s){r=q[s]
a[r]=b[r]}},
jv(a){return a>0?new Array(a):v.typeUniverse.sEA},
b4:function b4(a,b){var _=this
_.a=a
_.b=b
_.r=_.f=_.d=_.c=null
_.w=0
_.as=_.Q=_.z=_.y=_.x=null},
fx:function fx(){this.c=this.b=this.a=null},
jt:function jt(a){this.a=a},
fu:function fu(){},
dn:function dn(a){this.a=a},
nf(){var s,r,q
if(self.scheduleImmediate!=null)return A.oA()
if(self.MutationObserver!=null&&self.document!=null){s={}
r=self.document.createElement("div")
q=self.document.createElement("span")
s.a=null
new self.MutationObserver(A.jL(new A.j4(s),1)).observe(r,{childList:true})
return new A.j3(s,r,q)}else if(self.setImmediate!=null)return A.oB()
return A.oC()},
ng(a){self.scheduleImmediate(A.jL(new A.j5(t.M.a(a)),0))},
nh(a){self.setImmediate(A.jL(new A.j6(t.M.a(a)),0))},
ni(a){A.lh(B.dd,t.M.a(a))},
lh(a,b){return A.nt(a.a/1000|0,b)},
nt(a,b){var s=new A.jr()
s.cz(a,b)
return s},
lK(a){return new A.fk(new A.a5($.Z,a.h("a5<0>")),a.h("fk<0>"))},
lB(a,b){a.$2(0,null)
b.b=!0
return b.a},
ky(a,b){A.nK(a,b)},
lA(a,b){b.b9(0,a)},
lz(a,b){b.bb(A.bg(a),A.bC(a))},
nK(a,b){var s,r,q=new A.jx(b),p=new A.jy(b)
if(a instanceof A.a5)a.bY(q,p,t.z)
else{s=t.z
if(a instanceof A.a5)a.cn(q,p,s)
else{r=new A.a5($.Z,t._)
r.a=8
r.c=a
r.bY(q,p,s)}}},
lP(a){var s=function(b,c){return function(d,e){while(true){try{b(d,e)
break}catch(q){e=q
d=c}}}}(a,1),r=$.Z
return r.bR(r,t.as.a(new A.jK(s)),t.H,t.S,t.z)},
lp(a,b,c){return 0},
hn(a){var s
if(t.C.b(a)){s=a.ga8()
if(s!=null)return s}return B.X},
nZ(a,b){var s=$.Z
if(s===B.r)return null
s.cT(s,a,b)
return null},
o_(a,b){if($.Z!==B.r)A.nZ(a,b)
if(b==null)if(t.C.b(a)){b=a.ga8()
if(b==null){A.la(a,B.X)
b=B.X}}else b=B.X
else if(t.C.b(a))A.la(a,b)
return new A.aT(a,b)},
kt(a,b,c){var s,r,q,p,o,n={},m=n.a=a
for(s=t._;r=m.a,(r&4)!==0;m=a){a=s.a(m.c)
n.a=a}if(m===b){s=A.n6()
b.aP(new A.aT(new A.bh(!0,m,null,"Cannot complete a future with itself"),s))
return}q=b.a&1
s=m.a=r|q
if((s&24)===0){p=t.F.a(b.c)
b.a=b.a&1|4
b.c=m
m.bP(p)
return}if(!c)if(b.c==null)m=(s&16)===0||q!==0
else m=!1
else m=!0
if(m){p=b.ad()
b.ao(n.a)
A.bR(b,p)
return}b.a^=2
o=b.b
o.ae(o,new A.je(n,b))},
bR(a,b){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e={},d=e.a=a
for(s=t.n,r=t.F;;){q={}
p=d.a
o=(p&16)===0
n=!o
if(b==null){if(n&&(p&1)===0){m=s.a(d.c)
d=d.b
d.aq(d,m.a,m.b)}return}q.a=b
l=b.a
for(d=b;l!=null;d=l,l=k){d.a=null
A.bR(e.a,d)
q.a=l
k=l.a}j=e.a.c
q.b=n
q.c=j
if(o){p=d.c
p=(p&1)!==0||(p&15)===8}else p=!0
if(p){i=d.b.b
h=$.Z
if(h!==i)$.Z=i
else h=null
d=d.c
if((d&15)===8)new A.ji(q,e,n).$0()
else if(o){if((d&1)!==0)new A.jh(q,j).$0()}else if((d&2)!==0)new A.jg(e,q).$0()
if(h!=null)$.Z=h
d=q.c
if(d instanceof A.a5){p=q.a.$ti
p=p.h("b3<2>").b(d)||!p.y[1].b(d)}else p=!1
if(p){g=q.a.b
if((d.a&24)!==0){f=r.a(g.c)
g.c=null
b=g.au(f)
g.a=d.a&30|g.a&1
g.c=d.c
e.a=d
continue}else A.kt(d,g,!0)
return}}g=q.a.b
f=r.a(g.c)
g.c=null
b=g.au(f)
d=q.b
p=q.c
if(!d){g.$ti.c.a(p)
g.a=8
g.c=p}else{s.a(p)
g.a=g.a&1|16
g.c=p}e.a=g
d=g}},
og(a,b){var s=t.Q
if(s.b(a))return b.bR(b,s.a(a),t.z,t.K,t.j)
s=t.v
if(s.b(a))return b.b4(b,s.a(a),t.z,t.K)
throw A.o(A.dE(a,"onError",u.c))},
oc(){var s,r
for(s=$.cj;s!=null;s=$.cj){$.du=null
r=s.b
$.cj=r
if(r==null)$.dt=null
s.a.$0()}},
or(){$.kA=!0
try{A.oc()}finally{$.du=null
$.kA=!1
if($.cj!=null)$.kP().$1(A.lR())}},
lO(a){var s=new A.fl(a),r=$.dt
if(r==null){$.cj=$.dt=s
if(!$.kA)$.kP().$1(A.lR())}else $.dt=r.b=s},
oj(a){var s,r,q,p=$.cj
if(p==null){A.lO(a)
$.du=$.dt
return}s=new A.fl(a)
r=$.du
if(r==null){s.b=p
$.cj=$.du=s}else{q=r.b
s.b=q
$.du=r.b=s
if(q==null)$.dt=s}},
k5(a){var s=$.Z
if(B.r===s){A.kB(B.r,a)
return}A.kB(s,s.b3(s,a,t.H))
return},
px(a,b){A.kE(a,"stream",t.K)
return new A.fX(b.h("fX<0>"))},
lg(a,b){var s=$.Z
if(s===B.r)return s.bG(s,a,t.M.a(b))
return s.bG(s,a,t.M.a(s.dt(b)))},
oh(a,b){A.oj(new A.jE(a,b))},
kB(a,b){if(B.r!==a)b=a.c2(b,t.H)
A.lO(b)},
j4:function j4(a){this.a=a},
j3:function j3(a,b,c){this.a=a
this.b=b
this.c=c},
j5:function j5(a){this.a=a},
j6:function j6(a){this.a=a},
jr:function jr(){},
js:function js(a,b){this.a=a
this.b=b},
fk:function fk(a,b){this.a=a
this.b=!1
this.$ti=b},
jx:function jx(a){this.a=a},
jy:function jy(a){this.a=a},
jK:function jK(a){this.a=a},
ap:function ap(a,b){var _=this
_.a=a
_.e=_.d=_.c=_.b=null
_.$ti=b},
ci:function ci(a,b){this.a=a
this.$ti=b},
aT:function aT(a,b){this.a=a
this.b=b},
fn:function fn(){},
d3:function d3(a,b){this.a=a
this.$ti=b},
bQ:function bQ(a,b,c,d,e){var _=this
_.a=null
_.b=a
_.c=b
_.d=c
_.e=d
_.$ti=e},
a5:function a5(a,b){var _=this
_.a=0
_.b=a
_.c=null
_.$ti=b},
jb:function jb(a,b){this.a=a
this.b=b},
jf:function jf(a,b){this.a=a
this.b=b},
je:function je(a,b){this.a=a
this.b=b},
jd:function jd(a,b){this.a=a
this.b=b},
jc:function jc(a,b){this.a=a
this.b=b},
ji:function ji(a,b,c){this.a=a
this.b=b
this.c=c},
jj:function jj(a,b){this.a=a
this.b=b},
jk:function jk(a){this.a=a},
jh:function jh(a,b){this.a=a
this.b=b},
jg:function jg(a,b){this.a=a
this.b=b},
fl:function fl(a){this.a=a
this.b=null},
eW:function eW(){},
iN:function iN(a,b){this.a=a
this.b=b},
iO:function iO(a,b){this.a=a
this.b=b},
fX:function fX(a){this.$ti=a},
j_:function j_(){},
j1:function j1(a,b,c){this.a=a
this.b=b
this.c=c},
j0:function j0(a,b){this.a=a
this.b=b},
j2:function j2(a,b,c){this.a=a
this.b=b
this.c=c},
jE:function jE(a,b){this.a=a
this.b=b},
mY(a,b){return new A.bj(a.h("@<0>").A(b).h("bj<1,2>"))},
bk(a,b,c){return b.h("@<0>").A(c).h("l4<1,2>").a(A.oL(a,new A.bj(b.h("@<0>").A(c).h("bj<1,2>"))))},
ad(a,b){return new A.bj(a.h("@<0>").A(b).h("bj<1,2>"))},
i8(a){return new A.bT(a.h("bT<0>"))},
mZ(a,b){return b.h("l5<0>").a(A.oM(a,new A.bT(b.h("bT<0>"))))},
ku(){var s=Object.create(null)
s["<non-identifier-key>"]=s
delete s["<non-identifier-key>"]
return s},
bO(a,b,c){var s=A.mY(b,c)
s.I(0,a)
return s},
kl(a){var s,r
if(A.kJ(a))return"{...}"
s=new A.cd("")
try{r={}
B.a.B($.aQ,a)
s.a+="{"
r.a=!0
J.mx(a,new A.ia(r,s))
s.a+="}"}finally{if(0>=$.aQ.length)return A.C($.aQ,-1)
$.aQ.pop()}r=s.a
return r.charCodeAt(0)==0?r:r},
bT:function bT(a){var _=this
_.a=0
_.f=_.e=_.d=_.c=_.b=null
_.r=0
_.$ti=a},
fH:function fH(a){this.a=a
this.c=this.b=null},
da:function da(a,b,c){var _=this
_.a=a
_.b=b
_.d=_.c=null
_.$ti=c},
n:function n(){},
K:function K(){},
i9:function i9(a){this.a=a},
ia:function ia(a,b){this.a=a
this.b=b},
bx:function bx(){},
dh:function dh(){},
oe(a,b){var s,r,q,p=null
try{p=JSON.parse(a)}catch(r){s=A.bg(r)
q=A.kf(String(s),null)
throw A.o(q)}q=A.jz(p)
return q},
jz(a){var s
if(a==null)return null
if(typeof a!="object")return a
if(!Array.isArray(a))return new A.fD(a,Object.create(null))
for(s=0;s<a.length;++s)a[s]=A.jz(a[s])
return a},
l3(a,b,c){return new A.cH(a,b)},
nM(a){return a.ec()},
nj(a,b){return new A.jn(a,[],A.oH())},
nk(a,b,c){var s,r=new A.cd(""),q=A.nj(r,b)
q.aN(a)
s=r.a
return s.charCodeAt(0)==0?s:s},
fD:function fD(a,b){this.a=a
this.b=b
this.c=null},
fE:function fE(a){this.a=a},
dM:function dM(){},
dQ:function dQ(){},
cH:function cH(a,b){this.a=a
this.b=b},
ej:function ej(a,b){this.a=a
this.b=b},
i3:function i3(){},
i5:function i5(a){this.b=a},
i4:function i4(a){this.a=a},
jo:function jo(){},
jp:function jp(a,b){this.a=a
this.b=b},
jn:function jn(a,b,c){this.c=a
this.a=b
this.b=c},
ke(a){},
kI(a,b){var s=A.n0(a,b)
if(s!=null)return s
throw A.o(A.kf(a,null))},
mK(a,b){a=A.ah(a,new Error())
if(a==null)a=A.aq(a)
a.stack=b.i(0)
throw a},
l6(a,b,c,d){var s,r=c?J.mU(a,d):J.mT(a,d)
if(a!==0&&b!=null)for(s=0;s<r.length;++s)r[s]=b
return r},
l7(a,b,c){var s,r=A.f([],c.h("O<0>"))
for(s=J.bE(a);s.n();)B.a.B(r,c.a(s.gt(s)))
if(b)return r
r.$flags=1
return r},
cM(a,b){var s,r=A.f([],b.h("O<0>"))
for(s=a.gv(a);s.n();)B.a.B(r,s.gt(s))
return r},
eM(a,b,c){return new A.cG(a,A.l2(a,!1,b,!1,c,""))},
le(a,b,c){var s=J.bE(b)
if(!s.n())return a
if(c.length===0){do a+=A.G(s.gt(s))
while(s.n())}else{a+=A.G(s.gt(s))
while(s.n())a=a+c+A.G(s.gt(s))}return a},
n6(){return A.bC(new Error())},
dY(a){if(typeof a=="number"||A.jD(a)||a==null)return J.R(a)
if(typeof a=="string")return JSON.stringify(a)
return A.l9(a)},
mL(a,b){A.kE(a,"error",t.K)
A.kE(b,"stackTrace",t.j)
A.mK(a,b)},
dG(a){return new A.dF(a)},
dD(a,b){return new A.bh(!1,null,b,a)},
dE(a,b,c){return new A.bh(!0,a,b,c)},
n1(a,b){return new A.cU(null,null,!0,a,b,"Value not in range")},
cb(a,b,c,d,e){return new A.cU(b,c,!0,a,d,"Invalid value")},
n3(a,b,c){if(0>a||a>c)throw A.o(A.cb(a,0,c,"start",null))
if(b!=null){if(a>b||b>c)throw A.o(A.cb(b,a,c,"end",null))
return b}return c},
n2(a,b){if(a<0)throw A.o(A.cb(a,0,null,b,null))
return a},
a9(a,b,c,d){return new A.ee(b,!0,a,d,"Index out of range")},
aO(a){return new A.d1(a)},
kr(a){return new A.fc(a)},
bz(a){return new A.bP(a)},
aA(a){return new A.dP(a)},
kf(a,b){return new A.hM(a,b)},
mS(a,b,c){var s,r
if(A.kJ(a)){if(b==="("&&c===")")return"(...)"
return b+"..."+c}s=A.f([],t.s)
B.a.B($.aQ,a)
try{A.ob(a,s)}finally{if(0>=$.aQ.length)return A.C($.aQ,-1)
$.aQ.pop()}r=A.le(b,t.V.a(s),", ")+c
return r.charCodeAt(0)==0?r:r},
kg(a,b,c){var s,r
if(A.kJ(a))return b+"..."+c
s=new A.cd(b)
B.a.B($.aQ,a)
try{r=s
r.a=A.le(r.a,a,", ")}finally{if(0>=$.aQ.length)return A.C($.aQ,-1)
$.aQ.pop()}s.a+=c
r=s.a
return r.charCodeAt(0)==0?r:r},
ob(a,b){var s,r,q,p,o,n,m,l=a.gv(a),k=0,j=0
for(;;){if(!(k<80||j<3))break
if(!l.n())return
s=A.G(l.gt(l))
B.a.B(b,s)
k+=s.length+2;++j}if(!l.n()){if(j<=5)return
if(0>=b.length)return A.C(b,-1)
r=b.pop()
if(0>=b.length)return A.C(b,-1)
q=b.pop()}else{p=l.gt(l);++j
if(!l.n()){if(j<=4){B.a.B(b,A.G(p))
return}r=A.G(p)
if(0>=b.length)return A.C(b,-1)
q=b.pop()
k+=r.length+2}else{o=l.gt(l);++j
for(;l.n();p=o,o=n){n=l.gt(l);++j
if(j>100){for(;;){if(!(k>75&&j>3))break
if(0>=b.length)return A.C(b,-1)
k-=b.pop().length+2;--j}B.a.B(b,"...")
return}}q=A.G(p)
r=A.G(o)
k+=r.length+q.length+4}}if(j>b.length+2){k+=5
m="..."}else m=null
for(;;){if(!(k>80&&b.length>3))break
if(0>=b.length)return A.C(b,-1)
k-=b.pop().length+2
if(m==null){k+=5
m="..."}}if(m!=null)B.a.B(b,m)
B.a.B(b,q)
B.a.B(b,r)},
iB(a,b,c,d){var s
if(B.a6===c){s=B.T.gE(a)
b=J.b9(b)
return A.kq(A.bA(A.bA($.ka(),s),b))}if(B.a6===d){s=B.T.gE(a)
b=J.b9(b)
c=J.b9(c)
return A.kq(A.bA(A.bA(A.bA($.ka(),s),b),c))}s=B.T.gE(a)
b=J.b9(b)
c=J.b9(c)
d=J.b9(d)
d=A.kq(A.bA(A.bA(A.bA(A.bA($.ka(),s),b),c),d))
return d},
cz:function cz(a){this.a=a},
j7:function j7(){},
X:function X(){},
dF:function dF(a){this.a=a},
bn:function bn(){},
bh:function bh(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
cU:function cU(a,b,c,d,e,f){var _=this
_.e=a
_.f=b
_.a=c
_.b=d
_.c=e
_.d=f},
ee:function ee(a,b,c,d,e){var _=this
_.f=a
_.a=b
_.b=c
_.c=d
_.d=e},
d1:function d1(a){this.a=a},
fc:function fc(a){this.a=a},
bP:function bP(a){this.a=a},
dP:function dP(a){this.a=a},
eF:function eF(){},
cZ:function cZ(){},
ja:function ja(a){this.a=a},
hM:function hM(a,b){this.a=a
this.b=b},
h:function h(){},
P:function P(a,b,c){this.a=a
this.b=b
this.$ti=c},
am:function am(){},
D:function D(){},
h1:function h1(){},
cd:function cd(a){this.a=a},
dZ:function dZ(a,b){this.a=a
this.$ti=b},
w:function w(){},
dz:function dz(){},
dA:function dA(){},
dC:function dC(){},
cq:function cq(){},
bd:function bd(){},
dR:function dR(){},
T:function T(){},
c2:function c2(){},
hv:function hv(){},
av:function av(){},
b2:function b2(){},
dS:function dS(){},
dT:function dT(){},
dU:function dU(){},
dV:function dV(){},
cx:function cx(){},
cy:function cy(){},
dW:function dW(){},
dX:function dX(){},
v:function v(){},
j:function j(){},
aB:function aB(){},
e_:function e_(){},
e0:function e0(){},
e7:function e7(){},
aD:function aD(){},
eb:function eb(){},
bK:function bK(){},
eo:function eo(){},
ep:function ep(){},
eq:function eq(){},
ic:function ic(a){this.a=a},
er:function er(){},
id:function id(a){this.a=a},
aG:function aG(){},
es:function es(){},
I:function I(){},
cS:function cS(){},
aH:function aH(){},
eI:function eI(){},
eO:function eO(){},
iF:function iF(a){this.a=a},
eQ:function eQ(){},
aI:function aI(){},
eR:function eR(){},
aJ:function aJ(){},
eS:function eS(){},
aK:function aK(){},
eV:function eV(){},
iM:function iM(a){this.a=a},
ax:function ax(){},
d_:function d_(){},
aM:function aM(){},
ay:function ay(){},
f2:function f2(){},
f3:function f3(){},
f7:function f7(){},
aN:function aN(){},
f9:function f9(){},
fa:function fa(){},
fe:function fe(){},
ff:function ff(){},
fo:function fo(){},
d5:function d5(){},
fy:function fy(){},
dc:function dc(){},
fV:function fV(){},
h2:function h2(){},
A:function A(){},
cB:function cB(a,b,c){var _=this
_.a=a
_.b=b
_.c=-1
_.d=null
_.$ti=c},
fp:function fp(){},
fq:function fq(){},
fr:function fr(){},
fs:function fs(){},
ft:function ft(){},
fv:function fv(){},
fw:function fw(){},
fB:function fB(){},
fC:function fC(){},
fI:function fI(){},
fJ:function fJ(){},
fK:function fK(){},
fL:function fL(){},
fM:function fM(){},
fN:function fN(){},
fQ:function fQ(){},
fR:function fR(){},
fS:function fS(){},
di:function di(){},
dj:function dj(){},
fT:function fT(){},
fU:function fU(){},
fW:function fW(){},
h3:function h3(){},
h4:function h4(){},
dl:function dl(){},
dm:function dm(){},
h5:function h5(){},
h6:function h6(){},
h9:function h9(){},
ha:function ha(){},
hb:function hb(){},
hc:function hc(){},
hd:function hd(){},
he:function he(){},
hf:function hf(){},
hg:function hg(){},
hh:function hh(){},
hi:function hi(){},
aU:function aU(){},
el:function el(){},
aV:function aV(){},
eD:function eD(){},
eJ:function eJ(){},
eX:function eX(){},
aX:function aX(){},
fb:function fb(){},
fF:function fF(){},
fG:function fG(){},
fO:function fO(){},
fP:function fP(){},
h_:function h_(){},
h0:function h0(){},
h7:function h7(){},
h8:function h8(){},
dH:function dH(){},
dI:function dI(){},
ho:function ho(a){this.a=a},
dJ:function dJ(){},
bq:function bq(){},
eE:function eE(){},
fm:function fm(){},
hp:function hp(){},
lk(a){var s,r,q,p,o,n=null,m=A.a6(A.m(v.G.document).activeElement)
if(m==null||!A.hj(a.contains(m)))return n
s=A.F(m.tagName).toLowerCase()
if(s==="input"){r=A.F(m.value)
q=A.F(m.id).length===0?n:A.F(m.id)
p=A.F(m.name).length===0?n:A.F(m.name)
o=A.F(m.type).length===0?n:A.F(m.type)
return new A.fh("input",r,q,p,o,A.lj(a,m),A.kx(m.selectionStart),A.kx(m.selectionEnd))}if(s==="textarea"){r=A.F(m.value)
q=A.F(m.id).length===0?n:A.F(m.id)
p=A.F(m.name).length===0?n:A.F(m.name)
return new A.fh("textarea",r,q,p,n,A.lj(a,m),A.W(m.selectionStart),A.W(m.selectionEnd))}return n},
lj(a,b){var s,r,q,p,o,n,m=A.f([],t.dC),l=m.$flags|0,k=b
for(;;){s=J.az(k)
r=s.D(k,a)
if(!!r)break
q=A.a6(k.parentNode)
if(q==null)return null
p=A.m(q.childNodes)
n=0
for(;;){if(!(n<A.W(p.length))){o=-1
break}if(J.a4(A.a6(p.item(n)),k)){o=n
break}++n}if(o===-1)return null
l&1&&A.hm(m,"insert",2)
m.splice(0,0,o)
k=q}if(!s.D(k,a))return null
return m},
hz:function hz(a,b,c){var _=this
_.a=a
_.c=_.b=null
_.d=b
_.e=c
_.r=_.f=!1},
hJ:function hJ(a){this.a=a},
hD:function hD(a,b){this.a=a
this.b=b},
hI:function hI(a,b){this.a=a
this.b=b},
hF:function hF(a){this.a=a},
hG:function hG(a){this.a=a},
hA:function hA(a,b){this.a=a
this.b=b},
hH:function hH(a,b){this.a=a
this.b=b},
hB:function hB(){},
hC:function hC(){},
hE:function hE(a,b){this.a=a
this.b=b},
d4:function d4(a,b,c){var _=this
_.a=a
_.b=b
_.c=null
_.d=c
_.f=_.e=!1},
fh:function fh(a,b,c,d,e,f,g,h){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f
_.r=g
_.w=h},
a7:function a7(){},
aa:function aa(){},
aS(a,b,c,d,e){var s,r,q,p,o,n,m,l="className",k=null,j="style",i=a.j(0,l),h=i==null?k:J.R(i),g=a.j(0,j)
i=c==null
s=i?k:c.U()
if(s==null)s=B.b
A:{if(t.G.b(g)){r=g
break A}if(typeof g=="string"){r=A.bk(["_cssText",g],t.N,t.X)
break A}r=B.b
break A}q=A.lX(d,B.b,s,e,r)
r=t.N
s=t.X
p=A.bO(a,r,s)
p.R(0,j)
if(i)o=k
else o=c.a1!=null||c.a2!=null||c.a3!=null||c.a4!=null||c.an!=null||c.aF!=null||c.aG!=null||c.aH!=null||c.aI!=null||c.aJ!=null
if(o===!0){c.toString
n="flint-s-"+B.w.e_(A.oq(A.ol(c)),36)}else n=k
m=A.oV(A.f([h,b,n],t.d4))
s=A.bO(p,r,s)
if(m.length!==0)s.l(0,l,m)
if(n!=null){c.toString
s.l(0,"_flintStyleCss",A.ok(n,c))}if(q.a!==0){if(typeof g=="string"){i=i?k:c.U()
i=new A.au(A.f([A.k6(A.lX(d,B.b,i==null?B.b:i,e,B.b)),g],t.s),t.h.a(new A.k2()),t.D).F(0,"; ")}else i=q
s.l(0,j,i)}return s},
lX(a,b,c,d,e){var s,r,q,p,o,n,m=A.ad(t.N,t.X)
for(s=[a,b,c,d,e],r=s.length,q=0;q<r;++q)for(p=J.kS(s[q]),p=p.gv(p);p.n();){o=p.gt(p)
n=o.b
if(n!=null&&o.a!=="_cssText")m.l(0,o.a,n)}return m},
b6(a,b){var s,r,q=[]
if(a!=null)q.push(a)
B.a.I(q,b)
s=A.af(q)
r=s.h("a_<1,N>")
q=A.cM(new A.a_(q,s.h("N(1)").a(A.kG()),r),r.h("at.E"))
q.$flags=1
return q},
p3(a){var s
if(a instanceof A.N)return a
if(a instanceof A.a7)return new A.bH(a)
if(t.V.b(a))return new A.bI(J.kT(a,A.kG(),t.w).co(0,!1))
s=a==null?null:J.R(a)
return new A.bt(s==null?"":s)},
oV(a){var s=A.af(a)
return new A.ae(new A.au(a,s.h("a0(1)").a(new A.jZ()),s.h("au<1>")),s.h("e(1)").a(new A.k_()),s.h("ae<1,e>")).F(0," ")},
k6(a){var s=A.L(a).h("V<1,2>")
return new A.ae(new A.au(new A.V(a,s),s.h("a0(h.E)").a(new A.k7()),s.h("au<h.E>")),s.h("e(h.E)").a(new A.k8()),s.h("ae<h.E,e>")).F(0,"; ")},
ok(a,b){var s,r,q,p,o,n=A.f([],t.s)
for(s=b.gbt(),s=new A.V(s,A.L(s).h("V<1,2>")).gv(0),r="."+a;s.n();){q=s.d
p=A.kD(q.b.U())
if(p.length===0)continue
B.a.B(n,r+q.a+" { "+p+"; }")}for(s=b.gcm(),s=new A.V(s,A.L(s).h("V<1,2>")).gv(0);s.n();){q=s.d
p=A.kD(q.b.U())
if(p.length===0)continue
o=q.a.c
B.a.B(n,'[data-theme="'+o+'"] .'+a+", ."+a+'[data-theme="'+o+'"] { '+p+"; }")}for(s=b.gc3(),s=new A.V(s,A.L(s).h("V<1,2>")).gv(0);s.n();){q=s.d
p=A.kD(q.b.U())
if(p.length===0)continue
B.a.B(n,"@media (min-width: "+q.a.c+"px) { ."+a+" { "+p+"; } }")}return B.a.F(n,"\n")},
ol(a){var s,r=a.gbt(),q=A.L(r).h("V<1,2>"),p=t.N
r=A.cM(A.ib(new A.V(r,q),q.h("e(h.E)").a(new A.jF()),q.h("h.E"),p),p)
q=a.gcm()
s=A.L(q).h("V<1,2>")
B.a.I(r,A.ib(new A.V(q,s),s.h("e(h.E)").a(new A.jG()),s.h("h.E"),p))
s=a.gc3()
q=A.L(s).h("V<1,2>")
B.a.I(r,A.ib(new A.V(s,q),q.h("e(h.E)").a(new A.jH()),q.h("h.E"),p))
return B.a.F(r,"|")},
kD(a){var s=A.L(a).h("V<1,2>")
return new A.ae(new A.au(new A.V(a,s),s.h("a0(h.E)").a(new A.jI()),s.h("au<h.E>")),s.h("e(h.E)").a(new A.jJ()),s.h("ae<h.E,e>")).F(0,"; ")},
oq(a){var s,r,q,p
for(s=new A.ct(a),r=t.E,s=new A.bl(s,s.gk(0),r.h("bl<n.E>")),r=r.h("n.E"),q=2166136261;s.n();){p=s.d
q=((q^(p==null?r.a(p):p))>>>0)*16777619>>>0}return q},
k2:function k2(){},
jZ:function jZ(){},
k_:function k_(){},
k7:function k7(){},
k8:function k8(){},
jF:function jF(){},
jG:function jG(){},
jH:function jH(){},
jI:function jI(){},
jJ:function jJ(){},
N:function N(){},
bt:function bt(a){this.a=a},
bI:function bI(a){this.a=a},
al:function al(a,b,c){this.a=a
this.b=b
this.c=c},
bH:function bH(a){this.a=a},
l0(a){var s,r,q=J.bf(a),p=q.j(a,"component")
p=p==null?null:J.R(p)
if(p==null)p=""
s=A.nI(q.j(a,"props"))
r=q.j(a,"url")
if(r!=null)J.R(r)
q=q.j(a,"version")
if(q!=null)J.R(q)
return new A.cC(p,s)},
oI(a,b,a0){var s,r,q,p,o,n,m,l,k,j,i,h,g,f=null,e="from",d="to",c={}
c.a=s
c.a=null
r=v.G
q=A.a6(A.m(r.document).querySelector(a))
if(q==null)throw A.o(A.bz('No element found for selector "'+a+'".'))
p=A.aZ(q.getAttribute("data-flint-flavor"))
if(p==null){p=A.a6(A.m(r.document).querySelector('meta[name="flint-flavor"]'))
p=p==null?f:A.aZ(p.getAttribute("content"))
o=p}else o=p
if(o==null)o=""
if(o.length!==0)B.e.M(o.toLowerCase())
n=A.nV(a0,f,f)
p=n!=null
if(p&&A.aZ(q.getAttribute("data-theme"))==null)q.setAttribute("data-theme",n.c)
if(p){p=$.kb()
p.b=B.W
p.c="flint.theme.mode"
p.d=q
m=p.a
l=p.dl()
if(l==null)l=p.dn()
if(l==null)l=n
m.a=m.$ti.c.a(l)
m.cj()
p.bx(m.a)}p=t.p
A.kL(A.lb(f,f,f,A.f([new A.bm("flint-spin",A.f([new A.ac(e,A.b(f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,new A.aL("rotate("+A.t(0,!1)+")"),f,f,f,f,f,f,f,f)),new A.ac(d,A.b(f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,new A.aL("rotate("+A.t("360deg",!1)+")"),f,f,f,f,f,f,f,f))],p)),new A.bm("flint-fade-in",A.f([new A.ac(e,B.c9),new A.ac(d,B.cH)],p)),new A.bm("flint-slide-up",A.f([new A.ac(e,B.cE),new A.ac(d,B.aF)],p)),new A.bm("flint-slide-down",A.f([new A.ac(e,B.d4),new A.ac(d,B.aF)],p)),new A.bm("flint-scale-in",A.f([new A.ac(e,B.cX),new A.ac(d,B.cq)],p))],t.O),f,"flint-animations",f,f))
k=A.nD(f,f,f)
if(k!=null)A.kL(k)
A.kL(a0)
for(j=0;!1;++j)A.oZ(B.fH[j])
i=A.aZ(q.getAttribute("data-flint-page"))
if(i==null||B.e.M(i).length===0)A.bZ(A.bz("Missing data-flint-page payload on Flint app root."))
h=B.V.bd(0,i,f)
if(!t.P.b(h))A.bZ(A.bz("Invalid Flint page payload."))
g=A.l0(h)
p=t.N
c.b=0
p=new A.jP(c,q,B.fI,b,f,f,new A.hz(q,A.ad(p,t.k),A.i8(p)))
m=new A.jO(c,a,q,p)
p.$2(g,0)
A.m(r.window).addEventListener("flint:navigate",A.jC(new A.jM(m)))
A.m(r.window).addEventListener("popstate",A.jC(new A.jN(m)))},
nD(a,b,c){return null},
nV(a,b,c){var s=a.c
s=s==null?null:s.c
return s},
nI(a){if(t.P.b(a))return a
if(t.I.b(a))return J.kU(a,new A.jw(),t.N,t.z)
return B.b1},
nO(a){var s,r=v.G,q=A.F(A.m(A.m(r.window).location).pathname),p=A.F(A.m(A.m(r.window).location).search),o=A.m(new r.XMLHttpRequest())
r=new A.a5($.Z,t.bJ)
s=new A.d3(r,t.cp)
o.open("GET",q+p,!0)
o.setRequestHeader("Accept","text/html")
p=t.bX
q=t.m
A.ks(o,"load",p.a(new A.jA(o,s,a)),!1,q)
A.ks(o,"error",p.a(new A.jB(s)),!1,q)
o.send()
return r},
ov(a){var s,r,q,p=A.eM("<title[^>]*>(.*?)</title>",!1,!0).dN(a)
if(p==null)return null
s=p.b
if(1>=s.length)return A.C(s,1)
r=s[1]
if(r==null)r=""
q=A.m(A.m(v.G.document).createElement("textarea"))
q.innerHTML=r
s=A.aZ(q.textContent)
return B.e.M(s==null?r:s)},
cC:function cC(a,b){this.a=a
this.b=b},
e3:function e3(){},
jP:function jP(a,b,c,d,e,f,g){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f
_.r=g},
jO:function jO(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
jM:function jM(a){this.a=a},
jN:function jN(a){this.a=a},
jw:function jw(){},
jA:function jA(a,b,c){this.a=a
this.b=b
this.c=c},
jB:function jB(a){this.a=a},
d7:function d7(a,b){this.a=a
this.b=b},
eT:function eT(a,b,c){this.a=a
this.b=b
this.$ti=c},
iL:function iL(a,b){this.a=a
this.b=b},
cc:function cc(a,b,c,d){var _=this
_.y=a
_.z=b
_.e=_.d=_.as=_.Q=null
_.f=!1
_.a=c
_.b=null
_.c=!1
_.$ti=d},
iK:function iK(a){this.a=a},
iJ:function iJ(){},
cr:function cr(){},
hs:function hs(){},
en:function en(){},
fg:function fg(){},
b0(a){return new A.i(a)},
ht(a,b,c,d){return new A.i("rgba("+a+", "+b+", "+c+", "+A.G(d)+")")},
b(a,b,c,d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,s,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7,c8,c9,d0,d1,d2,d3,d4,d5,d6,d7,d8,d9,e0,e1,e2,e3,e4,e5,e6,e7,e8,e9,f0,f1,f2,f3,f4,f5,f6,f7,f8,f9,g0,g1,g2,g3,g4,g5,g6,g7){return new A.l(e4,d0,g3,c0,d6,d3,d5,d2,a3,b6,b,c4,c3,a5,a7,b0,a8,a9,a6,b8,b9,e5,f8,e8,o,c5,g7,e0,e2,e3,p,e9,f0,d,d7,f9,e,d1,b3,b4,b5,c9,c6,r,f4,f7,f5,f6,g2,g5,e1,s,e7,f,e6,l,h,n,m,i,k,j,d9,f2,d8,b7,g,g1,g0,c,g4,c1,b1,b2,a,a2,q,f1,a4,c2,c8,a1,f3,d4,c7,g6,a0)},
on(a){return null},
od(a){return null},
hN(a,b){var s=A.af(b)
return new A.e8("linear-gradient("+a+"deg, "+new A.a_(b,s.h("e(1)").a(A.m1()),s.h("a_<1,e>")).F(0,", ")+")")},
bJ(a,b){var s=A.t(a,!1),r=A.af(b)
return new A.e8("radial-gradient("+("circle at "+s)+", "+new A.a_(b,r.h("e(1)").a(A.m1()),r.h("a_<1,e>")).F(0,", ")+")")},
cp(a){var s
if(a.length===0)throw A.o(A.dE(a,"layers","Must not be empty."))
s=A.af(a)
return new A.hq(new A.a_(a,s.h("e(1)").a(A.p1()),s.h("a_<1,e>")).F(0,", "))},
nU(a){A.aq(a)
if(a instanceof A.Y)return a.p()
return A.t(a,!1)},
nT(a){var s
if(typeof a=="number"){B.w.cr(a,1)
s=B.w.dZ(a)
return""+s+"%"}return A.t(a,!1)},
na(a,b){return new A.c(a,b)},
f5(a,b){return new A.c("color."+a,b)},
kj(a){return new A.ac("from",a)},
kk(a){return new A.ac("to",a)},
cJ(a,b){return new A.ac(a,b)},
eZ(a,b){return new A.bm(a,b)},
lb(a,b,c,d,e,f,g,h){return new A.iD(f,g,h,c,b,a,e,d)},
kM(a){var s=A.L(a).h("V<1,2>")
return new A.ae(new A.au(new A.V(a,s),s.h("a0(h.E)").a(new A.k3()),s.h("au<h.E>")),s.h("e(h.E)").a(new A.k4()),s.h("ae<h.E,e>")).F(0,"; ")},
om(a,b){if((b==null?null:B.e.M(J.R(b)).toLowerCase())!=="none")return""
return B.a.F(A.f([a+"::-webkit-scrollbar { width: 0; height: 0; display: none; }",a+"::-webkit-scrollbar-track { background: transparent; }",a+"::-webkit-scrollbar-thumb { background: transparent; }"],t.s),"\n")},
mJ(a,b,c){return new A.z(c,null,a,b)},
mI(a){return new A.z(a,a,a,a)},
kc(a,b){return new A.z(b,a,b,a)},
ld(a){return new A.ao(""+a+"%")},
ag(a,b){if(a instanceof A.e9)return"1fr"
return A.t(a,b)},
as(a,b,c){return new A.ba(c,a,b)},
M(a){return new A.ba(1,a,"solid")},
f0(a){return new A.aL("translate3d("+A.t(0,!1)+", "+A.t(a,!1)+", "+A.t(0,!1)+")")},
lf(a){return new A.aL("translateX("+A.t(a,!1)+")")},
f_(a){return new A.aL("rotate("+A.t(a,!1)+")")},
ko(a){var s
if(a.length===0)throw A.o(A.dE(a,"transforms","Must not be empty."))
s=A.af(a)
return new A.aL(new A.a_(a,s.h("e(1)").a(new A.iS()),s.h("a_<1,e>")).F(0," "))},
kp(a,b,c){return new A.b5(a+" "+b+"ms "+c.a)},
n9(a){var s
if(a.length===0)throw A.o(A.dE(a,"transitions","Must not be empty."))
s=A.af(a)
return new A.b5(new A.a_(a,s.h("e(1)").a(new A.iT()),s.h("a_<1,e>")).F(0,", "))},
t(a,b){A.hj(b)
if(a==null)return""
if(a instanceof A.c)return a.p()
if(a instanceof A.ao)return a.a
if(a instanceof A.ba)return a.p()
if(a instanceof A.aj)return a.p()
if(typeof a=="number")return b?B.T.i(a):A.G(a)+"px"
return J.R(a)},
oy(a){var s,r,q,p=A.ad(t.N,t.X)
for(s=new A.V(a,A.L(a).h("V<1,2>")).gv(0);s.n();){r=s.d
q=r.b
if(q!=null&&!J.a4(q,""))p.l(0,r.a,q)}return p},
oi(a){var s,r=B.e.M(a),q=A.eM("[^a-zA-Z0-9_-]+",!0,!1)
r=A.dw(r,q,"-")
q=A.eM("^-+|-+$",!0,!1)
s=A.dw(r,q,"")
return s.length===0?"style":s},
i:function i(a){this.a=a},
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
_.bh=c8
_.bi=c9
_.c4=d0
_.c5=d1
_.ag=d2
_.c6=d3
_.ah=d4
_.ai=d5
_.dE=d6
_.aj=d7
_.bj=d8
_.dF=d9
_.bk=e0
_.dG=e1
_.c7=e2
_.bl=e3
_.ak=e4
_.al=e5
_.dH=e6
_.c8=e7
_.c9=e8
_.am=e9
_.ca=f0
_.cb=f1
_.an=f2
_.aF=f3
_.aG=f4
_.aH=f5
_.dI=f6
_.dJ=f7
_.dK=f8
_.dL=f9
_.dM=g0
_.aI=g1
_.aJ=g2
_.a1=g3
_.a2=g4
_.a3=g5
_.a4=g6
_.aK=g7},
e8:function e8(a){this.a=a},
hq:function hq(a){this.a=a},
bv:function bv(a){this.a=a},
Y:function Y(a,b){this.a=a
this.b=b},
bb:function bb(a,b,c){this.c=a
this.a=b
this.b=c},
f6:function f6(a){this.a=a},
aC:function aC(a,b,c){this.c=a
this.a=b
this.b=c},
c:function c(a,b){this.a=a
this.b=b},
e4:function e4(a,b,c,d){var _=this
_.b=a
_.c=b
_.d=c
_.e=d},
hL:function hL(a,b,c){this.a=a
this.b=b
this.c=c},
ac:function ac(a,b){this.a=a
this.b=b},
bm:function bm(a,b){this.a=a
this.b=b},
iQ:function iQ(){},
iR:function iR(){},
iD:function iD(a,b,c,d,e,f,g,h){var _=this
_.a=a
_.b=b
_.c=c
_.e=d
_.f=e
_.r=f
_.w=g
_.y=h},
iE:function iE(){},
k3:function k3(){},
k4:function k4(){},
z:function z(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
hx:function hx(a){this.a=a},
ao:function ao(a){this.a=a},
e9:function e9(){},
aE:function aE(a){this.a=a},
ba:function ba(a,b,c){this.a=a
this.b=b
this.c=c},
aj:function aj(a,b,c,d){var _=this
_.b=a
_.c=b
_.d=c
_.e=d},
aL:function aL(a){this.a=a},
iS:function iS(){},
iP:function iP(a){this.a=a},
e5:function e5(a){this.a=a},
hr:function hr(){},
iG:function iG(){},
hw:function hw(a){this.a=a},
eG:function eG(a){this.a=a},
iV:function iV(){},
hy:function hy(){},
iX:function iX(a){this.a=a},
b5:function b5(a){this.a=a},
iT:function iT(){},
kn:function kn(a){this.a=a},
bs:function bs(a,b,c){this.c=a
this.a=b
this.b=c},
e2:function e2(a,b,c){this.c=a
this.a=b
this.b=c},
co:function co(a,b,c){this.c=a
this.a=b
this.b=c},
cI:function cI(a,b,c){this.c=a
this.a=b
this.b=c},
ca:function ca(a,b,c){this.c=a
this.a=b
this.b=c},
iU:function iU(a,b){this.a=a
this.b=b},
bc(a,b,c,d,e,f,g,h){var s=A.bO(e,t.N,t.X),r=e.j(0,"type")
s.l(0,"type",r==null?"button":r)
s.l(0,"onClick",d)
s=A.aS(s,null,A.oD(!1,!1,f,g,h).Z(c),B.b,B.b)
r=A.f([],t.Y)
B.a.I(r,A.b6(a==null?null:a,b))
return new A.c0("button",s,r)},
c0:function c0(a,b,c){this.a=a
this.b=b
this.c=c},
iI:function iI(a,b,c){this.a=a
this.b=b
this.c=c},
a8(a,b,c){var s,r,q="currentColor",p=t.N,o=t.X,n=A.bO(B.b,p,o)
n.l(0,"xmlns","http://www.w3.org/2000/svg")
n.l(0,"viewBox","0 0 24 24")
n.l(0,"fill","none")
n.l(0,"stroke",q)
n.l(0,"stroke-width",2)
n.l(0,"stroke-linecap","round")
n.l(0,"stroke-linejoin","round")
n.l(0,"focusable","false")
n.l(0,"aria-hidden","true")
s=A.lF(c)
r=A.lF(c)
p=A.aS(n,null,null,A.bk(["display","inline-block","width",s,"height",r,"color",b==null?q:b,"vertical-align","middle","flex-shrink",0],p,o),B.b)
o=A.f([],t.Y)
n=a.c
s=A.af(n)
B.a.I(o,new A.a_(n,s.h("N(1)").a(new A.i0()),s.h("a_<1,N>")))
return new A.ec("svg",p,o)},
lF(a){return""+a+"px"},
ai:function ai(a,b){this.a=a
this.c=b},
J:function J(a,b){this.a=a
this.b=b},
ec:function ec(a,b,c){this.a=a
this.b=b
this.c=c},
i0:function i0(){},
b1(a,b){var s=null,r=b.x
if(r===B.m)r=B.d
else if(r==null)r=B.d
return new A.dN("div",A.aS(B.b,s,A.b(s,b.z,s,s,b.p4,b.ah,s,b.aj,s,s,s,s,s,s,b.fx,s,s,b.x2,b.ag,s,s,s,r,s,s,s,B.v,s,s,b.ay,s,s,s,b.rx,b.ry,b.y,s,s,s,b.d,s,s,b.as,s,b.fy,s,b.a3,s,s,b.b,s,b.w,b.f,b.a2,b.r,b.e,s,b.al,s,b.id,s,s,s,b.a,b.dx,b.ai,s,b.fr,s,s,s,b.ak,b.a1,b.xr,s,s,s,b.dy,b.p3,b.am,s,s,b.c,s,s,b.a4,b.go),B.h1,B.b),A.b6(s,a))},
dN:function dN(a,b,c){this.a=a
this.b=b
this.c=c},
y(a,b){return new A.cw("div",A.aS(B.b,null,b,B.b,B.b),A.b6(null,a))},
cw:function cw(a,b,c){this.a=a
this.b=b
this.c=c},
ed:function ed(a,b,c){this.a=a
this.b=b
this.c=c},
aF(a,b,c,d,e){var s=A.bO(B.b,t.N,t.X)
s.l(0,"href",d)
if(e!=null)s.l(0,"target",e)
return new A.em("a",A.aS(s,null,c,B.b,B.b),A.b6(a,b))},
em:function em(a,b,c){this.a=a
this.b=b
this.c=c},
a2(a,b){var s=null,r=b.x
if(r===B.m)r=B.d
else if(r==null)r=B.d
return new A.eN("div",A.aS(B.b,s,A.b(s,b.z,s,s,b.p4,b.ah,s,b.aj,s,s,s,s,s,s,b.fx,s,s,b.x2,b.ag,s,s,s,r,s,s,s,B.dU,s,s,b.ay,s,s,s,b.rx,b.ry,b.y,s,s,s,b.d,s,s,b.as,s,b.fy,s,b.a3,s,s,b.b,s,s,b.f,b.a2,b.r,b.e,s,b.al,s,b.id,s,s,s,b.a,b.dx,b.ai,s,b.fr,s,s,s,b.ak,b.a1,b.xr,s,s,s,b.dy,b.p3,b.am,s,s,b.c,s,s,b.a4,b.go),B.h0,B.b),A.b6(s,a))},
eN:function eN(a,b,c){this.a=a
this.b=b
this.c=c},
oD(a,b,c,d,e){var s=null,r=$.ms().Z(A.oE(c)).Z(A.oF(e,d)),q=A.b(A.b(s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,new A.aL("scale(0.98)"),s,s,s,s,s,s,s,s),s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,A.b(s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,"none",s,s,s,s,s,s,s,s,s,s,s,s,new A.aj(0,0,3,A.m2(d)),s,s,s,s,s,s,s,s,s,s,s,s,s,s,s),A.b(s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,"none",s,s,s,s,s,s,s,s,s,s,s,s,new A.aj(0,0,3,A.m2(d)),s,s,s,s,s,s,s,s,s,s,s,s,s,s,s),s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s)
return r.Z(q)},
oE(a){var s
switch(a.a){case 0:s=B.cR
break
case 1:s=B.cC
break
case 2:s=B.d3
break
case 3:s=B.d2
break
default:s=null}return s},
oF(a,b){var s,r=null
switch(a.a){case 0:s=A.b(r,r,r,r,r,A.m4(b),r,A.M(A.m4(b)),r,r,r,r,r,r,r,r,r,A.p6(b),r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r)
break
case 1:s=A.b(r,r,r,r,r,A.m3(b),r,A.M(A.m3(b)),r,r,r,r,r,r,r,r,r,A.kN(b),r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r)
break
case 2:s=A.b(r,r,r,r,r,B.n,r,A.M(A.p5(b)),r,r,r,r,r,r,r,r,r,A.kN(b),r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r)
break
case 3:s=A.b(r,r,r,r,r,B.n,r,B.ba,r,r,r,r,r,r,r,r,r,A.kN(b),r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r)
break
default:s=r}return s},
m4(a){var s
switch(a.a){case 0:s=new A.c("color.neutralSolid","#111827").p()
break
case 1:s=new A.c("color.primarySolid","#155eef").p()
break
case 2:s=new A.c("color.successSolid","#079455").p()
break
case 3:s=new A.c("color.warningSolid","#dc6803").p()
break
case 4:s=new A.c("color.dangerSolid","#d92d20").p()
break
case 5:s=new A.c("color.infoSolid","#1570ef").p()
break
default:s=null}return s},
m3(a){var s
switch(a.a){case 0:s=new A.c("color.neutralSoft","#f3f4f6").p()
break
case 1:s=new A.c("color.primarySoft","#eff4ff").p()
break
case 2:s=new A.c("color.successSoft","#ecfdf3").p()
break
case 3:s=new A.c("color.warningSoft","#fffaeb").p()
break
case 4:s=new A.c("color.dangerSoft","#fef3f2").p()
break
case 5:s=new A.c("color.infoSoft","#eff8ff").p()
break
default:s=null}return s},
p5(a){var s
switch(a.a){case 0:s=new A.c("color.neutralBorder","#d1d5db").p()
break
case 1:s=new A.c("color.primaryBorder","#b2ccff").p()
break
case 2:s=new A.c("color.successBorder","#abefc6").p()
break
case 3:s=new A.c("color.warningBorder","#fedf89").p()
break
case 4:s=new A.c("color.dangerBorder","#fecdca").p()
break
case 5:s=new A.c("color.infoBorder","#b2ddff").p()
break
default:s=null}return s},
kN(a){var s
switch(a.a){case 0:s=new A.c("color.neutralText","#374151").p()
break
case 1:s=new A.c("color.primaryText","#1849a9").p()
break
case 2:s=new A.c("color.successText","#067647").p()
break
case 3:s=new A.c("color.warningText","#b54708").p()
break
case 4:s=new A.c("color.dangerText","#b42318").p()
break
case 5:s=new A.c("color.infoText","#175cd3").p()
break
default:s=null}return s},
p6(a){var s
switch(a.a){case 3:s=new A.c("color.warningOnSolid","#111827").p()
break
default:s=new A.c("color.onSolid","#ffffff").p()
break}return s},
m2(a){var s
switch(a.a){case 0:s=new A.c("color.neutralFocus","#9ca3af").p()
break
case 1:s=new A.c("color.primaryFocus","#155eef").p()
break
case 2:s=new A.c("color.successFocus","#079455").p()
break
case 3:s=new A.c("color.warningFocus","#dc6803").p()
break
case 4:s=new A.c("color.dangerFocus","#d92d20").p()
break
case 5:s=new A.c("color.infoFocus","#1570ef").p()
break
default:s=null}return s},
f8:function f8(a,b){this.a=a
this.b=b},
dO:function dO(a,b){this.a=a
this.b=b},
cs:function cs(a,b){this.a=a
this.b=b},
ou(a){var s
switch(a){case"light":s=B.R
break
case"dark":s=B.y
break
default:s=null
break}return s},
hK:function hK(a){var _=this
_.a=a
_.d=_.c=_.b=null},
dB:function dB(a,b,c){var _=this
_.y=a
_.z=b
_.e=_.d=null
_.f=!1
_.a=c
_.b=null
_.c=!1},
ea:function ea(a,b,c,d){var _=this
_.y=a
_.z=b
_.Q=c
_.e=_.d=null
_.f=!1
_.a=d
_.b=null
_.c=!1},
hP:function hP(a){this.a=a},
hQ:function hQ(a,b,c){this.a=a
this.b=b
this.c=c},
hO:function hO(a,b,c){this.a=a
this.b=b
this.c=c},
jl(a,b,c,d,e,f,g,h){return new A.fz(h,e,d,a,g,b,f)},
r(a){return new A.d8(a)},
d(a,b,c){return new A.fA(a,b,c)},
c3:function c3(a,b){var _=this
_.y=a
_.z=0
_.as=_.Q=!1
_.e=_.d=null
_.f=!1
_.a=b
_.b=null
_.c=!1},
hV:function hV(a){this.a=a},
hW:function hW(a){this.a=a},
hU:function hU(a){this.a=a},
hS:function hS(a){this.a=a},
hT:function hT(a){this.a=a},
hR:function hR(a){this.a=a},
i_:function i_(a){this.a=a},
hY:function hY(a,b){this.a=a
this.b=b},
hX:function hX(a,b){this.a=a
this.b=b},
hZ:function hZ(a,b){this.a=a
this.b=b},
fz:function fz(a,b,c,d,e,f,g){var _=this
_.a=a
_.b=b
_.d=c
_.e=d
_.f=e
_.r=f
_.w=g},
d8:function d8(a){this.a=a},
fA:function fA(a,b,c){this.a=a
this.b=b
this.c=c},
e1:function e1(a,b){var _=this
_.d=a
_.a=b
_.b=null
_.c=!1},
e6:function e6(a){var _=this
_.e=_.d=null
_.f=!1
_.a=a
_.b=null
_.c=!1},
eC:function eC(a,b){var _=this
_.d=a
_.r=_.f=_.e=!1
_.a=b
_.b=null
_.c=!1},
ir:function ir(a){this.a=a},
iq:function iq(a){this.a=a},
ik:function ik(a){this.a=a},
ij:function ij(a){this.a=a},
it:function it(a){this.a=a},
is:function is(a){this.a=a},
iz:function iz(a){this.a=a},
iy:function iy(){},
iw:function iw(a){this.a=a},
iv:function iv(a){this.a=a},
ix:function ix(a){this.a=a},
iu:function iu(a){this.a=a},
io:function io(a){this.a=a},
im:function im(a){this.a=a},
ip:function ip(a){this.a=a},
il:function il(a){this.a=a},
ih:function ih(a){this.a=a},
ig:function ig(a){this.a=a},
ii:function ii(a){this.a=a},
ie:function ie(a){this.a=a},
cY:function cY(a,b,c){var _=this
_.y=a
_.z=b
_.e=_.d=null
_.f=!1
_.a=c
_.b=null
_.c=!1},
ks(a,b,c,d,e){var s=A.oz(new A.j9(c),t.m)
s=s==null?null:A.jC(s)
if(s!=null)a.addEventListener(b,s,!1)
return new A.d6(a,b,s,!1,e.h("d6<0>"))},
oz(a,b){var s=$.Z
if(s===B.r)return a
return s.du(a,b)},
kd:function kd(a,b){this.a=a
this.$ti=b},
j8:function j8(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.$ti=d},
d6:function d6(a,b,c,d,e){var _=this
_.b=a
_.c=b
_.d=c
_.e=d
_.$ti=e},
j9:function j9(a){this.a=a},
oX(){A.oI("#app",A.bk(["Hardware",new A.k0()],t.N,t.ex),$.mt())},
k0:function k0(){},
m5(a){return v.mangledGlobalNames[a]},
p2(a){throw A.ah(new A.ek("Field '"+a+"' has been assigned during initialization."),new Error())},
lC(a){var s,r,q,p
if(a==null)return a
if(typeof a=="string"||typeof a=="number"||A.jD(a))return a
s=Object.getPrototypeOf(a)
r=s===Object.prototype
r.toString
if(!r){r=s===null
r.toString}else r=!0
if(r)return A.b_(a)
r=Array.isArray(a)
r.toString
if(r){q=[]
p=0
for(;;){r=a.length
r.toString
if(!(p<r))break
q.push(A.lC(a[p]));++p}return q}return a},
b_(a){var s,r,q,p,o,n
if(a==null)return null
s=A.ad(t.N,t.z)
r=Object.getOwnPropertyNames(a)
for(q=r.length,p=0;p<r.length;r.length===q||(0,A.dx)(r),++p){o=r[p]
n=o
n.toString
s.l(0,n,A.lC(a[o]))}return s},
jC(a){var s
if(typeof a=="function")throw A.o(A.dD("Attempting to rewrap a JS function.",null))
s=function(b,c){return function(d){return b(c,d,arguments.length)}}(A.nL,a)
s[$.kO()]=a
return s},
nL(a,b,c){t.Z.a(a)
if(A.W(c)>=1)return a.$1(b)
return a.$0()},
jU(a,b,c){var s=A.af(b),r=s.h("a_<1,N>")
s=A.cM(new A.a_(b,s.h("N(1)").a(A.kG()),r),r.h("at.E"))
s.$flags=1
return new A.al(a,c,s)},
kL(a){var s,r,q,p,o=a.a
if($.lL.G(0,o))return
s=a.gaD(0)
if(B.e.M(s).length===0)return
r=v.G
q=A.a6(A.m(r.document).querySelector("head"))
if(q==null)return
p=A.m(A.m(r.document).createElement("style"))
p.setAttribute("data-flint-root-design",o)
p.textContent=s
A.m(q.appendChild(p))
$.lL.B(0,o)},
oZ(a){var s,r,q
if($.lM.G(0,a.gci(a)))return
s=v.G
r=A.a6(A.m(s.document).querySelector("head"))
if(r==null)return
q=A.m(A.m(s.document).createElement("style"))
q.setAttribute("data-flint-stylesheet",a.gci(a))
q.textContent=a.gaD(a)
A.m(r.appendChild(q))
$.lM.B(0,a.gci(a))},
f4(a,b){return A.hk("h2",a,null,B.b,B.b,b)},
iW(a,b){return A.hk("h3",a,null,B.b,B.b,b)},
aW(a,b){return A.hk("p",a,null,B.b,B.b,b)},
E(a,b){return A.hk("span",a,null,B.b,B.b,b)},
hk(a,b,c,d,e,f){return new A.al(a,A.aS(d,c,f,B.b,e),A.b6(b,B.h))},
lU(a){var s,r=document,q=r.createElement("textarea")
q.toString
B.jG.se2(q,a)
s=q.style
s.position="fixed"
s=q.style
s.top="-1000px"
s=q.style
s.left="-1000px"
s=r.body
if(s!=null)s.appendChild(q).toString
q.select()
r.execCommand("copy").toString
r=q.parentNode
if(r!=null)r.removeChild(q).toString},
lS(a){var s=null,r=A.b(s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,a,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,"contain",s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,a,s,s,s,s),q=A.bO(B.b,t.N,t.X)
q.l(0,"src","/logo-icon.png")
q.l(0,"alt","Flint Dart logo")
q.l(0,"width",A.t(a,!1))
q.l(0,"height",A.t(a,!1))
q.l(0,"loading","lazy")
q.l(0,"decoding","async")
return new A.ed("img",A.aS(q,s,r,B.fX,B.b),B.aZ)}},B={}
var w=[A,J,B]
var $={}
A.kh.prototype={}
J.c4.prototype={
D(a,b){return a===b},
gE(a){return A.eK(a)},
i(a){return"Instance of '"+A.eL(a)+"'"},
gJ(a){return A.bX(A.kz(this))}}
J.eg.prototype={
i(a){return String(a)},
gE(a){return a?519018:218159},
gJ(a){return A.bX(t.y)},
$iU:1,
$ia0:1}
J.cE.prototype={
D(a,b){return null==b},
i(a){return"null"},
gE(a){return 0},
$iU:1}
J.a.prototype={$ik:1}
J.bw.prototype={
gE(a){return 0},
i(a){return String(a)}}
J.eH.prototype={}
J.ce.prototype={}
J.bi.prototype={
i(a){var s=a[$.m7()]
if(s==null)s=a[$.kO()]
if(s==null)return this.cw(a)
return"JavaScript function for "+J.R(s)},
$ibu:1}
J.c5.prototype={
gE(a){return 0},
i(a){return String(a)}}
J.c6.prototype={
gE(a){return 0},
i(a){return String(a)}}
J.O.prototype={
B(a,b){A.af(a).c.a(b)
a.$flags&1&&A.hm(a,29)
a.push(b)},
I(a,b){var s
A.af(a).h("h<1>").a(b)
a.$flags&1&&A.hm(a,"addAll",2)
if(Array.isArray(b)){this.cB(a,b)
return}for(s=J.bE(b);s.n();)a.push(s.gt(s))},
cB(a,b){var s,r
t.b.a(b)
s=b.length
if(s===0)return
if(a===b)throw A.o(A.aA(a))
for(r=0;r<s;++r)a.push(b[r])},
dw(a){a.$flags&1&&A.hm(a,"clear","clear")
a.length=0},
a6(a,b,c){var s=A.af(a)
return new A.a_(a,s.A(c).h("1(2)").a(b),s.h("@<1>").A(c).h("a_<1,2>"))},
F(a,b){var s,r=A.l6(a.length,"",!1,t.N)
for(s=0;s<a.length;++s)this.l(r,s,A.G(a[s]))
return r.join(b)},
C(a,b){if(!(b>=0&&b<a.length))return A.C(a,b)
return a[b]},
gcc(a){if(a.length>0)return a[0]
throw A.o(A.mR())},
aC(a,b){var s,r
A.af(a).h("a0(1)").a(b)
s=a.length
for(r=0;r<s;++r){if(b.$1(a[r]))return!0
if(a.length!==s)throw A.o(A.aA(a))}return!1},
dD(a,b){var s,r
A.af(a).h("a0(1)").a(b)
s=a.length
for(r=0;r<s;++r){if(!b.$1(a[r]))return!1
if(a.length!==s)throw A.o(A.aA(a))}return!0},
G(a,b){var s
for(s=0;s<a.length;++s)if(J.a4(a[s],b))return!0
return!1},
gP(a){return a.length===0},
gcf(a){return a.length!==0},
i(a){return A.kg(a,"[","]")},
gv(a){return new J.bF(a,a.length,A.af(a).h("bF<1>"))},
gE(a){return A.eK(a)},
gk(a){return a.length},
j(a,b){if(!(b>=0&&b<a.length))throw A.o(A.jQ(a,b))
return a[b]},
l(a,b,c){A.af(a).c.a(c)
a.$flags&2&&A.hm(a)
if(!(b>=0&&b<a.length))throw A.o(A.jQ(a,b))
a[b]=c},
$iq:1,
$ih:1,
$iu:1}
J.ef.prototype={
e1(a){var s,r,q
if(!Array.isArray(a))return null
s=a.$flags|0
if((s&4)!==0)r="const, "
else if((s&2)!==0)r="unmodifiable, "
else r=(s&1)!==0?"fixed, ":""
q="Instance of '"+A.eL(a)+"'"
if(r==="")return q
return q+" ("+r+"length: "+a.length+")"}}
J.i1.prototype={}
J.bF.prototype={
gt(a){var s=this.d
return s==null?this.$ti.c.a(s):s},
n(){var s,r=this,q=r.a,p=q.length
if(r.b!==p){q=A.dx(q)
throw A.o(q)}s=r.c
if(s>=p){r.d=null
return!1}r.d=q[s]
r.c=s+1
return!0},
$ia3:1}
J.cF.prototype={
dZ(a){var s
if(a>=-2147483648&&a<=2147483647)return a|0
if(isFinite(a)){s=a<0?Math.ceil(a):Math.floor(a)
return s+0}throw A.o(A.aO(""+a+".toInt()"))},
e_(a,b){var s,r,q,p,o
if(b<2||b>36)throw A.o(A.cb(b,2,36,"radix",null))
s=a.toString(b)
r=s.length
q=r-1
if(!(q>=0))return A.C(s,q)
if(s.charCodeAt(q)!==41)return s
p=/^([\da-z]+)(?:\.([\da-z]+))?\(e\+(\d+)\)$/.exec(s)
if(p==null)A.bZ(A.aO("Unexpected toString result: "+s))
r=p.length
if(1>=r)return A.C(p,1)
s=p[1]
if(3>=r)return A.C(p,3)
o=+p[3]
r=p[2]
if(r!=null){s+=r
o-=r.length}return s+B.e.br("0",o)},
i(a){if(a===0&&1/a<0)return"-0.0"
else return""+a},
gE(a){var s,r,q,p,o=a|0
if(a===o)return o&536870911
s=Math.abs(a)
r=Math.log(s)/0.6931471805599453|0
q=Math.pow(2,r)
p=s<1?s/q:q/s
return((p*9007199254740992|0)+(p*3542243181176521|0))*599197+r*1259&536870911},
cr(a,b){var s=a%b
if(s===0)return 0
if(s>0)return s
return s+b},
bW(a,b){return(a|0)===a?a/b|0:this.dq(a,b)},
dq(a,b){var s=a/b
if(s>=-2147483648&&s<=2147483647)return s|0
if(s>0){if(s!==1/0)return Math.floor(s)}else if(s>-1/0)return Math.ceil(s)
throw A.o(A.aO("Result of truncating division is "+A.G(s)+": "+A.G(a)+" ~/ "+b))},
bV(a,b){var s
if(a>0)s=this.dj(a,b)
else{s=b>31?31:b
s=a>>s>>>0}return s},
dj(a,b){return b>31?0:a>>>b},
gJ(a){return A.bX(t.o)},
$iS:1,
$iar:1}
J.cD.prototype={
gJ(a){return A.bX(t.S)},
$iU:1,
$ip:1}
J.eh.prototype={
gJ(a){return A.bX(t.i)},
$iU:1}
J.bL.prototype={
c1(a,b){return new A.fY(b,a,0)},
N(a,b){var s=b.length
if(s>a.length)return!1
return b===a.substring(0,s)},
V(a,b,c){return a.substring(b,A.n3(b,c,a.length))},
bu(a,b){return this.V(a,b,null)},
M(a){var s,r,q,p=a.trim(),o=p.length
if(o===0)return p
if(0>=o)return A.C(p,0)
if(p.charCodeAt(0)===133){s=J.mW(p,1)
if(s===o)return""}else s=0
r=o-1
if(!(r>=0))return A.C(p,r)
q=p.charCodeAt(r)===133?J.mX(p,r):o
if(s===0&&q===o)return p
return p.substring(s,q)},
br(a,b){var s,r
if(0>=b)return""
if(b===1||a.length===0)return a
if(b!==b>>>0)throw A.o(B.bq)
for(s=a,r="";;){if((b&1)===1)r=s+r
b=b>>>1
if(b===0)break
s+=s}return r},
ck(a,b,c){var s=b-a.length
if(s<=0)return a
return this.br(c,s)+a},
dU(a,b){return this.ck(a,b," ")},
i(a){return a},
gE(a){var s,r,q
for(s=a.length,r=0,q=0;q<s;++q){r=r+a.charCodeAt(q)&536870911
r=r+((r&524287)<<10)&536870911
r^=r>>6}r=r+((r&67108863)<<3)&536870911
r^=r>>11
return r+((r&16383)<<15)&536870911},
gJ(a){return A.bX(t.N)},
gk(a){return a.length},
$iU:1,
$iiC:1,
$ie:1}
A.ek.prototype={
i(a){return"LateInitializationError: "+this.a}}
A.ct.prototype={
gk(a){return this.a.length},
j(a,b){var s=this.a
if(!(b>=0&&b<s.length))return A.C(s,b)
return s.charCodeAt(b)}}
A.iH.prototype={}
A.q.prototype={}
A.at.prototype={
gv(a){var s=this
return new A.bl(s,s.gk(s),A.L(s).h("bl<at.E>"))},
gP(a){return this.gk(this)===0},
F(a,b){var s,r,q,p=this,o=p.gk(p)
if(b.length!==0){if(o===0)return""
s=A.G(p.C(0,0))
if(o!==p.gk(p))throw A.o(A.aA(p))
for(r=s,q=1;q<o;++q){r=r+b+A.G(p.C(0,q))
if(o!==p.gk(p))throw A.o(A.aA(p))}return r.charCodeAt(0)==0?r:r}else{for(q=0,r="";q<o;++q){r+=A.G(p.C(0,q))
if(o!==p.gk(p))throw A.o(A.aA(p))}return r.charCodeAt(0)==0?r:r}},
bo(a,b){return this.bv(0,A.L(this).h("a0(at.E)").a(b))},
a6(a,b,c){var s=A.L(this)
return new A.a_(this,s.A(c).h("1(at.E)").a(b),s.h("@<at.E>").A(c).h("a_<1,2>"))},
co(a,b){var s=A.L(this).h("at.E")
if(b)s=A.cM(this,s)
else{s=A.cM(this,s)
s.$flags=1
s=s}return s}}
A.bl.prototype={
gt(a){var s=this.d
return s==null?this.$ti.c.a(s):s},
n(){var s,r=this,q=r.a,p=J.bf(q),o=p.gk(q)
if(r.b!==o)throw A.o(A.aA(q))
s=r.c
if(s>=o){r.d=null
return!1}r.d=p.C(q,s);++r.c
return!0},
$ia3:1}
A.ae.prototype={
gv(a){return new A.cN(J.bE(this.a),this.b,A.L(this).h("cN<1,2>"))},
gk(a){return J.dy(this.a)}}
A.bG.prototype={$iq:1}
A.cN.prototype={
n(){var s=this,r=s.b
if(r.n()){s.a=s.c.$1(r.gt(r))
return!0}s.a=null
return!1},
gt(a){var s=this.a
return s==null?this.$ti.y[1].a(s):s},
$ia3:1}
A.a_.prototype={
gk(a){return J.dy(this.a)},
C(a,b){return this.b.$1(J.mw(this.a,b))}}
A.au.prototype={
gv(a){return new A.d2(J.bE(this.a),this.b,this.$ti.h("d2<1>"))},
a6(a,b,c){var s=this.$ti
return new A.ae(this,s.A(c).h("1(2)").a(b),s.h("@<1>").A(c).h("ae<1,2>"))}}
A.d2.prototype={
n(){var s,r
for(s=this.a,r=this.b;s.n();)if(r.$1(s.gt(s)))return!0
return!1},
gt(a){var s=this.a
return s.gt(s)},
$ia3:1}
A.aw.prototype={}
A.d0.prototype={}
A.cf.prototype={}
A.x.prototype={$r:"+(1,2)",$s:1}
A.Q.prototype={$r:"+(1,2,3)",$s:2}
A.cu.prototype={
gP(a){return this.gk(this)===0},
i(a){return A.kl(this)},
l(a,b,c){var s=A.L(this)
s.c.a(b)
s.y[1].a(c)
A.l_()},
R(a,b){A.l_()},
gO(a){return new A.ci(this.dC(0),A.L(this).h("ci<P<1,2>>"))},
dC(a){var s=this
return function(){var r=a
var q=0,p=1,o=[],n,m,l,k,j
return function $async$gO(b,c,d){if(c===1){o.push(d)
q=p}for(;;)switch(q){case 0:n=s.gL(s),n=n.gv(n),m=A.L(s),l=m.y[1],m=m.h("P<1,2>")
case 2:if(!n.n()){q=3
break}k=n.gt(n)
j=s.j(0,k)
q=4
return b.b=new A.P(k,j==null?l.a(j):j,m),1
case 4:q=2
break
case 3:return 0
case 1:return b.c=o.at(-1),3}}}},
cg(a,b,c,d){var s=A.ad(c,d)
this.H(0,new A.hu(this,A.L(this).A(c).A(d).h("P<1,2>(3,4)").a(b),s))
return s},
$ia1:1}
A.hu.prototype={
$2(a,b){var s=A.L(this.a),r=this.b.$2(s.c.a(a),s.y[1].a(b))
this.c.l(0,r.a,r.b)},
$S(){return A.L(this.a).h("~(1,2)")}}
A.B.prototype={
gk(a){return this.b.length},
gbI(){var s=this.$keys
if(s==null){s=Object.keys(this.a)
this.$keys=s}return s},
u(a,b){if(typeof b!="string")return!1
if("__proto__"===b)return!1
return this.a.hasOwnProperty(b)},
j(a,b){if(!this.u(0,b))return null
return this.b[this.a[b]]},
H(a,b){var s,r,q,p
this.$ti.h("~(1,2)").a(b)
s=this.gbI()
r=this.b
for(q=s.length,p=0;p<q;++p)b.$2(s[p],r[p])},
gL(a){return new A.d9(this.gbI(),this.$ti.h("d9<1>"))}}
A.d9.prototype={
gk(a){return this.a.length},
gv(a){var s=this.a
return new A.bS(s,s.length,this.$ti.h("bS<1>"))}}
A.bS.prototype={
gt(a){var s=this.d
return s==null?this.$ti.c.a(s):s},
n(){var s=this,r=s.c
if(r>=s.b){s.d=null
return!1}s.d=s.a[r]
s.c=r+1
return!0},
$ia3:1}
A.cv.prototype={}
A.c1.prototype={
gk(a){return this.b},
gv(a){var s,r=this,q=r.$keys
if(q==null){q=Object.keys(r.a)
r.$keys=q}s=q
return new A.bS(s,s.length,r.$ti.h("bS<1>"))},
G(a,b){if("__proto__"===b)return!1
return this.a.hasOwnProperty(b)}}
A.cW.prototype={}
A.iY.prototype={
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
A.cT.prototype={
i(a){return"Null check operator used on a null value"}}
A.ei.prototype={
i(a){var s,r=this,q="NoSuchMethodError: method not found: '",p=r.b
if(p==null)return"NoSuchMethodError: "+r.a
s=r.c
if(s==null)return q+p+"' ("+r.a+")"
return q+p+"' on '"+s+"' ("+r.a+")"}}
A.fd.prototype={
i(a){var s=this.a
return s.length===0?"Error":"Error: "+s}}
A.iA.prototype={
i(a){return"Throw of null ('"+(this.a===null?"null":"undefined")+"' from JavaScript)"}}
A.cA.prototype={}
A.dk.prototype={
i(a){var s,r=this.b
if(r!=null)return r
r=this.a
s=r!==null&&typeof r==="object"?r.stack:null
return this.b=s==null?"":s},
$iby:1}
A.br.prototype={
i(a){var s=this.constructor,r=s==null?null:s.name
return"Closure '"+A.m6(r==null?"unknown":r)+"'"},
$ibu:1,
ge5(){return this},
$C:"$1",
$R:1,
$D:null}
A.dK.prototype={$C:"$0",$R:0}
A.dL.prototype={$C:"$2",$R:2}
A.f1.prototype={}
A.eU.prototype={
i(a){var s=this.$static_name
if(s==null)return"Closure of unknown static method"
return"Closure '"+A.m6(s)+"'"}}
A.c_.prototype={
D(a,b){if(b==null)return!1
if(this===b)return!0
if(!(b instanceof A.c_))return!1
return this.$_target===b.$_target&&this.a===b.a},
gE(a){return(A.lY(this.a)^A.eK(this.$_target))>>>0},
i(a){return"Closure '"+this.$_name+"' of "+("Instance of '"+A.eL(this.a)+"'")}}
A.eP.prototype={
i(a){return"RuntimeError: "+this.a}}
A.bj.prototype={
gk(a){return this.a},
gP(a){return this.a===0},
gL(a){return new A.bM(this,A.L(this).h("bM<1>"))},
gO(a){return new A.V(this,A.L(this).h("V<1,2>"))},
u(a,b){var s=this.b
if(s==null)return!1
return s[b]!=null},
I(a,b){A.L(this).h("a1<1,2>").a(b).H(0,new A.i2(this))},
j(a,b){var s,r,q,p,o=null
if(typeof b=="string"){s=this.b
if(s==null)return o
r=s[b]
q=r==null?o:r.b
return q}else if(typeof b=="number"&&(b&0x3fffffff)===b){p=this.c
if(p==null)return o
r=p[b]
q=r==null?o:r.b
return q}else return this.dQ(b)},
dQ(a){var s,r,q=this.d
if(q==null)return null
s=this.cY(q,a)
r=this.ce(s,a)
if(r<0)return null
return s[r].b},
l(a,b,c){var s,r,q=this,p=A.L(q)
p.c.a(b)
p.y[1].a(c)
if(typeof b=="string"){s=q.b
q.bw(s==null?q.b=q.b_():s,b,c)}else if(typeof b=="number"&&(b&0x3fffffff)===b){r=q.c
q.bw(r==null?q.c=q.b_():r,b,c)}else q.dR(b,c)},
dR(a,b){var s,r,q,p,o=this,n=A.L(o)
n.c.a(a)
n.y[1].a(b)
s=o.d
if(s==null)s=o.d=o.b_()
r=o.cd(a)
q=s[r]
if(q==null)s[r]=[o.b0(a,b)]
else{p=o.ce(q,a)
if(p>=0)q[p].b=b
else q.push(o.b0(a,b))}},
R(a,b){var s=this.dc(this.b,b)
return s},
H(a,b){var s,r,q=this
A.L(q).h("~(1,2)").a(b)
s=q.e
r=q.r
while(s!=null){b.$2(s.a,s.b)
if(r!==q.r)throw A.o(A.aA(q))
s=s.c}},
bw(a,b,c){var s,r=A.L(this)
r.c.a(b)
r.y[1].a(c)
s=a[b]
if(s==null)a[b]=this.b0(b,c)
else s.b=c},
dc(a,b){var s
if(a==null)return null
s=a[b]
if(s==null)return null
this.ds(s)
delete a[b]
return s.b},
bL(){this.r=this.r+1&1073741823},
b0(a,b){var s=this,r=A.L(s),q=new A.i6(r.c.a(a),r.y[1].a(b))
if(s.e==null)s.e=s.f=q
else{r=s.f
r.toString
q.d=r
s.f=r.c=q}++s.a
s.bL()
return q},
ds(a){var s=this,r=a.d,q=a.c
if(r==null)s.e=q
else r.c=q
if(q==null)s.f=r
else q.d=r;--s.a
s.bL()},
cd(a){return J.b9(a)&1073741823},
cY(a,b){return a[this.cd(b)]},
ce(a,b){var s,r
if(a==null)return-1
s=a.length
for(r=0;r<s;++r)if(J.a4(a[r].a,b))return r
return-1},
i(a){return A.kl(this)},
b_(){var s=Object.create(null)
s["<non-identifier-key>"]=s
delete s["<non-identifier-key>"]
return s},
$il4:1}
A.i2.prototype={
$2(a,b){var s=this.a,r=A.L(s)
s.l(0,r.c.a(a),r.y[1].a(b))},
$S(){return A.L(this.a).h("~(1,2)")}}
A.i6.prototype={}
A.bM.prototype={
gk(a){return this.a.a},
gP(a){return this.a.a===0},
gv(a){var s=this.a
return new A.cL(s,s.r,s.e,this.$ti.h("cL<1>"))},
G(a,b){return this.a.u(0,b)}}
A.cL.prototype={
gt(a){return this.d},
n(){var s,r=this,q=r.a
if(r.b!==q.r)throw A.o(A.aA(q))
s=r.c
if(s==null){r.d=null
return!1}else{r.d=s.a
r.c=s.c
return!0}},
$ia3:1}
A.i7.prototype={
gk(a){return this.a.a},
gv(a){var s=this.a
return new A.bN(s,s.r,s.e,this.$ti.h("bN<1>"))}}
A.bN.prototype={
gt(a){return this.d},
n(){var s,r=this,q=r.a
if(r.b!==q.r)throw A.o(A.aA(q))
s=r.c
if(s==null){r.d=null
return!1}else{r.d=s.b
r.c=s.c
return!0}},
$ia3:1}
A.V.prototype={
gk(a){return this.a.a},
gv(a){var s=this.a
return new A.cK(s,s.r,s.e,this.$ti.h("cK<1,2>"))}}
A.cK.prototype={
gt(a){var s=this.d
s.toString
return s},
n(){var s,r=this,q=r.a
if(r.b!==q.r)throw A.o(A.aA(q))
s=r.c
if(s==null){r.d=null
return!1}else{r.d=new A.P(s.a,s.b,r.$ti.h("P<1,2>"))
r.c=s.c
return!0}},
$ia3:1}
A.jV.prototype={
$1(a){return this.a(a)},
$S:15}
A.jW.prototype={
$2(a,b){return this.a(a,b)},
$S:27}
A.jX.prototype={
$1(a){return this.a(A.F(a))},
$S:37}
A.bp.prototype={
i(a){return this.bZ(!1)},
bZ(a){var s,r,q,p,o,n=this.cV(),m=this.aY(),l=(a?"Record ":"")+"("
for(s=n.length,r="",q=0;q<s;++q,r=", "){l+=r
p=n[q]
if(typeof p=="string")l=l+p+": "
if(!(q<m.length))return A.C(m,q)
o=m[q]
l=a?l+A.l9(o):l+A.G(o)}l+=")"
return l.charCodeAt(0)==0?l:l},
cV(){var s,r=this.$s
while($.jq.length<=r)B.a.B($.jq,null)
s=$.jq[r]
if(s==null){s=this.cM()
B.a.l($.jq,r,s)}return s},
cM(){var s,r,q,p=this.$r,o=p.indexOf("("),n=p.substring(1,o),m=p.substring(o),l=m==="()"?0:m.replace(/[^,]/g,"").length+1,k=A.f(new Array(l),t.f)
for(s=0;s<l;++s)k[s]=s
if(n!==""){r=n.split(",")
s=r.length
for(q=l;s>0;){--q;--s
B.a.l(k,q,r[s])}}k=A.l7(k,!1,t.K)
k.$flags=3
return k}}
A.cg.prototype={
aY(){return[this.a,this.b]},
D(a,b){if(b==null)return!1
return b instanceof A.cg&&this.$s===b.$s&&J.a4(this.a,b.a)&&J.a4(this.b,b.b)},
gE(a){return A.iB(this.$s,this.a,this.b,B.a6)}}
A.ch.prototype={
aY(){return[this.a,this.b,this.c]},
D(a,b){var s=this
if(b==null)return!1
return b instanceof A.ch&&s.$s===b.$s&&J.a4(s.a,b.a)&&J.a4(s.b,b.b)&&J.a4(s.c,b.c)},
gE(a){var s=this
return A.iB(s.$s,s.a,s.b,s.c)}}
A.cG.prototype={
i(a){return"RegExp/"+this.a+"/"+this.b.flags},
gbM(){var s=this,r=s.c
if(r!=null)return r
r=s.b
return s.c=A.l2(s.a,r.multiline,!r.ignoreCase,r.unicode,r.dotAll,"g")},
dN(a){var s=this.b.exec(a)
if(s==null)return null
return new A.db(s)},
c1(a,b){return new A.fi(this,b,0)},
cU(a,b){var s,r=this.gbM()
if(r==null)r=A.aq(r)
r.lastIndex=b
s=r.exec(a)
if(s==null)return null
return new A.db(s)},
$iiC:1,
$in4:1}
A.db.prototype={
gbs(a){return this.b.index},
gbf(a){var s=this.b
return s.index+s[0].length},
$ic7:1,
$icV:1}
A.fi.prototype={
gv(a){return new A.fj(this.a,this.b,this.c)}}
A.fj.prototype={
gt(a){var s=this.d
return s==null?t.cz.a(s):s},
n(){var s,r,q,p,o,n,m=this,l=m.b
if(l==null)return!1
s=m.c
r=l.length
if(s<=r){q=m.a
p=q.cU(l,s)
if(p!=null){m.d=p
o=p.gbf(0)
if(p.b.index===o){s=!1
if(q.b.unicode){q=m.c
n=q+1
if(n<r){if(!(q>=0&&q<r))return A.C(l,q)
q=l.charCodeAt(q)
if(q>=55296&&q<=56319){if(!(n>=0))return A.C(l,n)
s=l.charCodeAt(n)
s=s>=56320&&s<=57343}}}o=(s?o+1:o)+1}m.c=o
return!0}}m.b=m.d=null
return!1},
$ia3:1}
A.eY.prototype={
gbf(a){return this.a+this.c.length},
$ic7:1,
gbs(a){return this.a}}
A.fY.prototype={
gv(a){return new A.fZ(this.a,this.b,this.c)}}
A.fZ.prototype={
n(){var s,r,q=this,p=q.c,o=q.b,n=o.length,m=q.a,l=m.length
if(p+n>l){q.d=null
return!1}s=m.indexOf(o,p)
if(s<0){q.c=l+1
q.d=null
return!1}r=s+n
q.d=new A.eY(s,o)
q.c=r===q.c?r+1:r
return!0},
gt(a){var s=this.d
s.toString
return s},
$ia3:1}
A.c8.prototype={
gJ(a){return B.jH},
$iU:1}
A.cQ.prototype={}
A.et.prototype={
gJ(a){return B.jI},
$iU:1}
A.c9.prototype={
gk(a){return a.length},
$iH:1}
A.cO.prototype={
j(a,b){A.bV(b,a,a.length)
return a[b]},
$iq:1,
$ih:1,
$iu:1}
A.cP.prototype={$iq:1,$ih:1,$iu:1}
A.eu.prototype={
gJ(a){return B.jJ},
$iU:1}
A.ev.prototype={
gJ(a){return B.jK},
$iU:1}
A.ew.prototype={
gJ(a){return B.jL},
j(a,b){A.bV(b,a,a.length)
return a[b]},
$iU:1}
A.ex.prototype={
gJ(a){return B.jM},
j(a,b){A.bV(b,a,a.length)
return a[b]},
$iU:1}
A.ey.prototype={
gJ(a){return B.jN},
j(a,b){A.bV(b,a,a.length)
return a[b]},
$iU:1}
A.ez.prototype={
gJ(a){return B.jP},
j(a,b){A.bV(b,a,a.length)
return a[b]},
$iU:1}
A.eA.prototype={
gJ(a){return B.jQ},
j(a,b){A.bV(b,a,a.length)
return a[b]},
$iU:1}
A.cR.prototype={
gJ(a){return B.jR},
gk(a){return a.length},
j(a,b){A.bV(b,a,a.length)
return a[b]},
$iU:1}
A.eB.prototype={
gJ(a){return B.jS},
gk(a){return a.length},
j(a,b){A.bV(b,a,a.length)
return a[b]},
$iU:1}
A.dd.prototype={}
A.de.prototype={}
A.df.prototype={}
A.dg.prototype={}
A.b4.prototype={
h(a){return A.ds(v.typeUniverse,this,a)},
A(a){return A.lv(v.typeUniverse,this,a)}}
A.fx.prototype={}
A.jt.prototype={
i(a){return A.aP(this.a,null)}}
A.fu.prototype={
i(a){return this.a}}
A.dn.prototype={$ibn:1}
A.j4.prototype={
$1(a){var s=this.a,r=s.a
s.a=null
r.$0()},
$S:10}
A.j3.prototype={
$1(a){var s,r
this.a.a=t.M.a(a)
s=this.b
r=this.c
s.firstChild?s.removeChild(r):s.appendChild(r)},
$S:28}
A.j5.prototype={
$0(){this.a.$0()},
$S:11}
A.j6.prototype={
$0(){this.a.$0()},
$S:11}
A.jr.prototype={
cz(a,b){if(self.setTimeout!=null)self.setTimeout(A.jL(new A.js(this,b),0),a)
else throw A.o(A.aO("`setTimeout()` not found."))}}
A.js.prototype={
$0(){this.b.$0()},
$S:0}
A.fk.prototype={
b9(a,b){var s,r=this,q=r.$ti
q.h("1/?").a(b)
if(b==null)b=q.c.a(b)
if(!r.b)r.a.bz(b)
else{s=r.a
if(q.h("b3<1>").b(b))s.bC(b)
else s.bF(b)}},
bb(a,b){var s
if(b==null)b=A.hn(a)
s=this.a
if(this.b)s.aT(new A.aT(a,b))
else s.aP(new A.aT(a,b))}}
A.jx.prototype={
$1(a){return this.a.$2(0,a)},
$S:2}
A.jy.prototype={
$2(a,b){this.a.$2(1,new A.cA(a,t.j.a(b)))},
$S:20}
A.jK.prototype={
$2(a,b){this.a(A.W(a),b)},
$S:19}
A.ap.prototype={
gt(a){var s=this.b
return s==null?this.$ti.c.a(s):s},
de(a,b){var s,r,q
a=A.W(a)
b=b
s=this.a
for(;;)try{r=s(this,a,b)
return r}catch(q){b=q
a=1}},
n(){var s,r,q,p,o,n=this,m=null,l=0
for(;;){s=n.d
if(s!=null)try{if(s.n()){r=s
n.b=r.gt(r)
return!0}else n.d=null}catch(q){m=q
l=1
n.d=null}p=n.de(l,m)
if(1===p)return!0
if(0===p){n.b=null
o=n.e
if(o==null||o.length===0){n.a=A.lp
return!1}if(0>=o.length)return A.C(o,-1)
n.a=o.pop()
l=0
m=null
continue}if(2===p){l=0
m=null
continue}if(3===p){m=n.c
n.c=null
o=n.e
if(o==null||o.length===0){n.b=null
n.a=A.lp
throw m
return!1}if(0>=o.length)return A.C(o,-1)
n.a=o.pop()
l=1
continue}throw A.o(A.bz("sync*"))}return!1},
e7(a){var s,r,q=this
if(a instanceof A.ci){s=a.a()
r=q.e
if(r==null)r=q.e=[]
B.a.B(r,q.a)
q.a=s
return 2}else{q.d=J.bE(a)
return 2}},
$ia3:1}
A.ci.prototype={
gv(a){return new A.ap(this.a(),this.$ti.h("ap<1>"))}}
A.aT.prototype={
i(a){return A.G(this.a)},
$iX:1,
ga8(){return this.b}}
A.fn.prototype={
bb(a,b){var s=this.a
if((s.a&30)!==0)throw A.o(A.bz("Future already completed"))
s.aP(A.o_(a,b))},
ba(a){return this.bb(a,null)}}
A.d3.prototype={
b9(a,b){var s,r=this.$ti
r.h("1/?").a(b)
s=this.a
if((s.a&30)!==0)throw A.o(A.bz("Future already completed"))
s.bz(r.h("1/").a(b))}}
A.bQ.prototype={
dT(a){var s
if((this.c&15)!==6)return!0
s=this.b.b
return s.av(s,t.al.a(this.d),a.a,t.y,t.K)},
dP(a){var s,r=this,q=r.e,p=null,o=t.z,n=t.K,m=a.a,l=r.b.b
if(t.Q.b(q))p=l.df(l,q,m,a.b,o,n,t.j)
else p=l.av(l,t.v.a(q),m,o,n)
try{o=r.$ti.h("2/").a(p)
return o}catch(s){if(t.eK.b(A.bg(s))){if((r.c&1)!==0)throw A.o(A.dD("The error handler of Future.then must return a value of the returned future's type","onError"))
throw A.o(A.dD("The error handler of Future.catchError must return a value of the future's type","onError"))}else throw s}}}
A.a5.prototype={
cn(a,b,c){var s,r,q,p=this.$ti
p.A(c).h("1/(2)").a(a)
s=$.Z
if(s===B.r){if(b!=null&&!t.Q.b(b)&&!t.v.b(b))throw A.o(A.dE(b,"onError",u.c))}else{r=p.c
a=s.b4(s,c.h("@<0/>").A(r).h("1(2)").a(a),c.h("0/"),r)
if(b!=null)b=A.og(b,s)}q=new A.a5(s,c.h("a5<0>"))
r=b==null?1:3
this.aO(new A.bQ(q,r,a,b,p.h("@<1>").A(c).h("bQ<1,2>")))
return q},
bY(a,b,c){var s,r=this.$ti
r.A(c).h("1/(2)").a(a)
s=new A.a5($.Z,c.h("a5<0>"))
this.aO(new A.bQ(s,19,a,b,r.h("@<1>").A(c).h("bQ<1,2>")))
return s},
di(a){this.a=this.a&1|16
this.c=a},
ao(a){this.a=a.a&30|this.a&1
this.c=a.c},
aO(a){var s,r=this,q=r.a
if(q<=3){a.a=t.F.a(r.c)
r.c=a}else{if((q&4)!==0){s=t._.a(r.c)
if((s.a&24)===0){s.aO(a)
return}r.ao(s)}q=r.b
q.ae(q,new A.jb(r,a))}},
bP(a){var s,r,q,p,o,n,m=this,l={}
l.a=a
if(a==null)return
s=m.a
if(s<=3){r=t.F.a(m.c)
m.c=a
if(r!=null){q=a.a
for(p=a;q!=null;p=q,q=o)o=q.a
p.a=r}}else{if((s&4)!==0){n=t._.a(m.c)
if((n.a&24)===0){n.bP(a)
return}m.ao(n)}l.a=m.au(a)
s=m.b
s.ae(s,new A.jf(l,m))}},
ad(){var s=t.F.a(this.c)
this.c=null
return this.au(s)},
au(a){var s,r,q
for(s=a,r=null;s!=null;r=s,s=q){q=s.a
s.a=r}return r},
bF(a){var s,r=this
r.$ti.c.a(a)
s=r.ad()
r.a=8
r.c=a
A.bR(r,s)},
cK(a){var s=this.ad()
this.ao(a)
A.bR(this,s)},
aT(a){var s=this.ad()
this.di(a)
A.bR(this,s)},
bz(a){var s=this.$ti
s.h("1/").a(a)
if(s.h("b3<1>").b(a)){this.bC(a)
return}this.cI(a)},
cI(a){var s,r=this
r.$ti.c.a(a)
r.a^=2
s=r.b
s.ae(s,new A.jd(r,a))},
bC(a){A.kt(this.$ti.h("b3<1>").a(a),this,!1)
return},
aP(a){var s
this.a^=2
s=this.b
s.ae(s,new A.jc(this,a))},
$ib3:1}
A.jb.prototype={
$0(){A.bR(this.a,this.b)},
$S:0}
A.jf.prototype={
$0(){A.bR(this.b,this.a.a)},
$S:0}
A.je.prototype={
$0(){A.kt(this.a.a,this.b,!0)},
$S:0}
A.jd.prototype={
$0(){this.a.bF(this.b)},
$S:0}
A.jc.prototype={
$0(){this.a.aT(this.b)},
$S:0}
A.ji.prototype={
$0(){var s,r,q,p,o,n,m,l,k=this,j=null
try{q=k.a.a
p=q.b.b
j=p.b5(p,t.fO.a(q.d),t.z)}catch(o){s=A.bg(o)
r=A.bC(o)
if(k.c&&t.n.a(k.b.a.c).a===s){q=k.a
q.c=t.n.a(k.b.a.c)}else{q=s
p=r
if(p==null)p=A.hn(q)
n=k.a
n.c=new A.aT(q,p)
q=n}q.b=!0
return}if(j instanceof A.a5&&(j.a&24)!==0){if((j.a&16)!==0){q=k.a
q.c=t.n.a(j.c)
q.b=!0}return}if(j instanceof A.a5){m=k.b.a
l=new A.a5(m.b,m.$ti)
j.cn(new A.jj(l,m),new A.jk(l),t.H)
q=k.a
q.c=l
q.b=!1}},
$S:0}
A.jj.prototype={
$1(a){this.a.cK(this.b)},
$S:10}
A.jk.prototype={
$2(a,b){A.aq(a)
t.j.a(b)
this.a.aT(new A.aT(a,b))},
$S:18}
A.jh.prototype={
$0(){var s,r,q,p,o,n,m,l,k
try{q=this.a
p=q.a
o=p.$ti
n=o.c
m=n.a(this.b)
l=p.b.b
q.c=l.av(l,o.h("2/(1)").a(p.d),m,o.h("2/"),n)}catch(k){s=A.bg(k)
r=A.bC(k)
q=s
p=r
if(p==null)p=A.hn(q)
o=this.a
o.c=new A.aT(q,p)
o.b=!0}},
$S:0}
A.jg.prototype={
$0(){var s,r,q,p,o,n,m,l=this
try{s=t.n.a(l.a.a.c)
p=l.b
if(p.a.dT(s)&&p.a.e!=null){p.c=p.a.dP(s)
p.b=!1}}catch(o){r=A.bg(o)
q=A.bC(o)
p=t.n.a(l.a.a.c)
if(p.a===r){n=l.b
n.c=p
p=n}else{p=r
n=q
if(n==null)n=A.hn(p)
m=l.b
m.c=new A.aT(p,n)
p=m}p.b=!0}},
$S:0}
A.fl.prototype={}
A.eW.prototype={
gk(a){var s,r,q=this,p={},o=new A.a5($.Z,t.fJ)
p.a=0
s=q.$ti
r=s.h("~(1)?").a(new A.iN(p,q))
t.g5.a(new A.iO(p,o))
A.ks(q.a,q.b,r,!1,s.c)
return o}}
A.iN.prototype={
$1(a){this.b.$ti.c.a(a);++this.a.a},
$S(){return this.b.$ti.h("~(1)")}}
A.iO.prototype={
$0(){var s=this.b,r=s.$ti,q=r.h("1/").a(this.a.a),p=s.ad()
r.c.a(q)
s.a=8
s.c=q
A.bR(s,p)},
$S:0}
A.fX.prototype={}
A.j_.prototype={
dX(a){var s,r,q,p,o=this
t.M.a(a)
try{q=o.b5(o,a,t.H)
return q}catch(p){s=A.bg(p)
r=A.bC(p)
o.aq(o,s,r)}},
dY(a,b,c){var s,r,q,p,o=this
c.h("~(0)").a(a)
c.a(b)
try{q=o.av(o,a,b,t.H,c)
return q}catch(p){s=A.bg(p)
r=A.bC(p)
o.aq(o,s,r)}},
c2(a,b){return new A.j1(this,this.b3(this,b.h("0()").a(a),b),b)},
dt(a){return new A.j0(this,this.b3(this,t.M.a(a),t.H))},
du(a,b){return new A.j2(this,this.b4(this,b.h("~(0)").a(a),t.H,b),b)},
aq(a,b,c){var s,r,q,p,o,n,m,l
t.j.a(c)
s=null
if(s==null){A.oh(b,c)
return}r=s.gbq()
q=r.ge6()
p=$.Z
try{$.Z=q
s.dO(r,r.gb1(),a,b,c)
$.Z=p}catch(m){o=A.bg(m)
n=A.bC(m)
$.Z=p
l=b===o?c:n
q.aq(r,o,l)}},
b5(a,b,c){var s,r,q
c.h("0()").a(b)
r=$.Z
if(r===a)return b.$0()
s=r
$.Z=a
try{r=b.$0()
return r}finally{$.Z=s}q=null.gbq()
return null.e9(q,q.gb1(),a,b)},
av(a,b,c,d,e){var s,r,q
d.h("@<0>").A(e).h("1(2)").a(b)
e.a(c)
r=$.Z
if(r===a)return b.$1(c)
s=r
$.Z=a
try{r=b.$1(c)
return r}finally{$.Z=s}q=null.gbq()
return null.dO(q,q.gb1(),a,b,c)},
df(a,b,c,d,e,f,g){var s,r,q
e.h("@<0>").A(f).A(g).h("1(2,3)").a(b)
f.a(c)
g.a(d)
r=$.Z
if(r===a)return b.$2(c,d)
s=r
$.Z=a
try{r=b.$2(c,d)
return r}finally{$.Z=s}q=null.gbq()
return null.ea(q,q.gb1(),a,b,c,d)},
b3(a,b,c){c.h("0()").a(b)
return b},
b4(a,b,c,d){c.h("@<0>").A(d).h("1(2)").a(b)
return b},
bR(a,b,c,d,e){c.h("@<0>").A(d).A(e).h("1(2,3)").a(b)
return b},
cT(a,b,c){return null},
ae(a,b){A.kB(a,t.M.a(b))
return},
bG(a,b,c){t.M.a(c)
return A.lh(b,B.r!==a?a.c2(c,t.H):c)}}
A.j1.prototype={
$0(){var s=this.a
return s.b5(s,this.b,this.c)},
$S(){return this.c.h("0()")}}
A.j0.prototype={
$0(){return this.a.dX(this.b)},
$S:0}
A.j2.prototype={
$1(a){var s=this.c
return this.a.dY(this.b,s.a(a),s)},
$S(){return this.c.h("~(0)")}}
A.jE.prototype={
$0(){A.mL(this.a,this.b)},
$S:0}
A.bT.prototype={
gv(a){var s=this,r=new A.da(s,s.r,s.$ti.h("da<1>"))
r.c=s.e
return r},
gk(a){return this.a},
G(a,b){var s,r
if(b!=="__proto__"){s=this.b
if(s==null)return!1
return t.e.a(s[b])!=null}else{r=this.cN(b)
return r}},
cN(a){var s=this.d
if(s==null)return!1
return this.aX(s[B.e.gE(a)&1073741823],a)>=0},
B(a,b){var s,r,q=this
q.$ti.c.a(b)
if(typeof b=="string"&&b!=="__proto__"){s=q.b
return q.bD(s==null?q.b=A.ku():s,b)}else if(typeof b=="number"&&(b&1073741823)===b){r=q.c
return q.bD(r==null?q.c=A.ku():r,b)}else return q.cA(0,b)},
cA(a,b){var s,r,q,p=this
p.$ti.c.a(b)
s=p.d
if(s==null)s=p.d=A.ku()
r=J.b9(b)&1073741823
q=s[r]
if(q==null)s[r]=[p.aR(b)]
else{if(p.aX(q,b)>=0)return!1
q.push(p.aR(b))}return!0},
R(a,b){var s=this.da(0,b)
return s},
da(a,b){var s,r,q,p,o=this.d
if(o==null)return!1
s=J.b9(b)&1073741823
r=o[s]
q=this.aX(r,b)
if(q<0)return!1
p=r.splice(q,1)[0]
if(0===r.length)delete o[s]
this.cJ(p)
return!0},
bD(a,b){this.$ti.c.a(b)
if(t.e.a(a[b])!=null)return!1
a[b]=this.aR(b)
return!0},
bE(){this.r=this.r+1&1073741823},
aR(a){var s,r=this,q=new A.fH(r.$ti.c.a(a))
if(r.e==null)r.e=r.f=q
else{s=r.f
s.toString
q.c=s
r.f=s.b=q}++r.a
r.bE()
return q},
cJ(a){var s=this,r=a.c,q=a.b
if(r==null)s.e=q
else r.b=q
if(q==null)s.f=r
else q.c=r;--s.a
s.bE()},
aX(a,b){var s,r
if(a==null)return-1
s=a.length
for(r=0;r<s;++r)if(J.a4(a[r].a,b))return r
return-1},
$il5:1}
A.fH.prototype={}
A.da.prototype={
gt(a){var s=this.d
return s==null?this.$ti.c.a(s):s},
n(){var s=this,r=s.c,q=s.a
if(s.b!==q.r)throw A.o(A.aA(q))
else if(r==null){s.d=null
return!1}else{s.d=s.$ti.h("1?").a(r.a)
s.c=r.b
return!0}},
$ia3:1}
A.n.prototype={
gv(a){return new A.bl(a,this.gk(a),A.aR(a).h("bl<n.E>"))},
C(a,b){return this.j(a,b)},
gcf(a){return this.gk(a)!==0},
aC(a,b){var s,r
A.aR(a).h("a0(n.E)").a(b)
s=this.gk(a)
for(r=0;r<s;++r){if(b.$1(this.j(a,r)))return!0
if(s!==this.gk(a))throw A.o(A.aA(a))}return!1},
a6(a,b,c){var s=A.aR(a)
return new A.a_(a,s.A(c).h("1(n.E)").a(b),s.h("@<n.E>").A(c).h("a_<1,2>"))},
i(a){return A.kg(a,"[","]")},
$iq:1,
$ih:1,
$iu:1}
A.K.prototype={
H(a,b){var s,r,q,p=A.aR(a)
p.h("~(K.K,K.V)").a(b)
for(s=J.bE(this.gL(a)),p=p.h("K.V");s.n();){r=s.gt(s)
q=this.j(a,r)
b.$2(r,q==null?p.a(q):q)}},
gO(a){return J.kT(this.gL(a),new A.i9(a),A.aR(a).h("P<K.K,K.V>"))},
cg(a,b,c,d){var s,r,q,p,o,n=A.aR(a)
n.A(c).A(d).h("P<1,2>(K.K,K.V)").a(b)
s=A.ad(c,d)
for(r=J.bE(this.gL(a)),n=n.h("K.V");r.n();){q=r.gt(r)
p=this.j(a,q)
o=b.$2(q,p==null?n.a(p):p)
s.l(0,o.a,o.b)}return s},
u(a,b){return J.mv(this.gL(a),b)},
gk(a){return J.dy(this.gL(a))},
gP(a){return J.my(this.gL(a))},
i(a){return A.kl(a)},
$ia1:1}
A.i9.prototype={
$1(a){var s=this.a,r=A.aR(s)
r.h("K.K").a(a)
s=J.b8(s,a)
if(s==null)s=r.h("K.V").a(s)
return new A.P(a,s,r.h("P<K.K,K.V>"))},
$S(){return A.aR(this.a).h("P<K.K,K.V>(K.K)")}}
A.ia.prototype={
$2(a,b){var s,r=this.a
if(!r.a)this.b.a+=", "
r.a=!1
r=this.b
s=A.G(a)
r.a=(r.a+=s)+": "
s=A.G(b)
r.a+=s},
$S:14}
A.bx.prototype={
a6(a,b,c){var s=A.L(this)
return new A.bG(this,s.A(c).h("1(2)").a(b),s.h("@<1>").A(c).h("bG<1,2>"))},
i(a){return A.kg(this,"{","}")},
$iq:1,
$ih:1,
$icX:1}
A.dh.prototype={}
A.fD.prototype={
j(a,b){var s,r=this.b
if(r==null)return this.c.j(0,b)
else if(typeof b!="string")return null
else{s=r[b]
return typeof s=="undefined"?this.d7(b):s}},
gk(a){return this.b==null?this.c.a:this.aa().length},
gP(a){return this.gk(0)===0},
gL(a){var s
if(this.b==null){s=this.c
return new A.bM(s,A.L(s).h("bM<1>"))}return new A.fE(this)},
l(a,b,c){var s,r,q=this
if(q.b==null)q.c.l(0,b,c)
else if(q.u(0,b)){s=q.b
s[b]=c
r=q.a
if(r==null?s!=null:r!==s)r[b]=null}else q.c_().l(0,b,c)},
u(a,b){if(this.b==null)return this.c.u(0,b)
return Object.prototype.hasOwnProperty.call(this.a,b)},
R(a,b){if(this.b!=null&&!this.u(0,b))return null
return this.c_().R(0,b)},
H(a,b){var s,r,q,p,o=this
t.u.a(b)
if(o.b==null)return o.c.H(0,b)
s=o.aa()
for(r=0;r<s.length;++r){q=s[r]
p=o.b[q]
if(typeof p=="undefined"){p=A.jz(o.a[q])
o.b[q]=p}b.$2(q,p)
if(s!==o.c)throw A.o(A.aA(o))}},
aa(){var s=t.bM.a(this.c)
if(s==null)s=this.c=A.f(Object.keys(this.a),t.s)
return s},
c_(){var s,r,q,p,o,n=this
if(n.b==null)return n.c
s=A.ad(t.N,t.z)
r=n.aa()
for(q=0;p=r.length,q<p;++q){o=r[q]
s.l(0,o,n.j(0,o))}if(p===0)B.a.B(r,"")
else B.a.dw(r)
n.a=n.b=null
return n.c=s},
d7(a){var s
if(!Object.prototype.hasOwnProperty.call(this.a,a))return null
s=A.jz(this.a[a])
return this.b[a]=s}}
A.fE.prototype={
gk(a){return this.a.gk(0)},
C(a,b){var s=this.a
if(s.b==null)s=s.gL(0).C(0,b)
else{s=s.aa()
if(!(b>=0&&b<s.length))return A.C(s,b)
s=s[b]}return s},
gv(a){var s=this.a
if(s.b==null){s=s.gL(0)
s=s.gv(s)}else{s=s.aa()
s=new J.bF(s,s.length,A.af(s).h("bF<1>"))}return s},
G(a,b){return this.a.u(0,b)}}
A.dM.prototype={}
A.dQ.prototype={}
A.cH.prototype={
i(a){var s=A.dY(this.a)
return(this.b!=null?"Converting object to an encodable object failed:":"Converting object did not return an encodable object:")+" "+s}}
A.ej.prototype={
i(a){return"Cyclic error in JSON stringify"}}
A.i3.prototype={
bd(a,b,c){var s=A.oe(b,this.gdz().a)
return s},
dA(a,b){var s=A.nk(a,this.gdB().b,null)
return s},
gdB(){return B.f9},
gdz(){return B.f8}}
A.i5.prototype={}
A.i4.prototype={}
A.jo.prototype={
cq(a){var s,r,q,p,o,n,m=a.length
for(s=this.c,r=0,q=0;q<m;++q){p=a.charCodeAt(q)
if(p>92){if(p>=55296){o=p&64512
if(o===55296){n=q+1
n=!(n<m&&(a.charCodeAt(n)&64512)===56320)}else n=!1
if(!n)if(o===56320){o=q-1
o=!(o>=0&&(a.charCodeAt(o)&64512)===55296)}else o=!1
else o=!0
if(o){if(q>r)s.a+=B.e.V(a,r,q)
r=q+1
o=A.an(92)
s.a+=o
o=A.an(117)
s.a+=o
o=A.an(100)
s.a+=o
o=p>>>8&15
o=A.an(o<10?48+o:87+o)
s.a+=o
o=p>>>4&15
o=A.an(o<10?48+o:87+o)
s.a+=o
o=p&15
o=A.an(o<10?48+o:87+o)
s.a+=o}}continue}if(p<32){if(q>r)s.a+=B.e.V(a,r,q)
r=q+1
o=A.an(92)
s.a+=o
switch(p){case 8:o=A.an(98)
s.a+=o
break
case 9:o=A.an(116)
s.a+=o
break
case 10:o=A.an(110)
s.a+=o
break
case 12:o=A.an(102)
s.a+=o
break
case 13:o=A.an(114)
s.a+=o
break
default:o=A.an(117)
s.a+=o
o=A.an(48)
s.a=(s.a+=o)+o
o=p>>>4&15
o=A.an(o<10?48+o:87+o)
s.a+=o
o=p&15
o=A.an(o<10?48+o:87+o)
s.a+=o
break}}else if(p===34||p===92){if(q>r)s.a+=B.e.V(a,r,q)
r=q+1
o=A.an(92)
s.a+=o
o=A.an(p)
s.a+=o}}if(r===0)s.a+=a
else if(r<m)s.a+=B.e.V(a,r,m)},
aQ(a){var s,r,q,p
for(s=this.a,r=s.length,q=0;q<r;++q){p=s[q]
if(a==null?p==null:a===p)throw A.o(new A.ej(a,null))}B.a.B(s,a)},
aN(a){var s,r,q,p,o=this
if(o.cp(a))return
o.aQ(a)
try{s=o.b.$1(a)
if(!o.cp(s)){q=A.l3(a,null,o.gbO())
throw A.o(q)}q=o.a
if(0>=q.length)return A.C(q,-1)
q.pop()}catch(p){r=A.bg(p)
q=A.l3(a,r,o.gbO())
throw A.o(q)}},
cp(a){var s,r,q=this
if(typeof a=="number"){if(!isFinite(a))return!1
q.c.a+=B.T.i(a)
return!0}else if(a===!0){q.c.a+="true"
return!0}else if(a===!1){q.c.a+="false"
return!0}else if(a==null){q.c.a+="null"
return!0}else if(typeof a=="string"){s=q.c
s.a+='"'
q.cq(a)
s.a+='"'
return!0}else if(t.c.b(a)){q.aQ(a)
q.e3(a)
s=q.a
if(0>=s.length)return A.C(s,-1)
s.pop()
return!0}else if(t.I.b(a)){q.aQ(a)
r=q.e4(a)
s=q.a
if(0>=s.length)return A.C(s,-1)
s.pop()
return r}else return!1},
e3(a){var s,r,q=this.c
q.a+="["
s=J.bf(a)
if(s.gcf(a)){this.aN(s.j(a,0))
for(r=1;r<s.gk(a);++r){q.a+=","
this.aN(s.j(a,r))}}q.a+="]"},
e4(a){var s,r,q,p,o,n=this,m={},l=J.bf(a)
if(l.gP(a)){n.c.a+="{}"
return!0}s=l.gk(a)*2
r=A.l6(s,null,!1,t.X)
q=m.a=0
m.b=!0
l.H(a,new A.jp(m,r))
if(!m.b)return!1
l=n.c
l.a+="{"
for(p='"';q<s;q+=2,p=',"'){l.a+=p
n.cq(A.F(r[q]))
l.a+='":'
o=q+1
if(!(o<s))return A.C(r,o)
n.aN(r[o])}l.a+="}"
return!0}}
A.jp.prototype={
$2(a,b){var s,r
if(typeof a!="string")this.a.b=!1
s=this.b
r=this.a
B.a.l(s,r.a++,a)
B.a.l(s,r.a++,b)},
$S:14}
A.jn.prototype={
gbO(){var s=this.c.a
return s.charCodeAt(0)==0?s:s}}
A.cz.prototype={
D(a,b){if(b==null)return!1
return b instanceof A.cz&&this.a===b.a},
gE(a){return B.w.gE(this.a)},
i(a){var s,r,q,p=this.a,o=p%36e8,n=B.w.bW(o,6e7)
o%=6e7
s=n<10?"0":""
r=B.w.bW(o,1e6)
q=r<10?"0":""
return""+(p/36e8|0)+":"+s+n+":"+q+r+"."+B.e.ck(B.w.i(o%1e6),6,"0")}}
A.j7.prototype={
i(a){return this.S()}}
A.X.prototype={
ga8(){return A.n_(this)}}
A.dF.prototype={
i(a){var s=this.a
if(s!=null)return"Assertion failed: "+A.dY(s)
return"Assertion failed"}}
A.bn.prototype={}
A.bh.prototype={
gaW(){return"Invalid argument"+(!this.a?"(s)":"")},
gaV(){return""},
i(a){var s=this,r=s.c,q=r==null?"":" ("+r+")",p=s.d,o=p==null?"":": "+A.G(p),n=s.gaW()+q+o
if(!s.a)return n
return n+s.gaV()+": "+A.dY(s.gbm())},
gbm(){return this.b}}
A.cU.prototype={
gbm(){return A.ly(this.b)},
gaW(){return"RangeError"},
gaV(){var s,r=this.e,q=this.f
if(r==null)s=q!=null?": Not less than or equal to "+A.G(q):""
else if(q==null)s=": Not greater than or equal to "+A.G(r)
else if(q>r)s=": Not in inclusive range "+A.G(r)+".."+A.G(q)
else s=q<r?": Valid value range is empty":": Only valid value is "+A.G(r)
return s}}
A.ee.prototype={
gbm(){return A.W(this.b)},
gaW(){return"RangeError"},
gaV(){if(A.W(this.b)<0)return": index must not be negative"
var s=this.f
if(s===0)return": no indices are valid"
return": index should be less than "+s},
gk(a){return this.f}}
A.d1.prototype={
i(a){return"Unsupported operation: "+this.a}}
A.fc.prototype={
i(a){return"UnimplementedError: "+this.a}}
A.bP.prototype={
i(a){return"Bad state: "+this.a}}
A.dP.prototype={
i(a){var s=this.a
if(s==null)return"Concurrent modification during iteration."
return"Concurrent modification during iteration: "+A.dY(s)+"."}}
A.eF.prototype={
i(a){return"Out of Memory"},
ga8(){return null},
$iX:1}
A.cZ.prototype={
i(a){return"Stack Overflow"},
ga8(){return null},
$iX:1}
A.ja.prototype={
i(a){return"Exception: "+this.a}}
A.hM.prototype={
i(a){var s=this.a,r=""!==s?"FormatException: "+s:"FormatException",q=this.b
if(typeof q=="string"){if(q.length>78)q=B.e.V(q,0,75)+"..."
return r+"\n"+q}else return r}}
A.h.prototype={
a6(a,b,c){var s=A.L(this)
return A.ib(this,s.A(c).h("1(h.E)").a(b),s.h("h.E"),c)},
bo(a,b){var s=A.L(this)
return new A.au(this,s.h("a0(h.E)").a(b),s.h("au<h.E>"))},
F(a,b){var s,r,q=this.gv(this)
if(!q.n())return""
s=J.R(q.gt(q))
if(!q.n())return s
if(b.length===0){r=s
do r+=J.R(q.gt(q))
while(q.n())}else{r=s
do r=r+b+J.R(q.gt(q))
while(q.n())}return r.charCodeAt(0)==0?r:r},
co(a,b){var s=A.cM(this,A.L(this).h("h.E"))
s.$flags=1
return s},
gk(a){var s,r=this.gv(this)
for(s=0;r.n();)++s
return s},
C(a,b){var s,r
A.n2(b,"index")
s=this.gv(this)
for(r=b;s.n();){if(r===0)return s.gt(s);--r}throw A.o(A.a9(b,b-r,this,"index"))},
i(a){return A.mS(this,"(",")")}}
A.P.prototype={
i(a){return"MapEntry("+A.G(this.a)+": "+A.G(this.b)+")"}}
A.am.prototype={
gE(a){return A.D.prototype.gE.call(this,0)},
i(a){return"null"}}
A.D.prototype={$iD:1,
D(a,b){return this===b},
gE(a){return A.eK(this)},
i(a){return"Instance of '"+A.eL(this)+"'"},
gJ(a){return A.cm(this)},
toString(){return this.i(this)}}
A.h1.prototype={
i(a){return""},
$iby:1}
A.cd.prototype={
gk(a){return this.a.length},
i(a){var s=this.a
return s.charCodeAt(0)==0?s:s},
$in8:1}
A.dZ.prototype={
i(a){return"Expando:null"}}
A.w.prototype={}
A.dz.prototype={
gk(a){return a.length}}
A.dA.prototype={
i(a){var s=String(a)
s.toString
return s}}
A.dC.prototype={
i(a){var s=String(a)
s.toString
return s}}
A.cq.prototype={}
A.bd.prototype={
gk(a){return a.length}}
A.dR.prototype={
gk(a){return a.length}}
A.T.prototype={$iT:1}
A.c2.prototype={
gk(a){var s=a.length
s.toString
return s}}
A.hv.prototype={}
A.av.prototype={}
A.b2.prototype={}
A.dS.prototype={
gk(a){return a.length}}
A.dT.prototype={
gk(a){return a.length}}
A.dU.prototype={
gk(a){return a.length}}
A.dV.prototype={
i(a){var s=String(a)
s.toString
return s}}
A.cx.prototype={
gk(a){var s=a.length
s.toString
return s},
j(a,b){var s=a.length,r=b>>>0!==b||b>=s
r.toString
if(r)throw A.o(A.a9(b,s,a,null))
s=a[b]
s.toString
return s},
C(a,b){if(!(b>=0&&b<a.length))return A.C(a,b)
return a[b]},
$iq:1,
$iH:1,
$ih:1,
$iu:1}
A.cy.prototype={
i(a){var s,r=a.left
r.toString
s=a.top
s.toString
return"Rectangle ("+A.G(r)+", "+A.G(s)+") "+A.G(this.ga7(a))+" x "+A.G(this.ga5(a))},
D(a,b){var s,r,q
if(b==null)return!1
s=!1
if(t.B.b(b)){r=a.left
r.toString
q=b.left
q.toString
if(r===q){r=a.top
r.toString
q=b.top
q.toString
if(r===q){s=J.dv(b)
s=this.ga7(a)===s.ga7(b)&&this.ga5(a)===s.ga5(b)}}}return s},
gE(a){var s,r=a.left
r.toString
s=a.top
s.toString
return A.iB(r,s,this.ga7(a),this.ga5(a))},
gbH(a){return a.height},
ga5(a){var s=this.gbH(a)
s.toString
return s},
gc0(a){return a.width},
ga7(a){var s=this.gc0(a)
s.toString
return s},
$ibe:1}
A.dW.prototype={
gk(a){var s=a.length
s.toString
return s},
j(a,b){var s=a.length,r=b>>>0!==b||b>=s
r.toString
if(r)throw A.o(A.a9(b,s,a,null))
s=a[b]
s.toString
return s},
C(a,b){if(!(b>=0&&b<a.length))return A.C(a,b)
return a[b]},
$iq:1,
$iH:1,
$ih:1,
$iu:1}
A.dX.prototype={
gk(a){var s=a.length
s.toString
return s}}
A.v.prototype={
i(a){var s=a.localName
s.toString
return s}}
A.j.prototype={}
A.aB.prototype={$iaB:1}
A.e_.prototype={
gk(a){var s=a.length
s.toString
return s},
j(a,b){var s=a.length,r=b>>>0!==b||b>=s
r.toString
if(r)throw A.o(A.a9(b,s,a,null))
s=a[b]
s.toString
return s},
C(a,b){if(!(b>=0&&b<a.length))return A.C(a,b)
return a[b]},
$iq:1,
$iH:1,
$ih:1,
$iu:1}
A.e0.prototype={
gk(a){return a.length}}
A.e7.prototype={
gk(a){return a.length}}
A.aD.prototype={$iaD:1}
A.eb.prototype={
gk(a){var s=a.length
s.toString
return s}}
A.bK.prototype={
gk(a){var s=a.length
s.toString
return s},
j(a,b){var s=a.length,r=b>>>0!==b||b>=s
r.toString
if(r)throw A.o(A.a9(b,s,a,null))
s=a[b]
s.toString
return s},
C(a,b){if(!(b>=0&&b<a.length))return A.C(a,b)
return a[b]},
$iq:1,
$iH:1,
$ih:1,
$iu:1}
A.eo.prototype={
i(a){var s=String(a)
s.toString
return s}}
A.ep.prototype={
gk(a){return a.length}}
A.eq.prototype={
u(a,b){return A.b_(a.get(b))!=null},
j(a,b){return A.b_(a.get(A.F(b)))},
H(a,b){var s,r,q
t.u.a(b)
s=a.entries()
for(;;){r=s.next()
q=r.done
q.toString
if(q)return
q=r.value[0]
q.toString
b.$2(q,A.b_(r.value[1]))}},
gL(a){var s=A.f([],t.s)
this.H(a,new A.ic(s))
return s},
gk(a){var s=a.size
s.toString
return s},
gP(a){var s=a.size
s.toString
return s===0},
l(a,b,c){throw A.o(A.aO("Not supported"))},
R(a,b){throw A.o(A.aO("Not supported"))},
$ia1:1}
A.ic.prototype={
$2(a,b){return B.a.B(this.a,a)},
$S:4}
A.er.prototype={
u(a,b){return A.b_(a.get(b))!=null},
j(a,b){return A.b_(a.get(A.F(b)))},
H(a,b){var s,r,q
t.u.a(b)
s=a.entries()
for(;;){r=s.next()
q=r.done
q.toString
if(q)return
q=r.value[0]
q.toString
b.$2(q,A.b_(r.value[1]))}},
gL(a){var s=A.f([],t.s)
this.H(a,new A.id(s))
return s},
gk(a){var s=a.size
s.toString
return s},
gP(a){var s=a.size
s.toString
return s===0},
l(a,b,c){throw A.o(A.aO("Not supported"))},
R(a,b){throw A.o(A.aO("Not supported"))},
$ia1:1}
A.id.prototype={
$2(a,b){return B.a.B(this.a,a)},
$S:4}
A.aG.prototype={$iaG:1}
A.es.prototype={
gk(a){var s=a.length
s.toString
return s},
j(a,b){var s=a.length,r=b>>>0!==b||b>=s
r.toString
if(r)throw A.o(A.a9(b,s,a,null))
s=a[b]
s.toString
return s},
C(a,b){if(!(b>=0&&b<a.length))return A.C(a,b)
return a[b]},
$iq:1,
$iH:1,
$ih:1,
$iu:1}
A.I.prototype={
i(a){var s=a.nodeValue
return s==null?this.cv(a):s},
$iI:1}
A.cS.prototype={
gk(a){var s=a.length
s.toString
return s},
j(a,b){var s=a.length,r=b>>>0!==b||b>=s
r.toString
if(r)throw A.o(A.a9(b,s,a,null))
s=a[b]
s.toString
return s},
C(a,b){if(!(b>=0&&b<a.length))return A.C(a,b)
return a[b]},
$iq:1,
$iH:1,
$ih:1,
$iu:1}
A.aH.prototype={
gk(a){return a.length},
$iaH:1}
A.eI.prototype={
gk(a){var s=a.length
s.toString
return s},
j(a,b){var s=a.length,r=b>>>0!==b||b>=s
r.toString
if(r)throw A.o(A.a9(b,s,a,null))
s=a[b]
s.toString
return s},
C(a,b){if(!(b>=0&&b<a.length))return A.C(a,b)
return a[b]},
$iq:1,
$iH:1,
$ih:1,
$iu:1}
A.eO.prototype={
u(a,b){return A.b_(a.get(b))!=null},
j(a,b){return A.b_(a.get(A.F(b)))},
H(a,b){var s,r,q
t.u.a(b)
s=a.entries()
for(;;){r=s.next()
q=r.done
q.toString
if(q)return
q=r.value[0]
q.toString
b.$2(q,A.b_(r.value[1]))}},
gL(a){var s=A.f([],t.s)
this.H(a,new A.iF(s))
return s},
gk(a){var s=a.size
s.toString
return s},
gP(a){var s=a.size
s.toString
return s===0},
l(a,b,c){throw A.o(A.aO("Not supported"))},
R(a,b){throw A.o(A.aO("Not supported"))},
$ia1:1}
A.iF.prototype={
$2(a,b){return B.a.B(this.a,a)},
$S:4}
A.eQ.prototype={
gk(a){return a.length}}
A.aI.prototype={$iaI:1}
A.eR.prototype={
gk(a){var s=a.length
s.toString
return s},
j(a,b){var s=a.length,r=b>>>0!==b||b>=s
r.toString
if(r)throw A.o(A.a9(b,s,a,null))
s=a[b]
s.toString
return s},
C(a,b){if(!(b>=0&&b<a.length))return A.C(a,b)
return a[b]},
$iq:1,
$iH:1,
$ih:1,
$iu:1}
A.aJ.prototype={$iaJ:1}
A.eS.prototype={
gk(a){var s=a.length
s.toString
return s},
j(a,b){var s=a.length,r=b>>>0!==b||b>=s
r.toString
if(r)throw A.o(A.a9(b,s,a,null))
s=a[b]
s.toString
return s},
C(a,b){if(!(b>=0&&b<a.length))return A.C(a,b)
return a[b]},
$iq:1,
$iH:1,
$ih:1,
$iu:1}
A.aK.prototype={
gk(a){return a.length},
$iaK:1}
A.eV.prototype={
u(a,b){return a.getItem(b)!=null},
j(a,b){return a.getItem(A.F(b))},
l(a,b,c){a.setItem(b,A.F(c))},
R(a,b){var s=a.getItem(b)
a.removeItem(b)
return s},
H(a,b){var s,r,q
t.eA.a(b)
for(s=0;;++s){r=a.key(s)
if(r==null)return
q=a.getItem(r)
q.toString
b.$2(r,q)}},
gL(a){var s=A.f([],t.s)
this.H(a,new A.iM(s))
return s},
gk(a){var s=a.length
s.toString
return s},
gP(a){return a.key(0)==null},
$ia1:1}
A.iM.prototype={
$2(a,b){return B.a.B(this.a,a)},
$S:17}
A.ax.prototype={$iax:1}
A.d_.prototype={
se2(a,b){a.value=b}}
A.aM.prototype={$iaM:1}
A.ay.prototype={$iay:1}
A.f2.prototype={
gk(a){var s=a.length
s.toString
return s},
j(a,b){var s=a.length,r=b>>>0!==b||b>=s
r.toString
if(r)throw A.o(A.a9(b,s,a,null))
s=a[b]
s.toString
return s},
C(a,b){if(!(b>=0&&b<a.length))return A.C(a,b)
return a[b]},
$iq:1,
$iH:1,
$ih:1,
$iu:1}
A.f3.prototype={
gk(a){var s=a.length
s.toString
return s},
j(a,b){var s=a.length,r=b>>>0!==b||b>=s
r.toString
if(r)throw A.o(A.a9(b,s,a,null))
s=a[b]
s.toString
return s},
C(a,b){if(!(b>=0&&b<a.length))return A.C(a,b)
return a[b]},
$iq:1,
$iH:1,
$ih:1,
$iu:1}
A.f7.prototype={
gk(a){var s=a.length
s.toString
return s}}
A.aN.prototype={$iaN:1}
A.f9.prototype={
gk(a){var s=a.length
s.toString
return s},
j(a,b){var s=a.length,r=b>>>0!==b||b>=s
r.toString
if(r)throw A.o(A.a9(b,s,a,null))
s=a[b]
s.toString
return s},
C(a,b){if(!(b>=0&&b<a.length))return A.C(a,b)
return a[b]},
$iq:1,
$iH:1,
$ih:1,
$iu:1}
A.fa.prototype={
gk(a){return a.length}}
A.fe.prototype={
i(a){var s=String(a)
s.toString
return s}}
A.ff.prototype={
gk(a){return a.length}}
A.fo.prototype={
gk(a){var s=a.length
s.toString
return s},
j(a,b){var s=a.length,r=b>>>0!==b||b>=s
r.toString
if(r)throw A.o(A.a9(b,s,a,null))
s=a[b]
s.toString
return s},
C(a,b){if(!(b>=0&&b<a.length))return A.C(a,b)
return a[b]},
$iq:1,
$iH:1,
$ih:1,
$iu:1}
A.d5.prototype={
i(a){var s,r,q,p=a.left
p.toString
s=a.top
s.toString
r=a.width
r.toString
q=a.height
q.toString
return"Rectangle ("+A.G(p)+", "+A.G(s)+") "+A.G(r)+" x "+A.G(q)},
D(a,b){var s,r,q
if(b==null)return!1
s=!1
if(t.B.b(b)){r=a.left
r.toString
q=b.left
q.toString
if(r===q){r=a.top
r.toString
q=b.top
q.toString
if(r===q){r=a.width
r.toString
q=J.dv(b)
if(r===q.ga7(b)){s=a.height
s.toString
q=s===q.ga5(b)
s=q}}}}return s},
gE(a){var s,r,q,p=a.left
p.toString
s=a.top
s.toString
r=a.width
r.toString
q=a.height
q.toString
return A.iB(p,s,r,q)},
gbH(a){return a.height},
ga5(a){var s=a.height
s.toString
return s},
gc0(a){return a.width},
ga7(a){var s=a.width
s.toString
return s}}
A.fy.prototype={
gk(a){var s=a.length
s.toString
return s},
j(a,b){var s=a.length,r=b>>>0!==b||b>=s
r.toString
if(r)throw A.o(A.a9(b,s,a,null))
return a[b]},
C(a,b){if(!(b>=0&&b<a.length))return A.C(a,b)
return a[b]},
$iq:1,
$iH:1,
$ih:1,
$iu:1}
A.dc.prototype={
gk(a){var s=a.length
s.toString
return s},
j(a,b){var s=a.length,r=b>>>0!==b||b>=s
r.toString
if(r)throw A.o(A.a9(b,s,a,null))
s=a[b]
s.toString
return s},
C(a,b){if(!(b>=0&&b<a.length))return A.C(a,b)
return a[b]},
$iq:1,
$iH:1,
$ih:1,
$iu:1}
A.fV.prototype={
gk(a){var s=a.length
s.toString
return s},
j(a,b){var s=a.length,r=b>>>0!==b||b>=s
r.toString
if(r)throw A.o(A.a9(b,s,a,null))
s=a[b]
s.toString
return s},
C(a,b){if(!(b>=0&&b<a.length))return A.C(a,b)
return a[b]},
$iq:1,
$iH:1,
$ih:1,
$iu:1}
A.h2.prototype={
gk(a){var s=a.length
s.toString
return s},
j(a,b){var s=a.length,r=b>>>0!==b||b>=s
r.toString
if(r)throw A.o(A.a9(b,s,a,null))
s=a[b]
s.toString
return s},
C(a,b){if(!(b>=0&&b<a.length))return A.C(a,b)
return a[b]},
$iq:1,
$iH:1,
$ih:1,
$iu:1}
A.A.prototype={
gv(a){return new A.cB(a,this.gk(a),A.aR(a).h("cB<A.E>"))}}
A.cB.prototype={
n(){var s=this,r=s.c+1,q=s.b
if(r<q){s.d=J.b8(s.a,r)
s.c=r
return!0}s.d=null
s.c=q
return!1},
gt(a){var s=this.d
return s==null?this.$ti.c.a(s):s},
$ia3:1}
A.fp.prototype={}
A.fq.prototype={}
A.fr.prototype={}
A.fs.prototype={}
A.ft.prototype={}
A.fv.prototype={}
A.fw.prototype={}
A.fB.prototype={}
A.fC.prototype={}
A.fI.prototype={}
A.fJ.prototype={}
A.fK.prototype={}
A.fL.prototype={}
A.fM.prototype={}
A.fN.prototype={}
A.fQ.prototype={}
A.fR.prototype={}
A.fS.prototype={}
A.di.prototype={}
A.dj.prototype={}
A.fT.prototype={}
A.fU.prototype={}
A.fW.prototype={}
A.h3.prototype={}
A.h4.prototype={}
A.dl.prototype={}
A.dm.prototype={}
A.h5.prototype={}
A.h6.prototype={}
A.h9.prototype={}
A.ha.prototype={}
A.hb.prototype={}
A.hc.prototype={}
A.hd.prototype={}
A.he.prototype={}
A.hf.prototype={}
A.hg.prototype={}
A.hh.prototype={}
A.hi.prototype={}
A.aU.prototype={$iaU:1}
A.el.prototype={
gk(a){var s=a.length
s.toString
return s},
j(a,b){var s=a.length
s.toString
s=b>>>0!==b||b>=s
s.toString
if(s)throw A.o(A.a9(b,this.gk(a),a,null))
s=a.getItem(b)
s.toString
return s},
C(a,b){return this.j(a,b)},
$iq:1,
$ih:1,
$iu:1}
A.aV.prototype={$iaV:1}
A.eD.prototype={
gk(a){var s=a.length
s.toString
return s},
j(a,b){var s=a.length
s.toString
s=b>>>0!==b||b>=s
s.toString
if(s)throw A.o(A.a9(b,this.gk(a),a,null))
s=a.getItem(b)
s.toString
return s},
C(a,b){return this.j(a,b)},
$iq:1,
$ih:1,
$iu:1}
A.eJ.prototype={
gk(a){return a.length}}
A.eX.prototype={
gk(a){var s=a.length
s.toString
return s},
j(a,b){var s=a.length
s.toString
s=b>>>0!==b||b>=s
s.toString
if(s)throw A.o(A.a9(b,this.gk(a),a,null))
s=a.getItem(b)
s.toString
return s},
C(a,b){return this.j(a,b)},
$iq:1,
$ih:1,
$iu:1}
A.aX.prototype={$iaX:1}
A.fb.prototype={
gk(a){var s=a.length
s.toString
return s},
j(a,b){var s=a.length
s.toString
s=b>>>0!==b||b>=s
s.toString
if(s)throw A.o(A.a9(b,this.gk(a),a,null))
s=a.getItem(b)
s.toString
return s},
C(a,b){return this.j(a,b)},
$iq:1,
$ih:1,
$iu:1}
A.fF.prototype={}
A.fG.prototype={}
A.fO.prototype={}
A.fP.prototype={}
A.h_.prototype={}
A.h0.prototype={}
A.h7.prototype={}
A.h8.prototype={}
A.dH.prototype={
gk(a){return a.length}}
A.dI.prototype={
u(a,b){return A.b_(a.get(b))!=null},
j(a,b){return A.b_(a.get(A.F(b)))},
H(a,b){var s,r,q
t.u.a(b)
s=a.entries()
for(;;){r=s.next()
q=r.done
q.toString
if(q)return
q=r.value[0]
q.toString
b.$2(q,A.b_(r.value[1]))}},
gL(a){var s=A.f([],t.s)
this.H(a,new A.ho(s))
return s},
gk(a){var s=a.size
s.toString
return s},
gP(a){var s=a.size
s.toString
return s===0},
l(a,b,c){throw A.o(A.aO("Not supported"))},
R(a,b){throw A.o(A.aO("Not supported"))},
$ia1:1}
A.ho.prototype={
$2(a,b){return B.a.B(this.a,a)},
$S:4}
A.dJ.prototype={
gk(a){return a.length}}
A.bq.prototype={}
A.eE.prototype={
gk(a){return a.length}}
A.fm.prototype={}
A.hp.prototype={
ge0(){var s=A.aZ(A.m(A.m(v.G.window).localStorage).getItem("auth.token"))
if(s==null||s.length===0)return null
return s}}
A.hz.prototype={
dh(){if(this.f)return
this.f=!0
A.k5(new A.hJ(this))},
d5(){var s,r,q,p,o,n,m,l,k,j=this,i=j.b
if(i==null)return
s=j.a
r=A.lk(s)
q=j.d
p=A.ad(t.N,t.k)
o=j.c
n=A.W(A.m(s.childNodes).length)>0?A.a6(A.m(s.childNodes).item(0)):null
if(o!=null&&n!=null&&j.r){j.b2(n,i,p,o,s,"0",q)
while(A.W(A.m(s.childNodes).length)>1){m=A.a6(A.m(s.childNodes).item(A.W(A.m(s.childNodes).length)-1))
if(m!=null)A.m(s.removeChild(m))
else break}}else{l=j.X(i,"0",q,p)
if(n!=null){A.m(s.replaceChild(l,n))
while(A.W(A.m(s.childNodes).length)>1){m=A.a6(A.m(s.childNodes).item(A.W(A.m(s.childNodes).length)-1))
if(m!=null)A.m(s.removeChild(m))
else break}}else A.m(s.appendChild(l))}j.c=i
j.bT(r,s)
for(s=new A.V(q,A.L(q).h("V<1,2>")).gv(0);s.n();){k=s.d
if(!p.u(0,k.a))j.aB(k.b)}j.d=p
j.r=!0},
X(a,b,c,d){var s=this,r=t.A
r.a(c)
r.a(d)
A:{if(a instanceof A.bt){r=A.m(A.m(v.G.document).createTextNode(a.a))
break A}if(a instanceof A.bI){r=s.cS(a.a,b,c,d)
break A}if(a instanceof A.al){r=s.cR(0,a.a,a.b,a.c,b,c,d)
break A}if(a instanceof A.a7){r=s.ap(a,b,c,d)
break A}if(a instanceof A.bH){r=s.ap(a.a,b,c,d)
break A}r=A.bZ(A.aO("Unsupported FlintNode type: "+A.cm(a).i(0)))}return r},
cS(a,b,c,d){var s,r,q
t.U.a(a)
s=t.A
s.a(c)
s.a(d)
r=A.m(A.m(v.G.document).createElement("flint-fragment"))
r.setAttribute("style","display: contents;")
for(s=b+".",q=0;q<a.length;++q)A.m(r.appendChild(this.X(a[q],s+q,c,d)))
return r},
cR(a,b,c,d,e,f,g){var s,r,q,p
t.G.a(c)
t.U.a(d)
s=t.A
s.a(f)
s.a(g)
r=this.cQ(b)
if(b==="select"){s=c.j(0,"value")
q=s==null?null:J.R(s)}else q=null
this.cG(r,c)
for(s=e+".",p=0;p<d.length;++p)A.m(r.appendChild(this.X(d[p],s+p,f,g)))
if(q!=null)r.value=q
return r},
cQ(a){if(B.jy.G(0,a))return A.m(A.m(v.G.document).createElementNS("http://www.w3.org/2000/svg",a))
return A.m(A.m(v.G.document).createElement(a))},
cL(a,b){return b},
ap(a,b,c,d){var s,r,q,p,o,n,m=this
t.dH.a(a)
s=t.A
s.a(c)
s.a(d)
r=m.cL(a,b)
q=c.j(0,r)
s=q!=null
if(s){p=q.a
if(p instanceof A.aa)if(a instanceof A.aa)if(A.cm(p)===A.cm(a))t.eh.a(q.a).ga_()}o=s&&A.cm(q.a)===A.cm(a)&&q.a.gaL()&&a.gaL()
n=o?q:new A.d4(a,A.m(A.m(v.G.document).createElement("flint-component")),A.ad(t.N,t.k))
if(s&&!o)m.aB(q)
d.l(0,r,n)
if(o)n.a.aM(a)
n.a.b8(new A.hD(m,n))
m.bS(n)
s=m.r&&o
p=n.a
if(s)p.aE()
else A.k5(p.gbe())
return n.b},
dg(a){if(a.e)return
a.e=!0
A.k5(new A.hI(this,a))},
bS(a){var s,r,q,p,o,n=this,m=a.d,l=A.ad(t.N,t.k),k=a.b,j=A.lk(k)
a.a.bg()
k.setAttribute("style","display: contents;")
s=n.bN(a.a.W())
r=a.c
q=A.W(A.m(k.childNodes).length)>0?A.a6(A.m(k.childNodes).item(0)):null
if(r!=null&&q!=null&&a.f){n.b2(q,s,l,r,k,"c",m)
while(A.W(A.m(k.childNodes).length)>1){p=A.a6(A.m(k.childNodes).item(A.W(A.m(k.childNodes).length)-1))
if(p!=null)A.m(k.removeChild(p))
else break}}else{k.textContent=""
A.m(k.appendChild(n.X(s,"c",m,l)))}a.c=s
n.bT(j,k)
for(k=new A.V(m,A.L(m).h("V<1,2>")).gv(0);k.n();){o=k.d
if(!l.u(0,o.a))n.aB(o.b)}a.sdv(l)
a.f=!0},
b2(a,b,c,d,e,f,g){var s,r,q,p,o,n,m=this,l=t.A
l.a(g)
l.a(c)
if(d instanceof A.bt&&b instanceof A.bt){l=b.a
if(d.a!==l)a.textContent=l
return a}if(d instanceof A.bI&&b instanceof A.bI){l=A.F(a.tagName)
if(l.toLowerCase()==="flint-fragment"){m.bQ(a,d.a,b.a,f,g,c)
return a}}if(d instanceof A.al&&b instanceof A.al){l=A.F(a.tagName)
s=b.a
if(l.toLowerCase()===s.toLowerCase()){l=b.b
m.d6(a,d.b,l)
m.bQ(a,d.c,b.c,f,g,c)
if(s==="select"){l=l.j(0,"value")
r=l==null?null:J.R(l)
if(r!=null&&A.F(a.value)!==r)a.value=r}return a}}q=m.ab(d)
p=m.ab(b)
if(q!=null&&p!=null){o=m.ap(p,f,g,c)
if(!J.a4(o,a))A.m(e.replaceChild(o,a))
return o}n=m.X(b,f,g,c)
A.m(e.replaceChild(n,a))
return n},
ab(a){if(a instanceof A.a7)return a
if(a instanceof A.bH)return a.a
return null},
bQ(a,b,c,d,e,f){var s,r,q,p,o,n,m,l=this,k=t.U
k.a(b)
k.a(c)
k=t.A
k.a(e)
k.a(f)
if(B.a.aC(b,new A.hF(l))||B.a.aC(c,new A.hG(l))){l.d8(a,b,c,d,e,f)
return}s=Math.min(b.length,c.length)
r=A.W(A.m(a.childNodes).length)
for(k=d+".",q=0;q<s;++q){p=k+q
if(q<r){o=A.a6(A.m(a.childNodes).item(q))
if(o!=null){if(!(q<b.length))return A.C(b,q)
n=b[q]
if(!(q<c.length))return A.C(c,q)
l.b2(o,c[q],f,n,a,p,e)}}else{if(!(q<c.length))return A.C(c,q)
A.m(a.appendChild(l.X(c[q],p,e,f)))}}n=c.length
q=b.length
if(n>q)for(;q<c.length;++q)A.m(a.appendChild(l.X(c[q],k+q,e,f)))
else if(q>n)while(A.W(A.m(a.childNodes).length)>c.length){m=A.a6(A.m(a.childNodes).item(A.W(A.m(a.childNodes).length)-1))
if(m!=null)A.m(a.removeChild(m))
else break}},
d8(a,b,c,d,e,f){var s,r,q,p,o,n,m,l,k=t.U
k.a(b)
k.a(c)
k=t.A
k.a(e)
k.a(f)
s=A.f([],t.eO)
for(k=d+".",r=0;r<c.length;++r){q=k+r
p=c[r]
o=this.ab(p)
if(o!=null)B.a.B(s,this.ap(o,q,e,f))
else B.a.B(s,this.X(p,q,e,f))}for(r=0;r<s.length;++r){n=s[r]
m=r<A.W(A.m(a.childNodes).length)?A.a6(A.m(a.childNodes).item(r)):null
if(!J.a4(m,n))if(m!=null)A.m(a.insertBefore(n,m))
else A.m(a.appendChild(n))}while(A.W(A.m(a.childNodes).length)>s.length){l=A.a6(A.m(a.childNodes).item(A.W(A.m(a.childNodes).length)-1))
if(l!=null)A.m(a.removeChild(l))
else break}},
d6(a,b,c){var s,r,q,p,o=t.G
o.a(b)
o.a(c)
for(o=b.gO(b),o=o.gv(o);o.n();){s=o.gt(o)
r=s.a
q=s.b
if(q==null||J.a4(q,!1))continue
if(!c.u(0,r)||c.j(0,r)==null||J.a4(c.j(0,r),!1))this.dd(a,r,q)}for(o=c.gO(c),o=o.gv(o);o.n();){s=o.gt(o)
r=s.a
p=s.b
if(p==null||J.a4(p,!1))continue
if(!J.a4(b.j(0,r),p))this.by(a,r,p)}},
dd(a,b,c){var s
if(b==="_flintStyleCss"||b==="_flintMediaController"||b==="_flintCanvasController"||b==="_flintThreeSceneController")return
if(b==="className"){a.className=""
return}if(b==="style"){a.removeAttribute("style")
return}if(B.e.N(b,"on")){s=$.k9()
A.ke(a)
s=s.a.get(a)
if(s!=null)J.mA(s,B.e.bu(b,2).toLowerCase())
return}if(b==="value"){a.value=""
a.value=""
a.value=""
return}if(b==="checked"){a.checked=!1
a.removeAttribute("checked")
return}a.removeAttribute(b)},
by(a,b,c){var s,r=this
if(b==="_flintStyleCss"){r.d9(J.R(c))
return}if(b==="_flintMediaController")return
if(b==="_flintCanvasController")return
if(b==="_flintThreeSceneController")return
if(b==="className"){a.className=J.R(c)
return}if(b==="style"){r.cH(a,c)
return}if(r.cE(a,b,c))return
if(r.cF(a,b,c))return
if(B.e.N(b,"on")&&t.Z.b(c)){r.d2(a,B.e.bu(b,2).toLowerCase(),c)
return}s=J.az(c)
if(s.D(c,!0)){a.setAttribute(b,"")
return}a.setAttribute(b,s.i(c))},
cG(a,b){t.G.a(b).H(0,new A.hA(this,a))},
bT(a,b){if(a==null)return
if(!a.cl(0,b))A.k5(new A.hH(a,b))},
aB(a){var s
for(s=a.d,s=new A.bN(s,s.r,s.e,A.L(s).h("bN<2>"));s.n();)this.aB(s.d)
a.a.bp()},
cE(a,b,c){var s,r
if(b==="value"){s=J.R(c)
if(A.F(a.value)!==s)a.value=s
return!0}if(b==="checked"){r=J.az(c)
a.checked=r.D(c,!0)
if(r.D(c,!0))a.setAttribute(b,"")
return!0}return!1},
cF(a,b,c){var s
if(b==="muted"){s=J.az(c)
a.muted=s.D(c,!0)
if(s.D(c,!0))a.setAttribute(b,"")
return!0}if(b==="controls"){s=J.az(c)
a.controls=s.D(c,!0)
if(s.D(c,!0))a.setAttribute(b,"")
return!0}if(b==="autoplay"){s=J.az(c)
a.autoplay=s.D(c,!0)
if(s.D(c,!0))a.setAttribute(b,"")
return!0}if(b==="loop"){s=J.az(c)
a.loop=s.D(c,!0)
if(s.D(c,!0))a.setAttribute(b,"")
return!0}if(b==="playsinline"){s=J.az(c)
a.playsInline=s.D(c,!0)
if(s.D(c,!0))a.setAttribute(b,"")
return!0}return!1},
d9(a){var s,r,q,p
if(B.e.M(a).length===0)return
s="flint-style-"+B.e.gE(a)
r=this.e
if(r.G(0,s))return
r.B(0,s)
r=v.G
q=A.a6(A.m(r.document).querySelector("head"))
if(q==null)return
p=A.m(A.m(r.document).createElement("style"))
p.setAttribute("data-flint-style-id",s)
p.textContent=a
A.m(q.appendChild(p))},
cH(a,b){var s,r
if(typeof b=="string"){a.setAttribute("style",b)
return}if(t.G.b(b)){s=J.kS(b).bo(0,new A.hB())
r=s.$ti
a.setAttribute("style",new A.ae(s,r.h("e(1)").a(new A.hC()),r.h("ae<1,e>")).F(0,"; "))}},
d2(a,b,c){var s,r,q,p=$.k9()
A.ke(a)
s=p.a
r=s.get(a)
if(r==null){r=A.ad(t.N,t.Z)
p.$ti.h("1?").a(r)
s.set(a,r)}p=J.dv(r)
q=p.u(r,b)
p.l(r,b,c)
if(!q)a.addEventListener(b,A.jC(new A.hE(a,b)))},
bN(a){var s
if(a instanceof A.N)return a
if(a instanceof A.a7)return new A.bH(a)
s=a==null?null:J.R(a)
return new A.bt(s==null?"":s)}}
A.hJ.prototype={
$0(){var s=this.a
s.f=!1
s.d5()},
$S:0}
A.hD.prototype={
$0(){return this.a.dg(this.b)},
$S:0}
A.hI.prototype={
$0(){var s=this.b
s.e=!1
this.a.bS(s)
if(s.f)s.a.aE()},
$S:0}
A.hF.prototype={
$1(a){this.a.ab(t.w.a(a))
return!1},
$S:13}
A.hG.prototype={
$1(a){this.a.ab(t.w.a(a))
return!1},
$S:13}
A.hA.prototype={
$2(a,b){A.F(a)
if(b==null||J.a4(b,!1))return
this.a.by(this.b,a,b)},
$S:16}
A.hH.prototype={
$0(){return this.a.cl(0,this.b)},
$S:0}
A.hB.prototype={
$1(a){return t.d.a(a).b!=null},
$S:6}
A.hC.prototype={
$1(a){t.d.a(a)
return a.a+": "+A.G(a.b)},
$S:5}
A.hE.prototype={
$1(a){var s,r,q
A.m(a)
s=$.k9()
r=this.a
A.ke(r)
r=s.a.get(r)
q=r==null?null:J.b8(r,this.b)
if(q!=null)if(t.M.b(q))q.$0()
else q.$1(a)},
$S:9}
A.d4.prototype={
sdv(a){this.d=t.A.a(a)}}
A.fh.prototype={
cl(a,b){var s,r,q=this,p=q.cW(b)
if(p==null)return!1
s=A.F(p.tagName).toLowerCase()
if(s==="input"){r=q.b
if(A.F(p.value)!==r)p.value=r
p.focus()
q.bU(p)
return!0}if(s==="textarea"){r=q.b
if(A.F(p.value)!==r)p.value=r
p.focus()
q.bU(p)
return!0}return!1},
cW(a){var s,r,q,p,o,n=this,m=n.cX(a)
if(m!=null)return m
s=n.c
if(s!=null){r=A.a6(A.m(v.G.document).getElementById(s))
if(r!=null&&A.hj(a.contains(r))&&n.bJ(r))return r}q=A.m(a.querySelectorAll(n.a))
for(s=t.m,p=0;p<A.W(q.length);++p){o=A.a6(q.item(p))
if(s.b(o)&&n.bJ(o))return o}return null},
cX(a){var s,r,q,p,o,n,m=null,l=this.f
if(l==null||l.length===0)return m
for(s=l.length,r=a,q=0;q<l.length;l.length===s||(0,A.dx)(l),++q,r=n){p=l[q]
o=A.m(r.childNodes)
if(p<0||p>=A.W(o.length))return m
n=A.a6(o.item(p))
if(n==null)return m}s=this.bK(r,!0)
if(s)return r
return m},
bK(a,b){var s,r,q,p=this,o=A.F(a.tagName).toLowerCase()
if(o!==p.a)return!1
if(o==="input"){s=p.e
if(s!=null&&A.F(a.type)!==s)return!1
s=p.d
r=s==null
if(!r&&A.F(a.name)===s)return!0
s=p.c
q=s==null
if(!q&&A.F(a.id)===s)return!0
return b&&r&&q}if(o==="textarea"){s=p.d
r=s==null
if(!r&&A.F(a.name)===s)return!0
s=p.c
q=s==null
if(!q&&A.F(a.id)===s)return!0
return b&&r&&q}return!1},
bJ(a){return this.bK(a,!1)},
bU(a){var s,r,q=this.r,p=this.w
if(q==null||p==null)return
try{s=A.F(a.tagName).toLowerCase()
if(J.a4(s,"input"))a.setSelectionRange(q,p)
else if(J.a4(s,"textarea"))a.setSelectionRange(q,p)}catch(r){}}}
A.a7.prototype={
gaL(){return!1},
K(a){var s
t.M.a(a).$0()
s=this.b
if(s!=null)s.$0()},
bg(){if(this.c)return
this.c=!0},
af(){},
aE(){},
aM(a){},
bp(){},
b8(a){this.b=t.M.a(a)}}
A.aa.prototype={
ga_(){if(!this.f)this.f=!0
return this.e},
gaL(){return!0},
b8(a){this.ct(t.M.a(a))
this.ga_()},
bg(){this.ga_()
this.cu()},
W(){this.ga_()
throw A.o(A.kr(A.cm(this).i(0)+" must override either build() or createState()."))},
af(){this.ga_()},
aE(){this.ga_()},
bp(){},
aM(a){this.d=A.L(this).h("aa<aa.0>").a(a).d}}
A.k2.prototype={
$1(a){return B.e.M(A.F(a)).length!==0},
$S:3}
A.jZ.prototype={
$1(a){A.aZ(a)
return a!=null&&B.e.M(a).length!==0},
$S:40}
A.k_.prototype={
$1(a){A.aZ(a)
a.toString
return B.e.M(a)},
$S:21}
A.k7.prototype={
$1(a){t.d.a(a)
return a.b!=null&&a.a!=="_cssText"},
$S:6}
A.k8.prototype={
$1(a){t.d.a(a)
return a.a+": "+A.G(a.b)},
$S:5}
A.jF.prototype={
$1(a){t.dv.a(a)
return a.a+":"+A.k6(a.b.U())},
$S:22}
A.jG.prototype={
$1(a){t.ce.a(a)
return a.a.c+":"+A.k6(a.b.U())},
$S:23}
A.jH.prototype={
$1(a){t.ah.a(a)
return a.a.b+":"+A.k6(a.b.U())},
$S:24}
A.jI.prototype={
$1(a){t.d.a(a)
return a.b!=null&&a.a!=="_cssText"},
$S:6}
A.jJ.prototype={
$1(a){t.d.a(a)
return a.a+": "+A.G(a.b)+" !important"},
$S:5}
A.N.prototype={}
A.bt.prototype={}
A.bI.prototype={}
A.al.prototype={}
A.bH.prototype={}
A.cC.prototype={}
A.e3.prototype={}
A.jP.prototype={
$2(a,b){var s=0,r=A.lK(t.H),q,p=this,o,n,m,l,k,j
var $async$$2=A.lP(function(c,d){if(c===1)return A.lz(d,r)
for(;;)switch(s){case 0:j=new A.e3()
for(o=p.c,n=0;!1;++n)o[n].$1(j)
o=p.a
m=o.a
m=m==null?null:m.eb(a.a,m.ge8())
if(m==null){m=p.d.j(0,a.a)
l=m}else l=m
s=l==null?3:4
break
case 3:m=new A.a5($.Z,t.fl)
m.a=8
s=5
return A.ky(m,$async$$2)
case 5:l=d
case 4:if(b!==o.b){s=1
break}if(l==null)throw A.o(A.bz('Flint page "'+a.a+'" was not registered.'))
k=l.$1(a.b)
if(k==null)k=p.f.$1(a.a)
o=p.r
o.b=o.bN(k)
o.dh()
case 1:return A.lA(q,r)}})
return A.lB($async$$2,r)},
$S:25}
A.jO.prototype={
$0(){var s=0,r=A.lK(t.H),q,p=2,o=[],n=this,m,l,k,j,i,h
var $async$$0=A.lP(function(a,b){if(a===1){o.push(b)
s=p}for(;;)switch(s){case 0:j=n.a
i=++j.b
p=4
s=7
return A.ky(A.nO(n.b),$async$$0)
case 7:m=b
if(!J.a4(i,j.b)){s=1
break}n.c.setAttribute("data-flint-page",B.V.dA(m.a,null))
if(m.b!=null&&m.b.length!==0){j=A.m(v.G.document)
l=m.b
l.toString
j.title=l}s=8
return A.ky(n.d.$2(A.l0(m.a),i),$async$$0)
case 8:p=2
s=6
break
case 4:p=3
h=o.pop()
j=v.G
A.m(A.m(j.window).location).assign(A.F(A.m(A.m(j.window).location).pathname)+A.F(A.m(A.m(j.window).location).search))
s=6
break
case 3:s=2
break
case 6:case 1:return A.lA(q,r)
case 2:return A.lz(o.at(-1),r)}})
return A.lB($async$$0,r)},
$S:34}
A.jM.prototype={
$1(a){A.m(a)
this.a.$0()},
$S:9}
A.jN.prototype={
$1(a){A.m(a)
this.a.$0()},
$S:9}
A.jw.prototype={
$2(a,b){return new A.P(J.R(a),b,t.t)},
$S:12}
A.jA.prototype={
$1(a){var s,r,q,p,o,n,m,l=this,k=l.a
if(A.W(k.status)<200||A.W(k.status)>=300){l.b.ba(new A.bP("HTTP "+A.W(k.status)))
return}try{r=A.F(k.responseText)
q=A.m(A.m(v.G.document).createElement("div"))
q.innerHTML=r
p=A.a6(q.querySelector(l.c))
if(p==null)p=A.a6(q.querySelector("[data-flint-page]"))
o=p==null?null:A.aZ(p.getAttribute("data-flint-page"))
if(o==null||B.e.M(o).length===0)A.bZ(A.bz("Missing data-flint-page payload in fetched page."))
n=B.V.bd(0,o,null)
if(!t.P.b(n))A.bZ(A.bz("Invalid fetched Flint page payload."))
l.b.b9(0,new A.d7(n,A.ov(r)))}catch(m){s=A.bg(m)
l.b.ba(s)}},
$S:8}
A.jB.prototype={
$1(a){this.a.ba(new A.bP("Navigation request failed."))},
$S:8}
A.d7.prototype={}
A.eT.prototype={
dS(a){this.$ti.h("~(1)").a(a)
this.b.B(0,a)
return new A.iL(this,a)},
cj(){var s,r,q
for(s=A.l7(this.b,!0,this.$ti.h("~(1)")),r=s.length,q=0;q<r;++q)s[q].$1(this.a)}}
A.iL.prototype={
$0(){return this.a.b.R(0,this.b)},
$S:0}
A.cc.prototype={
gaL(){return!0},
W(){var s=this.y.a
return this.z.$1(s)},
af(){this.bA()},
aE(){this.bA()},
aM(a){var s=this.$ti
s.a(a)
this.y=a.y
this.z=s.h("D?(1)").a(a.z)},
bp(){var s=this.as
if(s!=null)s.$0()
this.Q=this.as=null},
bA(){var s,r=this
if(r.Q===r.y)return
s=r.as
if(s!=null)s.$0()
s=r.y
r.Q=s
r.as=s.dS(new A.iK(r))}}
A.iK.prototype={
$1(a){var s=this.a
s.$ti.c.a(a)
s.K(new A.iJ())},
$S(){return this.a.$ti.h("~(1)")}}
A.iJ.prototype={
$0(){},
$S:0}
A.cr.prototype={
dW(a){var s=A.aZ(A.m(A.m(v.G.window).localStorage).getItem(a))
if(s==null||s.length===0)return null
return B.V.bd(0,s,null)},
bn(a){var s=this.dW(a)
if(t.P.b(s))return s
if(t.I.b(s))return J.kU(s,new A.hs(),t.N,t.z)
return B.b1}}
A.hs.prototype={
$2(a,b){return new A.P(J.R(a),b,t.t)},
$S:12}
A.en.prototype={}
A.fg.prototype={}
A.i.prototype={
i(a){return this.a}}
A.l.prototype={
U(){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7,c8,c9,d0,d1,d2,d3,d4,d5,d6,d7,d8,d9,e0,e1,e2,e3,e4,e5,e6=this,e7=null,e8=e6.a
e8=e8==null?e7:e8.p()
s=e6.b
s=s==null?e7:s.p()
r=A.t(e6.c,!1)
q=A.t(e6.d,!1)
p=A.t(e6.e,!1)
o=A.t(e6.f,!1)
n=A.t(e6.r,!1)
m=A.t(e6.w,!1)
l=e6.x
l=l==null?e7:l.c
k=A.t(e6.y,!1)
j=e6.z
j=j==null?e7:j.c
i=A.t(e6.Q,!0)
h=e6.as
h=h==null?e7:h.c
g=A.t(e6.at,!0)
f=e6.ax
f=f==null?e7:f.c
e=A.t(e6.ay,!0)
d=A.t(e6.ch,!0)
c=A.t(e6.CW,!0)
b=A.t(e6.cx,!1)
a=A.t(e6.cy,!0)
a0=A.t(e6.db,!0)
a1=e6.dx
a1=a1==null?e7:a1.c
a2=A.t(e6.dy,!1)
a3=A.t(e6.fr,!1)
a4=A.t(e6.fx,!1)
a5=A.t(e6.fy,!1)
a6=A.t(e6.id,!0)
a7=A.t(e6.k1,!0)
a8=A.t(e6.k2,!0)
a9=A.t(e6.k3,!0)
b0=A.t(e6.k4,!0)
b1=e6.ok
b2=A.t(b1,!0)
b3=A.on(b1)
b1=A.od(b1)
b4=A.t(e6.p1,!0)
b5=A.t(e6.p2,!0)
b6=A.t(e6.p3,!0)
b7=A.t(e6.p4,!0)
b8=A.t(e6.R8,!0)
b9=A.t(e6.RG,!0)
c0=A.t(e6.rx,!1)
c1=A.t(e6.ry,!0)
c2=A.t(e6.to,!0)
c3=A.t(e6.x1,!1)
c4=A.t(e6.x2,!1)
c5=e6.xr==null?e7:"center"
c6=A.t(e6.y1,!0)
c7=A.t(e6.y2,!0)
c8=A.t(e6.bh,!0)
c9=A.t(e6.bi,!0)
d0=A.t(e6.c4,!0)
d1=A.t(e6.c5,!0)
d2=A.t(e6.ag,!0)
d3=A.t(e6.c6,!0)
d4=A.t(e6.ah,!1)
d5=A.t(e6.c8,!0)
d6=A.t(e6.c9,!0)
d7=A.t(e6.ai,!1)
d8=e6.aj
if(d8!=null)d8=d8.p()
else d8=e7
d9=e6.bj
d9=d9==null?e7:d9.p()
if(d9==null)d9=e7
e0=e6.bk
e0=e0==null?e7:e0.p()
if(e0==null)e0=e7
e1=A.t(e6.c7,!0)
e2=A.t(e6.bl,!0)
e3=e6.ak
e3=e3 instanceof A.aj?e3.p():A.t(e3,!1)
e4=t.N
e5=t.X
e5=A.bO(A.oy(A.bk(["padding",e8,"margin",s,"width",r,"height",q,"min-width",p,"max-width",o,"min-height",n,"max-height",m,"display",l,"gap",k,"align-items",j,"justify-items",i,"justify-content",h,"flex",g,"flex-direction",f,"flex-wrap",e,"flex-grow",d,"flex-shrink",c,"flex-basis",b,"grid-template-columns",a,"grid-template-rows",a0,"position",a1,"top",a2,"right",a3,"bottom",a4,"left",a5,"z-index",e6.go,"overflow",a6,"overflow-x",a7,"overflow-y",a8,"box-sizing",a9,"scroll-behavior",b0,"scrollbar-display",b2,"scrollbar-width",b3,"-ms-overflow-style",b1,"aspect-ratio",b4,"object-fit",b5,"transform",b6,"backdrop-filter",b7,"mask-image",b8,"font-family",b9,"font-size",c0,"font-weight",c1,"line-height",c2,"letter-spacing",c3,"color",c4,"text-align",c5,"text-transform",c6,"text-decoration",c7,"text-overflow",c8,"white-space",c9,"word-break",d0,"overflow-wrap",d1,"cursor",d2,"resize",d3,"background",d4,"background-clip",d5,"-webkit-background-clip",d6,"border-radius",d7,"border",d8,"border-top",d9,"border-right",null,"border-bottom",e0,"border-left",null,"border-collapse",e1,"outline",e2,"box-shadow",e3,"opacity",e6.al,"transition",A.t(e6.am,!0),"animation",A.t(e6.ca,!0),"will-change",A.t(e6.cb,!0)],e4,e5)),e4,e5)
e4=e6.aK
if(e4!=null)e5.I(0,e4)
return e5},
gc3(){var s=this,r=A.ad(t.q,t.x),q=s.a1
if(q!=null)r.l(0,B.bg,q)
q=s.a2
if(q!=null)r.l(0,B.bh,q)
q=s.a3
if(q!=null)r.l(0,B.be,q)
q=s.a4
if(q!=null)r.l(0,B.bf,q)
return r},
gbt(){var s=this,r=A.ad(t.N,t.x),q=s.an
if(q!=null)r.l(0,":hover",q)
q=s.aF
if(q!=null)r.l(0,":focus",q)
q=s.aG
if(q!=null)r.l(0,":focus-visible",q)
q=s.aH
if(q!=null)r.l(0,":active",q)
return r},
gcm(){var s=A.ad(t.W,t.x),r=this.aI
if(r!=null)s.l(0,B.R,r)
r=this.aJ
if(r!=null)s.l(0,B.y,r)
return s},
Z(e3){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7,c8,c9,d0,d1,d2,d3,d4,d5,d6,d7,d8,d9,e0,e1,e2=this
if(e3==null)return e2
s=e3.a
if(s==null)s=e2.a
r=e3.b
if(r==null)r=e2.b
q=e3.c
if(q==null)q=e2.c
p=e3.d
if(p==null)p=e2.d
o=e3.e
if(o==null)o=e2.e
n=e3.f
if(n==null)n=e2.f
m=e3.r
if(m==null)m=e2.r
l=e3.w
if(l==null)l=e2.w
k=e3.x
if(k==null)k=e2.x
j=e3.y
if(j==null)j=e2.y
i=e3.z
if(i==null)i=e2.z
h=e3.as
if(h==null)h=e2.as
g=e3.ax
if(g==null)g=e2.ax
f=e3.ay
if(f==null)f=e2.ay
e=e3.CW
if(e==null)e=e2.CW
d=e3.cy
if(d==null)d=e2.cy
c=e3.dx
if(c==null)c=e2.dx
b=e3.dy
if(b==null)b=e2.dy
a=e3.fr
if(a==null)a=e2.fr
a0=e3.fx
if(a0==null)a0=e2.fx
a1=e3.fy
if(a1==null)a1=e2.fy
a2=e3.go
if(a2==null)a2=e2.go
a3=e3.id
if(a3==null)a3=e2.id
a4=e3.k3
if(a4==null)a4=e2.k3
a5=e3.k4
if(a5==null)a5=e2.k4
a6=e3.p2
if(a6==null)a6=e2.p2
a7=e3.p3
if(a7==null)a7=e2.p3
a8=e3.p4
if(a8==null)a8=e2.p4
a9=e3.RG
if(a9==null)a9=e2.RG
b0=e3.rx
if(b0==null)b0=e2.rx
b1=e3.ry
if(b1==null)b1=e2.ry
b2=e3.to
if(b2==null)b2=e2.to
b3=e3.x1
if(b3==null)b3=e2.x1
b4=e3.x2
if(b4==null)b4=e2.x2
b5=e3.xr
if(b5==null)b5=e2.xr
b6=e3.y2
if(b6==null)b6=e2.y2
b7=e3.bh
if(b7==null)b7=e2.bh
b8=e3.bi
if(b8==null)b8=e2.bi
b9=e3.ag
if(b9==null)b9=e2.ag
c0=e3.ah
if(c0==null)c0=e2.ah
c1=e3.ai
if(c1==null)c1=e2.ai
c2=e3.aj
if(c2==null)c2=e2.aj
c3=e3.bj
if(c3==null)c3=e2.bj
c4=e3.bk
if(c4==null)c4=e2.bk
c5=e3.bl
if(c5==null)c5=e2.bl
c6=e3.ak
if(c6==null)c6=e2.ak
c7=e3.al
if(c7==null)c7=e2.al
c8=e3.am
if(c8==null)c8=e2.am
c9=e3.an
if(c9!=null){d0=e2.an
if(d0!=null)c9=d0.Z(c9)}else c9=e2.an
d0=e3.aF
if(d0==null)d0=e2.aF
d1=e3.aG
if(d1==null)d1=e2.aG
d2=e3.aH
if(d2==null)d2=e2.aH
d3=e3.aI
if(d3==null)d3=e2.aI
d4=e3.aJ
if(d4==null)d4=e2.aJ
d5=e3.a1
if(d5==null)d5=e2.a1
d6=e3.a2
if(d6==null)d6=e2.a2
d7=e3.a3
if(d7==null)d7=e2.a3
d8=e3.a4
if(d8==null)d8=e2.a4
d9=e2.aK
e0=d9==null
if(e0&&e3.aK==null)d9=null
else{e1=t.N
e1=A.ad(e1,e1)
if(!e0)e1.I(0,d9)
d9=e3.aK
if(d9!=null)e1.I(0,d9)
d9=e1}return A.b(d2,i,e2.ca,e2.p1,a8,c0,e2.c8,c2,c4,e2.c7,e2.dG,e2.dE,e2.dF,c3,a0,a4,e2.dJ,b4,b9,d9,d4,e2.dI,k,e2.dL,e2.at,e2.cx,g,e2.ch,e,f,d0,d1,a9,b0,b1,j,e2.dH,d,e2.db,p,c9,e2.dM,h,e2.Q,a1,b3,d7,d3,b2,r,e2.R8,l,n,d6,m,o,a6,c7,c5,a3,e2.c5,e2.k1,e2.k2,s,c,c1,e2.c6,a,a5,e2.ok,e2.dK,c6,d5,b5,b6,b7,e2.y1,b,a7,c8,e2.c9,b8,q,e2.cb,e2.c4,d8,a2)}}
A.e8.prototype={
i(a){return this.a}}
A.hq.prototype={
i(a){return this.a}}
A.bv.prototype={
i(a){return this.a}}
A.Y.prototype={
p(){var s=A.t(this.a,!1),r=this.b
if(r==null)return s
return s+" "+A.nT(r)}}
A.bb.prototype={
S(){return"Breakpoint."+this.b}}
A.f6.prototype={
gbc(){var s,r,q,p,o,n=A.ad(t.N,t.X)
for(s=this.a,s=s.gO(s),s=s.gv(s);s.n();){r=s.gt(s)
q=r.a
q=B.e.M(A.dw(q,".","-"))
p=A.eM("[^a-zA-Z0-9_-]+",!0,!1)
q=A.dw(q,p,"-")
p=A.eM("^-+|-+$",!0,!1)
o=A.dw(q,p,"")
q=o.length===0?"style":o
n.l(0,"--"+q,r.b)}return n}}
A.aC.prototype={
S(){return"FlintThemeMode."+this.b}}
A.c.prototype={
p(){var s="var(--"+A.oi(A.dw(this.a,".","-")),r=this.b
if(r==null)return s+")"
return s+", "+A.t(r,!1)+")"},
i(a){return this.p()}}
A.e4.prototype={
gb7(){var s,r,q,p,o,n=this,m="surface",l="flint-color.surface",k="surfaceMuted",j="flint-color.surfaceMuted",i="surfaceBorder",h="flint-color.surfaceBorder",g="text",f="flint-color.text",e="muted",d="color.mutedText",c="color.navText",b="color.docsText",a="color.surfaceInverse",a0="color.textInverse",a1=t.N,a2=t.X,a3=A.ad(a1,a2)
for(s=n.b,r=s.gO(0),q=r.$ti,r=new A.ap(r.a(),q.h("ap<1>")),q=q.c;r.n();){p=r.b
if(p==null)p=q.a(p)
a3.l(0,"color."+p.a,p.b)}for(r=n.c.gO(0),q=r.$ti,r=new A.ap(r.a(),q.h("ap<1>")),q=q.c;r.n();){p=r.b
if(p==null)p=q.a(p)
a3.l(0,"space."+p.a,p.b)}for(r=n.d.gO(0),q=r.$ti,r=new A.ap(r.a(),q.h("ap<1>")),q=q.c;r.n();){p=r.b
if(p==null)p=q.a(p)
a3.l(0,"radius."+p.a,p.b)}for(r=n.e.gO(0),q=r.$ti,r=new A.ap(r.a(),q.h("ap<1>")),q=q.c;r.n();){p=r.b
if(p==null)p=q.a(p)
a3.l(0,"shadow."+p.a,p.b)}for(r=B.fY.gO(0),q=r.$ti,r=new A.ap(r.a(),q.h("ap<1>")),q=q.c;r.n();){p=r.b
if(p==null)p=q.a(p)
a3.l(0,"font."+p.a,p.b)}a3.I(0,B.b)
o=A.ad(a1,a2)
if(s.u(0,m)&&!a3.u(0,l)){o.l(0,l,s.j(0,m))
o.l(0,"flint-color.panel",s.j(0,m))}if(s.u(0,k)&&!a3.u(0,j)){o.l(0,j,s.j(0,k))
o.l(0,"flint-color.panelMuted",s.j(0,k))}if(s.u(0,i)&&!a3.u(0,h)){o.l(0,h,s.j(0,i))
o.l(0,"flint-color.line",s.j(0,i))}if(s.u(0,g)&&!a3.u(0,f)){o.l(0,f,s.j(0,g))
o.l(0,"flint-color.ink",s.j(0,g))}if(s.u(0,e)){if(!a3.u(0,d))o.l(0,d,s.j(0,e))
if(!a3.u(0,c))o.l(0,c,s.j(0,e))}if(s.u(0,g)&&!a3.u(0,b))o.l(0,b,s.j(0,g))
if(s.u(0,g)&&!a3.u(0,a)){o.l(0,a,s.j(0,g))
o.l(0,"color.tooltipBackground",s.j(0,g))}if(s.u(0,m)&&!a3.u(0,a0)){o.l(0,a0,s.j(0,m))
o.l(0,"color.tooltipText",s.j(0,m))}a1=A.bO(a3,a1,a2)
a1.I(0,o)
return new A.f6(a1)}}
A.hL.prototype={}
A.ac.prototype={
gcs(){var s=this.a
if(typeof s=="number")return A.G(s)+"%"
return J.R(s)}}
A.bm.prototype={
gaD(a){var s=this.b,r=A.af(s),q=r.h("a_<1,e>"),p=new A.a_(s,r.h("e(1)").a(new A.iQ()),q).bv(0,q.h("a0(at.E)").a(new A.iR())).F(0,"\n")
if(p.length===0)return""
return"@keyframes "+this.a+" {\n"+p+"\n}"}}
A.iQ.prototype={
$1(a){var s
t.fo.a(a)
s=A.kM(a.b.U())
if(s.length===0)return""
return"  "+a.gcs()+" { "+s+"; }"},
$S:29}
A.iR.prototype={
$1(a){return A.F(a).length!==0},
$S:3}
A.iD.prototype={
gaD(a){var s,r,q,p,o=this,n=o.b,m=o.c
if(m==null)n=null
else{s=m.c===B.y?m.b:m.a
n=s}s=A.f([],t.s)
if(n!=null)s.push(o.aS(":root",n.gb7().gbc()))
r=m!=null
if(r)s.push(o.aS(':root[data-theme="light"], [data-theme="light"]',m.a.gb7().gbc()))
if(r)s.push(o.aS(':root[data-theme="dark"], [data-theme="dark"]',m.b.gb7().gbc()))
m=o.r
if(m!=null)s.push(o.a9("*",m))
m=o.e
if(m!=null)s.push(o.a9("html",m))
m=o.f
if(m!=null)s.push(o.a9("body",m))
m=o.w
if(m!=null)s.push(o.a9("a",m))
for(m=B.hG.gO(0),r=m.$ti,m=new A.ap(m.a(),r.h("ap<1>")),r=r.c;m.n();){q=m.b
if(q==null)q=r.a(q)
s.push(o.a9(q.a,q.b))}for(m=o.y,r=m.length,p=0;p<m.length;m.length===r||(0,A.dx)(m),++p)s.push(m[p].gaD(0))
return new A.au(s,t.h.a(new A.iE()),t.D).F(0,"\n")},
a9(a,b){var s,r=b.U(),q=A.kM(t.G.a(r)),p=A.om(a,r.j(0,"scrollbar-display"))
if(B.e.M(q).length===0)return p
s=A.f([a+" { "+q+"; }"],t.s)
if(p.length!==0)s.push(p)
return B.a.F(s,"\n")},
aS(a,b){var s=A.kM(t.G.a(b))
if(B.e.M(s).length===0)return""
return a+" { "+s+"; }"}}
A.iE.prototype={
$1(a){return B.e.M(A.F(a)).length!==0},
$S:3}
A.k3.prototype={
$1(a){var s
t.d.a(a)
if(a.b!=null){s=a.a
s=s!=="_cssText"&&s!=="scrollbar-display"}else s=!1
return s},
$S:6}
A.k4.prototype={
$1(a){var s
t.d.a(a)
s=a.a
return s+": "+A.t(a.b,B.jx.G(0,s))},
$S:5}
A.z.prototype={
p(){var s,r,q,p,o=this,n=o.a
n=A.t(n==null?0:n,!1)
s=o.b
s=A.t(s==null?0:s,!1)
r=o.c
r=A.t(r==null?0:r,!1)
q=o.d
p=A.f([n,s,r,A.t(q==null?0:q,!1)],t.s)
if(B.a.dD(p,new A.hx(p)))return B.a.gcc(p)
n=p[0]
s=p[2]
if(n===s&&p[1]===p[3])return n+" "+p[1]
r=p[1]
if(r===p[3])return n+" "+r+" "+s
return B.a.F(p," ")}}
A.hx.prototype={
$1(a){return A.F(a)===B.a.gcc(this.a)},
$S:3}
A.ao.prototype={
i(a){return this.a}}
A.e9.prototype={
i(a){return"1fr"}}
A.aE.prototype={
i(a){return this.a}}
A.ba.prototype={
p(){var s=this.c
if(s==="none")return"none"
return A.t(this.a,!1)+" "+s+" "+A.t(this.b,!1)},
i(a){return this.p()}}
A.aj.prototype={
p(){var s,r=this
if(r===B.jz)return"none"
s=A.f([],t.s)
s.push(A.t(0,!1))
s.push(A.t(r.b,!1))
s.push(A.t(r.c,!1))
s.push(A.t(r.d,!1))
s.push(A.t(r.e,!1))
return B.a.F(s," ")}}
A.aL.prototype={
i(a){return this.a}}
A.iS.prototype={
$1(a){return t.dl.a(a).a},
$S:30}
A.iP.prototype={
i(a){return this.a}}
A.e5.prototype={
i(a){return this.a}}
A.hr.prototype={
i(a){return"border-box"}}
A.iG.prototype={
i(a){return"smooth"}}
A.hw.prototype={
i(a){return this.a}}
A.eG.prototype={
i(a){return this.a}}
A.iV.prototype={
i(a){return"none"}}
A.hy.prototype={
i(a){return"wrap"}}
A.iX.prototype={
i(a){return this.a}}
A.b5.prototype={
i(a){return this.a}}
A.iT.prototype={
$1(a){return t.bc.a(a).a},
$S:31}
A.kn.prototype={
i(a){return this.a}}
A.bs.prototype={
S(){return"Display."+this.b}}
A.e2.prototype={
S(){return"FlexDirection."+this.b}}
A.co.prototype={
S(){return"AlignItems."+this.b}}
A.cI.prototype={
S(){return"JustifyContent."+this.b}}
A.ca.prototype={
S(){return"Position."+this.b}}
A.iU.prototype={
S(){return"TextAlign."+this.b}}
A.c0.prototype={}
A.iI.prototype={}
A.ai.prototype={}
A.J.prototype={}
A.ec.prototype={}
A.i0.prototype={
$1(a){t.fd.a(a)
return new A.al(a.a,a.b,B.aZ)},
$S:32}
A.dN.prototype={}
A.cw.prototype={}
A.ed.prototype={}
A.em.prototype={}
A.eN.prototype={}
A.f8.prototype={
S(){return"Tone."+this.b}}
A.dO.prototype={
S(){return"ComponentSize."+this.b}}
A.cs.prototype={
S(){return"ButtonVariant."+this.b}}
A.hK.prototype={
dl(){var s=this.c
if(this.b==null||s==null||s.length===0)return null
return A.ou(A.aZ(A.m(A.m(v.G.window).localStorage).getItem(s)))},
dn(){var s,r
try{s=A.hj(A.m(A.m(v.G.window).matchMedia("(prefers-color-scheme: dark)")).matches)?B.y:B.R
return s}catch(r){return null}},
bx(a){var s,r=A.a6(A.m(v.G.document).documentElement)
if(r!=null)r.setAttribute("data-theme",a.c)
s=this.d
if(s!=null)s.setAttribute("data-theme",a.c)}}
A.dB.prototype={
W(){var s,r,q,p,o,n,m,l=null,k="color.muted",j=[]
for(s=this.y,r=l,q=0;q<20;++q){p=B.fB[q]
o=p.a
n=p.c
if(n!==r){j.push(new A.al("p",A.aS(B.b,l,new A.l(B.aL,B.dk,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,10,700,l,l,new A.c(k,l),l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l),B.b,B.b),A.b6(n,B.h)))
r=n}m=o===s?new A.l(new A.z(8,12,8,12),l,l,l,l,l,l,l,B.t,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,13,600,l,l,new A.c("color.primary",l),l,l,l,l,l,l,l,l,l,new A.i("rgba(5, 150, 105, 0.08)"),8,l,new A.ba(1,new A.i("rgba(5, 150, 105, 0.2)"),"solid"),l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,B.aH,l,l,l,l,l):new A.l(B.P,l,l,l,l,l,l,l,B.t,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,13,l,l,l,new A.c(k,l),l,l,l,l,l,l,l,l,l,l,8,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l)
j.push(A.aF(p.b,B.h,m,"/fullstack/api/"+o,l))}s=A.b(l,l,l,l,l,new A.c("color.panel",l),l,A.as(new A.c("color.line",l),"solid",1),l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,2,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,0,l,l,l,l,l,l,l,B.aa,l,12,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,new A.ao("100%"),l,l,l,l)
p=A.b(l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,B.m,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l)
return A.y(j,s.Z(p))}}
A.ea.prototype={
W(){var s,r=null,q=A.b(r,r,r,r,r,new A.c("color.panel",r),r,A.as(new A.c("color.line",r),"solid",1),r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,2,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,0,r,r,r,r,r,r,r,B.aa,r,12,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,new A.ao("100%"),r,r,r,r),p=A.b(r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,B.m,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r)
q=q.Z(p)
p=[]
for(s=0;s<10;++s)p.push(this.dk(B.fg[s]))
return A.y(p,q)},
dk(a1){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=this,d=null,c="/fullstack/guides/",b="color.primary",a="rgba(5, 150, 105, 0.08)",a0="color.muted"
t.g4.a(a1)
s=a1.a
r=a1.b
q=a1.c
if(q==null){p=s===e.y?A.b(d,d,d,d,d,new A.i(a),d,A.as(new A.i("rgba(5, 150, 105, 0.2)"),"solid",1),d,d,d,d,d,d,d,d,d,new A.c(b,d),d,d,B.aH,d,B.t,d,d,d,d,d,d,d,d,d,d,13,600,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,new A.z(8,12,8,12),d,8,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d):A.b(d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,new A.c(a0,d),d,d,d,d,B.t,d,d,d,d,d,d,d,d,d,d,13,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,B.P,d,8,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d)
return A.aF(r,B.h,p,c+s,d)}o=e.Q.j(0,s)===!0
p=J.hl(q)
n=p.aC(q,new A.hP(e))
m=A.b(d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,B.m,d,d,d,d,d,d,d,d,d,d,d,d,2,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d)
l=n?600:500
k=n?new A.c(b,d):new A.c(a0,d)
l=A.b(d,B.c,d,d,d,new A.i("rgba(0, 0, 0, 0)"),d,B.bb,d,d,d,d,d,d,d,d,d,k,d,d,d,d,B.d,d,d,d,d,d,d,d,d,d,d,13,l,6,d,d,d,d,d,d,B.fa,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,B.P,d,8,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,new A.ao("100%"),d,d,d,d)
k=A.E(r,A.b(d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,B.t,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d))
l=[A.bc(d,[k,A.a8(B.ep,n?new A.c(b,d):new A.c(a0,d),14)],l,new A.hQ(e,o,s),B.b,B.x,B.z,B.U)]
if(o){k=A.b(d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,B.m,d,d,d,d,d,d,d,d,d,d,d,d,1,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,new A.z(d,d,d,12),d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d)
j=[]
for(p=p.gv(q),i=e.y;p.n();){h=p.gt(p)
g=h.a
f=g===i?new A.l(new A.z(6,12,6,12),d,d,d,d,d,d,d,B.t,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,12,600,d,d,new A.c(b,d),d,d,d,d,d,d,d,d,d,new A.i(a),6,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,B.cO,d,d,d,d,d):new A.l(B.aN,d,d,d,d,d,d,d,B.t,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,12,d,d,d,new A.c(a0,d),d,d,d,d,d,d,d,d,d,d,6,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d)
j.push(A.aF(h.b,B.h,f,c+g,d))}l.push(A.y(j,k))}return A.y(l,m)}}
A.hP.prototype={
$1(a){return t.fz.a(a).a===this.a.y},
$S:33}
A.hQ.prototype={
$1(a){var s
A.aq(a)
s=this.a
return s.K(new A.hO(s,this.b,this.c))},
$S:1}
A.hO.prototype={
$0(){var s=!this.b
this.a.Q.l(0,this.c,s)
return s},
$S:0}
A.c3.prototype={
cP(a){A.lU(a)
this.K(new A.hV(this))
A.lg(B.aK,new A.hW(this))},
cO(a){A.lU(a)
this.K(new A.hS(this))
A.lg(B.aK,new A.hT(this))},
W(){var s,r,q,p,o,n,m,l,k,j,i,h,g=this,f=null,e="solid",d="#f97316",c="#d97706",b="#0284c7",a="#10b981",a0="Differential Drive",a1="240 MHz (Dual Core)",a2="color.bg",a3="color.text",a4="color.panelStrong",a5="color.line",a6="color.muted",a7=$.kR(),a8=g.z
if(!(a8<4))return A.C(a7,a8)
s=a7[a8]
a8=A.b(f,B.c,f,f,f,new A.c(a2,f),f,f,f,f,f,f,f,f,f,f,f,new A.c(a3,f),f,f,f,f,B.d,f,f,f,B.v,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,B.i,f,f,f,f,f,f,B.ag,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,B.i,f,f,f,f)
a7=g.d1(s)
r=A.b(f,f,f,f,f,new A.c(a4,f),f,f,A.as(new A.c(a5,f),e,1),f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,B.M,f,f,f,f,f,B.i,B.K,f,f,f,f,f,f,f,f,f,B.O,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,B.i,f,f,B.L,f)
q=A.b(f,B.c,f,f,f,B.J,f,A.M(B.G),f,f,f,f,f,f,f,f,f,f,f,f,f,f,B.l,f,f,f,f,f,f,f,f,f,f,f,f,8,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,B.a0,f,999,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f)
q=A.b1([A.y([A.a8(B.a3,B.k,14),A.E("COMPILATION & TARGET SYNTHESIS",B.N)],q),A.f4("End-to-End Hardware Execution Pipeline",A.b(f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,new A.c(a3,f),f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,26,900,f,f,f,f,f,f,f,f,f,f,f,f,f,f,B.j,f,f,f,B.Z,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f)),A.aW("From high-level declarative Dart definitions to bare-metal C99, quantized TFLite inference, and instant Wokwi browser circuits.",A.b(f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,new A.c(a6,f),f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,15,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,B.j,f,f,720,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f))],B.aG)
p=A.b(f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,new A.aE("repeat("+A.ag(2,!0)+", "+A.ag(B.q,!1)+")"),f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f)
p=A.b(f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,B.m,f,f,f,f,f,f,f,f,f,f,f,f,14,f,B.S,f,f,f,f,f,f,f,f,A.b(f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,new A.aE("repeat("+A.ag(5,!0)+", "+A.ag(B.q,!1)+")"),f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f),f,f,f,f,f,f,p,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,B.i,f,f,f,f)
r=A.y([q,A.y([g.ac(d,"Sensors, actuators, TFLite models, and BLE services configured in pure Dart.",B.aV,"01","Declarative Dart"),g.ac(c,"Static validation of pin multiplexing, PWM timers, and memory arena limits.",B.a2,"02","AST & Pin Arbiter"),g.ac(b,"High-speed transpilation into zero-overhead C99, C++, MicroPython, and ROS 2 nodes.",B.H,"03","C99 / ROS 2 Gen"),g.ac(a,"Instant browser simulation or serial flashing to ESP32, nRF52840, or STM32.",B.a1,"04","Wokwi & Flash"),g.ac("#9333ea","Live BLE telemetry sync to Flint Server DB and real-time mesh swarm broadcast.",B.ac,"05","Swarm & Telemetry")],p)],r)
p=A.b(f,f,f,f,f,new A.c(a2,f),f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,B.M,f,f,f,f,f,B.i,B.K,f,f,f,f,f,f,f,f,f,B.O,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,B.i,f,f,B.L,f)
q=A.b(f,B.c,f,f,f,B.J,f,A.M(B.G),f,f,f,f,f,f,f,f,f,f,f,f,f,f,B.l,f,f,f,f,f,f,f,f,f,f,f,f,8,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,B.a0,f,999,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f)
q=A.b1([A.y([A.a8(B.a2,B.k,14),A.E("ROBOTICS ARCHITECTURE",B.N)],q),A.f4("Engineered for Precision, Edge AI & Swarms",A.b(f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,new A.c(a3,f),f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,26,900,f,f,f,f,f,f,f,f,f,f,f,f,f,f,B.j,f,f,f,B.Z,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f)),A.aW("Flint Hardware bridges high-level Dart programming with the strictest demands of embedded microcontrollers.",A.b(f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,new A.c(a6,f),f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,15,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,B.j,f,f,720,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f))],B.aE)
o=A.b(f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,new A.aE("repeat("+A.ag(2,!0)+", "+A.ag(B.q,!1)+")"),f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f)
o=A.b(f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,B.m,f,f,f,f,f,f,f,f,f,f,f,f,20,f,B.S,f,f,f,f,f,f,f,f,A.b(f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,new A.aE("repeat("+A.ag(3,!0)+", "+A.ag(B.q,!1)+")"),f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f),f,f,f,f,f,f,o,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,B.i,f,f,f,f)
n=t.s
p=A.y([q,A.y([g.a0(d,"BoardTarget",A.f(["Type-safe BoardTarget enum definitions","Automatic pin map mapping for each MCU","Memory layout & flash partition validation"],n),"Target ESP32, ESP32-S3/CAM, nRF52840, STM32F4, and Raspberry Pi Pico from a unified codebase.",B.ad,"Universal MCU Targets"),g.a0(c,"TFLite Micro",A.f(["On-board OV2640 / OV3660 camera drivers","Int8 tensor arena allocation & quantization","15+ FPS on-device person/object detection"],n),"Run quantized TensorFlow Lite Micro models and stream camera frames with zero memory copies.",B.H,"Edge AI & Computer Vision"),g.a0(b,a0,A.f(["L298N & TB6612FNG H-bridge drivers","Precise 50Hz PWM radar sweeping servos","Encoder odometry & PID closed-loop velocity"],n),"Orchestrate 2-wheel/4-wheel differential drives, sweep radar servos, and stepper motor actuators.",B.a3,"Robotics Kinematics & Motor Drivers"),g.a0(a,"HC-SR04 & IMU",A.f(["HC-SR04 ultrasonic sonar distance driver","MPU6050 6-axis IMU over I2C bus","DHT22 / BME280 temperature & humidity sensors"],n),"Read ultrasonic distance, 6-axis gyro/accelerometers, and environmental telemetry concurrently.",B.a2,"Sensor Fusion & Peripherals"),g.a0("#9333ea","SwarmId & BLE",A.f(["Zero-config radio mesh swarm broadcasting","Standard BLE Battery & Device Info services","Seamless real-time bridge to Flint Cloud DB"],n),"Create peer-to-peer self-healing robot swarms with typed channels and Bluetooth Low Energy telemetry.",B.ac,"Wireless Swarm Mesh & BLE"),g.a0("#0891b2","exportBundle()",A.f(["Generates diagram.json for Wokwi simulation","Publishes /cmd_vel and /scan ROS 2 topics","Zero external build tools needed to start"],n),"1-click export to complete C99/C++ codebases, ROS 2 pub/sub nodes, and Wokwi browser circuits.",B.a1,"Wokwi & ROS 2 Code Export")],o)],p)
o=A.b(f,f,f,f,f,new A.c(a4,f),f,f,f,f,f,f,f,A.as(new A.c(a5,f),e,1),f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,B.M,f,f,f,f,f,B.i,B.K,f,f,f,f,f,f,f,f,f,B.O,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,B.i,f,f,B.L,f)
n=A.b(f,B.c,f,f,f,B.J,f,A.M(B.G),f,f,f,f,f,f,f,f,f,f,f,f,f,f,B.l,f,f,f,f,f,f,f,f,f,f,f,f,8,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,B.a0,f,999,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f)
n=A.b1([A.y([A.a8(B.ad,B.k,14),A.E("SUPPORTED TARGETS",B.N)],n),A.f4("Microcontroller Target Comparison Matrix",A.b(f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,new A.c(a3,f),f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,26,900,f,f,f,f,f,f,f,f,f,f,f,f,f,f,B.j,f,f,f,B.Z,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f)),A.aW("Flint Hardware generates highly optimized C99 and register-level drivers for your target architecture.",A.b(f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,new A.c(a6,f),f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,15,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,B.j,f,f,720,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f))],B.aG)
q=A.b(f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,new A.aE("repeat("+A.ag(2,!0)+", "+A.ag(B.q,!1)+")"),f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f)
q=A.b(f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,B.m,f,f,f,f,f,f,f,f,f,f,f,f,16,f,B.S,f,f,f,f,f,f,f,f,A.b(f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,new A.aE("repeat("+A.ag(4,!0)+", "+A.ag(B.q,!1)+")"),f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f),f,f,f,f,f,f,q,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,B.i,f,f,f,f)
o=A.y([n,A.y([g.az(d,"TFLite Quantized",a1,"BoardTarget.esp32Cam","Edge AI Vision & Security","ESP32-CAM","Wi-Fi + BLE 4.2","520 KB + 4MB PSRAM"),g.az(c,"Vector Extensions",a1,"BoardTarget.esp32","Autonomous Rovers & IoT","ESP32-S3 Node","Wi-Fi + BLE 5.0 + Mesh","512 KB + 8MB Flash"),g.az(b,"Low Power Telemetry","64 MHz (Cortex-M4)","BoardTarget.nrf52840","Swarm Beacons & Wearables","nRF52840 Dongle","BLE 5.3 + Thread","256 KB + 1MB Flash"),g.az(a,"Precision Steppers","133 MHz (Cortex-M0+)","BoardTarget.rp2040","Robotics Actuators & CNC","RP2040 Pico","Programmable PIO","264 KB + 2MB Flash")],q)],o)
q=A.b(f,f,f,f,f,new A.c(a2,f),f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,B.M,f,f,f,f,f,B.i,B.K,f,f,f,f,f,f,f,f,f,B.O,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,B.i,f,f,B.L,f)
n=A.b(f,B.c,f,f,f,B.J,f,A.M(B.G),f,f,f,f,f,f,f,f,f,f,f,f,f,f,B.l,f,f,f,f,f,f,f,f,f,f,f,f,8,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,B.a0,f,999,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f)
n=A.b1([A.y([A.a8(B.H,B.k,14),A.E("ROBOTICS STARTERS",B.N)],n),A.f4("Production Hardware Starter Blueprints",A.b(f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,new A.c(a3,f),f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,26,900,f,f,f,f,f,f,f,f,f,f,f,f,f,f,B.j,f,f,f,B.Z,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f)),A.aW("Instant starting points with pre-wired sensor pins, motor controllers, and simulation bundles.",A.b(f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,new A.c(a6,f),f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,15,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,B.j,f,f,720,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f))],B.aE)
m=A.b(f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,new A.aE("repeat("+A.ag(2,!0)+", "+A.ag(B.q,!1)+")"),f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f)
m=A.b(f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,B.m,f,f,f,f,f,f,f,f,f,f,f,f,16,f,B.S,f,f,f,f,f,f,f,f,A.b(f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,new A.aE("repeat("+A.ag(4,!0)+", "+A.ag(B.q,!1)+")"),f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f),f,f,f,f,f,f,m,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,B.i,f,f,f,f)
q=A.y([n,A.y([g.aw(d,"flint create guard --template=vision","ESP32-CAM with OV2640 camera & quantized TFLite Micro person detect pipeline.","Computer Vision","Edge AI Vision Guard"),g.aw(c,"flint create rover --template=rover","2-wheel obstacle-avoiding rover with ultrasonic sonar, 6-axis IMU, and Wokwi sim.",a0,"Autonomous Rover"),g.aw(b,"flint create beacon --template=swarm","nRF52840 low-power mesh node with BME280 sensor and BLE battery telemetry.","BLE Telemetry","Swarm Mesh Beacon"),g.aw(a,"flint create ros_bot --template=ros2","ESP32 robotics driver publishing /scan and subscribing to /cmd_vel kinematics.","ROS 2 Bridge","ROS 2 Teleop Node")],m)],q)
m=A.b(f,f,f,f,f,new A.c(a4,f),f,f,f,f,f,f,f,A.as(new A.c(a5,f),e,1),f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,B.M,f,f,f,f,f,B.i,B.K,f,f,f,f,f,f,f,f,f,B.O,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,B.i,f,f,B.L,f)
n=A.b(f,f,f,f,f,new A.c("color.panel",f),f,A.M(B.G),f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,B.cr,f,f,f,f,f,f,B.cD,f,f,f,f,f,f,f,f,f,B.dv,f,20,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,B.i,f,f,f,f)
l=A.b(f,B.c,f,f,f,B.ax,f,A.M(B.bZ),f,f,f,f,f,f,f,f,f,f,f,f,f,f,B.d,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,50,f,f,B.p,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,999,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,50,f,f,f,f)
l=A.y([A.a8(B.H,B.k,24)],l)
k=A.f4("Start Building Hardware with Pure Dart Today",A.b(f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,new A.c(a3,f),f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,24,900,f,f,f,f,f,f,f,f,f,f,f,B.aC,f,f,B.j,f,f,f,B.cT,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f))
j=A.aW("Join engineers building autonomous rovers, Edge AI cameras, and swarm robotics without fighting C++ pointers or fragmented toolchains.",A.b(f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,new A.c(a6,f),f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,15,f,f,f,f,f,f,f,f,f,f,f,f,f,f,1.6,B.j,f,f,680,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f))
i=A.b(f,B.c,f,f,f,B.k,f,f,f,f,f,f,f,f,f,f,f,B.D,f,f,f,f,B.l,f,f,f,f,f,f,f,f,f,f,14,800,8,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,B.dj,f,12,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f)
i=A.aF(f,[A.E("Read Hardware Guides",B.aD),A.a8(B.aY,B.D,16)],i,"/hardware/guides",f)
h=A.b(f,B.c,f,f,f,new A.c(a4,f),f,A.M(new A.c(a5,f)),f,f,f,f,f,f,f,f,f,new A.c(a3,f),f,f,f,f,B.l,f,f,f,f,f,f,f,f,f,f,14,700,8,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,B.aM,f,12,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f)
return new A.cY(g.y,A.y([a7,r,p,o,q,A.y([A.y([A.b1([l,k,j,A.a2([i,A.aF(f,[A.a8(B.aV,B.k,16),A.E("View GitHub Source",f)],h,"https://github.com/flint-dart/flint_hardware",f)],B.cZ)],B.cK)],n)],m)],a8),f)},
d1(a){var s,r,q,p,o,n,m=this,l=null,k="color.line",j="color.bg",i="color.panel",h="color.panelStrong",g="color.text",f=A.as(new A.c(k,l),"solid",1),e=t.f,d=A.b(l,l,l,l,l,A.cp(A.f([A.bJ(B.e2,B.fr),A.bJ(B.e0,B.fh),A.hN(155,B.fi)],e)),l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l)
d=A.b(l,l,l,l,l,new A.c(j,l),l,l,f,l,l,l,l,l,l,l,l,l,l,l,A.b(l,l,l,l,l,A.cp(A.f([A.bJ(B.e1,B.fy),A.bJ(B.e_,B.fj),A.hN(160,A.f([new A.Y(new A.c(j,l),0),new A.Y(new A.c(i,l),55),new A.Y(new A.c(h,l),100)],e))],e)),l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l),l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,d,l,l,l,l,l,l,l,l,l,l,l,B.ag,l,l,l,l,B.b8,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,B.i,l,l,l,l)
e=A.b(l,B.c,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,B.m,l,l,l,l,l,l,l,l,l,l,l,l,32,l,B.S,l,l,l,l,l,l,l,l,A.b(l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,40,l,new A.aE("repeat("+A.ag(2,!0)+", "+A.ag(B.q,!1)+")"),l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l),l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,B.i,l,l,A.b(l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,64,l,new A.aE("repeat("+A.ag(2,!0)+", "+A.ag(B.q,!1)+")"),l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l),l)
f=A.b(l,B.c,l,l,l,B.J,l,A.M(B.G),l,l,l,l,l,l,l,l,l,l,l,l,l,l,B.l,l,l,l,l,l,l,B.C,l,l,l,l,l,8,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,B.aN,l,999,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l)
f=A.y([A.y(B.h,B.d9),A.E("FLINT HARDWARE & ROBOTICS",B.N),A.E("\u2022",B.cY),A.E("BARE-METAL DART",B.cW)],f)
s=A.hk("h1","Declarative Robotics, Edge AI & Embedded Systems in Pure Dart.",l,B.b,B.b,A.b(l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,new A.c(g,l),l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,28,900,l,l,l,l,l,l,l,l,l,l,-0.8,B.cm,l,1.15,B.j,l,l,l,B.aC,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,B.cA,l))
r=A.aW("Build autonomous rovers, Edge AI computer vision pipelines, wireless swarm meshes, and multi-sensor telemetry\u2014with compile-time safety, zero runtime bloat, and instant 1-click Wokwi simulation export.",A.b(l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,new A.c("color.muted",l),l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,15,l,l,l,l,l,l,l,l,l,l,l,l,l,l,1.65,B.j,l,l,l,B.ce,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l))
q=A.b(l,B.c,l,l,l,new A.c(h,l),l,A.M(new A.c(k,l)),l,l,l,l,l,l,l,l,l,l,l,l,l,l,B.d,l,l,l,l,l,l,l,l,l,l,l,l,8,l,l,l,l,l,l,B.o,l,l,l,l,l,l,l,l,l,520,l,l,l,l,l,l,l,l,l,l,B.df,l,12,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,B.i,l,l,l,l)
p=A.a2([A.E("$",B.cy),A.E("dart pub add flint_hardware",A.b(l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,new A.c(g,l),l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,12,600,l,l,l,l,l,l,l,l,l,l,0.2,l,l,l,l,l,l,l,l,l,l,l,l,l,"hidden",l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,"ellipsis",l,l,l,l,l,"nowrap",l,l,l,l,l))],B.cP)
o=m.Q
n=o?B.ar:B.c_
n=A.b(l,l,l,l,l,n,l,l,l,l,l,l,l,l,l,l,l,o?B.E:B.k,l,l,l,l,l,l,l,l,l,l,0,l,l,l,l,11,800,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,B.dC,l,8,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l)
q=A.y([p,A.bc(l,[A.E(o?"COPIED!":"COPY",l)],n,new A.i_(m),B.b,B.a9,B.ak,B.U)],q)
p=A.b(l,B.c,l,l,l,B.k,l,l,l,l,l,l,l,l,l,l,l,B.D,l,l,l,l,B.l,l,l,l,l,l,l,l,l,l,l,14,800,8,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,B.aM,l,12,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l)
p=A.aF(l,[A.E("Explore Hardware SDK",B.aD),A.a8(B.aY,B.D,16)],p,"/hardware/guides",l)
n=A.b(l,B.c,l,l,l,new A.c(i,l),l,A.M(new A.c(k,l)),l,l,l,l,l,l,l,l,l,new A.c(g,l),l,l,l,l,B.l,l,l,l,l,l,l,l,l,l,l,14,700,8,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,B.di,l,12,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l)
return A.y([A.y([A.y([A.b1([f,s,r,q,A.a2([p,A.aF(l,[A.a8(B.a1,B.k,16),A.E("Launch Simulator",l)],n,"https://wokwi.com",l)],B.cN),A.a2([m.ar(B.H,"Sub-ms Loop Latency",B.k),m.ar(B.ad,"ESP32 \u2022 nRF \u2022 STM32 \u2022 RP2040",B.ay),m.ar(B.a3,"TFLite Micro Quantization",B.aA),m.ar(B.a2,"C99 & ROS 2 Code Gen",B.E)],B.ca)],B.d0),A.y([m.d0(a)],B.cd)],e)],B.cI)],d)},
ar(a,b,c){var s=null
return A.a2([A.a8(a,c,14),A.E(b,A.b(s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,new A.c("color.muted",s),s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,12,700,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s))],B.cF)},
d0(a){var s,r,q,p,o,n=this,m=null,l=A.b(m,m,m,m,m,B.bJ,m,A.M(B.c0),m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,0,m,m,m,B.ag,m,m,m,m,m,16,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,B.i,m,m,m,m),k=A.b(m,B.c,m,m,m,B.bD,m,m,A.as(B.c5,"solid",1),m,m,m,m,m,m,m,m,m,m,m,m,m,B.d,m,m,m,m,m,m,m,m,m,m,m,m,8,m,m,m,m,m,m,B.o,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,B.de,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m),j=A.a2([A.y(B.h,A.b(m,m,m,m,m,B.by,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,10,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,999,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,10,m,m,m,m)),A.y(B.h,A.b(m,m,m,m,m,B.au,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,10,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,999,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,10,m,m,m,m)),A.y(B.h,A.b(m,m,m,m,m,B.E,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,10,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,999,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,10,m,m,m,m))],B.ch),i=[]
for(s=0;r=$.kR(),s<4;++s){q=n.z===s
p=q?B.c1:B.n
o=q?B.k:B.bC
q=q?800:600
r=r[s]
i.push(A.bc(m,[new A.al("span",A.aS(B.b,m,m,B.b,B.b),A.b6(r.a,B.h))],new A.l(B.ab,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,0,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,11,q,m,m,o,m,m,m,m,m,m,m,m,m,p,6,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m),new A.hY(n,s),B.b,B.a9,B.ak,B.U))}i=A.a2(i,B.cB)
r=n.as
q=r?B.ar:B.bM
q=A.b(m,m,m,m,m,q,m,m,m,m,m,m,m,m,m,m,m,r?B.E:B.bX,m,m,m,m,m,m,m,m,m,m,0,m,m,m,m,11,700,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,B.ab,m,6,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m)
k=A.y([j,i,A.bc(m,[A.E(r?"COPIED":"COPY",m)],q,new A.hZ(n,a),B.b,B.a9,B.ak,B.U)],k)
j=A.b(m,B.c,m,m,m,B.bH,m,m,A.as(B.bA,"solid",1),m,m,m,m,m,m,m,m,m,m,m,m,m,B.d,m,m,m,m,m,m,m,m,m,m,m,m,8,m,m,m,m,m,m,B.o,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,B.dK,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m)
i=a.e
return A.y([k,A.y([A.a2([A.a8(a.d,i,14),A.E(a.b,A.b(m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,i,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,11,800,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,"hidden",m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,"ellipsis",m,m,m,m,m,"nowrap",m,m,m,m,m))],B.d8),A.E(a.f,B.cx)],j),A.y([n.dm(a.w)],B.cb)],l)},
dm(a){var s,r,q,p,o,n,m,l,k,j,i,h=null
t.c2.a(a)
s=[]
for(r=0;r<a.length;r=q){q=r+1
p=B.e.dU(""+q,2)
o=A.aS(B.b,h,B.cG,B.b,B.b)
p=A.b6(p,B.h)
n=[]
if(!(r<a.length))return A.C(a,r)
m=a[r].a
l=m.length
k=0
for(;k<m.length;m.length===l||(0,A.dx)(m),++k){j=m[k]
i=j.c?800:400
n.push(new A.al("span",A.aS(B.b,h,new A.l(h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,12,i,h,h,j.b,h,h,h,h,"pre",h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h),B.b,B.b),A.b6(j.a,B.h)))}s.push(A.a2([new A.al("span",o,p),new A.cw("div",A.aS(B.b,h,B.co,B.b,B.b),A.b6(h,n))],B.cf))}return A.b1(s,B.cs)},
ac(a,b,c,d,e){var s=null,r=A.b(s,s,s,s,s,new A.c("color.panel",s),s,A.M(new A.c("color.line",s)),s,s,s,s,s,s,s,s,s,s,s,s,s,s,B.d,s,s,s,B.v,s,s,s,s,s,s,s,s,s,s,s,s,s,A.b(s,s,s,s,s,s,s,A.M(new A.i(a)),s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s),s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,B.a_,s,14,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s),q=A.b(s,B.c,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,B.d,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,B.o,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,B.i,s,s,s,s)
return A.y([A.b1([A.a2([A.E(d,A.b(s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,new A.i(a),s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,12,900,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s)),A.a8(c,new A.i(a),16)],q),A.iW(e,A.b(s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,new A.c("color.text",s),s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,15,800,s,s,s,s,s,s,s,s,s,s,s,s,s,s,B.j,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s)),A.aW(b,A.b(s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,new A.c("color.muted",s),s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,12,s,s,s,s,s,s,s,s,s,s,s,s,s,s,1.5,B.j,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s))],B.aI)],r)},
a0(a,b,c,d,e,f){var s,r,q,p,o,n,m,l,k,j,i=null,h="color.text"
t.dy.a(c)
s=A.kI(B.e.V(a,1,3),16)
r=A.kI(B.e.V(a,3,5),16)
q=A.kI(B.e.V(a,5,7),16)
p=A.b(i,i,i,i,i,new A.c("color.panel",i),i,A.M(new A.c("color.line",i)),i,i,i,i,i,i,i,i,i,i,i,i,i,i,B.d,i,i,i,B.v,i,i,i,i,i,i,i,i,i,i,i,i,i,A.b(i,i,i,i,i,i,i,A.M(new A.i(a)),i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i),i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,B.dt,i,16,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i)
o=A.b(i,B.c,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,B.d,i,i,i,i,i,i,i,i,i,i,i,i,10,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,B.i,i,i,i,i)
n="rgba("+s+", "+r+", "+q
m=A.b(i,B.c,i,i,i,new A.i(n+", 0.15)"),i,A.M(new A.i(n+", 0.35)")),i,i,i,i,i,i,i,i,i,i,i,i,i,i,B.d,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,36,i,i,B.p,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,10,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,36,i,i,i,i)
o=A.a2([A.y([A.a8(e,new A.i(a),18)],m),A.E(b,A.b(i,i,i,i,i,new A.i(n+", 0.1)"),i,A.M(new A.i(n+", 0.25)")),i,i,i,i,i,i,i,i,i,new A.i(a),i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,10,800,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,B.dx,i,999,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i))],o)
n=A.iW(f,A.b(i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,new A.c(h,i),i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,17,800,i,i,i,i,i,i,i,i,i,i,i,i,i,i,B.j,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i))
m=A.aW(d,A.b(i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,new A.c("color.muted",i),i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,13,i,i,i,i,i,i,i,i,i,i,i,i,i,i,1.55,B.j,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i))
l=[]
for(k=0;k<3;++k){j=c[k]
l.push(A.a2([A.a8(B.er,new A.i(a),10),new A.al("span",A.aS(B.b,i,new A.l(i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,12,600,i,i,new A.c(h,i),i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i),B.b,B.b),A.b6(j,B.h))],B.dc))}return A.y([A.b1([o,n,m,A.b1(l,B.da)],B.cj)],p)},
az(a,b,c,d,e,f,g,h){var s=this,r=null,q="color.line",p="color.text",o=A.b(r,r,r,r,r,new A.c("color.panel",r),r,A.M(new A.c(q,r)),r,r,r,r,r,r,r,r,r,r,r,r,r,r,B.d,r,r,r,B.v,r,r,r,r,r,r,r,r,r,r,r,r,r,A.b(r,r,r,r,r,r,r,A.M(new A.i(a)),r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r),r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,B.a_,r,16,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r)
return A.y([A.b1([A.iW(f,A.b(r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,new A.c(p,r),r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,17,800,r,r,r,r,r,r,r,r,r,r,r,r,r,r,B.j,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r)),A.E(d,A.b(r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,new A.i(a),r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,11,800,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r)),A.y(B.h,A.b(r,r,r,r,r,new A.c(q,r),r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,1,r,r,r,r,r,r,r,r,r,B.aO,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,B.i,r,r,r,r)),s.aA("Clock",c),s.aA("Memory",h),s.aA("Radio",g),s.aA("AI Engine",b),A.y(B.h,A.b(r,r,r,r,r,new A.c(q,r),r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,1,r,r,r,r,r,r,r,r,r,B.aO,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,B.i,r,r,r,r)),A.aW("Best for: "+e,A.b(r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,new A.c(p,r),r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,12,700,r,r,r,r,r,r,r,r,r,r,r,r,r,r,B.j,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r))],B.aI)],o)},
aA(a,b){var s=null
return A.a2([A.E(a,A.b(s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,new A.c("color.muted",s),s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,11,600,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s)),A.E(b,A.b(s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,new A.c("color.text",s),s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,11,700,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s))],B.cJ)},
aw(a,b,c,d,e){var s=null,r="color.line",q="color.text",p=A.b(s,s,s,s,s,new A.c("color.panel",s),s,A.M(new A.c(r,s)),s,s,s,s,s,s,s,s,s,s,s,s,s,s,B.d,s,s,s,B.v,s,s,s,s,s,s,s,s,s,s,s,s,s,A.b(s,s,s,s,s,s,s,A.M(new A.i(a)),s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s),s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,B.a_,s,16,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s),o=A.b1([A.E(d,A.b(s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,new A.i(a),s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,10,800,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s)),A.iW(e,A.b(s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,new A.c(q,s),s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,16,800,s,s,s,s,s,s,s,s,s,s,s,s,s,s,B.j,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s)),A.aW(c,A.b(s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,new A.c("color.muted",s),s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,12,s,s,s,s,s,s,s,s,s,s,s,s,s,s,1.5,B.j,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s))],B.d7),n=A.b(s,s,s,s,s,new A.c("color.panelStrong",s),s,A.as(new A.c(r,s),"solid",1),s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,B.dq,s,s,s,s,s,s,s,s,s,"hidden",s,s,s,B.dL,s,8,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s)
return A.y([o,A.y([A.E(b,A.b(s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,new A.c(q,s),s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,10,700,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,"hidden",s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,"ellipsis",s,s,s,s,s,"nowrap",s,s,s,s,s))],n)],p)}}
A.hV.prototype={
$0(){return this.a.Q=!0},
$S:0}
A.hW.prototype={
$0(){var s=this.a
s.K(new A.hU(s))},
$S:0}
A.hU.prototype={
$0(){return this.a.Q=!1},
$S:0}
A.hS.prototype={
$0(){return this.a.as=!0},
$S:0}
A.hT.prototype={
$0(){var s=this.a
s.K(new A.hR(s))},
$S:0}
A.hR.prototype={
$0(){return this.a.as=!1},
$S:0}
A.i_.prototype={
$1(a){A.aq(a)
return this.a.cP("dart pub add flint_hardware")},
$S:1}
A.hY.prototype={
$1(a){var s
A.aq(a)
s=this.a
return s.K(new A.hX(s,this.b))},
$S:1}
A.hX.prototype={
$0(){return this.a.z=this.b},
$S:0}
A.hZ.prototype={
$1(a){A.aq(a)
return this.a.cO(this.b.r)},
$S:1}
A.fz.prototype={}
A.d8.prototype={}
A.fA.prototype={}
A.e1.prototype={
gb6(){var s=J.b8(this.d,"flashSuccess")
s=s==null?null:J.R(s)
return s==null?"":s},
gaU(){var s=J.b8(this.d,"flashError")
s=s==null?null:J.R(s)
return s==null?"":s},
W(){var s,r,q,p=this
if(p.gb6().length===0&&p.gaU().length===0)return A.jU("span",[],A.ad(t.N,t.X))
s=$.mr()
r=[]
if(p.gb6().length!==0){q=$.mo()
r.push(A.y([A.aW(p.gb6(),$.kQ())],q))}if(p.gaU().length!==0){q=$.mi()
r.push(A.y([A.aW(p.gaU(),$.kQ())],q))}return A.y(r,s)}}
A.e6.prototype={
W(){var s=null,r="100%",q="color.line",p="color.muted",o=A.b(s,s,s,s,s,new A.c("color.panel",s),s,s,s,s,s,s,s,A.as(new A.c(q,s),"solid",1),s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,B.dA,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,new A.ao(r),s,s,s,s),n=A.b(s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,B.d,s,s,s,B.v,s,s,s,s,s,s,s,s,36,s,s,s,s,s,s,s,s,s,s,s,s,s,B.dO,s,s,1152,s,s,s,s,s,s,s,s,s,s,B.dS,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,new A.ao(r),s,s,s,s),m=A.b(s,B.c,s,s,s,new A.i("rgba(16, 185, 129, 0.12)"),s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,B.d,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,38,s,s,B.p,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,8,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,38,s,s,s,s),l=t.L
l=A.a2([A.y([A.a2([A.y([A.lS(26)],m),A.y([A.E("Flint Dart",A.b(s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,new A.c("color.text",s),s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,16,900,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s)),A.E("Full-Stack Dart Framework & Ecosystem",A.b(s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,new A.c(p,s),s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,11,700,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s))],B.d6)],B.cl),A.aW("Build production backends, reactive Web UI, typed Dart/Flutter clients, AI agents, and native MCP servers in one unified Dart stack.",A.b(s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,new A.c(p,s),s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,13,s,s,s,s,s,s,s,s,s,s,s,s,s,s,1.6,B.j,s,s,380,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s))],B.d5),this.aZ("Flint Packages",A.f([B.i3,B.ih,B.hZ,B.i2,B.ik,B.ip,B.iI],l)),this.aZ("Updates & Resources",A.f([B.i5,B.ig,B.j_,B.iz,B.iT],l)),this.aZ("Community",A.f([B.ix,B.iY,B.io,B.ib,B.iq],l))],B.cQ)
m=A.b(s,B.c,s,s,s,s,s,s,s,s,s,s,s,A.as(new A.c(q,s),"solid",1),s,s,s,s,s,s,s,s,B.d,s,s,s,s,s,s,B.C,s,s,s,s,s,14,s,s,s,s,s,s,B.o,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,B.du,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,new A.ao(r),s,s,s,s)
return A.y([A.y([l,A.y([A.E("Copyright 2026 Flint Dart. Maintained by Eulogia Technologies.",A.b(s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,new A.c(p,s),s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,12,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s)),A.a2([A.E("v1.6.8",A.b(s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,new A.c(p,s),s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,12,600,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s)),A.E("\u2022",A.b(s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,new A.c(p,s),s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,10,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s)),A.E("MIT License",A.b(s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,new A.c(p,s),s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,12,600,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s)),A.E("\u2022",A.b(s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,new A.c(p,s),s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,10,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s)),A.E("Built with Dart",A.b(s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,new A.c(p,s),s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,12,600,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s))],B.db)],m)],n)],o)},
aZ(a,b){var s,r,q,p,o=null
t.gk.a(b)
s=[A.E(a,A.b(o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,new A.c("color.text",o),o,o,o,o,B.t,o,o,o,o,o,o,o,o,o,o,12,800,o,o,o,o,o,o,o,o,o,o,o,o,o,o,B.F,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o))]
for(r=b.length,q=0;q<b.length;b.length===r||(0,A.dx)(b),++q){p=b[q]
s.push(A.aF(p.b,B.h,new A.l(o,o,o,o,o,o,o,o,B.t,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,13,o,o,o,new A.c("color.muted",o),o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o),p.a,o))}return A.y(s,B.cp)}}
A.eC.prototype={
gbB(){var s,r,q
if(!J.a4(J.b8(this.d,"canWriteBlog"),!0)){s=t.cq.a(A.mZ(["admin","contributor"],t.N))
r=J.b8(B.W.bn("auth.user"),"role")
q=r==null?null:J.R(r)
s=q!=null&&s.G(0,q)}else s=!0
return s},
W(){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=this,d=null,c="/",b="flintDartVersion",a="Fullstack",a0="/fullstack",a1="/mcp",a2="/client",a3="/hardware",a4="Overview",a5="Features",a6="pub.dev \u2197",a7="Flint Dart \u2197",a8="color.line",a9="color.panel",b0="color.text",b1="color.muted",b2=A.as(new A.c(a8,d),"solid",1),b3=A.t(18,!1),b4=A.b(d,d,d,d,d,new A.i("rgba(255, 255, 255, 0.9)"),d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d),b5=t.f
b4=A.b(d,d,d,d,new A.iP("blur("+b3+")"),new A.c(a9,d),d,d,b2,d,d,d,d,d,d,d,d,d,d,d,A.b(d,d,d,d,d,A.cp(A.f([A.hN(90,B.fv),B.as],b5)),d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d),d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,b4,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,B.hT,d,d,d,d,d,d,d,d,d,d,d,d,0,d,d,d,d,d,d,d,d,50)
s=e.gY()
r=s!=="ecosystem"
b2=e.d
b3=J.bf(b2)
q=b3.j(b2,b)
p="v"+A.G(q==null?"1.6.8":q)
if(s==="fullstack"){q=b3.j(b2,b)
p="v"+A.G(q==null?"1.6.8":q)
o=a0
n=a
m=B.I}else if(s==="mcp"){q=b3.j(b2,"flintMcpVersion")
p="v"+A.G(q==null?"0.3.0":q)
o=a1
n="MCP Server"
m=B.E}else if(s==="client"){q=b3.j(b2,"flintClientVersion")
p="v"+A.G(q==null?"0.1.0":q)
o=a2
n="Client SDK"
m=B.a8}else{l="v0.1.0"
if(s==="ai"){p=l
n="AI Engine"
o="/ai"
m=B.aw}else if(s==="hardware"){p=l
o=a3
n="Hardware (R&D)"
m=B.k}else{o=c
n="Dart Framework"
m=B.I}}q=A.b(d,B.c,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,B.d,d,d,d,d,d,d,d,d,d,d,d,d,10,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,0,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d)
k=A.b(d,B.c,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,B.d,d,d,d,d,d,d,d,d,d,d,d,d,12,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d)
j=A.M(new A.i("rgba(56, 189, 248, 0.34)"))
j=A.b(d,B.c,d,d,d,A.cp(A.f([A.hN(135,B.fO),new A.c(a9,d)],b5)),d,j,d,d,d,d,d,d,d,d,d,d,d,d,d,d,B.d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,38,d,d,B.p,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,new A.c("radius.md",d),d,d,d,d,d,new A.c("shadow.glow",d),d,d,d,d,d,d,d,d,d,d,38,d,d,d,d)
j=A.y([A.lS(30)],j)
b5=A.b(d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,B.m,d,d,d,d,d,d,d,d,d,d,d,d,2,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d)
i=A.b(d,B.c,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,B.d,d,d,d,d,d,d,d,d,d,d,d,d,6,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d)
h=A.E("Flint",A.b(d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,new A.c(b0,d),d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,15,800,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d))
g=A.b(d,d,d,d,d,new A.i("rgba(52, 211, 153, 0.12)"),d,A.M(new A.i("rgba(52, 211, 153, 0.3)")),d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,B.ds,d,999,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d)
i=A.a2([h,A.y([A.E(p,B.cL)],g)],i)
b5=[A.aF(d,[j,A.y([i,A.E(n,A.b(d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,r?m:new A.c(b1,d),d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,11,800,d,d,d,d,d,d,d,d,d,d,0.3,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d))],b5)],k,o,d)]
if(r){k=A.b(d,B.c,d,d,d,new A.i("rgba(255, 255, 255, 0.05)"),d,A.M(new A.c(a8,d)),d,d,d,d,d,d,d,d,d,new A.c(b1,d),d,d,d,d,B.u,d,d,d,d,d,d,d,d,d,d,11,700,4,d,d,d,d,A.b(d,d,d,d,d,new A.i("rgba(255, 255, 255, 0.1)"),d,d,d,d,d,d,d,d,d,d,d,new A.c(b0,d),d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d),d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,B.ab,d,999,d,d,d,d,d,d,A.b(d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,B.l,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d),d,d,d,d,d,d,d,d,d,d,d,d,d,d)
b5.push(A.aF(d,[A.a8(B.en,d,12),A.E("Flint Dart",d)],k,c,d))}if(J.a4(b3.j(b2,"showGuideMenu"),!0))b5.push(e.d_())
if(J.a4(b3.j(b2,"showApiMenu"),!0))b5.push(e.cD())
b2=A.a2(b5,q)
s=e.gY()
if(s==="fullstack")f=A.f([e.q(a0,a4),e.q("/fullstack#features",a5),e.q("/fullstack/guides","Guides"),e.q("/fullstack/api","API"),e.q("/fullstack/whats-new","What's New"),e.q("/fullstack/changelog","Changelog"),e.q(a1,"Flint MCP"),e.q(c,"Home \u2197")],t.Y)
else if(s==="mcp")f=A.f([e.q(a1,a4),e.q("/mcp#quickstart","Quick Start"),e.q("/mcp#oauth","OAuth 2.1"),e.q("/mcp#tools","Tools & OpenAPI"),e.q("https://pub.dev/packages/flint_mcp",a6),e.q(c,a7)],t.Y)
else if(s==="client")f=A.f([e.q(a2,a4),e.q("/client#features",a5),e.q("/client#caching","Caching"),e.q("/client#channels","Real-Time"),e.q("https://pub.dev/packages/flint_client",a6),e.q(c,a7)],t.Y)
else if(s==="ai")f=A.f([e.q("/ai",a4),e.q("/ai#agents","Agents"),e.q("/ai#tools","Tool Policies"),e.q("/ai#chat","Streaming"),e.q("https://pub.dev/packages/flint_ai",a6),e.q(c,a7)],t.Y)
else{b3=t.Y
f=s==="hardware"?A.f([e.q(a3,a4),e.q("/hardware#sensors","Sensors"),e.q("/hardware#statemachine","State Machine"),e.q("/hardware#wokwi","Wokwi Simulator"),e.q("https://pub.dev/packages/flint_hardware",a6),e.q(c,a7)],b3):A.f([e.q(a0,a),e.q("/guides","Guides"),e.q("/api","API"),e.q(a1,"MCP"),e.q(a2,"Client"),e.q("/ai","AI"),e.q("/examples","Examples"),e.q("/blog","Blog")],b3)}b2=[A.y([b2,A.a2(f,A.b(d,B.c,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,B.u,d,d,d,d,d,d,d,d,d,d,d,d,6,d,d,d,d,d,d,d,d,d,d,A.b(d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,B.d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d),d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d)),e.d3()],B.d_)]
if(e.e)b2.push(e.d4())
if(e.f)b2.push(e.cZ())
if(e.r)b2.push(e.cC())
return A.y(b2,b4)},
gY(){var s,r="ecosystem",q=this.d,p=J.bf(q),o=p.j(q,"activePillar"),n=o==null?null:J.R(o)
if(n!=null&&n.length!==0)return n
q=p.j(q,"currentPath")
s=q==null?null:J.R(q)
if(s==null)s=""
if(s==="/examples"||B.e.N(s,"/examples/"))return r
if(B.e.N(s,"/fullstack")||B.e.N(s,"/guides")||B.e.N(s,"/api")||B.e.N(s,"/whats-new")||B.e.N(s,"/changelog")||B.e.N(s,"/ui"))return"fullstack"
if(B.e.N(s,"/client"))return"client"
if(B.e.N(s,"/mcp"))return"mcp"
if(B.e.N(s,"/ai"))return"ai"
if(B.e.N(s,"/hardware"))return"hardware"
return r},
d_(){var s=null,r=A.bk(["aria-label",this.f?"Close guide navigation":"Open guide navigation"],t.N,t.X),q=A.M(new A.i("rgba(52, 211, 153, 0.34)")),p=this.f,o=p?new A.i("rgba(52, 211, 153, 0.16)"):new A.c("color.panel",s)
q=A.b(s,B.c,s,s,s,o,s,q,s,s,s,s,s,s,s,s,s,new A.c("color.primary",s),s,s,B.d1,s,B.l,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,38,s,s,B.p,s,s,s,s,s,s,s,s,s,s,A.b(s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,B.u,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s),s,s,s,s,s,s,s,s,s,B.j,s,new A.c("radius.md",s),s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,38,s,s,s,s)
return A.bc(A.a8(p?B.a4:B.aX,s,17),B.h,q,new A.ir(this),r,B.x,B.z,B.B)},
cD(){var s=null,r=A.bk(["aria-label",this.r?"Close API navigation":"Open API navigation"],t.N,t.X),q=A.M(new A.i("rgba(56, 189, 248, 0.34)")),p=this.r,o=p?new A.i("rgba(14, 165, 233, 0.18)"):new A.c("color.panel",s)
q=A.b(s,B.c,s,s,s,o,s,q,s,s,s,s,s,s,s,s,s,new A.c("color.accent",s),s,s,B.cU,s,B.l,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,38,s,s,B.p,s,s,s,s,s,s,s,s,s,s,A.b(s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,B.u,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s),s,s,s,s,s,s,s,s,s,B.j,s,new A.c("radius.md",s),s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,38,s,s,s,s)
return A.bc(A.a8(p?B.a4:B.aW,s,17),B.h,q,new A.ik(this),r,B.x,B.z,B.B)},
q(a,b){var s=null,r=A.b(s,s,s,s,s,new A.i("rgba(255, 255, 255, 0.06)"),s,s,s,s,s,s,s,s,s,s,s,new A.c("color.text",s),s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s)
return A.aF(b,B.h,A.b(s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,new A.c("color.muted",s),s,s,s,s,s,s,s,s,s,s,s,s,s,A.b(s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,new A.aj(0,0,3,new A.i("rgba(56, 189, 248, 0.28)")),s,s,s,s,s,s,s,s,s,s,s,s,s,s,s),s,13,700,s,s,s,s,s,r,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,B.dJ,s,new A.c("radius.md",s),s,s,s,s,s,s,s,s,s,s,s,s,s,new A.b5("all 160ms ease"),s,s,s,s,s,s,s),a,s)},
d3(){var s,r,q,p,o=this,n=null,m="radius.md",l="rgba(52, 211, 153, 0.34)",k="rgba(52, 211, 153, 0.1)",j="color.primary",i="auth.user",h=A.b(n,B.c,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,B.d,n,n,n,n,n,n,n,n,n,n,n,n,10,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n),g=[]
if(o.gbB())g.push(A.aF("Write",B.h,A.b(n,n,n,n,n,new A.i(k),n,A.M(new A.i(l)),n,n,n,n,n,n,n,n,n,new A.c(j,n),n,n,n,n,B.u,n,n,n,n,n,n,n,n,n,n,13,800,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,A.b(n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,B.l,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n),n,n,n,n,n,n,n,n,n,B.P,n,new A.c(m,n),n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n),"/blog/write",n))
g.push(o.dr())
s=o.d
r=J.bf(s)
if(J.a4(r.j(s,"isAuthenticated"),!0)||B.bi.ge0()!=null){q=A.b(n,B.c,n,n,n,new A.i(k),n,A.M(new A.i(l)),n,n,n,n,n,n,n,n,n,n,n,n,n,n,B.u,n,n,n,n,n,n,n,n,n,n,n,n,8,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,A.b(n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,B.d,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n),n,n,n,n,n,n,n,n,n,B.aP,n,new A.c("radius.pill",n),n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n)
p=A.y(B.h,A.b(n,n,n,n,n,new A.i("#6ee7b7"),n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,8,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,9999,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,8,n,n,n,n))
s=r.j(s,"currentUserLabel")
s=s==null?n:J.R(s)
if(s==null){s=J.b8(B.W.bn(i),"name")
s=s==null?n:J.R(s)}if(s==null){s=J.b8(B.W.bn(i),"email")
s=s==null?n:J.R(s)}if(s==null)s="Signed in"
g.push(A.y([p,A.E(s,A.b(n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,new A.c(j,n),n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,12,800,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n))],q))}g.push(A.aF("GitHub",B.h,A.b(n,n,n,n,n,new A.i("rgba(2, 132, 199, 0.08)"),n,A.M(new A.i("rgba(2, 132, 199, 0.28)")),n,n,n,n,n,n,n,n,n,new A.c("color.accent",n),n,n,B.cV,n,n,n,n,n,n,n,n,n,n,n,n,13,800,n,n,n,n,n,A.b(n,n,n,n,n,new A.i("rgba(2, 132, 199, 0.14)"),n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n),n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,B.P,n,new A.c(m,n),n,n,n,n,n,n,n,n,n,n,n,n,n,new A.b5("all 160ms ease"),n,n,n,n,n,n,n),"https://github.com/flint-dart/flint_dart","_blank"))
g.push(A.bc("Menu",B.h,A.b(n,n,n,n,n,new A.c("color.panel",n),n,A.M(new A.i("rgba(51, 65, 85, 0.95)")),n,n,n,n,n,n,n,n,n,new A.c("color.muted",n),n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,12,800,n,n,n,n,n,n,n,n,n,n,n,A.b(n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,B.u,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n),n,n,n,n,n,n,n,n,56,n,n,n,n,n,n,n,B.aP,n,new A.c(m,n),n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n),new A.it(o),B.b,B.x,B.z,B.B))
return A.a2(g,h)},
bX(a){return new A.cc($.kb().a,new A.iz(a),null,t.ch)},
dr(){return this.bX(!1)},
d4(){var s,r,q,p=this,o=null,n="/fullstack",m="Overview",l="Features",k="Examples",j="/",i="Flint Dart Home",h="/mcp",g="Flint MCP",f="/client",e="Client SDK",d="/ai",c="AI Engine",b="/questions",a="Questions",a0="pub.dev Package",a1="Fullstack Framework",a2="radius.md",a3="color.panel",a4="color.muted",a5="color.line",a6=A.b(o,o,o,o,o,o,o,o,o,o,o,o,o,o,0,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,0,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,B.ai,o,o,0,o,o,o,o,o,o,o,o,o,0,o,o,o,o,o,o,o,o,100),a7=A.jU("button",B.h,A.bk(["type","button","aria-label","Close navigation","onClick",new A.iw(p),"style",B.ae],t.N,t.X)),a8=A.M(new A.i("rgba(71, 85, 105, 0.8)")),a9=A.b(o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,new A.aj(18,44,-28,new A.i("rgba(15, 23, 42, 0.22)")),o,o,o,o,o,o,o,o,o,o,o,o,o,o,o)
a9=A.b(o,o,o,o,o,new A.c(a3,o),o,a8,o,o,o,o,o,o,o,o,o,o,o,o,A.b(o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,new A.aj(18,54,-24,new A.i("rgba(0, 0, 0, 0.58)")),o,o,o,o,o,o,o,o,o,o,o,o,o,o,o),o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,a9,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,B.a_,B.ah,new A.c(a2,o),o,12,o,o,o,o,o,o,o,o,o,12,o,o,o,o,new A.ao("min(360px, calc(100% - 24px))"),o,o,o,o)
a8=A.b(o,B.c,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,B.d,o,o,o,o,o,o,o,o,o,o,o,o,12,o,o,o,o,o,o,B.o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o)
s=A.E("Navigation",A.b(o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,new A.c("color.text",o),o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,14,900,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o))
r=A.b(o,B.c,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,B.d,o,o,o,o,o,o,o,o,o,o,o,o,8,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o)
a8=A.a2([s,A.a2([p.bX(!0),A.bc("Close",B.h,A.b(o,o,o,o,o,new A.c(a3,o),o,A.M(new A.i("rgba(51, 65, 85, 0.95)")),o,o,o,o,o,o,o,o,o,new A.c(a4,o),o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,12,800,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,58,o,o,o,o,o,o,o,B.dF,o,new A.c(a2,o),o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o),new A.ix(p),B.b,B.x,B.z,B.B)],r)],a8)
r=A.b(o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,B.m,o,o,o,o,o,o,o,o,o,o,o,o,6,o,o,o,o,o,o,o,o,o,o,o,o,o,B.dr,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o)
s=[]
if(p.gY()==="fullstack")B.a.I(s,[A.E("FLINT FULLSTACK",B.cz),p.m(n,m),p.m("/fullstack#features",l),p.m("/fullstack/guides","Guides"),p.m("/fullstack/api","API Reference"),p.m("/fullstack/whats-new","What's New"),p.m("/fullstack/changelog","Changelog"),p.m("/fullstack/examples",k),A.y(B.h,A.b(o,o,o,o,o,new A.c(a5,o),o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,1,o,o,o,o,o,o,o,o,o,B.Q,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o)),A.E("PACKAGES",A.b(o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,new A.c(a4,o),o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,11,800,o,o,o,o,o,o,o,o,o,o,0.5,o,o,o,B.F,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o)),p.m(j,i),p.m(h,g),p.m(f,e),p.m(d,c),p.m("/blog","Blog"),p.m(b,a)])
else if(p.gY()==="mcp")B.a.I(s,[A.E("FLINT MCP SERVER",B.cM),p.m(h,m),p.m("/mcp#quickstart","Quick Start"),p.m("/mcp#oauth","OAuth 2.1 & PKCE"),p.m("/mcp#tools","Tools & OpenAPI Actions"),p.m("https://pub.dev/packages/flint_mcp",a0),A.y(B.h,A.b(o,o,o,o,o,new A.c(a5,o),o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,1,o,o,o,o,o,o,o,o,o,B.Q,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o)),p.m(j,i),p.m(n,a1),p.m(f,e),p.m(d,c)])
else if(p.gY()==="client")B.a.I(s,[A.E("FLINT CLIENT SDK",B.cg),p.m(f,m),p.m("/client#features",l),p.m("/client#caching","Caching"),p.m("/client#channels","Real-Time Channels"),p.m("https://pub.dev/packages/flint_client",a0),A.y(B.h,A.b(o,o,o,o,o,new A.c(a5,o),o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,1,o,o,o,o,o,o,o,o,o,B.Q,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o)),p.m(j,i),p.m(n,a1),p.m(h,g),p.m(d,c)])
else if(p.gY()==="ai")B.a.I(s,[A.E("FLINT AI ENGINE",B.cv),p.m(d,m),p.m("/ai#agents","Agents & Workflows"),p.m("/ai#tools","Tool Policies"),p.m("/ai#chat","Streaming Chat"),p.m("https://pub.dev/packages/flint_ai",a0),A.y(B.h,A.b(o,o,o,o,o,new A.c(a5,o),o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,1,o,o,o,o,o,o,o,o,o,B.Q,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o)),p.m(j,i),p.m(n,a1),p.m(h,g),p.m(f,e)])
else if(p.gY()==="hardware")B.a.I(s,[A.E("FLINT HARDWARE (R&D)",B.ct),p.m("/hardware",m),p.m("/hardware#sensors","Sensors & IMU"),p.m("/hardware#statemachine","State Machine"),p.m("/hardware#wokwi","Wokwi Simulator"),p.m("https://pub.dev/packages/flint_hardware",a0),A.y(B.h,A.b(o,o,o,o,o,new A.c(a5,o),o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,1,o,o,o,o,o,o,o,o,o,B.Q,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o)),p.m(j,i),p.m(n,a1),p.m(h,g),p.m(f,e),p.m(d,c)])
else{q=[p.m(j,"Flint Dart"),p.m(n,"Fullstack"),p.m("/guides","Guides"),p.m("/api","API"),p.m(h,"MCP"),p.m(f,"Client"),p.m(d,"AI"),p.m("/examples",k),p.m("/blog","Blog"),p.m(b,a)]
if(p.gbB())q.push(p.m("/blog/write","Write Blog Post"))
B.a.I(s,q)}return A.y([a7,A.y([a8,A.y(s,r)],a9)],a6)},
cZ(){var s,r,q=null,p="radius.md",o="color.panel",n=A.b(q,q,q,q,q,q,q,q,q,q,q,q,q,q,0,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,0,q,q,q,q,q,q,q,q,A.b(q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,B.u,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q),q,q,q,q,q,q,q,q,q,q,B.ai,q,q,0,q,q,q,q,q,q,q,q,q,0,q,q,q,q,q,q,q,q,100),m=t.N,l=A.jU("button",B.h,A.bk(["type","button","aria-label","Close guide navigation","onClick",new A.io(this),"style",B.ae],m,t.X)),k=A.M(new A.i("rgba(71, 85, 105, 0.8)")),j=A.b(q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,new A.aj(18,44,-28,new A.i("rgba(15, 23, 42, 0.22)")),q,q,q,q,q,q,q,q,q,q,q,q,q,q,q)
j=A.b(q,q,q,q,q,new A.c(o,q),q,k,q,q,q,q,q,q,q,q,q,q,q,q,A.b(q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,new A.aj(18,54,-24,new A.i("rgba(0, 0, 0, 0.58)")),q,q,q,q,q,q,q,q,q,q,q,q,q,q,q),q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,16,q,q,j,q,q,q,new A.ao("calc(100vh - 104px)"),q,q,q,q,q,q,q,B.a5,q,q,q,B.j,B.ah,new A.c(p,q),q,16,q,q,q,q,q,q,q,q,q,82,q,q,q,q,q,q,q,q,q)
k=A.b(q,B.c,q,q,q,q,q,q,A.as(new A.i("rgba(30, 41, 59, 1)"),"solid",1),q,q,q,q,q,q,q,q,q,q,q,q,q,B.d,q,q,q,q,q,q,q,q,q,q,q,q,12,q,q,q,q,q,q,B.o,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,new A.z(14,14,14,14),q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q)
s=A.b(q,B.c,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,B.d,q,q,q,q,q,q,q,q,q,q,q,q,8,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q)
s=A.a2([A.a8(B.aX,B.Y,16),A.E("Guides",A.b(q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,new A.c("color.text",q),q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,14,900,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q))],s)
r=A.b(q,B.c,q,q,q,new A.c(o,q),q,A.M(new A.i("rgba(51, 65, 85, 0.95)")),q,q,q,q,q,q,q,q,q,new A.c("color.muted",q),q,q,q,q,B.l,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,34,q,q,B.p,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,B.j,q,new A.c(p,q),q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,34,q,q,q,q)
k=A.a2([s,A.bc(A.a8(B.a4,q,16),B.h,r,new A.ip(this),B.hK,B.x,B.z,B.B)],k)
r=A.b(q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,new A.z(14,14,14,14),q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q)
s=J.b8(this.d,"initialSection")
s=s==null?q:J.R(s)
if(s==null)s="introduction"
m=A.ad(m,t.y)
if(B.a.G(B.fK,s))m.l(0,"start",!0)
if(B.a.G(B.fR,s))m.l(0,"routing",!0)
if(B.a.G(B.fN,s))m.l(0,"middleware",!0)
if(B.a.G(B.fz,s))m.l(0,"auth",!0)
if(B.a.G(B.fb,s))m.l(0,"data",!0)
if(B.a.G(B.fA,s))m.l(0,"ui",!0)
if(B.a.G(B.fe,s))m.l(0,"background",!0)
if(B.a.G(B.fq,s))m.l(0,"reference",!0)
return A.y([l,A.y([k,A.y([new A.ea(s,!0,m,q)],r)],j)],n)},
cC(){var s,r,q=null,p="radius.md",o="color.panel",n=A.b(q,q,q,q,q,q,q,q,q,q,q,q,q,q,0,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,0,q,q,q,q,q,q,q,q,A.b(q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,B.u,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q),q,q,q,q,q,q,q,q,q,q,B.ai,q,q,0,q,q,q,q,q,q,q,q,q,0,q,q,q,q,q,q,q,q,100),m=A.jU("button",B.h,A.bk(["type","button","aria-label","Close API navigation","onClick",new A.ih(this),"style",B.ae],t.N,t.X)),l=A.M(new A.i("rgba(71, 85, 105, 0.8)")),k=A.b(q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,new A.aj(18,44,-28,new A.i("rgba(15, 23, 42, 0.22)")),q,q,q,q,q,q,q,q,q,q,q,q,q,q,q)
k=A.b(q,q,q,q,q,new A.c(o,q),q,l,q,q,q,q,q,q,q,q,q,q,q,q,A.b(q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,new A.aj(18,54,-24,new A.i("rgba(0, 0, 0, 0.58)")),q,q,q,q,q,q,q,q,q,q,q,q,q,q,q),q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,16,q,q,k,q,q,q,new A.ao("calc(100vh - 104px)"),q,q,q,q,q,q,q,B.a5,q,q,q,B.j,B.ah,new A.c(p,q),q,16,q,q,q,q,q,q,q,q,q,82,q,q,q,q,q,q,q,q,q)
l=A.b(q,B.c,q,q,q,q,q,q,A.as(new A.i("rgba(30, 41, 59, 1)"),"solid",1),q,q,q,q,q,q,q,q,q,q,q,q,q,B.d,q,q,q,q,q,q,q,q,q,q,q,q,12,q,q,q,q,q,q,B.o,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,new A.z(14,14,14,14),q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q)
s=A.b(q,B.c,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,B.d,q,q,q,q,q,q,q,q,q,q,q,q,8,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q)
s=A.a2([A.a8(B.aW,B.a7,16),A.E("API",A.b(q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,new A.c("color.text",q),q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,14,900,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q))],s)
r=A.b(q,B.c,q,q,q,new A.c(o,q),q,A.M(new A.i("rgba(51, 65, 85, 0.95)")),q,q,q,q,q,q,q,q,q,new A.c("color.muted",q),q,q,q,q,B.l,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,34,q,q,B.p,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,B.j,q,new A.c(p,q),q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,34,q,q,q,q)
l=A.a2([s,A.bc(A.a8(B.a4,q,16),B.h,r,new A.ii(this),B.hJ,B.x,B.z,B.B)],l)
r=A.b(q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,new A.z(14,14,14,14),q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q)
s=J.b8(this.d,"initialSection")
s=s==null?q:J.R(s)
return A.y([m,A.y([l,A.y([new A.dB(s==null?"flint-class":s,!0,q)],r)],k)],n)},
m(a,b){var s=null
return A.aF(b,B.h,A.b(s,s,s,s,s,new A.c("color.panel",s),s,s,s,s,s,s,s,s,s,s,s,new A.c("color.muted",s),s,s,s,s,B.t,s,s,s,s,s,s,s,s,s,s,14,800,s,s,s,s,s,A.b(s,s,s,s,s,new A.i("rgba(255, 255, 255, 0.07)"),s,s,s,s,s,s,s,s,s,s,s,new A.c("color.text",s),s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s),s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,B.dh,s,new A.c("radius.md",s),s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s),a,s)}}
A.ir.prototype={
$1(a){var s
A.aq(a)
s=this.a
return s.K(new A.iq(s))},
$S:1}
A.iq.prototype={
$0(){var s=this.a
s.e=!1
s.f=!s.f},
$S:0}
A.ik.prototype={
$1(a){var s
A.aq(a)
s=this.a
return s.K(new A.ij(s))},
$S:1}
A.ij.prototype={
$0(){var s=this.a
s.f=s.e=!1
s.r=!s.r},
$S:0}
A.it.prototype={
$1(a){var s
A.aq(a)
s=this.a
return s.K(new A.is(s))},
$S:1}
A.is.prototype={
$0(){var s=this.a
s.r=s.f=!1
s.e=!0},
$S:0}
A.iz.prototype={
$1(a){var s=null,r=t.W.a(a)===B.y,q=r?"Switch to light mode":"Switch to dark mode",p=A.bk(["aria-label",q,"title",q],t.N,t.X),o=this.a,n=o?B.aj:38,m=o?B.aL:B.j,l=A.M(new A.c("color.line",s)),k=o?8:s
n=A.b(s,B.c,s,s,s,new A.c("color.panel",s),s,l,s,s,s,s,s,s,s,s,s,new A.c("color.text",s),s,s,s,s,B.l,s,s,s,s,s,s,s,s,s,s,s,s,k,s,s,s,38,A.b(s,s,s,s,s,new A.c("color.panelStrong",s),s,s,s,s,s,s,s,s,s,s,s,new A.c("color.primary",s),s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s),s,B.p,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,m,s,new A.c("radius.md",s),s,s,s,s,s,s,s,s,s,s,s,s,s,new A.b5("all 160ms ease"),s,s,n,s,s,s,s)
m=[A.a8(r?B.eo:B.eq,s,17)]
if(o){o=r?"Light mode":"Dark mode"
m.push(A.E(o,A.b(s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,12,800,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s)))}return A.bc(s,m,n,new A.iy(),p,B.x,B.z,B.B)},
$S:35}
A.iy.prototype={
$1(a){var s,r,q,p
A.aq(a)
s=$.kb()
r=s.a
q=r.a===B.y?B.R:B.y
r.a=r.$ti.c.a(q)
r.cj()
p=s.c
if(s.b!=null&&p!=null&&p.length!==0)A.m(A.m(v.G.window).localStorage).setItem(p,q.c)
s.bx(q)
return q},
$S:1}
A.iw.prototype={
$1(a){var s=this.a
return s.K(new A.iv(s))},
$S:2}
A.iv.prototype={
$0(){return this.a.e=!1},
$S:0}
A.ix.prototype={
$1(a){var s
A.aq(a)
s=this.a
return s.K(new A.iu(s))},
$S:1}
A.iu.prototype={
$0(){return this.a.e=!1},
$S:0}
A.io.prototype={
$1(a){var s=this.a
return s.K(new A.im(s))},
$S:2}
A.im.prototype={
$0(){return this.a.f=!1},
$S:0}
A.ip.prototype={
$1(a){var s
A.aq(a)
s=this.a
return s.K(new A.il(s))},
$S:1}
A.il.prototype={
$0(){return this.a.f=!1},
$S:0}
A.ih.prototype={
$1(a){var s=this.a
return s.K(new A.ig(s))},
$S:2}
A.ig.prototype={
$0(){return this.a.r=!1},
$S:0}
A.ii.prototype={
$1(a){var s
A.aq(a)
s=this.a
return s.K(new A.ie(s))},
$S:1}
A.ie.prototype={
$0(){return this.a.r=!1},
$S:0}
A.cY.prototype={
aM(a){t.bt.a(a)
this.sdV(a.y)
this.z=a.z},
W(){var s=$.mm(),r=this.y
return A.y([new A.eC(r,null),new A.e1(r,null),A.y([this.z],B.cu),new A.e6(null)],s)},
sdV(a){this.y=t.P.a(a)}}
A.kd.prototype={}
A.j8.prototype={}
A.d6.prototype={$in7:1}
A.j9.prototype={
$1(a){return this.a.$1(A.m(a))},
$S:8}
A.k0.prototype={
$1(a){return new A.c3(t.P.a(a),null)},
$S:36};(function aliases(){var s=J.c4.prototype
s.cv=s.i
s=J.bw.prototype
s.cw=s.i
s=A.h.prototype
s.bv=s.bo
s=A.a7.prototype
s.cu=s.bg
s.ct=s.b8})();(function installTearOffs(){var s=hunkHelpers._static_1,r=hunkHelpers._static_0,q=hunkHelpers._instance_0u,p=hunkHelpers.installStaticTearOff
s(A,"oA","ng",7)
s(A,"oB","nh",7)
s(A,"oC","ni",7)
r(A,"lR","or",0)
s(A,"oH","nM",15)
q(A.a7.prototype,"gbe","af",0)
q(A.aa.prototype,"gbe","af",0)
s(A,"kG","p3",38)
q(A.cc.prototype,"gbe","af",0)
s(A,"m1","nU",39)
p(A,"p1",1,null,["$2$unitlessNumber","$1"],["t",function(a){return A.t(a,!1)}],26,0)})();(function inheritance(){var s=hunkHelpers.mixin,r=hunkHelpers.inherit,q=hunkHelpers.inheritMany
r(A.D,null)
q(A.D,[A.kh,J.c4,A.cW,J.bF,A.X,A.n,A.iH,A.h,A.bl,A.cN,A.d2,A.aw,A.d0,A.bp,A.cu,A.br,A.bS,A.bx,A.iY,A.iA,A.cA,A.dk,A.K,A.i6,A.cL,A.bN,A.cK,A.cG,A.db,A.fj,A.eY,A.fZ,A.b4,A.fx,A.jt,A.jr,A.fk,A.ap,A.aT,A.fn,A.bQ,A.a5,A.fl,A.eW,A.fX,A.j_,A.fH,A.da,A.dM,A.dQ,A.jo,A.cz,A.j7,A.eF,A.cZ,A.ja,A.hM,A.P,A.am,A.h1,A.cd,A.dZ,A.hv,A.A,A.cB,A.hp,A.hz,A.d4,A.fh,A.N,A.cC,A.e3,A.d7,A.eT,A.cr,A.i,A.l,A.e8,A.hq,A.bv,A.Y,A.f6,A.c,A.e4,A.hL,A.ac,A.bm,A.iD,A.z,A.ao,A.e9,A.aE,A.ba,A.aj,A.aL,A.iP,A.e5,A.hr,A.iG,A.hw,A.eG,A.iV,A.hy,A.iX,A.b5,A.kn,A.ai,A.J,A.hK,A.fz,A.d8,A.fA,A.kd,A.d6])
q(J.c4,[J.eg,J.cE,J.a,J.c5,J.c6,J.cF,J.bL])
q(J.a,[J.bw,J.O,A.c8,A.cQ,A.j,A.dz,A.cq,A.b2,A.T,A.fp,A.av,A.dU,A.dV,A.fq,A.cy,A.fs,A.dX,A.fv,A.aD,A.eb,A.fB,A.eo,A.ep,A.fI,A.fJ,A.aG,A.fK,A.fM,A.aH,A.fQ,A.fS,A.aJ,A.fT,A.aK,A.fW,A.ax,A.h3,A.f7,A.aN,A.h5,A.fa,A.fe,A.h9,A.hb,A.hd,A.hf,A.hh,A.aU,A.fF,A.aV,A.fO,A.eJ,A.h_,A.aX,A.h7,A.dH,A.fm])
q(J.bw,[J.eH,J.ce,J.bi])
r(J.ef,A.cW)
r(J.i1,J.O)
q(J.cF,[J.cD,J.eh])
q(A.X,[A.ek,A.bn,A.ei,A.fd,A.eP,A.fu,A.cH,A.dF,A.bh,A.d1,A.fc,A.bP,A.dP])
r(A.cf,A.n)
r(A.ct,A.cf)
q(A.h,[A.q,A.ae,A.au,A.d9,A.fi,A.fY,A.ci])
q(A.q,[A.at,A.bM,A.i7,A.V])
r(A.bG,A.ae)
q(A.at,[A.a_,A.fE])
q(A.bp,[A.cg,A.ch])
r(A.x,A.cg)
r(A.Q,A.ch)
q(A.br,[A.dL,A.dK,A.f1,A.jV,A.jX,A.j4,A.j3,A.jx,A.jj,A.iN,A.j2,A.i9,A.hF,A.hG,A.hB,A.hC,A.hE,A.k2,A.jZ,A.k_,A.k7,A.k8,A.jF,A.jG,A.jH,A.jI,A.jJ,A.jM,A.jN,A.jA,A.jB,A.iK,A.iQ,A.iR,A.iE,A.k3,A.k4,A.hx,A.iS,A.iT,A.i0,A.hP,A.hQ,A.i_,A.hY,A.hZ,A.ir,A.ik,A.it,A.iz,A.iy,A.iw,A.ix,A.io,A.ip,A.ih,A.ii,A.j9,A.k0])
q(A.dL,[A.hu,A.i2,A.jW,A.jy,A.jK,A.jk,A.ia,A.jp,A.ic,A.id,A.iF,A.iM,A.ho,A.hA,A.jP,A.jw,A.hs])
r(A.B,A.cu)
q(A.bx,[A.cv,A.dh])
r(A.c1,A.cv)
r(A.cT,A.bn)
q(A.f1,[A.eU,A.c_])
q(A.K,[A.bj,A.fD])
q(A.cQ,[A.et,A.c9])
q(A.c9,[A.dd,A.df])
r(A.de,A.dd)
r(A.cO,A.de)
r(A.dg,A.df)
r(A.cP,A.dg)
q(A.cO,[A.eu,A.ev])
q(A.cP,[A.ew,A.ex,A.ey,A.ez,A.eA,A.cR,A.eB])
r(A.dn,A.fu)
q(A.dK,[A.j5,A.j6,A.js,A.jb,A.jf,A.je,A.jd,A.jc,A.ji,A.jh,A.jg,A.iO,A.j1,A.j0,A.jE,A.hJ,A.hD,A.hI,A.hH,A.jO,A.iL,A.iJ,A.hO,A.hV,A.hW,A.hU,A.hS,A.hT,A.hR,A.hX,A.iq,A.ij,A.is,A.iv,A.iu,A.im,A.il,A.ig,A.ie])
r(A.d3,A.fn)
r(A.bT,A.dh)
r(A.ej,A.cH)
r(A.i3,A.dM)
q(A.dQ,[A.i5,A.i4])
r(A.jn,A.jo)
q(A.bh,[A.cU,A.ee])
q(A.j,[A.I,A.e0,A.aI,A.di,A.aM,A.ay,A.dl,A.ff,A.dJ,A.bq])
q(A.I,[A.v,A.bd])
r(A.w,A.v)
q(A.w,[A.dA,A.dC,A.e7,A.eQ,A.d_])
r(A.dR,A.b2)
r(A.c2,A.fp)
q(A.av,[A.dS,A.dT])
r(A.fr,A.fq)
r(A.cx,A.fr)
r(A.ft,A.fs)
r(A.dW,A.ft)
r(A.aB,A.cq)
r(A.fw,A.fv)
r(A.e_,A.fw)
r(A.fC,A.fB)
r(A.bK,A.fC)
r(A.eq,A.fI)
r(A.er,A.fJ)
r(A.fL,A.fK)
r(A.es,A.fL)
r(A.fN,A.fM)
r(A.cS,A.fN)
r(A.fR,A.fQ)
r(A.eI,A.fR)
r(A.eO,A.fS)
r(A.dj,A.di)
r(A.eR,A.dj)
r(A.fU,A.fT)
r(A.eS,A.fU)
r(A.eV,A.fW)
r(A.h4,A.h3)
r(A.f2,A.h4)
r(A.dm,A.dl)
r(A.f3,A.dm)
r(A.h6,A.h5)
r(A.f9,A.h6)
r(A.ha,A.h9)
r(A.fo,A.ha)
r(A.d5,A.cy)
r(A.hc,A.hb)
r(A.fy,A.hc)
r(A.he,A.hd)
r(A.dc,A.he)
r(A.hg,A.hf)
r(A.fV,A.hg)
r(A.hi,A.hh)
r(A.h2,A.hi)
r(A.fG,A.fF)
r(A.el,A.fG)
r(A.fP,A.fO)
r(A.eD,A.fP)
r(A.h0,A.h_)
r(A.eX,A.h0)
r(A.h8,A.h7)
r(A.fb,A.h8)
r(A.dI,A.fm)
r(A.eE,A.bq)
q(A.N,[A.a7,A.bt,A.bI,A.al,A.bH])
q(A.a7,[A.aa,A.e1,A.eC])
q(A.aa,[A.cc,A.dB,A.ea,A.c3,A.e6,A.cY])
r(A.fg,A.cr)
r(A.en,A.fg)
q(A.j7,[A.bb,A.aC,A.bs,A.e2,A.co,A.cI,A.ca,A.iU,A.f8,A.dO,A.cs])
q(A.al,[A.c0,A.iI,A.ec,A.dN,A.cw,A.ed,A.em,A.eN])
r(A.j8,A.eW)
s(A.cf,A.d0)
s(A.dd,A.n)
s(A.de,A.aw)
s(A.df,A.n)
s(A.dg,A.aw)
s(A.fp,A.hv)
s(A.fq,A.n)
s(A.fr,A.A)
s(A.fs,A.n)
s(A.ft,A.A)
s(A.fv,A.n)
s(A.fw,A.A)
s(A.fB,A.n)
s(A.fC,A.A)
s(A.fI,A.K)
s(A.fJ,A.K)
s(A.fK,A.n)
s(A.fL,A.A)
s(A.fM,A.n)
s(A.fN,A.A)
s(A.fQ,A.n)
s(A.fR,A.A)
s(A.fS,A.K)
s(A.di,A.n)
s(A.dj,A.A)
s(A.fT,A.n)
s(A.fU,A.A)
s(A.fW,A.K)
s(A.h3,A.n)
s(A.h4,A.A)
s(A.dl,A.n)
s(A.dm,A.A)
s(A.h5,A.n)
s(A.h6,A.A)
s(A.h9,A.n)
s(A.ha,A.A)
s(A.hb,A.n)
s(A.hc,A.A)
s(A.hd,A.n)
s(A.he,A.A)
s(A.hf,A.n)
s(A.hg,A.A)
s(A.hh,A.n)
s(A.hi,A.A)
s(A.fF,A.n)
s(A.fG,A.A)
s(A.fO,A.n)
s(A.fP,A.A)
s(A.h_,A.n)
s(A.h0,A.A)
s(A.h7,A.n)
s(A.h8,A.A)
s(A.fm,A.K)})()
var v={G:typeof self!="undefined"?self:globalThis,typeUniverse:{eC:new Map(),tR:{},eT:{},tPV:{},sEA:[]},mangledGlobalNames:{p:"int",S:"double",ar:"num",e:"String",a0:"bool",am:"Null",u:"List",D:"Object",a1:"Map",k:"JSObject"},mangledNames:{},types:["~()","~(D)","~(@)","a0(e)","~(e,@)","e(P<e,D?>)","a0(P<e,D?>)","~(~())","~(k)","am(k)","am(@)","am()","P<e,@>(@,@)","a0(N)","~(D?,D?)","@(@)","~(e,D?)","~(e,e)","am(D,by)","~(p,@)","am(@,by)","e(e?)","e(P<e,l>)","e(P<aC,l>)","e(P<bb,l>)","b3<~>(cC,p)","e(D?{unitlessNumber:a0})","@(@,e)","am(~())","e(ac)","e(aL)","e(b5)","al(J)","a0(+(e,e))","b3<~>()","c0(aC)","c3(a1<e,@>)","@(e)","N(D?)","e(D)","a0(e?)"],interceptorsByTag:null,leafTags:null,arrayRti:Symbol("$ti"),rttc:{"2;":(a,b)=>c=>c instanceof A.x&&a.b(c.a)&&b.b(c.b),"3;":(a,b,c)=>d=>d instanceof A.Q&&a.b(d.a)&&b.b(d.b)&&c.b(d.c)}}
A.nA(v.typeUniverse,JSON.parse('{"eH":"bw","ce":"bw","bi":"bw","p7":"a","po":"a","pn":"a","p9":"bq","p8":"j","pu":"j","pw":"j","pr":"v","pa":"w","ps":"w","pp":"I","pm":"I","pK":"ay","pd":"bd","pz":"bd","pq":"bK","pe":"T","pg":"b2","pi":"ax","pj":"av","pf":"av","ph":"av","pt":"c8","eg":{"a0":[],"U":[]},"cE":{"U":[]},"a":{"k":[]},"bw":{"k":[]},"O":{"u":["1"],"q":["1"],"k":[],"h":["1"]},"ef":{"cW":[]},"i1":{"O":["1"],"u":["1"],"q":["1"],"k":[],"h":["1"]},"bF":{"a3":["1"]},"cF":{"S":[],"ar":[]},"cD":{"S":[],"p":[],"ar":[],"U":[]},"eh":{"S":[],"ar":[],"U":[]},"bL":{"e":[],"iC":[],"U":[]},"ek":{"X":[]},"ct":{"n":["p"],"d0":["p"],"u":["p"],"q":["p"],"h":["p"],"n.E":"p"},"q":{"h":["1"]},"at":{"q":["1"],"h":["1"]},"bl":{"a3":["1"]},"ae":{"h":["2"],"h.E":"2"},"bG":{"ae":["1","2"],"q":["2"],"h":["2"],"h.E":"2"},"cN":{"a3":["2"]},"a_":{"at":["2"],"q":["2"],"h":["2"],"h.E":"2","at.E":"2"},"au":{"h":["1"],"h.E":"1"},"d2":{"a3":["1"]},"cf":{"n":["1"],"d0":["1"],"u":["1"],"q":["1"],"h":["1"]},"x":{"cg":[],"bp":[]},"Q":{"ch":[],"bp":[]},"cu":{"a1":["1","2"]},"B":{"cu":["1","2"],"a1":["1","2"]},"d9":{"h":["1"],"h.E":"1"},"bS":{"a3":["1"]},"cv":{"bx":["1"],"cX":["1"],"q":["1"],"h":["1"]},"c1":{"cv":["1"],"bx":["1"],"cX":["1"],"q":["1"],"h":["1"]},"cT":{"bn":[],"X":[]},"ei":{"X":[]},"fd":{"X":[]},"dk":{"by":[]},"br":{"bu":[]},"dK":{"bu":[]},"dL":{"bu":[]},"f1":{"bu":[]},"eU":{"bu":[]},"c_":{"bu":[]},"eP":{"X":[]},"bj":{"K":["1","2"],"l4":["1","2"],"a1":["1","2"],"K.K":"1","K.V":"2"},"bM":{"q":["1"],"h":["1"],"h.E":"1"},"cL":{"a3":["1"]},"i7":{"q":["1"],"h":["1"],"h.E":"1"},"bN":{"a3":["1"]},"V":{"q":["P<1,2>"],"h":["P<1,2>"],"h.E":"P<1,2>"},"cK":{"a3":["P<1,2>"]},"cg":{"bp":[]},"ch":{"bp":[]},"cG":{"n4":[],"iC":[]},"db":{"cV":[],"c7":[]},"fi":{"h":["cV"],"h.E":"cV"},"fj":{"a3":["cV"]},"eY":{"c7":[]},"fY":{"h":["c7"],"h.E":"c7"},"fZ":{"a3":["c7"]},"c8":{"k":[],"U":[]},"cQ":{"k":[]},"et":{"k":[],"U":[]},"c9":{"H":["1"],"k":[]},"cO":{"n":["S"],"u":["S"],"H":["S"],"q":["S"],"k":[],"h":["S"],"aw":["S"]},"cP":{"n":["p"],"u":["p"],"H":["p"],"q":["p"],"k":[],"h":["p"],"aw":["p"]},"eu":{"n":["S"],"u":["S"],"H":["S"],"q":["S"],"k":[],"h":["S"],"aw":["S"],"U":[],"n.E":"S"},"ev":{"n":["S"],"u":["S"],"H":["S"],"q":["S"],"k":[],"h":["S"],"aw":["S"],"U":[],"n.E":"S"},"ew":{"n":["p"],"u":["p"],"H":["p"],"q":["p"],"k":[],"h":["p"],"aw":["p"],"U":[],"n.E":"p"},"ex":{"n":["p"],"u":["p"],"H":["p"],"q":["p"],"k":[],"h":["p"],"aw":["p"],"U":[],"n.E":"p"},"ey":{"n":["p"],"u":["p"],"H":["p"],"q":["p"],"k":[],"h":["p"],"aw":["p"],"U":[],"n.E":"p"},"ez":{"n":["p"],"u":["p"],"H":["p"],"q":["p"],"k":[],"h":["p"],"aw":["p"],"U":[],"n.E":"p"},"eA":{"n":["p"],"u":["p"],"H":["p"],"q":["p"],"k":[],"h":["p"],"aw":["p"],"U":[],"n.E":"p"},"cR":{"n":["p"],"u":["p"],"H":["p"],"q":["p"],"k":[],"h":["p"],"aw":["p"],"U":[],"n.E":"p"},"eB":{"n":["p"],"u":["p"],"H":["p"],"q":["p"],"k":[],"h":["p"],"aw":["p"],"U":[],"n.E":"p"},"fu":{"X":[]},"dn":{"bn":[],"X":[]},"ap":{"a3":["1"]},"ci":{"h":["1"],"h.E":"1"},"aT":{"X":[]},"d3":{"fn":["1"]},"a5":{"b3":["1"]},"bT":{"bx":["1"],"l5":["1"],"cX":["1"],"q":["1"],"h":["1"]},"da":{"a3":["1"]},"n":{"u":["1"],"q":["1"],"h":["1"]},"K":{"a1":["1","2"]},"bx":{"cX":["1"],"q":["1"],"h":["1"]},"dh":{"bx":["1"],"cX":["1"],"q":["1"],"h":["1"]},"fD":{"K":["e","@"],"a1":["e","@"],"K.K":"e","K.V":"@"},"fE":{"at":["e"],"q":["e"],"h":["e"],"h.E":"e","at.E":"e"},"cH":{"X":[]},"ej":{"X":[]},"S":{"ar":[]},"p":{"ar":[]},"u":{"q":["1"],"h":["1"]},"cV":{"c7":[]},"e":{"iC":[]},"dF":{"X":[]},"bn":{"X":[]},"bh":{"X":[]},"cU":{"X":[]},"ee":{"X":[]},"d1":{"X":[]},"fc":{"X":[]},"bP":{"X":[]},"dP":{"X":[]},"eF":{"X":[]},"cZ":{"X":[]},"h1":{"by":[]},"cd":{"n8":[]},"T":{"k":[]},"aB":{"k":[]},"aD":{"k":[]},"aG":{"k":[]},"I":{"k":[]},"aH":{"k":[]},"aI":{"k":[]},"aJ":{"k":[]},"aK":{"k":[]},"ax":{"k":[]},"aM":{"k":[]},"ay":{"k":[]},"aN":{"k":[]},"w":{"I":[],"k":[]},"dz":{"k":[]},"dA":{"I":[],"k":[]},"dC":{"I":[],"k":[]},"cq":{"k":[]},"bd":{"I":[],"k":[]},"dR":{"k":[]},"c2":{"k":[]},"av":{"k":[]},"b2":{"k":[]},"dS":{"k":[]},"dT":{"k":[]},"dU":{"k":[]},"dV":{"k":[]},"cx":{"n":["be<ar>"],"A":["be<ar>"],"u":["be<ar>"],"H":["be<ar>"],"q":["be<ar>"],"k":[],"h":["be<ar>"],"A.E":"be<ar>","n.E":"be<ar>"},"cy":{"be":["ar"],"k":[]},"dW":{"n":["e"],"A":["e"],"u":["e"],"H":["e"],"q":["e"],"k":[],"h":["e"],"A.E":"e","n.E":"e"},"dX":{"k":[]},"v":{"I":[],"k":[]},"j":{"k":[]},"e_":{"n":["aB"],"A":["aB"],"u":["aB"],"H":["aB"],"q":["aB"],"k":[],"h":["aB"],"A.E":"aB","n.E":"aB"},"e0":{"k":[]},"e7":{"I":[],"k":[]},"eb":{"k":[]},"bK":{"n":["I"],"A":["I"],"u":["I"],"H":["I"],"q":["I"],"k":[],"h":["I"],"A.E":"I","n.E":"I"},"eo":{"k":[]},"ep":{"k":[]},"eq":{"K":["e","@"],"k":[],"a1":["e","@"],"K.K":"e","K.V":"@"},"er":{"K":["e","@"],"k":[],"a1":["e","@"],"K.K":"e","K.V":"@"},"es":{"n":["aG"],"A":["aG"],"u":["aG"],"H":["aG"],"q":["aG"],"k":[],"h":["aG"],"A.E":"aG","n.E":"aG"},"cS":{"n":["I"],"A":["I"],"u":["I"],"H":["I"],"q":["I"],"k":[],"h":["I"],"A.E":"I","n.E":"I"},"eI":{"n":["aH"],"A":["aH"],"u":["aH"],"H":["aH"],"q":["aH"],"k":[],"h":["aH"],"A.E":"aH","n.E":"aH"},"eO":{"K":["e","@"],"k":[],"a1":["e","@"],"K.K":"e","K.V":"@"},"eQ":{"I":[],"k":[]},"eR":{"n":["aI"],"A":["aI"],"u":["aI"],"H":["aI"],"q":["aI"],"k":[],"h":["aI"],"A.E":"aI","n.E":"aI"},"eS":{"n":["aJ"],"A":["aJ"],"u":["aJ"],"H":["aJ"],"q":["aJ"],"k":[],"h":["aJ"],"A.E":"aJ","n.E":"aJ"},"eV":{"K":["e","e"],"k":[],"a1":["e","e"],"K.K":"e","K.V":"e"},"d_":{"I":[],"k":[]},"f2":{"n":["ay"],"A":["ay"],"u":["ay"],"H":["ay"],"q":["ay"],"k":[],"h":["ay"],"A.E":"ay","n.E":"ay"},"f3":{"n":["aM"],"A":["aM"],"u":["aM"],"H":["aM"],"q":["aM"],"k":[],"h":["aM"],"A.E":"aM","n.E":"aM"},"f7":{"k":[]},"f9":{"n":["aN"],"A":["aN"],"u":["aN"],"H":["aN"],"q":["aN"],"k":[],"h":["aN"],"A.E":"aN","n.E":"aN"},"fa":{"k":[]},"fe":{"k":[]},"ff":{"k":[]},"fo":{"n":["T"],"A":["T"],"u":["T"],"H":["T"],"q":["T"],"k":[],"h":["T"],"A.E":"T","n.E":"T"},"d5":{"be":["ar"],"k":[]},"fy":{"n":["aD?"],"A":["aD?"],"u":["aD?"],"H":["aD?"],"q":["aD?"],"k":[],"h":["aD?"],"A.E":"aD?","n.E":"aD?"},"dc":{"n":["I"],"A":["I"],"u":["I"],"H":["I"],"q":["I"],"k":[],"h":["I"],"A.E":"I","n.E":"I"},"fV":{"n":["aK"],"A":["aK"],"u":["aK"],"H":["aK"],"q":["aK"],"k":[],"h":["aK"],"A.E":"aK","n.E":"aK"},"h2":{"n":["ax"],"A":["ax"],"u":["ax"],"H":["ax"],"q":["ax"],"k":[],"h":["ax"],"A.E":"ax","n.E":"ax"},"cB":{"a3":["1"]},"aU":{"k":[]},"aV":{"k":[]},"aX":{"k":[]},"el":{"n":["aU"],"A":["aU"],"u":["aU"],"q":["aU"],"k":[],"h":["aU"],"A.E":"aU","n.E":"aU"},"eD":{"n":["aV"],"A":["aV"],"u":["aV"],"q":["aV"],"k":[],"h":["aV"],"A.E":"aV","n.E":"aV"},"eJ":{"k":[]},"eX":{"n":["e"],"A":["e"],"u":["e"],"q":["e"],"k":[],"h":["e"],"A.E":"e","n.E":"e"},"fb":{"n":["aX"],"A":["aX"],"u":["aX"],"q":["aX"],"k":[],"h":["aX"],"A.E":"aX","n.E":"aX"},"dH":{"k":[]},"dI":{"K":["e","@"],"k":[],"a1":["e","@"],"K.K":"e","K.V":"@"},"dJ":{"k":[]},"bq":{"k":[]},"eE":{"k":[]},"a7":{"N":[]},"aa":{"a7":[],"N":[]},"al":{"N":[]},"bt":{"N":[]},"bI":{"N":[]},"bH":{"N":[]},"cc":{"aa":["@"],"a7":[],"N":[],"aa.0":"@"},"en":{"cr":[]},"fg":{"cr":[]},"c0":{"N":[]},"iI":{"N":[]},"ec":{"N":[]},"dN":{"N":[]},"cw":{"N":[]},"ed":{"N":[]},"em":{"N":[]},"eN":{"N":[]},"dB":{"aa":["@"],"a7":[],"N":[],"aa.0":"@"},"ea":{"aa":["@"],"a7":[],"N":[],"aa.0":"@"},"c3":{"aa":["@"],"a7":[],"N":[],"aa.0":"@"},"e1":{"a7":[],"N":[]},"e6":{"aa":["@"],"a7":[],"N":[],"aa.0":"@"},"eC":{"a7":[],"N":[]},"cY":{"aa":["@"],"a7":[],"N":[],"aa.0":"@"},"j8":{"eW":["1"]},"d6":{"n7":["1"]},"mQ":{"u":["p"],"q":["p"],"h":["p"]},"ne":{"u":["p"],"q":["p"],"h":["p"]},"nd":{"u":["p"],"q":["p"],"h":["p"]},"mO":{"u":["p"],"q":["p"],"h":["p"]},"nb":{"u":["p"],"q":["p"],"h":["p"]},"mP":{"u":["p"],"q":["p"],"h":["p"]},"nc":{"u":["p"],"q":["p"],"h":["p"]},"mM":{"u":["S"],"q":["S"],"h":["S"]},"mN":{"u":["S"],"q":["S"],"h":["S"]}}'))
A.nz(v.typeUniverse,JSON.parse('{"q":1,"cf":1,"c9":1,"dh":1,"dM":2,"dQ":2}'))
var u={c:"Error handler must accept one Object or one Object and a StackTrace as arguments, and return a value of the returned future's type"}
var t=(function rtii(){var s=A.ak
return{n:s("aT"),q:s("bb"),E:s("ct"),J:s("B<e,D?>"),R:s("c1<e>"),x:s("l"),r:s("q<@>"),C:s("X"),dH:s("a7"),ex:s("a7(a1<e,@>)"),w:s("N"),W:s("aC"),Z:s("bu"),fd:s("J"),V:s("h<@>"),Y:s("O<N>"),l:s("O<J>"),eO:s("O<k>"),p:s("O<ac>"),f:s("O<D>"),L:s("O<+(e,e)>"),s:s("O<e>"),O:s("O<bm>"),b:s("O<@>"),dC:s("O<p>"),d4:s("O<e?>"),T:s("cE"),m:s("k"),g:s("bi"),aU:s("H<@>"),fo:s("ac"),U:s("u<N>"),gk:s("u<+(e,e)>"),dy:s("u<e>"),c2:s("u<d8>"),c:s("u<@>"),ah:s("P<bb,l>"),ce:s("P<aC,l>"),dv:s("P<e,l>"),t:s("P<e,@>"),d:s("P<e,D?>"),A:s("a1<e,d4>"),P:s("a1<e,@>"),I:s("a1<@,@>"),G:s("a1<e,D?>"),a:s("am"),K:s("D"),gT:s("pv"),bQ:s("+()"),fz:s("+(e,e)"),g4:s("+(e,e,u<+(e,e)>?)"),B:s("be<@>"),cz:s("cV"),cq:s("cX<e>"),bt:s("cY"),j:s("by"),ch:s("cc<aC>"),eh:s("aa<@>"),N:s("e"),dl:s("aL"),bc:s("b5"),dm:s("U"),eK:s("bn"),ak:s("ce"),D:s("au<e>"),cp:s("d3<d7>"),k:s("d4"),bJ:s("a5<d7>"),_:s("a5<@>"),fJ:s("a5<p>"),fl:s("a5<a7(a1<e,@>)?>"),y:s("a0"),al:s("a0(D)"),h:s("a0(e)"),i:s("S"),z:s("@"),fO:s("@()"),v:s("@(D)"),Q:s("@(D,by)"),S:s("p"),eH:s("b3<am>?"),an:s("k?"),bM:s("u<@>?"),X:s("D?"),dk:s("e?"),F:s("bQ<@,@>?"),e:s("fH?"),fQ:s("a0?"),cD:s("S?"),h6:s("p?"),cg:s("ar?"),g5:s("~()?"),bX:s("~(k)?"),o:s("ar"),H:s("~"),M:s("~()"),eA:s("~(e,e)"),u:s("~(e,@)"),as:s("~(p,@)")}})();(function constants(){var s=hunkHelpers.makeConstList
B.f5=J.c4.prototype
B.a=J.O.prototype
B.w=J.cD.prototype
B.T=J.cF.prototype
B.e=J.bL.prototype
B.f6=J.bi.prototype
B.f7=J.a.prototype
B.b7=J.eH.prototype
B.jG=A.d_.prototype
B.am=J.ce.prototype
B.c=new A.co("center",2,"center")
B.n=new A.i("transparent")
B.ba=new A.ba(1,B.n,"solid")
B.bt=new A.i("rgba(0, 0, 0, 0)")
B.bb=new A.ba(0,B.bt,"solid")
B.be=new A.bb(1024,2,"lg")
B.bf=new A.bb(1280,3,"xl")
B.bg=new A.bb(640,0,"sm")
B.bh=new A.bb(768,1,"md")
B.jT=new A.cs(0,"solid")
B.B=new A.cs(2,"outline")
B.U=new A.cs(3,"ghost")
B.W=new A.en()
B.bi=new A.hp()
B.bj=new A.hr()
B.C=new A.hy()
B.q=new A.e9()
B.ao=function getTagFallback(o) {
  var s = Object.prototype.toString.call(o);
  return s.substring(8, s.length - 1);
}
B.bk=function() {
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
B.bp=function(getTagFallback) {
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
B.bl=function(hooks) {
  if (typeof dartExperimentalFixupGetTag != "function") return hooks;
  hooks.getTag = dartExperimentalFixupGetTag(hooks.getTag);
}
B.bo=function(hooks) {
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
B.bn=function(hooks) {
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
B.bm=function(hooks) {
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
B.ap=function(hooks) { return hooks; }

B.V=new A.i3()
B.bq=new A.eF()
B.br=new A.iG()
B.a6=new A.iH()
B.aq=new A.iV()
B.r=new A.j_()
B.X=new A.h1()
B.ar=new A.i("rgba(16, 185, 129, 0.2)")
B.I=new A.i("#34d399")
B.as=new A.i("rgba(5, 7, 13, 0.94)")
B.k=new A.i("#f97316")
B.Y=new A.i("#a7f3d0")
B.a7=new A.i("#bae6fd")
B.au=new A.i("#f59e0b")
B.by=new A.i("#ef4444")
B.D=new A.i("#ffffff")
B.bA=new A.i("rgba(255, 255, 255, 0.05)")
B.aw=new A.i("#a78bfa")
B.bC=new A.i("#94a3b8")
B.bD=new A.i("#03070d")
B.bH=new A.i("rgba(249, 115, 22, 0.05)")
B.J=new A.i("rgba(249, 115, 22, 0.12)")
B.ax=new A.i("rgba(249, 115, 22, 0.15)")
B.G=new A.i("rgba(249, 115, 22, 0.35)")
B.ay=new A.i("#d97706")
B.bJ=new A.i("#060b13")
B.bM=new A.i("rgba(255, 255, 255, 0.06)")
B.a8=new A.i("#38bdf8")
B.E=new A.i("#10b981")
B.bX=new A.i("#cbd5e1")
B.c_=new A.i("rgba(249, 115, 22, 0.1)")
B.c1=new A.i("rgba(249, 115, 22, 0.2)")
B.c0=new A.i("rgba(249, 115, 22, 0.3)")
B.bZ=new A.i("rgba(249, 115, 22, 0.4)")
B.aA=new A.i("#0284c7")
B.c5=new A.i("rgba(255, 255, 255, 0.08)")
B.a9=new A.dO(1,"sm")
B.x=new A.dO(2,"md")
B.c8=new A.hw("pointer")
B.c9=new A.l(null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,0,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.dg=new A.z(10,null,null,null)
B.d=new A.bs("flex",3,"flex")
B.ca=new A.l(B.dg,null,null,null,null,null,null,null,B.d,14,null,null,null,null,null,B.C,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.aa=new A.z(16,16,16,16)
B.i=new A.ao("100%")
B.a5=new A.eG("auto")
B.cb=new A.l(B.aa,null,B.i,null,null,null,null,420,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,B.a5,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,"pre",null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.cd=new A.l(null,null,B.i,null,0,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.ce=new A.l(null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,16,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.aC=new A.l(null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,40,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.an=new A.co("baseline",6,"baseline")
B.cf=new A.l(null,null,null,null,null,null,null,null,B.d,12,B.an,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,"pre",null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.F=new A.z(null,null,4,null)
B.cg=new A.l(null,B.F,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,11,800,null,0.5,B.a8,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.dD=new A.z(64,32,64,32)
B.K=new A.l(B.dD,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.ch=new A.l(null,null,null,null,null,null,null,null,B.d,6,B.c,null,null,null,null,null,null,0,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.A=new A.co("flex-start",0,"start")
B.cj=new A.l(null,null,null,null,null,null,null,null,null,12,B.A,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.cl=new A.l(null,null,null,null,null,null,null,null,B.d,12,B.c,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.cm=new A.l(null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,46,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.aJ=new A.bs("inline-block",2,"inlineBlock")
B.co=new A.l(null,null,null,null,null,null,null,null,B.aJ,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,"pre",null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.m=new A.bs("grid",5,"grid")
B.cp=new A.l(null,null,null,null,150,null,null,null,B.m,10,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.cq=new A.l(null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,"scale(1)",null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.dB=new A.z(56,56,56,56)
B.cr=new A.l(B.dB,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.cs=new A.l(null,null,null,null,null,null,null,null,null,2,B.A,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,"pre",null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.ct=new A.l(null,B.F,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,11,800,null,0.5,B.k,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.v=new A.e2("column",2,"column")
B.cu=new A.l(null,null,B.i,null,null,null,null,null,B.d,null,B.c,null,null,null,B.v,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.cv=new A.l(null,B.F,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,11,800,null,0.5,B.aw,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.aD=new A.l(null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,800,null,null,B.D,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.cx=new A.l(null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,0,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,10,700,null,null,B.E,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.dN=new A.z(96,80,96,80)
B.L=new A.l(B.dN,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.cy=new A.l(null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,13,900,null,null,B.k,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.aQ=new A.z(null,null,36,null)
B.aE=new A.l(null,B.aQ,null,null,null,null,null,null,null,12,B.A,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.cz=new A.l(null,B.F,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,11,800,null,0.5,B.I,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.cA=new A.l(null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,52,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.cB=new A.l(null,null,null,null,0,null,null,null,B.d,4,B.c,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,B.a5,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.dP=new A.z(null,12,null,12)
B.cC=new A.l(B.dP,null,null,null,null,null,34,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,13,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.dy=new A.z(40,40,40,40)
B.cD=new A.l(B.dy,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.cE=new A.l(null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,"translateY(16px)",null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,0,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.l=new A.bs("inline-flex",4,"inlineFlex")
B.cF=new A.l(null,null,null,null,null,null,null,null,B.l,6,B.c,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.az=new A.i("#475569")
B.cG=new A.l(null,null,20,null,null,null,null,null,B.aJ,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,12,null,null,null,B.az,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.cH=new A.l(null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.dw=new A.z(32,16,32,16)
B.b8=new A.ca("relative",1,"relative")
B.dz=new A.z(48,32,48,32)
B.ci=new A.l(B.dz,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.dE=new A.z(64,48,64,48)
B.cn=new A.l(B.dE,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.dH=new A.z(72,80,72,80)
B.cw=new A.l(B.dH,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.cI=new A.l(B.dw,null,B.i,null,null,B.i,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,B.b8,null,null,null,null,2,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,B.ci,B.cn,B.cw,null)
B.o=new A.cI("space-between",5,"between")
B.cJ=new A.l(null,null,B.i,null,null,null,null,null,B.d,null,null,null,B.o,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.b9=new A.iU(1,"center")
B.cK=new A.l(null,null,null,null,null,null,null,null,null,16,B.c,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,B.b9,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.cL=new A.l(null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,10,800,null,null,B.I,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.dI=new A.z(80,48,80,48)
B.M=new A.l(B.dI,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.cM=new A.l(null,B.F,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,11,800,null,0.5,B.E,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.dG=new A.z(6,null,null,null)
B.cN=new A.l(B.dG,null,null,null,null,null,null,null,B.d,10,null,null,null,null,null,B.C,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.aB=new A.i("rgba(52, 211, 153, 0.08)")
B.cO=new A.l(null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,B.Y,null,null,null,null,null,null,null,null,null,B.aB,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.cP=new A.l(null,null,null,null,0,null,null,null,B.d,8,B.c,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,"hidden",null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.cQ=new A.l(null,null,null,null,null,null,null,null,B.d,36,null,null,B.o,null,null,B.C,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.dT=new A.z(null,8,null,8)
B.cR=new A.l(B.dT,null,null,null,null,null,28,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,12,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.aF=new A.l(null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,"translateY(0)",null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.aG=new A.l(null,B.aQ,null,null,null,null,null,null,null,12,B.c,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,B.b9,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.cT=new A.l(null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,34,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.Z=new A.l(null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,36,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.at=new A.i("rgba(15, 23, 42, 0.72)")
B.cU=new A.l(null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,B.a7,null,null,null,null,null,null,null,null,null,B.at,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.bE=new A.i("rgba(52, 211, 153, 0.1)")
B.bF=new A.i("rgba(52, 211, 153, 0.2)")
B.bd=new A.ba(1,B.bF,"solid")
B.aH=new A.l(null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,B.Y,null,null,null,null,null,null,null,null,null,B.bE,null,null,B.bd,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.bL=new A.i("rgba(14, 165, 233, 0.1)")
B.bS=new A.i("rgba(56, 189, 248, 0.32)")
B.bc=new A.ba(1,B.bS,"solid")
B.cV=new A.l(null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,B.a7,null,null,null,null,null,null,null,null,null,B.bL,null,null,B.bc,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.cW=new A.l(null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,11,800,null,null,B.ay,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.cX=new A.l(null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,"scale(0.95)",null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,0,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.cY=new A.l(null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,11,null,null,null,B.k,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.dM=new A.z(8,null,null,null)
B.p=new A.cI("center",2,"center")
B.cZ=new A.l(B.dM,null,null,null,null,null,null,null,B.d,12,null,null,B.p,null,null,B.C,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.dl=new A.z(14,20,14,20)
B.dm=new A.z(14,36,14,36)
B.cS=new A.l(B.dm,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.dn=new A.z(14,56,14,56)
B.ck=new A.l(B.dn,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.dp=new A.z(14,80,14,80)
B.cc=new A.l(B.dp,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.d_=new A.l(B.dl,null,B.i,null,null,B.i,null,null,B.d,16,B.c,null,B.o,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,B.cS,B.ck,B.cc,null)
B.d0=new A.l(null,null,B.i,null,0,null,null,null,null,18,B.A,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.d1=new A.l(null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,B.Y,null,null,null,null,null,null,null,null,null,B.at,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.dR=new A.z(null,18,null,18)
B.d2=new A.l(B.dR,null,null,null,null,null,46,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,15,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.dQ=new A.z(null,14,null,14)
B.d3=new A.l(B.dQ,null,null,null,null,null,40,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,14,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.aI=new A.l(null,null,null,null,null,null,null,null,null,10,B.A,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.d4=new A.l(null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,"translateY(-16px)",null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,0,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.d5=new A.l(null,null,null,null,260,380,null,null,B.m,14,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.d6=new A.l(null,null,null,null,null,null,null,null,B.m,2,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.d7=new A.l(null,null,null,null,null,null,null,null,null,8,B.A,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.d8=new A.l(null,null,null,null,0,null,null,null,B.d,6,B.c,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.N=new A.l(null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,11,900,null,0.8,B.k,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.d9=new A.l(null,null,8,8,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,B.k,999,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.da=new A.l(null,null,null,null,null,null,null,null,null,6,B.A,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.db=new A.l(null,null,null,null,null,null,null,null,B.d,12,B.c,null,null,null,null,B.C,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.dc=new A.l(null,null,null,null,null,null,null,null,B.d,6,B.an,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.t=new A.bs("block",0,"block")
B.u=new A.bs("none",6,"none")
B.dd=new A.cz(0)
B.aK=new A.cz(2e6)
B.j=new A.z(0,0,0,0)
B.aL=new A.z(0,12,0,12)
B.de=new A.z(10,12,10,12)
B.df=new A.z(10,14,10,14)
B.dh=new A.z(11,12,11,12)
B.di=new A.z(12,18,12,18)
B.aM=new A.z(12,20,12,20)
B.dj=new A.z(12,24,12,24)
B.dk=new A.z(12,null,4,null)
B.dq=new A.z(14,null,null,null)
B.a_=new A.z(18,18,18,18)
B.dr=new A.z(18,null,null,null)
B.ds=new A.z(1,5,1,5)
B.dt=new A.z(20,20,20,20)
B.du=new A.z(20,null,20,null)
B.dv=new A.z(24,24,24,24)
B.dx=new A.z(3,8,3,8)
B.O=new A.z(48,16,48,16)
B.dA=new A.z(48,null,0,null)
B.ab=new A.z(4,8,4,8)
B.dC=new A.z(5,10,5,10)
B.a0=new A.z(5,12,5,12)
B.aN=new A.z(6,12,6,12)
B.dF=new A.z(6,8,6,8)
B.aO=new A.z(6,null,6,null)
B.aP=new A.z(7,10,7,10)
B.dJ=new A.z(8,10,8,10)
B.P=new A.z(8,12,8,12)
B.dK=new A.z(8,16,8,16)
B.dL=new A.z(8,8,8,8)
B.Q=new A.z(8,null,8,null)
B.aj=new A.ao("auto")
B.dO=new A.z(null,B.aj,null,B.aj)
B.dS=new A.z(null,20,null,20)
B.dU=new A.e2("row",0,"row")
B.y=new A.aC("dark",1,"dark")
B.R=new A.aC("light",0,"light")
B.b3={bg:0,text:1,muted:2,panel:3,panelStrong:4,line:5,primary:6,accent:7,warning:8}
B.bY=new A.i("#f8fafc")
B.av=new A.i("#0f172a")
B.bP=new A.i("#f1f5f9")
B.bR=new A.i("rgba(148, 163, 184, 0.42)")
B.bw=new A.i("#059669")
B.bs=new A.i("#b45309")
B.hI=new A.B(B.b3,[B.bY,B.av,B.az,B.D,B.bP,B.bR,B.bw,B.aA,B.bs],t.J)
B.hO={pageX:0,sectionY:1}
B.jF=new A.ao("min(1152px, calc(100% - 32px))")
B.b0=new A.B(B.hO,[B.jF,64],t.J)
B.hN={md:0,pill:1}
B.b_=new A.B(B.hN,[8,9999],t.J)
B.b6={sm:0,glow:1}
B.bv=new A.i("rgba(15, 23, 42, 0.18)")
B.jD=new A.aj(14,34,-24,B.bv)
B.bO=new A.i("rgba(2, 132, 199, 0.2)")
B.jB=new A.aj(18,54,-30,B.bO)
B.h_=new A.B(B.b6,[B.jD,B.jB],t.J)
B.hQ={sans:0,mono:1}
B.dY=new A.e5('Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif')
B.dZ=new A.e5('ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", monospace')
B.fY=new A.B(B.hQ,[B.dY,B.dZ],t.J)
B.af={}
B.b=new A.B(B.af,[],t.J)
B.jV=new A.f6(B.b)
B.dX=new A.e4(B.hI,B.b0,B.b_,B.h_)
B.bG=new A.i("#05070d")
B.c3=new A.i("#a8b3c5")
B.c4=new A.i("#111827")
B.bu=new A.i("rgba(51, 65, 85, 0.82)")
B.hH=new A.B(B.b3,[B.bG,B.D,B.c3,B.av,B.c4,B.bu,B.I,B.a8,B.au],t.J)
B.bx=new A.i("rgba(2, 6, 23, 0.42)")
B.jA=new A.aj(14,34,-24,B.bx)
B.bT=new A.i("rgba(56, 189, 248, 0.42)")
B.jC=new A.aj(18,54,-30,B.bT)
B.fZ=new A.B(B.b6,[B.jA,B.jC],t.J)
B.dW=new A.e4(B.hH,B.b0,B.b_,B.fZ)
B.dV=new A.hL(B.dX,B.dW,B.y)
B.e_=new A.bv("85% 15%")
B.aR=new A.bv("88% 8%")
B.aS=new A.bv("18% 0%")
B.e0=new A.bv("80% 10%")
B.e1=new A.bv("15% 0%")
B.e2=new A.bv("20% 0%")
B.S=new A.aE("1fr")
B.f={d:0}
B.he=new A.B(B.f,["M18.8906 12.846C18.5371 14.189 16.8667 15.138 13.5257 17.0361C10.296 18.8709 8.6812 19.7884 7.37983 19.4196C6.8418 19.2671 6.35159 18.9776 5.95624 18.5787C5 17.6139 5 15.7426 5 12C5 8.2574 5 6.3861 5.95624 5.42132C6.35159 5.02245 6.8418 4.73288 7.37983 4.58042C8.6812 4.21165 10.296 5.12907 13.5257 6.96393C16.8667 8.86197 18.5371 9.811 18.8906 11.154C19.0365 11.7084 19.0365 12.2916 18.8906 12.846Z"],t.J)
B.eE=new A.J("path",B.he)
B.fm=s([B.eE],t.l)
B.a1=new A.ai("play",B.fm)
B.hq=new A.B(B.f,["M8.62814 12.6736H8.16918C6.68545 12.6736 5.94358 12.6736 5.62736 12.1844C5.31114 11.6953 5.61244 11.0138 6.21504 9.65083L8.02668 5.55323C8.57457 4.314 8.84852 3.69438 9.37997 3.34719C9.91142 3 10.5859 3 11.935 3H14.0244C15.6632 3 16.4826 3 16.7916 3.53535C17.1007 4.0707 16.6942 4.78588 15.8811 6.21623L14.8092 8.10188C14.405 8.81295 14.2029 9.16849 14.2057 9.45952C14.2094 9.83775 14.4105 10.1862 14.7354 10.377C14.9854 10.5239 15.3927 10.5239 16.2074 10.5239C17.2373 10.5239 17.7523 10.5239 18.0205 10.7022C18.3689 10.9338 18.5513 11.3482 18.4874 11.7632C18.4382 12.0826 18.0918 12.4656 17.399 13.2317L11.8639 19.3523C10.7767 20.5545 10.2331 21.1556 9.86807 20.9654C9.50303 20.7751 9.67833 19.9822 10.0289 18.3962L10.7157 15.2896C10.9826 14.082 11.1161 13.4782 10.7951 13.0759C10.4741 12.6736 9.85877 12.6736 8.62814 12.6736Z"],t.J)
B.eQ=new A.J("path",B.hq)
B.fp=s([B.eQ],t.l)
B.H=new A.ai("zap",B.fp)
B.h8=new A.B(B.f,["M5.5 12.002H19"],t.J)
B.ey=new A.J("path",B.h8)
B.hd=new A.B(B.f,["M10.9999 18.002C10.9999 18.002 4.99998 13.583 4.99997 12.0019C4.99996 10.4208 11 6.00195 11 6.00195"],t.J)
B.eD=new A.J("path",B.hd)
B.fd=s([B.ey,B.eD],t.l)
B.en=new A.ai("arrowLeft02",B.fd)
B.hr=new A.B(B.f,["M17 12C17 14.7614 14.7614 17 12 17C9.23858 17 7 14.7614 7 12C7 9.23858 9.23858 7 12 7C14.7614 7 17 9.23858 17 12Z"],t.J)
B.eR=new A.J("path",B.hr)
B.hA=new A.B(B.f,["M12 2V3.5M12 20.5V22M19.0708 19.0713L18.0101 18.0106M5.98926 5.98926L4.9286 4.9286M22 12H20.5M3.5 12H2M19.0713 4.92871L18.0106 5.98937M5.98975 18.0107L4.92909 19.0714"],t.J)
B.f_=new A.J("path",B.hA)
B.fw=s([B.eR,B.f_],t.l)
B.eo=new A.ai("sun03",B.fw)
B.h9=new A.B(B.f,["M16 6.99998L19.0664 9.64296C20.3554 10.7541 21 11.3096 21 12C21 12.6903 20.3555 13.2459 19.0664 14.357L16 17"],t.J)
B.ez=new A.J("path",B.h9)
B.ht=new A.B(B.f,["M8 6.99998L4.93365 9.64296C3.64455 10.7541 3 11.3096 3 12C3 12.6903 3.64455 13.2459 4.93365 14.357L8 17"],t.J)
B.eT=new A.J("path",B.ht)
B.fP=s([B.ez,B.eT],t.l)
B.aV=new A.ai("code",B.fP)
B.hf=new A.B(B.f,["M18 9.00005C18 9.00005 13.5811 15 12 15C10.4188 15 6 9 6 9"],t.J)
B.eF=new A.J("path",B.hf)
B.fn=s([B.eF],t.l)
B.ep=new A.ai("chevronDown",B.fn)
B.hm=new A.B(B.f,["M18.7088 3.49534C16.8165 2.55382 14.5009 2 12 2C9.4991 2 7.1835 2.55382 5.29116 3.49534C4.36318 3.95706 3.89919 4.18792 3.4496 4.91378C3 5.63965 3 6.34248 3 7.74814V11.2371C3 16.9205 7.54236 20.0804 10.173 21.4338C10.9067 21.8113 11.2735 22 12 22C12.7265 22 13.0933 21.8113 13.8269 21.4338C16.4576 20.0804 21 16.9205 21 11.2371L21 7.74814C21 6.34249 21 5.63966 20.5504 4.91378C20.1008 4.18791 19.6368 3.95706 18.7088 3.49534Z"],t.J)
B.eM=new A.J("path",B.hm)
B.fo=s([B.eM],t.l)
B.a2=new A.ai("shield01",B.fo)
B.hs=new A.B(B.f,["M8 17H16"],t.J)
B.eS=new A.J("path",B.hs)
B.hD=new A.B(B.f,["M8 13H12"],t.J)
B.f2=new A.J("path",B.hD)
B.hv=new A.B(B.f,["M13 2.5V3C13 5.82843 13 7.24264 13.8787 8.12132C14.7574 9 16.1716 9 19 9H19.5M20 10.6569V14C20 17.7712 20 19.6569 18.8284 20.8284C17.6569 22 15.7712 22 12 22C8.22876 22 6.34315 22 5.17157 20.8284C4 19.6569 4 17.7712 4 14V9.45584C4 6.21082 4 4.58831 4.88607 3.48933C5.06508 3.26731 5.26731 3.06508 5.48933 2.88607C6.58831 2 8.21082 2 11.4558 2C12.1614 2 12.5141 2 12.8372 2.11401C12.9044 2.13772 12.9702 2.165 13.0345 2.19575C13.3436 2.34355 13.593 2.593 14.0919 3.09188L18.8284 7.82843C19.4065 8.40649 19.6955 8.69552 19.8478 9.06306C20 9.4306 20 9.83935 20 10.6569Z"],t.J)
B.eV=new A.J("path",B.hv)
B.fD=s([B.eS,B.f2,B.eV],t.l)
B.aW=new A.ai("file02",B.fD)
B.hb=new A.B(B.f,["M8.64298 3.14559L6.93816 3.93362C4.31272 5.14719 3 5.75397 3 6.75C3 7.74603 4.31272 8.35281 6.93817 9.56638L8.64298 10.3544C10.2952 11.1181 11.1214 11.5 12 11.5C12.8786 11.5 13.7048 11.1181 15.357 10.3544L17.0618 9.56638C19.6873 8.35281 21 7.74603 21 6.75C21 5.75397 19.6873 5.14719 17.0618 3.93362L15.357 3.14559C13.7048 2.38186 12.8786 2 12 2C11.1214 2 10.2952 2.38186 8.64298 3.14559Z"],t.J)
B.eB=new A.J("path",B.hb)
B.ho=new A.B(B.f,["M20.788 11.0972C20.9293 11.2959 21 11.5031 21 11.7309C21 12.7127 19.6873 13.3109 17.0618 14.5072L15.357 15.284C13.7048 16.0368 12.8786 16.4133 12 16.4133C11.1214 16.4133 10.2952 16.0368 8.64298 15.284L6.93817 14.5072C4.31272 13.3109 3 12.7127 3 11.7309C3 11.5031 3.07067 11.2959 3.212 11.0972"],t.J)
B.eO=new A.J("path",B.ho)
B.hu=new A.B(B.f,["M20.3767 16.2661C20.7922 16.5971 21 16.927 21 17.3176C21 18.2995 19.6873 18.8976 17.0618 20.0939L15.357 20.8707C13.7048 21.6236 12.8786 22 12 22C11.1214 22 10.2952 21.6236 8.64298 20.8707L6.93817 20.0939C4.31272 18.8976 3 18.2995 3 17.3176C3 16.927 3.20778 16.5971 3.62334 16.2661"],t.J)
B.eU=new A.J("path",B.hu)
B.fc=s([B.eB,B.eO,B.eU],t.l)
B.a3=new A.ai("layers01",B.fc)
B.hl=new A.B(B.f,["M12.5 19L12.5 22"],t.J)
B.eL=new A.J("path",B.hl)
B.hF=new A.B(B.f,["M10.5 22H14.5"],t.J)
B.f4=new A.J("path",B.hF)
B.hS={cx:0,cy:1,r:2,transform:3}
B.h4=new A.B(B.hS,["7","7","7","matrix(-1 0 0 1 20.5 2)"],t.J)
B.es=new A.J("circle",B.h4)
B.h6=new A.B(B.f,["M8.5 4C9.15431 4.0385 9.49236 4.35899 10.0735 4.97301C11.1231 6.08206 12.1727 6.1746 12.8724 5.80492C13.922 5.2504 13.04 4.35221 14.2719 3.86409C15.0748 3.54595 15.1868 2.68026 14.7399 2"],t.J)
B.ew=new A.J("path",B.h6)
B.hk=new A.B(B.f,["M20 10C18.5 10 18.2338 11.2468 17 11C14.5 10.5 13.7916 11.0589 13.7916 12.2511C13.7916 13.4432 13.7916 13.4432 13.2717 14.3373C12.9335 14.9189 12.8153 15.5004 13.4894 16"],t.J)
B.eK=new A.J("path",B.hk)
B.h5=new A.B(B.f,["M6.5 2C4.64864 3.79995 3.5 6.3082 3.5 9.08251C3.5 14.5598 7.97715 19 13.5 19C16.2255 19 18.6962 17.9187 20.5 16.165"],t.J)
B.ev=new A.J("path",B.h5)
B.fF=s([B.eL,B.f4,B.es,B.ew,B.eK,B.ev],t.l)
B.ac=new A.ai("globe",B.fF)
B.b2={"fill-rule":0,"clip-rule":1,d:2}
B.h3=new A.B(B.b2,["evenodd","evenodd","M1.99219 7.99988C1.99219 6.11426 1.99219 5.17145 2.57797 4.58566C3.16376 3.99988 4.10657 3.99988 5.99219 3.99988H17.9922C19.8778 3.99988 20.8206 3.99988 21.4064 4.58566C21.9922 5.17145 21.9922 6.11426 21.9922 7.99988C21.9922 9.8855 21.9922 10.8283 21.4064 11.4141C20.8206 11.9999 19.8778 11.9999 17.9922 11.9999H5.99219C4.10657 11.9999 3.16376 11.9999 2.57797 11.4141C1.99219 10.8283 1.99219 9.8855 1.99219 7.99988Z"],t.J)
B.eu=new A.J("path",B.h3)
B.h2=new A.B(B.b2,["evenodd","evenodd","M1.99219 16C1.99219 14.1143 1.99219 13.1714 2.57798 12.5856C3.16378 11.9998 4.10659 11.9999 5.99223 11.9999L17.9922 12C19.8778 12 20.8206 12 21.4064 12.5858C21.9922 13.1716 21.9922 14.1144 21.9922 16C21.9922 17.8857 21.9922 18.8285 21.4064 19.4143C20.8206 20.0001 19.8778 20.0001 17.9922 20.0001H5.99219C4.10657 20.0001 3.16376 20.0001 2.57797 19.4143C1.99219 18.8285 1.99219 17.8857 1.99219 16Z"],t.J)
B.et=new A.J("path",B.h2)
B.hc=new A.B(B.f,["M6.11719 7.99988H5.99219M6.24219 7.99988C6.24219 8.13795 6.13026 8.24988 5.99219 8.24988C5.85412 8.24988 5.74219 8.13795 5.74219 7.99988C5.74219 7.86181 5.85412 7.74988 5.99219 7.74988C6.13026 7.74988 6.24219 7.86181 6.24219 7.99988Z"],t.J)
B.eC=new A.J("path",B.hc)
B.hx=new A.B(B.f,["M6.11719 15.9999H5.99219M6.24219 15.9999C6.24219 16.1379 6.13026 16.2499 5.99219 16.2499C5.85412 16.2499 5.74219 16.1379 5.74219 15.9999C5.74219 15.8618 5.85412 15.7499 5.99219 15.7499C6.13026 15.7499 6.24219 15.8618 6.24219 15.9999Z"],t.J)
B.eX=new A.J("path",B.hx)
B.ha=new A.B(B.f,["M10.1172 7.99988H9.99219M10.2422 7.99988C10.2422 8.13795 10.1303 8.24988 9.99219 8.24988C9.85412 8.24988 9.74219 8.13795 9.74219 7.99988C9.74219 7.86181 9.85412 7.74988 9.99219 7.74988C10.1303 7.74988 10.2422 7.86181 10.2422 7.99988Z"],t.J)
B.eA=new A.J("path",B.ha)
B.hh=new A.B(B.f,["M10.1172 15.9999H9.99219M10.2422 15.9999C10.2422 16.1379 10.1303 16.2499 9.99219 16.2499C9.85412 16.2499 9.74219 16.1379 9.74219 15.9999C9.74219 15.8618 9.85412 15.7499 9.99219 15.7499C10.1303 15.7499 10.2422 15.8618 10.2422 15.9999Z"],t.J)
B.eH=new A.J("path",B.hh)
B.fE=s([B.eu,B.et,B.eC,B.eX,B.eA,B.eH],t.l)
B.ad=new A.ai("server",B.fE)
B.hi=new A.B(B.f,["M22 12C22 17.5228 17.5228 22 12 22C6.47715 22 2 17.5228 2 12C2 6.47715 6.47715 2 12 2C17.5228 2 22 6.47715 22 12Z"],t.J)
B.eI=new A.J("path",B.hi)
B.hn=new A.B(B.f,["M12 22C15.3137 22 18 17.5228 18 12C18 6.47715 15.3137 2 12 2"],t.J)
B.eN=new A.J("path",B.hn)
B.hy=new A.B(B.f,["M10 14.5C10 15.3284 9.32843 16 8.5 16C7.67157 16 7 15.3284 7 14.5C7 13.6716 7.67157 13 8.5 13C9.32843 13 10 13.6716 10 14.5Z"],t.J)
B.eY=new A.J("path",B.hy)
B.hC=new A.B(B.f,["M11.125 7H11M11.25 7C11.25 7.13807 11.1381 7.25 11 7.25C10.8619 7.25 10.75 7.13807 10.75 7C10.75 6.86193 10.8619 6.75 11 6.75C11.1381 6.75 11.25 6.86193 11.25 7Z"],t.J)
B.f1=new A.J("path",B.hC)
B.ff=s([B.eI,B.eN,B.eY,B.f1],t.l)
B.eq=new A.ai("moon",B.ff)
B.hE=new A.B(B.f,["M15.5 7H8.5M12.499 11H8.49902"],t.J)
B.f3=new A.J("path",B.hE)
B.hj=new A.B(B.f,["M20 22H6C4.89543 22 4 21.1046 4 20M4 20C4 18.8954 4.89543 18 6 18H20V6C20 4.11438 20 3.17157 19.4142 2.58579C18.8284 2 17.8856 2 16 2H10C7.17157 2 5.75736 2 4.87868 2.87868C4 3.75736 4 5.17157 4 8V20Z"],t.J)
B.eJ=new A.J("path",B.hj)
B.hp=new A.B(B.f,["M19.5 18C19.5 18 18.5 18.7628 18.5 20C18.5 21.2372 19.5 22 19.5 22"],t.J)
B.eP=new A.J("path",B.hp)
B.fx=s([B.f3,B.eJ,B.eP],t.l)
B.aX=new A.ai("book02",B.fx)
B.h7=new A.B(B.f,["M18 6L12 12M12 12L6 18M12 12L18 18M12 12L6 6"],t.J)
B.ex=new A.J("path",B.h7)
B.fl=s([B.ex],t.l)
B.a4=new A.ai("x",B.fl)
B.hB=new A.B(B.f,["M18.5 12L4.99997 12"],t.J)
B.f0=new A.J("path",B.hB)
B.hw=new A.B(B.f,["M13 18C13 18 19 13.5811 19 12C19 10.4188 13 6 13 6"],t.J)
B.eW=new A.J("path",B.hw)
B.fS=s([B.f0,B.eW],t.l)
B.aY=new A.ai("arrowRight02",B.fS)
B.hz=new A.B(B.f,["M15 2L15.5387 4.39157C15.9957 6.42015 17.5798 8.00431 19.6084 8.46127L22 9L19.6084 9.53873C17.5798 9.99569 15.9957 11.5798 15.5387 13.6084L15 16L14.4613 13.6084C14.0043 11.5798 12.4202 9.99569 10.3916 9.53873L8 9L10.3916 8.46127C12.4201 8.00431 14.0043 6.42015 14.4613 4.39158L15 2Z"],t.J)
B.eZ=new A.J("path",B.hz)
B.hg=new A.B(B.f,["M7 12L7.38481 13.7083C7.71121 15.1572 8.84275 16.2888 10.2917 16.6152L12 17L10.2917 17.3848C8.84275 17.7112 7.71121 18.8427 7.38481 20.2917L7 22L6.61519 20.2917C6.28879 18.8427 5.15725 17.7112 3.70827 17.3848L2 17L3.70827 16.6152C5.15725 16.2888 6.28879 15.1573 6.61519 13.7083L7 12Z"],t.J)
B.eG=new A.J("path",B.hg)
B.fT=s([B.eZ,B.eG],t.l)
B.er=new A.ai("sparkles",B.fT)
B.f8=new A.i4(null)
B.f9=new A.i5(null)
B.fa=new A.cI("flex-start",0,"start")
B.fb=s(["models","models-and-database","database","database-api","orm","orm-query","orm-relations","table-sync","seeders","cache","storage"],t.s)
B.fe=s(["websockets","jobs-and-workers","isolate","isolate-tasks","logging"],t.s)
B.j4=new A.Q("flint-story","Flint Story",null)
B.ic=new A.x("flint-vs-jaspr","Flint vs Jaspr")
B.fQ=s([B.ic],t.L)
B.jk=new A.Q("comparisons","Comparisons",B.fQ)
B.iB=new A.x("introduction","Introduction")
B.ia=new A.x("getting-started","Getting Started")
B.iA=new A.x("installation","Install")
B.iK=new A.x("create-run","Create & Run")
B.is=new A.x("cli","CLI")
B.hU=new A.x("project-structure","Project Structure")
B.iw=new A.x("building-a-feature","Building A Feature")
B.i4=new A.x("common-patterns","Common Patterns")
B.iU=new A.x("testing","Testing")
B.fU=s([B.iB,B.ia,B.iA,B.iK,B.is,B.hU,B.iw,B.i4,B.iU],t.L)
B.jw=new A.Q("start","Start",B.fU)
B.iN=new A.x("routing","Overview")
B.j2=new A.x("route-params","Route Params")
B.iC=new A.x("query-params","Query Params")
B.iW=new A.x("request-response","Request & Response")
B.ij=new A.x("request-body","Request Body")
B.iE=new A.x("file-uploads","File Uploads")
B.iO=new A.x("route-groups","Route Groups")
B.fJ=s([B.iN,B.j2,B.iC,B.iW,B.ij,B.iE,B.iO],t.L)
B.jb=new A.Q("routing","Routing",B.fJ)
B.iG=new A.x("middleware","Overview")
B.hW=new A.x("validation","Input Validation")
B.fV=s([B.iG,B.hW],t.L)
B.ji=new A.Q("middleware","Middleware",B.fV)
B.im=new A.x("authentication","Overview")
B.ii=new A.x("sessions","Sessions & Cookies")
B.hY=new A.x("sessions-and-cookies","Session Details")
B.iQ=new A.x("security","Security")
B.iL=new A.x("security-and-utilities","Security Utilities")
B.j0=new A.x("errors","Errors & Exceptions")
B.i8=new A.x("helpers","Helpers & Utils")
B.fC=s([B.im,B.ii,B.hY,B.iQ,B.iL,B.j0,B.i8],t.L)
B.ja=new A.Q("authentication","Auth & Security",B.fC)
B.iH=new A.x("models","Overview")
B.i6=new A.x("models-and-database","Models And Database")
B.iu=new A.x("database","Database")
B.iP=new A.x("database-api","Database API")
B.iJ=new A.x("orm","ORM")
B.i1=new A.x("orm-query","Query")
B.hV=new A.x("orm-relations","Relations")
B.it=new A.x("table-sync","Table Sync")
B.iR=new A.x("seeders","Seeders")
B.ir=new A.x("cache","Caching")
B.iS=new A.x("storage","Storage")
B.fL=s([B.iH,B.i6,B.iu,B.iP,B.iJ,B.i1,B.hV,B.it,B.iR,B.ir,B.iS],t.L)
B.j8=new A.Q("data","Data",B.fL)
B.i_=new A.x("build-and-rendering","Build & Rendering")
B.id=new A.x("frontend-ui","Frontend UI")
B.iM=new A.x("ui-widgets","UI Widgets & State")
B.iX=new A.x("views","Views")
B.i0=new A.x("templates","Template Engine")
B.ie=new A.x("theme-mode","Light & Dark Mode")
B.fk=s([B.i_,B.id,B.iM,B.iX,B.i0,B.ie],t.L)
B.j7=new A.Q("ui","Web UI",B.fk)
B.iZ=new A.x("websockets","WebSockets")
B.iV=new A.x("jobs-and-workers","Jobs & Workers")
B.hX=new A.x("isolate","Isolate Tasks")
B.i9=new A.x("isolate-tasks","Isolate Details")
B.iD=new A.x("logging","Logging")
B.fG=s([B.iZ,B.iV,B.hX,B.i9,B.iD],t.L)
B.jt=new A.Q("background","Realtime & Workers",B.fG)
B.il=new A.x("architecture","Architecture")
B.iF=new A.x("mail","Mail")
B.j1=new A.x("ai","AI Runtime")
B.i7=new A.x("swagger-docs","Swagger Docs")
B.iy=new A.x("swagger-and-api-docs","Swagger Details")
B.iv=new A.x("deployment","Deployment")
B.fu=s([B.il,B.iF,B.j1,B.i7,B.iy,B.iv],t.L)
B.jo=new A.Q("reference","Reference",B.fu)
B.fg=s([B.j4,B.jk,B.jw,B.jb,B.ji,B.ja,B.j8,B.j7,B.jt,B.jo],A.ak("O<+(e,e,u<+(e,e)>?)>"))
B.c2=new A.i("rgba(234, 179, 8, 0.12)")
B.aT=new A.Y(B.c2,0)
B.aU=new A.Y(B.n,45)
B.fh=s([B.aT,B.aU],t.f)
B.bz=new A.i("#fffbf5")
B.ej=new A.Y(B.bz,0)
B.bK=new A.i("#faf4eb")
B.e4=new A.Y(B.bK,48)
B.bQ=new A.i("#f5eee2")
B.ei=new A.Y(B.bQ,100)
B.fi=s([B.ej,B.e4,B.ei],t.f)
B.eb=new A.Y(B.n,44)
B.fj=s([B.aT,B.eb],t.f)
B.fq=s(["mail","ai","swagger-docs","swagger-and-api-docs","deployment"],t.s)
B.eg=new A.Y(B.ax,0)
B.fr=s([B.eg,B.aU],t.f)
B.bB=new A.i("rgba(16, 185, 129, 0.12)")
B.e3=new A.Y(B.bB,null)
B.e7=new A.Y(B.n,30)
B.fs=s([B.e3,B.e7],t.f)
B.bN=new A.i("rgba(14, 165, 233, 0.14)")
B.ef=new A.Y(B.bN,null)
B.e9=new A.Y(B.n,34)
B.ft=s([B.ef,B.e9],t.f)
B.bU=new A.i("rgba(56, 189, 248, 0.08)")
B.ec=new A.Y(B.bU,null)
B.ek=new A.Y(B.aB,null)
B.e5=new A.Y(B.as,null)
B.fv=s([B.ec,B.ek,B.e5],t.f)
B.bI=new A.i("rgba(249, 115, 22, 0.18)")
B.eh=new A.Y(B.bI,0)
B.ea=new A.Y(B.n,42)
B.fy=s([B.eh,B.ea],t.f)
B.fz=s(["authentication","sessions","sessions-and-cookies","security","security-and-utilities","errors","helpers"],t.s)
B.fA=s(["build-and-rendering","frontend-ui","ui-widgets","views","templates","theme-mode"],t.s)
B.jc=new A.Q("flint-class","Flint Class","Core Framework")
B.jd=new A.Q("request","Request","Core Framework")
B.jq=new A.Q("response","Response","Core Framework")
B.j3=new A.Q("router","Router","Core Framework")
B.jj=new A.Q("middleware","Middleware","Core Framework")
B.jn=new A.Q("model","Model","Database")
B.j5=new A.Q("query-builder","Query Builder","Database")
B.jm=new A.Q("migration","Migration","Database")
B.jr=new A.Q("schema","Schema","Database")
B.jg=new A.Q("auth","Auth Manager","Authentication")
B.jf=new A.Q("guards","Auth Guards","Authentication")
B.j9=new A.Q("providers","Auth Providers","Authentication")
B.jp=new A.Q("components","Components","Flint UI")
B.j6=new A.Q("layout","Layout","Flint UI")
B.jh=new A.Q("forms","Forms","Flint UI")
B.je=new A.Q("cache","Cache","Utilities")
B.js=new A.Q("session","Session","Utilities")
B.ju=new A.Q("storage","Storage","Utilities")
B.jl=new A.Q("mail","Mail","Utilities")
B.jv=new A.Q("validation","Validation","Utilities")
B.fB=s([B.jc,B.jd,B.jq,B.j3,B.jj,B.jn,B.j5,B.jm,B.jr,B.jg,B.jf,B.j9,B.jp,B.j6,B.jh,B.je,B.js,B.ju,B.jl,B.jv],A.ak("O<+(e,e,e)>"))
B.fI=s([],A.ak("O<~(e3)>"))
B.aZ=s([],t.Y)
B.jU=s([],t.O)
B.fH=s([],A.ak("O<py>"))
B.h=s([],A.ak("O<D?>"))
B.fK=s(["introduction","getting-started","installation","create-run","cli","project-structure","building-a-feature","common-patterns","testing"],t.s)
B.bV=new A.i("rgba(56, 189, 248, 0.16)")
B.ed=new A.Y(B.bV,null)
B.e8=new A.Y(B.n,32)
B.fM=s([B.ed,B.e8],t.f)
B.fN=s(["middleware","validation"],t.s)
B.bW=new A.i("rgba(56, 189, 248, 0.24)")
B.ee=new A.Y(B.bW,null)
B.c6=new A.i("rgba(52, 211, 153, 0.18)")
B.el=new A.Y(B.c6,null)
B.fO=s([B.ee,B.el],t.f)
B.fR=s(["routing","route-params","query-params","request-response","request-body","file-uploads","route-groups"],t.s)
B.c7=new A.i("rgba(52, 211, 153, 0.12)")
B.em=new A.Y(B.c7,null)
B.e6=new A.Y(B.n,28)
B.fW=s([B.em,B.e6],t.f)
B.hP={display:0,"max-width":1}
B.fX=new A.B(B.hP,["block","100%"],t.J)
B.b5={display:0,"flex-direction":1}
B.h0=new A.B(B.b5,["flex","row"],t.J)
B.h1=new A.B(B.b5,["flex","column"],t.J)
B.hG=new A.B(B.af,[],A.ak("B<e,l>"))
B.b1=new A.B(B.af,[],A.ak("B<e,@>"))
B.hL={position:0,inset:1,display:2,width:3,height:4,padding:5,margin:6,border:7,"border-radius":8,background:9,appearance:10,cursor:11}
B.ae=new A.B(B.hL,["absolute","0","block","100%","100%","0","0","0","0","rgba(2, 6, 23, 0.78)","none","pointer"],A.ak("B<e,e>"))
B.b4={"aria-label":0}
B.hJ=new A.B(B.b4,["Close API navigation"],t.J)
B.hK=new A.B(B.b4,["Close guide navigation"],t.J)
B.ag=new A.eG("hidden")
B.ah=new A.ca("absolute",2,"absolute")
B.ai=new A.ca("fixed",3,"fixed")
B.hT=new A.ca("sticky",4,"sticky")
B.hZ=new A.x("/client","Flint Client SDK")
B.i2=new A.x("/ai","Flint AI Engine")
B.i3=new A.x("/fullstack","Flint Dart (Fullstack)")
B.i5=new A.x("/fullstack/whats-new","What's New")
B.ib=new A.x("https://github.com/flint-dart/flint_dart/discussions","Discussions")
B.ig=new A.x("/fullstack/changelog","Fullstack Changelog")
B.ih=new A.x("/mcp","Flint MCP Server")
B.ik=new A.x("/examples","Examples")
B.io=new A.x("https://github.com/flint-dart/flint_dart/issues","Issues")
B.ip=new A.x("/fullstack/guides","Guides")
B.iq=new A.x("https://github.com/flint-dart/flint_dart/pulls","Pull requests")
B.ix=new A.x("/showcase","Built with Flint")
B.iz=new A.x("/blog","Blog")
B.iI=new A.x("/fullstack/api","API Reference")
B.iT=new A.x("/dart","Dart Lessons")
B.iY=new A.x("/showcase/submit","Submit a build")
B.j_=new A.x("/questions","Questions")
B.hR={flex:0,"flex-grow":1,"flex-shrink":2,"font-weight":3,"line-height":4,opacity:5,"z-index":6}
B.jx=new A.c1(B.hR,7,t.R)
B.hM={svg:0,path:1,line:2,polyline:3,polygon:4,circle:5,rect:6,ellipse:7,title:8,g:9}
B.jy=new A.c1(B.hM,10,t.R)
B.jz=new A.aj(1,0,0,B.n)
B.jE=new A.ao("100vh")
B.z=new A.f8(0,"neutral")
B.ak=new A.f8(1,"primary")
B.al=new A.iX("ease")
B.jH=A.b7("pb")
B.jI=A.b7("pc")
B.jJ=A.b7("mM")
B.jK=A.b7("mN")
B.jL=A.b7("mO")
B.jM=A.b7("mP")
B.jN=A.b7("mQ")
B.jO=A.b7("D")
B.jP=A.b7("nb")
B.jQ=A.b7("nc")
B.jR=A.b7("nd")
B.jS=A.b7("ne")})();(function staticFields(){$.jm=null
$.aQ=A.f([],t.f)
$.l8=null
$.kX=null
$.kW=null
$.lW=null
$.lQ=null
$.m_=null
$.jR=null
$.jY=null
$.kH=null
$.jq=A.f([],A.ak("O<u<D>?>"))
$.cj=null
$.dt=null
$.du=null
$.kA=!1
$.Z=B.r
$.lM=A.i8(t.N)
$.lL=A.i8(t.N)})();(function lazyInitializers(){var s=hunkHelpers.lazyFinal
s($,"pl","m7",()=>A.jS("_$dart_dartClosure"))
s($,"pk","kO",()=>A.jS("_$dart_dartClosure_dartJSInterop"))
s($,"pS","ml",()=>A.f([new J.ef()],A.ak("O<cW>")))
s($,"pA","m8",()=>A.bo(A.iZ({
toString:function(){return"$receiver$"}})))
s($,"pB","m9",()=>A.bo(A.iZ({$method$:null,
toString:function(){return"$receiver$"}})))
s($,"pC","ma",()=>A.bo(A.iZ(null)))
s($,"pD","mb",()=>A.bo(function(){var $argumentsExpr$="$arguments$"
try{null.$method$($argumentsExpr$)}catch(r){return r.message}}()))
s($,"pG","me",()=>A.bo(A.iZ(void 0)))
s($,"pH","mf",()=>A.bo(function(){var $argumentsExpr$="$arguments$"
try{(void 0).$method$($argumentsExpr$)}catch(r){return r.message}}()))
s($,"pF","md",()=>A.bo(A.li(null)))
s($,"pE","mc",()=>A.bo(function(){try{null.$method$}catch(r){return r.message}}()))
s($,"pJ","mh",()=>A.bo(A.li(void 0)))
s($,"pI","mg",()=>A.bo(function(){try{(void 0).$method$}catch(r){return r.message}}()))
s($,"pL","kP",()=>A.nf())
s($,"pQ","ka",()=>A.lY(B.jO))
s($,"pN","k9",()=>new A.dZ(new WeakMap(),A.ak("dZ<a1<e,bu>>")))
s($,"q_","ms",()=>{var r=null
return A.b(r,B.c,r,r,r,r,r,A.M(B.n),r,r,r,r,r,r,r,r,r,r,B.c8,r,r,r,B.l,r,r,r,r,r,r,r,r,r,r,r,600,8,r,r,r,r,r,r,B.p,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,"none",r,r,r,r,r,r,8,r,r,r,r,r,r,r,r,B.aq,r,r,r,r,A.n9(A.f([A.kp("color",120,B.al),A.kp("background",120,B.al),A.kp("border-color",120,B.al)],A.ak("O<b5>"))),r,r,r,r,r,r,r)})
s($,"q1","kb",()=>new A.hK(new A.eT(B.R,A.i8(A.ak("~(aC)")),A.ak("eT<aC>"))))
s($,"q0","mt",()=>{var r,q=null,p=A.b(q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,B.bj,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q),o=A.b(q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,B.br,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q),n=A.f5("bg",q),m=t.f,l=A.b(q,q,q,q,q,A.cp(A.f([A.bJ(B.aS,B.ft),A.bJ(B.aR,B.fs),A.b0("#f8fafc")],m)),q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q)
m=A.b(q,q,q,q,q,A.cp(A.f([A.bJ(B.aS,B.fM),A.bJ(B.aR,B.fW),A.b0("#05070d")],m)),q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q)
l=A.b(q,q,q,q,q,n,q,q,q,q,q,q,q,q,q,q,q,A.f5("text",q),q,q,m,q,q,q,q,q,q,q,q,q,q,q,A.na("font.sans",q),q,q,q,q,q,q,q,q,q,q,q,q,q,q,l,q,B.j,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q)
m=A.b(q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,A.b0("inherit"),q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,B.aq,q,q,q,q,q,q,q,q,q,q,q,q)
n=t.p
r=A.ak("O<aL>")
return A.lb(p,l,o,A.f([A.eZ("flint-docs-rise",A.f([A.kj(A.b(q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,0,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,A.f0(22),q,q,q,q,q,q,q,q)),A.kk(A.b(q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,1,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,A.f0(0),q,q,q,q,q,q,q,q))],n)),A.eZ("flint-docs-float",A.f([A.cJ(0,A.b(q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,A.ko(A.f([A.f0(0),A.f_(0)],r)),q,q,q,q,q,q,q,q)),A.cJ(50,A.b(q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,A.ko(A.f([A.f0(-16),A.f_("3deg")],r)),q,q,q,q,q,q,q,q)),A.cJ(100,A.b(q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,A.ko(A.f([A.f0(0),A.f_(0)],r)),q,q,q,q,q,q,q,q))],n)),A.eZ("flint-docs-orbit",A.f([A.kj(A.b(q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,A.f_(0),q,q,q,q,q,q,q,q)),A.kk(A.b(q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,A.f_("360deg"),q,q,q,q,q,q,q,q))],n)),A.eZ("flint-docs-scan",A.f([A.kj(A.b(q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,A.lf(A.ld(-120)),q,q,q,q,q,q,q,q)),A.kk(A.b(q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,A.lf(A.ld(120)),q,q,q,q,q,q,q,q))],n)),A.eZ("flint-docs-pulse",A.f([A.cJ(0,A.b(q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,0.42,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q)),A.cJ(50,A.b(q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,0.86,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q)),A.cJ(100,A.b(q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,0.42,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q))],n))],t.O),m,"flint-docs-root",q,B.dV)})
s($,"pR","mk",()=>A.b0("#f43f5e"))
s($,"pP","mj",()=>A.b0("#38bdf8"))
s($,"pY","mq",()=>A.b0("#34d399"))
s($,"pV","mn",()=>A.b0("#fbbf24"))
s($,"pX","mp",()=>A.b0("#e2e8f0"))
s($,"pU","kR",()=>{var r,q,p,o,n="import ",m="'package:flint_hardware/flint_hardware.dart'",l="void ",k="main",j="() {",i="  final ",h="FirmwareBuilder",g="BoardTarget",f="  visionGuard.",e="(",d="  );",c="loop",b="((ctx) {",a="    ctx.",a0="  });",a1="rover = ",a2="('rover_explorer', target: ",a3=".esp32);",a4="sonar = rover.",a5="(triggerPin: 5, echoPin: 18);",a6="drive = rover.",a7="differentialDrive",a8="    leftPwmPin: 14, leftDirPin: 27,",a9="    rightPwmPin: 12, rightDirPin: 26,",b0="setPwm",b1="  beacon.",b2="      BleService.",b3=A.b0("#f97316"),b4=$.mk(),b5=A.d(n,b4,!0),b6=$.mn(),b7=A.d(m,b6,!1),b8=$.mp(),b9=A.ak("O<fA>")
b7=A.r(A.f([b5,b7,A.d(";",b8,!1)],b9))
b5=A.r(A.f([],b9))
r=$.mq()
q=A.d(l,r,!1)
p=$.mj()
o=A.ak("O<d8>")
return A.f([A.jl(b3,"import 'package:flint_hardware/flint_hardware.dart';\n\nvoid main() {\n  final visionGuard = FirmwareBuilder('cam_guard', target: BoardTarget.esp32Cam);\n\n  // 1. Configure On-Board Camera\n  visionGuard.camera(\n    resolution: CameraResolution.qvga,\n    format: PixelFormat.rgb565,\n    frameRate: 15,\n  );\n\n  // 2. Load Quantized TFLite Micro Model\n  final model = visionGuard.tfliteModel(\n    name: 'person_detect',\n    assetPath: 'models/person_detect.tflite',\n    inputShape: const [1, 96, 96, 1],\n    outputShape: const [1, 2],\n    quantization: TensorQuantization.int8,\n    tensorArenaSizeKb: 128,\n  );\n\n  // 3. Real-Time Edge Inference Loop\n  visionGuard.loop((ctx) {\n    ctx.log('Running on-device TFLite inference...');\n  });\n}","firmware/cam_guard.dart",B.H,"Edge AI & Computer Vision",A.f([b7,b5,A.r(A.f([q,A.d(k,p,!1),A.d(j,b8,!1)],b9)),A.r(A.f([A.d(i,b4,!1),A.d("visionGuard = ",b8,!1),A.d(h,r,!0),A.d("('cam_guard', target: ",b8,!1),A.d(g,r,!1),A.d(".esp32Cam);",b8,!1)],b9)),A.r(A.f([],b9)),A.r(A.f([A.d(f,b8,!1),A.d("camera",p,!1),A.d(e,b8,!1)],b9)),A.r(A.f([A.d("    resolution: ",b8,!1),A.d("CameraResolution",r,!1),A.d(".qvga,",b8,!1)],b9)),A.r(A.f([A.d("    format: ",b8,!1),A.d("PixelFormat",r,!1),A.d(".rgb565, frameRate: 15,",b8,!1)],b9)),A.r(A.f([A.d(d,b8,!1)],b9)),A.r(A.f([],b9)),A.r(A.f([A.d(i,b4,!1),A.d("model = visionGuard.",b8,!1),A.d("tfliteModel",p,!1),A.d(e,b8,!1)],b9)),A.r(A.f([A.d("    name: ",b8,!1),A.d("'person_detect'",b6,!1),A.d(",",b8,!1)],b9)),A.r(A.f([A.d("    assetPath: ",b8,!1),A.d("'models/person_detect.tflite'",b6,!1),A.d(",",b8,!1)],b9)),A.r(A.f([A.d("    inputShape: ",b8,!1),A.d("const ",b4,!1),A.d("[1, 96, 96, 1],",b8,!1)],b9)),A.r(A.f([A.d("    outputShape: ",b8,!1),A.d("const ",b4,!1),A.d("[1, 2],",b8,!1)],b9)),A.r(A.f([A.d("    quantization: ",b8,!1),A.d("TensorQuantization",r,!1),A.d(".int8,",b8,!1)],b9)),A.r(A.f([A.d("    tensorArenaSizeKb: 128,",b8,!1)],b9)),A.r(A.f([A.d(d,b8,!1)],b9)),A.r(A.f([],b9)),A.r(A.f([A.d(f,b8,!1),A.d(c,p,!1),A.d(b,b8,!1)],b9)),A.r(A.f([A.d(a,b8,!1),A.d("log",p,!1),A.d("('Running on-device TFLite inference...');",b6,!1)],b9)),A.r(A.f([A.d(a0,b8,!1)],b9)),A.r(A.f([A.d("}",b8,!1)],b9))],o),"ESP32-CAM Native \u2022 TFLite Micro Model \u2022 15 FPS Inference","vision_guard.dart"),A.jl(A.b0("#fbbf24"),"import 'package:flint_hardware/flint_hardware.dart';\n\nvoid main() {\n  final rover = FirmwareBuilder('rover_explorer', target: BoardTarget.esp32);\n\n  // Ultrasonic Sonar & 6-Axis IMU\n  final sonar = rover.sonar(triggerPin: 5, echoPin: 18);\n  final imu = rover.imu(sdaPin: 21, sclPin: 22);\n\n  // 2-Wheel Differential Drive (L298N)\n  final drive = rover.differentialDrive(\n    leftPwmPin: 14, leftDirPin: 27,\n    rightPwmPin: 12, rightDirPin: 26,\n  );\n\n  final radarServo = rover.pwmOutput(13, frequencyHz: 50);\n\n  rover.loop((ctx) {\n    ctx.setPwm(drive.leftPwmPin, 0.75);\n    ctx.setPwm(drive.rightPwmPin, 0.75);\n    ctx.delay(const Duration(seconds: 1));\n\n    ctx.setPwm(radarServo, 0.05); // Sweep radar left\n  });\n}","firmware/rover_controller.dart",B.a3,"Robotics Kinematics & Sonar Sweep",A.f([A.r(A.f([A.d(n,b4,!0),A.d(m,b6,!1),A.d(";",b8,!1)],b9)),A.r(A.f([],b9)),A.r(A.f([A.d(l,r,!1),A.d(k,p,!1),A.d(j,b8,!1)],b9)),A.r(A.f([A.d(i,b4,!1),A.d(a1,b8,!1),A.d(h,r,!0),A.d(a2,b8,!1),A.d(g,r,!1),A.d(a3,b8,!1)],b9)),A.r(A.f([],b9)),A.r(A.f([A.d(i,b4,!1),A.d(a4,b8,!1),A.d("sonar",p,!1),A.d(a5,b8,!1)],b9)),A.r(A.f([A.d(i,b4,!1),A.d("imu = rover.",b8,!1),A.d("imu",p,!1),A.d("(sdaPin: 21, sclPin: 22);",b8,!1)],b9)),A.r(A.f([],b9)),A.r(A.f([A.d(i,b4,!1),A.d(a6,b8,!1),A.d(a7,p,!1),A.d(e,b8,!1)],b9)),A.r(A.f([A.d(a8,b8,!1)],b9)),A.r(A.f([A.d(a9,b8,!1)],b9)),A.r(A.f([A.d(d,b8,!1)],b9)),A.r(A.f([],b9)),A.r(A.f([A.d(i,b4,!1),A.d("radarServo = rover.",b8,!1),A.d("pwmOutput",p,!1),A.d("(13, frequencyHz: 50);",b8,!1)],b9)),A.r(A.f([],b9)),A.r(A.f([A.d("  rover.",b8,!1),A.d(c,p,!1),A.d(b,b8,!1)],b9)),A.r(A.f([A.d(a,b8,!1),A.d(b0,p,!1),A.d("(drive.leftPwmPin, 0.75);",b8,!1)],b9)),A.r(A.f([A.d(a,b8,!1),A.d(b0,p,!1),A.d("(drive.rightPwmPin, 0.75);",b8,!1)],b9)),A.r(A.f([A.d(a,b8,!1),A.d("delay",p,!1),A.d("(const Duration(seconds: 1));",b8,!1)],b9)),A.r(A.f([],b9)),A.r(A.f([A.d(a,b8,!1),A.d(b0,p,!1),A.d("(radarServo, 0.05);",b8,!1)],b9)),A.r(A.f([A.d(a0,b8,!1)],b9)),A.r(A.f([A.d("}",b8,!1)],b9))],o),"Differential Drive Active \u2022 6-Axis IMU \u2022 50Hz Servo Radar","autonomous_rover.dart"),A.jl(A.b0("#38bdf8"),"import 'package:flint_hardware/flint_hardware.dart';\n\nvoid main() {\n  final beacon = FirmwareBuilder('swarm_beacon', target: BoardTarget.nrf52840);\n\n  // Strongly-typed BLE Services\n  beacon.bluetooth(\n    deviceName: 'Flint-Swarm-01',\n    services: [\n      BleService.battery(initialLevelPercent: 95),\n      BleService.deviceInfo(manufacturer: 'Eulogia', model: 'Beacon-X1'),\n    ],\n  );\n\n  // Strongly-typed Swarm Domain & Radio Channel\n  beacon.meshSwarm(\n    swarm: SwarmId.robotics,\n    channel: WifiChannel.ch6,\n  );\n\n  beacon.loop((ctx) {\n    ctx.log('Broadcasting swarm state packet...');\n  });\n}","firmware/swarm_beacon.dart",B.ac,"Wireless Swarm Mesh & BLE Telemetry",A.f([A.r(A.f([A.d(n,b4,!0),A.d(m,b6,!1),A.d(";",b8,!1)],b9)),A.r(A.f([],b9)),A.r(A.f([A.d(l,r,!1),A.d(k,p,!1),A.d(j,b8,!1)],b9)),A.r(A.f([A.d(i,b4,!1),A.d("beacon = ",b8,!1),A.d(h,r,!0),A.d("('swarm_beacon', target: ",b8,!1),A.d(g,r,!1),A.d(".nrf52840);",b8,!1)],b9)),A.r(A.f([],b9)),A.r(A.f([A.d(b1,b8,!1),A.d("bluetooth",p,!1),A.d(e,b8,!1)],b9)),A.r(A.f([A.d("    deviceName: ",b8,!1),A.d("'Flint-Swarm-01'",b6,!1),A.d(",",b8,!1)],b9)),A.r(A.f([A.d("    services: [",b8,!1)],b9)),A.r(A.f([A.d(b2,b8,!1),A.d("battery",p,!1),A.d("(initialLevelPercent: 95),",b8,!1)],b9)),A.r(A.f([A.d(b2,b8,!1),A.d("deviceInfo",p,!1),A.d("(manufacturer: 'Eulogia', model: 'Beacon-X1'),",b6,!1)],b9)),A.r(A.f([A.d("    ],",b8,!1)],b9)),A.r(A.f([A.d(d,b8,!1)],b9)),A.r(A.f([],b9)),A.r(A.f([A.d(b1,b8,!1),A.d("meshSwarm",p,!1),A.d(e,b8,!1)],b9)),A.r(A.f([A.d("    swarm: ",b8,!1),A.d("SwarmId",r,!1),A.d(".robotics,",b8,!1)],b9)),A.r(A.f([A.d("    channel: ",b8,!1),A.d("WifiChannel",r,!1),A.d(".ch6,",b8,!1)],b9)),A.r(A.f([A.d(d,b8,!1)],b9)),A.r(A.f([],b9)),A.r(A.f([A.d(b1,b8,!1),A.d(c,p,!1),A.d(b,b8,!1)],b9)),A.r(A.f([A.d(a,b8,!1),A.d("log",p,!1),A.d("('Broadcasting swarm state packet...');",b6,!1)],b9)),A.r(A.f([A.d(a0,b8,!1)],b9)),A.r(A.f([A.d("}",b8,!1)],b9))],o),"Mesh Ch 6 Active \u2022 BLE Battery 95% \u2022 P2P Swarm Broadcasting","swarm_mesh.dart"),A.jl(A.b0("#10b981"),"import 'dart:io';\nimport 'package:flint_hardware/flint_hardware.dart';\n\nvoid main() async {\n  final rover = FirmwareBuilder('rover_explorer', target: BoardTarget.esp32);\n\n  final sonar = rover.sonar(triggerPin: 5, echoPin: 18);\n  final drive = rover.differentialDrive(\n    leftPwmPin: 14, leftDirPin: 27,\n    rightPwmPin: 12, rightDirPin: 26,\n  );\n\n  // 1-Click Multi-Language C99/ROS 2 & Wokwi Simulation\n  final outputDir = Directory('build/rover_demo');\n  await rover.exportBundle(outputDir);\n\n  print('Simulation bundle exported to ${outputDir.path}/');\n}","tool/export_simulation.dart",B.a1,"1-Click Wokwi & C99 Code Generation",A.f([A.r(A.f([A.d(n,b4,!0),A.d("'dart:io'",b6,!1),A.d(";",b8,!1)],b9)),A.r(A.f([A.d(n,b4,!0),A.d(m,b6,!1),A.d(";",b8,!1)],b9)),A.r(A.f([],b9)),A.r(A.f([A.d(l,r,!1),A.d(k,p,!1),A.d("() ",b8,!1),A.d("async",b4,!0),A.d(" {",b8,!1)],b9)),A.r(A.f([A.d(i,b4,!1),A.d(a1,b8,!1),A.d(h,r,!0),A.d(a2,b8,!1),A.d(g,r,!1),A.d(a3,b8,!1)],b9)),A.r(A.f([],b9)),A.r(A.f([A.d(i,b4,!1),A.d(a4,b8,!1),A.d("sonar",p,!1),A.d(a5,b8,!1)],b9)),A.r(A.f([A.d(i,b4,!1),A.d(a6,b8,!1),A.d(a7,p,!1),A.d(e,b8,!1)],b9)),A.r(A.f([A.d(a8,b8,!1)],b9)),A.r(A.f([A.d(a9,b8,!1)],b9)),A.r(A.f([A.d(d,b8,!1)],b9)),A.r(A.f([],b9)),A.r(A.f([A.d(i,b4,!1),A.d("outputDir = ",b8,!1),A.d("Directory",r,!1),A.d("('build/rover_demo');",b6,!1)],b9)),A.r(A.f([A.d("  await ",b4,!1),A.d("rover.",b8,!1),A.d("exportBundle",p,!1),A.d("(outputDir);",b8,!1)],b9)),A.r(A.f([],b9)),A.r(A.f([A.d("  print(",b8,!1),A.d("'Simulation bundle exported to ${outputDir.path}/'",b6,!1),A.d(");",b8,!1)],b9)),A.r(A.f([A.d("}",b8,!1)],b9))],o),"Wokwi JSON Generated \u2022 C99 / C++ / ROS 2 Code Exported","simulation_export.dart")],A.ak("O<fz>"))})
s($,"pZ","mr",()=>{var r=null,q=A.kc(16,0)
return A.b(r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,B.m,r,r,r,r,r,r,r,r,r,r,r,r,8,r,r,r,r,r,r,r,r,r,r,r,r,r,A.mJ(0,r,16),r,r,1152,r,r,r,r,r,r,r,r,r,r,q,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r)})
s($,"pW","mo",()=>{var r=null,q=A.kc(16,12),p=A.as(A.ht(52,211,153,0.4),"solid",1)
return A.b(r,r,r,r,r,A.ht(52,211,153,0.1),r,p,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,q,r,12,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r)})
s($,"pO","mi",()=>{var r=null,q=A.kc(16,12),p=A.as(A.ht(248,113,113,0.4),"solid",1)
return A.b(r,r,r,r,r,A.ht(248,113,113,0.1),r,p,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,q,r,12,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r)})
s($,"pM","kQ",()=>{var r=null
return A.b(r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,A.f5("text",r),r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,14,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,A.mI(0),r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r)})
s($,"pT","mm",()=>{var r=null
return A.b(r,r,r,r,r,A.f5("bg",r),r,r,r,r,r,r,r,r,r,r,r,A.f5("text",r),r,r,r,r,B.d,r,r,r,B.v,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,B.jE,0,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,B.i,r,r,r,r)})})();(function nativeSupport(){!function(){var s=function(a){var m={}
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
hunkHelpers.setOrUpdateInterceptorsByTag({WebGL:J.c4,AbortPaymentEvent:J.a,AnimationEffectReadOnly:J.a,AnimationEffectTiming:J.a,AnimationEffectTimingReadOnly:J.a,AnimationEvent:J.a,AnimationPlaybackEvent:J.a,AnimationTimeline:J.a,AnimationWorkletGlobalScope:J.a,ApplicationCacheErrorEvent:J.a,AuthenticatorAssertionResponse:J.a,AuthenticatorAttestationResponse:J.a,AuthenticatorResponse:J.a,BackgroundFetchClickEvent:J.a,BackgroundFetchEvent:J.a,BackgroundFetchFailEvent:J.a,BackgroundFetchFetch:J.a,BackgroundFetchManager:J.a,BackgroundFetchSettledFetch:J.a,BackgroundFetchedEvent:J.a,BarProp:J.a,BarcodeDetector:J.a,BeforeInstallPromptEvent:J.a,BeforeUnloadEvent:J.a,BlobEvent:J.a,BluetoothRemoteGATTDescriptor:J.a,Body:J.a,BudgetState:J.a,CacheStorage:J.a,CanMakePaymentEvent:J.a,CanvasGradient:J.a,CanvasPattern:J.a,CanvasRenderingContext2D:J.a,Client:J.a,Clients:J.a,ClipboardEvent:J.a,CloseEvent:J.a,CompositionEvent:J.a,CookieStore:J.a,Coordinates:J.a,Credential:J.a,CredentialUserData:J.a,CredentialsContainer:J.a,Crypto:J.a,CryptoKey:J.a,CSS:J.a,CSSVariableReferenceValue:J.a,CustomElementRegistry:J.a,CustomEvent:J.a,DataTransfer:J.a,DataTransferItem:J.a,DeprecatedStorageInfo:J.a,DeprecatedStorageQuota:J.a,DeprecationReport:J.a,DetectedBarcode:J.a,DetectedFace:J.a,DetectedText:J.a,DeviceAcceleration:J.a,DeviceMotionEvent:J.a,DeviceOrientationEvent:J.a,DeviceRotationRate:J.a,DirectoryEntry:J.a,webkitFileSystemDirectoryEntry:J.a,FileSystemDirectoryEntry:J.a,DirectoryReader:J.a,WebKitDirectoryReader:J.a,webkitFileSystemDirectoryReader:J.a,FileSystemDirectoryReader:J.a,DocumentOrShadowRoot:J.a,DocumentTimeline:J.a,DOMError:J.a,DOMImplementation:J.a,Iterator:J.a,DOMMatrix:J.a,DOMMatrixReadOnly:J.a,DOMParser:J.a,DOMPoint:J.a,DOMPointReadOnly:J.a,DOMQuad:J.a,DOMStringMap:J.a,Entry:J.a,webkitFileSystemEntry:J.a,FileSystemEntry:J.a,ErrorEvent:J.a,Event:J.a,InputEvent:J.a,SubmitEvent:J.a,ExtendableEvent:J.a,ExtendableMessageEvent:J.a,External:J.a,FaceDetector:J.a,FederatedCredential:J.a,FetchEvent:J.a,FileEntry:J.a,webkitFileSystemFileEntry:J.a,FileSystemFileEntry:J.a,DOMFileSystem:J.a,WebKitFileSystem:J.a,webkitFileSystem:J.a,FileSystem:J.a,FocusEvent:J.a,FontFace:J.a,FontFaceSetLoadEvent:J.a,FontFaceSource:J.a,ForeignFetchEvent:J.a,FormData:J.a,GamepadButton:J.a,GamepadEvent:J.a,GamepadPose:J.a,Geolocation:J.a,Position:J.a,GeolocationPosition:J.a,HashChangeEvent:J.a,Headers:J.a,HTMLHyperlinkElementUtils:J.a,IdleDeadline:J.a,ImageBitmap:J.a,ImageBitmapRenderingContext:J.a,ImageCapture:J.a,ImageData:J.a,InputDeviceCapabilities:J.a,InstallEvent:J.a,IntersectionObserver:J.a,IntersectionObserverEntry:J.a,InterventionReport:J.a,KeyboardEvent:J.a,KeyframeEffect:J.a,KeyframeEffectReadOnly:J.a,MediaCapabilities:J.a,MediaCapabilitiesInfo:J.a,MediaDeviceInfo:J.a,MediaEncryptedEvent:J.a,MediaError:J.a,MediaKeyMessageEvent:J.a,MediaKeyStatusMap:J.a,MediaKeySystemAccess:J.a,MediaKeys:J.a,MediaKeysPolicy:J.a,MediaMetadata:J.a,MediaQueryListEvent:J.a,MediaSession:J.a,MediaSettingsRange:J.a,MediaStreamEvent:J.a,MediaStreamTrackEvent:J.a,MemoryInfo:J.a,MessageChannel:J.a,MessageEvent:J.a,Metadata:J.a,MIDIConnectionEvent:J.a,MIDIMessageEvent:J.a,MouseEvent:J.a,DragEvent:J.a,MutationEvent:J.a,MutationObserver:J.a,WebKitMutationObserver:J.a,MutationRecord:J.a,NavigationPreloadManager:J.a,Navigator:J.a,NavigatorAutomationInformation:J.a,NavigatorConcurrentHardware:J.a,NavigatorCookies:J.a,NavigatorUserMediaError:J.a,NodeFilter:J.a,NodeIterator:J.a,NonDocumentTypeChildNode:J.a,NonElementParentNode:J.a,NoncedElement:J.a,NotificationEvent:J.a,OffscreenCanvasRenderingContext2D:J.a,OverconstrainedError:J.a,PageTransitionEvent:J.a,PaintRenderingContext2D:J.a,PaintSize:J.a,PaintWorkletGlobalScope:J.a,PasswordCredential:J.a,Path2D:J.a,PaymentAddress:J.a,PaymentInstruments:J.a,PaymentManager:J.a,PaymentRequestEvent:J.a,PaymentRequestUpdateEvent:J.a,PaymentResponse:J.a,PerformanceEntry:J.a,PerformanceLongTaskTiming:J.a,PerformanceMark:J.a,PerformanceMeasure:J.a,PerformanceNavigation:J.a,PerformanceNavigationTiming:J.a,PerformanceObserver:J.a,PerformanceObserverEntryList:J.a,PerformancePaintTiming:J.a,PerformanceResourceTiming:J.a,PerformanceServerTiming:J.a,PerformanceTiming:J.a,Permissions:J.a,PhotoCapabilities:J.a,PointerEvent:J.a,PopStateEvent:J.a,PositionError:J.a,GeolocationPositionError:J.a,Presentation:J.a,PresentationConnectionAvailableEvent:J.a,PresentationConnectionCloseEvent:J.a,PresentationReceiver:J.a,ProgressEvent:J.a,PromiseRejectionEvent:J.a,PublicKeyCredential:J.a,PushEvent:J.a,PushManager:J.a,PushMessageData:J.a,PushSubscription:J.a,PushSubscriptionOptions:J.a,Range:J.a,RelatedApplication:J.a,ReportBody:J.a,ReportingObserver:J.a,ResizeObserver:J.a,ResizeObserverEntry:J.a,RTCCertificate:J.a,RTCDataChannelEvent:J.a,RTCDTMFToneChangeEvent:J.a,RTCIceCandidate:J.a,mozRTCIceCandidate:J.a,RTCLegacyStatsReport:J.a,RTCPeerConnectionIceEvent:J.a,RTCRtpContributingSource:J.a,RTCRtpReceiver:J.a,RTCRtpSender:J.a,RTCSessionDescription:J.a,mozRTCSessionDescription:J.a,RTCStatsResponse:J.a,RTCTrackEvent:J.a,Screen:J.a,ScrollState:J.a,ScrollTimeline:J.a,SecurityPolicyViolationEvent:J.a,Selection:J.a,SensorErrorEvent:J.a,SpeechRecognitionAlternative:J.a,SpeechRecognitionError:J.a,SpeechRecognitionEvent:J.a,SpeechSynthesisEvent:J.a,SpeechSynthesisVoice:J.a,StaticRange:J.a,StorageEvent:J.a,StorageManager:J.a,StyleMedia:J.a,StylePropertyMap:J.a,StylePropertyMapReadonly:J.a,SyncEvent:J.a,SyncManager:J.a,TaskAttributionTiming:J.a,TextDetector:J.a,TextEvent:J.a,TextMetrics:J.a,TouchEvent:J.a,TrackDefault:J.a,TrackEvent:J.a,TransitionEvent:J.a,WebKitTransitionEvent:J.a,TreeWalker:J.a,TrustedHTML:J.a,TrustedScriptURL:J.a,TrustedURL:J.a,UIEvent:J.a,UnderlyingSourceBase:J.a,URLSearchParams:J.a,VRCoordinateSystem:J.a,VRDeviceEvent:J.a,VRDisplayCapabilities:J.a,VRDisplayEvent:J.a,VREyeParameters:J.a,VRFrameData:J.a,VRFrameOfReference:J.a,VRPose:J.a,VRSessionEvent:J.a,VRStageBounds:J.a,VRStageBoundsPoint:J.a,VRStageParameters:J.a,ValidityState:J.a,VideoPlaybackQuality:J.a,VideoTrack:J.a,VTTRegion:J.a,WheelEvent:J.a,WindowClient:J.a,WorkletAnimation:J.a,WorkletGlobalScope:J.a,XPathEvaluator:J.a,XPathExpression:J.a,XPathNSResolver:J.a,XPathResult:J.a,XMLSerializer:J.a,XSLTProcessor:J.a,Bluetooth:J.a,BluetoothCharacteristicProperties:J.a,BluetoothRemoteGATTServer:J.a,BluetoothRemoteGATTService:J.a,BluetoothUUID:J.a,BudgetService:J.a,Cache:J.a,DOMFileSystemSync:J.a,DirectoryEntrySync:J.a,DirectoryReaderSync:J.a,EntrySync:J.a,FileEntrySync:J.a,FileReaderSync:J.a,FileWriterSync:J.a,HTMLAllCollection:J.a,Mojo:J.a,MojoHandle:J.a,MojoInterfaceRequestEvent:J.a,MojoWatcher:J.a,NFC:J.a,PagePopupController:J.a,Report:J.a,Request:J.a,ResourceProgressEvent:J.a,Response:J.a,SubtleCrypto:J.a,USBAlternateInterface:J.a,USBConfiguration:J.a,USBConnectionEvent:J.a,USBDevice:J.a,USBEndpoint:J.a,USBInTransferResult:J.a,USBInterface:J.a,USBIsochronousInTransferPacket:J.a,USBIsochronousInTransferResult:J.a,USBIsochronousOutTransferPacket:J.a,USBIsochronousOutTransferResult:J.a,USBOutTransferResult:J.a,WorkerLocation:J.a,WorkerNavigator:J.a,Worklet:J.a,IDBCursor:J.a,IDBCursorWithValue:J.a,IDBFactory:J.a,IDBIndex:J.a,IDBKeyRange:J.a,IDBObjectStore:J.a,IDBObservation:J.a,IDBObserver:J.a,IDBObserverChanges:J.a,IDBVersionChangeEvent:J.a,SVGAngle:J.a,SVGAnimatedAngle:J.a,SVGAnimatedBoolean:J.a,SVGAnimatedEnumeration:J.a,SVGAnimatedInteger:J.a,SVGAnimatedLength:J.a,SVGAnimatedLengthList:J.a,SVGAnimatedNumber:J.a,SVGAnimatedNumberList:J.a,SVGAnimatedPreserveAspectRatio:J.a,SVGAnimatedRect:J.a,SVGAnimatedString:J.a,SVGAnimatedTransformList:J.a,SVGMatrix:J.a,SVGPoint:J.a,SVGPreserveAspectRatio:J.a,SVGRect:J.a,SVGUnitTypes:J.a,AudioListener:J.a,AudioParam:J.a,AudioProcessingEvent:J.a,AudioTrack:J.a,AudioWorkletGlobalScope:J.a,AudioWorkletProcessor:J.a,OfflineAudioCompletionEvent:J.a,PeriodicWave:J.a,WebGLActiveInfo:J.a,ANGLEInstancedArrays:J.a,ANGLE_instanced_arrays:J.a,WebGLBuffer:J.a,WebGLCanvas:J.a,WebGLColorBufferFloat:J.a,WebGLCompressedTextureASTC:J.a,WebGLCompressedTextureATC:J.a,WEBGL_compressed_texture_atc:J.a,WebGLCompressedTextureETC1:J.a,WEBGL_compressed_texture_etc1:J.a,WebGLCompressedTextureETC:J.a,WebGLCompressedTexturePVRTC:J.a,WEBGL_compressed_texture_pvrtc:J.a,WebGLCompressedTextureS3TC:J.a,WEBGL_compressed_texture_s3tc:J.a,WebGLCompressedTextureS3TCsRGB:J.a,WebGLContextEvent:J.a,WebGLDebugRendererInfo:J.a,WEBGL_debug_renderer_info:J.a,WebGLDebugShaders:J.a,WEBGL_debug_shaders:J.a,WebGLDepthTexture:J.a,WEBGL_depth_texture:J.a,WebGLDrawBuffers:J.a,WEBGL_draw_buffers:J.a,EXTsRGB:J.a,EXT_sRGB:J.a,EXTBlendMinMax:J.a,EXT_blend_minmax:J.a,EXTColorBufferFloat:J.a,EXTColorBufferHalfFloat:J.a,EXTDisjointTimerQuery:J.a,EXTDisjointTimerQueryWebGL2:J.a,EXTFragDepth:J.a,EXT_frag_depth:J.a,EXTShaderTextureLOD:J.a,EXT_shader_texture_lod:J.a,EXTTextureFilterAnisotropic:J.a,EXT_texture_filter_anisotropic:J.a,WebGLFramebuffer:J.a,WebGLGetBufferSubDataAsync:J.a,WebGLLoseContext:J.a,WebGLExtensionLoseContext:J.a,WEBGL_lose_context:J.a,OESElementIndexUint:J.a,OES_element_index_uint:J.a,OESStandardDerivatives:J.a,OES_standard_derivatives:J.a,OESTextureFloat:J.a,OES_texture_float:J.a,OESTextureFloatLinear:J.a,OES_texture_float_linear:J.a,OESTextureHalfFloat:J.a,OES_texture_half_float:J.a,OESTextureHalfFloatLinear:J.a,OES_texture_half_float_linear:J.a,OESVertexArrayObject:J.a,OES_vertex_array_object:J.a,WebGLProgram:J.a,WebGLQuery:J.a,WebGLRenderbuffer:J.a,WebGLRenderingContext:J.a,WebGL2RenderingContext:J.a,WebGLSampler:J.a,WebGLShader:J.a,WebGLShaderPrecisionFormat:J.a,WebGLSync:J.a,WebGLTexture:J.a,WebGLTimerQueryEXT:J.a,WebGLTransformFeedback:J.a,WebGLUniformLocation:J.a,WebGLVertexArrayObject:J.a,WebGLVertexArrayObjectOES:J.a,WebGL2RenderingContextBase:J.a,ArrayBuffer:A.c8,SharedArrayBuffer:A.c8,ArrayBufferView:A.cQ,DataView:A.et,Float32Array:A.eu,Float64Array:A.ev,Int16Array:A.ew,Int32Array:A.ex,Int8Array:A.ey,Uint16Array:A.ez,Uint32Array:A.eA,Uint8ClampedArray:A.cR,CanvasPixelArray:A.cR,Uint8Array:A.eB,HTMLAudioElement:A.w,HTMLBRElement:A.w,HTMLBaseElement:A.w,HTMLBodyElement:A.w,HTMLButtonElement:A.w,HTMLCanvasElement:A.w,HTMLContentElement:A.w,HTMLDListElement:A.w,HTMLDataElement:A.w,HTMLDataListElement:A.w,HTMLDetailsElement:A.w,HTMLDialogElement:A.w,HTMLDivElement:A.w,HTMLEmbedElement:A.w,HTMLFieldSetElement:A.w,HTMLHRElement:A.w,HTMLHeadElement:A.w,HTMLHeadingElement:A.w,HTMLHtmlElement:A.w,HTMLIFrameElement:A.w,HTMLImageElement:A.w,HTMLInputElement:A.w,HTMLLIElement:A.w,HTMLLabelElement:A.w,HTMLLegendElement:A.w,HTMLLinkElement:A.w,HTMLMapElement:A.w,HTMLMediaElement:A.w,HTMLMenuElement:A.w,HTMLMetaElement:A.w,HTMLMeterElement:A.w,HTMLModElement:A.w,HTMLOListElement:A.w,HTMLObjectElement:A.w,HTMLOptGroupElement:A.w,HTMLOptionElement:A.w,HTMLOutputElement:A.w,HTMLParagraphElement:A.w,HTMLParamElement:A.w,HTMLPictureElement:A.w,HTMLPreElement:A.w,HTMLProgressElement:A.w,HTMLQuoteElement:A.w,HTMLScriptElement:A.w,HTMLShadowElement:A.w,HTMLSlotElement:A.w,HTMLSourceElement:A.w,HTMLSpanElement:A.w,HTMLStyleElement:A.w,HTMLTableCaptionElement:A.w,HTMLTableCellElement:A.w,HTMLTableDataCellElement:A.w,HTMLTableHeaderCellElement:A.w,HTMLTableColElement:A.w,HTMLTableElement:A.w,HTMLTableRowElement:A.w,HTMLTableSectionElement:A.w,HTMLTemplateElement:A.w,HTMLTimeElement:A.w,HTMLTitleElement:A.w,HTMLTrackElement:A.w,HTMLUListElement:A.w,HTMLUnknownElement:A.w,HTMLVideoElement:A.w,HTMLDirectoryElement:A.w,HTMLFontElement:A.w,HTMLFrameElement:A.w,HTMLFrameSetElement:A.w,HTMLMarqueeElement:A.w,HTMLElement:A.w,AccessibleNodeList:A.dz,HTMLAnchorElement:A.dA,HTMLAreaElement:A.dC,Blob:A.cq,CDATASection:A.bd,CharacterData:A.bd,Comment:A.bd,ProcessingInstruction:A.bd,Text:A.bd,CSSPerspective:A.dR,CSSCharsetRule:A.T,CSSConditionRule:A.T,CSSFontFaceRule:A.T,CSSGroupingRule:A.T,CSSImportRule:A.T,CSSKeyframeRule:A.T,MozCSSKeyframeRule:A.T,WebKitCSSKeyframeRule:A.T,CSSKeyframesRule:A.T,MozCSSKeyframesRule:A.T,WebKitCSSKeyframesRule:A.T,CSSMediaRule:A.T,CSSNamespaceRule:A.T,CSSPageRule:A.T,CSSRule:A.T,CSSStyleRule:A.T,CSSSupportsRule:A.T,CSSViewportRule:A.T,CSSStyleDeclaration:A.c2,MSStyleCSSProperties:A.c2,CSS2Properties:A.c2,CSSImageValue:A.av,CSSKeywordValue:A.av,CSSNumericValue:A.av,CSSPositionValue:A.av,CSSResourceValue:A.av,CSSUnitValue:A.av,CSSURLImageValue:A.av,CSSStyleValue:A.av,CSSMatrixComponent:A.b2,CSSRotation:A.b2,CSSScale:A.b2,CSSSkew:A.b2,CSSTranslation:A.b2,CSSTransformComponent:A.b2,CSSTransformValue:A.dS,CSSUnparsedValue:A.dT,DataTransferItemList:A.dU,DOMException:A.dV,ClientRectList:A.cx,DOMRectList:A.cx,DOMRectReadOnly:A.cy,DOMStringList:A.dW,DOMTokenList:A.dX,MathMLElement:A.v,SVGAElement:A.v,SVGAnimateElement:A.v,SVGAnimateMotionElement:A.v,SVGAnimateTransformElement:A.v,SVGAnimationElement:A.v,SVGCircleElement:A.v,SVGClipPathElement:A.v,SVGDefsElement:A.v,SVGDescElement:A.v,SVGDiscardElement:A.v,SVGEllipseElement:A.v,SVGFEBlendElement:A.v,SVGFEColorMatrixElement:A.v,SVGFEComponentTransferElement:A.v,SVGFECompositeElement:A.v,SVGFEConvolveMatrixElement:A.v,SVGFEDiffuseLightingElement:A.v,SVGFEDisplacementMapElement:A.v,SVGFEDistantLightElement:A.v,SVGFEFloodElement:A.v,SVGFEFuncAElement:A.v,SVGFEFuncBElement:A.v,SVGFEFuncGElement:A.v,SVGFEFuncRElement:A.v,SVGFEGaussianBlurElement:A.v,SVGFEImageElement:A.v,SVGFEMergeElement:A.v,SVGFEMergeNodeElement:A.v,SVGFEMorphologyElement:A.v,SVGFEOffsetElement:A.v,SVGFEPointLightElement:A.v,SVGFESpecularLightingElement:A.v,SVGFESpotLightElement:A.v,SVGFETileElement:A.v,SVGFETurbulenceElement:A.v,SVGFilterElement:A.v,SVGForeignObjectElement:A.v,SVGGElement:A.v,SVGGeometryElement:A.v,SVGGraphicsElement:A.v,SVGImageElement:A.v,SVGLineElement:A.v,SVGLinearGradientElement:A.v,SVGMarkerElement:A.v,SVGMaskElement:A.v,SVGMetadataElement:A.v,SVGPathElement:A.v,SVGPatternElement:A.v,SVGPolygonElement:A.v,SVGPolylineElement:A.v,SVGRadialGradientElement:A.v,SVGRectElement:A.v,SVGScriptElement:A.v,SVGSetElement:A.v,SVGStopElement:A.v,SVGStyleElement:A.v,SVGElement:A.v,SVGSVGElement:A.v,SVGSwitchElement:A.v,SVGSymbolElement:A.v,SVGTSpanElement:A.v,SVGTextContentElement:A.v,SVGTextElement:A.v,SVGTextPathElement:A.v,SVGTextPositioningElement:A.v,SVGTitleElement:A.v,SVGUseElement:A.v,SVGViewElement:A.v,SVGGradientElement:A.v,SVGComponentTransferFunctionElement:A.v,SVGFEDropShadowElement:A.v,SVGMPathElement:A.v,Element:A.v,AbsoluteOrientationSensor:A.j,Accelerometer:A.j,AccessibleNode:A.j,AmbientLightSensor:A.j,Animation:A.j,ApplicationCache:A.j,DOMApplicationCache:A.j,OfflineResourceList:A.j,BackgroundFetchRegistration:A.j,BatteryManager:A.j,BroadcastChannel:A.j,CanvasCaptureMediaStreamTrack:A.j,DedicatedWorkerGlobalScope:A.j,EventSource:A.j,FileReader:A.j,FontFaceSet:A.j,Gyroscope:A.j,XMLHttpRequest:A.j,XMLHttpRequestEventTarget:A.j,XMLHttpRequestUpload:A.j,LinearAccelerationSensor:A.j,Magnetometer:A.j,MediaDevices:A.j,MediaKeySession:A.j,MediaQueryList:A.j,MediaRecorder:A.j,MediaSource:A.j,MediaStream:A.j,MediaStreamTrack:A.j,MessagePort:A.j,MIDIAccess:A.j,MIDIInput:A.j,MIDIOutput:A.j,MIDIPort:A.j,NetworkInformation:A.j,Notification:A.j,OffscreenCanvas:A.j,OrientationSensor:A.j,PaymentRequest:A.j,Performance:A.j,PermissionStatus:A.j,PresentationAvailability:A.j,PresentationConnection:A.j,PresentationConnectionList:A.j,PresentationRequest:A.j,RelativeOrientationSensor:A.j,RemotePlayback:A.j,RTCDataChannel:A.j,DataChannel:A.j,RTCDTMFSender:A.j,RTCPeerConnection:A.j,webkitRTCPeerConnection:A.j,mozRTCPeerConnection:A.j,ScreenOrientation:A.j,Sensor:A.j,ServiceWorker:A.j,ServiceWorkerContainer:A.j,ServiceWorkerGlobalScope:A.j,ServiceWorkerRegistration:A.j,SharedWorker:A.j,SharedWorkerGlobalScope:A.j,SpeechRecognition:A.j,webkitSpeechRecognition:A.j,SpeechSynthesis:A.j,SpeechSynthesisUtterance:A.j,VR:A.j,VRDevice:A.j,VRDisplay:A.j,VRSession:A.j,VisualViewport:A.j,WebSocket:A.j,Window:A.j,DOMWindow:A.j,Worker:A.j,WorkerGlobalScope:A.j,WorkerPerformance:A.j,BluetoothDevice:A.j,BluetoothRemoteGATTCharacteristic:A.j,Clipboard:A.j,MojoInterfaceInterceptor:A.j,USB:A.j,IDBDatabase:A.j,IDBOpenDBRequest:A.j,IDBVersionChangeRequest:A.j,IDBRequest:A.j,IDBTransaction:A.j,AnalyserNode:A.j,RealtimeAnalyserNode:A.j,AudioBufferSourceNode:A.j,AudioDestinationNode:A.j,AudioNode:A.j,AudioScheduledSourceNode:A.j,AudioWorkletNode:A.j,BiquadFilterNode:A.j,ChannelMergerNode:A.j,AudioChannelMerger:A.j,ChannelSplitterNode:A.j,AudioChannelSplitter:A.j,ConstantSourceNode:A.j,ConvolverNode:A.j,DelayNode:A.j,DynamicsCompressorNode:A.j,GainNode:A.j,AudioGainNode:A.j,IIRFilterNode:A.j,MediaElementAudioSourceNode:A.j,MediaStreamAudioDestinationNode:A.j,MediaStreamAudioSourceNode:A.j,OscillatorNode:A.j,Oscillator:A.j,PannerNode:A.j,AudioPannerNode:A.j,webkitAudioPannerNode:A.j,ScriptProcessorNode:A.j,JavaScriptAudioNode:A.j,StereoPannerNode:A.j,WaveShaperNode:A.j,EventTarget:A.j,File:A.aB,FileList:A.e_,FileWriter:A.e0,HTMLFormElement:A.e7,Gamepad:A.aD,History:A.eb,HTMLCollection:A.bK,HTMLFormControlsCollection:A.bK,HTMLOptionsCollection:A.bK,Location:A.eo,MediaList:A.ep,MIDIInputMap:A.eq,MIDIOutputMap:A.er,MimeType:A.aG,MimeTypeArray:A.es,Document:A.I,DocumentFragment:A.I,HTMLDocument:A.I,ShadowRoot:A.I,XMLDocument:A.I,Attr:A.I,DocumentType:A.I,Node:A.I,NodeList:A.cS,RadioNodeList:A.cS,Plugin:A.aH,PluginArray:A.eI,RTCStatsReport:A.eO,HTMLSelectElement:A.eQ,SourceBuffer:A.aI,SourceBufferList:A.eR,SpeechGrammar:A.aJ,SpeechGrammarList:A.eS,SpeechRecognitionResult:A.aK,Storage:A.eV,CSSStyleSheet:A.ax,StyleSheet:A.ax,HTMLTextAreaElement:A.d_,TextTrack:A.aM,TextTrackCue:A.ay,VTTCue:A.ay,TextTrackCueList:A.f2,TextTrackList:A.f3,TimeRanges:A.f7,Touch:A.aN,TouchList:A.f9,TrackDefaultList:A.fa,URL:A.fe,VideoTrackList:A.ff,CSSRuleList:A.fo,ClientRect:A.d5,DOMRect:A.d5,GamepadList:A.fy,NamedNodeMap:A.dc,MozNamedAttrMap:A.dc,SpeechRecognitionResultList:A.fV,StyleSheetList:A.h2,SVGLength:A.aU,SVGLengthList:A.el,SVGNumber:A.aV,SVGNumberList:A.eD,SVGPointList:A.eJ,SVGStringList:A.eX,SVGTransform:A.aX,SVGTransformList:A.fb,AudioBuffer:A.dH,AudioParamMap:A.dI,AudioTrackList:A.dJ,AudioContext:A.bq,webkitAudioContext:A.bq,BaseAudioContext:A.bq,OfflineAudioContext:A.eE})
hunkHelpers.setOrUpdateLeafTags({WebGL:true,AbortPaymentEvent:true,AnimationEffectReadOnly:true,AnimationEffectTiming:true,AnimationEffectTimingReadOnly:true,AnimationEvent:true,AnimationPlaybackEvent:true,AnimationTimeline:true,AnimationWorkletGlobalScope:true,ApplicationCacheErrorEvent:true,AuthenticatorAssertionResponse:true,AuthenticatorAttestationResponse:true,AuthenticatorResponse:true,BackgroundFetchClickEvent:true,BackgroundFetchEvent:true,BackgroundFetchFailEvent:true,BackgroundFetchFetch:true,BackgroundFetchManager:true,BackgroundFetchSettledFetch:true,BackgroundFetchedEvent:true,BarProp:true,BarcodeDetector:true,BeforeInstallPromptEvent:true,BeforeUnloadEvent:true,BlobEvent:true,BluetoothRemoteGATTDescriptor:true,Body:true,BudgetState:true,CacheStorage:true,CanMakePaymentEvent:true,CanvasGradient:true,CanvasPattern:true,CanvasRenderingContext2D:true,Client:true,Clients:true,ClipboardEvent:true,CloseEvent:true,CompositionEvent:true,CookieStore:true,Coordinates:true,Credential:true,CredentialUserData:true,CredentialsContainer:true,Crypto:true,CryptoKey:true,CSS:true,CSSVariableReferenceValue:true,CustomElementRegistry:true,CustomEvent:true,DataTransfer:true,DataTransferItem:true,DeprecatedStorageInfo:true,DeprecatedStorageQuota:true,DeprecationReport:true,DetectedBarcode:true,DetectedFace:true,DetectedText:true,DeviceAcceleration:true,DeviceMotionEvent:true,DeviceOrientationEvent:true,DeviceRotationRate:true,DirectoryEntry:true,webkitFileSystemDirectoryEntry:true,FileSystemDirectoryEntry:true,DirectoryReader:true,WebKitDirectoryReader:true,webkitFileSystemDirectoryReader:true,FileSystemDirectoryReader:true,DocumentOrShadowRoot:true,DocumentTimeline:true,DOMError:true,DOMImplementation:true,Iterator:true,DOMMatrix:true,DOMMatrixReadOnly:true,DOMParser:true,DOMPoint:true,DOMPointReadOnly:true,DOMQuad:true,DOMStringMap:true,Entry:true,webkitFileSystemEntry:true,FileSystemEntry:true,ErrorEvent:true,Event:true,InputEvent:true,SubmitEvent:true,ExtendableEvent:true,ExtendableMessageEvent:true,External:true,FaceDetector:true,FederatedCredential:true,FetchEvent:true,FileEntry:true,webkitFileSystemFileEntry:true,FileSystemFileEntry:true,DOMFileSystem:true,WebKitFileSystem:true,webkitFileSystem:true,FileSystem:true,FocusEvent:true,FontFace:true,FontFaceSetLoadEvent:true,FontFaceSource:true,ForeignFetchEvent:true,FormData:true,GamepadButton:true,GamepadEvent:true,GamepadPose:true,Geolocation:true,Position:true,GeolocationPosition:true,HashChangeEvent:true,Headers:true,HTMLHyperlinkElementUtils:true,IdleDeadline:true,ImageBitmap:true,ImageBitmapRenderingContext:true,ImageCapture:true,ImageData:true,InputDeviceCapabilities:true,InstallEvent:true,IntersectionObserver:true,IntersectionObserverEntry:true,InterventionReport:true,KeyboardEvent:true,KeyframeEffect:true,KeyframeEffectReadOnly:true,MediaCapabilities:true,MediaCapabilitiesInfo:true,MediaDeviceInfo:true,MediaEncryptedEvent:true,MediaError:true,MediaKeyMessageEvent:true,MediaKeyStatusMap:true,MediaKeySystemAccess:true,MediaKeys:true,MediaKeysPolicy:true,MediaMetadata:true,MediaQueryListEvent:true,MediaSession:true,MediaSettingsRange:true,MediaStreamEvent:true,MediaStreamTrackEvent:true,MemoryInfo:true,MessageChannel:true,MessageEvent:true,Metadata:true,MIDIConnectionEvent:true,MIDIMessageEvent:true,MouseEvent:true,DragEvent:true,MutationEvent:true,MutationObserver:true,WebKitMutationObserver:true,MutationRecord:true,NavigationPreloadManager:true,Navigator:true,NavigatorAutomationInformation:true,NavigatorConcurrentHardware:true,NavigatorCookies:true,NavigatorUserMediaError:true,NodeFilter:true,NodeIterator:true,NonDocumentTypeChildNode:true,NonElementParentNode:true,NoncedElement:true,NotificationEvent:true,OffscreenCanvasRenderingContext2D:true,OverconstrainedError:true,PageTransitionEvent:true,PaintRenderingContext2D:true,PaintSize:true,PaintWorkletGlobalScope:true,PasswordCredential:true,Path2D:true,PaymentAddress:true,PaymentInstruments:true,PaymentManager:true,PaymentRequestEvent:true,PaymentRequestUpdateEvent:true,PaymentResponse:true,PerformanceEntry:true,PerformanceLongTaskTiming:true,PerformanceMark:true,PerformanceMeasure:true,PerformanceNavigation:true,PerformanceNavigationTiming:true,PerformanceObserver:true,PerformanceObserverEntryList:true,PerformancePaintTiming:true,PerformanceResourceTiming:true,PerformanceServerTiming:true,PerformanceTiming:true,Permissions:true,PhotoCapabilities:true,PointerEvent:true,PopStateEvent:true,PositionError:true,GeolocationPositionError:true,Presentation:true,PresentationConnectionAvailableEvent:true,PresentationConnectionCloseEvent:true,PresentationReceiver:true,ProgressEvent:true,PromiseRejectionEvent:true,PublicKeyCredential:true,PushEvent:true,PushManager:true,PushMessageData:true,PushSubscription:true,PushSubscriptionOptions:true,Range:true,RelatedApplication:true,ReportBody:true,ReportingObserver:true,ResizeObserver:true,ResizeObserverEntry:true,RTCCertificate:true,RTCDataChannelEvent:true,RTCDTMFToneChangeEvent:true,RTCIceCandidate:true,mozRTCIceCandidate:true,RTCLegacyStatsReport:true,RTCPeerConnectionIceEvent:true,RTCRtpContributingSource:true,RTCRtpReceiver:true,RTCRtpSender:true,RTCSessionDescription:true,mozRTCSessionDescription:true,RTCStatsResponse:true,RTCTrackEvent:true,Screen:true,ScrollState:true,ScrollTimeline:true,SecurityPolicyViolationEvent:true,Selection:true,SensorErrorEvent:true,SpeechRecognitionAlternative:true,SpeechRecognitionError:true,SpeechRecognitionEvent:true,SpeechSynthesisEvent:true,SpeechSynthesisVoice:true,StaticRange:true,StorageEvent:true,StorageManager:true,StyleMedia:true,StylePropertyMap:true,StylePropertyMapReadonly:true,SyncEvent:true,SyncManager:true,TaskAttributionTiming:true,TextDetector:true,TextEvent:true,TextMetrics:true,TouchEvent:true,TrackDefault:true,TrackEvent:true,TransitionEvent:true,WebKitTransitionEvent:true,TreeWalker:true,TrustedHTML:true,TrustedScriptURL:true,TrustedURL:true,UIEvent:true,UnderlyingSourceBase:true,URLSearchParams:true,VRCoordinateSystem:true,VRDeviceEvent:true,VRDisplayCapabilities:true,VRDisplayEvent:true,VREyeParameters:true,VRFrameData:true,VRFrameOfReference:true,VRPose:true,VRSessionEvent:true,VRStageBounds:true,VRStageBoundsPoint:true,VRStageParameters:true,ValidityState:true,VideoPlaybackQuality:true,VideoTrack:true,VTTRegion:true,WheelEvent:true,WindowClient:true,WorkletAnimation:true,WorkletGlobalScope:true,XPathEvaluator:true,XPathExpression:true,XPathNSResolver:true,XPathResult:true,XMLSerializer:true,XSLTProcessor:true,Bluetooth:true,BluetoothCharacteristicProperties:true,BluetoothRemoteGATTServer:true,BluetoothRemoteGATTService:true,BluetoothUUID:true,BudgetService:true,Cache:true,DOMFileSystemSync:true,DirectoryEntrySync:true,DirectoryReaderSync:true,EntrySync:true,FileEntrySync:true,FileReaderSync:true,FileWriterSync:true,HTMLAllCollection:true,Mojo:true,MojoHandle:true,MojoInterfaceRequestEvent:true,MojoWatcher:true,NFC:true,PagePopupController:true,Report:true,Request:true,ResourceProgressEvent:true,Response:true,SubtleCrypto:true,USBAlternateInterface:true,USBConfiguration:true,USBConnectionEvent:true,USBDevice:true,USBEndpoint:true,USBInTransferResult:true,USBInterface:true,USBIsochronousInTransferPacket:true,USBIsochronousInTransferResult:true,USBIsochronousOutTransferPacket:true,USBIsochronousOutTransferResult:true,USBOutTransferResult:true,WorkerLocation:true,WorkerNavigator:true,Worklet:true,IDBCursor:true,IDBCursorWithValue:true,IDBFactory:true,IDBIndex:true,IDBKeyRange:true,IDBObjectStore:true,IDBObservation:true,IDBObserver:true,IDBObserverChanges:true,IDBVersionChangeEvent:true,SVGAngle:true,SVGAnimatedAngle:true,SVGAnimatedBoolean:true,SVGAnimatedEnumeration:true,SVGAnimatedInteger:true,SVGAnimatedLength:true,SVGAnimatedLengthList:true,SVGAnimatedNumber:true,SVGAnimatedNumberList:true,SVGAnimatedPreserveAspectRatio:true,SVGAnimatedRect:true,SVGAnimatedString:true,SVGAnimatedTransformList:true,SVGMatrix:true,SVGPoint:true,SVGPreserveAspectRatio:true,SVGRect:true,SVGUnitTypes:true,AudioListener:true,AudioParam:true,AudioProcessingEvent:true,AudioTrack:true,AudioWorkletGlobalScope:true,AudioWorkletProcessor:true,OfflineAudioCompletionEvent:true,PeriodicWave:true,WebGLActiveInfo:true,ANGLEInstancedArrays:true,ANGLE_instanced_arrays:true,WebGLBuffer:true,WebGLCanvas:true,WebGLColorBufferFloat:true,WebGLCompressedTextureASTC:true,WebGLCompressedTextureATC:true,WEBGL_compressed_texture_atc:true,WebGLCompressedTextureETC1:true,WEBGL_compressed_texture_etc1:true,WebGLCompressedTextureETC:true,WebGLCompressedTexturePVRTC:true,WEBGL_compressed_texture_pvrtc:true,WebGLCompressedTextureS3TC:true,WEBGL_compressed_texture_s3tc:true,WebGLCompressedTextureS3TCsRGB:true,WebGLContextEvent:true,WebGLDebugRendererInfo:true,WEBGL_debug_renderer_info:true,WebGLDebugShaders:true,WEBGL_debug_shaders:true,WebGLDepthTexture:true,WEBGL_depth_texture:true,WebGLDrawBuffers:true,WEBGL_draw_buffers:true,EXTsRGB:true,EXT_sRGB:true,EXTBlendMinMax:true,EXT_blend_minmax:true,EXTColorBufferFloat:true,EXTColorBufferHalfFloat:true,EXTDisjointTimerQuery:true,EXTDisjointTimerQueryWebGL2:true,EXTFragDepth:true,EXT_frag_depth:true,EXTShaderTextureLOD:true,EXT_shader_texture_lod:true,EXTTextureFilterAnisotropic:true,EXT_texture_filter_anisotropic:true,WebGLFramebuffer:true,WebGLGetBufferSubDataAsync:true,WebGLLoseContext:true,WebGLExtensionLoseContext:true,WEBGL_lose_context:true,OESElementIndexUint:true,OES_element_index_uint:true,OESStandardDerivatives:true,OES_standard_derivatives:true,OESTextureFloat:true,OES_texture_float:true,OESTextureFloatLinear:true,OES_texture_float_linear:true,OESTextureHalfFloat:true,OES_texture_half_float:true,OESTextureHalfFloatLinear:true,OES_texture_half_float_linear:true,OESVertexArrayObject:true,OES_vertex_array_object:true,WebGLProgram:true,WebGLQuery:true,WebGLRenderbuffer:true,WebGLRenderingContext:true,WebGL2RenderingContext:true,WebGLSampler:true,WebGLShader:true,WebGLShaderPrecisionFormat:true,WebGLSync:true,WebGLTexture:true,WebGLTimerQueryEXT:true,WebGLTransformFeedback:true,WebGLUniformLocation:true,WebGLVertexArrayObject:true,WebGLVertexArrayObjectOES:true,WebGL2RenderingContextBase:true,ArrayBuffer:true,SharedArrayBuffer:true,ArrayBufferView:false,DataView:true,Float32Array:true,Float64Array:true,Int16Array:true,Int32Array:true,Int8Array:true,Uint16Array:true,Uint32Array:true,Uint8ClampedArray:true,CanvasPixelArray:true,Uint8Array:false,HTMLAudioElement:true,HTMLBRElement:true,HTMLBaseElement:true,HTMLBodyElement:true,HTMLButtonElement:true,HTMLCanvasElement:true,HTMLContentElement:true,HTMLDListElement:true,HTMLDataElement:true,HTMLDataListElement:true,HTMLDetailsElement:true,HTMLDialogElement:true,HTMLDivElement:true,HTMLEmbedElement:true,HTMLFieldSetElement:true,HTMLHRElement:true,HTMLHeadElement:true,HTMLHeadingElement:true,HTMLHtmlElement:true,HTMLIFrameElement:true,HTMLImageElement:true,HTMLInputElement:true,HTMLLIElement:true,HTMLLabelElement:true,HTMLLegendElement:true,HTMLLinkElement:true,HTMLMapElement:true,HTMLMediaElement:true,HTMLMenuElement:true,HTMLMetaElement:true,HTMLMeterElement:true,HTMLModElement:true,HTMLOListElement:true,HTMLObjectElement:true,HTMLOptGroupElement:true,HTMLOptionElement:true,HTMLOutputElement:true,HTMLParagraphElement:true,HTMLParamElement:true,HTMLPictureElement:true,HTMLPreElement:true,HTMLProgressElement:true,HTMLQuoteElement:true,HTMLScriptElement:true,HTMLShadowElement:true,HTMLSlotElement:true,HTMLSourceElement:true,HTMLSpanElement:true,HTMLStyleElement:true,HTMLTableCaptionElement:true,HTMLTableCellElement:true,HTMLTableDataCellElement:true,HTMLTableHeaderCellElement:true,HTMLTableColElement:true,HTMLTableElement:true,HTMLTableRowElement:true,HTMLTableSectionElement:true,HTMLTemplateElement:true,HTMLTimeElement:true,HTMLTitleElement:true,HTMLTrackElement:true,HTMLUListElement:true,HTMLUnknownElement:true,HTMLVideoElement:true,HTMLDirectoryElement:true,HTMLFontElement:true,HTMLFrameElement:true,HTMLFrameSetElement:true,HTMLMarqueeElement:true,HTMLElement:false,AccessibleNodeList:true,HTMLAnchorElement:true,HTMLAreaElement:true,Blob:false,CDATASection:true,CharacterData:true,Comment:true,ProcessingInstruction:true,Text:true,CSSPerspective:true,CSSCharsetRule:true,CSSConditionRule:true,CSSFontFaceRule:true,CSSGroupingRule:true,CSSImportRule:true,CSSKeyframeRule:true,MozCSSKeyframeRule:true,WebKitCSSKeyframeRule:true,CSSKeyframesRule:true,MozCSSKeyframesRule:true,WebKitCSSKeyframesRule:true,CSSMediaRule:true,CSSNamespaceRule:true,CSSPageRule:true,CSSRule:true,CSSStyleRule:true,CSSSupportsRule:true,CSSViewportRule:true,CSSStyleDeclaration:true,MSStyleCSSProperties:true,CSS2Properties:true,CSSImageValue:true,CSSKeywordValue:true,CSSNumericValue:true,CSSPositionValue:true,CSSResourceValue:true,CSSUnitValue:true,CSSURLImageValue:true,CSSStyleValue:false,CSSMatrixComponent:true,CSSRotation:true,CSSScale:true,CSSSkew:true,CSSTranslation:true,CSSTransformComponent:false,CSSTransformValue:true,CSSUnparsedValue:true,DataTransferItemList:true,DOMException:true,ClientRectList:true,DOMRectList:true,DOMRectReadOnly:false,DOMStringList:true,DOMTokenList:true,MathMLElement:true,SVGAElement:true,SVGAnimateElement:true,SVGAnimateMotionElement:true,SVGAnimateTransformElement:true,SVGAnimationElement:true,SVGCircleElement:true,SVGClipPathElement:true,SVGDefsElement:true,SVGDescElement:true,SVGDiscardElement:true,SVGEllipseElement:true,SVGFEBlendElement:true,SVGFEColorMatrixElement:true,SVGFEComponentTransferElement:true,SVGFECompositeElement:true,SVGFEConvolveMatrixElement:true,SVGFEDiffuseLightingElement:true,SVGFEDisplacementMapElement:true,SVGFEDistantLightElement:true,SVGFEFloodElement:true,SVGFEFuncAElement:true,SVGFEFuncBElement:true,SVGFEFuncGElement:true,SVGFEFuncRElement:true,SVGFEGaussianBlurElement:true,SVGFEImageElement:true,SVGFEMergeElement:true,SVGFEMergeNodeElement:true,SVGFEMorphologyElement:true,SVGFEOffsetElement:true,SVGFEPointLightElement:true,SVGFESpecularLightingElement:true,SVGFESpotLightElement:true,SVGFETileElement:true,SVGFETurbulenceElement:true,SVGFilterElement:true,SVGForeignObjectElement:true,SVGGElement:true,SVGGeometryElement:true,SVGGraphicsElement:true,SVGImageElement:true,SVGLineElement:true,SVGLinearGradientElement:true,SVGMarkerElement:true,SVGMaskElement:true,SVGMetadataElement:true,SVGPathElement:true,SVGPatternElement:true,SVGPolygonElement:true,SVGPolylineElement:true,SVGRadialGradientElement:true,SVGRectElement:true,SVGScriptElement:true,SVGSetElement:true,SVGStopElement:true,SVGStyleElement:true,SVGElement:true,SVGSVGElement:true,SVGSwitchElement:true,SVGSymbolElement:true,SVGTSpanElement:true,SVGTextContentElement:true,SVGTextElement:true,SVGTextPathElement:true,SVGTextPositioningElement:true,SVGTitleElement:true,SVGUseElement:true,SVGViewElement:true,SVGGradientElement:true,SVGComponentTransferFunctionElement:true,SVGFEDropShadowElement:true,SVGMPathElement:true,Element:false,AbsoluteOrientationSensor:true,Accelerometer:true,AccessibleNode:true,AmbientLightSensor:true,Animation:true,ApplicationCache:true,DOMApplicationCache:true,OfflineResourceList:true,BackgroundFetchRegistration:true,BatteryManager:true,BroadcastChannel:true,CanvasCaptureMediaStreamTrack:true,DedicatedWorkerGlobalScope:true,EventSource:true,FileReader:true,FontFaceSet:true,Gyroscope:true,XMLHttpRequest:true,XMLHttpRequestEventTarget:true,XMLHttpRequestUpload:true,LinearAccelerationSensor:true,Magnetometer:true,MediaDevices:true,MediaKeySession:true,MediaQueryList:true,MediaRecorder:true,MediaSource:true,MediaStream:true,MediaStreamTrack:true,MessagePort:true,MIDIAccess:true,MIDIInput:true,MIDIOutput:true,MIDIPort:true,NetworkInformation:true,Notification:true,OffscreenCanvas:true,OrientationSensor:true,PaymentRequest:true,Performance:true,PermissionStatus:true,PresentationAvailability:true,PresentationConnection:true,PresentationConnectionList:true,PresentationRequest:true,RelativeOrientationSensor:true,RemotePlayback:true,RTCDataChannel:true,DataChannel:true,RTCDTMFSender:true,RTCPeerConnection:true,webkitRTCPeerConnection:true,mozRTCPeerConnection:true,ScreenOrientation:true,Sensor:true,ServiceWorker:true,ServiceWorkerContainer:true,ServiceWorkerGlobalScope:true,ServiceWorkerRegistration:true,SharedWorker:true,SharedWorkerGlobalScope:true,SpeechRecognition:true,webkitSpeechRecognition:true,SpeechSynthesis:true,SpeechSynthesisUtterance:true,VR:true,VRDevice:true,VRDisplay:true,VRSession:true,VisualViewport:true,WebSocket:true,Window:true,DOMWindow:true,Worker:true,WorkerGlobalScope:true,WorkerPerformance:true,BluetoothDevice:true,BluetoothRemoteGATTCharacteristic:true,Clipboard:true,MojoInterfaceInterceptor:true,USB:true,IDBDatabase:true,IDBOpenDBRequest:true,IDBVersionChangeRequest:true,IDBRequest:true,IDBTransaction:true,AnalyserNode:true,RealtimeAnalyserNode:true,AudioBufferSourceNode:true,AudioDestinationNode:true,AudioNode:true,AudioScheduledSourceNode:true,AudioWorkletNode:true,BiquadFilterNode:true,ChannelMergerNode:true,AudioChannelMerger:true,ChannelSplitterNode:true,AudioChannelSplitter:true,ConstantSourceNode:true,ConvolverNode:true,DelayNode:true,DynamicsCompressorNode:true,GainNode:true,AudioGainNode:true,IIRFilterNode:true,MediaElementAudioSourceNode:true,MediaStreamAudioDestinationNode:true,MediaStreamAudioSourceNode:true,OscillatorNode:true,Oscillator:true,PannerNode:true,AudioPannerNode:true,webkitAudioPannerNode:true,ScriptProcessorNode:true,JavaScriptAudioNode:true,StereoPannerNode:true,WaveShaperNode:true,EventTarget:false,File:true,FileList:true,FileWriter:true,HTMLFormElement:true,Gamepad:true,History:true,HTMLCollection:true,HTMLFormControlsCollection:true,HTMLOptionsCollection:true,Location:true,MediaList:true,MIDIInputMap:true,MIDIOutputMap:true,MimeType:true,MimeTypeArray:true,Document:true,DocumentFragment:true,HTMLDocument:true,ShadowRoot:true,XMLDocument:true,Attr:true,DocumentType:true,Node:false,NodeList:true,RadioNodeList:true,Plugin:true,PluginArray:true,RTCStatsReport:true,HTMLSelectElement:true,SourceBuffer:true,SourceBufferList:true,SpeechGrammar:true,SpeechGrammarList:true,SpeechRecognitionResult:true,Storage:true,CSSStyleSheet:true,StyleSheet:true,HTMLTextAreaElement:true,TextTrack:true,TextTrackCue:true,VTTCue:true,TextTrackCueList:true,TextTrackList:true,TimeRanges:true,Touch:true,TouchList:true,TrackDefaultList:true,URL:true,VideoTrackList:true,CSSRuleList:true,ClientRect:true,DOMRect:true,GamepadList:true,NamedNodeMap:true,MozNamedAttrMap:true,SpeechRecognitionResultList:true,StyleSheetList:true,SVGLength:true,SVGLengthList:true,SVGNumber:true,SVGNumberList:true,SVGPointList:true,SVGStringList:true,SVGTransform:true,SVGTransformList:true,AudioBuffer:true,AudioParamMap:true,AudioTrackList:true,AudioContext:true,webkitAudioContext:true,BaseAudioContext:false,OfflineAudioContext:true})
A.c9.$nativeSuperclassTag="ArrayBufferView"
A.dd.$nativeSuperclassTag="ArrayBufferView"
A.de.$nativeSuperclassTag="ArrayBufferView"
A.cO.$nativeSuperclassTag="ArrayBufferView"
A.df.$nativeSuperclassTag="ArrayBufferView"
A.dg.$nativeSuperclassTag="ArrayBufferView"
A.cP.$nativeSuperclassTag="ArrayBufferView"
A.di.$nativeSuperclassTag="EventTarget"
A.dj.$nativeSuperclassTag="EventTarget"
A.dl.$nativeSuperclassTag="EventTarget"
A.dm.$nativeSuperclassTag="EventTarget"})()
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
var s=A.oX
if(typeof dartMainRunner==="function"){dartMainRunner(s,[])}else{s([])}})})()
//# sourceMappingURL=hardware.ad5e97bbe677.dart.js.map
