import{readFileSync as R,writeFileSync as W,readdirSync as D,mkdirSync as M}from"node:fs";
let i=process.env.MAKEFUN_INPUT_FILE,o=process.env.MAKEFUN_OUTPUT_FILE,a=process.argv[2];
if(!i&&!a){let f=D("/input")[0];i="/input/"+f;o=o||"/output/"+f.replace(/\.[^.]*$/,"")+".out"}
let d=R(i||a);for(let k=0,c;k<d.length;k++)if((c=d[k]|32)>96&&c<123)d[k]^=32;
if(o){try{M(o.replace(/\/[^/]*$|^[^/]+$/,""),{recursive:true})}catch{}W(o,d)}else process.stdout.write(d);
