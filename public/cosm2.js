// COSM/2 short-spelling normalizer for Blood surface.wasm (zero-dep).
const OP={__proto__:null,c:'col',r:'row',w:'win',g:'tgl',b:'btn'}
const CT={__proto__:null,c:1,r:1,w:1,col:1,row:1,win:1}
const VAR={__proto__:null,p:'primary',d:'danger',s:'secondary',g:'ghost'}
const TGL={__proto__:null,1:'on',0:'off'}
const FAST=/\[|^[ \t]*(?:[crwgb](?:[ \t]|$)|tgl[ \t]+[^\r\n \t][^\r\n]*[ \t][01][ \t]*$|btn[ \t]+[^\r\n \t][^\r\n]*[ \t][pdsg][ \t]*$)/m
const ws=c=>c==' '||c=='\t',nl=c=>c=='\r'||c=='\n'
export function normalizeCosm(s){
if(typeof s!='string'||!s||!FAST.test(s))return s
const out=[],br=[];let i=0,n=s.length,bol=1
const eol=()=>{i+=s[i]=='\r'&&s[i+1]=='\n'?2:1;bol=1}
while(i<n){
let ld='',m=br.length
if(bol){const p=i;while(i<n&&ws(s[i]))i++;ld=s.slice(p,i);bol=0}else while(i<n&&ws(s[i]))i++
if(i>=n)break
const ch=s[i]
if(nl(ch)){eol();continue}
if(m){if(ch==']'){br.pop();i++;while(i<n&&ws(s[i]))i++;s[i]==';'&&i++;continue}if(ch==';'){i++;continue}}
const tk=[];let op=0
while(i<n){
const c=s[i]
if(nl(c)||m&&(c==';'||c==']'))break
if(ws(c)){i++;continue}
if(c=='['&&tk.length&&CT[tk[0]]){op=1;i++;break}
const p=i
if(c=='"'){i++;while(i<n&&s[i]!='"'&&!nl(s[i])){if(s[i]=='\\'&&i+1<n)i++;i++}if(s[i]=='"')i++}
else{const ct=tk.length&&CT[tk[0]];for(let x;i<n&&(x=s[i],!ws(x)&&!nl(x)&&x!='"'&&!(m&&(x==';'||x==']'))&&!(x=='['&&(ct||!tk.length&&i-p<4&&CT[s.slice(p,i)])));i++);}
tk.push(s.slice(p,i))
}
const ind=m?br[m-1]:ld
if(tk.length){
const k=tk[0]=OP[tk[0]]||tk[0],vi=tk[1]?.[0]=='#'?3:2,v=tk[vi]
if(v&&v[0]!='"')tk[vi]=k=='tgl'&&TGL[v]||k=='btn'&&VAR[v]||v
out.push(ind+tk.join(' '))
}
if(op){if(m>15||ind.length>63)return s;br.push(ind+'  ')}
m&&s[i]==';'?i++:nl(s[i])&&eol()
}
return br.length?s:out.join('\n')
}
