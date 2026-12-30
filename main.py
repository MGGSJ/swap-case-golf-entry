from os import getenv,listdir,makedirs,path
from sys import argv,stdout
i=getenv('MAKEFUN_INPUT_FILE');o=getenv('MAKEFUN_OUTPUT_FILE');a=argv[1:]
if not i and not a:f=listdir('/input')[0];i='/input/'+f;o=o or'/output/'+f.rsplit('.',1)[0]+'.out'
d=open(i or a[0],'rb').read().swapcase()
if o:
 try:makedirs(path.dirname(o))
 except:0
 open(o,'wb').write(d)
else:stdout.buffer.write(d)
